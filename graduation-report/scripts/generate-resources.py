#!/usr/bin/env python3
"""Render shared numeric macros and a vector plot from sanitized curated results."""
import json
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
d = json.loads((ROOT/'shared/experimental-data/curated/results.json').read_text())
macros=[]
for item,key in zip(d['currentUnitTests'],['Backend','Guest','Admin','Superadmin']):
    for field in ('passed','failed','skipped'):
        macros.append('\\newcommand{\\'+key+field.title()+'}{'+(r'\Bi{'+format(item[field],',').replace(',','.')+'}{'+format(item[field],',')+'}')+'}')
x=d['currentIntegration']
for field,name in [('numPassedTests','IntegrationPassed'),('numFailedTests','IntegrationFailed')]:
    macros.append('\\newcommand{\\'+name+'}{'+str(x[field])+'}')
(ROOT/'shared/results-macros.tex').write_text('\n'.join(macros)+'\n')
coords=lambda f:' '.join(f'({i+1},{f(c)})' for i,c in enumerate(d['localCapacity']))
plot=r'''% Generated from shared/experimental-data/curated/results.json.
\begin{tikzpicture}
\begin{axis}[width=.94\textwidth,height=7cm,ymin=0,ymax=35,
ybar=2pt,bar width=8pt,
xtick={1,2,3,4,5,6},xticklabels={5,10,20,30,30-r2,30-r3},
xlabel={\Bi{Lần thử (mức yêu cầu/giây)}{Run (offered requests/s)}},
ylabel={\Bi{Yêu cầu/s}{Requests/s}},
legend style={at={(.5,1.05)},anchor=south,legend columns=2,draw=none},
ymajorgrids=true,grid style={gray!20},font=\small]
\addplot+[fill=blue!25,draw=blue!70!black] coordinates {OFFERED};
\addlegendentry{\Bi{Mục tiêu}{Offered}}
\addplot+[fill=orange!35,draw=orange!80!black] coordinates {ACHIEVED};
\addlegendentry{\Bi{Thực tế}{Achieved}}
\end{axis}
\end{tikzpicture}
'''.replace('OFFERED',coords(lambda c:c['offered']['ratePerSecond'])).replace('ACHIEVED',coords(lambda c:c['achieved']['requestsPerSecond']))
(ROOT/'shared/diagrams/local-capacity-plot.tex').write_text(plot)
print('Generated shared result macros and local-capacity vector plot.')

# Shared result tables keep measured values out of independently edited editions.
OUT=ROOT/'shared/experimental-data/generated'
OUT.mkdir(parents=True,exist_ok=True)
def bi(value):
    if isinstance(value,(tuple,list)):
        return r'\Bi{'+str(value[0])+'}{'+str(value[1])+'}'
    if isinstance(value,(int,float)):
        en=format(value,',')
        vi=en.translate(str.maketrans({',':'.','.':','}))
        return r'\Bi{'+vi+'}{'+en+'}'
    return str(value)
def table(name,label,caption,headers,rows,widths,short=None):
    spec=''.join('L{'+str(w)+r'\textwidth}' for w in widths)
    head=' & '.join(map(bi,headers))+r'\\\midrule'
    body='\n'.join(' & '.join(map(bi,row))+r'\\' for row in rows)
    caption_line=r'\caption{'+bi(caption)+r'}' if short is None else r'\caption['+bi(short)+r']{'+bi(caption)+r'}'
    result='\n'.join([r'% Generated; edit curated/results.json and rerun scripts/generate-resources.py.',r'\begin{table}[htbp]\centering\small\setstretch{1.15}',caption_line+r'\label{'+label+'}',r'\begin{tabular}{'+spec+'}',r'\toprule '+head,body,r'\bottomrule',r'\end{tabular}',r'\end{table}'])+'\n'
    (OUT/(name+'.tex')).write_text(result)
