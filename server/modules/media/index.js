const imageService = require('./services/image.service');
const avatarService = require('./services/avatar.service');
const attachmentService = require('./services/conversation-attachment.service');
const imageRepository = require('./repositories/image.repository');
const mediaStorage = require('./adapters/media.storage');
const imageRoutes = require('./image.routes');
const jobs = require('./jobs');

/**
 * Media module - public interface.
 *
 * Owns all image upload/read/delete paths: entity images, avatars, join photos
 * and chat attachments. Everything is stored via media.storage with an
 * `images` row and a BullMQ processing profile. Originals and variants live in
 * MinIO/S3; rows live in `images` / `image_variants`.
 */
module.exports = {
  // HTTP edge (mounted by routes/index.js).
  imageRoutes,

  // Image use-cases (image.service.js).
  image: imageService,
  /** Delegate avatar upload to the media service through the module’s public interface. */
  uploadAvatar: (userId, file) => avatarService.uploadAvatar(userId, file),
  /** Delegate property-onboarding photo uploads to the media service. */
  uploadJoinPhotos: (args) => imageService.uploadJoinPhotos(args),
  /** Wait for the uploaded image to become active using the supplied polling options. */
  waitForImageActive: (imageId, options) => avatarService.waitForImageActive(imageId, options),
  /** Store a conversation attachment through the media module’s public interface. */
  uploadConversationAttachment: (args) => attachmentService.uploadConversationAttachment(args),
  MAX_JOIN_PHOTOS: imageService.MAX_JOIN_PHOTOS,
  MAX_JOIN_UPLOAD_BYTES: imageService.MAX_JOIN_UPLOAD_BYTES,

  // Storage primitives shared by non-image modules (messaging).
  removeObject: (objectKey) => mediaStorage.removeObject(objectKey),
  /** Expose object metadata lookup to other modules without downloading the object. */
  statObject: (objectKey) => mediaStorage.statObject(objectKey),
  /** Expose temporary signed object URLs to other modules. */
  presignedUrl: (objectKey, ttlSeconds) => mediaStorage.presignedUrl(objectKey, ttlSeconds),

  // Catalog destination cards read city imagery through this seam.
  getCityImagesByCityIds: (cityIds, options) =>
    imageRepository.getCityImagesByCityIds(cityIds, options),

  // Worker queues.
  jobs,
};
