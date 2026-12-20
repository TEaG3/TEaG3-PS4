import {useState} from 'react';
import {AppRegistry, FocusScope, ScrollView, View, Text, Keyboard} from '@ps5-react/core';

const NAV = [
  ['home', 'الرئيسية'],
  ['games', 'الألعاب'],
  ['apps', 'التطبيقات المنزلية'],
  ['themes', 'الثيمات'],
  ['updates', 'التحديثات وDLC'],
  ['downloads', 'التنزيلات'],
  ['files', 'الملفات'],
  ['search', 'البحث'],
  ['settings', 'الإعدادات'],
];

const THEMES = [
  {name:'أمير', bg:'#080B10', panel:'#111923', accent:'#76FF03', second:'#00C8FF', gold:'#F5B942'},
  {name:'سايبربنك', bg:'#0B0B0F', panel:'#20202A', accent:'#FCEE09', second:'#00E5FF', gold:'#FFB000'},
  {name:'ريد ديد 2', bg:'#17130F', panel:'#30231B', accent:'#A64B2A', second:'#D49A55', gold:'#D8C6A5'},
  {name:'ذا لاست أوف أس', bg:'#151A16', panel:'#252E27', accent:'#64745A', second:'#A5A18E', gold:'#D6C9A8'},
  {name:'هورايزن', bg:'#101B20', panel:'#1B3036', accent:'#00B8B0', second:'#E58B42', gold:'#D8C6A4'},
  {name:'شبح تسوشيما', bg:'#111111', panel:'#292323', accent:'#9E2028', second:'#C9A45C', gold:'#E8DFCE'},
  {name:'أساسنز كريد: ميراج', bg:'#101820', panel:'#1D303A', accent:'#286D70', second:'#C5A46D', gold:'#E8E0D0'},
];

const GAMES = [
  {id:'g1',name:'لعبة تجريبية 01',type:'Homebrew',genre:'منصة',size:'120 MB',icon:'◉'},
  {id:'g2',name:'لعبة تجريبية 02',type:'Freeware',genre:'ألغاز',size:'85 MB',icon:'◇'},
  {id:'g3',name:'نسخة المستخدم الاحتياطية',type:'User backup',genre:'محلي',size:'—',icon:'▣'},
  {id:'g4',name:'لعبة تجريبية 03',type:'Homebrew',genre:'أركيد',size:'64 MB',icon:'✦'},
];

const APPS = [
  {id:'a1',name:'مدير الملفات',desc:'أداة منزلية لإدارة الملفات المحلية',icon:'▤'},
  {id:'a2',name:'إدارة ملفات الحفظ',desc:'أدوات النسخ الاحتياطي',icon:'◫'},
  {id:'a3',name:'مشغل الوسائط',desc:'واجهة لتطبيقات الوسائط',icon:'▶'},
  {id:'a4',name:'أدوات المطورين',desc:'مساحة لأدوات النظام المنزلية',icon:'⚙'},
];

const textStyle = {fontSize:22,color:'#F4F7FA'};
const mutedStyle = {fontSize:16,color:'#8996A7'};
const panelBase = {backgroundColor:'#111923',borderRadius:16,borderWidth:1,borderColor:'rgba(255,255,255,0.10)',padding:20};
const titleStyle = {fontSize:34,fontWeight:'bold',color:'#F4F7FA'};
const buttonBase = {backgroundColor:'#111923',borderColor:'rgba(255,255,255,0.12)',borderWidth:2,borderRadius:12,paddingHorizontal:18,paddingVertical:13,justifyContent:'center',alignItems:'center'};
const smallButton = {backgroundColor:'#111923',borderColor:'rgba(255,255,255,0.12)',borderWidth:2,borderRadius:10,paddingHorizontal:14,paddingVertical:10,justifyContent:'center',alignItems:'center'};
const txt = (children,style={}) => <Text style={{...textStyle,...style}}>{children}</Text>;

function ActionButton({label,onPress,colors,active=false}) {
  return (
    <View focusable onPress={onPress}
      style={({focused})=>({...buttonBase,backgroundColor:active?colors.accent:colors.panel,borderColor:focused?colors.accent:active?colors.accent:'rgba(255,255,255,0.12)',minHeight:54})}>
      {txt(label,{fontSize:18,fontWeight:'bold',color:active?colors.bg:'#F4F7FA'})}
    </View>
  );
}