names=[('Backend đơn vị','Backend unit'),('Khách','Guest'),('Quản trị cơ sở','Property admin'),('Quản trị nền tảng','Platform admin')]
rows=[[names[i],x['passed'],x['failed'],x['skipped']] for i,x in enumerate(d['currentUnitTests'])]
x=d['currentIntegration'];rows.append([('Backend tích hợp','Backend integration'),x['numPassedTests'],x['numFailedTests'],x['numPendingTests']])
table('current-tests','tab:current-tests',('Kết quả kiểm thử ngày 14--15/12/2026','Test results on 14--15 December 2026'),[('Bộ kiểm thử','Suite'),('Đạt','Passed'),('Lỗi','Failed'),('Bỏ qua','Skipped')],rows,[.43,.15,.15,.15])
contention_names={'last-room':('Phòng cuối','Last room'),'limited-stock':('Số phòng hữu hạn','Limited stock'),'hold-expiry':('Hết hạn giữ phòng','Hold expiry'),'duplicate-booking':('Gửi trùng đặt phòng','Duplicate booking'),'cancellation-retry':('Thử lại hủy','Cancellation retry'),'duplicate-payment-event':('Sự kiện thanh toán trùng','Duplicate payment event')}
table('contention','tab:contention-design',('Kết quả xác minh tranh chấp lịch sử','Historical contention verification outcomes'),[('Ca','Case'),('Chấp nhận','Accepted'),('Không đủ phòng','Sold out'),('Đang xử lý','Busy'),('Trả kết quả cũ','Replayed'),('Kiểm tra đạt/tổng','Checks passed/total')],[[contention_names[c['case']],c['business']['accepted'],c['business']['soldOut'],c['business']['inProgress'],c['business']['replay'],f"{c['passed']}/{c['checks']}"] for c in d['contention']],[.21,.11,.13,.12,.16,.15])
case_names={'duplicate-cancel':('Hủy trùng','Duplicate cancellation'),'duplicate-refund':('Nhận xử lý hoàn tiền trùng','Duplicate refund attempts'),'duplicate-webhook':('Webhook trùng / đảo thứ tự','Duplicate / reordered webhook'),'lost-response':('Mất phản hồi','Lost response'),'non-refundable':('Hủy không phát sinh hoàn tiền','Non-refundable policy'),'partial-refund':('Hoàn một phần','Partial refund'),'provider-decline':('Nhà cung cấp từ chối rồi thử lại','Provider decline and retry'),'worker-interruption':('Dừng / tiếp tục worker','Worker interruption')}
rows=[]
for f in d['financial'][2:]:
    key=next(k for k in case_names if 'refund-case-'+k+'-' in f['directory'])
    rows.append([case_names[key],f"{f['passed']}/{f['checks']}",f['summary'].get('refunds',0),f['summary'].get('providerEffects',0),f['unresolved']])
table('refund-cases','tab:refund-cases',('Các ca hoàn tiền lịch sử được kiểm tra riêng','Separately verified historical refund cases'),[('Ca thử nghiệm','Case'),('Kiểm tra đạt/tổng','Checks passed/total'),('Nghĩa vụ hoàn','Refund rows'),('Giao dịch hoàn mô phỏng','Simulated provider effects'),('Mục chưa đối soát','Unresolved items')],rows,[.25,.14,.12,.18,.15])
table('baseline','tab:baseline',('Kết quả kiểm thử tải đọc cơ sở trong môi trường cục bộ (đã lưu), độ trễ (ms)','Historical local read baseline, latency in ms'),['Endpoint',('Mẫu','Samples'),'p50','p95','p99'],[[e['name'].replace('-',r'-\allowbreak '),e['samples'],e['latencyMs']['p50'],e['latencyMs']['p95'],e['latencyMs']['p99']] for e in d['baseline']['endpoints']],[.36,.13,.13,.13,.13],short=('Kết quả kiểm thử tải đọc cơ sở lịch sử','Historical local read baseline'))
table('capacity','tab:capacity',('Ma trận tải cục bộ lịch sử','Historical local load matrix'),[('Ô','Cell'),('Mục tiêu (yêu cầu/s)','Offered/s'),('Thực tế (yêu cầu/s)','Achieved/s'),('Lượt lặp bị bỏ','Drops'),('p95 tìm kiếm (ms)','Search p95 ms')],[[x['cell'],x['offered']['ratePerSecond'],x['achieved']['requestsPerSecond'],x['achieved']['droppedIterations'],x['searchP95']] for x in d['localCapacity']],[.20,.17,.17,.14,.20])
status={'pass':('Đạt','Pass'),'fail':('Không đạt','Fail'),'inconclusive':('Chưa kết luận','Inconclusive')}
p7_names={'p7-api-recovery2':('Phục hồi API','API recovery'),'p7-spike':('Tải đỉnh','Spike'),'p7-soak-short':('Duy trì ngắn','Short soak')}
p7_rows=[]
for p in d['p7']:
    label=p7_names[p['run']]
    cell=(label[0]+r'\newline\path{'+p['run']+'}', label[1]+r'\newline\path{'+p['run']+'}')
    p7_rows.append([cell,p['achieved']['requests'],p['achieved']['droppedIterations'],status[p['dimensions']['performance']],status[p['dimensions']['environment']]])
table('p7','tab:p7',('Kết quả P7 lịch sử theo từng chiều','Historical P7 outcomes by dimension'),[('Lần','Run'),('Yêu cầu','Requests'),('Lượt lặp bị bỏ','Drops'),('Hiệu năng','Performance'),('Môi trường','Environment')],p7_rows,[.30,.13,.11,.17,.17])
print('Generated six shared measured-result tables.')
