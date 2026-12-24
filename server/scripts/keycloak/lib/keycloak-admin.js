const axios = require('axios');

/** Combine the provider status and error detail into a useful administrative API error message. */
function buildAxiosErrorMessage(error) {
  const status = error.response?.status;
  const detail =
    error.response?.data?.error_description ||
    error.response?.data?.errorMessage ||
    error.response?.data?.error ||
    error.response?.data?.message ||
    error.message;

  return status ? `HTTP ${status}: ${detail}` : detail;
}

class KeycloakAdminClient {
  /** Initialize config, http, access token for the keycloak. */
  constructor(config) {
    this.config = config;
    this.http = axios.create({
      baseURL: config.baseUrl.replace(/\/$/, ''),
      timeout: 30000,
    });
    this.accessToken = null;
  }

  /** Obtain and cache a Keycloak admin access token using the configured grant. */
  async authenticate() {
    const form = new URLSearchParams();

    if (this.config.adminClientSecret) {
      form.set('grant_type', 'client_credentials');
      form.set('client_id', this.config.adminClientId);
      form.set('client_secret', this.config.adminClientSecret);
    } else if (this.config.adminUsername && this.config.adminPassword) {
      form.set('grant_type', 'password');
      form.set('client_id', this.config.adminClientId);
      form.set('username', this.config.adminUsername);
      form.set('password', this.config.adminPassword);
    } else {
      throw new Error(
        'Missing Keycloak admin credentials. Set KEYCLOAK_ADMIN_CLIENT_SECRET or admin username/password.'
      );
    }

    try {
      const response = await this.http.post(
        `/realms/${encodeURIComponent(this.config.adminRealm)}/protocol/openid-connect/token`,
        form.toString(),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }
      );

      this.accessToken = response.data.access_token;
      return this.accessToken;
    } catch (error) {
      throw new Error(`Failed to authenticate to Keycloak: ${buildAxiosErrorMessage(error)}`);
    }
  }

  /** Send an authenticated Keycloak admin request and refresh authentication when required. */
  async request(config) {
    if (!this.accessToken) {
      await this.authenticate();
    }

    try {
      return await this.http.request({
        ...config,
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
          ...(config.headers || {}),
        },
      });
    } catch (error) {
      if (error.response?.status === 401) {
        await this.authenticate();
        return await this.http.request({
          ...config,
          headers: {
            Authorization: `Bearer ${this.accessToken}`,
            ...(config.headers || {}),
          },
        });
      }

      throw error;
    }
  }

  /**
   * Load the Keycloak user by subject ID, translating provider failures into administrative
   * errors.
   */
  async getUserById(userId) {
    try {
      const response = await this.request({
        method: 'get',
        url: `/admin/realms/${encodeURIComponent(this.config.realm)}/users/${encodeURIComponent(userId)}`,
      });

      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        return null;
      }

      throw new Error(`Failed to fetch Keycloak user ${userId}: ${buildAxiosErrorMessage(error)}`);
    }
  }

  /** Query Keycloak for exact email matches and return the matching user list. */
  async findUsersByEmail(email) {
    try {
      const response = await this.request({
        method: 'get',
        url: `/admin/realms/${encodeURIComponent(this.config.realm)}/users`,
        params: {
          email,
          exact: true,
          max: 20,
        },
      });

      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      throw new Error(`Failed to search Keycloak user ${email}: ${buildAxiosErrorMessage(error)}`);
    }
  }

  /** Create a Keycloak user and resolve its provider ID from the creation response. */
  async createUser(payload) {
    const response = await this.request({
      method: 'post',
      url: `/admin/realms/${encodeURIComponent(this.config.realm)}/users`,
      data: payload,
      /**
       * Accept successful or redirect creation responses so the client can inspect their
       * headers.
       */
      validateStatus: (status) => status >= 200 && status < 400,
    });

    const locationHeader = response.headers.location || response.headers.Location;
    const userId = locationHeader?.split('/').pop();

    if (!userId) {
      const matches = await this.findUsersByEmail(payload.email);
      const matchedUser = matches.find((item) => item.email?.toLowerCase() === payload.email);
      if (!matchedUser) {
        throw new Error('Keycloak create user succeeded but no user identifier could be resolved');
      }
      return matchedUser;
    }

    const createdUser = await this.getUserById(userId);
    if (!createdUser) {
      throw new Error(`Keycloak created user ${userId} but it could not be fetched`);
    }

    return createdUser;
  }

  /** Load the realm role definition required when assigning managed roles. */
  async getRealmRole(roleName) {
    try {
      const response = await this.request({
        method: 'get',
        url: `/admin/realms/${encodeURIComponent(this.config.realm)}/roles/${encodeURIComponent(roleName)}`,
      });

      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        return null;
      }

      throw new Error(
        `Failed to fetch Keycloak role ${roleName}: ${buildAxiosErrorMessage(error)}`
      );
    }
  }

  /** Load a user’s realm-role mappings and return their role names. */
  async getUserRealmRoleNames(userId) {
    try {
      const response = await this.request({
        method: 'get',
        url: `/admin/realms/${encodeURIComponent(this.config.realm)}/users/${encodeURIComponent(userId)}/role-mappings/realm`,
      });

      return (response.data || []).map((role) => role.name);
    } catch (error) {
      throw new Error(
        `Failed to fetch Keycloak role mappings for user ${userId}: ${buildAxiosErrorMessage(error)}`
      );
    }
  }

  /** Assign the supplied realm roles to the Keycloak user, skipping an empty role list. */
  async addRealmRolesToUser(userId, roles) {
    if (!Array.isArray(roles) || roles.length === 0) {
      return;
    }

    try {
      await this.request({
        method: 'post',
        url: `/admin/realms/${encodeURIComponent(this.config.realm)}/users/${encodeURIComponent(userId)}/role-mappings/realm`,
        data: roles,
      });
    } catch (error) {
      throw new Error(
        `Failed to assign Keycloak roles for user ${userId}: ${buildAxiosErrorMessage(error)}`
      );
    }
  }
}

module.exports = {
  KeycloakAdminClient,
  buildAxiosErrorMessage,
};
