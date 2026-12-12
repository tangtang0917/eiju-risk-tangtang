export const BRAND='苯酸铵酰糖化物-糖糖';
const yesno=[['yes','是'],['no','否']];
export function years(a){return a.visa==='work'?5:a.points==='70'?3:1}
export function question(id,a){
 const y=years(a),period=`以永住申请时间为节点，往前推${y}年内`;
 const q={
 single:[0,'先确认一下适用范围','递交申请时，你是否属于单身世帯？','有恋爱对象不影响本题判断。非单身世帯也可继续自测，但会跳过年收判定。',yesno],
 visa:[0,'你的申请身份','请选择你的永住申请路径','重要：持技人国签证，以「高度専門職1号ロ」对应的高才みなし（70分／80分以上）路径申请永住的，也请选择「高才」。暂不支持学术研究（1号イ）或经营管理（1号ハ）等路径。',[['work','技术・人文知识・国际业务','普通技人国路径；1号ロ对应的高才みなし请选下一项'],['hsp','高才1号ロ（含对应的高才みなし）','持技人国签证，以1号ロ对应的70分／80分以上路径申请永住的，也请选择这里'],['other','其他在留资格','暂不支持']]],
 duration:[0,'确认在留期间','递交申请时，是否持有5年签证？','这版自测仅支持持有5年签证的技人国申请人。',yesno],
 points:[0,'选择你的积分路径','你使用哪一种高才积分路径申请？','按照递交永住时选择的申请路径回答。',[['70','70分路径','以申请时间为节点，往前推3年'],['80','80分以上路径','以申请时间为节点，往前推1年']]],
 applicationDate:[0,'确认永住申请时间','你是否在2026年4月1日及以后递交永住申请？','按实际递交日期回答。根据本工具参考规则，此前递交的申请跳过年收判定，继续检查届出、保险、年金等项目。',[['yes','是，2026年4月1日及以后'],['no','否，2026年4月1日之前']]],
 income:[1,'先看自然年度收入',y===1?'递交永住申请的前一自然年度（1月1日至12月31日），税前年收入是否达到500万日元？':`递交永住申请前${y}个自然年度（每年1月1日至12月31日），税前年收入是否每年均达到500万日元？`,'按课税证明对应的税前給与収入判断，不是扣除后的所得金额。自然年度分别判断，不取多年平均。',yesno],
 rollingIncome:[1,'再看按申请月份划分的滚动年度',`以永住申请时间为节点，往前推${y}年，按每12个月分成${y}个滚动年度，各段实际税前年收入是否均达到500万日元？`,y===1?'例如今年7月申请：检查去年7月至今年6月的实际收入合计，不是未来年薪预估。':`例如今年7月申请：检查${y}年前7月至今年6月，分成${y}段，每段为当年7月至次年6月。每段分别达到500万日元才选“是”，不能用${y}年总收入取平均，也不是只检查最近12个月。`,yesno],
 change:[2,'所属机关的变化',`${period}，是否发生公司搬家、法人变动或者转职？`,'没有发生这些变化，直接进入健康保险检查。',yesno],
 notice:[2,'确认应提交的届出','相关届出是否全部提交？','转职请分别确认：旧契约终了、新契约缔结。本题检查届出是否完成。',yesno],
 late:[2,'再确认提交时间','是否存在超过期限才提交的届出？','已经补交，但提交时间晚于规定期限，也请选择“是”。',yesno],
 insurance:[3,'健康保险缴纳',`${period}，是否存在应缴却未缴的健康保险费？`,'无论参加公司社保还是国民健康保险，均按这段期间回答。',yesno],
 nationalInsurance:[3,'健康保险类型',`${period}，是否参加过国民健康保险？`,'包括转职过渡期间；只参加公司社保，选“否”。',yesno],
 insuranceLate:[3,'国民健康保险','国民健康保险费是否有过逾期缴纳？','已补缴但曾超过缴纳期限，也请选择“是”。',yesno],
 insuranceReceipt:[3,'国民健康保险缴纳凭证','缴纳后的小票是否完整保留？','按你在检查期间内的国民健康保险缴纳情况回答。',yesno],
 pension:[4,'年金缴纳',`${period}，是否存在应缴却未缴的年金？`,'无论参加厚生年金还是国民年金，均按这段期间回答。',yesno],
 nationalPension:[4,'年金类型',`${period}，是否参加过国民年金？`,'包括转职过渡期间；只参加公司厚生年金，选“否”。',yesno],
 pensionLate:[4,'国民年金','国民年金是否有过逾期缴纳？','已补缴但曾超过缴纳期限，也请选择“是”。',yesno],
 pensionReceipt:[4,'国民年金缴纳凭证','缴纳后的小票是否完整保留？','按你在检查期间内的国民年金缴纳情况回答。',yesno],
 innovation:[5,'高才加分情况','积分中是否使用了公司的经营革新计划加分？','只有高才路径会显示这一项。',yesno],
 innovationGap:[5,'经营革新计划有效期',`${period}，直到递交申请时，这项加分资格是否中断过？`,'请看计划的批准日期，不是计划开始日期。',yesno],
 pointsDrop:[5,'积分是否一直达标',`${period}，是否曾低于${a.points==='70'?'70':'80'}分？`,'这里指低于所选路径的分数门槛；分数下降但仍达标，请选“否”。',yesno],
 traffic:[6,'最后，交通违章',`${period}，你的交通违章情况是？`,`仅回答以永住申请时间为节点，往前推${y}年检查期间内的记录，期间之外的违章不要计入本题。例如申请10年前的红票、申请之后的蓝票2枚以上，均不计入本次自测。期间内有多种情况，选择最严重的一项。`,[['none','没有交通违章'],['one','青票1枚'],['many','青票2枚以上'],['red','红票']]]
 }[id];return {id,section:q[0],eyebrow:q[1],title:q[2],hint:q[3],scopeNote:[1,3,4].includes(q[0])?`本项以毕业后已工作满${y}年的申请人为设想。暂不支持倒推包含学生时期的case。`:null,options:q[4]};
}
export function next(id,a){
 const n={single:'visa',visa:a.visa==='work'?'duration':a.visa==='hsp'?'points':'unsupported',duration:a.duration==='yes'?(a.single==='no'?'change':'applicationDate'):'unsupported',points:a.single==='no'?'change':'applicationDate',applicationDate:a.applicationDate==='yes'?'income':'change',income:'rollingIncome',rollingIncome:'change',change:a.change==='yes'?'notice':'insurance',notice:a.notice==='yes'?'late':'insurance',late:'insurance',insurance:a.insurance==='yes'?'pension':'nationalInsurance',nationalInsurance:a.nationalInsurance==='yes'?'insuranceLate':'pension',insuranceLate:a.insuranceLate==='yes'?'pension':'insuranceReceipt',insuranceReceipt:'pension',pension:a.pension==='yes'?(a.visa==='hsp'?'innovation':'traffic'):'nationalPension',nationalPension:a.nationalPension==='yes'?'pensionLate':(a.visa==='hsp'?'innovation':'traffic'),pensionLate:a.pensionLate==='yes'?(a.visa==='hsp'?'innovation':'traffic'):'pensionReceipt',pensionReceipt:a.visa==='hsp'?'innovation':'traffic',innovation:a.innovation==='yes'?'innovationGap':'pointsDrop',innovationGap:'pointsDrop',pointsDrop:'traffic',traffic:'result'};return n[id];
}
export function assess(a){
 const r=[];const add=(key,value,level,title,detail)=>{if(a[key]===value)r.push({level,title,detail})};
 const checkIncome=a.single!=='no'&&a.applicationDate!=='no';
 const calendarFailed=checkIncome&&a.income==='no',rollingFailed=checkIncome&&a.rollingIncome==='no';
 if(calendarFailed&&rollingFailed)r.push({level:3,title:'自然年度与滚动年度收入均未全部达标',detail:`${years(a)}年分的两类检查均有未达标情况。自然年度按1月至12月，滚动年度以申请月份往前划分，每个12个月分别判断，按本工具规则合并为高风险。`});
 else if(calendarFailed)r.push({level:2,title:'自然年度收入未全部达标',detail:`${years(a)}个自然年度中有年度税前年收入不足500万日元；滚动年度均已达标，本项记为中风险。`});
 else if(rollingFailed)r.push({level:2,title:'滚动年度收入未全部达标',detail:`以申请时间为节点往前推${years(a)}年，按每12个月划分，有分段税前年收入不足500万日元；自然年度均已达标，本项记为中风险。`});
 add('notice','no',3,'相关所属机关届出未全部提交','转职需分别检查旧契约终了和新契约缔结的届出。');
 add('late','yes',1,'所属机关届出曾迟交','已提交，但存在超过规定期限才提交的情况。');
 add('insurance','yes',3,'健康保险费存在应缴未缴','检查期间内有应缴却未缴的保险费。');
 add('insuranceLate','yes',3,'国民健康保险曾逾期缴纳','包括逾期后已补缴的情况。');
 add('insuranceReceipt','no',2,'国民健康保险小票未完整保留','按本工具参考规则，记为材料方面的中风险。');
 add('pension','yes',3,'年金存在应缴未缴','检查期间内有应缴却未缴的年金。');
 add('pensionLate','yes',3,'国民年金曾逾期缴纳','包括逾期后已补缴的情况。');
 add('pensionReceipt','no',2,'国民年金小票未完整保留','按本工具参考规则，记为材料方面的中风险。');
 add('innovationGap','yes',2,'经营革新计划加分资格曾中断','有效期按批准日期判断，不按计划开始日期。');
 add('pointsDrop','yes',2,'高才积分曾低于所选路径门槛','70分路径检查70分，80分路径检查80分。');
 add('traffic','one',1,'交通违章：青票1枚',`仅指以永住申请时间为节点往前推${years(a)}年内的记录，按本工具参考规则记为有风险。`);
 add('traffic','many',2,'交通违章：青票2枚以上',`仅指以永住申请时间为节点往前推${years(a)}年内的记录，按本工具参考规则记为中风险。`);
 add('traffic','red',3,'交通违章：红票',`仅指以永住申请时间为节点往前推${years(a)}年内的记录，按本工具参考规则记为高风险。`);
 return {level:Math.max(0,...r.map(x=>x.level)),risks:r.sort((a,b)=>b.level-a.level)};
}