function InfoCard({title,subtitle,icon,colors,onPress}) {
  return (
    <View focusable onPress={onPress}
      style={({focused})=>({width:390,minHeight:170,backgroundColor:colors.panel,borderRadius:16,borderWidth:2,borderColor:focused?colors.accent:'rgba(255,255,255,0.10)',padding:20,justifyContent:'space-between'})}>
      <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
        {txt(icon,{fontSize:36,color:colors.accent})}
        {txt('›',{fontSize:28,color:colors.second})}
      </View>
      {txt(title,{fontSize:23,fontWeight:'bold'})}
      {txt(subtitle,{fontSize:15,color:'#8996A7'})}
    </View>
  );
}

function App() {
  const [tab,setTab] = useState('home');
  const [themeIndex,setThemeIndex] = useState(0);
  const [queue,setQueue] = useState([]);
  const [favorites,setFavorites] = useState([]);
  const [message,setMessage] = useState('مرحباً بك في بوابة TEaG3 العربية');
  const [detail,setDetail] = useState(null);
  const [query,setQuery] = useState('');
  const [gameFilter,setGameFilter] = useState('all');
  const colors = THEMES[themeIndex];

  const notify = value => setMessage(value);
  const back = () => {
    if (detail) { setDetail(null); return true; }
    if (tab !== 'home') { setTab('home'); return true; }
    notify('أنت في الصفحة الرئيسية');
    return true;
  };
  const openSearch = async () => {
    try {
      const result = await Keyboard.open({title:'البحث في TEaG3',text:query,maxLength:80,enter:'go'});
      if (result && result.status === 'done') { setQuery(result.text || ''); setTab('search'); }
    } catch (error) { notify('تعذر فتح لوحة البحث: '+error.message); }
  };
  const addQueue = item => {
    setQueue(previous=>[...previous.filter(x=>x.id!==item.id),item]);
    notify('أضيف العنصر إلى قائمة المتابعة. لا يوجد تنزيل فعلي في هذه النسخة.');
  };
  const toggleFavorite = item => {
    setFavorites(previous=>previous.includes(item.id)?previous.filter(x=>x!==item.id):[...previous,item.id]);
    notify('تم تحديث المفضلة');
  };
  const card = item => (
    <View key={item.id} style={{width:390,backgroundColor:colors.panel,borderRadius:15,borderWidth:1,borderColor:'rgba(255,255,255,0.10)',padding:17,gap:9}}>
      <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
        {txt(item.icon||'◈',{fontSize:34,color:colors.accent})}
        {txt(item.type||'تطبيق',{fontSize:13,color:colors.gold})}
      </View>
      {txt(item.name,{fontSize:21,fontWeight:'bold'})}
      {txt(item.genre||item.desc||item.size||'عنصر تجريبي',{fontSize:15,color:'#8996A7'})}
      <View style={{flexDirection:'row',gap:10,marginTop:5}}>
        <ActionButton label="التفاصيل" colors={colors} onPress={()=>setDetail(item)}/>
        <ActionButton label={favorites.includes(item.id)?'★':'☆'} colors={colors} onPress={()=>toggleFavorite(item)}/>
        {item.type!=='User backup' && <ActionButton label="إضافة" colors={colors} onPress={()=>addQueue(item)}/>}
      </View>
    </View>
  );

  const sectionTitle = (heading,sub='') => (
    <View style={{gap:6,marginBottom:18}}>
      {txt(heading,{fontSize:30,fontWeight:'bold'})}
      {sub ? txt(sub,{fontSize:15,color:'#8996A7'}) : null}
    </View>
  );

  const renderHome = () => (
    <ScrollView style={{flex:1}}>
      <View style={{...panelBase,backgroundColor:'#101C22',minHeight:245,justifyContent:'center',gap:14}}>
        {txt('بوابة TEaG3 العربية',{fontSize:17,color:colors.accent,fontWeight:'bold'})}
        {txt('مكتبتك الرقمية،\nبتجربة عربية موحّدة.',{fontSize:42,fontWeight:'bold',lineHeight:58})}
        {txt('واجهة مستقلة لاستعراض الألعاب والتطبيقات المنزلية وإدارة قوائمك.',{fontSize:19,color:'#AAB6C4'})}
        <View style={{flexDirection:'row',gap:12,marginTop:8}}>
          <ActionButton label="استعراض الألعاب" colors={colors} onPress={()=>setTab('games')}/>
          <ActionButton label="تخصيص الثيم" colors={colors} onPress={()=>setTab('themes')}/>
        </View>
      </View>
      <View style={{flexDirection:'row',gap:16,marginTop:18}}>
        <View style={{...panelBase,flex:1}}>{txt(String(GAMES.length),{fontSize:32,color:colors.accent,fontWeight:'bold'})}{txt('عناصر ألعاب تجريبية',mutedStyle)}</View>
        <View style={{...panelBase,flex:1}}>{txt(String(APPS.length),{fontSize:32,color:colors.second,fontWeight:'bold'})}{txt('تطبيقات توضيحية',mutedStyle)}</View>
        <View style={{...panelBase,flex:1}}>{txt(String(queue.length),{fontSize:32,color:colors.gold,fontWeight:'bold'})}{txt('قائمة المتابعة',mutedStyle)}</View>
      </View>
      <View style={{marginTop:22,gap:14}}>
        {sectionTitle('مختارات المكتبة','بيانات توضيحية وليست روابط تنزيل')}
        <View style={{flexDirection:'row',flexWrap:'wrap',gap:14}}>{GAMES.slice(0,3).map(card)}</View>
      </View>
    </ScrollView>
  );

  const renderGames = () => {
    const filtered = GAMES.filter(item => gameFilter === 'all' || item.type === gameFilter);
    return (
      <ScrollView style={{flex:1}}>
        {sectionTitle('مكتبة الألعاب','تصفح العناصر التجريبية حسب النوع')}
        <View style={{flexDirection:'row',gap:10,marginBottom:18}}>
          {[
            ['all','الكل'],
            ['Homebrew','Homebrew'],
            ['Freeware','Freeware'],
            ['User backup','نسخ المستخدم'],
          ].map(([value,label])=><ActionButton key={value} label={label} colors={colors} active={gameFilter===value} onPress={()=>setGameFilter(value)}/>)}
        </View>
        <View style={{flexDirection:'row',flexWrap:'wrap',gap:14}}>{filtered.map(card)}</View>
      </ScrollView>
    );
  };

  const renderApps = () => (
    <ScrollView style={{flex:1}}>
      {sectionTitle('التطبيقات المنزلية','أمثلة لتصنيف الأدوات والتطبيقات الحرة')}
      <View style={{flexDirection:'row',flexWrap:'wrap',gap:14}}>{APPS.map(card)}</View>
    </ScrollView>
  );

  const renderThemes = () => (
    <ScrollView style={{flex:1}}>
      {sectionTitle('مركز الثيمات','اختر واحداً من الأنماط السبعة')}
      <View style={{flexDirection:'row',flexWrap:'wrap',gap:14}}>
        {THEMES.map((theme,index)=>(
          <View key={theme.name} focusable onPress={()=>{setThemeIndex(index);notify('تم تطبيق ثيم '+theme.name);}}
            style={({focused})=>({width:390,padding:20,borderRadius:14,backgroundColor:theme.panel,borderWidth:3,borderColor:focused?theme.accent:themeIndex===index?theme.accent:'rgba(255,255,255,0.10)',gap:10})}>
            <View style={{flexDirection:'row',gap:7}}>
              {[theme.bg,theme.accent,theme.second,theme.gold].map(color=><View key={color} style={{height:10,flex:1,borderRadius:8,backgroundColor:color}}/>)}
            </View>
            {txt(theme.name,{fontSize:21,fontWeight:'bold'})}
            {txt(themeIndex===index?'الثيم الحالي':'تطبيق الثيم',{fontSize:14,color:theme.accent})}
          </View>
        ))}
      </View>
    </ScrollView>
  );

  const renderUpdates = () => (
    <ScrollView style={{flex:1}}>
      {sectionTitle('التحديثات وDLC','بيانات الألعاب المثبتة ستظهر بعد ربط خدمات النظام')}
      <View style={{...panelBase,gap:14}}>
        {txt('لا توجد بيانات أجهزة متصلة في نسخة الواجهة الحالية',{fontSize:21,fontWeight:'bold'})}
        {txt('سيعرض هذا التبويب إصدارات الألعاب المثبتة والتحديثات والمحتوى الإضافي المتوافق عند اكتمال ربط واجهات PS4.',mutedStyle)}
        {['إصدار اللعبة المثبت','التحديثات المتاحة','المحتوى الإضافي DLC'].map((label,index)=><View key={label} style={{...panelBase,flexDirection:'row',alignItems:'center',gap:15}}>{txt(['↻','⬆','＋'][index],{fontSize:28,color:colors.accent})}{txt(label,{fontSize:19})}</View>)}
      </View>
    </ScrollView>
  );

  const renderDownloads = () => (
    <ScrollView style={{flex:1}}>
      {sectionTitle('قائمة التنزيلات','قائمة متابعة محلية لهذه النسخة')}
      <View style={{flexDirection:'row',gap:12,marginBottom:15}}>
        {txt('العناصر: '+queue.length,{fontSize:19,color:colors.accent})}
        <ActionButton label="مسح القائمة" colors={colors} onPress={()=>{setQueue([]);notify('تم مسح القائمة');}}/>
      </View>
      {queue.length===0 ? <View style={panelBase}>{txt('القائمة فارغة',{fontSize:22,fontWeight:'bold'})}{txt('أضف عناصر تجريبية من تبويب الألعاب لاختبار شكل القائمة.',mutedStyle)}</View> :
        <View style={{gap:12}}>{queue.map(item=><View key={item.id} style={{...panelBase,flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>{txt(item.name,{fontSize:19})}<ActionButton label="إزالة" colors={colors} onPress={()=>setQueue(previous=>previous.filter(x=>x.id!==item.id))}/></View>)}</View>}
      <View style={{...panelBase,marginTop:16}}>{txt('ملاحظة: هذه قائمة واجهة فقط؛ لا يبدأ نقل ملفات أو تنزيل حقيقي.',{fontSize:15,color:colors.gold})}</View>
    </ScrollView>
  );

  const renderFiles = () => (
    <ScrollView style={{flex:1}}>
      {sectionTitle('مدير الملفات','واجهة مبدئية لإدارة ملفات المستخدم')}
      <View style={{...panelBase,gap:14}}>
        {txt('التخزين المحلي وUSB',{fontSize:22,fontWeight:'bold'})}
        {txt('سيُربط هذا التبويب بواجهات الملفات المسموح بها في بيئة PS4 بعد اختبارها على الجهاز. لا نعرض وحدات أو مسارات تخزين غير مؤكدة.',mutedStyle)}
        <ActionButton label="تحديث معلومات التخزين" colors={colors} onPress={()=>notify('قراءة التخزين غير مفعلة في نسخة الواجهة')}/>
        <ActionButton label="تثبيت ملف PKG اختاره المستخدم" colors={colors} onPress={()=>notify('سيتم ربط مثبت الحزم المحلي بعد التحقق من واجهة GoldHEN')}/>
      </View>
    </ScrollView>
  );

  const renderSearch = () => (
    <ScrollView style={{flex:1}}>
      {sectionTitle('البحث الشامل','استخدم لوحة المفاتيح في يد التحكم')}
      <View style={{...panelBase,gap:14}}>
        {txt('عبارة البحث: '+(query||'—'),{fontSize:21})}
        <ActionButton label="فتح لوحة البحث" colors={colors} onPress={openSearch}/>
        <View style={{flexDirection:'row',flexWrap:'wrap',gap:14}}>
          {[...GAMES,...APPS].filter(item=>!query||item.name.includes(query)).map(card)}
        </View>
      </View>
    </ScrollView>
  );

  const renderSettings = () => (
    <ScrollView style={{flex:1}}>
      {sectionTitle('الإعدادات','خيارات المظهر والواجهة')}
      <View style={{flexDirection:'row',flexWrap:'wrap',gap:14}}>
        <View style={{...panelBase,width:580,gap:14}}>
          {txt('المظهر',{fontSize:23,fontWeight:'bold'})}
          {txt('الثيم الحالي: '+colors.name,{fontSize:17,color:colors.accent})}
          <ActionButton label="فتح مركز الثيمات" colors={colors} onPress={()=>setTab('themes')}/>
        </View>
        <View style={{...panelBase,width:580,gap:14}}>
          {txt('اللغة والمنطقة',{fontSize:23,fontWeight:'bold'})}
          {txt('العربية · اتجاه RTL',{fontSize:17,color:colors.second})}
          {txt('تجهيز أولي لواجهة PS4 المستقلة.',mutedStyle)}
        </View>
        <View style={{...panelBase,width:580,gap:14}}>
          {txt('حول TEaG3',{fontSize:23,fontWeight:'bold'})}
          {txt('نسخة مستقلة قيد التطوير. بيانات المتجر المعروضة حالياً تجريبية.',mutedStyle)}
          {txt('استخدم فقط التطبيقات المنزلية والمواد الحرة أو الملفات التي تملك حق استخدامها.',{fontSize:15,color:colors.gold})}
        </View>
      </View>
    </ScrollView>
  );

  const pages = {home:renderHome,games:renderGames,apps:renderApps,themes:renderThemes,updates:renderUpdates,downloads:renderDownloads,files:renderFiles,search:renderSearch,settings:renderSettings};
  const pageTitle = NAV.find(item=>item[0]===tab)?.[1] || 'الرئيسية';

  return (
    <FocusScope autoFocus wrap onBack={back}>
      <View style={{width:1920,height:1080,backgroundColor:colors.bg,padding:24,direction:'rtl',gap:14}}>
        <View style={{height:82,flexDirection:'row',alignItems:'center',justifyContent:'space-between',borderBottomWidth:1,borderColor:'rgba(255,255,255,0.12)',paddingBottom:12}}>
          <View style={{gap:2}}>
            {txt('TEaG3',{fontSize:32,fontWeight:'bold',color:colors.accent})}
            {txt('بوابة PS4 العربية',{fontSize:14,color:'#8996A7'})}
          </View>
          {txt(pageTitle,{fontSize:28,fontWeight:'bold'})}
          {txt('محتوى قانوني فقط',{fontSize:14,color:colors.gold})}
        </View>
        <View style={{height:68,flexDirection:'row',gap:8,alignItems:'stretch'}}>
          {NAV.map(([id,label])=><View key={id} focusable onPress={()=>{setTab(id);setDetail(null);}}
            style={({focused})=>({flex:1,minWidth:0,backgroundColor:tab===id?colors.accent:colors.panel,borderRadius:10,borderWidth:2,borderColor:focused?colors.second:'rgba(255,255,255,0.08)',justifyContent:'center',alignItems:'center',paddingHorizontal:5})}>
            {txt(label,{fontSize:16,fontWeight:'bold',color:tab===id?colors.bg:'#F4F7FA'})}
          </View>)}
        </View>
        <View style={{flex:1,minHeight:0}}>
          {detail ? (
            <View style={{...panelBase,flex:1,gap:18,justifyContent:'center',alignItems:'center'}}>
              {txt(detail.icon||'◈',{fontSize:52,color:colors.accent})}
              {txt(detail.name,{fontSize:32,fontWeight:'bold'})}
              {txt(detail.desc||detail.genre||detail.type||'عنصر تجريبي',{fontSize:18,color:'#8996A7'})}
              <ActionButton label="إغلاق التفاصيل" colors={colors} onPress={()=>setDetail(null)}/>
            </View>
          ) : pages[tab]()}
        </View>
        <View style={{height:48,flexDirection:'row',alignItems:'center',justifyContent:'space-between',borderTopWidth:1,borderColor:'rgba(255,255,255,0.12)',paddingTop:8}}>
          {txt(message,{fontSize:14,color:colors.second})}
          {txt('D-pad تنقل   × تأكيد   ○ رجوع   OPTIONS إعدادات',{fontSize:13,color:'#8996A7'})}
        </View>
      </View>
    </FocusScope>
  );
}

AppRegistry.registerComponent('teag3-arabic-portal', () => App);
