function about(){
 popup('关于映语',`<div class="creditnote"><p>你好，我是 Shuyu。</p>我想试试，用 100 天反复听一部喜欢的电影，能不能把听懂的英语说出来。于是我做了映语，把《时空恋旅人》这套练习免费分享给你。希望我们都能坚持到第 100 天。<em>Shuyu</em></div>
 <div class="rights"><h3>欢迎一起练习</h3><p>无需登录，个人学习免费。欢迎分享本站原链接。进度只保存在当前浏览器，清除网站数据或更换设备后不会自动恢复。</p>
 <div class="rsection"><h3>© 2026 Shuyu · 映语 CineTalk</h3>
 <p>网站原创设计与原创练习由 Shuyu 制作。请保留署名，未经许可请勿重新打包、冒名发布或转售。</p><p>《时空恋旅人》（About Time，2013）的影片、对白及其他第三方素材版权归各自权利人。本站不提供影片或原声下载，请自备合法片源。</p></div></div>
`)
}
async function shareLink(){
 const url=document.querySelector('link[rel="canonical"]').href
 try{
   await navigator.clipboard.writeText(url)
   notify('免费学习链接已复制')
 }catch{
   popup('分享免费练习',`<p class="intro">复制下方链接，发给一起学英语的朋友。</p>
   <input id="siteLink" aria-label="免费练习网址" readonly value="${escapeText(url)}">
   ${button('close','完成','wide')}`)
   $('siteLink').select()
 }
}
