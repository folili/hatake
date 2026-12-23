/* three.js (c) 2010-2026 three.js authors, MIT License. 元のコードは walk/walk.mjs。node walk/build.cjs で作る。 */
var HatakeWalk=(()=>{var rl=Object.defineProperty;var jd=Object.getOwnPropertyDescriptor;var tp=Object.getOwnPropertyNames;var ep=Object.prototype.hasOwnProperty;var al=(i,t)=>{for(var e in t)rl(i,e,{get:t[e],enumerable:!0})},np=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of tp(t))!ep.call(i,s)&&s!==e&&rl(i,s,{get:()=>t[s],enumerable:!(n=jd(t,s))||n.enumerable});return i};var ip=i=>np(rl({},"__esModule",{value:!0}),i);var NM={};al(NM,{open:()=>DM});var Vu=0,Hl=1,Gu=2;var xs=1,Hu=2,tr=3,Ki=0,Un=1,we=2,_s=0,er=1,Wl=2,Xl=3,ql=4,Wu=5;var Ms=100,Xu=101,qu=102,Yu=103,Zu=104,Ju=200,$u=201,Ku=202,Qu=203,Yl=204,Zl=205,ju=206,tf=207,ef=208,nf=209,sf=210,rf=211,af=212,of=213,cf=214,fo=0,po=1,mo=2,Ws=3,go=4,xo=5,_o=6,Mo=7,ra=0,lf=1,hf=2,wi=0,Jl=1,$l=2,Kl=3,Ql=4,jl=5,th=6,aa=7;var eh=300,ys=301,nr=302,Qo=303,jo=304,Xs=1e3,Mi=1001,yo=1002,mn=1003,uf=1004;var oa=1005;var _n=1006,tc=1007;var di=1008;var Gn=1009,nh=1010,ih=1011,ir=1012,ec=1013,pi=1014,ii=1015,mi=1016,nc=1017,ic=1018,vs=1020,sh=35902,rh=35899,ah=1021,oh=1022,Jn=1023,Oi=1026,Bi=1027,sc=1028,rc=1029,Qi=1030,ac=1031;var oc=1033,ca=33776,la=33777,ha=33778,ua=33779,cc=35840,lc=35841,hc=35842,uc=35843,fc=36196,dc=37492,pc=37496,mc=37488,gc=37489,fa=37490,xc=37491,_c=37808,Mc=37809,yc=37810,vc=37811,Sc=37812,bc=37813,wc=37814,Ec=37815,Tc=37816,Ac=37817,Rc=37818,Cc=37819,Ic=37820,Pc=37821,Lc=36492,Dc=36494,Nc=36495,Uc=36283,Oc=36284,da=36285,Fc=36286;var Cr=2300,vo=2301,ho=2302,Dl=2303,Nl=2400,Ul=2401,Ol=2402;var ff=3200;var pa=0,df=1,zi="",Pn="srgb",Ir="srgb-linear",Pr="linear",Ve="srgb";var uo=7680;var ch=7682;var lh=514;var pf=519,mf=512,gf=513,xf=514,hh=515,_f=516,Mf=517,uh=518,fh=519,yf=35044;var dh="300 es",ti=2e3,qs=2001;function sp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function rp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vf(){let i=Lr("canvas");return i.style.display="block",i}var ru={},Ys=null;function ph(...i){let t="THREE."+i.shift();Ys?Ys("log",t,...i):console.log(t,...i)}function Sf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function fe(...i){i=Sf(i);let t="THREE."+i.shift();if(Ys)Ys("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function xe(...i){i=Sf(i);let t="THREE."+i.shift();if(Ys)Ys("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Tr(...i){let t=i.join(" ");t in ru||(ru[t]=!0,fe(...i))}function bf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var wf={[fo]:fo,[mo]:_o,[go]:go,[Ws]:xo,[po]:po,[_o]:mo,[Mo]:Mo,[xo]:Ws},yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ol=Math.PI/180,So=180/Math.PI;function sr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function Ie(i,t,e){return Math.max(t,Math.min(e,i))}function ap(i,t){return(i%t+t)%t}function cl(i,t,e){return(1-e)*i+e*t}function Ef(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function mh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function op(i,t){if(t.constructor===Float32Array)return i;let e=mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function cp(i,t){if(t.constructor===Float32Array)return i;let e=mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var vh=class vh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vh.prototype.isVector2=!0;var Kt=vh,Dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||c!==f||l!==p||h!==g){let d=c*f+l*p+h*g+u*x;d<0&&(f=-f,p=-p,g=-g,x=-x,d=-d);let m=1-o;if(d<.9995){let _=Math.acos(d),v=Math.sin(_);m=Math.sin(m*_)/v,o=Math.sin(o*_)/v,c=c*m+f*o,l=l*m+p*o,h=h*m+g*o,u=u*m+x*o}else{c=c*m+f*o,l=l*m+p*o,h=h*m+g*o,u=u*m+x*o;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*p-l*f,t[e+1]=c*g+h*f+l*u-o*p,t[e+2]=l*g+h*p+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Sh=class Sh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ll.copy(this).projectOnVector(t),this.sub(ll)}reflect(t){return this.sub(ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sh.prototype.isVector3=!0;var nt=Sh,ll=new nt,au=new Dn,bh=class bh{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=s[0],d=s[3],m=s[6],_=s[1],v=s[4],M=s[7],S=s[2],b=s[5],y=s[8];return r[0]=a*x+o*_+c*S,r[3]=a*d+o*v+c*b,r[6]=a*m+o*M+c*y,r[1]=l*x+h*_+u*S,r[4]=l*d+h*v+u*b,r[7]=l*m+h*M+u*y,r[2]=f*x+p*_+g*S,r[5]=f*d+p*v+g*b,r[8]=f*m+p*M+g*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,p=l*r-a*c,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Tr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hl.makeScale(t,e)),this}rotate(t){return Tr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hl.makeRotation(-t)),this}translate(t,e){return Tr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};bh.prototype.isMatrix3=!0;var _e=bh,hl=new _e,ou=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cu=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lp(){let i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ve&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ve&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ir]:{primaries:t,whitePoint:n,transfer:Pr,toXYZ:ou,fromXYZ:cu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:t,whitePoint:n,transfer:Ve,toXYZ:ou,fromXYZ:cu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),i}var De=lp();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rs,bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rs===void 0&&(Rs=Lr("canvas")),Rs.width=t.width,Rs.height=t.height;let s=Rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ui(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hp=0,Zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=sr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ul(s[a].image)):r.push(ul(s[a]))}else r=ul(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(fe("Texture: Unable to serialize Texture."),{})}var up=0,fl=new nt,zn=class i extends yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=_n,a=di,o=Jn,c=Gn,l=i.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=sr(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fl).x}get height(){return this.source.getSize(fl).y}get depth(){return this.source.getSize(fl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){fe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){fe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xs:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xs:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=eh;zn.DEFAULT_ANISOTROPY=1;var wh=class wh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],x=c[2],d=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+d)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,M=(p+1)/2,S=(m+1)/2,b=(h+f)/4,y=(u+x)/4,w=(g+d)/4;return v>M&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=b/n,r=y/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=y/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((d-g)*(d-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(d-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this.w=Ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this.w=Ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wh.prototype.isVector4=!0;var Je=wh,wo=class extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Je(0,0,t,e),this.scissorTest=!1,this.viewport=new Je(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends wo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Dr=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eo=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ko=class Ko{constructor(t,e,n,s,r,a,o,c,l,h,u,f,p,g,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,p,g,x,d)}set(t,e,n,s,r,a,o,c,l,h,u,f,p,g,x,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=g,m[11]=x,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ko().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),a=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,p=c*u,g=l*h,x=l*u;e[0]=f+x*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,p=c*u,g=l*h,x=l*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,p=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fp,t,dp)}lookAt(t,e,n){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Vi.crossVectors(n,Wn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Vi.crossVectors(n,Wn)),Vi.normalize(),za.crossVectors(Wn,Vi),s[0]=Vi.x,s[4]=za.x,s[8]=Wn.x,s[1]=Vi.y,s[5]=za.y,s[9]=Wn.y,s[2]=Vi.z,s[6]=za.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],d=n[10],m=n[14],_=n[3],v=n[7],M=n[11],S=n[15],b=s[0],y=s[4],w=s[8],R=s[12],E=s[1],A=s[5],L=s[9],P=s[13],T=s[2],N=s[6],U=s[10],F=s[14],B=s[3],D=s[7],O=s[11],k=s[15];return r[0]=a*b+o*E+c*T+l*B,r[4]=a*y+o*A+c*N+l*D,r[8]=a*w+o*L+c*U+l*O,r[12]=a*R+o*P+c*F+l*k,r[1]=h*b+u*E+f*T+p*B,r[5]=h*y+u*A+f*N+p*D,r[9]=h*w+u*L+f*U+p*O,r[13]=h*R+u*P+f*F+p*k,r[2]=g*b+x*E+d*T+m*B,r[6]=g*y+x*A+d*N+m*D,r[10]=g*w+x*L+d*U+m*O,r[14]=g*R+x*P+d*F+m*k,r[3]=_*b+v*E+M*T+S*B,r[7]=_*y+v*A+M*N+S*D,r[11]=_*w+v*L+M*U+S*O,r[15]=_*R+v*P+M*F+S*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],x=t[7],d=t[11],m=t[15],_=c*p-l*f,v=o*p-l*u,M=o*f-c*u,S=a*p-l*h,b=a*f-c*h,y=a*u-o*h;return e*(x*_-d*v+m*M)-n*(g*_-d*S+m*b)+s*(g*v-x*S+m*y)-r*(g*M-x*b+d*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],x=t[13],d=t[14],m=t[15],_=e*o-n*a,v=e*c-s*a,M=e*l-r*a,S=n*c-s*o,b=n*l-r*o,y=s*l-r*c,w=h*x-u*g,R=h*d-f*g,E=h*m-p*g,A=u*d-f*x,L=u*m-p*x,P=f*m-p*d,T=_*P-v*L+M*A+S*E-b*R+y*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/T;return t[0]=(o*P-c*L+l*A)*N,t[1]=(s*L-n*P-r*A)*N,t[2]=(x*y-d*b+m*S)*N,t[3]=(f*b-u*y-p*S)*N,t[4]=(c*E-a*P-l*R)*N,t[5]=(e*P-s*E+r*R)*N,t[6]=(d*M-g*y-m*v)*N,t[7]=(h*y-f*M+p*v)*N,t[8]=(a*L-o*E+l*w)*N,t[9]=(n*E-e*L-r*w)*N,t[10]=(g*b-x*M+m*_)*N,t[11]=(u*M-h*b-p*_)*N,t[12]=(o*R-a*A-c*w)*N,t[13]=(e*A-n*R+s*w)*N,t[14]=(x*v-g*S-d*_)*N,t[15]=(h*S-u*v+f*_)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,p=r*h,g=r*u,x=a*h,d=a*u,m=o*u,_=c*l,v=c*h,M=c*u,S=n.x,b=n.y,y=n.z;return s[0]=(1-(x+m))*S,s[1]=(p+M)*S,s[2]=(g-v)*S,s[3]=0,s[4]=(p-M)*b,s[5]=(1-(f+m))*b,s[6]=(d+_)*b,s[7]=0,s[8]=(g+v)*y,s[9]=(d-_)*y,s[10]=(1-(f+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Cs.set(s[0],s[1],s[2]).length(),o=Cs.set(s[4],s[5],s[6]).length(),c=Cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),oi.copy(this);let l=1/a,h=1/o,u=1/c;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,e.setFromRotationMatrix(oi),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=ti,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===ti)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===qs)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ti,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===ti)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===qs)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ko.prototype.isMatrix4=!0;var Re=Ko,Cs=new nt,oi=new Re,fp=new nt(0,0,0),dp=new nt(1,1,1),Vi=new nt,za=new nt,Wn=new nt,lu=new Re,hu=new Dn,kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hu.setFromEuler(this),this.setFromQuaternion(hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pp=0,uu=new nt,Is=new Dn,Ii=new Re,ka=new nt,_r=new nt,mp=new nt,gp=new Dn,fu=new nt(1,0,0),du=new nt(0,1,0),pu=new nt(0,0,1),mu={type:"added"},xp={type:"removed"},Ps={type:"childadded",child:null},dl={type:"childremoved",child:null},Mn=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new nt,e=new kn,n=new Dn,s=new nt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new _e}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(fu,t)}rotateY(t){return this.rotateOnAxis(du,t)}rotateZ(t){return this.rotateOnAxis(pu,t)}translateOnAxis(t,e){return uu.copy(t).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fu,t)}translateY(t){return this.translateOnAxis(du,t)}translateZ(t){return this.translateOnAxis(pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ka.copy(t):ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(_r,ka,this.up):Ii.lookAt(ka,_r,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(Ii),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(xe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mu),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null):xe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xp),dl.child=t,this.dispatchEvent(dl),dl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mu),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mn.DEFAULT_UP=new nt(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_p={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,n),m=this._getHandJoint(l,x);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_p)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Va={h:0,s:0,l:0};function pl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=De.workingColorSpace){if(t=ap(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=pl(a,r,t+1/3),this.g=pl(a,r,t),this.b=pl(a,r,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=Pn){function n(r){r!==void 0&&parseFloat(r)<1&&fe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:fe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);fe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pn){let n=Tf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):fe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pn){return De.workingToColorSpace(En.copy(this),t),Math.round(Ie(En.r*255,0,255))*65536+Math.round(Ie(En.g*255,0,255))*256+Math.round(Ie(En.b*255,0,255))}getHexString(t=Pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(En.copy(this),e);let n=En.r,s=En.g,r=En.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=Pn){De.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,s=En.b;return t!==Pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(Va);let n=cl(Gi.h,Va.h,e),s=cl(Gi.s,Va.s,e),r=cl(Gi.l,Va.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new pt;pt.NAMES=Tf;var Ur=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Or=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ci=new nt,Pi=new nt,ml=new nt,Li=new nt,Ls=new nt,Ds=new nt,gu=new nt,gl=new nt,xl=new nt,_l=new nt,Ml=new Je,yl=new Je,vl=new Je,qi=class i{constructor(t=new nt,e=new nt,n=new nt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ci.subVectors(s,e),Pi.subVectors(n,e),ml.subVectors(t,e);let a=ci.dot(ci),o=ci.dot(Pi),c=ci.dot(ml),l=Pi.dot(Pi),h=Pi.dot(ml),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Li.x),c.addScaledVector(a,Li.y),c.addScaledVector(o,Li.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ml.setScalar(0),yl.setScalar(0),vl.setScalar(0),Ml.fromBufferAttribute(t,e),yl.fromBufferAttribute(t,n),vl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ml,r.x),a.addScaledVector(yl,r.y),a.addScaledVector(vl,r.z),a}static isFrontFacing(t,e,n,s){return ci.subVectors(n,e),Pi.subVectors(t,e),ci.cross(Pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ci.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ls.subVectors(s,n),Ds.subVectors(r,n),gl.subVectors(t,n);let c=Ls.dot(gl),l=Ds.dot(gl);if(c<=0&&l<=0)return e.copy(n);xl.subVectors(t,s);let h=Ls.dot(xl),u=Ds.dot(xl);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Ls,a);_l.subVectors(t,r);let p=Ls.dot(_l),g=Ds.dot(_l);if(g>=0&&p<=g)return e.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ds,o);let d=h*g-p*u;if(d<=0&&u-h>=0&&p-g>=0)return gu.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(gu,o);let m=1/(d+x+f);return a=x*m,o=f*m,e.copy(n).addScaledVector(Ls,a).addScaledVector(Ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vi=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(t.matrixWorld),this.union(Ga)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mr),Ha.subVectors(this.max,Mr),Ns.subVectors(t.a,Mr),Us.subVectors(t.b,Mr),Os.subVectors(t.c,Mr),Hi.subVectors(Us,Ns),Wi.subVectors(Os,Us),os.subVectors(Ns,Os);let e=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-os.z,os.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,os.z,0,-os.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-os.y,os.x,0];return!Sl(e,Ns,Us,Os,Ha)||(e=[1,0,0,0,1,0,0,0,1],!Sl(e,Ns,Us,Os,Ha))?!1:(Wa.crossVectors(Hi,Wi),e=[Wa.x,Wa.y,Wa.z],Sl(e,Ns,Us,Os,Ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Di=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],li=new nt,Ga=new vi,Ns=new nt,Us=new nt,Os=new nt,Hi=new nt,Wi=new nt,os=new nt,Mr=new nt,Ha=new nt,Wa=new nt,cs=new nt;function Sl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){cs.fromArray(i,r);let o=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),c=t.dot(cs),l=e.dot(cs),h=n.dot(cs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var sn=new nt,Xa=new Kt,Mp=0,Ge=class extends yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yf,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=t!==void 0?mh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xa.fromBufferAttribute(this,e),Xa.applyMatrix3(t),this.setXY(e,Xa.x,Xa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):op(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cp(t,this.array)}};var Fr=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Br=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var rn=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},yp=new vi,yr=new nt,bl=new nt,ui=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(bl)),this.expandByPoint(yr.copy(t.center).sub(bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vp=0,jn=new Re,wl=new Mn,Fs=new nt,Xn=new vi,vr=new vi,dn=new nt,$e=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sp(t)?Br:Fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new _e().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,n){return jn.makeTranslation(t,e,n),this.applyMatrix4(jn),this}scale(t,e,n){return jn.makeScale(t,e,n),this.applyMatrix4(jn),this}lookAt(t){return wl.lookAt(t),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(Xn.min,vr.min),Xn.expandByPoint(dn),dn.addVectors(Xn.max,vr.max),Xn.expandByPoint(dn)):(Xn.expandByPoint(vr.min),Xn.expandByPoint(vr.max))}Xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)dn.fromBufferAttribute(o,l),c&&(Fs.fromBufferAttribute(t,l),dn.add(Fs)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new nt,c[R]=new nt;let h=new nt,u=new nt,f=new nt,p=new Kt,g=new Kt,x=new Kt,d=new nt,m=new nt;function _(R,E,A){l[R]=l[E]=l[A]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,A),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,E),x.fromBufferAttribute(r,A),u.sub(h),f.sub(h),g.sub(p),x.sub(p);let L=1/(g.x*x.y-x.x*g.y);isFinite(L)&&(d.copy(u).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(L),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(L),o[R].add(d),o[E].add(d),o[A].add(d),c[R].add(m),c[E].add(m),c[A].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,E=v.length;R<E;++R){let A=v[R],L=A.start,P=A.count;for(let T=L,N=L+P;T<N;T+=3)_(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let M=new nt,S=new nt,b=new nt,y=new nt;function w(R){b.fromBufferAttribute(s,R),y.copy(b);let E=o[R];M.copy(E),M.sub(b.multiplyScalar(b.dot(E))).normalize(),S.crossVectors(y,E);let L=S.dot(c[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,L)}for(let R=0,E=n.count;R<E;++R)l[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new nt,r=new nt,a=new nt,o=new nt,c=new nt,l=new nt,h=new nt,u=new nt;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),x=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,d),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,d),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let x=0,d=c.length;x<d;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let m=0;m<h;m++)f[g++]=l[p++]}return new Ge(f,h,u)}if(this.index===null)return fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var El=new nt,Sp=new nt,bp=new _e,hi=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=El.subVectors(n,e).cross(Sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(El),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bp.getNormalMatrix(t),s=this.coplanarPoint(El).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wp=0,Si=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=sr(),this.name="",this.type="Material",this.blending=er,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Zl,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){fe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){fe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ni=new nt,Tl=new nt,qa=new nt,Ya=new nt,zr=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tl.copy(t).add(e).multiplyScalar(.5),qa.copy(e).sub(t).normalize(),Ya.copy(this.origin).sub(Tl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qa),o=Ya.dot(this.direction),c=-Ya.dot(qa),l=Ya.lengthSq(),h=Math.abs(1-a*a),u,f,p,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tl).addScaledVector(qa,f),p}intersectSphere(t,e){if(t.radius<0)return null;Ni.subVectors(t.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,p=t.z-a.z,g=e.x-a.x,x=e.y-a.y,d=e.z-a.z,m=n.x-a.x,_=n.y-a.y,v=n.z-a.z,M=Math.abs(c),S=Math.abs(l),b=Math.abs(h),y,w,R,E,A,L,P,T,N,U,F,B;if(M>=S&&M>=b?(R=c,L=u,N=g,B=m,c>=0?(y=l,w=h,E=f,A=p,P=x,T=d,U=_,F=v):(y=h,w=l,E=p,A=f,P=d,T=x,U=v,F=_)):S>=b?(R=l,L=f,N=x,B=_,l>=0?(y=h,w=c,E=p,A=u,P=d,T=g,U=v,F=m):(y=c,w=h,E=u,A=p,P=g,T=d,U=m,F=v)):(R=h,L=p,N=d,B=v,h>=0?(y=c,w=l,E=u,A=f,P=g,T=x,U=m,F=_):(y=l,w=c,E=f,A=u,P=x,T=g,U=_,F=m)),R===0)return null;let D=y/R,O=w/R,k=1/R,G=E-D*L,J=A-O*L,V=P-D*N,H=T-O*N,tt=U-D*B,it=F-O*B,q=tt*H-it*V,K=G*it-J*tt,et=V*J-H*G;if(s){if(q<0||K<0||et<0)return null}else if((q<0||K<0||et<0)&&(q>0||K>0||et>0))return null;let Q=q+K+et;if(Q===0)return null;let gt=k*(q*L+K*N+et*B);return(Q>0?gt<0:gt>0)?null:this.at(gt/Q,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ei=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xu=new Re,ls=new zr,Za=new ui,_u=new nt,Ja=new nt,$a=new nt,Ka=new nt,Al=new nt,Qa=new nt,Mu=new nt,ja=new nt,de=class extends Mn{constructor(t=new $e,e=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Qa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Al.fromBufferAttribute(u,t),a?Qa.addScaledVector(Al,h):Qa.addScaledVector(Al.sub(e),h))}e.add(Qa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(Za.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Za,_u)===null||ls.origin.distanceToSquared(_u)>(t.far-t.near)**2))&&(xu.copy(r).invert(),ls.copy(t.ray).applyMatrix4(xu),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let d=f[g],m=a[d.materialIndex],_=Math.max(d.start,p.start),v=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let M=_,S=v;M<S;M+=3){let b=o.getX(M),y=o.getX(M+1),w=o.getX(M+2);s=to(this,m,t,n,l,h,u,b,y,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let _=o.getX(d),v=o.getX(d+1),M=o.getX(d+2);s=to(this,a,t,n,l,h,u,_,v,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let d=f[g],m=a[d.materialIndex],_=Math.max(d.start,p.start),v=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let M=_,S=v;M<S;M+=3){let b=M,y=M+1,w=M+2;s=to(this,m,t,n,l,h,u,b,y,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let _=d,v=d+1,M=d+2;s=to(this,a,t,n,l,h,u,_,v,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Ep(i,t,e,n,s,r,a,o){let c;if(t.side===Un?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ki,o),c===null)return null;ja.copy(o),ja.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ja);return l<e.near||l>e.far?null:{distance:l,point:ja.clone(),object:i}}function to(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Ja),i.getVertexPosition(c,$a),i.getVertexPosition(l,Ka);let h=Ep(i,t,e,n,Ja,$a,Ka,Mu);if(h){let u=new nt;qi.getBarycoord(Mu,Ja,$a,Ka,u),s&&(h.uv=qi.getInterpolatedAttribute(s,o,c,l,u,new Kt)),r&&(h.uv1=qi.getInterpolatedAttribute(r,o,c,l,u,new Kt)),a&&(h.normal=qi.getInterpolatedAttribute(a,o,c,l,u,new nt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new nt,materialIndex:0};qi.getNormal(Ja,$a,Ka,f.normal),h.face=f,h.barycoord=u}return h}var us=class extends zn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=mn,h=mn,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fs=class extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bs=new Re,yu=new Re,eo=[],vu=new vi,Tp=new Re,Sr=new de,br=new ui,ds=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),vu.copy(t.boundingBox).applyMatrix4(Bs),this.boundingBox.union(vu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),br.copy(t.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),t.ray.intersectsSphere(br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bs),yu.multiplyMatrices(n,Bs),Sr.matrixWorld=yu,Sr.raycast(t,eo);for(let a=0,o=eo.length;a<o;a++){let c=eo[a];c.instanceId=r,c.object=this,e.push(c)}eo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new us(new Float32Array(s*this.count),s,this.count,sc,ii));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hs=new ui,Ap=new Kt(.5,.5),no=new nt,bi=class{constructor(t=new hi,e=new hi,n=new hi,s=new hi,r=new hi,a=new hi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],x=r[9],d=r[10],m=r[11],_=r[12],v=r[13],M=r[14],S=r[15];if(s[0].setComponents(l-a,p-h,m-g,S-_).normalize(),s[1].setComponents(l+a,p+h,m+g,S+_).normalize(),s[2].setComponents(l+o,p+u,m+x,S+v).normalize(),s[3].setComponents(l-o,p-u,m-x,S-v).normalize(),n)s[4].setComponents(c,f,d,M).normalize(),s[5].setComponents(l-c,p-f,m-d,S-M).normalize();else if(s[4].setComponents(l-c,p-f,m-d,S-M).normalize(),e===ti)s[5].setComponents(l+c,p+f,m+d,S+M).normalize();else if(e===qs)s[5].setComponents(c,f,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){hs.center.set(0,0,0);let e=Ap.distanceTo(t.center);return hs.radius=.7071067811865476+e,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(no.x=s.normal.x>0?t.max.x:t.min.x,no.y=s.normal.y>0?t.max.y:t.min.y,no.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(no)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Su=new Re,To=class i{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Su.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bi),n[s].setFromProjectionMatrix(Su,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ni=class extends Si{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ao=new nt,Ro=new nt,bu=new Re,wr=new zr,io=new ui,Rl=new nt,wu=new nt,Co=class extends Mn{constructor(t=new $e,e=new ni){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ao.fromBufferAttribute(e,s-1),Ro.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ao.distanceTo(Ro);t.setAttribute("lineDistance",new rn(n,1))}else fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(s),io.radius+=r,t.ray.intersectsSphere(io)===!1)return;bu.copy(s).invert(),wr.copy(t.ray).applyMatrix4(bu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,d=g-1;x<d;x+=l){let m=h.getX(x),_=h.getX(x+1),v=so(this,t,wr,c,m,_,x);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(g-1),d=h.getX(p),m=so(this,t,wr,c,x,d,g-1);m&&e.push(m)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=p,d=g-1;x<d;x+=l){let m=so(this,t,wr,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=so(this,t,wr,c,g-1,p,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function so(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ao.fromBufferAttribute(o,s),Ro.fromBufferAttribute(o,r),e.distanceSqToSegment(Ao,Ro,Rl,wu)>n)return;Rl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Rl);if(!(l<t.near||l>t.far))return{distance:l,point:wu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Eu=new nt,Tu=new nt,fi=class extends Co{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Eu.fromBufferAttribute(e,s),Tu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Eu.distanceTo(Tu);t.setAttribute("lineDistance",new rn(n,1))}else fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var kr=class extends zn{constructor(t=[],e=ys,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Fi=class extends zn{constructor(t,e,n=pi,s,r,a,o=mn,c=mn,l,h=Oi,u=1){if(h!==Oi&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Vr=class extends Fi{constructor(t,e=pi,n=ys,s,r,a=mn,o=mn,c,l=Oi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Gr=class extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$s=class i extends $e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new rn(l,3)),this.setAttribute("normal",new rn(h,3)),this.setAttribute("uv",new rn(u,2));function g(x,d,m,_,v,M,S,b,y,w,R){let E=M/y,A=S/w,L=M/2,P=S/2,T=b/2,N=y+1,U=w+1,F=0,B=0,D=new nt;for(let O=0;O<U;O++){let k=O*A-P;for(let G=0;G<N;G++){let J=G*E-L;D[x]=J*_,D[d]=k*v,D[m]=T,l.push(D.x,D.y,D.z),D[x]=0,D[d]=0,D[m]=b>0?1:-1,h.push(D.x,D.y,D.z),u.push(G/y),u.push(1-O/w),F+=1}}for(let O=0;O<w;O++)for(let k=0;k<y;k++){let G=f+k+N*O,J=f+k+N*(O+1),V=f+(k+1)+N*(O+1),H=f+(k+1)+N*O;c.push(G,J,H),c.push(J,V,H),B+=6}o.addGroup(p,B,R),p+=B,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){fe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Kt:new nt);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new nt,s=[],r=[],a=[],o=new nt,c=new Re;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new nt)}r[0]=new nt,a[0]=new nt;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ie(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ie(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ks=class extends Yn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Kt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Io=class extends Ks{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Au=new nt,Ru=new nt,Cl=new gh,Il=new gh,Pl=new gh,Po=class extends Yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new nt){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Ru.subVectors(s[0],s[1]).add(s[0]),l=Ru);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Au.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Au),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),d=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),d<1e-4&&(d=x),Cl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,d),Il.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,d),Pl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,d)}else this.curveType==="catmullrom"&&(Cl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Il.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Pl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Cl.calc(c),Il.calc(c),Pl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Rp(i,t){let e=1-i;return e*e*t}function Cp(i,t){return 2*(1-i)*i*t}function Ip(i,t){return i*i*t}function Ar(i,t,e,n){return Rp(i,t)+Cp(i,e)+Ip(i,n)}function Pp(i,t){let e=1-i;return e*e*e*t}function Lp(i,t){let e=1-i;return 3*e*e*i*t}function Dp(i,t){return 3*(1-i)*i*i*t}function Np(i,t){return i*i*i*t}function Rr(i,t,e,n,s){return Pp(i,t)+Lp(i,e)+Dp(i,n)+Np(i,s)}var Hr=class extends Yn{constructor(t=new Kt,e=new Kt,n=new Kt,s=new Kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Kt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rr(t,s.x,r.x,a.x,o.x),Rr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lo=class extends Yn{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rr(t,s.x,r.x,a.x,o.x),Rr(t,s.y,r.y,a.y,o.y),Rr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wr=class extends Yn{constructor(t=new Kt,e=new Kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Kt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends Yn{constructor(t=new nt,e=new nt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends Yn{constructor(t=new Kt,e=new Kt,n=new Kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Kt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ar(t,s.x,r.x,a.x),Ar(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends Yn{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ar(t,s.x,r.x,a.x),Ar(t,s.y,r.y,a.y),Ar(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Kt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Cu(o,c.x,l.x,h.x,u.x),Cu(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Kt().fromArray(s))}return this}},Iu=Object.freeze({__proto__:null,ArcCurve:Io,CatmullRomCurve3:Po,CubicBezierCurve:Hr,CubicBezierCurve3:Lo,EllipseCurve:Ks,LineCurve:Wr,LineCurve3:Do,QuadraticBezierCurve:Xr,QuadraticBezierCurve3:No,SplineCurve:qr}),Uo=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Iu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Iu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Yr=class extends Uo{constructor(t){super(),this.type="Path",this.currentPoint=new Kt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wr(this.currentPoint.clone(),new Kt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xr(this.currentPoint.clone(),new Kt(t,e),new Kt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Hr(this.currentPoint.clone(),new Kt(t,e),new Kt(n,s),new Kt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Ks(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Yi=class extends Yr{constructor(t){super(t),this.uuid=sr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Yr().fromJSON(s))}return this}};function Up(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Af(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=kp(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,u=c;for(let f=e;f<s;f+=e){let p=i[f],g=i[f+1];p<o&&(o=p),g<c&&(c=g),p>h&&(h=p),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Zr(r,a,e,o,c,l,0),a}function Af(i,t,e,n,s){let r;if(s===Kp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Pu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Pu(a/n|0,i[a],i[a+1],r);return r&&Qs(r,r.next)&&($r(r),r=r.next),r}function ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Qs(e,e.next)||je(e.prev,e,e.next)===0)){if($r(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Xp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Fp(i,n,s,r):Op(i)){t.push(c.i,i.i,l.i),$r(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Bp(ps(i),t),Zr(i,t,e,n,s,r,2)):a===2&&zp(i,t,e,n,s,r):Zr(ps(i),t,e,n,s,r,1);break}}}function Op(i){let t=i.prev,e=i,n=i.next;if(je(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),p=Math.max(o,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&Er(s,o,r,c,a,l,g.x,g.y)&&je(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Fp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(je(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,p=Math.min(o,c,l),g=Math.min(h,u,f),x=Math.max(o,c,l),d=Math.max(h,u,f),m=Fl(p,g,t,e,n),_=Fl(x,d,t,e,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=m&&M&&M.z<=_;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=d&&v!==s&&v!==a&&Er(o,h,c,u,l,f,v.x,v.y)&&je(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=p&&M.x<=x&&M.y>=g&&M.y<=d&&M!==s&&M!==a&&Er(o,h,c,u,l,f,M.x,M.y)&&je(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=m;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=d&&v!==s&&v!==a&&Er(o,h,c,u,l,f,v.x,v.y)&&je(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=_;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=d&&M!==s&&M!==a&&Er(o,h,c,u,l,f,M.x,M.y)&&je(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Bp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Qs(n,s)&&Cf(n,e,e.next,s)&&Jr(n,s)&&Jr(s,n)&&(t.push(n.i,e.i,s.i),$r(e),$r(e.next),e=i=s),e=e.next}while(e!==i);return ps(e)}function zp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zp(a,o)){let c=If(a,o);a=ps(a,a.next),c=ps(c,c.next),Zr(a,t,e,n,s,r,0),Zr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function kp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Af(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Yp(l))}s.sort(Vp);for(let r=0;r<s.length;r++)e=Gp(s[r],e);return e}function Vp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Gp(i,t){let e=Hp(i,t);if(!e)return t;let n=If(e,i);return ps(n,n.next),ps(e,e.next)}function Hp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Qs(i,e))return e;do{if(Qs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Rf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Jr(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Wp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Wp(i,t){return je(i.prev,i,t.prev)<0&&je(t.next,i,i.next)<0}function Xp(i,t,e,n){let s=i;do s.z===0&&(s.z=Fl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qp(s)}function qp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Fl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Yp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Rf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Er(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Rf(i,t,e,n,s,r,a,o)}function Zp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Jp(i,t)&&(Jr(i,t)&&Jr(t,i)&&$p(i,t)&&(je(i.prev,i,t.prev)||je(i,t.prev,t))||Qs(i,t)&&je(i.prev,i,i.next)>0&&je(t.prev,t,t.next)>0)}function je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Qs(i,t){return i.x===t.x&&i.y===t.y}function Cf(i,t,e,n){let s=ao(je(i,t,e)),r=ao(je(i,t,n)),a=ao(je(e,n,i)),o=ao(je(e,n,t));return!!(s!==r&&a!==o||s===0&&ro(i,e,t)||r===0&&ro(i,n,t)||a===0&&ro(e,i,n)||o===0&&ro(e,t,n))}function ro(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ao(i){return i>0?1:i<0?-1:0}function Jp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Cf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Jr(i,t){return je(i.prev,i,i.next)<0?je(i,t,i.next)>=0&&je(i,i.prev,t)>=0:je(i,t,i.prev)<0||je(i,i.next,t)<0}function $p(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function If(i,t){let e=Bl(i.i,i.x,i.y),n=Bl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pu(i,t,e,n){let s=Bl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $r(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var zl=class{static triangulate(t,e,n=2){return Up(t,e,n)}},Hs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Lu(t),Du(n,t);let a=t.length;e.forEach(Lu);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Du(n,e[c]);let o=zl.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Lu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Du(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Kr=class i extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,p=[],g=[],x=[],d=[];for(let m=0;m<h;m++){let _=m*f-a;for(let v=0;v<l;v++){let M=v*u-r;g.push(M,-_,0),x.push(0,0,1),d.push(v/o),d.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<o;_++){let v=_+l*m,M=_+l*(m+1),S=_+1+l*(m+1),b=_+1+l*m;p.push(v,M,b),p.push(M,S,b)}this.setIndex(p),this.setAttribute("position",new rn(g,3)),this.setAttribute("normal",new rn(x,3)),this.setAttribute("uv",new rn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ms=class i extends $e{constructor(t=new Yi([new Kt(0,.5),new Kt(-.5,-.5),new Kt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new rn(s,3)),this.setAttribute("normal",new rn(r,3)),this.setAttribute("uv",new rn(a,2));function l(h){let u=s.length/3,f=h.extractPoints(e),p=f.shape,g=f.holes;Hs.isClockWise(p)===!1&&(p=p.reverse());for(let d=0,m=g.length;d<m;d++){let _=g[d];Hs.isClockWise(_)===!0&&(g[d]=_.reverse())}let x=Hs.triangulateShape(p,g);for(let d=0,m=g.length;d<m;d++){let _=g[d];p=p.concat(_)}for(let d=0,m=p.length;d<m;d++){let _=p[d];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let d=0,m=x.length;d<m;d++){let _=x[d],v=_[0]+u,M=_[1]+u,S=_[2]+u;n.push(v,M,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Qp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Qp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var gs=class i extends $e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new nt,f=new nt,p=[],g=[],x=[],d=[];for(let m=0;m<=n;m++){let _=[],v=m/n,M=a+v*o,S=t*Math.cos(M),b=Math.sqrt(t*t-S*S),y=0;m===0&&a===0?y=.5/e:m===n&&c===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let R=w/e,E=s+R*r;u.x=-b*Math.cos(E),u.y=S,u.z=b*Math.sin(E),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),d.push(R+y,1-v),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let v=h[m][_+1],M=h[m][_],S=h[m+1][_],b=h[m+1][_+1];(m!==0||a>0)&&p.push(v,M,b),(m!==n-1||c<Math.PI)&&p.push(M,S,b)}this.setIndex(p),this.setAttribute("position",new rn(g,3)),this.setAttribute("normal",new rn(x,3)),this.setAttribute("uv",new rn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Nu(s))s.isRenderTargetTexture?(fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Nu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Tn(i){let t={};for(let e=0;e<i.length;e++){let n=Ss(i[e]);for(let s in n)t[s]=n[s]}return t}function Nu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var Pf={clone:Ss,merge:Tn},tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tm,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new pt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Oo=class extends Vn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Nn=class extends Si{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new pt(16777215),this.specular=new pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pa,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=ra,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Te=class extends Si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pa,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=ra,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fo=class extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bo=class extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zo=class extends Zi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ul:r=t,o=2*e-n;break;case Ol:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ul:a=t,c=2*n-e;break;case Ol:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,d=x*g,m=-f*d+2*f*x-f*g,_=(1+f)*d+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-p)*d+(1.5+p)*x+.5*g,M=p*d-p*x;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+_*a[l+S]+v*a[c+S]+M*a[u+S];return r}},ko=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Vo=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Go=class extends Zi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),x=1-g;for(let d=0;d!==o;++d)r[d]=a[l+d]*x+a[c+d]*g;return r}let f=o*2,p=t-1;for(let g=0;g!==o;++g){let x=a[l+g],d=a[c+g],m=p*f+g*2,_=u[m],v=u[m+1],M=t*f+g*2,S=h[M],b=h[M+1],y=im(n,e,_,S,s);r[g]=Lf(y,x,v,b,d)}return r}};function Lf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function nm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function im(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Lf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=nm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zs(e,this.TimeBufferType),this.values=zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zs(t.times,Array),values:zs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),oo(t.settings)&&(n.settings={inTangents:zs(t.settings.inTangents,Array),outTangents:zs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Go(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Cr:e=this.InterpolantFactoryMethodDiscrete;break;case vo:e=this.InterpolantFactoryMethodLinear;break;case ho:e=this.InterpolantFactoryMethodSmooth;break;case Dl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return fe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return ho;case this.InterpolantFactoryMethodBezier:return Dl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;oo(this.settings)&&(Uu(this.settings.inTangents,t),Uu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;oo(this.settings)&&(Ou(this.settings.inTangents,t),Ou(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(xe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(xe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){xe("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){xe("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&rp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){xe("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ou(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=vo;var Ji=class extends Zn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Cr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};Ho.prototype.ValueTypeName="color";var Wo=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};Wo.prototype.ValueTypeName="number";var Xo=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Dn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Qr=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Xo(this.times,this.values,this.getValueSize(),t)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Zn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Cr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};qo.prototype.ValueTypeName="vector";var Yo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new Yo,Zo=class{constructor(t){this.manager=t!==void 0?t:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Zo.DEFAULT_MATERIAL_NAME="__DEFAULT";var jr=class extends Mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ta=class extends jr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ll=new Re,Fu=new nt,Bu=new nt,Jo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fu),Bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ll,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},co=new nt,lo=new Dn,_i=new nt,ea=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(co,lo,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,lo,_i.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(co,lo,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,lo,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xi=new nt,zu=new Kt,ku=new Kt,Ln=class extends ea{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=So*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ol*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return So*2*Math.atan(Math.tan(ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,zu,ku),e.subVectors(ku,zu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ol*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var na=class extends ea{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kl=class extends Jo{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ia=class extends jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new kl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var sa=class extends $e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ks=-90,Vs=1,js=class extends Mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(ks,Vs,t,e);s.layers=this.layers,this.add(s);let r=new Ln(ks,Vs,t,e);r.layers=this.layers,this.add(r);let a=new Ln(ks,Vs,t,e);a.layers=this.layers,this.add(a);let o=new Ln(ks,Vs,t,e);o.layers=this.layers,this.add(o);let c=new Ln(ks,Vs,t,e);c.layers=this.layers,this.add(c);let l=new Ln(ks,Vs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},$o=class extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _h="\\[\\]\\.:\\/",sm=new RegExp("["+_h+"]","g"),Mh="[^"+_h+"]",rm="[^"+_h.replace("\\.","")+"]",am=/((?:WC+[\/:])*)/.source.replace("WC",Mh),om=/(WCOD+)?/.source.replace("WCOD",rm),cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),lm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),hm=new RegExp("^"+am+om+cm+lm+"$"),um=["material","materials","bones","map"],Vl=class{constructor(t,e,n){let s=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sm,"")}static parseTrackName(t){let e=hm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);um.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;xe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Vl;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var OM=new Float32Array(1);var Eh=class Eh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Eh.prototype.isMatrix2=!0;var Gl=Eh;function yh(i,t,e,n){let s=fm(n);switch(e){case ah:return i*t;case sc:return i*t/s.components*s.byteLength;case rc:return i*t/s.components*s.byteLength;case Qi:return i*t*2/s.components*s.byteLength;case ac:return i*t*2/s.components*s.byteLength;case oh:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case oc:return i*t*4/s.components*s.byteLength;case ca:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lc:case uc:return Math.max(i,16)*Math.max(t,8)/4;case cc:case hc:return Math.max(i,8)*Math.max(t,8)/2;case fc:case dc:case mc:case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pc:case fa:case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lc:case Dc:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uc:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case da:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fm(i){switch(i){case Gn:case nh:return{byteLength:1,components:1};case ir:case ih:case mi:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case pi:case ec:case ii:return{byteLength:4,components:1};case sh:case rh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ed(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function pm(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Am=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Rm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Cm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Bm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,zm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,a0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,o0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,f0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,d0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,w0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,D0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,j0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ig=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,og=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,cg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Sg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,bg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ag=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Cg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ig=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Dg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ng=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ug=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Og=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,zg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Hg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ee={alphahash_fragment:mm,alphahash_pars_fragment:gm,alphamap_fragment:xm,alphamap_pars_fragment:_m,alphatest_fragment:Mm,alphatest_pars_fragment:ym,aomap_fragment:vm,aomap_pars_fragment:Sm,batching_pars_vertex:bm,batching_vertex:wm,begin_vertex:Em,beginnormal_vertex:Tm,bsdfs:Am,iridescence_fragment:Rm,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Im,clipping_planes_pars_fragment:Pm,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Dm,color_fragment:Nm,color_pars_fragment:Um,color_pars_vertex:Om,color_vertex:Fm,common:Bm,defaultnormal_vertex:zm,displacementmap_pars_vertex:km,displacementmap_vertex:Vm,emissivemap_fragment:Gm,emissivemap_pars_fragment:Hm,colorspace_fragment:Wm,colorspace_pars_fragment:Xm,envmap_fragment:qm,envmap_common_pars_fragment:Ym,envmap_pars_fragment:Zm,envmap_pars_vertex:Jm,envmap_physical_pars_fragment:a0,envmap_vertex:$m,fog_vertex:Km,fog_pars_vertex:Qm,fog_fragment:jm,fog_pars_fragment:t0,gradientmap_pars_fragment:e0,lightmap_pars_fragment:n0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:s0,lights_pars_begin:r0,lights_toon_fragment:o0,lights_toon_pars_fragment:c0,lights_phong_fragment:l0,lights_phong_pars_fragment:h0,lights_physical_fragment:u0,lights_physical_pars_fragment:f0,lights_fragment_begin:d0,lights_fragment_maps:p0,lights_fragment_end:m0,lightprobes_pars_fragment:g0,logdepthbuf_fragment:x0,logdepthbuf_pars_fragment:_0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:y0,map_fragment:v0,map_pars_fragment:S0,map_particle_fragment:b0,map_particle_pars_fragment:w0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:T0,morphinstance_vertex:A0,morphcolor_vertex:R0,morphnormal_vertex:C0,morphtarget_pars_vertex:I0,morphtarget_vertex:P0,normal_fragment_begin:L0,normal_fragment_maps:D0,normal_pars_fragment:N0,normal_pars_vertex:U0,normal_vertex:O0,normalmap_pars_fragment:F0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:z0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:V0,opaque_fragment:G0,packing:H0,premultiplied_alpha_fragment:W0,project_vertex:X0,dithering_fragment:q0,dithering_pars_fragment:Y0,roughnessmap_fragment:Z0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:K0,shadowmap_vertex:Q0,shadowmask_pars_fragment:j0,skinbase_vertex:tg,skinning_pars_vertex:eg,skinning_vertex:ng,skinnormal_vertex:ig,specularmap_fragment:sg,specularmap_pars_fragment:rg,tonemapping_fragment:ag,tonemapping_pars_fragment:og,transmission_fragment:cg,transmission_pars_fragment:lg,uv_pars_fragment:hg,uv_pars_vertex:ug,uv_vertex:fg,worldpos_vertex:dg,background_vert:pg,background_frag:mg,backgroundCube_vert:gg,backgroundCube_frag:xg,cube_vert:_g,cube_frag:Mg,depth_vert:yg,depth_frag:vg,distance_vert:Sg,distance_frag:bg,equirect_vert:wg,equirect_frag:Eg,linedashed_vert:Tg,linedashed_frag:Ag,meshbasic_vert:Rg,meshbasic_frag:Cg,meshlambert_vert:Ig,meshlambert_frag:Pg,meshmatcap_vert:Lg,meshmatcap_frag:Dg,meshnormal_vert:Ng,meshnormal_frag:Ug,meshphong_vert:Og,meshphong_frag:Fg,meshphysical_vert:Bg,meshphysical_frag:zg,meshtoon_vert:kg,meshtoon_frag:Vg,points_vert:Gg,points_frag:Hg,shadow_vert:Wg,shadow_frag:Xg,sprite_vert:qg,sprite_frag:Yg},Yt={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Ti={basic:{uniforms:Tn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:Tn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:Tn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:Tn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:Tn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new pt(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:Tn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:Tn([Yt.points,Yt.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:Tn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:Tn([Yt.common,Yt.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:Tn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:Tn([Yt.sprite,Yt.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:Tn([Yt.common,Yt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:Tn([Yt.lights,Yt.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};Ti.physical={uniforms:Tn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var Bc={r:0,b:0,g:0},Zg=new Re,nd=new _e;nd.set(-1,0,0,0,1,0,0,0,1);function Jg(i,t,e,n,s,r){let a=new pt(0),o=s===!0?0:1,c,l,h=null,u=0,f=null;function p(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let M=_.backgroundBlurriness>0;v=t.get(v,M)}return v}function g(_){let v=!1,M=p(_);M===null?d(a,o):M&&M.isColor&&(d(M,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,v){let M=p(v);M&&M.isCubeTexture?(l===void 0&&(l=new de(new $s(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:Ss(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,b,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(nd),l.material.toneMapped=De.getTransfer(M.colorSpace)!==Ve,(h!==M||u!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new de(new Kr(2,2),new Vn({name:"BackgroundMaterial",uniforms:Ss(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=De.getTransfer(M.colorSpace)!==Ve,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,v){_.getRGB(Bc,xh(i)),e.buffers.color.setClear(Bc.r,Bc.g,Bc.b,v,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),o=v,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,d(a,o)},render:g,addToRenderList:x,dispose:m}}function $g(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(A,L,P,T,N){let U=!1,F=u(A,T,P,L);r!==F&&(r=F,l(r.object)),U=p(A,T,P,N),U&&g(A,T,P,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,M(A,L,P,T),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function u(A,L,P,T){let N=T.wireframe===!0,U=n[L.id];U===void 0&&(U={},n[L.id]=U);let F=A.isInstancedMesh===!0?A.id:0,B=U[F];B===void 0&&(B={},U[F]=B);let D=B[P.id];D===void 0&&(D={},B[P.id]=D);let O=D[N];return O===void 0&&(O=f(c()),D[N]=O),O}function f(A){let L=[],P=[],T=[];for(let N=0;N<e;N++)L[N]=0,P[N]=0,T[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:T,object:A,attributes:{},index:null}}function p(A,L,P,T){let N=r.attributes,U=L.attributes,F=0,B=P.getAttributes();for(let D in B)if(B[D].location>=0){let k=N[D],G=U[D];if(G===void 0&&(D==="instanceMatrix"&&A.instanceMatrix&&(G=A.instanceMatrix),D==="instanceColor"&&A.instanceColor&&(G=A.instanceColor)),k===void 0||k.attribute!==G||G&&k.data!==G.data)return!0;F++}return r.attributesNum!==F||r.index!==T}function g(A,L,P,T){let N={},U=L.attributes,F=0,B=P.getAttributes();for(let D in B)if(B[D].location>=0){let k=U[D];k===void 0&&(D==="instanceMatrix"&&A.instanceMatrix&&(k=A.instanceMatrix),D==="instanceColor"&&A.instanceColor&&(k=A.instanceColor));let G={};G.attribute=k,k&&k.data&&(G.data=k.data),N[D]=G,F++}r.attributes=N,r.attributesNum=F,r.index=T}function x(){let A=r.newAttributes;for(let L=0,P=A.length;L<P;L++)A[L]=0}function d(A){m(A,0)}function m(A,L){let P=r.newAttributes,T=r.enabledAttributes,N=r.attributeDivisors;P[A]=1,T[A]===0&&(i.enableVertexAttribArray(A),T[A]=1),N[A]!==L&&(i.vertexAttribDivisor(A,L),N[A]=L)}function _(){let A=r.newAttributes,L=r.enabledAttributes;for(let P=0,T=L.length;P<T;P++)L[P]!==A[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function v(A,L,P,T,N,U,F){F===!0?i.vertexAttribIPointer(A,L,P,N,U):i.vertexAttribPointer(A,L,P,T,N,U)}function M(A,L,P,T){x();let N=T.attributes,U=P.getAttributes(),F=L.defaultAttributeValues;for(let B in U){let D=U[B];if(D.location>=0){let O=N[B];if(O===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(O=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(O=A.instanceColor)),O!==void 0){let k=O.normalized,G=O.itemSize,J=t.get(O);if(J===void 0)continue;let V=J.buffer,H=J.type,tt=J.bytesPerElement,it=H===i.INT||H===i.UNSIGNED_INT||O.gpuType===ec;if(O.isInterleavedBufferAttribute){let q=O.data,K=q.isInterleavedBuffer===!0?q.stride:q.itemSize,et=O.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let Q=0;Q<D.locationSize;Q++)m(D.location+Q,q.meshPerAttribute);A.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Q=0;Q<D.locationSize;Q++)d(D.location+Q);i.bindBuffer(i.ARRAY_BUFFER,V);for(let Q=0;Q<D.locationSize;Q++)v(D.location+Q,G/D.locationSize,H,k,K*tt,(et+G/D.locationSize*Q)*tt,it)}else{if(O.isInstancedBufferAttribute){for(let q=0;q<D.locationSize;q++)m(D.location+q,O.meshPerAttribute);A.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let q=0;q<D.locationSize;q++)d(D.location+q);i.bindBuffer(i.ARRAY_BUFFER,V);for(let q=0;q<D.locationSize;q++)v(D.location+q,G/D.locationSize,H,k,G*tt,G/D.locationSize*q*tt,it)}}else if(F!==void 0){let k=F[B];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(D.location,k);break;case 3:i.vertexAttrib3fv(D.location,k);break;case 4:i.vertexAttrib4fv(D.location,k);break;default:i.vertexAttrib1fv(D.location,k)}}}}_()}function S(){R();for(let A in n){let L=n[A];for(let P in L){let T=L[P];for(let N in T){let U=T[N];for(let F in U)h(U[F].object),delete U[F];delete T[N]}}delete n[A]}}function b(A){if(n[A.id]===void 0)return;let L=n[A.id];for(let P in L){let T=L[P];for(let N in T){let U=T[N];for(let F in U)h(U[F].object),delete U[F];delete T[N]}}delete n[A.id]}function y(A){for(let L in n){let P=n[L];for(let T in P){let N=P[T];if(N[A.id]===void 0)continue;let U=N[A.id];for(let F in U)h(U[F].object),delete U[F];delete N[A.id]}}}function w(A){for(let L in n){let P=n[L],T=A.isInstancedMesh===!0?A.id:0,N=P[T];if(N!==void 0){for(let U in N){let F=N[U];for(let B in F)h(F[B].object),delete F[B];delete N[U]}delete P[T],Object.keys(P).length===0&&delete n[L]}}}function R(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:d,disableUnusedAttributes:_}}function Kg(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let p=0;p<h;p++)f+=l[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Jn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let w=y===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Gn&&y!==ii&&!w&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(fe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:M,maxSamples:S,samples:b}}function jg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new hi,o=new _e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,d=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!d)r?h(null):l();else{let _=r?0:n,v=_*4,M=m.clippingState||null;c.value=M,M=h(g,f,v,p);for(let S=0;S!==v;++S)M[S]=e[S];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,d=null;if(x!==0){if(d=c.value,g!==!0||d===null){let m=p+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(d===null||d.length<m)&&(d=new Float32Array(m));for(let v=0,M=p;v!==x;++v,M+=4)a.copy(u[v]).applyMatrix4(_,o),a.normal.toArray(d,M),d[M+3]=a.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}var xa=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new $s(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:_s});r.uniforms.tEquirect.value=e;let a=new de(s,r),o=e.minFilter;return e.minFilter===di&&(e.minFilter=_n),new js(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Nf=256,t1=3,e1=20,id=256,sd=16,n1=3,i1=new nt,s1=new pt,kc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new js(1,10,null),this._boxMesh=new de(new $s(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=i1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(s1));let d=new js(n,s,h);return d.position.copy(o),d.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Nf,Ef(t))}_fromTexture(t,e){t.mapping===ys||t.mapping===nr?this._setSize(t.image.length===0?Nf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Uf(t,!1,!1),n=Math.log2(t)-t1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Uf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ys||t.mapping===nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ff()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Of()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=r1(),this._integrationMaterial=a1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/sd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-n1)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(id*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=o1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Uf(i,t,e){return new xa(i,{minFilter:di,generateMipmaps:t,type:mi,colorSpace:Ir,depthBuffer:e})}function _a(i,t,e){return new Vn({name:i,uniforms:t,vertexShader:Ee.cube_vert,fragmentShader:e,side:Un,blending:_s,depthTest:!1,depthWrite:!1})}function r1(){return _a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${id}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function a1(){return _a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function o1(){return _a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Of(){return _a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ff(){return _a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function c1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Qo||p===jo)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new xa(g.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,g=p===Qo||p===jo,x=p===ys||p===nr;if(g||x){let d=e.get(f),m=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new kc(i)),d=g?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let _=f.image;return g&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new kc(i)),d=g?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function o(f,p){return p===Qo?f.mapping=ys:p===jo&&(f.mapping=nr),f}function c(f){let p=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&p++;return p===g}function l(f){let p=f.target;p.removeEventListener("dispose",l);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function l1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Tr("WebGLRenderer: "+n+" extension not supported."),s}}}function h1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let d in x)t.update(x[d],i.ARRAY_BUFFER)}function u(g){let x=g.index,d=g.attributes.position,m=0;if(d===void 0)return;let _=x!==null?x.array.length:d.array.length/3-1,v=d.count>=65535?Br:Fr,M=new v(Math.ceil(_/3)*6,1),S=M.array;if(x!==null){let y=x.array;m=x.version;for(let w=0,R=0;w<_;w+=3){let E=y[w+0],A=y[w+1],L=y[w+2];S[R++]=E,S[R++]=A,S[R++]=A,S[R++]=L,S[R++]=L,S[R++]=E}}else{m=d.version;for(let y=0,w=0;y<_;y+=3){let R=y+0,E=y+1,A=y+2;S[w++]=R,S[w++]=E,S[w++]=E,S[w++]=A,S[w++]=A,S[w++]=R}}M.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,M)}function f(g){let x=r.get(g);if(x){let d=g.index;d!==null&&x.version<d.version&&u(g)}else u(g);return r.get(g)}function p(){for(let g in s){let x=s[g].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:p}}function u1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function l(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*a,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let x=0;for(let d=0;d<p;d++)x+=f[d];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function f1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function d1(i,t,e){let n=new WeakMap,s=new Je;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let R=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let M=o.attributes.position.count*v,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*S*4*u),y=new Dr(b,M,S,u);y.type=ii,y.needsUpdate=!0;let w=v*4;for(let E=0;E<u;E++){let A=d[E],L=m[E],P=_[E],T=M*S*4*E;for(let N=0;N<A.count;N++){let U=N*w;p===!0&&(s.fromBufferAttribute(A,N),b[T+U+0]=s.x,b[T+U+1]=s.y,b[T+U+2]=s.z,b[T+U+3]=0),g===!0&&(s.fromBufferAttribute(L,N),b[T+U+4]=s.x,b[T+U+5]=s.y,b[T+U+6]=s.z,b[T+U+7]=0),x===!0&&(s.fromBufferAttribute(P,N),b[T+U+8]=s.x,b[T+U+9]=s.y,b[T+U+10]=s.z,b[T+U+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new Kt(M,S)},n.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function p1(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var m1={[Jl]:"LINEAR_TONE_MAPPING",[$l]:"REINHARD_TONE_MAPPING",[Kl]:"CINEON_TONE_MAPPING",[Ql]:"ACES_FILMIC_TONE_MAPPING",[th]:"AGX_TONE_MAPPING",[aa]:"NEUTRAL_TONE_MAPPING",[jl]:"CUSTOM_TONE_MAPPING"};function g1(i,t,e,n,s,r){let a=new qn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new $e;h.setAttribute("position",new rn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rn([0,2,0,0,2,0],2));let u=new Oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new de(h,u),p=new na(-1,1,1,-1,0,1),g=null,x=null,d=!1,m,_=null,v=[],M=!1;this.setSize=function(S,b){a.setSize(S,b),o!==null&&o.setSize(S,b),c!==null&&c.setSize(S,b);for(let y=0;y<v.length;y++){let w=v[y];w.setSize&&w.setSize(S,b)}},this.setEffects=function(S){v=S,M=v.length>0&&v[0].isRenderPass===!0;let b=a.width,y=a.height;v.length>0&&o===null&&(o=new qn(b,y,{type:mi,depthBuffer:!1,stencilBuffer:!1}),c=new qn(b,y,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&v.some(R=>R.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new Fi(b,y),r===!0&&(l.format=Bi,l.type=vs)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let R=0;R<v.length;R++){let E=v[R];E.setSize&&E.setSize(b,y),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(S,b){if(d||S.toneMapping===wi&&v.length===0)return!1;if(_=b,b!==null){let y=b.width,w=b.height;(a.width!==y||a.height!==w)&&this.setSize(y,w)}return M===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=wi,!0},this.hasRenderPass=function(){return M},this.end=function(S,b){S.toneMapping=m,d=!0;let y=a,w=o;for(let R=0;R<v.length;R++){let E=v[R];E.enabled!==!1&&(E.render(S,w,y,b),E.needsSwap!==!1&&(y=w,w=w===o?c:o))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,u.defines={},De.getTransfer(g)===Ve&&(u.defines.SRGB_TRANSFER="");let R=m1[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,S.setRenderTarget(_),S.render(f,p),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var rd=new zn,ad=new Fi(1,1),od=new Vr(1),cd=new Dr,ld=new Eo,hd=new kr,Bf=[],zf=[],kf=new Float32Array(16),Vf=new Float32Array(9),Gf=new Float32Array(4);function ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bf[s];if(r===void 0&&(r=new Float32Array(s),Bf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Gc(i,t){let e=zf[t];e===void 0&&(e=new Int32Array(t),zf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function x1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function v1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;Gf.set(n),i.uniformMatrix2fv(this.addr,!1,Gf),ln(e,n)}}function S1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;Vf.set(n),i.uniformMatrix3fv(this.addr,!1,Vf),ln(e,n)}}function b1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;kf.set(n),i.uniformMatrix4fv(this.addr,!1,kf),ln(e,n)}}function w1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function R1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function Hc(i){return i.version===0&&(i.compareFunction=fh,i.needsUpdate=!0),i}function L1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Hc(ad):r=rd,e.setTexture2D(t||r,s)}function D1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ld,s)}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Hc(od):r=hd,e.setTextureCube(t||r,s)}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cd,s)}function O1(i){switch(i){case 5126:return x1;case 35664:return _1;case 35665:return M1;case 35666:return y1;case 35674:return v1;case 35675:return S1;case 35676:return b1;case 5124:case 35670:return w1;case 35667:case 35671:return E1;case 35668:case 35672:return T1;case 35669:case 35673:return A1;case 5125:return R1;case 36294:return C1;case 36295:return I1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return U1}}function F1(i,t){i.uniform1fv(this.addr,t)}function B1(i,t){let e=ar(t,this.size,2);i.uniform2fv(this.addr,e)}function z1(i,t){let e=ar(t,this.size,3);i.uniform3fv(this.addr,e)}function k1(i,t){let e=ar(t,this.size,4);i.uniform4fv(this.addr,e)}function V1(i,t){let e=ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function G1(i,t){let e=ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function H1(i,t){let e=ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function W1(i,t){i.uniform1iv(this.addr,t)}function X1(i,t){i.uniform2iv(this.addr,t)}function q1(i,t){i.uniform3iv(this.addr,t)}function Y1(i,t){i.uniform4iv(this.addr,t)}function Z1(i,t){i.uniform1uiv(this.addr,t)}function J1(i,t){i.uniform2uiv(this.addr,t)}function $1(i,t){i.uniform3uiv(this.addr,t)}function K1(i,t){i.uniform4uiv(this.addr,t)}function Q1(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Hc(ad):a=rd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function j1(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ld,r[a])}function tx(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Hc(od):a=hd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ex(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cd,r[a])}function nx(i){switch(i){case 5126:return F1;case 35664:return B1;case 35665:return z1;case 35666:return k1;case 35674:return V1;case 35675:return G1;case 35676:return H1;case 5124:case 35670:return W1;case 35667:case 35671:return X1;case 35668:case 35672:return q1;case 35669:case 35673:return Y1;case 5125:return Z1;case 36294:return J1;case 36295:return $1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return ex}}var Rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=O1(e.type)}},Ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nx(e.type)}},Ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;function Hf(i,t){i.seq.push(t),i.map[t.id]=t}function ix(i,t,e){let n=i.name,s=n.length;for(Th.lastIndex=0;;){let r=Th.exec(n),a=Th.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Hf(e,l===void 0?new Rh(o,i,t):new Ch(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Ih(o),Hf(e,u)),e=u}}}var rr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);ix(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Wf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sx=37297,rx=0;function ax(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Xf=new _e;function ox(i){De._getMatrix(Xf,De.workingColorSpace,i);let t=`mat3( ${Xf.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(i)){case Pr:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return fe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ax(i.getShaderSource(t),o)}else return r}function cx(i,t){let e=ox(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lx={[Jl]:"Linear",[$l]:"Reinhard",[Kl]:"Cineon",[Ql]:"ACESFilmic",[th]:"AgX",[aa]:"Neutral",[jl]:"Custom"};function hx(i,t){let e=lx[t];return e===void 0?(fe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zc=new nt;function ux(){De.getLuminanceCoefficients(zc);let i=zc.x.toFixed(4),t=zc.y.toFixed(4),e=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function dx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function px(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ga(i){return i!==""}function Yf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(i){return i.replace(mx,gx)}function gx(i,t){let e=Ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ph(e)}var xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(i){return i.replace(xx,_x)}function _x(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $f(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Mx={[xs]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function yx(i){return Mx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vx={[nr]:"ENVMAP_MODE_REFRACTION"};function Sx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bx={[ra]:"ENVMAP_BLENDING_MULTIPLY",[lf]:"ENVMAP_BLENDING_MIX",[hf]:"ENVMAP_BLENDING_ADD"};function wx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ex(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=yx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Sx(e),u=wx(e),f=fx(e),p=dx(r),g=s.createProgram(),x,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ga).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ga).join(`
`),d.length>0&&(d+=`
`)):(x=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),d=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?Ee.tonemapping_pars_fragment:"",e.toneMapping!==wi?hx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,cx("linearToOutputTexel",e.outputColorSpace),ux(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ga).join(`
`)),a=Ph(a),a=Yf(a,e),a=Zf(a,e),o=Ph(o),o=Yf(o,e),o=Zf(o,e),a=Jf(a),o=Jf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=m+x+a,v=m+d+o,M=Wf(s,s.VERTEX_SHADER,_),S=Wf(s,s.FRAGMENT_SHADER,v);s.attachShader(g,M),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(E){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(S)||"",T=A.trim(),N=L.trim(),U=P.trim(),F=!0,B=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,S);else{let D=qf(s,M,"vertex"),O=qf(s,S,"fragment");xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+T+`
`+D+`
`+O)}else T!==""?fe("WebGLProgram: Program Info Log:",T):(N===""||U==="")&&(B=!1);B&&(E.diagnostics={runnable:F,programLog:T,vertexShader:{log:N,prefix:x},fragmentShader:{log:U,prefix:d}})}s.deleteShader(M),s.deleteShader(S),y=new rr(s,g),w=px(s,g)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,sx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=S,this}var Tx=0,Lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dh(t),e.set(t,n)),n}},Dh=class{constructor(t){this.id=Tx++,this.code=t,this.usedTimes=0}};function Ax(i){return i===Qi||i===fa||i===da}function Rx(i,t,e,n,s,r){let a=new Nr,o=new Lh,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,w,R,E,A,L){let P=E.fog,T=A.geometry,N=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?E.environment:null,U=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,F=t.get(y.envMap||N,U),B=f[y.type],D=n.precision;y.precision!==null&&(D=n.getMaxPrecision(y.precision),D!==y.precision&&fe("WebGLProgram.getParameters:",y.precision,"not supported, using",D,"instead."));let O=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,k=O!==void 0?O.length:0,G=0;T.morphAttributes.position!==void 0&&(G=1),T.morphAttributes.normal!==void 0&&(G=2),T.morphAttributes.color!==void 0&&(G=3);let J,V,H,tt;if(B){let Wt=Ti[B];J=Wt.vertexShader,V=Wt.fragmentShader}else{J=y.vertexShader,V=y.fragmentShader;let Wt=o.getVertexShaderStage(y),Fe=o.getFragmentShaderStage(y);o.update(y,Wt,Fe),H=Wt.id,tt=Fe.id}let it=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),K=A.isInstancedMesh===!0,et=A.isBatchedMesh===!0,Q=!!y.map,gt=!!y.matcap,dt=!!F,ut=dt&&F.isPMREMTexture===!0,ot=!!y.aoMap,lt=!!y.lightMap,xt=!!y.bumpMap&&y.wireframe===!1,Lt=!!y.normalMap,Tt=!!y.displacementMap,Rt=!!y.emissiveMap,wt=!!y.metalnessMap,Gt=!!y.roughnessMap,Xt=y.anisotropy>0,W=y.clearcoat>0,ce=y.diffuseRoughness>0,qt=y.dispersion>0,Qt=y.retroreflectivity>0,bt=y.iridescence>0,ie=y.sheen>0,Ht=y.transmission>0,$t=Xt&&!!y.anisotropyMap,z=W&&!!y.clearcoatMap,C=W&&!!y.clearcoatNormalMap,st=W&&!!y.clearcoatRoughnessMap,Ct=ce&&!!y.diffuseRoughnessMap,St=bt&&!!y.iridescenceMap,Bt=bt&&!!y.iridescenceThicknessMap,zt=ie&&!!y.sheenColorMap,_t=ie&&!!y.sheenRoughnessMap,yt=!!y.specularMap,Nt=!!y.specularColorMap,Y=!!y.specularIntensityMap,vt=Ht&&!!y.transmissionMap,ft=Ht&&!!y.thicknessMap,Ut=!!y.gradientMap,Ot=!!y.alphaMap,Ft=y.alphaTest>0,re=!!y.alphaHash,be=!!y.extensions,Dt=wi;y.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Dt=i.toneMapping);let ue=ut?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,ve={shaderID:B,shaderType:y.type,shaderName:y.name,vertexShader:J,fragmentShader:V,defines:y.defines,customVertexShaderID:H,customFragmentShaderID:tt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:D,batching:et,batchingColor:et&&A._colorsTexture!==null,instancing:K,instancingColor:K&&A.instanceColor!==null,instancingMorph:K&&A.morphTexture!==null,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:De.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Q,matcap:gt,envMap:dt,envMapMode:dt&&F.mapping,envMapPMREM:ut,envMapMaxLod:ut?ue.length-1:null,envMapSize:ut?ue[0].width:null,aoMap:ot,lightMap:lt,bumpMap:xt,normalMap:Lt,displacementMap:Tt,emissiveMap:Rt,normalMapObjectSpace:Lt&&y.normalMapType===df,normalMapTangentSpace:Lt&&y.normalMapType===pa,packedNormalMap:Lt&&y.normalMapType===pa&&Ax(y.normalMap.format),metalnessMap:wt,roughnessMap:Gt,anisotropy:Xt,anisotropyMap:$t,clearcoat:W,clearcoatMap:z,clearcoatNormalMap:C,clearcoatRoughnessMap:st,diffuseRoughness:ce,diffuseRoughnessMap:Ct,dispersion:qt,retroreflection:Qt,iridescence:bt,iridescenceMap:St,iridescenceThicknessMap:Bt,sheen:ie,sheenColorMap:zt,sheenRoughnessMap:_t,specularMap:yt,specularColorMap:Nt,specularIntensityMap:Y,transmission:Ht,transmissionMap:vt,thicknessMap:ft,gradientMap:Ut,opaque:y.transparent===!1&&y.blending===er&&y.alphaToCoverage===!1,alphaMap:Ot,alphaTest:Ft,alphaHash:re,combine:y.combine,mapUv:Q&&p(y.map.channel),aoMapUv:ot&&p(y.aoMap.channel),lightMapUv:lt&&p(y.lightMap.channel),bumpMapUv:xt&&p(y.bumpMap.channel),normalMapUv:Lt&&p(y.normalMap.channel),displacementMapUv:Tt&&p(y.displacementMap.channel),emissiveMapUv:Rt&&p(y.emissiveMap.channel),metalnessMapUv:wt&&p(y.metalnessMap.channel),roughnessMapUv:Gt&&p(y.roughnessMap.channel),anisotropyMapUv:$t&&p(y.anisotropyMap.channel),clearcoatMapUv:z&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:C&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ct&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:St&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:_t&&p(y.sheenRoughnessMap.channel),specularMapUv:yt&&p(y.specularMap.channel),specularColorMapUv:Nt&&p(y.specularColorMap.channel),specularIntensityMapUv:Y&&p(y.specularIntensityMap.channel),transmissionMapUv:vt&&p(y.transmissionMap.channel),thicknessMapUv:ft&&p(y.thicknessMap.channel),alphaMapUv:Ot&&p(y.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(Lt||Xt),vertexNormals:!!T.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!T.attributes.uv&&(Q||Ot),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||T.attributes.normal===void 0&&Lt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:q,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:G,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:L.filter(Wt=>Wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,decodeVideoTexture:Q&&y.map.isVideoTexture===!0&&De.getTransfer(y.map.colorSpace)===Ve,decodeVideoTextureEmissive:Rt&&y.emissiveMap.isVideoTexture===!0&&De.getTransfer(y.emissiveMap.colorSpace)===Ve,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===we,flipSided:y.side===Un,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:be&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&y.extensions.multiDraw===!0||et)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function x(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)w.push(R),w.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(d(w,y),m(w,y),w.push(i.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function d(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function m(y,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let w=f[y.type],R;if(w){let E=Ti[w];R=Pf.clone(E.uniforms)}else R=y.uniforms;return R}function v(y,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new Ex(i,w,y,s),l.push(R),h.set(w,R)),R}function M(y){if(--y.usedTimes===0){let w=l.indexOf(y);l[w]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){o.remove(y)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:v,releaseProgram:M,releaseShaderCache:S,programs:l,dispose:b}}function Cx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ix(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Kf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,g,x,d,m){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:p,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:d,group:m},i[t]=_):(_.id=f.id,_.object=f,_.geometry=p,_.material=g,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=d,_.group=m),t++,_}function c(f,p,g,x,d,m,_){_.reversedDepth===!0&&(d=-d);let v=o(f,p,g,x,d,m);g.transmission>0?n.push(v):g.transparent===!0?s.push(v):e.push(v)}function l(f,p,g,x,d,m){let _=o(f,p,g,x,d,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,p){e.length>1&&e.sort(f||Ix),n.length>1&&n.sort(p||Kf),s.length>1&&s.sort(p||Kf)}function u(){for(let f=t,p=i.length;f<p;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Px(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Qf,i.set(n,[a])):s>=r.length?(a=new Qf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Lx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new pt};break;case"SpotLight":e={position:new nt,direction:new nt,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return i[t.id]=e,e}}}function Dx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Nx=0;function Ux(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ox(i){let t=new Lx,e=Dx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new nt);let s=new nt,r=new Re,a=new Re;function o(l){let h=0,u=0,f=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let p=0,g=0,x=0,d=0,m=0,_=0,v=0,M=0,S=0,b=0,y=0,w=0,R=0,E=0;l.sort(Ux);for(let L=0,P=l.length;L<P;L++){let T=l[L],N=T.color,U=T.intensity,F=T.distance,B=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Qi?B=T.shadow.map.texture:B=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)h+=N.r*U,u+=N.g*U,f+=N.b*U;else if(T.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(T.sh.coefficients[D],U);E++}else if(T.isSunLight){let D=t.get(T);if(D.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let O=T.shadow,k=e.get(T);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[g]=k,n.sunShadowMap[g]=B;let G=O.getViewportCount();for(let J=0;J<G;J++)n.sunShadowMatrix[x+J]=O.getMatrix(J),n.sunShadowCascade[x+J]=O._cascadeData[J];x+=G,g++}n.sun[p]=D,p++}else if(T.isDirectionalLight){let D=t.get(T);if(D.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let O=T.shadow,k=e.get(T);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=T.shadow.matrix,S++}n.directional[d]=D,d++}else if(T.isSpotLight){let D=t.get(T);D.position.setFromMatrixPosition(T.matrixWorld),D.color.copy(N).multiplyScalar(U),D.distance=F,D.coneCos=Math.cos(T.angle),D.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),D.decay=T.decay,n.spot[_]=D;let O=T.shadow;if(T.map&&(n.spotLightMap[w]=T.map,w++,O.updateMatrices(T),T.castShadow&&R++),n.spotLightMatrix[_]=O.matrix,T.castShadow){let k=e.get(T);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=B,y++}_++}else if(T.isRectAreaLight){let D=t.get(T);D.color.copy(N).multiplyScalar(U),D.halfWidth.set(T.width*.5,0,0),D.halfHeight.set(0,T.height*.5,0),n.rectArea[v]=D,v++}else if(T.isPointLight){let D=t.get(T);if(D.color.copy(T.color).multiplyScalar(T.intensity),D.distance=T.distance,D.decay=T.decay,T.castShadow){let O=T.shadow,k=e.get(T);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,k.shadowCameraNear=O.camera.near,k.shadowCameraFar=O.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=T.shadow.matrix,b++}n.point[m]=D,m++}else if(T.isHemisphereLight){let D=t.get(T);D.skyColor.copy(T.color).multiplyScalar(U),D.groundColor.copy(T.groundColor).multiplyScalar(U),n.hemi[M]=D,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.sunLength!==p||A.directionalLength!==d||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==v||A.hemiLength!==M||A.numSunShadows!==g||A.numDirectionalShadows!==S||A.numPointShadows!==b||A.numSpotShadows!==y||A.numSpotMaps!==w||A.numLightProbes!==E)&&(n.sun.length=p,n.directional.length=d,n.spot.length=_,n.rectArea.length=v,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=E,A.sunLength=p,A.directionalLength=d,A.pointLength=m,A.spotLength=_,A.rectAreaLength=v,A.hemiLength=M,A.numSunShadows=g,A.numDirectionalShadows=S,A.numPointShadows=b,A.numSpotShadows=y,A.numSpotMaps=w,A.numLightProbes=E,n.version=Nx++)}function c(l,h){let u=0,f=0,p=0,g=0,x=0,d=0,m=h.matrixWorldInverse;for(let _=0,v=l.length;_<v;_++){let M=l[_];if(M.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(M.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let S=n.hemi[d];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),d++}}}return{setup:o,setupView:c,state:n}}function jf(i){let t=new Ox(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Fx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new jf(i),t.set(s,[o])):r>=a.length?(o=new jf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,kx=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],Vx=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],td=new Re,ma=new nt,Ah=new nt;function Gx(i,t,e){let n=new bi,s=new Kt,r=new Kt,a=new Je,o=new Fo,c=new Bo,l={},h=e.maxTextureSize,u={[Ki]:Un,[Un]:Ki,[we]:we},f=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:Bx,fragmentShader:zx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new de(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xs;let m=this.type;this.render=function(b,y,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===Hu&&(fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xs);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),L=i.state;L.setBlending(_s),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=m!==this.type;P&&y.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(N=>N.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,N=b.length;T<N;T++){let U=b[T],F=U.shadow;if(F===void 0){fe("WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let B=F.getFrameExtents();s.multiply(B),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,F.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=D,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===tr){if(U.isPointLight){fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new qn(s.x,s.y,{format:Qi,type:mi,minFilter:_n,magFilter:_n,generateMipmaps:!1}),F.map.texture.name=U.name+".shadowMap",F.map.depthTexture=new Fi(s.x,s.y,ii),F.map.depthTexture.name=U.name+".shadowMapDepth",F.map.depthTexture.format=Oi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=mn,F.map.depthTexture.magFilter=mn}else U.isPointLight?(F.map=new xa(s.x),F.map.depthTexture=new Vr(s.x,pi)):(F.map=new qn(s.x,s.y),F.map.depthTexture=new Fi(s.x,s.y,pi)),F.map.depthTexture.name=U.name+".shadowMap",F.map.depthTexture.format=Oi,this.type===xs?(F.map.depthTexture.compareFunction=D?uh:hh,F.map.depthTexture.minFilter=_n,F.map.depthTexture.magFilter=_n):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=mn,F.map.depthTexture.magFilter=mn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let O=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();U.isPointLight!==!0&&F.updateMatrices(U,w);let k=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:w.layers;for(let G=0;G<O;G++){let J=F.getCamera(G);if(U.isPointLight){let V=F.camera,H=F.matrix,tt=U.distance||V.far;tt!==V.far&&(V.far=tt,V.updateProjectionMatrix()),ma.setFromMatrixPosition(U.matrixWorld),V.position.copy(ma),Ah.copy(V.position),Ah.add(kx[G]),V.up.copy(Vx[G]),V.lookAt(Ah),V.updateMatrixWorld(),H.makeTranslation(-ma.x,-ma.y,-ma.z),td.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),F._frustum.setFromProjectionMatrix(td,V.coordinateSystem,V.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,G),i.clear();else{G===0&&(i.setRenderTarget(F.map),i.clear());let V=F.getViewport(G);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),L.viewport(a)}n=F.getFrustum(G),M(y,w,J,U,k,this.type)}F.isPointLightShadow!==!0&&this.type===tr&&_(F,w),F.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(R,E,A)};function _(b,y){let w=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new qn(s.x,s.y,{format:Qi,type:mi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(y,null,w,f,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(y,null,w,p,x,null)}function v(b,y,w,R){let E=null,A=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)E=A;else if(E=w.isPointLight===!0?c:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let L=E.uuid,P=y.uuid,T=l[L];T===void 0&&(T={},l[L]=T);let N=T[P];N===void 0&&(N=E.clone(),T[P]=N,y.addEventListener("dispose",S)),E=N}if(E.visible=y.visible,E.wireframe=y.wireframe,R===tr?E.side=y.shadowSide!==null?y.shadowSide:y.side:E.side=y.shadowSide!==null?y.shadowSide:u[y.side],E.alphaMap=y.alphaMap,E.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,E.map=y.map,E.clipShadows=y.clipShadows,E.clippingPlanes=y.clippingPlanes,E.clipIntersection=y.clipIntersection,E.displacementMap=y.displacementMap,E.displacementScale=y.displacementScale,E.displacementBias=y.displacementBias,E.wireframeLinewidth=y.wireframeLinewidth,E.linewidth=y.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=i.properties.get(E);L.light=w}return E}function M(b,y,w,R,E,A){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&A===tr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let T=t.update(b),N=b.material;if(Array.isArray(N)){let U=T.groups;for(let F=0,B=U.length;F<B;F++){let D=U[F],O=N[D.materialIndex];if(O&&O.visible){let k=v(b,O,R,A);b.onBeforeShadow(i,b,y,w,T,k,D),i.renderBufferDirect(w,null,T,k,b,D),b.onAfterShadow(i,b,y,w,T,k,D)}}}else if(N.visible){let U=v(b,N,R,A);b.onBeforeShadow(i,b,y,w,T,U,null),i.renderBufferDirect(w,null,T,U,b,null),b.onAfterShadow(i,b,y,w,T,U,null)}}let P=b.children;for(let T=0,N=P.length;T<N;T++)M(P[T],y,w,R,E,A)}function S(b){b.target.removeEventListener("dispose",S);for(let w in l){let R=l[w],E=b.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function Hx(i,t){function e(){let Y=!1,vt=new Je,ft=null,Ut=new Je(0,0,0,0);return{setMask:function(Ot){ft!==Ot&&!Y&&(i.colorMask(Ot,Ot,Ot,Ot),ft=Ot)},setLocked:function(Ot){Y=Ot},setClear:function(Ot,Ft,re,be,Dt){Dt===!0&&(Ot*=be,Ft*=be,re*=be),vt.set(Ot,Ft,re,be),Ut.equals(vt)===!1&&(i.clearColor(Ot,Ft,re,be),Ut.copy(vt))},reset:function(){Y=!1,ft=null,Ut.set(-1,0,0,0)}}}function n(){let Y=!1,vt=!1,ft=null,Ut=null,Ot=null;return{setReversed:function(Ft){if(vt!==Ft){let re=t.get("EXT_clip_control");Ft?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),vt=Ft;let be=Ot;Ot=null,this.setClear(be)}},getReversed:function(){return vt},setTest:function(Ft){Ft?q(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(Ft){ft!==Ft&&!Y&&(i.depthMask(Ft),ft=Ft)},setFunc:function(Ft){if(vt&&(Ft=wf[Ft]),Ut!==Ft){switch(Ft){case fo:i.depthFunc(i.NEVER);break;case po:i.depthFunc(i.ALWAYS);break;case mo:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case go:i.depthFunc(i.EQUAL);break;case xo:i.depthFunc(i.GEQUAL);break;case _o:i.depthFunc(i.GREATER);break;case Mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ut=Ft}},setLocked:function(Ft){Y=Ft},setClear:function(Ft){Ot!==Ft&&(Ot=Ft,vt&&(Ft=1-Ft),i.clearDepth(Ft))},reset:function(){Y=!1,ft=null,Ut=null,Ot=null,vt=!1}}}function s(){let Y=!1,vt=null,ft=null,Ut=null,Ot=null,Ft=null,re=null,be=null,Dt=null;return{setTest:function(ue){Y||(ue?q(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(ue){vt!==ue&&!Y&&(i.stencilMask(ue),vt=ue)},setFunc:function(ue,ve,Wt){(ft!==ue||Ut!==ve||Ot!==Wt)&&(i.stencilFunc(ue,ve,Wt),ft=ue,Ut=ve,Ot=Wt)},setOp:function(ue,ve,Wt){(Ft!==ue||re!==ve||be!==Wt)&&(i.stencilOp(ue,ve,Wt),Ft=ue,re=ve,be=Wt)},setLocked:function(ue){Y=ue},setClear:function(ue){Dt!==ue&&(i.clearStencil(ue),Dt=ue)},reset:function(){Y=!1,vt=null,ft=null,Ut=null,Ot=null,Ft=null,re=null,be=null,Dt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},f={},p=new WeakMap,g=[],x=null,d=!1,m=null,_=null,v=null,M=null,S=null,b=null,y=null,w=new pt(0,0,0),R=0,E=!1,A=null,L=null,P=null,T=null,N=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,B=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(D)[1]),F=B>=1):D.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),F=B>=2);let O=null,k={},G=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),V=new Je().fromArray(G),H=new Je().fromArray(J);function tt(Y,vt,ft,Ut){let Ot=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(Y,Ft),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let re=0;re<ft;re++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,Ut,0,i.RGBA,i.UNSIGNED_BYTE,Ot):i.texImage2D(vt+re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ot);return Ft}let it={};it[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(i.DEPTH_TEST),a.setFunc(Ws),xt(!1),Lt(Hl),q(i.CULL_FACE),ot(_s);function q(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function K(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function et(Y,vt){return f[Y]!==vt?(i.bindFramebuffer(Y,vt),f[Y]=vt,Y===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=vt),Y===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function Q(Y,vt){let ft=g,Ut=!1;if(Y){ft=p.get(vt),ft===void 0&&(ft=[],p.set(vt,ft));let Ot=Y.textures;if(ft.length!==Ot.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,re=Ot.length;Ft<re;Ft++)ft[Ft]=i.COLOR_ATTACHMENT0+Ft;ft.length=Ot.length,Ut=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,Ut=!0);Ut&&i.drawBuffers(ft)}function gt(Y){return x!==Y?(i.useProgram(Y),x=Y,!0):!1}let dt={[Ms]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};dt[Yu]=i.MIN,dt[Zu]=i.MAX;let ut={[Ju]:i.ZERO,[$u]:i.ONE,[Ku]:i.SRC_COLOR,[Yl]:i.SRC_ALPHA,[sf]:i.SRC_ALPHA_SATURATE,[ef]:i.DST_COLOR,[ju]:i.DST_ALPHA,[Qu]:i.ONE_MINUS_SRC_COLOR,[Zl]:i.ONE_MINUS_SRC_ALPHA,[nf]:i.ONE_MINUS_DST_COLOR,[tf]:i.ONE_MINUS_DST_ALPHA,[rf]:i.CONSTANT_COLOR,[af]:i.ONE_MINUS_CONSTANT_COLOR,[of]:i.CONSTANT_ALPHA,[cf]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(Y,vt,ft,Ut,Ot,Ft,re,be,Dt,ue){if(Y===_s){d===!0&&(K(i.BLEND),d=!1);return}if(d===!1&&(q(i.BLEND),d=!0),Y!==Wu){if(Y!==m||ue!==E){if((_!==Ms||S!==Ms)&&(i.blendEquation(i.FUNC_ADD),_=Ms,S=Ms),ue)switch(Y){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFunc(i.ONE,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:xe("WebGLState: Invalid blending: ",Y);break}else switch(Y){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xl:xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xe("WebGLState: Invalid blending: ",Y);break}v=null,M=null,b=null,y=null,w.set(0,0,0),R=0,m=Y,E=ue}return}Ot=Ot||vt,Ft=Ft||ft,re=re||Ut,(vt!==_||Ot!==S)&&(i.blendEquationSeparate(dt[vt],dt[Ot]),_=vt,S=Ot),(ft!==v||Ut!==M||Ft!==b||re!==y)&&(i.blendFuncSeparate(ut[ft],ut[Ut],ut[Ft],ut[re]),v=ft,M=Ut,b=Ft,y=re),(be.equals(w)===!1||Dt!==R)&&(i.blendColor(be.r,be.g,be.b,Dt),w.copy(be),R=Dt),m=Y,E=!1}function lt(Y,vt){Y.side===we?K(i.CULL_FACE):q(i.CULL_FACE);let ft=Y.side===Un;vt&&(ft=!ft),xt(ft),Y.blending===er&&Y.transparent===!1?ot(_s):ot(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Ut=Y.stencilWrite;o.setTest(Ut),Ut&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Rt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(Y){A!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),A=Y)}function Lt(Y){Y!==Vu?(q(i.CULL_FACE),Y!==L&&(Y===Hl?i.cullFace(i.BACK):Y===Gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),L=Y}function Tt(Y){Y!==P&&(F&&i.lineWidth(Y),P=Y)}function Rt(Y,vt,ft){Y?(q(i.POLYGON_OFFSET_FILL),(T!==vt||N!==ft)&&(T=vt,N=ft,a.getReversed()&&(vt=-vt,ft=-ft),i.polygonOffset(vt,ft))):K(i.POLYGON_OFFSET_FILL)}function wt(Y){Y?q(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function Gt(Y){Y===void 0&&(Y=i.TEXTURE0+U-1),O!==Y&&(i.activeTexture(Y),O=Y)}function Xt(Y,vt,ft){ft===void 0&&(O===null?ft=i.TEXTURE0+U-1:ft=O);let Ut=k[ft];Ut===void 0&&(Ut={type:void 0,texture:void 0},k[ft]=Ut),(Ut.type!==Y||Ut.texture!==vt)&&(O!==ft&&(i.activeTexture(ft),O=ft),i.bindTexture(Y,vt||it[Y]),Ut.type=Y,Ut.texture=vt)}function W(){let Y=k[O];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function ce(){try{i.compressedTexImage2D(...arguments)}catch(Y){xe("WebGLState:",Y)}}function qt(){try{i.compressedTexImage3D(...arguments)}catch(Y){xe("WebGLState:",Y)}}function Qt(){try{i.texSubImage2D(...arguments)}catch(Y){xe("WebGLState:",Y)}}function bt(){try{i.texSubImage3D(...arguments)}catch(Y){xe("WebGLState:",Y)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){xe("WebGLState:",Y)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){xe("WebGLState:",Y)}}function $t(){try{i.texStorage2D(...arguments)}catch(Y){xe("WebGLState:",Y)}}function z(){try{i.texStorage3D(...arguments)}catch(Y){xe("WebGLState:",Y)}}function C(){try{i.texImage2D(...arguments)}catch(Y){xe("WebGLState:",Y)}}function st(){try{i.texImage3D(...arguments)}catch(Y){xe("WebGLState:",Y)}}function Ct(Y){return u[Y]!==void 0?u[Y]:i.getParameter(Y)}function St(Y,vt){u[Y]!==vt&&(i.pixelStorei(Y,vt),u[Y]=vt)}function Bt(Y){V.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),V.copy(Y))}function zt(Y){H.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),H.copy(Y))}function _t(Y,vt){let ft=l.get(vt);ft===void 0&&(ft=new WeakMap,l.set(vt,ft));let Ut=ft.get(Y);Ut===void 0&&(Ut=i.getUniformBlockIndex(vt,Y.name),i.uniformBlockBinding(vt,Ut,Ut),ft.set(Y,Ut))}function yt(Y,vt,ft){let Ot=l.get(vt).get(Y);c[Ot]!==ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ot,ft),c[Ot]=ft)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},O=null,k={},f={},c={},p=new WeakMap,g=[],x=null,d=!1,m=null,_=null,v=null,M=null,S=null,b=null,y=null,w=new pt(0,0,0),R=0,E=!1,A=null,L=null,P=null,T=null,N=null,V.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:K,bindFramebuffer:et,drawBuffers:Q,useProgram:gt,setBlending:ot,setMaterial:lt,setFlipSided:xt,setCullFace:Lt,setLineWidth:Tt,setPolygonOffset:Rt,setScissorTest:wt,activeTexture:Gt,bindTexture:Xt,unbindTexture:W,compressedTexImage2D:ce,compressedTexImage3D:qt,texImage2D:C,texImage3D:st,pixelStorei:St,getParameter:Ct,updateUBOMapping:_t,uniformBlockBinding:yt,texStorage2D:$t,texStorage3D:z,texSubImage2D:Qt,texSubImage3D:bt,compressedTexSubImage2D:ie,compressedTexSubImage3D:Ht,scissor:Bt,viewport:zt,reset:Nt}}function Wx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Kt,h=new WeakMap,u=new Set,f,p=new WeakMap,g=new Set,x=new FinalizationRegistry(z=>g.delete(z)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(z,C){return d?new OffscreenCanvas(z,C):Lr("canvas")}function _(z,C,st){let Ct=1,St=$t(z);if((St.width>st||St.height>st)&&(Ct=st/Math.max(St.width,St.height)),Ct<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let Bt=Math.floor(Ct*St.width),zt=Math.floor(Ct*St.height);f===void 0&&(f=m(Bt,zt));let _t=C?m(Bt,zt):f;return _t.width=Bt,_t.height=zt,_t.getContext("2d").drawImage(z,0,0,Bt,zt),fe("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+Bt+"x"+zt+")."),_t}else return"data"in z&&fe("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),z;return z}function v(z){return z.generateMipmaps}function M(z){i.generateMipmap(z)}function S(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(z,C,st,Ct,St,Bt=!1){if(z!==null){if(i[z]!==void 0)return i[z];fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let zt;Ct&&(zt=t.get("EXT_texture_norm16"),zt||fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _t=C;if(C===i.RED&&(st===i.FLOAT&&(_t=i.R32F),st===i.HALF_FLOAT&&(_t=i.R16F),st===i.UNSIGNED_BYTE&&(_t=i.R8),st===i.UNSIGNED_SHORT&&zt&&(_t=zt.R16_EXT),st===i.SHORT&&zt&&(_t=zt.R16_SNORM_EXT)),C===i.RED_INTEGER&&(st===i.UNSIGNED_BYTE&&(_t=i.R8UI),st===i.UNSIGNED_SHORT&&(_t=i.R16UI),st===i.UNSIGNED_INT&&(_t=i.R32UI),st===i.BYTE&&(_t=i.R8I),st===i.SHORT&&(_t=i.R16I),st===i.INT&&(_t=i.R32I)),C===i.RG&&(st===i.FLOAT&&(_t=i.RG32F),st===i.HALF_FLOAT&&(_t=i.RG16F),st===i.UNSIGNED_BYTE&&(_t=i.RG8),st===i.UNSIGNED_SHORT&&zt&&(_t=zt.RG16_EXT),st===i.SHORT&&zt&&(_t=zt.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(st===i.UNSIGNED_BYTE&&(_t=i.RG8UI),st===i.UNSIGNED_SHORT&&(_t=i.RG16UI),st===i.UNSIGNED_INT&&(_t=i.RG32UI),st===i.BYTE&&(_t=i.RG8I),st===i.SHORT&&(_t=i.RG16I),st===i.INT&&(_t=i.RG32I)),C===i.RGB_INTEGER&&(st===i.UNSIGNED_BYTE&&(_t=i.RGB8UI),st===i.UNSIGNED_SHORT&&(_t=i.RGB16UI),st===i.UNSIGNED_INT&&(_t=i.RGB32UI),st===i.BYTE&&(_t=i.RGB8I),st===i.SHORT&&(_t=i.RGB16I),st===i.INT&&(_t=i.RGB32I)),C===i.RGBA_INTEGER&&(st===i.UNSIGNED_BYTE&&(_t=i.RGBA8UI),st===i.UNSIGNED_SHORT&&(_t=i.RGBA16UI),st===i.UNSIGNED_INT&&(_t=i.RGBA32UI),st===i.BYTE&&(_t=i.RGBA8I),st===i.SHORT&&(_t=i.RGBA16I),st===i.INT&&(_t=i.RGBA32I)),C===i.RGB&&(st===i.UNSIGNED_SHORT&&zt&&(_t=zt.RGB16_EXT),st===i.SHORT&&zt&&(_t=zt.RGB16_SNORM_EXT),st===i.UNSIGNED_INT_5_9_9_9_REV&&(_t=i.RGB9_E5),st===i.UNSIGNED_INT_10F_11F_11F_REV&&(_t=i.R11F_G11F_B10F)),C===i.RGBA){let yt=Bt?Pr:De.getTransfer(St);st===i.FLOAT&&(_t=i.RGBA32F),st===i.HALF_FLOAT&&(_t=i.RGBA16F),st===i.UNSIGNED_BYTE&&(_t=yt===Ve?i.SRGB8_ALPHA8:i.RGBA8),st===i.UNSIGNED_SHORT&&zt&&(_t=zt.RGBA16_EXT),st===i.SHORT&&zt&&(_t=zt.RGBA16_SNORM_EXT),st===i.UNSIGNED_SHORT_4_4_4_4&&(_t=i.RGBA4),st===i.UNSIGNED_SHORT_5_5_5_1&&(_t=i.RGB5_A1)}return(_t===i.R16F||_t===i.R32F||_t===i.RG16F||_t===i.RG32F||_t===i.RGBA16F||_t===i.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function y(z,C){let st;return z?C===null||C===pi||C===vs?st=i.DEPTH24_STENCIL8:C===ii?st=i.DEPTH32F_STENCIL8:C===ir&&(st=i.DEPTH24_STENCIL8,fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===pi||C===vs?st=i.DEPTH_COMPONENT24:C===ii?st=i.DEPTH_COMPONENT32F:C===ir&&(st=i.DEPTH_COMPONENT16),st}function w(z,C){return v(z)===!0||z.isFramebufferTexture&&z.minFilter!==mn&&z.minFilter!==_n?Math.log2(Math.max(C.width,C.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?C.mipmaps.length:1}function R(z){let C=new WeakRef(z);n.get(z).__ref=C,g.add(C),x.register(z,C,C)}function E(z){let C=n.get(z).__ref;C!==void 0&&(g.delete(C),x.unregister(C))}function A(z){P(z.target)}function L(z){T(z.target)}function P(z){z.removeEventListener("dispose",A),E(z),U(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&u.delete(z)}function T(z){z.removeEventListener("dispose",L),E(z),B(z)}function N(){for(let z of g){let C=z.deref();C!==void 0&&(C.isRenderTarget===!0?T(C):P(C))}g.clear(),u.clear()}function U(z){let C=n.get(z);if(C.__webglInit===void 0)return;let st=z.source,Ct=p.get(st);if(Ct){let St=Ct[C.__cacheKey];St.usedTimes--,St.usedTimes===0&&F(z),Object.keys(Ct).length===0&&p.delete(st)}n.remove(z)}function F(z){let C=n.get(z);i.deleteTexture(C.__webglTexture);let st=z.source,Ct=p.get(st);delete Ct[C.__cacheKey],a.memory.textures--}function B(z){let C=n.get(z);C.__depthDisposeCallback&&C.__depthDisposeCallback();let st=z.depthTexture;if(st&&st.renderTarget===z&&P(st),z.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(C.__webglFramebuffer[St]))for(let Bt=0;Bt<C.__webglFramebuffer[St].length;Bt++)i.deleteFramebuffer(C.__webglFramebuffer[St][Bt]);else i.deleteFramebuffer(C.__webglFramebuffer[St]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[St])}else{if(Array.isArray(C.__webglFramebuffer))for(let St=0;St<C.__webglFramebuffer.length;St++)i.deleteFramebuffer(C.__webglFramebuffer[St]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let St=0;St<C.__webglColorRenderbuffer.length;St++)C.__webglColorRenderbuffer[St]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[St]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Ct=z.textures;for(let St=0,Bt=Ct.length;St<Bt;St++){let zt=n.get(Ct[St]);zt.__webglTexture&&(i.deleteTexture(zt.__webglTexture),a.memory.textures--),n.remove(Ct[St])}n.remove(z)}let D=0;function O(){D=0}function k(){return D}function G(z){D=z}function J(){let z=D;return z>=s.maxTextures&&fe("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,z}function V(z){let C=[];return C.push(z.wrapS),C.push(z.wrapT),C.push(z.wrapR||0),C.push(z.magFilter),C.push(z.minFilter),C.push(z.anisotropy),C.push(z.internalFormat),C.push(z.format),C.push(z.type),C.push(z.generateMipmaps),C.push(z.mipmapsAutoUpdate),C.push(z.premultiplyAlpha),C.push(z.flipY),C.push(z.unpackAlignment),C.push(z.colorSpace),C.join()}function H(z,C){let st=n.get(z);if(z.isVideoTexture&&ie(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&st.__version!==z.version){let Ct=z.image;if(Ct===null)fe("WebGLRenderer: Texture marked for update but no image data found.");else if(Ct.complete===!1)fe("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(st,z,C);return}}else z.isExternalTexture&&(st.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,st.__webglTexture,i.TEXTURE0+C)}function tt(z,C){let st=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&st.__version!==z.version){lt(st,z,C);return}else z.isExternalTexture&&(st.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,st.__webglTexture,i.TEXTURE0+C)}function it(z,C){let st=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&st.__version!==z.version){lt(st,z,C);return}e.bindTexture(i.TEXTURE_3D,st.__webglTexture,i.TEXTURE0+C)}function q(z,C){let st=n.get(z);if(z.version>0&&st.__version!==z.version){xt(st,z,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture,i.TEXTURE0+C)}let K={[Xs]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[yo]:i.MIRRORED_REPEAT},et={[mn]:i.NEAREST,[uf]:i.NEAREST_MIPMAP_NEAREST,[oa]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[tc]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},Q={[mf]:i.NEVER,[fh]:i.ALWAYS,[gf]:i.LESS,[hh]:i.LEQUAL,[xf]:i.EQUAL,[uh]:i.GEQUAL,[_f]:i.GREATER,[Mf]:i.NOTEQUAL};function gt(z,C){if(C.type===ii&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===_n||C.magFilter===tc||C.magFilter===oa||C.magFilter===di||C.minFilter===_n||C.minFilter===tc||C.minFilter===oa||C.minFilter===di)&&fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,K[C.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,K[C.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,K[C.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,et[C.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,et[C.minFilter]),C.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,Q[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===mn||C.minFilter!==oa&&C.minFilter!==di||C.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function dt(z,C){let st=!1;z.__webglInit===void 0&&(z.__webglInit=!0,C.addEventListener("dispose",A),R(C));let Ct=C.source,St=p.get(Ct);St===void 0&&(St={},p.set(Ct,St));let Bt=V(C);if(Bt!==z.__cacheKey){St[Bt]===void 0&&(St[Bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,st=!0),St[Bt].usedTimes++;let zt=St[z.__cacheKey];zt!==void 0&&(St[z.__cacheKey].usedTimes--,zt.usedTimes===0&&F(C)),z.__cacheKey=Bt,z.__webglTexture=St[Bt].texture}return st}function ut(z,C,st){return Math.floor(Math.floor(z/st)/C)}function ot(z,C,st,Ct){let Bt=z.updateRanges;if(Bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,st,Ct,C.data);else{Bt.sort((Y,vt)=>Y.start-vt.start);let zt=0;for(let Y=1;Y<Bt.length;Y++){let vt=Bt[zt],ft=Bt[Y],Ut=vt.start+vt.count,Ot=ut(ft.start,C.width,4),Ft=ut(vt.start,C.width,4);ft.start<=Ut+1&&Ot===Ft&&ut(ft.start+ft.count-1,C.width,4)===Ot?vt.count=Math.max(vt.count,ft.start+ft.count-vt.start):(++zt,Bt[zt]=ft)}Bt.length=zt+1;let _t=e.getParameter(i.UNPACK_ROW_LENGTH),yt=e.getParameter(i.UNPACK_SKIP_PIXELS),Nt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Y=0,vt=Bt.length;Y<vt;Y++){let ft=Bt[Y],Ut=Math.floor(ft.start/4),Ot=Math.ceil(ft.count/4),Ft=Ut%C.width,re=Math.floor(Ut/C.width),be=Ot,Dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,re),e.texSubImage2D(i.TEXTURE_2D,0,Ft,re,be,Dt,st,Ct,C.data)}z.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,_t),e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt)}}function lt(z,C,st){let Ct=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Ct=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Ct=i.TEXTURE_3D);let St=dt(z,C),Bt=C.source;e.bindTexture(Ct,z.__webglTexture,i.TEXTURE0+st);let zt=n.get(Bt);if(Bt.version!==zt.__version||St===!0){if(e.activeTexture(i.TEXTURE0+st),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Dt=De.getPrimaries(De.workingColorSpace),ue=C.colorSpace===zi?null:De.getPrimaries(C.colorSpace),ve=C.colorSpace===zi||Dt===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let yt=_(C.image,!1,s.maxTextureSize);yt=Ht(C,yt);let Nt=r.convert(C.format,C.colorSpace),Y=r.convert(C.type),vt=b(C.internalFormat,Nt,Y,C.normalized,C.colorSpace,C.isVideoTexture);gt(Ct,C);let ft,Ut=C.mipmaps,Ot=C.isVideoTexture!==!0,Ft=zt.__version===void 0||St===!0,re=Bt.dataReady,be=w(C,yt);if(C.isDepthTexture)vt=y(C.format===Bi,C.type),Ft&&(Ot?e.texStorage2D(i.TEXTURE_2D,1,vt,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,vt,yt.width,yt.height,0,Nt,Y,null));else if(C.isDataTexture)if(Ut.length>0){Ot&&Ft&&e.texStorage2D(i.TEXTURE_2D,be,vt,Ut[0].width,Ut[0].height);for(let Dt=0,ue=Ut.length;Dt<ue;Dt++)ft=Ut[Dt],Ot?re&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,ft.width,ft.height,Nt,Y,ft.data):e.texImage2D(i.TEXTURE_2D,Dt,vt,ft.width,ft.height,0,Nt,Y,ft.data);C.generateMipmaps=!1}else Ot?(Ft&&e.texStorage2D(i.TEXTURE_2D,be,vt,yt.width,yt.height),re&&ot(C,yt,Nt,Y)):e.texImage2D(i.TEXTURE_2D,0,vt,yt.width,yt.height,0,Nt,Y,yt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ot&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,be,vt,Ut[0].width,Ut[0].height,yt.depth);for(let Dt=0,ue=Ut.length;Dt<ue;Dt++)if(ft=Ut[Dt],C.format!==Jn)if(Nt!==null)if(Ot){if(re)if(C.layerUpdates.size>0){let ve=yh(ft.width,ft.height,C.format,C.type);for(let Wt of C.layerUpdates){let Fe=ft.data.subarray(Wt*ve/ft.data.BYTES_PER_ELEMENT,(Wt+1)*ve/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,Wt,ft.width,ft.height,1,Nt,Fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,0,ft.width,ft.height,yt.depth,Nt,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Dt,vt,ft.width,ft.height,yt.depth,0,ft.data,0,0);else fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?re&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,0,ft.width,ft.height,yt.depth,Nt,Y,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Dt,vt,ft.width,ft.height,yt.depth,0,Nt,Y,ft.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Ot&&Ft&&e.texStorage2D(i.TEXTURE_2D,be,vt,Ut[0].width,Ut[0].height);for(let Dt=0,ue=Ut.length;Dt<ue;Dt++)ft=Ut[Dt],C.format!==Jn?Nt!==null?Ot?re&&e.compressedTexSubImage2D(i.TEXTURE_2D,Dt,0,0,ft.width,ft.height,Nt,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,Dt,vt,ft.width,ft.height,0,ft.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?re&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,ft.width,ft.height,Nt,Y,ft.data):e.texImage2D(i.TEXTURE_2D,Dt,vt,ft.width,ft.height,0,Nt,Y,ft.data)}else if(C.isDataArrayTexture)if(Ot){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,be,vt,yt.width,yt.height,yt.depth),re)if(C.layerUpdates.size>0){let Dt=yh(yt.width,yt.height,C.format,C.type);for(let ue of C.layerUpdates){let ve=yt.data.subarray(ue*Dt/yt.data.BYTES_PER_ELEMENT,(ue+1)*Dt/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,yt.width,yt.height,1,Nt,Y,ve)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Nt,Y,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,vt,yt.width,yt.height,yt.depth,0,Nt,Y,yt.data);else if(C.isData3DTexture)Ot?(Ft&&e.texStorage3D(i.TEXTURE_3D,be,vt,yt.width,yt.height,yt.depth),re&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Nt,Y,yt.data)):e.texImage3D(i.TEXTURE_3D,0,vt,yt.width,yt.height,yt.depth,0,Nt,Y,yt.data);else if(C.isFramebufferTexture){if(Ft)if(Ot)e.texStorage2D(i.TEXTURE_2D,be,vt,yt.width,yt.height);else{let Dt=yt.width,ue=yt.height;for(let ve=0;ve<be;ve++)e.texImage2D(i.TEXTURE_2D,ve,vt,Dt,ue,0,Nt,Y,null),Dt>>=1,ue>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let Dt=i.canvas;if(Dt.hasAttribute("layoutsubtree")||Dt.setAttribute("layoutsubtree","true"),yt.parentNode!==Dt){Dt.appendChild(yt),u.add(C),Dt.onpaint=ue=>{let ve=ue.changedElements;for(let Wt of u)ve.includes(Wt.image)&&(Wt.needsUpdate=!0)},Dt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,yt);else{let ve=i.RGBA,Wt=i.RGBA,Fe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ve,Wt,Fe,yt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ut.length>0){if(Ot&&Ft){let Dt=$t(Ut[0]);e.texStorage2D(i.TEXTURE_2D,be,vt,Dt.width,Dt.height)}for(let Dt=0,ue=Ut.length;Dt<ue;Dt++)ft=Ut[Dt],Ot?re&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,Nt,Y,ft):e.texImage2D(i.TEXTURE_2D,Dt,vt,Nt,Y,ft);C.generateMipmaps=!1}else if(Ot){if(Ft){let Dt=$t(yt);e.texStorage2D(i.TEXTURE_2D,be,vt,Dt.width,Dt.height)}re&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,Y,yt)}else e.texImage2D(i.TEXTURE_2D,0,vt,Nt,Y,yt);v(C)&&C.mipmapsAutoUpdate===!0&&M(Ct),zt.__version=Bt.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function xt(z,C,st){if(C.image.length!==6)return;let Ct=dt(z,C),St=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+st);let Bt=n.get(St);if(St.version!==Bt.__version||Ct===!0){e.activeTexture(i.TEXTURE0+st);let zt=De.getPrimaries(De.workingColorSpace),_t=C.colorSpace===zi?null:De.getPrimaries(C.colorSpace),yt=C.colorSpace===zi||zt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Nt=C.isCompressedTexture||C.image[0].isCompressedTexture,Y=C.image[0]&&C.image[0].isDataTexture,vt=[];for(let Wt=0;Wt<6;Wt++)!Nt&&!Y?vt[Wt]=_(C.image[Wt],!0,s.maxCubemapSize):vt[Wt]=Y?C.image[Wt].image:C.image[Wt],vt[Wt]=Ht(C,vt[Wt]);let ft=vt[0],Ut=r.convert(C.format,C.colorSpace),Ot=r.convert(C.type),Ft=b(C.internalFormat,Ut,Ot,C.normalized,C.colorSpace),re=C.isVideoTexture!==!0,be=Bt.__version===void 0||Ct===!0,Dt=St.dataReady,ue=w(C,ft);gt(i.TEXTURE_CUBE_MAP,C);let ve;if(C.isDepthTexture){if(Ft=y(C.format===Bi,C.type),be)if(re)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ft,ft.width,ft.height);else for(let Wt=0;Wt<6;Wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Ft,ft.width,ft.height,0,Ut,Ot,null)}else if(Nt){re&&be&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ft,ft.width,ft.height);for(let Wt=0;Wt<6;Wt++){ve=vt[Wt].mipmaps;for(let Fe=0;Fe<ve.length;Fe++){let en=ve[Fe];C.format!==Jn?Ut!==null?re?Dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Fe,0,0,en.width,en.height,Ut,en.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Fe,Ft,en.width,en.height,0,en.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Fe,0,0,en.width,en.height,Ut,Ot,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Fe,Ft,en.width,en.height,0,Ut,Ot,en.data)}}}else{if(ve=C.mipmaps,re&&be){ve.length>0&&ue++;let Wt=$t(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ft,Wt.width,Wt.height)}for(let Wt=0;Wt<6;Wt++)if(Y){re?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,vt[Wt].width,vt[Wt].height,Ut,Ot,vt[Wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Ft,vt[Wt].width,vt[Wt].height,0,Ut,Ot,vt[Wt].data);for(let Fe=0;Fe<ve.length;Fe++){let xi=ve[Fe].image[Wt].image;re?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Fe+1,0,0,xi.width,xi.height,Ut,Ot,xi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Fe+1,Ft,xi.width,xi.height,0,Ut,Ot,xi.data)}}else{re?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,Ut,Ot,vt[Wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Ft,Ut,Ot,vt[Wt]);for(let Fe=0;Fe<ve.length;Fe++){let en=ve[Fe];re?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Fe+1,0,0,Ut,Ot,en.image[Wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Fe+1,Ft,Ut,Ot,en.image[Wt])}}}v(C)&&C.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Bt.__version=St.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function Lt(z,C,st,Ct,St,Bt){let zt=r.convert(st.format,st.colorSpace),_t=r.convert(st.type),yt=b(st.internalFormat,zt,_t,st.normalized,st.colorSpace),Nt=n.get(C),Y=n.get(st);if(Y.__renderTarget=C,!Nt.__hasExternalTextures){let vt=Math.max(1,C.width>>Bt),ft=Math.max(1,C.height>>Bt);St===i.TEXTURE_3D||St===i.TEXTURE_2D_ARRAY?e.texImage3D(St,Bt,yt,vt,ft,C.depth,0,zt,_t,null):e.texImage2D(St,Bt,yt,vt,ft,0,zt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),bt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,St,Y.__webglTexture,0,Qt(C)):(St===i.TEXTURE_2D||St>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ct,St,Y.__webglTexture,Bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(z,C,st){if(i.bindRenderbuffer(i.RENDERBUFFER,z),C.depthBuffer){let Ct=C.depthTexture,St=Ct&&Ct.isDepthTexture?Ct.type:null,Bt=y(C.stencilBuffer,St),zt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;bt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(C),Bt,C.width,C.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(C),Bt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,z)}else{let Ct=C.textures;for(let St=0;St<Ct.length;St++){let Bt=Ct[St],zt=r.convert(Bt.format,Bt.colorSpace),_t=r.convert(Bt.type),yt=b(Bt.internalFormat,zt,_t,Bt.normalized,Bt.colorSpace);bt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(C),yt,C.width,C.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(C),yt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,yt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(z,C,st){let Ct=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let St=n.get(C.depthTexture);St.__renderTarget=C;let Bt=Ct?C.depthTexture.image[0]:C.depthTexture.image;(!St.__webglTexture||Bt.width!==C.width||Bt.height!==C.height)&&(Bt.width=C.width,Bt.height=C.height,C.depthTexture.needsUpdate=!0),Ct?q(C.depthTexture,0):H(C.depthTexture,0);let zt=St.__webglTexture,_t=Qt(C),yt=Ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+st:i.TEXTURE_2D,Nt=C.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Oi)bt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,yt,zt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,yt,zt,0);else if(C.depthTexture.format===Bi)bt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,yt,zt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,yt,zt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(z){let C=n.get(z),st=z.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==z.depthTexture){let Ct=z.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Ct){let St=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Ct.removeEventListener("dispose",St)};Ct.addEventListener("dispose",St),C.__depthDisposeCallback=St}C.__boundDepthTexture=Ct}if(z.depthTexture&&!C.__autoAllocateDepthBuffer)if(st)for(let Ct=0;Ct<6;Ct++)Rt(C.__webglFramebuffer[Ct],z,Ct);else z.texture.mipmaps.length>0?Rt(C.__webglFramebuffer[0],z,0):Rt(C.__webglFramebuffer,z,0);else if(st){C.__webglDepthbuffer=[];for(let Ct=0;Ct<6;Ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Ct]),C.__webglDepthbuffer[Ct]===void 0)C.__webglDepthbuffer[Ct]=i.createRenderbuffer(),Tt(C.__webglDepthbuffer[Ct],z,!1);else{let St=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=C.__webglDepthbuffer[Ct];i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,Bt)}}else if(z.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Tt(C.__webglDepthbuffer,z,!1);else{let St=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,Bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(z,C,st){let Ct=n.get(z);C!==void 0&&Lt(Ct.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),st!==void 0&&wt(z)}function Xt(z){let C=z.texture,st=n.get(z),Ct=n.get(C);z.addEventListener("dispose",L),R(z);let St=z.textures,Bt=z.isWebGLCubeRenderTarget===!0,zt=St.length>1;if(zt||(Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture()),Ct.__version=C.version,a.memory.textures++),Bt){st.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(C.mipmaps.length>0){st.__webglFramebuffer[_t]=[];for(let yt=0;yt<C.mipmaps.length;yt++)st.__webglFramebuffer[_t][yt]=i.createFramebuffer()}else st.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(C.mipmaps.length>0){st.__webglFramebuffer=[];for(let _t=0;_t<C.mipmaps.length;_t++)st.__webglFramebuffer[_t]=i.createFramebuffer()}else st.__webglFramebuffer=i.createFramebuffer();if(zt)for(let _t=0,yt=St.length;_t<yt;_t++){let Nt=n.get(St[_t]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),a.memory.textures++)}if(z.samples>0&&bt(z)===!1){st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let _t=0;_t<St.length;_t++){let yt=St[_t];st.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,st.__webglColorRenderbuffer[_t]);let Nt=r.convert(yt.format,yt.colorSpace),Y=r.convert(yt.type),vt=b(yt.internalFormat,Nt,Y,yt.normalized,yt.colorSpace,z.isXRRenderTarget===!0),ft=Qt(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,vt,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,st.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(st.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Bt){e.bindTexture(i.TEXTURE_CUBE_MAP,Ct.__webglTexture),gt(i.TEXTURE_CUBE_MAP,C);for(let _t=0;_t<6;_t++)if(C.mipmaps.length>0)for(let yt=0;yt<C.mipmaps.length;yt++)Lt(st.__webglFramebuffer[_t][yt],z,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,yt);else Lt(st.__webglFramebuffer[_t],z,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);v(C)?M(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(zt){for(let _t=0,yt=St.length;_t<yt;_t++){let Nt=St[_t],Y=n.get(Nt),vt=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(vt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,Y.__webglTexture),gt(vt,Nt),Lt(st.__webglFramebuffer,z,Nt,i.COLOR_ATTACHMENT0+_t,vt,0),v(Nt)&&M(vt)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(_t=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,Ct.__webglTexture),gt(_t,C),C.mipmaps.length>0)for(let yt=0;yt<C.mipmaps.length;yt++)Lt(st.__webglFramebuffer[yt],z,C,i.COLOR_ATTACHMENT0,_t,yt);else Lt(st.__webglFramebuffer,z,C,i.COLOR_ATTACHMENT0,_t,0);v(C)?M(_t):C.mipmaps.length>0&&i.texParameteri(_t,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}z.depthBuffer&&wt(z)}function W(z){let C=z.textures;for(let st=0,Ct=C.length;st<Ct;st++){let St=C[st];if(v(St)&&St.mipmapsAutoUpdate===!0){let Bt=S(z),zt=n.get(St).__webglTexture;e.bindTexture(Bt,zt),M(Bt),e.unbindTexture()}}}let ce=[];function qt(z){if(z.samples>0){if(bt(z)===!1){let C=z.textures,st=z.width,Ct=z.height,St=i.COLOR_BUFFER_BIT,Bt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(z),_t=C.length>1;if(_t)for(let Nt=0;Nt<C.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Nt=0;Nt<C.length;Nt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(St|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(St|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Nt]);let Y=n.get(C[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,st,Ct,0,0,st,Ct,St,i.NEAREST),c===!0&&(ce.length=0,ce.push(i.COLOR_ATTACHMENT0+Nt),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&ce.push(Bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Nt=0;Nt<C.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Nt]);let Y=n.get(C[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,Y,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&c){let C=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Qt(z){return Math.min(s.maxSamples,z.samples)}function bt(z){let C=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ie(z){let C=a.render.frame;h.get(z)!==C&&(h.set(z,C),z.update())}function Ht(z,C){let st=z.colorSpace,Ct=z.format,St=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||st!==Ir&&st!==zi&&(De.getTransfer(st)===Ve?(Ct!==Jn||St!==Gn)&&fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xe("WebGLTextures: Unsupported texture color space:",st)),C}function $t(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=J,this.resetTextureUnits=O,this.getTextureUnits=k,this.setTextureUnits=G,this.setTexture2D=H,this.setTexture2DArray=tt,this.setTexture3D=it,this.setTextureCube=q,this.rebindTextures=Gt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=bt,this.dispose=N}function Xx(i,t){function e(n,s=zi){let r,a=De.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nh)return i.BYTE;if(n===ih)return i.SHORT;if(n===ir)return i.UNSIGNED_SHORT;if(n===ec)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===ah)return i.ALPHA;if(n===oh)return i.RGB;if(n===Jn)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===sc)return i.RED;if(n===rc)return i.RED_INTEGER;if(n===Qi)return i.RG;if(n===ac)return i.RG_INTEGER;if(n===oc)return i.RGBA_INTEGER;if(n===ca||n===la||n===ha||n===ua)if(a===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cc||n===lc||n===hc||n===uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fc||n===dc||n===pc||n===mc||n===gc||n===fa||n===xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fc||n===dc)return a===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mc)return r.COMPRESSED_R11_EAC;if(n===gc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fa)return r.COMPRESSED_RG11_EAC;if(n===xc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_c||n===Mc||n===yc||n===vc||n===Sc||n===bc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_c)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ec)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ac)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ic)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lc||n===Dc||n===Nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lc)return a===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uc||n===Oc||n===da||n===Fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Vn({vertexShader:qx,fragmentShader:Yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Kr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends yi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null,x=typeof XRWebGLBinding<"u",d=new Nh,m={},_=e.getContextAttributes(),v=null,M=null,S=[],b=[],y=new Kt,w=null,R=null,E=new Ln;E.viewport=new Je;let A=new Ln;A.viewport=new Je;let L=[E,A],P=new $o,T=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let H=S[V];return H===void 0&&(H=new Js,S[V]=H),H.getTargetRaySpace()},this.getControllerGrip=function(V){let H=S[V];return H===void 0&&(H=new Js,S[V]=H),H.getGripSpace()},this.getHand=function(V){let H=S[V];return H===void 0&&(H=new Js,S[V]=H),H.getHandSpace()};function U(V){let H=b.indexOf(V.inputSource);if(H===-1)return;let tt=S[H];tt!==void 0&&(tt.update(V.inputSource,V.frame,l||a),tt.dispatchEvent({type:V.type,data:V.inputSource}))}function F(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",B);for(let V=0;V<S.length;V++){let H=b[V];H!==null&&(b[V]=null,S[V].disconnect(H))}T=null,N=null,d.reset();for(let V in m)delete m[V];if(t.setRenderTarget(v),p=null,f=null,u=null,s=null,M=null,J.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(y.width,y.height,!1),R!==null){let V=R.camera;V.fov=R.fov,V.zoom=R.zoom,V.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",F),s.addEventListener("inputsourceschange",B),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,it=null,q=null;_.depth&&(q=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=_.stencil?Bi:Oi,it=_.stencil?vs:pi);let K={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(K),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new qn(f.textureWidth,f.textureHeight,{format:Jn,type:Gn,depthTexture:new Fi(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let tt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new qn(p.framebufferWidth,p.framebufferHeight,{format:Jn,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function B(V){for(let H=0;H<V.removed.length;H++){let tt=V.removed[H],it=b.indexOf(tt);it>=0&&(b[it]=null,S[it].disconnect(tt))}for(let H=0;H<V.added.length;H++){let tt=V.added[H],it=b.indexOf(tt);if(it===-1){for(let K=0;K<S.length;K++)if(K>=b.length){b.push(tt),it=K;break}else if(b[K]===null){b[K]=tt,it=K;break}if(it===-1)break}let q=S[it];q&&q.connect(tt)}}function D(V,H){H===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(H.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let H=V.near,tt=V.far;d.texture!==null&&(d.depthNear>0&&(H=d.depthNear),d.depthFar>0&&(tt=d.depthFar)),P.near=A.near=E.near=H,P.far=A.far=E.far=tt,(T!==P.near||N!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),T=P.near,N=P.far),P.layers.mask=V.layers.mask|6,E.layers.mask=P.layers.mask&-5,A.layers.mask=P.layers.mask&-3;let it=V.parent,q=P.cameras;D(P,it);for(let K=0;K<q.length;K++)D(q[K],it);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&V.isPerspectiveCamera&&(R={camera:V,fov:V.fov,zoom:V.zoom}),O(V,P,it)};function O(V,H,tt){tt===null?V.matrix.copy(H.matrixWorld):(V.matrix.copy(tt.matrixWorld),V.matrix.invert(),V.matrix.multiply(H.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(H.projectionMatrix),V.projectionMatrixInverse.copy(H.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=So*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(P)},this.getCameraTexture=function(V){return m[V]};let k=null;function G(V,H){if(h=H.getViewerPose(l||a),g=H,h!==null){let tt=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let it=!1;tt.length!==P.cameras.length&&(P.cameras.length=0,it=!0);for(let Q=0;Q<tt.length;Q++){let gt=tt[Q],dt=null;if(p!==null)dt=p.getViewport(gt);else{let ot=u.getViewSubImage(f,gt);dt=ot.viewport,Q===0&&(t.setRenderTargetTextures(M,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(M))}let ut=L[Q];ut===void 0&&(ut=new Ln,ut.layers.enable(Q),ut.viewport=new Je,L[Q]=ut),ut.matrix.fromArray(gt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(gt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(dt.x,dt.y,dt.width,dt.height),Q===0&&(P.matrix.copy(ut.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),it===!0&&P.cameras.push(ut)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Q=u.getDepthInformation(tt[0]);Q&&Q.isValid&&Q.texture&&d.init(Q,s.renderState)}if(q&&q.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Q=0;Q<tt.length;Q++){let gt=tt[Q].camera;if(gt){let dt=m[gt];dt||(dt=new Gr,m[gt]=dt);let ut=u.getCameraImage(gt);dt.sourceTexture=ut}}}}for(let tt=0;tt<S.length;tt++){let it=b[tt],q=S[tt];it!==null&&q!==void 0&&q.update(it,H,l||a)}k&&k(V,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),g=null}let J=new ed;J.setAnimationLoop(G),this.setAnimationLoop=function(V){k=V},this.dispose=function(){}}},Zx=new Re,ud=new _e;ud.set(-1,0,0,0,1,0,0,0,1);function Jx(i,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,xh(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,_,v,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),u(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,M)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),x(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?c(d,m,_,v):m.isSpriteMaterial?l(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Un&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Un&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let _=t.get(m),v=_.envMap,M=_.envMapRotation;v&&(d.envMap.value=v,d.envMapRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(ud),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function c(d,m,_,v){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*_,d.scale.value=v*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function l(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function u(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,_){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Un&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function x(d,m){let _=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $x(i,t,e,n){let s={},r={};function a(_,v){let M=v.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,v){let M=s[_.id];M===void 0&&(g(_),M=c(_),s[_.id]=M,_.addEventListener("dispose",d));let S=v.program;n.updateUBOMapping(_,S);let b=t.render.frame;r[_.id]!==b&&(l(_),r[_.id]=b)}function c(_){let v=i.createBuffer(),M=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function l(_){let v=s[_.id],M=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,y=M.length;b<y;b++){let w=M[b];if(Array.isArray(w))for(let R=0,E=w.length;R<E;R++)h(w[R],b,R,S);else h(w,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,v,M,S){if(f(_,v,M,S)===!0){let b=_.__offset,y=_.value;if(Array.isArray(y)){let w=0;for(let R=0;R<y.length;R++){let E=y[R],A=x(E,!0);u(E,_.__data,w),w+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function u(_,v,M){typeof _=="number"||typeof _=="boolean"?v[M]=_:_.isMatrix3?(v[M]=_.elements[0],v[M+1]=_.elements[1],v[M+2]=_.elements[2],v[M+3]=0,v[M+4]=_.elements[3],v[M+5]=_.elements[4],v[M+6]=_.elements[5],v[M+7]=0,v[M+8]=_.elements[6],v[M+9]=_.elements[7],v[M+10]=_.elements[8],v[M+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-M),M):_.toArray(v,M)}function f(_,v,M,S){let b=_.value,y=v+"_"+M;if(Array.isArray(b)){S[y]===void 0&&(S[y]=[]);let w=S[y],R=!1;for(let E=0;E<b.length;E++)p(b[E],w,E)===!0&&(R=!0);return R}return p(b,S,y)}function p(_,v,M){if(v[M]===void 0)return typeof _=="number"||typeof _=="boolean"?v[M]=_:ArrayBuffer.isView(_)?v[M]=_.slice():v[M]=_.clone(),!0;{let S=v[M];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return v[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function g(_){let v=_.uniforms,M=0,S=16;for(let y=0,w=v.length;y<w;y++){let R=Array.isArray(v[y])?v[y]:[v[y]];for(let E=0,A=R.length;E<A;E++){let L=R[E],P=Array.isArray(L.value)?L.value:[L.value],T=Array.isArray(v[y])||Array.isArray(L.value),N=M;for(let F=0,B=P.length;F<B;F++){let D=P[F],O=x(D,T),k=M%S,G=k%O.boundary,J=k+G;M+=G,J!==0&&S-J<O.storage&&(M+=S-J),F===0&&(N=M),M+=O.storage}let U=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new U((M-N)/Float32Array.BYTES_PER_ELEMENT),L.__offset=N}}let b=M%S;return b>0&&(M+=S-b),_.__size=M,_.__cache={},this}function x(_,v){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):fe("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(_){let v=_.target;v.removeEventListener("dispose",d),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var Kx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function Qx(){return Ei===null&&(Ei=new us(Kx,16,16,Qi,mi),Ei.name="DFG_LUT",Ei.minFilter=_n,Ei.magFilter=_n,Ei.wrapS=Mi,Ei.wrapT=Mi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var Vc=class{constructor(t={}){let{canvas:e=vf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Gn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=p,d=new Set([oc,ac,rc]),m=new Set([Gn,pi,ir,vs,nc,ic]),_=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},S=null,b=null,y=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,A=!1,L=null,P=null,T=null,N=null;this._outputColorSpace=Pn;let U=0,F=0,B=null,D=-1,O=null,k=new Je,G=new Je,J=null,V=new pt(0),H=0,tt=e.width,it=e.height,q=1,K=null,et=null,Q=new Je(0,0,tt,it),gt=new Je(0,0,tt,it),dt=!1,ut=new bi,ot=new To,lt=!1,xt=!1,Lt=new Re,Tt=new nt,Rt=new Je,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gt=!1;function Xt(){return B===null?q:1}let W=n;function ce(I,$){return e.getContext(I,$)}let qt,Qt,bt,ie,Ht,$t,z,C,st,Ct,St,Bt,zt,_t,yt,Nt,Y,vt,ft,Ut,Ot,Ft,re;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ue,!1),e.addEventListener("webglcontextrestored",ve,!1),e.addEventListener("webglcontextcreationerror",Wt,!1),W===null){let $="webgl2";if(W=ce($,I),W===null)throw ce($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}be()}catch(I){throw e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),xe("WebGLRenderer: "+I.message),I}function be(){qt=new l1(W),qt.init(),Ot=new Xx(W,qt),Qt=new Qg(W,qt,t,Ot),bt=new Hx(W,qt),Qt.reversedDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),P=W.createFramebuffer(),T=W.createFramebuffer(),N=W.createFramebuffer(),ie=new f1(W),Ht=new Cx,$t=new Wx(W,qt,bt,Ht,Qt,Ot,ie),z=new c1(E),C=new pm(W),Ft=new $g(W,C),st=new h1(W,C,ie,Ft),Ct=new p1(W,st,C,Ft,ie),vt=new d1(W,Qt,$t),yt=new jg(Ht),St=new Rx(E,z,qt,Qt,Ft,yt),Bt=new Jx(E,Ht),zt=new Px,_t=new Fx(qt),Y=new Jg(E,z,bt,Ct,g,c),Nt=new Gx(E,Ct,Qt),re=new $x(W,ie,Qt,bt),ft=new Kg(W,qt,ie),Ut=new u1(W,qt,ie),ie.programs=St.programs,E.capabilities=Qt,E.extensions=qt,E.properties=Ht,E.renderLists=zt,E.shadowMap=Nt,E.state=bt,E.info=ie}x!==Gn&&(R=new g1(x,e.width,e.height,o,s,r));let Dt=new Uh(E,W);this.xr=Dt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let I=qt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=qt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(I){I!==void 0&&(q=I,this.setSize(tt,it,!1))},this.getSize=function(I){return I.set(tt,it)},this.setSize=function(I,$,ct=!0){if(Dt.isPresenting){fe("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=I,it=$,e.width=Math.floor(I*q),e.height=Math.floor($*q),ct===!0&&(e.style.width=I+"px",e.style.height=$+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,I,$)},this.getDrawingBufferSize=function(I){return I.set(tt*q,it*q).floor()},this.setDrawingBufferSize=function(I,$,ct){tt=I,it=$,q=ct,e.width=Math.floor(I*ct),e.height=Math.floor($*ct),this.setViewport(0,0,I,$)},this.setEffects=function(I){if(x===Gn){xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let $=0;$<I.length;$++)if(I[$].isOutputPass===!0){fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(k)},this.getViewport=function(I){return I.copy(Q)},this.setViewport=function(I,$,ct,rt){I.isVector4?Q.set(I.x,I.y,I.z,I.w):Q.set(I,$,ct,rt),bt.viewport(k.copy(Q).multiplyScalar(Xt()).round())},this.getScissor=function(I){return I.copy(gt)},this.setScissor=function(I,$,ct,rt){I.isVector4?gt.set(I.x,I.y,I.z,I.w):gt.set(I,$,ct,rt),bt.scissor(G.copy(gt).multiplyScalar(Xt()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(I){bt.setScissorTest(dt=I)},this.setOpaqueSort=function(I){K=I},this.setTransparentSort=function(I){et=I},this.getClearColor=function(I){return I.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(I=!0,$=!0,ct=!0){let rt=0;if(I){let at=!1;if(B!==null){let Vt=B.texture.format;at=d.has(Vt)}if(at){let Vt=B.texture.type,te=m.has(Vt),kt=Y.getClearColor(),Zt=Y.getClearAlpha(),oe=kt.r,Me=kt.g,Pe=kt.b;te?(_[0]=oe,_[1]=Me,_[2]=Pe,_[3]=Zt,W.clearBufferuiv(W.COLOR,0,_)):(v[0]=oe,v[1]=Me,v[2]=Pe,v[3]=Zt,W.clearBufferiv(W.COLOR,0,v))}else rt|=W.COLOR_BUFFER_BIT}$&&(rt|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(rt|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&W.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),L=I},this.dispose=function(){e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),Y.dispose(),zt.dispose(),_t.dispose(),$t.dispose(),Ht.dispose(),z.dispose(),Ct.dispose(),st.dispose(),Ft.dispose(),re.dispose(),St.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",Fa),Dt.removeEventListener("sessionend",As),j.stop()};function ue(I){I.preventDefault(),ph("WebGLRenderer: Context Lost."),A=!0}function ve(){ph("WebGLRenderer: Context Restored."),A=!1;let I=ie.autoReset,$=Nt.enabled,ct=Nt.autoUpdate,rt=Nt.needsUpdate,at=Nt.type;be(),ie.autoReset=I,Nt.enabled=$,Nt.autoUpdate=ct,Nt.needsUpdate=rt,Nt.type=at}function Wt(I){xe("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Fe(I){let $=I.target;$.removeEventListener("dispose",Fe),en($)}function en(I){xi(I),Ht.remove(I)}function xi(I){let $=Ht.get(I).programs;$!==void 0&&($.forEach(function(ct){St.releaseProgram(ct)}),I.isShaderMaterial&&St.releaseShaderCache(I))}this.renderBufferDirect=function(I,$,ct,rt,at,Vt){$===null&&($=wt);let te=at.isMesh&&at.matrixWorld.determinantAffine()<0,kt=on(I,$,ct,rt,at);bt.setMaterial(rt,te);let Zt=ct.index,oe=1;if(rt.wireframe===!0){if(Zt=st.getWireframeAttribute(ct),Zt===void 0)return;oe=2}let Me=ct.drawRange,Pe=ct.attributes.position,ee=Me.start*oe,Le=(Me.start+Me.count)*oe;Vt!==null&&(ee=Math.max(ee,Vt.start*oe),Le=Math.min(Le,(Vt.start+Vt.count)*oe)),Zt!==null?(ee=Math.max(ee,0),Le=Math.min(Le,Zt.count)):Pe!=null&&(ee=Math.max(ee,0),Le=Math.min(Le,Pe.count));let nn=Le-ee;if(nn<0||nn===1/0)return;Ft.setup(at,rt,kt,ct,Zt);let Ye,Xe=ft;if(Zt!==null&&(Ye=C.get(Zt),Xe=Ut,Xe.setIndex(Ye)),at.isMesh)rt.wireframe===!0?(bt.setLineWidth(rt.wireframeLinewidth*Xt()),Xe.setMode(W.LINES)):Xe.setMode(W.TRIANGLES);else if(at.isLine){let Sn=rt.linewidth;Sn===void 0&&(Sn=1),bt.setLineWidth(Sn*Xt()),at.isLineSegments?Xe.setMode(W.LINES):at.isLineLoop?Xe.setMode(W.LINE_LOOP):Xe.setMode(W.LINE_STRIP)}else at.isPoints?Xe.setMode(W.POINTS):at.isSprite&&Xe.setMode(W.TRIANGLES);if(at.isBatchedMesh)if(qt.get("WEBGL_multi_draw"))Xe.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let Sn=at._multiDrawStarts,ne=at._multiDrawCounts,In=at._multiDrawCount,ke=Zt?C.get(Zt).bytesPerElement:1,rs=Ht.get(rt).currentProgram.getUniforms();for(let bn=0;bn<In;bn++)rs.setValue(W,"_gl_DrawID",bn),Xe.render(Sn[bn]/ke,ne[bn])}else if(at.isInstancedMesh)Xe.renderInstances(ee,nn,at.count);else if(ct.isInstancedBufferGeometry){let Sn=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,ne=Math.min(ct.instanceCount,Sn);Xe.renderInstances(ee,nn,ne)}else Xe.render(ee,nn)};function xr(I,$,ct,rt){L!==null&&I.isNodeMaterial&&L.setObject(rt,I),lt===!0&&yt.setState(I,ct,!1),I.transparent===!0&&I.side===we&&I.forceSinglePass===!1?(I.side=Un,I.needsUpdate=!0,pe(I,$,rt),I.side=Ki,I.needsUpdate=!0,pe(I,$,rt),I.side=we):pe(I,$,rt)}this.compile=function(I,$,ct=null){ct===null&&(ct=I),L!==null&&L.renderStart(I,$,ct),b=_t.get(ct),b.init($),w.push(b),ct.traverseVisible(function(at){at.isLight&&at.layers.test($.layers)&&(b.pushLight(at),at.castShadow&&b.pushShadow(at))}),I!==ct&&I.traverseVisible(function(at){at.isLight&&at.layers.test($.layers)&&(b.pushLight(at),at.castShadow&&b.pushShadow(at))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),xt=this.localClippingEnabled,lt=yt.init(this.clippingPlanes,xt),lt===!0&&yt.setGlobalState(this.clippingPlanes,$),L!==null&&Nt.render(b.state.shadowsArray,ct,$);let rt=new Set;return I.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let Vt=at.material;if(Vt)if(Array.isArray(Vt))for(let te=0;te<Vt.length;te++){let kt=Vt[te];xr(kt,ct,$,at),rt.add(kt)}else xr(Vt,ct,$,at),rt.add(Vt)}),b=w.pop(),L!==null&&L.renderEnd(),rt},this.compileAsync=function(I,$,ct=null){let rt=this.compile(I,$,ct);return new Promise(at=>{function Vt(){if(rt.forEach(function(te){let Zt=Ht.get(te).currentProgram;(Zt===void 0||Zt.isReady())&&rt.delete(te)}),rt.size===0){at(I);return}setTimeout(Vt,10)}qt.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let ss=null;function sl(I){ss&&ss(I)}function Fa(){j.stop()}function As(){j.start()}let j=new ed;j.setAnimationLoop(sl),typeof self<"u"&&j.setContext(self),this.setAnimationLoop=function(I){ss=I,Dt.setAnimationLoop(I),I===null?j.stop():j.start()},Dt.addEventListener("sessionstart",Fa),Dt.addEventListener("sessionend",As),this.render=function(I,$){if($!==void 0&&$.isCamera!==!0){xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;L!==null&&L.renderStart(I,$);let ct=Dt.enabled===!0&&Dt.isPresenting===!0,rt=R!==null&&(B===null||ct)&&R.begin(E,B);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera($),$=Dt.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,$,B),b=_t.get(I,w.length),b.init($),b.state.textureUnits=$t.getTextureUnits(),w.push(b),Lt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?ot.setFromArrayCamera($):ut.setFromProjectionMatrix(Lt,ti,$.reversedDepth),xt=this.localClippingEnabled,lt=yt.init(this.clippingPlanes,xt),S=zt.get(I,y.length),S.init(),y.push(S),this.info.render.frame++,Dt.enabled===!0&&Dt.isPresenting===!0){let te=E.xr.getDepthSensingMesh();te!==null&&ht(te,$,-1/0,E.sortObjects)}ht(I,$,0,E.sortObjects),S.finish(),L!==null&&L.updateLights(b.state.lightsArray),E.sortObjects===!0&&S.sort(K,et),Gt=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,Gt&&Y.addToRenderList(S,I),this.info.autoReset===!0&&this.info.reset(),lt===!0&&yt.beginShadows();let at=b.state.shadowsArray;if(Nt.render(at,I,$),lt===!0&&yt.endShadows(),(rt&&R.hasRenderPass())===!1){let te=S.opaque,kt=S.transmissive;if(b.setupLights(),$.isArrayCamera){let Zt=$.cameras;if(kt.length>0)for(let oe=0,Me=Zt.length;oe<Me;oe++){let Pe=Zt[oe];jt(te,kt,I,Pe)}Gt&&Y.render(I);for(let oe=0,Me=Zt.length;oe<Me;oe++){let Pe=Zt[oe];Pt(S,I,Pe,Pe.viewport)}}else kt.length>0&&jt(te,kt,I,$),Gt&&Y.render(I),Pt(S,I,$)}B!==null&&F===0&&($t.updateMultisampleRenderTarget(B),$t.updateRenderTargetMipmap(B)),rt&&R.end(E),I.isScene===!0&&I.onAfterRender(E,I,$),Ft.resetDefaultState(),D=-1,O=null,w.pop(),w.length>0?(b=w[w.length-1],$t.setTextureUnits(b.state.textureUnits),lt===!0&&yt.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,L!==null&&L.renderEnd()};function ht(I,$,ct,rt){if(I.visible===!1)return;if(I.layers.test($.layers)){if(I.isGroup)ct=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update($);else if(I.isLight)b.pushLight(I),I.castShadow&&b.pushShadow(I);else if(I.isSprite){let te=$.isArrayCamera?ot:ut;if(!I.frustumCulled||I.intersectsFrustum(te)){rt&&Rt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Lt);let kt=Ct.update(I),Zt=I.material;Zt.visible&&S.push(I,kt,Zt,ct,Rt.z,null,$)}}else if(I.isMesh||I.isLine||I.isPoints){let te=$.isArrayCamera?ot:ut;if(!I.frustumCulled||I.intersectsFrustum(te)){let kt=Ct.update(I),Zt=I.material;if(rt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Rt.copy(I.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),Rt.copy(kt.boundingSphere.center)),Rt.applyMatrix4(I.matrixWorld).applyMatrix4(Lt)),Array.isArray(Zt)){let oe=kt.groups;for(let Me=0,Pe=oe.length;Me<Pe;Me++){let ee=oe[Me],Le=Zt[ee.materialIndex];Le&&Le.visible&&S.push(I,kt,Le,ct,Rt.z,ee,$)}}else Zt.visible&&S.push(I,kt,Zt,ct,Rt.z,null,$)}}}let Vt=I.children;for(let te=0,kt=Vt.length;te<kt;te++)ht(Vt[te],$,ct,rt)}function Pt(I,$,ct,rt){let{opaque:at,transmissive:Vt,transparent:te}=I;b.setupLightsView(ct),lt===!0&&yt.setGlobalState(E.clippingPlanes,ct),rt&&bt.viewport(k.copy(rt)),at.length>0&&se(at,$,ct),Vt.length>0&&se(Vt,$,ct),te.length>0&&se(te,$,ct),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function jt(I,$,ct,rt){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[rt.id]===void 0){let ee=qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[rt.id]=new qn(1,1,{generateMipmaps:!0,type:ee?mi:Gn,minFilter:di,samples:Math.max(4,Qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:De.workingColorSpace})}let Vt=b.state.transmissionRenderTarget[rt.id],te=rt.viewport||k;Vt.setSize(te.z*E.transmissionResolutionScale,te.w*E.transmissionResolutionScale);let kt=E.getRenderTarget(),Zt=E.getActiveCubeFace(),oe=E.getActiveMipmapLevel();E.setRenderTarget(Vt),E.getClearColor(V),H=E.getClearAlpha(),H<1&&E.setClearColor(16777215,.5),E.clear(),Gt&&Y.render(ct);let Me=E.toneMapping;E.toneMapping=wi;let Pe=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),b.setupLightsView(rt),lt===!0&&yt.setGlobalState(E.clippingPlanes,rt),se(I,ct,rt),$t.updateMultisampleRenderTarget(Vt),$t.updateRenderTargetMipmap(Vt),qt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Le=0,nn=$.length;Le<nn;Le++){let Ye=$[Le],{object:Xe,geometry:Sn,material:ne,group:In}=Ye;if(ne.side===we&&Xe.layers.test(rt.layers)){let ke=ne.side;ne.side=Un,ne.needsUpdate=!0,me(Xe,ct,rt,Sn,ne,In),ne.side=ke,ne.needsUpdate=!0,ee=!0}}ee===!0&&($t.updateMultisampleRenderTarget(Vt),$t.updateRenderTargetMipmap(Vt))}E.setRenderTarget(kt,Zt,oe),E.setClearColor(V,H),Pe!==void 0&&(rt.viewport=Pe),E.toneMapping=Me}function se(I,$,ct){let rt=$.isScene===!0?$.overrideMaterial:null;for(let at=0,Vt=I.length;at<Vt;at++){let te=I[at],{object:kt,geometry:Zt,group:oe}=te,Me=te.material;Me.allowOverride===!0&&rt!==null&&(Me=rt),kt.layers.test(ct.layers)&&me(kt,$,ct,Zt,Me,oe)}}function me(I,$,ct,rt,at,Vt){L!==null&&at.isNodeMaterial&&L.setObject(I,at),I.onBeforeRender(E,$,ct,rt,at,Vt),I.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),at.onBeforeRender(E,$,ct,rt,I,Vt),at.transparent===!0&&at.side===we&&at.forceSinglePass===!1?(at.side=Un,at.needsUpdate=!0,E.renderBufferDirect(ct,$,rt,at,I,Vt),at.side=Ki,at.needsUpdate=!0,E.renderBufferDirect(ct,$,rt,at,I,Vt),at.side=we):E.renderBufferDirect(ct,$,rt,at,I,Vt),I.onAfterRender(E,$,ct,rt,at,Vt)}function ae(I){let $=0;for(let ct of I)ct.texture!==null&&$++;return $}function pe(I,$,ct){$.isScene!==!0&&($=wt);let rt=Ht.get(I),at=b.state.lights,Vt=b.state.shadowsArray,te=at.state.version,kt=St.getParameters(I,at.state,Vt,$,ct,b.state.lightProbeGridArray),Zt=St.getProgramCacheKey(kt),oe=rt.programs;rt.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?$.environment:null,rt.fog=$.fog;let Me=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;rt.envMap=z.get(I.envMap||rt.environment,Me),rt.envMapRotation=rt.environment!==null&&I.envMap===null?$.environmentRotation:I.envMapRotation,oe===void 0&&(I.addEventListener("dispose",Fe),oe=new Map,rt.programs=oe,rt.programVariants=new Map);let Pe=oe.get(Zt);if(Pe!==void 0){if(rt.currentProgram===Pe&&rt.lightsStateVersion===te)return Ke(I,kt),Pe}else kt.uniforms=St.getUniforms(I),L!==null&&I.isNodeMaterial&&L.build(I,ct,kt),I.onBeforeCompile(kt,E),Pe=St.acquireProgram(kt,Zt),oe.set(Zt,Pe),rt.uniforms=kt.uniforms;let ee=rt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(ee.clippingPlanes=yt.uniform),Ke(I,kt),rt.needsLights=Oe(I),rt.lightsStateVersion=te,rt.needsLights&&(ee.ambientLightColor.value=at.state.ambient,ee.lightProbe.value=at.state.probe,ee.sunLights.value=at.state.sun,ee.sunLightShadows.value=at.state.sunShadow,ee.directionalLights.value=at.state.directional,ee.directionalLightShadows.value=at.state.directionalShadow,ee.spotLights.value=at.state.spot,ee.spotLightShadows.value=at.state.spotShadow,ee.rectAreaLights.value=at.state.rectArea,ee.ltc_1.value=at.state.rectAreaLTC1,ee.ltc_2.value=at.state.rectAreaLTC2,ee.pointLights.value=at.state.point,ee.pointLightShadows.value=at.state.pointShadow,ee.hemisphereLights.value=at.state.hemi,ee.sunShadowMatrix.value=at.state.sunShadowMatrix,ee.sunShadowCascade.value=at.state.sunShadowCascade,ee.directionalShadowMatrix.value=at.state.directionalShadowMatrix,ee.spotLightMatrix.value=at.state.spotLightMatrix,ee.spotLightMap.value=at.state.spotLightMap,ee.pointShadowMatrix.value=at.state.pointShadowMatrix),rt.numLightProbeGrids=ae(b.state.lightProbeGridArray),rt.currentProgram=Pe,rt.uniformsList=null,Pe}function Ue(I,$,ct,rt,at){let Vt=Ht.get(I),te=Vt.currentProgram.id+","+rt+","+at,kt=Vt.programVariants.get(te);return kt===void 0?(kt=pe(I,$,ct),Vt.programVariants.set(te,kt)):(Vt.currentProgram=kt,Vt.uniformsList=null,Vt.outputColorSpace=rt,Vt.toneMapping=at),kt}function He(I){if(I.uniformsList===null){let $=I.currentProgram.getUniforms();I.uniformsList=rr.seqWithValue($.seq,I.uniforms)}return I.uniformsList}function Ke(I,$){let ct=Ht.get(I);ct.outputColorSpace=$.outputColorSpace,ct.batching=$.batching,ct.batchingColor=$.batchingColor,ct.instancing=$.instancing,ct.instancingColor=$.instancingColor,ct.instancingMorph=$.instancingMorph,ct.skinning=$.skinning,ct.morphTargets=$.morphTargets,ct.morphNormals=$.morphNormals,ct.morphColors=$.morphColors,ct.morphTargetsCount=$.morphTargetsCount,ct.numClippingPlanes=$.numClippingPlanes,ct.numIntersection=$.numClipIntersection,ct.vertexAlphas=$.vertexAlphas,ct.vertexTangents=$.vertexTangents,ct.toneMapping=$.toneMapping}function on(I,$,ct,rt,at){$.isScene!==!0&&($=wt),$t.resetTextureUnits();let Vt=$.fog,te=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?$.environment:null,kt=B===null?E.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:De.workingColorSpace,Zt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,oe=z.get(rt.envMap||te,Zt),Me=rt.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Pe=!!ct.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),ee=!!ct.morphAttributes.position,Le=!!ct.morphAttributes.normal,nn=!!ct.morphAttributes.color,Ye=wi;rt.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ye=E.toneMapping);let Xe=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Sn=Xe!==void 0?Xe.length:0,ne=Ht.get(rt),In=b.state.lights;if(lt===!0&&(xt===!0||I!==O)){let Qe=I===O&&rt.id===D;yt.setState(rt,I,Qe)}let ke=!1,rs=!1;rt.version===ne.__version?ne.needsLights&&ne.lightsStateVersion!==In.state.version||at.isBatchedMesh&&ne.batching===!1||!at.isBatchedMesh&&ne.batching===!0||at.isBatchedMesh&&ne.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&ne.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&ne.instancing===!1||!at.isInstancedMesh&&ne.instancing===!0||at.isSkinnedMesh&&ne.skinning===!1||!at.isSkinnedMesh&&ne.skinning===!0||at.isInstancedMesh&&ne.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&ne.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&ne.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&ne.instancingMorph===!1&&at.morphTexture!==null||ne.envMap!==oe||rt.fog===!0&&ne.fog!==Vt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==yt.numPlanes||ne.numIntersection!==yt.numIntersection)||ne.vertexAlphas!==Me||ne.vertexTangents!==Pe||ne.morphTargets!==ee||ne.morphNormals!==Le||ne.morphColors!==nn||ne.morphTargetsCount!==Sn||ne.numLightProbeGrids!==ae(b.state.lightProbeGridArray)?ke=!0:(ne.outputColorSpace!==kt||ne.toneMapping!==Ye)&&(rs=!0):(ke=!0,ne.__version=rt.version);let bn=ne.currentProgram;(ke===!0||rs===!0)&&(bn=rs===!0?Ue(rt,$,at,kt,Ye):pe(rt,$,at),L&&rt.isNodeMaterial&&L.onUpdateProgram(rt,bn,ne));let Ba=!1,ki=!1,as=!1,Be=bn.getUniforms(),xn=ne.uniforms;if(bt.useProgram(bn.program)&&(Ba=!0,ki=!0,as=!0),rt.id!==D&&(D=rt.id,ki=!0),Ba||O!==I){bt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Be.setValue(W,"projectionMatrix",I.projectionMatrix),Be.setValue(W,"viewMatrix",I.matrixWorldInverse);let fn=Be.map.cameraPosition;fn!==void 0&&fn.setValue(W,Tt.setFromMatrixPosition(I.matrixWorld)),Qt.logarithmicDepthBuffer&&Be.setValue(W,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Be.setValue(W,"isOrthographic",I.isOrthographicCamera===!0),O!==I&&(O=I,ki=!0,as=!0)}if(ne.needsLights&&(In.state.sunShadowMap.length>0&&Be.setValue(W,"sunShadowMap",In.state.sunShadowMap,$t),In.state.directionalShadowMap.length>0&&Be.setValue(W,"directionalShadowMap",In.state.directionalShadowMap,$t),In.state.spotShadowMap.length>0&&Be.setValue(W,"spotShadowMap",In.state.spotShadowMap,$t),In.state.pointShadowMap.length>0&&Be.setValue(W,"pointShadowMap",In.state.pointShadowMap,$t)),at.isSkinnedMesh){Be.setOptional(W,at,"bindMatrix"),Be.setOptional(W,at,"bindMatrixInverse");let Qe=at.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Be.setValue(W,"boneTexture",Qe.boneTexture,$t))}at.isBatchedMesh&&(Be.setOptional(W,at,"batchingTexture"),Be.setValue(W,"batchingTexture",at._matricesTexture,$t),Be.setOptional(W,at,"batchingIdTexture"),Be.setValue(W,"batchingIdTexture",at._indirectTexture,$t),Be.setOptional(W,at,"batchingColorTexture"),at._colorsTexture!==null&&Be.setValue(W,"batchingColorTexture",at._colorsTexture,$t));let ai=ct.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&vt.update(at,ct,bn),(ki||ne.receiveShadow!==at.receiveShadow)&&(ne.receiveShadow=at.receiveShadow,Be.setValue(W,"receiveShadow",at.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&$.environment!==null&&(xn.envMapIntensity.value=$.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=Qx()),ki){if(Be.setValue(W,"toneMappingExposure",E.toneMappingExposure),ne.needsLights&&vn(xn,as),Vt&&rt.fog===!0&&Bt.refreshFogUniforms(xn,Vt),Bt.refreshMaterialUniforms(xn,rt,q,it,b.state.transmissionRenderTarget[I.id]),ne.needsLights&&ne.numLightProbeGrids>0){let Qe=M,fn=0;for(let Ci of b.state.lightProbeGridArray)Ci.texture!==null&&(Qe.textures[fn]=Ci.texture,Qe.min[fn]=Ci.boundingBox.min,Qe.max[fn]=Ci.boundingBox.max,Qe.resolution[fn]=Ci.resolution,fn++);for(let Ci in Qe)Qe[Ci].length=fn;xn.probesSH.value=Qe.textures,xn.probesMin.value=Qe.min,xn.probesMax.value=Qe.max,xn.probesResolution.value=Qe.resolution}rr.upload(W,He(ne),xn,$t)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(rr.upload(W,He(ne),xn,$t),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Be.setValue(W,"center",at.center),Be.setValue(W,"modelViewMatrix",at.modelViewMatrix),Be.setValue(W,"normalMatrix",at.normalMatrix),Be.setValue(W,"modelMatrix",at.matrixWorld),rt.uniformsGroups!==void 0){let Qe=rt.uniformsGroups;for(let fn=0,Ci=Qe.length;fn<Ci;fn++){let su=Qe[fn];re.update(su,bn),re.bind(su,bn)}}return bn}function vn(I,$){I.ambientLightColor.needsUpdate=$,I.lightProbe.needsUpdate=$,I.sunLights.needsUpdate=$,I.sunLightShadows.needsUpdate=$,I.directionalLights.needsUpdate=$,I.directionalLightShadows.needsUpdate=$,I.pointLights.needsUpdate=$,I.pointLightShadows.needsUpdate=$,I.spotLights.needsUpdate=$,I.spotLightShadows.needsUpdate=$,I.rectAreaLights.needsUpdate=$,I.hemisphereLights.needsUpdate=$}function Oe(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(I,$,ct){let rt=Ht.get(I);rt.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),Ht.get(I.texture).__webglTexture=$,Ht.get(I.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:ct,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,$){let ct=Ht.get(I);ct.__webglFramebuffer=$,ct.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(I,$=0,ct=0){B=I,U=$,F=ct;let rt=null,at=!1,Vt=!1;if(I){let kt=Ht.get(I);if(kt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(W.FRAMEBUFFER,kt.__webglFramebuffer),k.copy(I.viewport),G.copy(I.scissor),J=I.scissorTest,bt.viewport(k),bt.scissor(G),bt.setScissorTest(J),D=-1;return}else if(kt.__webglFramebuffer===void 0)$t.setupRenderTarget(I);else if(kt.__hasExternalTextures)$t.rebindTextures(I,Ht.get(I.texture).__webglTexture,Ht.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Me=I.depthTexture;if(kt.__boundDepthTexture!==Me){if(Me!==null&&Ht.has(Me)&&(I.width!==Me.image.width||I.height!==Me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(I)}}let Zt=I.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Vt=!0);let oe=Ht.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(oe[$])?rt=oe[$][ct]:rt=oe[$],at=!0):I.samples>0&&$t.useMultisampledRTT(I)===!1?rt=Ht.get(I).__webglMultisampledFramebuffer:Array.isArray(oe)?rt=oe[ct]:rt=oe,k.copy(I.viewport),G.copy(I.scissor),J=I.scissorTest}else k.copy(Q).multiplyScalar(q).floor(),G.copy(gt).multiplyScalar(q).floor(),J=dt;if(ct!==0&&(rt=P),bt.bindFramebuffer(W.FRAMEBUFFER,rt)&&bt.drawBuffers(I,rt),bt.viewport(k),bt.scissor(G),bt.setScissorTest(J),at){let kt=Ht.get(I.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+$,kt.__webglTexture,ct)}else if(Vt){let kt=$;for(let Zt=0;Zt<I.textures.length;Zt++){let oe=Ht.get(I.textures[Zt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Zt,oe.__webglTexture,ct,kt)}}else if(I!==null&&ct!==0){let kt=Ht.get(I.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,kt.__webglTexture,ct)}D=-1};function le(I){let $=Ht.get(I);return($.__readFormat!==I.format||$.__readType!==I.type)&&($.__readFormat=I.format,$.__readType=I.type,$.__formatReadable=Qt.textureFormatReadable(I.format),$.__typeReadable=Qt.textureTypeReadable(I.type)),$}this.readRenderTargetPixels=function(I,$,ct,rt,at,Vt,te,kt=0){if(!(I&&I.isWebGLRenderTarget)){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=Ht.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&te!==void 0&&(Zt=Zt[te],Array.isArray(Zt)&&(Zt=Zt[0])),Zt){bt.bindFramebuffer(W.FRAMEBUFFER,Zt);try{let oe=I.textures[kt],Me=oe.format,Pe=oe.type;I.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+kt);let ee=le(oe);if(ee.__formatReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=I.width-rt&&ct>=0&&ct<=I.height-at&&W.readPixels($,ct,rt,at,Ot.convert(Me),Ot.convert(Pe),Vt)}finally{let oe=B!==null?Ht.get(B).__webglFramebuffer:null;bt.bindFramebuffer(W.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(I,$,ct,rt,at,Vt,te,kt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=Ht.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&te!==void 0&&(Zt=Zt[te],Array.isArray(Zt)&&(Zt=Zt[0])),Zt)if($>=0&&$<=I.width-rt&&ct>=0&&ct<=I.height-at){bt.bindFramebuffer(W.FRAMEBUFFER,Zt);let oe=I.textures[kt],Me=oe.format,Pe=oe.type;I.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+kt);let ee=le(oe);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Le),W.bufferData(W.PIXEL_PACK_BUFFER,Vt.byteLength,W.STREAM_READ),W.readPixels($,ct,rt,at,Ot.convert(Me),Ot.convert(Pe),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let nn=B!==null?Ht.get(B).__webglFramebuffer:null;bt.bindFramebuffer(W.FRAMEBUFFER,nn);let Ye=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await bf(W,Ye,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Le),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Vt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Le),W.deleteSync(Ye),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,$=null,ct=0){let rt=Math.pow(2,-ct),at=Math.floor(I.image.width*rt),Vt=Math.floor(I.image.height*rt),te=$!==null?$.x:0,kt=$!==null?$.y:0;$t.setTexture2D(I,0),W.copyTexSubImage2D(W.TEXTURE_2D,ct,0,0,te,kt,at,Vt),bt.unbindTexture()},this.copyTextureToTexture=function(I,$,ct=null,rt=null,at=0,Vt=0){let te,kt,Zt,oe,Me,Pe,ee,Le,nn,Ye=I.isCompressedTexture?I.mipmaps[Vt]:I.image;if(ct!==null)te=ct.max.x-ct.min.x,kt=ct.max.y-ct.min.y,Zt=ct.isBox3?ct.max.z-ct.min.z:1,oe=ct.min.x,Me=ct.min.y,Pe=ct.isBox3?ct.min.z:0;else{let Be=Math.pow(2,-at);te=Math.floor(Ye.width*Be),kt=Math.floor(Ye.height*Be),I.isDataArrayTexture?Zt=Ye.depth:I.isData3DTexture?Zt=Math.floor(Ye.depth*Be):Zt=1,oe=0,Me=0,Pe=0}rt!==null?(ee=rt.x,Le=rt.y,nn=rt.z):(ee=0,Le=0,nn=0);let Xe=Ot.convert($.format),Sn=Ot.convert($.type),ne;$.isData3DTexture?($t.setTexture3D($,0),ne=W.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?($t.setTexture2DArray($,0),ne=W.TEXTURE_2D_ARRAY):($t.setTexture2D($,0),ne=W.TEXTURE_2D),bt.activeTexture(W.TEXTURE0),bt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,$.flipY),bt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),bt.pixelStorei(W.UNPACK_ALIGNMENT,$.unpackAlignment);let In=bt.getParameter(W.UNPACK_ROW_LENGTH),ke=bt.getParameter(W.UNPACK_IMAGE_HEIGHT),rs=bt.getParameter(W.UNPACK_SKIP_PIXELS),bn=bt.getParameter(W.UNPACK_SKIP_ROWS),Ba=bt.getParameter(W.UNPACK_SKIP_IMAGES);bt.pixelStorei(W.UNPACK_ROW_LENGTH,Ye.width),bt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ye.height),bt.pixelStorei(W.UNPACK_SKIP_PIXELS,oe),bt.pixelStorei(W.UNPACK_SKIP_ROWS,Me),bt.pixelStorei(W.UNPACK_SKIP_IMAGES,Pe);let ki=I.isDataArrayTexture||I.isData3DTexture,as=$.isDataArrayTexture||$.isData3DTexture;if(I.isDepthTexture){let Be=Ht.get(I),xn=Ht.get($),ai=Ht.get(Be.__renderTarget),Qe=Ht.get(xn.__renderTarget);bt.bindFramebuffer(W.READ_FRAMEBUFFER,ai.__webglFramebuffer),bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let fn=0;fn<Zt;fn++)ki&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ht.get(I).__webglTexture,at,Pe+fn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ht.get($).__webglTexture,Vt,nn+fn)),W.blitFramebuffer(oe,Me,oe+te,Me+kt,ee,Le,ee+te,Le+kt,W.DEPTH_BUFFER_BIT,W.NEAREST);bt.bindFramebuffer(W.READ_FRAMEBUFFER,null),bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(at!==0||I.isRenderTargetTexture||Ht.has(I)){let Be=Ht.get(I),xn=Ht.get($);bt.bindFramebuffer(W.READ_FRAMEBUFFER,T),bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,N);for(let ai=0;ai<Zt;ai++)ki?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Be.__webglTexture,at,Pe+ai):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Be.__webglTexture,at),as?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,xn.__webglTexture,Vt,nn+ai):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,xn.__webglTexture,Vt),at!==0?W.blitFramebuffer(oe,Me,oe+te,Me+kt,ee,Le,ee+te,Le+kt,W.COLOR_BUFFER_BIT,W.NEAREST):as?W.copyTexSubImage3D(ne,Vt,ee,Le,nn+ai,oe,Me,te,kt):W.copyTexSubImage2D(ne,Vt,ee,Le,oe,Me,te,kt);bt.bindFramebuffer(W.READ_FRAMEBUFFER,null),bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else as?I.isDataTexture||I.isData3DTexture?W.texSubImage3D(ne,Vt,ee,Le,nn,te,kt,Zt,Xe,Sn,Ye.data):$.isCompressedArrayTexture?W.compressedTexSubImage3D(ne,Vt,ee,Le,nn,te,kt,Zt,Xe,Ye.data):W.texSubImage3D(ne,Vt,ee,Le,nn,te,kt,Zt,Xe,Sn,Ye):I.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Vt,ee,Le,te,kt,Xe,Sn,Ye.data):I.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Vt,ee,Le,Ye.width,Ye.height,Xe,Ye.data):W.texSubImage2D(W.TEXTURE_2D,Vt,ee,Le,te,kt,Xe,Sn,Ye);bt.pixelStorei(W.UNPACK_ROW_LENGTH,In),bt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ke),bt.pixelStorei(W.UNPACK_SKIP_PIXELS,rs),bt.pixelStorei(W.UNPACK_SKIP_ROWS,bn),bt.pixelStorei(W.UNPACK_SKIP_IMAGES,Ba),Vt===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&W.generateMipmap(ne),bt.unbindTexture()},this.initRenderTarget=function(I){Ht.get(I).__webglFramebuffer===void 0&&$t.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?$t.setTextureCube(I,0):I.isData3DTexture?$t.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?$t.setTexture2DArray(I,0):$t.setTexture2D(I,0),bt.unbindTexture()},this.resetState=function(){U=0,F=0,B=null,bt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var It=Math.PI*2,X=(i,t,e)=>new nt(i,t,e),Mt=(i,t,e)=>i+(t-i)*e,ye=(i,t,e)=>Math.min(e,Math.max(t,i)),At=(i,t,e)=>{let n=ye((e-i)/(t-i),0,1);return n*n*(3-2*n)},Ce=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},fd=new Map,Z=i=>{let t=fd.get(i);return t||fd.set(i,t=new pt(i)),t},mt=(i,t,e)=>new pt().lerpColors(Z(i),Z(t),e),hn=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[a,o]=i[s],[c,l]=i[r];o>e!=l>e&&t<(c-a)*(e-o)/(l-o)+a&&(n=!n)}return n},On=(i,t,e)=>Math.min(...i.map(([n,s],r)=>{let[a,o]=i[(r+1)%i.length],c=a-n,l=o-s,h=ye(((t-n)*c+(e-s)*l)/(c*c+l*l||1),0,1);return Math.hypot(t-n-c*h,e-s-l*h)}));function an(i){let t=0,e=0;i.forEach(([h,u],f)=>{let[p,g]=i[(f+1)%i.length],x=Math.hypot(p-h,g-u);x>t&&(t=x,e=Math.atan2(g-u,p-h))});let n=[Math.cos(e),Math.sin(e)],s=[-n[1],n[0]],r=i.map(h=>h[0]*n[0]+h[1]*n[1]),a=i.map(h=>h[0]*s[0]+h[1]*s[1]),o=[Math.min(...r),Math.min(...a)],c=[Math.max(...r),Math.max(...a)],l=[(o[0]+c[0])/2,(o[1]+c[1])/2];return{a:e,u:n,v:s,L:c[0]-o[0],W:c[1]-o[1],at:(h,u)=>[n[0]*(l[0]+h)+s[0]*(l[1]+u),n[1]*(l[0]+h)+s[1]*(l[1]+u)],to:(h,u)=>[h*n[0]+u*n[1]-l[0],h*s[0]+u*s[1]-l[1]]}}var ge=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[]}vertex(t,e,n,s,r){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.uv.push(n,s),this.c.push(r.r,r.g,r.b),this.p.length/3-1}tube(t,e,n,s=6,r=1){let a=this.p.length/3,o=t.length-1,c=X(1,0,0),l=0;t.forEach((h,u)=>{let f=t[Math.min(u+1,o)].clone().sub(t[Math.max(u-1,0)]).normalize();u&&(l+=h.distanceTo(t[u-1])),Math.abs(f.dot(c))>.95&&(c=Math.abs(f.y)<.9?X(0,1,0):X(0,0,1)),c=c.clone().addScaledVector(f,-c.dot(f)).normalize();let p=f.clone().cross(c),g=typeof e=="function"?e(u/o):e[u],x=n.isColor?n:n(u/o);for(let d=0;d<=s;d++){let m=d/s*It,_=c.clone().multiplyScalar(Math.cos(m)).addScaledVector(p,Math.sin(m));this.vertex(h.clone().addScaledVector(_,g),_,d/s*r,l*r,x)}});for(let h=0;h<o;h++)for(let u=0;u<s;u++){let f=a+h*(s+1)+u,p=f+s+1;this.i.push(f,f+1,p,p,f+1,p+1)}return this}face(t,e,n=1){let s=t[1].clone().sub(t[0]).cross(t[2].clone().sub(t[0])).normalize(),r=this.p.length/3,a=t[1].clone().sub(t[0]).normalize(),o=s.clone().cross(a);t.forEach(c=>{let l=c.clone().sub(t[0]);this.vertex(c,s,l.dot(a)*n,l.dot(o)*n,e)});for(let c=1;c<t.length-1;c++)this.i.push(r,r+c,r+c+1);return this}done(){let t=new $e;return t.setAttribute("position",new Ge(new Float32Array(this.p),3)),t.setAttribute("normal",new Ge(new Float32Array(this.n),3)),t.setAttribute("uv",new Ge(new Float32Array(this.uv),2)),t.setAttribute("color",new Ge(new Float32Array(this.c),3)),t.setIndex(this.i),t}};function tn(i,t){let e=Ce(t),n=i,s=Float32Array.from({length:n*n},e);return(r,a)=>{let o=Math.floor(r),c=Math.floor(a),l=r-o,h=a-c,u=l*l*(3-2*l),f=h*h*(3-2*h),p=(g,x)=>s[(x%n+n)%n*n+(g%n+n)%n];return Mt(Mt(p(o,c),p(o+1,c),u),Mt(p(o,c+1),p(o+1,c+1),u),f)}}var dd=new Map;function yn(i,t,e,n,s=!0){let r=dd.get(i);if(!r){dd.set(i,r=new Uint8Array(t*e*4));let o=n();for(let c=0;c<e;c++)for(let l=0;l<t;l++){let h=o(l/t,c/e),u=(c*t+l)*4;r[u]=ye(h[0],0,1)*255,r[u+1]=ye(h[1],0,1)*255,r[u+2]=ye(h[2],0,1)*255,r[u+3]=255}}let a=new us(r,t,e,Jn);return a.colorSpace=Pn,a.generateMipmaps=!0,a.minFilter=di,a.magFilter=_n,a.anisotropy=4,s&&(a.wrapS=a.wrapT=Xs),a.needsUpdate=!0,a}var ya=i=>{let t=tn(64,3),e=tn(64,8),n=512,s=ya.base??(ya.base=(()=>{let r=Ce(17),a=new Float32Array(n*n*3);for(let o=0;o<n;o++)for(let c=0;c<n;c++){let l=c/n,h=o/n,u=t(l*4,h*4),f=t(l*16,h*16),p=t(l*64,h*64),g=e(l*64+.5,h*64+.5),x=(o*n+c)*3;a[x]=.8+(u-.5)*.14+(f-.5)*.16+(p-.5)*.2+(r()-.5)*.22,a[x+1]=u*.4+f*.3+g*.3,a[x+2]=g}return a})());return yn("soil"+i,n,n,()=>(r,a)=>{let o=(Math.round(a*n)*n+Math.round(r*n))*3,c=s[o],l=s[o+2],h=At(.55-i*.65,1.1-i*.65,s[o+1])*.85;return[Mt(.95*c,.74*c+l*.05,h),Mt(.86*c,.82*c+l*.06,h),Mt(.75*c,.58*c,h)]})},pd=()=>yn("roof",64,64,()=>(i,t)=>{let e=t*4%1,n=(i*4+Math.floor(t*4)%2*.5)%1,s=.95-At(.75,1,e)*.45-At(.1,0,Math.min(n,1-n))*.18;return[s,s,s]});function $n(i,{glow:t=0,warm:e=[1,1,1]}={}){return i.onBeforeCompile=n=>{n.uniforms.glow={value:t},n.uniforms.warm={value:new pt(...e)},n.fragmentShader=n.fragmentShader.replace("#include <lights_lambert_pars_fragment>",`#include <lights_lambert_pars_fragment>
      uniform float glow; uniform vec3 warm;
      void RE_Through( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
        float d=dot( geometryNormal, directLight.direction );
        reflectedLight.directDiffuse += ( saturate( d ) + glow * saturate( -d ) * warm ) * directLight.color * BRDF_Lambert( material.diffuseColor );
      }
      #undef RE_Direct
      #define RE_Direct RE_Through`)},i.customProgramCacheKey=()=>"lit"+t+e,i}var ze=class{constructor(t,e,n,{from:s=0,to:r=1/0,shadow:a=!1,receive:o=!0}={}){Object.assign(this,{scene:t,geometry:e,material:n,from:s,to:r,shadow:a,receive:o,n:0,room:256,m:new Float32Array(4096),c:new Float32Array(768),at:new Float32Array(512)})}add({elements:t},e){if(this.n===this.room){let s=(r,a)=>{let o=new Float32Array(this.room*2*a);return o.set(r),o};this.m=s(this.m,16),this.c=s(this.c,3),this.at=s(this.at,2),this.room*=2}let n=this.n++;this.m.set(t,n*16),this.c[n*3]=e.r,this.c[n*3+1]=e.g,this.c[n*3+2]=e.b,this.at[n*2]=t[12],this.at[n*2+1]=t[14]}ready(){let t=this.n;return this.mesh=new ds(this.geometry,this.material,Math.max(1,t)),this.mesh.setColorAt(0,new pt(1,1,1)),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.shadow,this.mesh.receiveShadow=this.receive,this.scene.add(this.mesh),this.fill(this.shadow?null:[]),this}fill(t,[e,n]=[this.from,this.to]){let{m:s,c:r,at:a,mesh:o}=this,c=o.instanceMatrix.array,l=o.instanceColor.array,h=0;for(let u=0;u<this.n;u++){if(t){let f=1/0;for(let p of t)f=Math.min(f,Math.hypot(a[u*2]-p.x,a[u*2+1]-p.z));if(f<e||f>=n)continue}c.set(s.subarray(u*16,u*16+16),h*16),l.set(r.subarray(u*3,u*3+3),h*3),h++}o.count=h,o.visible=h>0;for(let[u,f]of[[o.instanceMatrix,16],[o.instanceColor,3]])u.clearUpdateRanges(),u.addUpdateRange(0,h*f),u.needsUpdate=!0}},Ma={m:new Re,p:X(0,0,0),q:new Dn,e:new kn(0,0,0,"YXZ"),s:X(1,1,1)},Ne=(i,t,e,n,s,r,a,o=a)=>Ma.m.compose(Ma.p.set(i,t,e),Ma.q.setFromEuler(Ma.e.set(n,s,r,"YXZ")),Ma.s.set(a,o,a));function Oh(i,t=!1){let e=new ge,n=new pt(.4,.42,.34),s=new pt(1,1,1),r=new pt(1.25,1.05,.72),a=(o,c,l,h,u,f,p=s,g=0)=>{let x=Math.cos(o),d=Math.sin(o),m=X(x*.4,1,d*.4).normalize(),_=e.p.length/3;if(t){e.vertex(X(u-d*h,g,f+x*h),m,0,0,n),e.vertex(X(u+d*h,g,f-x*h),m,0,0,n),e.vertex(X(u+x*l*.8,g+c*.95,f+d*l*.8),m,0,0,p),e.i.push(_,_+1,_+2);return}[[0,0,1],[.12,.35,1],[.42,.75,.7],[1,1,0]].forEach(([v,M,S],b)=>{let y=b?b<3?n.clone().lerp(s,.45+b*.25):p:n;e.vertex(X(u+x*l*v-d*h*S,g+c*M*(1-.12*v),f+d*l*v+x*h*S),m,0,0,y),S&&e.vertex(X(u+x*l*v+d*h*S,g+c*M*(1-.12*v),f+d*l*v-x*h*S),m,0,0,y)}),e.i.push(_,_+1,_+2,_+2,_+1,_+3,_+2,_+3,_+4,_+4,_+3,_+5,_+4,_+5,_+6)};if(t){for(let o=0;o<22;o++)a(i()*It,.45+i()*.55,.15+i()*.4,.026+i()*.016,(i()-.5)*.42,(i()-.5)*.42,o<4?r:s);return e.done()}for(let o=0;o<13;o++)a(i()*It,.45+i()*.4,.15+i()*.45,.016+i()*.012,(i()-.5)*.35,(i()-.5)*.35);for(let o=0;o<4;o++){let c=i()*It,l=.85+i()*.35,h=(i()-.5)*.3,u=(i()-.5)*.3,f=.12;a(c,l,f,.006,h,u,r);for(let p=0;p<5;p++)a(c+p*1.3,l*.12,.05,.012,h+Math.cos(c)*f*.9,u+Math.sin(c)*f*.9,r,l*(.72+p*.045))}for(let o=0;o<7;o++)a(i()*It,.16+i()*.2,.2+i()*.16,.05+i()*.03,(i()-.5)*.3,(i()-.5)*.3);return e.done()}function md(i){let t=new ge,e=new pt(.42,.44,.38),n=new pt(1,1,1);for(let s=0;s<7;s++){let r=i()*It,a=.55+i()*.45,o=.15+i()*.5,c=.035,l=(i()-.5)*.35,h=(i()-.5)*.35,u=Math.cos(r),f=Math.sin(r),p=X(u*.3,1,f*.3).normalize(),g=t.p.length/3;t.vertex(X(l-f*c,0,h+u*c),p,0,0,e),t.vertex(X(l+f*c,0,h-u*c),p,0,0,e),t.vertex(X(l+u*o*.4-f*c*.8,a*.6,h+f*o*.4+u*c*.8),p,0,0,n),t.vertex(X(l+u*o*.4+f*c*.8,a*.6,h+f*o*.4-u*c*.8),p,0,0,n),t.vertex(X(l+u*o,a,h+f*o),p,0,0,n),t.i.push(g,g+1,g+2,g+2,g+1,g+3,g+2,g+3,g+4)}return t.done()}var gn=(i,t,e,n=.25)=>{let s=new Yi(i.map(([l,h])=>new Kt(l,h))),r=new ms(s);r.rotateX(-Math.PI/2);let a=r.attributes.position,o=r.attributes.uv;for(let l=0;l<a.count;l++)o.setXY(l,a.getX(l)*n,a.getZ(l)*n);let c=new de(r,e);return c.position.y=t,c.receiveShadow=!0,c};function Wc(i,t,e,n){let s=an(t),r=new ge,a=Ce(Math.round(s.L*100)),o=(R,E,A)=>{let[L,P]=s.at(R,E);return X(L,A,-P)},c=s.L/2,l=s.W/2;if(e==="house"){let E=N=>{let U=N/10*Math.PI;return[-Math.cos(U)*l,1.15+Math.sin(U)*Math.min(1.7,l*.62)]},A=new pt("#ffffff"),L=new ge,P=[[-l,0],...Array.from({length:11},(N,U)=>E(U)),[l,0]];for(let N=0;N<P.length-1;N++)r.face([o(-c,P[N][0],P[N][1]),o(c,P[N][0],P[N][1]),o(c,P[N+1][0],P[N+1][1]),o(-c,P[N+1][0],P[N+1][1])],A);for(let N of[-c,c])for(let U=1;U<P.length-1;U++)r.face([o(N,P[0][0],0),o(N,P[U][0],P[U][1]),o(N,P[U+1][0],P[U+1][1])],A);for(let N=-c;N<=c+.01;N+=c*2/Math.round(c*2/1.5))L.tube(P.map(([U,F])=>o(N,U,F)),()=>.02,new pt("#aab3b6"),4);i.add(new de(r.done(),n.film));let T=new de(L.done(),n.steel);i.add(T);return}let h=r,u=e==="home",f=u?3.3:2.7,p=u?2.3:1.2,g=u?.7:.4,x=u?new pt("#e9e2d3"):new pt("#b9ab95"),d=new pt("#4c5257"),m=u?new pt("#59646e"):new pt("#8d9296");for(let R=0;R<t.length;R++){let E=t[R],A=t[(R+1)%t.length],L=Math.hypot(A[0]-E[0],A[1]-E[1]);Fn(t)>0||([E,A]=[A,E]);let T=U=>X(Mt(E[0],A[0],U),0,-Mt(E[1],A[1],U)),N=X(- -(A[1]-E[1]),0,A[0]-E[0]).normalize();r.face([T(0),T(1),T(1).setY(f),T(0).setY(f)],x);for(let U=0;U<Math.floor(L/3);U++){let F=(U+.5)/Math.floor(L/3),B=.85/L,D=U===0&&R%3===0,O=D?.1:.9,k=2.1,G=N.clone().multiplyScalar(.03);if(r.face([T(F-B).setY(O).add(G),T(F+B).setY(O).add(G),T(F+B).setY(k).add(G),T(F-B).setY(k).add(G)],d),n.trim){let J=.05/L,V=G.clone().multiplyScalar(1.8),H=(tt,it,q,K)=>h.face([T(F+tt).setY(q).add(V),T(F+it).setY(q).add(V),T(F+it).setY(K).add(V),T(F+tt).setY(K).add(V)],n.trim);H(-B-J,-B+J,O,k+.05),H(B-J,B+J,O,k+.05),H(-J*.7,J*.7,O,k),H(-B,B,k-.05,k+.05),H(-B-J,B+J,O-.05,O+.05)}}}let _=c+g,v=l+g,M=u?Math.max(.4,c-l):_,S=new ge,b=f-.05,y=f+p,w=(R,E,A)=>o(R,E,A);S.face([w(-_,-v,b),w(_,-v,b),w(M,0,y),w(-M,0,y)],m,.8),S.face([w(_,v,b),w(-_,v,b),w(-M,0,y),w(M,0,y)],m,.8),S.face([w(_,-v,b),w(_,v,b),w(M,0,y)],m,.8),S.face([w(-_,v,b),w(-_,-v,b),w(-M,0,y)],m,.8);for(let[R,E]of[[r,n.plain],[S,n.roof]]){let A=new de(R.done(),E);A.castShadow=A.receiveShadow=!0,i.add(A)}}var Fn=i=>i.reduce((t,[e,n],s)=>{let[r,a]=i[(s+1)%i.length];return t+e*a-r*n},0)/2;function gd(i,t,e,n=190,s=1){let r=new ge,a=tn(64,21),o=720,c=new pt(t),l=c.clone().lerp(new pt("#ffffff"),.12),h=f=>{let p=f*64/o;return(2+5*Math.pow(a(p,1.5),1.6)+2.6*a(p*4,4.5)+1.6*a(p*11.25,7.5))*s},u=(f,p,g)=>X(e.x+Math.cos(f/o*It)*g,p,e.z+Math.sin(f/o*It)*g);for(let f=0;f<o;f++){let p=r.p.length/3,g=X(0,1,0);r.vertex(u(f,-1,n),g,0,0,c),r.vertex(u(f+1,-1,n),g,0,0,c),r.vertex(u(f+1,h((f+1)%o),n),g,0,0,l),r.vertex(u(f,h(f),n),g,0,0,l),r.i.push(p,p+1,p+2,p,p+2,p+3)}i.add(new de(r.done(),new ei({vertexColors:!0,side:we,fog:!1})))}var Fh=`uniform vec3 top,low,sun,warm;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    vec3 heaven(vec3 v){float y=max(v.y,0.);vec3 c=mix(low,top,pow(smoothstep(0.,.75,y),.62));
      vec2 p=v.xz/(y+.22)*1.5;float q=n(p)*.5+n(p*2.1+4.)*.27+n(p*4.3+9.)*.15+n(p*9.+2.)*.08;c=mix(c,vec3(1.),smoothstep(.50,.78,q)*.62*smoothstep(.02,.22,y));
      float s=max(dot(v,sun),0.);c+=warm*(pow(s,900.)*6.+pow(s,40.)*.22+pow(s,6.)*.08);
      return c;}`,xd=(i,t,e,n)=>new de(new $e().copy(jx()),new Vn({side:we,depthWrite:!1,fog:!1,uniforms:{top:{value:new pt(i)},low:{value:new pt(t)},sun:{value:e},warm:{value:new pt(n)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;
${Fh}
    void main(){vec3 c=heaven(normalize(d));
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));function jx(){let i=new ge,t=new pt(1,1,1);for(let e=0;e<=12;e++)for(let n=0;n<=24;n++){let s=e/12*Math.PI,r=n/24*It,a=X(Math.sin(s)*Math.cos(r),Math.cos(s),Math.sin(s)*Math.sin(r)).multiplyScalar(400);i.vertex(a,a,0,0,t)}for(let e=0;e<12;e++)for(let n=0;n<24;n++){let s=e*25+n,r=s+25;i.i.push(s,r,s+1,r,r+1,s+1)}return i.done()}function _d(i){let t=23.4*Math.sin((i*30.4-96)/365*It)*Math.PI/180,e=36.3*Math.PI/180,n=-28*Math.PI/180,s=Math.sin(e)*Math.sin(t)+Math.cos(e)*Math.cos(t)*Math.cos(n),r=-Math.cos(t)*Math.sin(n),a=Math.cos(e)*Math.sin(t)-Math.sin(e)*Math.cos(t)*Math.cos(n);return X(r,s,-a).normalize()}var wa={};al(wa,{airs:()=>c_,grow:()=>ba,months:()=>o_,stageAt:()=>Sa,stands:()=>h_});var Xc=()=>yn("leaf",256,256,()=>(i,t)=>{let e=Xc.g??(Xc.g=tn(32,5)),n=Math.abs(i-.5)*2,s=t-Math.pow(n,1.25)*.46+.06,r=(s*6.2%1+1)%1,a=Math.min(r,1-r)/6.2,o=At(.03,.006,n),c=At(.01,.002,a)*At(1.05,.5,n)*.75,l=(s*31%1+1)%1,h=At(.12,.02,Math.min(l,1-l))*.1,u=(e(i*31,t*31)-.5)*.09+(e(i*7,t*7)-.5)*.16,f=.05*Math.cos(r*It),p=.8+u-f*.8+h*.4+Math.max(o,c)*.17;return[p+Math.max(o,c)*.06,p+.01,p-.03]},!1),t_=()=>{let i=tn(32,9);return yn("bark",128,256,()=>(t,e)=>{let n=i(t*16,e*6)*.5+i(t*32,e*16)*.3+i(t*8,e*32)*.2,s=.55+n*.6-At(.62,.72,i(t*16+7,e*5))*.28;return[s,s*.97,s*.93]})};function vd(i,t){let e=new ge,n=new pt(1,1,1),s=X(0,1,0),r=i.length,a=[e.vertex(X(0,-t*.4,-.42),s,.5,.42,n)];i.forEach(([o,c])=>a.push(e.vertex(X(o,t*(o*o*2.2+Math.abs(c+.45)*.25),-c),X(-o*t*3,1,0).normalize(),.5+o*.94,c*.96+.02,n)));for(let o=0;o<r;o++)e.i.push(a[0],a[1+o],a[1+(o+1)%r]);return e.done()}var Bh=i=>Array.from({length:i},(t,e)=>{let n=e/i*It,s=Math.exp(-Math.pow(Math.min(n,It-n)/.36,2)),r=.52*(1-.44*s-.03*Math.cos(n*2)+.035*Math.exp(-Math.pow((n-Math.PI)/.3,2)));return[-Math.sin(n)*r,.49-Math.cos(n)*r]}),e_=()=>vd(Bh(14),.22);function n_(){let i=new ge,t=26,e=new pt(1,1,1),n=Bh(t),s=(o,c,l,h)=>.22*(o*o*2.2+Math.abs(c-.45)*.25)*h+.018*Math.sin(l*7)*h*h-.09*(1-h)*.6,r=[],a=i.vertex(X(0,-.055,-.42),X(0,1,0),.5,.42,e);for(let o of[.55,1])n.forEach(([c,l],h)=>{let u=c*o,f=Mt(.42,l,o);r.push(i.vertex(X(u,s(u,f,h/t*It,o),-f),X(-u*.66,1,(f-.45)*.2).normalize(),.5+u*.94,f*.96+.02,e))});for(let o=0;o<t;o++){let c=(o+1)%t;i.i.push(a,r[o],r[c],r[o],r[t+o],r[t+c],r[o],r[t+c],r[c])}return i.done()}var i_=()=>vd(Bh(8),.2);function Md(i,t){let e=new ge,n=[],s=new pt(1,1,1),r=new pt(.62,.6,.56);for(let l=0;l<=t;l++){let h=l/t*Math.PI,u=Math.sin(h)*.5,f=-.64+Math.cos(h)*.64;for(let p=0;p<=i;p++){let g=p/i*It,x=X(Math.cos(g)*Math.sin(h),Math.cos(h)*.8,Math.sin(g)*Math.sin(h)).normalize();n.push(e.vertex(X(Math.cos(g)*u,f,Math.sin(g)*u),x,p/i,l/t,l===t?r:s))}}for(let l=0;l<t;l++)for(let h=0;h<i;h++){let u=n[l*(i+1)+h],f=n[(l+1)*(i+1)+h];e.i.push(u,u+1,f,f,u+1,f+1)}let a=new pt(.55,.52,.36),o=X(0,1,0),c=e.p.length/3;return[[.035,-.02,0],[-.035,-.02,.03],[0,-.02,-.035],[0,1.25,0]].forEach(([l,h,u])=>e.vertex(X(l,h,u),o,0,0,a)),e.i.push(c,c+3,c+1,c+1,c+3,c+2,c+2,c+3,c),e.done()}function yd(i=!0){let t=new ge,e=new pt("#fffdf2"),n=new pt("#f0e6bd"),s=new pt("#e2b43a"),r=X(0,-1,0);for(let a=0;a<6;a++){let o=a/6*It,c=(h,u,f)=>X(Math.cos(o+u)*h,f,Math.sin(o+u)*h),l=t.p.length/3;[[.05,0,0,n],[.34,-.46,-.1,e],[.5,-.26,-.18,e],[.5,.26,-.18,e],[.34,.46,-.1,e]].forEach(([h,u,f,p])=>t.vertex(c(h,u,f),r,0,0,p)),t.i.push(l,l+1,l+2,l,l+2,l+3,l,l+3,l+4)}for(let a=0;i&&a<14;a++){let o=a*2.4,c=.09+.09*(a%3)/2,l=X(Math.cos(o)*c,-.16,Math.sin(o)*c),h=.022,u=t.p.length/3;[[h,0,0],[-h,0,h],[-h,0,-h],[0,-h*2,0]].forEach(([f,p,g])=>t.vertex(X(l.x+f,l.y+p,l.z+g),r,0,0,s)),t.i.push(u,u+1,u+3,u+1,u+2,u+3,u+2,u,u+3)}return t.done()}var We=1.82,va=[{leaf:0,grass:["#8f8a55","#b5a874",9,.1],soil:.12,floor:"#d6c8b2",dim:1},{leaf:34,size:.095,hue:["#97bd5c","#c0d888"],glow:1.15,grass:["#6b8f4a","#98b56c",24,.17],soil:.72,floor:"#cfcdb2",dim:.95},{leaf:86,size:.18,hue:["#5a8f43","#8fb863"],glow:1,grass:["#5c8a44","#88ac60",24,.2],soil:.8,floor:"#c9cbae",dim:.66,flower:9},{leaf:100,size:.2,hue:["#42743a","#6f9c50"],glow:.85,grass:["#517c3f","#7a9c57",22,.18],soil:.75,floor:"#c2c5a8",dim:.55,fruit:11,ripe:0},{leaf:62,size:.2,hue:["#8c9c58","#d6c076"],glow:1,grass:["#6b8238","#a09f56",16,.15],soil:.5,floor:"#d1c8ab",dim:.72,fruit:12,ripe:1}];function s_(i,t,e,n,s,r,a={}){let o=a.age==="old",c=a.age==="young",l=o?1.45:c?.5:1,h=Math.min(1,2200/Math.abs(Fn(t)));h<1&&(e={...e,leaf:e.leaf*h,size:e.size/Math.sqrt(h),fruit:e.fruit&&e.fruit*h,flower:e.flower&&e.flower*h,grass:e.grass&&e.grass.map((q,K)=>K===2?q*h:q)});let u=an(t),f=Ce(71+Math.round(u.L*10)),p=Math.max(1,Math.round(u.W/5)),g=u.W/p,x=Math.max(1,Math.round(u.L/6)),d=u.L/x,m=(q,K,et=0)=>{let[Q,gt]=u.at(q,K);return hn(t,Q,gt)&&(!et||On(t,Q,gt)>et)},_=(q,K)=>{let[et,Q]=u.at(q,K);return[et,-Q]},v=new pt(o?"#80776f":"#8f8276"),M=new pt(o?"#8d827a":"#a39587"),S=-u.a,b=[],y=new pt(e.ripe?"#8a7a52":"#8ea562"),w=(q,K)=>{let et=Ce(q),Q=new ge,gt=[],dt=d/2+.15,ut=et()*6;for(let xt=0;xt<=9;xt++)gt.push(X(.05*Math.sin(xt*.9+ut),-.05+xt*(We-.1)/9,.05*Math.cos(xt*.7+ut)));let ot=xt=>v.clone().lerp(M,xt);Q.tube(gt,xt=>l*(.085-.022*xt+.05*Math.exp(-xt*9)),ot(.05),K?9:6,2);let lt=[];for(let xt of[-1,1]){let Lt=[];for(let Rt=0;Rt<=8;Rt++){let wt=Rt/8;Lt.push(X(xt*dt*wt+gt[9].x*(1-wt),We-.13+.15*At(0,.25,wt)+.015*Math.sin(Rt*2.1+ut),gt[9].z*(1-wt)+.05*Math.sin(Rt*1.3+xt+ut)))}Q.tube(Lt,Rt=>l*(.052-.026*Rt),ot(.12),K?7:5,2);let Tt=K?9:7;for(let Rt=0;Rt<Tt;Rt++)for(let wt of[-1,1]){if(n.pruned&&(Rt*2+(wt>0))%5===4||c&&(Rt+(wt>0))%2)continue;let Gt=(Rt+.35+et()*.3)/Tt,Xt=Lt[Math.round(Gt*8)].clone(),W=(n.pruned?.84+et()*.14:.92+et()*.25)*g/2,ce=[],qt=K?7:4,Qt=et()*6,bt=(et()-.5)*(n.pruned?.25:.9);Xt.x=xt*dt*Gt;for(let ie=0;ie<=qt;ie++){let Ht=ie/qt;ce.push(X(Xt.x+bt*Ht*Ht+.025*Math.sin(ie*1.4+Qt),We+.02+.05*At(0,.3,Ht)-(n.pruned?0:.16*Ht*Ht*et())+.02*Math.sin(ie*2+Qt),Xt.z+wt*W*Ht))}if(Q.tube(ce,ie=>.0112-.006*ie,ie=>ot(.45+.55*ie),K?5:3,1),lt.push(ce),K&&e.leaf)for(let ie=1;ie<=qt;ie++)for(let Ht of[-1,1]){let $t=ce[ie],z=(e.size<.12?.3:.36)*(.6+et()*.6),C=Ht*(.1+et()*.16),st=(et()-.5)*.3;Q.tube([$t,X($t.x+C*.4,$t.y+z*.6,$t.z+st*.4),X($t.x+C,$t.y+z,$t.z+st)],[.006,.0045,.002],y,3,1)}if(K&&!e.leaf)for(let ie=1;ie<=qt*2;ie++){let Ht=ie/(qt*2),$t=ce[Math.floor(Ht*qt)].clone().lerp(ce[Math.min(qt,Math.floor(Ht*qt)+1)],Ht*qt%1);Q.tube([$t,X($t.x+(ie%2?.016:-.016),$t.y+.018,$t.z)],[.009,.003],M,4,1)}}if(!n.pruned&&!e.leaf&&(K||o))for(let Rt=0;Rt<(o?K?40:16:c?2:5);Rt++){let wt=Lt[Math.min(8,1+Rt%6+Math.floor(et()*2))].clone(),Gt=[wt.clone()],Xt=.5+et()*.6,W=(et()-.5)*.8,ce=(et()-.5)*.9;if(o){wt.z+=(et()-.5)*g*.8,Gt[0]=wt.clone();let qt=et()*It,Qt=.6+et()*1.3,bt=.06+et()*et()*.62,ie=et()*6,Ht=K?9:5;for(let $t=1;$t<=Ht;$t++){let z=$t/Ht;Gt.push(X(wt.x+Math.cos(qt+z*(ie-3)*.3)*Qt*z+.06*Math.sin(z*5+ie),wt.y+bt*Math.sin(z*2.7)+.035*Math.sin(z*7+ie),wt.z+Math.sin(qt+z*(ie-3)*.3)*Qt*z+.06*Math.cos(z*5+ie)))}}else for(let qt=1;qt<=4;qt++)Gt.push(X(wt.x+W*qt*qt/16,wt.y+Xt*qt/4,wt.z+ce*qt*qt/16));Q.tube(Gt,qt=>(o?.0125:.01)-(o?.008:.005)*qt,ot(.8),4,1)}}return Q.done()},R=[1,2,3].map(q=>[...r?[new ze(i,w(q*13,!0),s.bark,{to:9,shadow:!0})]:[],new ze(i,w(q*13,!1),s.bark,{from:r?9:0})]),E=[],A=new pt(1,1,1);for(let q=0;q<p;q++)for(let K=0;K<x;K++){let et=-u.L/2+(K+.5)*d,Q=-u.W/2+(q+.5)*g;if(!m(et,Q,.6))continue;let[gt,dt]=_(et,Q),ut=R[Math.floor(f()*3)],ot=Ne(gt,0,dt,0,-S+(f()<.5?Math.PI:0),0,1);E.push([gt,dt]),ut.forEach(lt=>lt.add(ot,A.clone().multiplyScalar(.86+f()*.22)))}b.push(...R.flat());let L=new ge,P=new pt(a.post||"#c3c9cb"),T=new pt(a.lean?"#8b9195":"#c3c9cb"),N=[],U=(q,K)=>N.push(q.x,q.y,q.z,K.x,K.y,K.z),F=(q,K,et)=>L.tube([X(q,-.1,K),X(q,We,K)],[et,et],P,6);for(let q=0;q<p;q++)for(let K=0;K<=x;K++){let et=-u.L/2+K*d,Q=-u.W/2+(q+.5)*g;if(m(et,Q,.5)){let[gt,dt]=_(et,Q);F(gt,dt,.021)}}t.forEach(([q,K],et)=>{let[Q,gt]=t[(et+1)%t.length],dt=Math.max(1,Math.round(Math.hypot(Q-q,gt-K)/3));if(L.tube([X(q,We,-K),X(Q,We,-gt)],[.024,.024],T,6),!a.lean){for(let xt=0;xt<dt;xt++)F(Mt(q,Q,xt/dt),-Mt(K,gt,xt/dt),.024);return}let ut=Math.hypot(Q-q,gt-K)||1,ot=Fn(t)>0?1:-1,lt=[(gt-K)/ut*ot,-(Q-q)/ut*ot];for(let xt=0;xt<dt;xt++){let Lt=Mt(q,Q,(xt+.5)/dt),Tt=Mt(K,gt,(xt+.5)/dt);L.tube([X(Lt-lt[0]*1,-.1,-(Tt-lt[1]*1)),X(Lt+lt[0]*.06,We+.06,-(Tt+lt[1]*.06))],[.036,.036],T,8),U(X(Lt,We,-Tt),X(Lt+lt[0]*.55,0,-(Tt+lt[1]*.55)))}});let B=(q,K,et,Q)=>{let gt=null;for(let dt=q;dt<=K+1e-6;dt+=et){let ut=dt<K&&Q(dt);ut&&gt===null&&(gt=dt),!ut&&gt!==null&&(B.out(gt,dt-et),gt=null)}gt!==null&&B.out(gt,K)},D=(q,K)=>{B.out=(et,Q)=>{for(let gt=et;gt<Q-.01;gt+=3){let dt=Math.min(Q,gt+3),[ut,ot]=K?_(gt,q):_(q,gt),[lt,xt]=K?_(dt,q):_(q,dt);U(X(ut,We+.015,ot),X(lt,We+.015,xt))}},K?B(-u.L/2,u.L/2,.5,et=>m(et,q)):B(-u.W/2,u.W/2,.5,et=>m(q,et))};for(let q=-u.W/2+.3;q<u.W/2;q+=.6)D(q,!0);for(let q=-u.L/2+d/2;q<u.L/2;q+=d/2)D(q,!1);let O=new de(L.done(),s.steel);O.castShadow=!0,i.add(O);let k=new $e;k.setAttribute("position",new Ge(new Float32Array(N),3)),i.add(new fi(k,s.wire)),a.net&&r_(i,t,a.net,s,f);let G=u.L*u.W,J=(q,K)=>{for(let et=0;et<q*G;et++){let Q=(f()-.5)*u.L,gt=(f()-.5)*u.W;m(Q,gt)&&K(..._(Q,gt),gt)}},V=new pt(1,1,1),H=We+.03,tt=r?5:0;if(e.leaf){let q=new ze(i,s.leafClose,s.leaf(e),{to:1.9}),K=new ze(i,s.leafNear,s.leaf(e),{from:1.9,to:tt,shadow:!0}),et=new ze(i,s.leafFar,s.leaf(e),{from:tt,to:r?14:0}),Q=new ze(i,s.leafFar,s.leaf(e),{from:r?14:0,shadow:!r}),gt=()=>n.sick&&f()<.3?mt("#a07a42","#cfae58",f()):mt(e.hue[0],e.hue[1],Math.pow(f(),1.3)).multiplyScalar(.88+f()*.24),dt=e.size<.12,ut=(lt,xt,Lt,Tt)=>Ne(lt,H+Tt,xt,(f()-.5)*(dt?1.6:1)+.12,f()*It,(f()-.5)*(dt?1.4:.9),Lt);r&&J(e.leaf,(lt,xt)=>{let Lt=ut(lt,xt,e.size*(.72+f()*.5),(dt?.02:.04)+Math.pow(f(),1.7)*(dt?.34:.42)),Tt=gt();K.add(Lt,Tt),q.add(Lt,Tt)});let ot=dt?1.7:2.1;r&&J(e.leaf/(ot*ot)*1.05,(lt,xt)=>et.add(ut(lt,xt,e.size*ot*(.8+f()*.4),.05+f()*.32),gt())),J(e.leaf/(ot*ot*3)*1.1,(lt,xt)=>Q.add(ut(lt,xt,e.size*ot*1.73*(.8+f()*.4),.05+f()*.32),gt())),t.forEach(([lt,xt],Lt)=>{let[Tt,Rt]=t[(Lt+1)%t.length],wt=Math.hypot(Tt-lt,Rt-xt);for(let Gt=0;Gt<wt*e.leaf*.16;Gt++){let Xt=f(),W=f()*.55,ce=Mt(lt,Tt,Xt)+(Rt-xt)/wt*W,qt=-(Mt(xt,Rt,Xt)-(Tt-lt)/wt*W),Qt=ut(ce,qt,e.size*(.8+f()*.5),.25-W*.9+f()*.2),bt=gt();(r?K:Q).add(Qt,bt),r&&(q.add(Qt,bt),et.add(Qt,bt),f()<.4&&Q.add(Qt,bt))}}),Q.back=!0,b.push(q,K,et,Q)}let it=(q,K)=>!r||r.every(et=>Math.hypot(et.x-q,et.z-K)>.75);if(e.fruit&&r){let q=new ze(i,s.fruitNear,s.fruit,{to:5.5,shadow:!0}),K=new ze(i,s.fruitFar,s.fruit,{from:5.5,to:15}),et=e.ripe?["#87714f","#a68d66"]:["#8a9458","#a59c6e"],Q=e.ripe?.058:.04,gt=n.reaped?.3:1;J(e.fruit/2.2*gt,(dt,ut)=>{if(!it(dt,ut))return;let ot=1+Math.floor(f()*3.4);for(let lt=0;lt<ot;lt++){let xt=Q*(.88+f()*.24),Lt=Ne(dt+(f()-.5)*.13,We-.02-f()*.13,ut+(f()-.5)*.13,(f()-.5)*.5,f()*It,(f()-.5)*.5,xt,xt*1.02),Tt=mt(...et,f());q.add(Lt,Tt),lt%2===0&&K.add(Lt,Tt)}}),b.push(q,K)}if(e.flower&&r){let q=new ze(i,s.flowerShape,s.flower,{to:6}),K=new ze(i,s.flowerFar,s.flower,{from:6,to:18});J(e.flower,(et,Q)=>{if(it(et,Q)){let gt=Ne(et,We-.03-f()*.11,Q,(f()-.5)*.8,f()*It,(f()-.5)*.8,.068+f()*.018);q.add(gt,V),f()<.5&&K.add(gt,V)}}),b.push(q,K)}if(r){let[q,K,et,Q]=e.grass,gt=new ze(i,s.tuft,s.grass,{to:7}),dt=new ze(i,s.tuft,s.grass,{from:7,to:18});if(J(et,(ut,ot)=>gt.add(Ne(ut,-.01,ot,0,f()*It,0,Q*(.7+f()*.7),Q*(.6+f()*.8)),mt(q,K,f()))),J(et/7,(ut,ot)=>dt.add(Ne(ut,-.01,ot,0,f()*It,0,Q*1.9*(.7+f()*.6),Q*(.7+f()*.6)),mt(q,K,f()))),b.push(gt,dt),n.weedy){let ut=!e.leaf||e.ripe,[ot,lt]=ut?["#8d9a56","#c4b27c"]:["#5f9440","#9cc263"],xt=ut?.62:.92,Lt=new ze(i,s.weed,s.grass,{to:8,shadow:!0}),Tt=new ze(i,s.weedFar,s.grass,{from:8,to:24}),Rt=tn(32,33),wt=(Gt,Xt)=>.55+.7*At(.3,.7,Rt(Gt*.35+40,Xt*.35+40));J(9,(Gt,Xt)=>{let W=wt(Gt,Xt);f()<W&&r.every(ce=>Math.hypot(ce.x-Gt,ce.z-Xt)>.55)&&Lt.add(Ne(Gt,-.02,Xt,0,f()*It,0,xt*(.55+f()*.35),xt*(.45+W*.45)*(.75+f()*.5)),mt(ot,lt,Math.pow(f(),1.2)))}),J(3,(Gt,Xt)=>{let W=wt(Gt,Xt);f()<W&&Tt.add(Ne(Gt,-.02,Xt,0,f()*It,0,xt*(.95+f()*.6),xt*(.45+W*.45)*(.75+f()*.5)),mt(ot,lt,Math.pow(f(),1.2)))}),b.push(Lt,Tt)}if(n.wet){let ut=new ge,ot=new pt(1,1,1);for(let xt=0;xt<G*.05;xt++){let Lt=(f()-.5)*u.L,Tt=(f()-.5)*u.W,Rt=.35+f()*f()*1.5;if(!m(Lt,Tt,Rt+.3))continue;let[wt,Gt]=_(Lt,Tt),Xt=18,W=ut.vertex(X(wt,.012,Gt),X(0,1,0),0,0,ot),ce=f()*9;for(let qt=0;qt<Xt;qt++){let Qt=qt/Xt*It,bt=Rt*(1+.22*Math.sin(Qt*2+ce)+.13*Math.sin(Qt*3+ce*2)+.07*Math.sin(Qt*7+ce));ut.vertex(X(wt+Math.cos(Qt)*bt*1.35,.012,Gt+Math.sin(Qt)*bt),X(0,1,0),0,0,ot)}for(let qt=0;qt<Xt;qt++)ut.i.push(W,W+1+(qt+1)%Xt,W+1+qt)}let lt=new de(ut.done(),s.water);lt.renderOrder=1,i.add(lt)}if(!e.leaf||e.ripe){let ut=new ze(i,s.leafFar,s.litter,{to:12});J(e.leaf?3:o?30:c?1.2:7,(ot,lt)=>ut.add(Ne(ot,.012+f()*.02,lt,(f()-.5)*.5,f()*It,(f()-.5)*.6,(o?.16:.1)+f()*.08),mt(...o?["#a8947f","#d6c4ad"]:["#94785a","#c2a883"],f()))),b.push(ut)}if(n.cuttings){let ut=new ge;for(let lt=0;lt<G*.55;lt++){let xt=(f()-.5)*u.L,Lt=(f()-.5)*u.W;if(!m(xt,Lt,.4))continue;let[Tt,Rt]=_(xt,Lt),wt=f()*It,Gt=.5+f()*1.1,Xt=[];for(let W=0;W<=4;W++){let ce=W/4-.5;Xt.push(X(Tt+Math.cos(wt)*Gt*ce+.05*Math.sin(W*2+lt),.03+.05*f(),Rt+Math.sin(wt)*Gt*ce+.05*Math.cos(W*2+lt)))}ut.tube(Xt,W=>.011-.005*W,v.clone().lerp(M,f()),4)}let ot=new de(ut.done(),s.bark);ot.castShadow=ot.receiveShadow=!0,i.add(ot)}e.ripe&&n.reaped&&a_(i,s,r,_,u,f)}return b.forEach(q=>q.ready()),{box:u,group:b,trunks:E,wide:g,long:d,rows:p}}function r_(i,t,{color:e="#2a66b0",rolled:n=[],down:s=[],full:r=[]},a,o){let c=new ge,l=new ge;if(t.forEach(([h,u],f)=>{let[p,g]=t[(f+1)%t.length],x=Math.hypot(p-h,g-u),d=Math.max(2,Math.round(x/.45)),m=(M,S,b=0)=>X(Mt(h,p,M)+(g-u)/x*b,S,-(Mt(u,g,M)-(p-h)/x*b)),_=o()*9,v=M=>.07*Math.abs(Math.sin(M*x/3*Math.PI))+.03*Math.sin(M*x*1.7+_);if(n.includes(f)){c.tube(Array.from({length:d+1},(M,S)=>m(S/d,We+.14-v(S/d)*1.4,.05*Math.sin(S*1.3+_))),M=>.09+.05*Math.abs(Math.sin(M*x*1.1+_))+.03*Math.sin(M*x*3.1),M=>mt(e,"#0f3566",.25+.35*Math.sin(M*x*2.3+_)),7);for(let M=0;M<d;M++)if(o()<.45){let S=M/d,b=(M+1)/d,y=.1+o()*.22;l.face([m(S,We+.1,.02),m(b,We+.1,.02),m(b,We-y*.6,.04),m(S,We-y,.04)],mt(e,"#7fb0e0",o()*.4))}}if(s.includes(f)&&c.tube(Array.from({length:d+1},(M,S)=>{let b=S/d;return m(b,We-.62+.13*Math.sin(b*x*.9+_)+.05*Math.sin(b*x*2.7),.05)}),M=>.022+.014*Math.sin(M*x*2.1+_),mt(e,"#143a66",.4),5),s.includes(f))for(let M=0;M<d;M++){let S=M/d,b=(M+1)/d,y=w=>We-.62+.13*Math.sin(w*x*.9+_)+.05*Math.sin(w*x*2.7);for(let[w,R]of[[0,.5],[.5,1]])l.face([m(S,Mt(We+.05-v(S),y(S),R),.04+.03*Math.sin(M)),m(b,Mt(We+.05-v(b),y(b),R),.04+.03*Math.sin(M+1)),m(b,Mt(We+.05-v(b),y(b),w),.03),m(S,Mt(We+.05-v(S),y(S),w),.03)],mt(e,"#6fa3d8",o()*.35))}if(r.includes(f)){for(let M=0;M<d;M++){let S=M/d,b=(M+1)/d,y=w=>.05+.05*Math.sin(w*x*1.3+_);for(let[w,R]of[[0,.34],[.34,.67],[.67,1]])l.face([m(S,Mt(We+.05-v(S),.12,R),y(S)*(1+R)),m(b,Mt(We+.05-v(b),.12,R),y(b)*(1+R)),m(b,Mt(We+.05-v(b),.12,w),y(b)*(1+w)),m(S,Mt(We+.05-v(S),.12,w),y(S)*(1+w))],mt(e,"#6fa3d8",o()*.35))}c.tube(Array.from({length:d+1},(M,S)=>m(S/d,.11,.12)),()=>.02,mt(e,"#143a66",.4),4)}}),c.i.length){let h=new de(c.done(),a.plain);h.castShadow=!0,i.add(h)}if(l.i.length){let h=new de(l.done(),new Te({vertexColors:!0,side:we,transparent:!0,opacity:.5,depthWrite:!1}));h.renderOrder=3,i.add(h)}}function a_(i,t,e,n,s,r){let a=new ge,o=new pt("#e0ac1f"),c=new ze(i,t.fruitNear,t.fruit,{}),l=e.reduce((u,f)=>Math.hypot(f.x,f.z)<Math.hypot(u.x,u.z)?f:u);for(let[u,f,p]of[[1.5,-1.4,.2],[2.15,-1.1,-.15],[1.75,-2,1.3]]){let g=X(l.x+u,0,l.z+f),x=.26,d=.18,m=.3,_=(M,S,b)=>X(g.x+M*Math.cos(p)+b*Math.sin(p),S,g.z-M*Math.sin(p)+b*Math.cos(p)),v=(M,S,b,y,w,R)=>{let E=(A,L,P)=>_(A,L,P);a.face([E(M,b,R),E(S,b,R),E(S,y,R),E(M,y,R)],o),a.face([E(S,b,w),E(M,b,w),E(M,y,w),E(S,y,w)],o),a.face([E(S,b,R),E(S,b,w),E(S,y,w),E(S,y,R)],o),a.face([E(M,b,w),E(M,b,R),E(M,y,R),E(M,y,w)],o),a.face([E(M,y,R),E(S,y,R),E(S,y,w),E(M,y,w)],o)};v(-x,x,.02,.04,-d,d);for(let M=0;M<4;M++){let S=.04+M*m/4+.01,b=S+m/4-.02;v(-x,x,S,b,-d,-d+.015),v(-x,x,S,b,d-.015,d),v(-x,-x+.015,S,b,-d,d),v(x-.015,x,S,b,-d,d)}for(let M of[-x,x-.02])for(let S of[-d,d-.02])v(M,M+.02,.02,m+.05,S,S+.02);for(let M=0;M<70;M++){let S=_((r()-.5)*x*1.75,.2+r()*.12,(r()-.5)*d*1.7);c.add(Ne(S.x,S.y+.05,S.z,r()*3,r()*It,r()*3,.056),mt("#87714f","#a68d66",r()))}}let h=new de(a.done(),t.plain);h.castShadow=h.receiveShadow=!0,i.add(h),c.ready()}var o_=[1,4,5,8,11],c_=[0,1,2,3,4],Sa=i=>i===4?1:i===5?2:i>5&&i<10?3:i===10||i===11?4:0,l_=i=>{if(i.leafNear)return;let t=t_(),e=Xc(),n=new Map;Object.assign(i,{bark:$n(new Te({map:t,vertexColors:!0})),leaf:s=>(n.has(s.glow)||n.set(s.glow,$n(new Te({map:e,vertexColors:!0,side:we}),{glow:s.glow,warm:[1.35,1.4,.75]})),n.get(s.glow)),leafClose:n_(),leafNear:e_(),leafFar:i_(),fruitNear:Md(8,5),fruitFar:Md(4,2),flowerShape:yd(),flowerFar:yd(!1),fruit:$n(new Te({vertexColors:!0}),{glow:.35}),flower:$n(new Te({vertexColors:!0,side:we}),{glow:.8}),litter:new Te({vertexColors:!0,side:we,map:e})})};function ba(i,t,{stage:e,state:n,kit:s,focus:r,own:a}){l_(s);let o=a?.age&&(!va[e].leaf||va[e].ripe)?{...va[e],...a.age==="old"?{floor:"#e0b893",soil:0}:{soil:.35}}:va[e],c=n.dry?{...o,floor:"#"+mt(o.floor,"#efe2c8",.75).getHexString(),soil:o.soil*.5,grass:[...o.grass.slice(0,2).map(h=>"#"+mt(h,"#c9b67c",.6).getHexString()),o.grass[2]*.6,o.grass[3]*.8]}:n.wet?{...o,floor:"#"+mt(o.floor,"#5a4a3a",.45).getHexString()}:o,l=r?gn(t,0,s.soil(c.soil,c.floor),.5):gn(t,-.01,s.soil(c.soil,c.floor),.32);return o!==va[e]&&a.age==="old"&&l.material.color.set(n.wet?"#6a6260":"#918883"),i.add(l),s_(i,t,c,n,s,r,a)}function h_(i,t){let e=an(i),n=Math.max(1,Math.round(e.W/5)),s=e.W/n,r=Math.max(1,Math.round(e.L/3)),a=[-e.L/2-2.6,...Array.from({length:r},(l,h)=>-e.L/2+(h+.5)*e.L/r),e.L/2+2.6],o=[-e.W/2-2.6,...n>1?Array.from({length:n-1},(l,h)=>-e.W/2+(h+1)*s):[s*.32],e.W/2+2.6],c=a.map(l=>o.map((h,u)=>{let[f,p]=e.at(l,h),g=e.at(l,h+(u&&u<o.length-1?.55:0));return t(f,p)?null:{x:g[0],z:-g[1],y:0,within:hn(i,f,p)}}));return c.forEach((l,h)=>l.forEach((u,f)=>{u&&(u.links=[[1,0],[-1,0],[0,1],[0,-1]].map(([p,g])=>c[h+p]?.[f+g]).filter(Boolean))})),{box:e,grid:c,pitch:l=>l?.12:.04}}var Yc={};al(Yc,{airs:()=>d_,grow:()=>Ca,land:()=>m_,months:()=>f_,stands:()=>__});var bs=new pt(1,1,1),si=(i,[t,e],n=1)=>mt(t,e,Math.pow(i(),n));function ri(i,t,e,n,s,r,a,o,c,l,h){let u=Math.cos(t),f=Math.sin(t),p=X(u*.45,1,f*.45).normalize(),g=i.p.length/3;for(let x=0;x<h;x++){let d=x/h,m=n*Math.pow(d,1.7),_=e*(d-o*d*d*d),v=s*(1-d*d*.75),M=c.clone().lerp(l,At(0,.75,d));i.vertex(X(r+u*m-f*v,_,a+f*m+u*v),p,0,0,M),i.vertex(X(r+u*m+f*v,_,a+f*m-u*v),p,0,0,M)}i.vertex(X(r+u*n,e*(1-o),a+f*n),p,0,0,l);for(let x=0;x<h-1;x++){let d=g+x*2;i.i.push(d,d+1,d+2,d+2,d+1,d+3)}i.i.push(g+h*2-2,g+h*2-1,g+h*2)}function or(i,t){let e=Ce(i),n=new ge,s=X(0,1,0);for(let r=0;r<(t?7:12);r++){let a=e()*It,o=.05+e()*.12,c=t?.007:.0028,l=(e()-.5)*.55,h=(e()-.5)*.55,u=.006+e()*.02,f=Math.cos(a),p=Math.sin(a),g=n.p.length/3,x=mt("#cdb67e","#efe0b0",e());for(let[d,m]of[[-1,-1],[-1,1],[1,-1],[1,1]])n.vertex(X(l+f*o*d-p*c*m,u+d*e()*.008,h+p*o*d+f*c*m),s,0,0,x);n.i.push(g,g+1,g+2,g+2,g+1,g+3)}return n.done()}function kh(i){let t=Ce(i),e=new ge,n=7,s=.55+t()*.35,r=X((t()-.5)*.5,s,(t()-.5)*.5),a=[],o=[],c=t()*It;for(let h=0;h<n;h++){let u=c+(h+t()*.7)/n*It,f=.7+t()*.6;a.push(X(Math.cos(u)*f*.7,s*(.45+t()*.5),Math.sin(u)*f*.7)),o.push(X(Math.cos(u)*f*1.05,-.08,Math.sin(u)*f*1.05))}let l=(h,u,f,p)=>{let g=u.clone().sub(h).cross(f.clone().sub(h)).normalize();g.dot(h.clone().add(u).add(f))<0&&g.negate();let x=new pt(1,1,1).multiplyScalar((.86+t()*.2)*p),d=e.p.length/3;for(let m of[h,u,f])e.vertex(m,g,m.x*.13+i*.1,(m.z+m.y)*.13,m===o[o.indexOf(m)]?x.clone().multiplyScalar(.62):x);e.i.push(d,d+1,d+2)};for(let h=0;h<n;h++){let u=(h+1)%n;l(r,a[u],a[h],1),l(a[h],a[u],o[h],.88),l(o[h],a[u],o[u],.88)}return e.done()}var he=(i,t,e)=>{let n=Math.imul(i+4096,73856093)^Math.imul(t+4096,19349663)^Math.imul(e+1,83492791);return n=Math.imul(n^n>>>15,739982445),n=Math.imul(n^n>>>12,695872825),((n^n>>>15)>>>0)/4294967296},zh=new WeakMap;function u_(i,t){if(!zh.has(i)){let e=Math.ceil(t.L/2),n=Math.ceil(t.W/2),s=new Uint8Array(e*n);for(let r=0;r<e;r++)for(let a=0;a<n;a++){let[o,c]=t.at(-t.L/2+r*2+1,-t.W/2+a*2+1);s[r*n+a]=On(i,o,c)<2.1?2:hn(i,o,c)?1:0}zh.set(i,{m:n,kind:s,n:e})}return zh.get(i)}var ji=class{constructor(t,e,n,{dp:s,dq:r,rows:a=[0],band:o={p0:-n.L/2,p1:n.L/2,q0:-n.W/2,q1:n.W/2},margin:c=.5,jitter:l=.1,wide:h=l*r,seed:u=1,put:f=()=>{},y:p=0,cast:g=!1,soft:x=0,tiers:d}){let m=a.length;Object.assign(this,{box:n,dp:s,dq:r,rows:a,band:o,jitter:l,wide:h,seed:u,put:f,y:p,cast:g,soft:x,tiers:d,n:Math.ceil((o.p1-o.p0)/s-1e-6),m:Math.ceil((o.q1-o.q0)/r-1e-6)*m}),this.on=new Uint8Array(this.n*this.m);let _=0,v=u_(e,n);for(let M=0;M<this.n;M++)for(let S=0;S<this.m;S++){let[b,y]=this.cell(M,S);if(b>o.p1||y>o.q1)continue;let w=v.kind[Math.min(v.n-1,Math.max(0,Math.floor((b+n.L/2)/2)))*v.m+Math.min(v.m-1,Math.max(0,Math.floor((y+n.W/2)/2)))],R=w===1;if(w===2){let[E,A]=n.at(b,y);R=hn(e,E,A)&&On(e,E,A)>c}R&&(this.on[M*this.m+S]=1,_++)}for(let M of d){let S=Math.max(1,Math.ceil(Math.min(_,(M.to===1/0||g&&M===d.at(-1)?_:Math.PI*M.to*M.to/(s*r/m))*2.1)/M.shapes.length*1.25)+16);M.meshes=M.shapes.map(b=>{let y=new ds(b,M.material,S);return y.setColorAt(0,bs),y.frustumCulled=!1,y.count=0,y.visible=!1,y.receiveShadow=!M.plain,y.castShadow=g,t.add(y),y}),M.room=S}this.reach=Math.max(...d.map(M=>M.to))*(1+x/2)}cell(t,e){let n=this.rows.length;return[this.band.p0+(t+.5)*this.dp,this.band.q0+(Math.floor(e/n)+.5)*this.dq+this.rows[e%n]]}ready(){return this.cast&&this.fill(null),this}fill(t){if(!t&&!this.cast)return;let{box:e,band:n,dp:s,dq:r,rows:a,n:o,m:c,on:l,seed:h,reach:u,wide:f}=this,p=a.length,g={s:1,t:1,x:0,z:0,c:bs},x=this.tiers.map(M=>M.meshes.map(()=>0)),d=e.a,m=this.tiers.length-1,_=t?t.map(M=>[M.x,-M.z,...e.to(M.x,-M.z)]):[[0,0,0,0]],v=!t||u===1/0;_.forEach(([,,M,S],b)=>{let y=(R,E,A)=>Math.max(0,Math.floor((R-u-E)/A)),w=(R,E,A,L)=>Math.min(L-1,Math.ceil((R+u-E)/A));for(let R=v?0:y(M,n.p0,s),E=v?o-1:w(M,n.p0,s,o);R<=E;R++)for(let A=v?0:y(S,n.q0,r)*p,L=v?c-1:(w(S,n.q0,r,c/p)+1)*p-1;A<=L;A++){if(!l[R*c+A])continue;let P=n.p0+(R+.5+(he(R,A,h)-.5)*this.jitter)*s,T=n.q0+(Math.floor(A/p)+.5)*r+a[A%p]+(he(R,A,h+1)-.5)*f,N=m;if(t){let tt=1/0,it=0;if(_.forEach(([,,q,K],et)=>{let Q=Math.hypot(P-q,T-K);Q<tt-1e-9&&(tt=Q,it=et)}),it!==b||(this.soft&&(tt*=1+(he(R,A,h+6)-.5)*this.soft),N=this.tiers.findIndex(q=>tt>=q.from&&tt<q.to),N<0))continue}g.s=g.t=1,g.c=bs;let[U,F]=e.at(P,T);if(this.put(R,A,g,U,F)===!1)continue;let B=this.tiers[N],D=Math.floor(he(R,A,h+2)*B.meshes.length),O=x[N][D];if(O>=B.room)continue;let k=B.aim?d+B.aim(R,A):B.square?d+(he(R,A,h+3)<.5?Math.PI:0):he(R,A,h+3)*It,G=Math.cos(k)*g.s,J=Math.sin(k)*g.s,V=B.meshes[D];V.instanceMatrix.array.set([G,0,-J,0,0,g.t,0,0,J,0,G,0,U,typeof this.y=="function"?this.y(P,T):this.y,-F,1],O*16);let H=V.instanceColor.array;H[O*3]=g.c.r,H[O*3+1]=g.c.g,H[O*3+2]=g.c.b,x[N][D]++}}),this.tiers.forEach((M,S)=>M.meshes.forEach((b,y)=>{b.count=x[S][y],b.visible=b.count>0;for(let[w,R]of[[b.instanceMatrix,16],[b.instanceColor,3]])w.clearUpdateRanges(),w.addUpdateRange(0,b.count*R),w.needsUpdate=!0}))}};function cr(i,t){let e=Fn(i)>0?1:-1,n=i.length,s=r=>{let[a,o]=i[r],[c,l]=i[(r+1)%n],h=Math.hypot(c-a,l-o)||1;return[-(l-o)/h*e,(c-a)/h*e]};return i.map(([r,a],o)=>{let c=s((o+n-1)%n),l=s(o),h=Math.max(.35,1+c[0]*l[0]+c[1]*l[1]);return[r+(c[0]+l[0])*t/h,a+(c[1]+l[1])*t/h]})}var Ea=(i,{dir:t,air:e},n,s)=>new Vn({uniforms:{top:{value:new pt(e.top)},low:{value:new pt(e.low)},sun:{value:t},warm:{value:new pt(e.sun)},trees:{value:new pt(e.trees)},bed:{value:new pt(n)},shade:{value:s}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 w;uniform vec3 trees,bed;uniform float shade;
    ${Fh}
    void main(){
      vec3 e=w-cameraPosition;float d=length(e);e/=d;
      float a=.030/(1.+d*.10);vec3 m=normalize(vec3((n(w.xz*3.1)-.5)*a+(n(w.xz*9.)-.5)*a*.5,1.,(n(w.xz*3.1+7.)-.5)*a+(n(w.xz*9.+5.)-.5)*a*.5));
      vec3 v=reflect(e,m);v.y=abs(v.y);
      float band=.012+.020*n(vec2(atan(v.z,v.x)*14.,2.))+.008*n(vec2(atan(v.z,v.x)*60.,5.));
      vec3 far=mix(trees*.8,heaven(v),smoothstep(band-.003,band+.003,v.y));
      vec3 mud=bed*(.30+.16*n(w.xz*1.3)+.10*n(w.xz*11.));
      float f=.035+.965*pow(1.-max(dot(-e,m),0.),4.2);
      vec3 c=mix(mud,far,f)*shade;
      c=mix(c,low,1.-exp(-d*d*.0052*.0052));
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),Ta=(i,t,e)=>{let n=new ms(new Yi(i.map(([r,a])=>new Kt(r,a))));n.rotateX(-Math.PI/2);let s=new de(n,e);return s.position.y=t,s},Sd=()=>yn("crack",512,512,()=>{let i=Ce(23),t=7,e=Array.from({length:t*t},(s,r)=>[(r%t+.15+i()*.7)/t,(Math.floor(r/t)+.15+i()*.7)/t,.9+i()*.14]),n=tn(64,4);return(s,r)=>{let a=s+(n(s*16,r*16)-.5)*.022,o=r+(n(s*16+9,r*16)-.5)*.022,c=Math.floor(a*t),l=Math.floor(o*t),h=9,u=9,f=1;for(let g=-1;g<=1;g++)for(let x=-1;x<=1;x++){let d=e[(l+x+t)%t*t+(c+g+t)%t],m=d[0]+Math.floor((c+g)/t)-a,_=d[1]+Math.floor((l+x)/t)-o,v=Math.sqrt(m*m+_*_);v<h?(u=h,h=v,f=d[2]):v<u&&(u=v)}let p=f*(.93+(n(s*64,r*64)-.5)*.16+(n(s*16+3,r*16)-.5)*.14)*Mt(.56,1,At(.001,.011,u-h+(n(s*32,r*32)-.5)*.006));return[p,p*.985,p*.95]}});function qc(i,t,{edge:e=0,low:n=0,lanes:s=null,across:r=!0,every:a=9}={}){let o=an(i),c=Math.max(1,Math.round(o.W/a)),l=Math.max(1,Math.round(o.L/6)),h=i.length,u=(S,b,y)=>({x:S,z:-b,y:y?n:e,within:y,links:[],off:t(S,b)}),f=(S,b)=>{S&&b&&S!==b&&!S.off&&!b.off&&!S.links.includes(b)&&(S.links.push(b),b.links.push(S))},p=Array.from({length:c},(S,b)=>-o.W/2+(b+.5)*o.W/c),g=s?.length?[...new Set(p.map(S=>s.reduce((b,y)=>Math.abs(y-S)<Math.abs(b-S)?y:b)))]:p,x=Array.from({length:l},(S,b)=>g.map(y=>{let[w,R]=o.at(-o.L/2+(b+.5)*o.L/l,y);return hn(i,w,R)&&On(i,w,R)>1.6?u(w,R,!0):null})),d=i.map(([S,b])=>[[0,u(S,b,!1)]]),m=(S,b,y)=>{let w=null;if(i.forEach(([T,N],U)=>{let[F,B]=i[(U+1)%h],D=F-T,O=B-N,k=b*O-y*D;if(Math.abs(k)<1e-6)return;let G=T-S.x,J=N+S.z,V=(G*O-J*D)/k,H=(G*y-J*b)/k;V>0&&V<12&&H>=0&&H<=1&&(!w||V<w.t)&&(w={t:V,k:H,i:U,l:Math.hypot(D,O)})}),!w)return null;let{k:R,i:E,l:A}=w,L=(1-R)*A<1.5?d[(E+1)%h][0]:d[E].find(([T])=>Math.abs(T-R)*A<1.5);if(L)return L[1];let P=u(Mt(i[E][0],i[(E+1)%h][0],R),Mt(i[E][1],i[(E+1)%h][1],R),!1);return d[E].push([R,P]),P};x.forEach((S,b)=>S.forEach((y,w)=>{if(y)for(let[R,E]of r?[[1,0],[-1,0],[0,1],[0,-1]]:[[1,0],[-1,0]])f(y,x[b+R]?.[w+E]||m(y,o.u[0]*R+o.v[0]*E,o.u[1]*R+o.v[1]*E))}));let _=d.flatMap((S,b)=>{let[y,w]=i[b],[R,E]=i[(b+1)%h],A=Math.hypot(R-y,E-w);return S.sort((L,P)=>L[0]-P[0]),S.flatMap(([L,P],T)=>{let N=S[T+1]?.[0]??1,U=Math.ceil((N-L)*A/7);return[P,...Array.from({length:Math.max(0,U-1)},(F,B)=>{let D=Mt(L,N,(B+1)/U);return u(Mt(y,R,D),Mt(w,E,D),!1)})]})});_.forEach((S,b)=>f(S,_[(b+1)%_.length]));let v=[..._,...x.flat()].filter(S=>S&&!S.off&&S.links.length);return{box:o,spots:v,start:S=>{let b=v.filter(E=>!E.within&&E.links.some(A=>A.within)),y=(b.length?b:v).map(E=>[E,E.x*S[0]-E.z*S[1],Math.abs(-E.x*S[1]-E.z*S[0])]),w=Math.min(...y.map(E=>E[1]));return{spot:y.filter(E=>E[1]<w+o.L*.12).sort((E,A)=>E[2]-A[2])[0][0],yaw:Math.atan2(-S[0],S[1])+.1}},pitch:()=>-.1}}function lr(i,{map:t,color:e,litter:n,lift:s=0,seed:r=0,size:a=1}){let o=new pt,c=u=>(f,p,g)=>{if(he(f,p,4)<.25)return!1;g.s=u*a*(.5+he(f,p,5)*.9),g.t=g.s*(.6+he(f,p,6)*.4);let x=.94+he(f,p,7)*.26;o.set(e).multiplyScalar(x),g.c=o},l=[1,2,3,4].map(u=>kh(u*7)),h=new Te({map:t,vertexColors:!0,side:we});i({dp:.11,dq:.11,jitter:1,seed:r+1,put:c(.05),y:s,tiers:[{shapes:l,material:h,from:0,to:6}]}),i({dp:.27,dq:.25,jitter:1,seed:r+31,put:c(.095),y:s,tiers:[{shapes:l,material:h,from:0,to:20}]}),i({dp:.62,dq:.55,jitter:1,seed:r+41,put:c(.13),y:s,tiers:[{shapes:l,material:h,from:20,to:55}]}),i({dp:.9,dq:.9,jitter:1,seed:r+51,put:(u,f)=>he(u,f,4)<.5&&void 0,y:s+.03,tiers:[{shapes:[or(3,!1)],material:n,from:0,to:9}]})}var f_=[5,6,8,9,10,11],d_=[2,3,3,4,4,0],p_=[{tall:.17,blades:9,leaf:["#6f9a4c","#a9c77a"],water:!0,bed:"#a08e74",bank:["#6f8f52","#9cb573",.13]},{tall:.54,blades:24,leaf:["#446f3a","#86a65c"],water:!0,bed:"#8c7d66",bank:["#5f8449","#8fab66",.2]},{tall:.95,blades:22,leaf:["#456d3c","#86a35e"],ear:["#93a566","#bfc68f",.3],water:!0,bed:"#847661",bank:["#5c7f48","#8ca664",.2]},{tall:.93,blades:20,leaf:["#71854a","#b3ad6b"],ear:["#b3a262","#d8c88e",.75],bed:"#a6967b",bank:["#688449","#98a566",.17]},{tall:.86,blades:18,leaf:["#9a8a54","#cdb87c"],ear:["#b8924e","#dfc48c",1.1],bed:"#ad9c80",bank:["#7e8a54","#aea872",.16]},{bed:"#d9cab0",bank:["#8f8a5c","#b9ab80",.1]}],m_=[["#b9aa8c",.5],["#a3b487",.9],["#9cad80",.9],["#b9b384",.7],["#c4b283",.5],["#d0c2a4",.3]],Aa=.3,Ra=.18,ws=.25;function Ad(i,t,e,n,s,r,a,o,c,l=0){let h=Math.cos(e),u=Math.sin(e),f=.17+t()*.04,p=.05+t()*.05,g=X(h*.3,1,u*.3).normalize(),x=d=>X(s+h*(p+f*(.25+.75*Math.min(1,a))*d),n+f*(.9*d*(1-Math.min(1,a)*.55)-a*.85*d*d),r+u*(p+f*(.25+.75*Math.min(1,a))*d));for(let d=0;d<c;d++){let m=(d+.4)/c,_=x(m),v=x(m+.06),M=v.clone().sub(_).normalize(),S=X(-u,0,h),b=l?1.9:1,y=(d%3-1)*(.0075-.0045*m)*b+(t()-.5)*.003,w=.0105*b,R=.004*b,E=si(t,o).multiplyScalar(.9+t()*.2),A=i.p.length/3;_.addScaledVector(S,y),_.y+=(d%2?.003:-.003)*b;let L=M.clone().addScaledVector(S,Math.sign(y)*.35).normalize(),P=S.clone().multiplyScalar(R);P.y+=(d%2?1:-1)*R*.7;for(let T of[_.clone().addScaledVector(L,-w*.7),_.clone().add(P),_.clone().addScaledVector(L,w),_.clone().sub(P)])i.vertex(T,g,0,0,E);i.i.push(A,A+1,A+2,A,A+2,A+3)}}function bd(i,t,e){let n=Ce(i),s=new ge,{tall:r,blades:a,leaf:o,ear:c}=t,l=new pt(o[0]).multiplyScalar(.42),h=r<.3,u=e?Math.round(a*(h?.6:.42)):a,f=e?1.75:1,p=h?.022:.045;for(let g=0;g<u;g++){let x=n()*It,d=r*(.68+n()*.36);ri(s,x,d,r*(h?.16+n()*.3:.14+n()*.34),(h?.0032:.0052)*f*(.8+n()*.4),Math.cos(x)*p*n(),Math.sin(x)*p*n(),h?.02:.06+n()*.22,l,si(n,o),e?2:h?3:4)}if(c)for(let g=0;g<(e?4:7);g++){let x=n()*It,d=r*(.84+n()*.12);e||ri(s,x,d,.05,.0022,0,0,0,l,si(n,o),2),Ad(s,n,x,d,Math.cos(x)*.02,Math.sin(x)*.02,c[2]*(.8+n()*.4),c,e?8:26,e)}return s.done()}function wd(i,t,e,n,s){let r=Ce(i),a=new ge,{tall:o,leaf:c,ear:l}=t,h=new pt(c[0]).multiplyScalar(.5),u=o<.3,f=(p,g,x,d,m,_,v,M)=>{let S=a.p.length/3,b=Math.cos(x),y=Math.sin(x),w=X(b*.3,1,y*.3).normalize();a.vertex(X(p-y*m,M?d:0,g+b*m),w,0,0,M?v:h),a.vertex(X(p+y*m,M?d:0,g-b*m),w,0,0,M?v:h),a.vertex(X(p+b*_,M?d-M:d,g+y*_),w,0,0,v),a.i.push(S,S+1,S+2)};for(let p=0;p<s;p++){let g=u?(Math.floor(r()*3)-1)*Ra+(r()-.5)*.05:(r()-.5)*e,x=u?(r()<.5?-.5:.5)*Aa+(r()-.5)*.05:(r()-.5)*n,d=r()*It;f(g,x,d,o*(.75+r()*.27),u?.01:.02,o*(.12+r()*.25),si(r,c)),l&&p%2&&f(g,x,d,o*(.9+r()*.1),.014,.13,si(r,l),.03+l[2]*.07)}return a.done()}function Ed(i,t,e){let n=Ce(i),s=new ge,r=new pt("#4d7030"),a=t?["#7f9c4a","#bccb7e"]:["#83ad4c","#c0da84"],o=["#59483a","#8f7458"];for(let c=0;c<(e?5:9);c++){let l=n()*It;ri(s,l,.55+n()*.38,.22+n()*.22,e?.02:.0115,Math.cos(l)*.02,Math.sin(l)*.02,.05+n()*.18,r,si(n,a),e?2:4)}if(t)for(let c=0;c<(e?4:7);c++){let l=n()*It,h=.8+n()*.16;ri(s,l,h,.08,e?.006:.003,0,0,0,r,si(n,a),2),Ad(s,n,l,h,Math.cos(l)*.02,Math.sin(l)*.02,.35+n()*.35,o,e?9:24,e)}return s.done()}function Td(i,t,e){let n=Ce(i),s=new ge,r=new pt("#8c7a58");for(let a=0;a<(e?7:17);a++){let o=n()*It,c=Math.sqrt(n())*.042;ri(s,o,.075+n()*.05,.012+n()*.02,(e?.008:.0034)*(.8+n()*.5),Math.cos(o)*c,Math.sin(o)*c,0,r,mt("#c9b27c","#e8d8a8",n()),e?1:2)}for(let a=0;a<(e?2:6);a++){let o=n()*It;ri(s,o,.1+n()*.1,.05+n()*.06,e?.006:.0036,0,0,.1,r,t?mt("#86a84a","#b0c464",n()):mt("#b39c66","#cdb984",n()),e?1:3)}return s.done()}function g_(i,t,e,n){let s=new ge,r=[[-.6,-.05],[-.27,ws],[.22,ws],[.46,-.02]].map(([c,l])=>cr(t,c).map(([h,u])=>X(h,l+n,-u))),a=Fn(t)>0;for(let c=0;c<3;c++)t.forEach((l,h)=>{let u=(h+1)%t.length,f=[r[c][h],r[c][u],r[c+1][u],r[c+1][h]],p=f[1].clone().sub(f[0]).cross(f[3].clone().sub(f[0])).normalize(),g=s.p.length/3;p.y<0&&p.negate(),f.forEach(x=>s.vertex(x,p,x.x*.45,x.z*.45+x.y*.45,bs)),a?s.i.push(g,g+1,g+2,g,g+2,g+3):s.i.push(g,g+2,g+1,g,g+3,g+2)});let o=new de(s.done(),e);o.castShadow=o.receiveShadow=!0,i.add(o)}function x_(i,t,e){let n=tn(64,12),s=t.ear?mt(t.leaf[1],t.ear[1],.45):mt(t.leaf[0],t.leaf[1],.7),r=yn("canopy",256,256,()=>(c,l)=>{let h=.74+n(c*64,l*64)*.3+n(c*32+5,l*32)*.14+(n(c*8,l*8)-.5)*.1;return[h,h,h*.96]}),a=$n(new Te({map:r,color:s}),{glow:.3}),o=a.onBeforeCompile;return a.onBeforeCompile=c=>{o(c),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`float away=length(vViewPosition);if(away<${e.toFixed(1)}+fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*9.)discard;
#include <map_fragment>`)},a.customProgramCacheKey=()=>"canopy"+e,a}function Ca(i,t,{stage:e,state:n={},month:s,kit:r,light:a,focus:o}){let c=p_[e],l=an(t),h=[],u=Ce(41+Math.round(l.L*10)),f=cr(t,.4),p=e===5,g=o?0:-.006,x=!n.dry&&(p?!!n.flooded:c.water&&!n.drained||!!n.wet),d=p&&n.tilled&&!x,m=n.dry||n.drained&&!p,_=tn(32,37),v="#"+(d?new pt("#b59c80"):n.dry?mt(c.bed,"#e6d9bf",.65):n.wet?mt(c.bed,"#6b5946",.5):m?mt(c.bed,"#c9b99c",.5):new pt(c.bed)).getHexString(),M=m&&!d?new Te({map:Sd(),color:v}):r.soil(0,v);if(i.add(gn(f,g,M,m?.55:d?.7:.4)),g_(i,t,r.soil(p||n.dry?.35:.8,p?"#c2b795":"#a9ad86"),g),x)i.add(Ta(f,.045+g,Ea(r,a,p?"#a58c6c":c.bed,p?1:[1,.62,.5][e]||1)));else if(n.wet){let U=Ea(r,a,"#7d6a52",1);for(let F=0;F<l.L*l.W*.05;F++){let B=(u()-.5)*l.L,D=(u()-.5)*l.W,O=.5+u()*u()*2.6,[k,G]=l.at(B,D),J=u()*9;!hn(t,k,G)||On(t,k,G)<O*1.3+.5||i.add(Ta(Array.from({length:26},(V,H)=>{let tt=H/26*It,it=O*(1+.22*Math.sin(tt*2+J)+.13*Math.sin(tt*3+J*2)+.07*Math.sin(tt*7+J)),[q,K]=[Math.cos(tt)*it*1.5,Math.sin(tt)*it*.8];return[k+l.u[0]*q+l.v[0]*K,G+l.u[1]*q+l.v[1]*K]}),.012+g+F*1e-5,U))}}let S=.62,b=U=>h.push(new ji(i,t,l,{margin:S,...U})),y=new pt,w=(U,F,B,D,O,k=0)=>{let G=.86+he(U,F,7)*.22+(_(D*.13+50,O*.13+50)-.5)*.16;y.setRGB(G*(1+k*.1),G,G*(1-k*.06)),B.c=y};if(p){if(!x)if(d)lr(b,{map:M.map,color:v,litter:r.grass,lift:g});else{let U=s===10||s===11;b({dp:Ra,dq:Aa,put:(B,D,O,k,G)=>{if(he(B,D,4)<.03)return!1;O.s=.9+he(B,D,5)*.25,O.t=.8+he(B,D,6)*.4,w(B,D,O,k,G)},y:g,tiers:[{shapes:[1,2,3,4].map(B=>Td(B*11,U,0)),material:r.grass,from:0,to:7},{shapes:[1,2,3].map(B=>Td(B*13,U,1)),material:r.grass,from:7,to:26}]}),b({dp:.5,dq:.5,jitter:1,seed:31,put:(B,D,O,k,G)=>{if(he(B,D,4)>(n.reaped||s===10||s===11?.92:.55))return!1;w(B,D,O,k,G),!n.reaped&&s!==10&&s!==11&&y.multiplyScalar(.84)},y:g,tiers:[{shapes:[1,2,3].map(B=>or(B*5,!1)),material:r.grass,from:0,to:9},{shapes:[1,2].map(B=>or(B*7,!0)),material:r.grass,from:9,to:32}]})}}else{let U=(G,J,V,H,tt)=>{n.sick&&he(G,J,9)<At(.42,.62,_(H*.3+20,tt*.3+20))?y.multiply(e>2?new pt(.78,.58,.48):new pt(1.4,.88,.58)):n.dry&&y.multiply(new pt(1.22,1.02,.72))},F=(G,J,V,H,tt)=>{V.s=.92+he(G,J,5)*.18,V.t=.88+he(G,J,6)*.2,w(G,J,V,H,tt,he(G,J,8)-.5),U(G,J,V,H,tt)},B=c.tall<.3,D=B?5:3.2,O=B?17:10,k=B?46:34;if(o!==void 0&&b({dp:Ra,dq:Aa,put:F,y:g,tiers:[{shapes:[1,2,3,4].map(G=>bd(G*17,c,0)),material:r.grass,from:.36,to:D},{shapes:[1,2,3].map(G=>bd(G*29,c,1)),material:r.grass,from:D,to:O}]}),b({dp:Ra*3,dq:Aa*2,jitter:B?.02:.4,seed:11,put:F,y:g,tiers:[{shapes:[1,2,3].map(G=>wd(G*31,c,Ra*3.4,Aa*2.3,B?18:15)),material:r.grass,from:O,to:k,square:B}]}),!B){b({dp:1.5,dq:1.2,jitter:.9,seed:21,put:F,y:g,tiers:[{shapes:[1,2,3].map(J=>wd(J*37,{...c,tall:c.tall*1.02},1.7,1.4,22)),material:r.grass,from:k,to:1/0}]});let G=gn(cr(t,.75),c.tall*(c.ear?.8:.72)+g,x_(r,c,k*.62),.35);G.receiveShadow=!1,i.add(G)}}if(n.weedy)if(p){let U=(F,B,D,O,k)=>{let G=At(.25,.65,_(O*.33+10,k*.33+10));if(he(F,B,4)>.35+G*.65)return!1;D.s=.16+he(F,B,5)*.12,D.t=(.1+G*.16)*(.7+he(F,B,6)*.6),y.copy(mt("#6f9440","#a8b868",he(F,B,7))),D.c=y};b({dp:.17,dq:.17,jitter:1,seed:61,put:U,y:g,tiers:[{shapes:[r.tuft],material:r.grass,from:0,to:8}]}),b({dp:.42,dq:.42,jitter:1,seed:71,put:(F,B,D,O,k)=>{if(U(F,B,D,O,k)===!1)return!1;D.s*=2.1},y:g,tiers:[{shapes:[r.tuft],material:r.grass,from:8,to:40}]})}else{let U=e>1,F=[.36,.86,1.34,1.3,1.22][e],B=(G,J)=>At(.32,.62,_(G*.28+10,J*.28+10)),D=(G,J,V,H,tt)=>{if(he(G,J,4)>.38+B(H,tt)*.55)return!1;V.s=F*(.85+he(G,J,5)*.3),V.t=F*(.86+he(G,J,6)*.26),w(G,J,V,H,tt)},O=[1,2,3].map(G=>Ed(G*19,U,0)),k=[1,2].map(G=>Ed(G*23,U,1));b({dp:e?.54:.44,dq:e?.5:.42,jitter:1,seed:61,put:D,y:g,tiers:[{shapes:O,material:r.grass,from:.8,to:7},{shapes:k,material:r.grass,from:7,to:20}]}),b({dp:1.05,dq:1.05,jitter:1,seed:65,put:D,y:g,tiers:[{shapes:k,material:r.grass,from:20,to:90}]}),e<2&&b({dp:.15,dq:.15,jitter:1,seed:81,put:(G,J,V,H,tt)=>{let it=B(H+30,tt);if(he(G,J,4)>.25+it*.7)return!1;V.s=.1+he(G,J,5)*.09,V.t=.1+he(G,J,6)*.1,y.copy(mt("#5f8a3c","#93b45a",he(G,J,7))),V.c=y},y:g+.02,tiers:[{shapes:[r.tuft],material:r.grass,from:0,to:7.5}]}),e<2&&b({dp:.4,dq:.4,jitter:1,seed:91,put:(G,J,V,H,tt)=>{let it=B(H+30,tt);if(he(G,J,4)>.25+it*.7)return!1;V.s=.34,V.t=.16,y.copy(mt("#5f8a3c","#93b45a",he(G,J,7))),V.c=y},y:g+.02,tiers:[{shapes:[r.tuft],material:r.grass,from:7.5,to:30}]})}let[R,E,A]=c.bank,L=new ze(i,r.tuft,r.grass,{to:8}),P=new ze(i,r.tuft,r.grass,{from:8,to:o?60:1/0}),T=n.weedy?2.1:1,N=(U,F)=>t.forEach(([B,D],O)=>{let[k,G]=t[(O+1)%t.length],J=Math.hypot(k-B,G-D),V=Fn(t)>0?1:-1;for(let H=0;H<J*U;H++){let tt=u(),it=(u()-.5)*1.02-.03,q=Mt(B,k,tt)-(G-D)/J*it*V,K=Mt(D,G,tt)+(k-B)/J*it*V,et=At(.28,.1,Math.abs(it)),Q=it<-.27?Mt(-.05,ws,(it+.6)/.33):it>.22?Mt(ws,-.02,(it-.22)/.24):ws;F(q,-K,ye(Q,-.05,ws)+g,et)}});if(o&&N(46,(U,F,B,D)=>{let O=A*(.6+u()*.8)*(1-D*.55);L.add(Ne(U,B-.012,F,0,u()*It,0,A*(.7+u()*.6),O*Mt(T,1,D)),mt(R,E,u()))}),N(o?11:5,(U,F,B,D)=>P.add(Ne(U,B-.012,F,0,u()*It,0,A*2*(.7+u()*.6),A*(.7+u()*.7)*(1-D*.5)*Mt(T,1,D)),mt(R,E,u()))),h.push(L,P),n.weedy&&o){let U=new ze(i,r.weed,r.grass,{to:9}),F=new ze(i,r.weedFar,r.grass,{from:9}),B=p?.4:.62;N(4,(D,O,k,G)=>{if(G>.3)return;let J=Ne(D,k-.02,O,0,u()*It,0,B*(.5+u()*.3),B*(.6+u()*.6)),V=p?mt("#8d9a56","#c4b27c",u()):mt("#5f9440","#a5c468",u());U.add(J,V),F.add(J,V)}),h.push(U,F)}return h.forEach(U=>U.ready()),{group:h}}var __=(i,t)=>qc(i,t,{edge:ws,low:-.03});var Pa=tn(32,91),Ts=Math.PI/180,M_=()=>yn("ribs",128,16,()=>i=>{let t=i*8%1,e=.8+.2*At(.08,.3,t)*At(1,.8,t);return[e,e,e]}),y_=()=>yn("slats",16,128,()=>(i,t)=>{let e=t*11%1,n=.72+.28*At(0,.25,e)-.1*At(.6,1,e);return[n,n,n]}),v_=()=>yn("tiles",128,128,()=>(i,t)=>{let e=t*12,n=e%1,s=(i*3+Math.floor(e)*.37%1)%1,r=.8+.16*Pa(i*24+Math.floor(e)*7,t*60)-.22*At(.8,1,n)-.1*At(.95,1,s);return[r,r,r]}),S_=()=>yn("kawara",128,128,()=>(i,t)=>{let e=i*4%1,n=t*4%1,s=Math.pow(Math.abs(Math.cos(e*Math.PI)),.8),r=.5+.42*s-.26*At(.8,1,n)+.1*At(.25,.05,n)+(Pa(i*8,t*8)-.5)*.12;return[r*.98,r,r*1.03]});function Pd(i){if(i.siding)return i;let t={vertexColors:!0,side:we};return Object.assign(i,{siding:new Te({...t,map:M_()}),slats:new Te({...t,map:y_()}),tiles:new Te({...t,map:v_()}),kawara:new Nn({...t,map:S_(),shininess:34,specular:"#59616b"}),tarp:$n(new Te(t),{glow:.28}),clear:new Te({...t,transparent:!0,opacity:.26,depthWrite:!1}),haze:new Te({...t,transparent:!0,opacity:.62,depthWrite:!1}),net:new Te({...t,transparent:!0,opacity:.62,depthWrite:!1}),mud:new Nn({color:"#665e57",specular:"#4c565c",shininess:60,transparent:!0,opacity:.82}),cable:new ni({color:"#3d454b"})})}var Jc=class{constructor(){this.of=new Map}get(t){let e=this.of.get(t);return e||this.of.set(t,e=new ge),e}put(t,e,n=0){for(let[s,r]of this.of){if(!r.i.length)continue;let a=new de(r.done(),e[s]),o=e[s].transparent;a.castShadow=!o||s==="haze",a.receiveShadow=!0,o&&(a.renderOrder=4+n),t.add(a)}}};function $c(i,t,e=!0){e||([i,t]=[t,i]);let n=Math.hypot(t[0]-i[0],t[1]-i[1])||1,s=[(t[0]-i[0])/n,(t[1]-i[1])/n];return Object.assign((r,a,o=0)=>X(i[0]+s[0]*r+s[1]*o,a,-(i[1]+s[1]*r-s[0]*o)),{l:n,to:(Math.atan2(s[1],-s[0])/Ts+360)%360})}var qe=(i,t,e,n,s,r,a,o,c=1)=>i.face([t(e,s,a),t(n,s,a),t(n,r,a),t(e,r,a)],o,c);function Ae(i,t,e,n,s,r,a,o,c){qe(i,t,e,n,s,r,o,c),i.face([t(e,s,a),t(e,s,o),t(e,r,o),t(e,r,a)],c),i.face([t(n,s,o),t(n,s,a),t(n,r,a),t(n,r,o)],c),i.face([t(e,r,o),t(n,r,o),t(n,r,a),t(e,r,a)],c),i.face([t(e,s,a),t(n,s,a),t(n,s,o),t(e,s,o)],c)}var hr=(i,t)=>Math.abs(((i-t)%360+540)%360-180);function b_(i,t,e){let{high:n=3.1,rise:s=2.4,over:r=.9,wall:a="#e8e4d8",base:o="#8d7550",box:c="#7b7f80",sash:l="#8a7350",roof:h="#7a828c",tile:u=!0,floors:f=1,wood:p=u,story:g=2.75,clad:x=!1}=e,d=Fn(t)>0,m=i.get("plain"),_=i.get("slats"),v=Z(a),M=Z("#40372f"),S=Z("#a5a198"),b=Z("#2f3539"),y=Z("#6a645b");t.forEach((A,L)=>{let P=$c(A,t[(L+1)%t.length],d),T=Math.max(1,Math.round(P.l/3.6)),N=P.l<1.4?[["w",1]]:Array.from({length:T},()=>p?[["b",1],["k",.9],["b",1]]:[["w",1],["k",1],["w",1]]).flat(),U=x?i.get("tiles"):m;for(let F=0;F<f;F++){let B=e.fronts?.find(q=>q.edge===L&&(q.floor===void 0||q.floor===F)),D=B?.parts?B.parts.split(" ").map(q=>[q[0],+q.slice(1)]):N,O=Z(B?.sash||l),k=Z(B?.base||o),G=D.some(q=>q[0]==="o"),J=P.l/D.reduce((q,K)=>q+K[1],0),V=F*g,H=F===f-1?n:V+g,tt=Math.min(V+2.62,H-.12),it=0;if(!F)if(!G)Ae(m,P,-.02,P.l+.02,0,B?.base?.12:.36,0,.05,S);else{let q=0;for(let[K,et]of D)K!=="o"&&K!=="d"&&Ae(m,P,q*J,(q+et)*J,0,.36,0,.05,S),q+=et}qe(U,P,0,P.l,tt,H,0,v),p&&Ae(m,P,0,P.l,tt-.05,tt+.07,0,.05,M),D.forEach(([q,K],et)=>{let Q=it+K*J,gt=Q-it,dt=V+.36;if(p&&(et||gt>.5)&&Ae(m,P,it-.06,it+.06,dt,H,0,.055,M),(q==="w"||q==="k"||q==="t")&&(qe(U,P,it,Q,dt,tt,0,v),p&&e.low&&q!=="t"&&qe(_,P,it,Q,dt,V+.95,.012,Z(o))),q==="b"&&qe(B?.base?m:i.get("siding"),P,it,Q,B?.base?V+.12:dt,tt,B?.base?.012:0,k),q==="b"&&B?.base)for(let ut=it+.45;ut<Q-.1;ut+=.45)qe(m,P,ut-.008,ut+.008,V+.12,tt,.016,mt(B.base,"#2b241d",.55));if(q==="o"&&(w_(i,P,it,Q,V,B,M),qe(m,P,it,Q,tt-.02,H,.03,M)),q==="t"&&Ae(_,P,it+.05,Q-.05,dt,V+2.26,0,.13,Z(c)),q==="s"||q==="k"){let ut=q==="s"?V+.42:V+1,ot=V+(q==="s"?2.12:2),lt=it+(q==="k"?gt*.12:.05),xt=Q-(q==="k"?gt*.12:.05),Lt=Math.max(2,Math.round((xt-lt)/.92));qe(m,P,lt,xt,ut,ot,.03,b);for(let Tt=0;Tt<Lt;Tt++){let Rt=lt+(xt-lt)*Tt/Lt,wt=(xt-lt)/Lt;q==="s"&&Tt%3!==1&&qe(m,P,Rt+.04,Rt+wt*(Tt%3?.62:.96),ut,ot,.035,y),Ae(m,P,Rt-.022,Rt+.022,ut,ot,.03,.075,O)}for(let Tt of q==="k"&&!p?[ut,ot]:[ut,Mt(ut,ot,.42),ot])Ae(m,P,lt-.05,xt+.05,Tt-(Tt===ut?.07:.02),Tt+.03,.03,.085,O);if(Ae(m,P,xt-.03,xt+.03,ut,ot,.03,.085,O),q==="s"){qe(m,P,lt,xt,ot+.08,tt-.07,.03,b);for(let Tt=0;Tt<=Lt;Tt+=2)Ae(m,P,lt+(xt-lt)*Math.min(Tt,Lt)/Lt-.03,lt+(xt-lt)*Math.min(Tt,Lt)/Lt+.03,ot,tt,.03,.07,O)}}if(q==="d"){qe(m,P,it,Q,V+.1,tt,.01,Z("#2e3134"));let ut=Z("#6b7074");for(let ot=it+.08;ot<Q-.05;ot+=.115)Ae(m,P,ot,ot+.035,V+.12,V+2.05,.01,.05,ut);for(let ot of[.12,1,2.05])Ae(m,P,it+.03,Q-.03,V+ot,V+ot+.07,.01,.06,ut);if(Ae(m,P,(it+Q)/2-.05,(it+Q)/2+.05,V+.12,V+2.1,.01,.065,ut),!G){let ot=Z(h);i.get(u?"kawara":"siding").face([P(it-.5,V+2.5,1.25),P(Q+.5,V+2.5,1.25),P(Q+.5,V+2.95,.02),P(it-.5,V+2.95,.02)],ot),Ae(m,P,it-.5,Q+.5,V+2.4,V+2.49,.02,1.25,M)}}it=Q})}});let w=i.get(u?"kawara":"siding"),R=Z(h),E=Z(u?"#5b626b":h).clone();for(let A of e.parts||[t]){let L=an(A),P=L.L/2+r,T=L.W/2+r,N=(O,k,G)=>{let[J,V]=L.at(O,k);return X(J,G,-V)},U=n-.1,F=[[-P,-T],[P,-T],[P,T],[-P,T]];if(e.flat){m.face(F.map(([O,k])=>N(O,k,n+.25)),R),F.forEach(([O,k],G)=>{let[J,V]=F[(G+1)%4];m.face([N(O,k,n-.1),N(J,V,n-.1),N(J,V,n+.25),N(O,k,n+.25)],v)});continue}let B=Math.max(.3,P-T),D=U+s;if(w.face([N(-P,-T,U),N(P,-T,U),N(B,0,D),N(-B,0,D)],R),w.face([N(P,T,U),N(-P,T,U),N(-B,0,D),N(B,0,D)],R),w.face([N(P,-T,U),N(P,T,U),N(B,0,D)],R),w.face([N(-P,T,U),N(-P,-T,U),N(-B,0,D)],R),m.face(F.map(([O,k])=>N(O,k,U-.1)),M),F.forEach(([O,k],G)=>{let[J,V]=F[(G+1)%4];m.face([N(O,k,U-.12),N(J,V,U-.12),N(J,V,U+.03),N(O,k,U+.03)],u?E:M)}),!!u){m.tube([N(-B-.15,0,D+.1),N(B+.15,0,D+.1)],[.17,.17],E,6);for(let O of[-1,1]){for(let J of[-1,1])m.tube([N(O*B,0,D+.05),N(O*P,J*T,U+.07)],[.12,.12],E,6);let[k,G]=L.at(O*(B+.2),0);m.tube([X(k,D-.05,-G),X(k,D+.4,-G)],[.17,.11],E,6)}}}}function w_(i,t,e,n,s,{deep:r=3.4,inside:a="#3b342d"},o){if(n-e>3)return E_(i,t,e,n,s,r,a,o);let c=i.get("plain"),l=s+2.6,h=Z(a),u=mt(a,"#2a241e",.45),f=mt(a,"#201b17",.62),p=.46;for(let[m,_]of[[e+.02,.02],[n-.02,-.02]]){c.face([t(m,s,0),t(m,s,-r*.45),t(m,l,-r*.45),t(m,l,0)],h),c.face([t(m,s,-r*.45),t(m,s,-r),t(m,l,-r),t(m,l,-r*.45)],u);for(let v=p;v<r;v+=p)c.face([t(m+_*.3,s,-v),t(m+_*.3,s,-v-.03),t(m+_*.3,l,-v-.03),t(m+_*.3,l,-v)],f)}qe(c,t,e,n,s,l,-r,u),c.face([t(e,l,0),t(n,l,0),t(n,l,-r),t(e,l,-r)],Z("#241e19")),c.face([t(e,s+.05,.35),t(n,s+.05,.35),t(n,s+.05,-r),t(e,s+.05,-r)],Z("#8b8172"));for(let m=.25;m<r;m+=.45)Ae(c,t,e,n,l-.1,l-.01,-m-.06,-m,o);let g=Math.min(1.9,(n-e)*.62),x=n-g-.05,d=Z("#8a6f45");qe(c,t,x,x+g,s+1.05,s+1.95,-r+.03,Z("#59605f"));for(let m of[x,x+g/2,x+g])Ae(c,t,m-.025,m+.025,s+1.02,s+1.98,-r+.03,-r+.07,d);for(let m of[1.02,1.95])Ae(c,t,x,x+g,s+m,s+m+.05,-r+.03,-r+.07,d);for(let m of[e,n])Ae(c,t,m-.06,m+.06,s,l+.1,-.02,.07,o);n-e<3&&c.tube([t(e-.13,s+.05,.12),t(e-.13,l-.25,.12),t(e-.2,l+.05,.3)],[.04,.04,.04],Z("#6f8a7d"),7)}function E_(i,t,e,n,s,r,a,o){let c=i.get("plain"),l=s+3.1,h=Z(a),u=Z("#4a392c"),f=mt(a,"#5d5246",.35),p=(g,x)=>{c.face([g(0,s),g(x,s),g(x,s+.45),g(0,s+.45)],f),c.face([g(0,s+.45),g(x,s+.45),g(x,l),g(0,l)],h);let d=Math.max(1,Math.round(x/1.85));for(let m=0;m<=d;m++){let _=ye(m/d*x,.07,x-.07);c.face([g(_-.07,s,.03),g(_+.07,s,.03),g(_+.07,l,.03),g(_-.07,l,.03)],u)}c.face([g(0,s+.42,.025),g(x,s+.42,.025),g(x,s+.53,.025),g(0,s+.53,.025)],u)};p((g,x,d=0)=>t(e+g,x,-r+d),n-e),p((g,x,d=0)=>t(e+.02+d,x,-g),r),p((g,x,d=0)=>t(n-.02-d,x,-g),r),c.face([t(e,l,0),t(n,l,0),t(n,l,-r),t(e,l,-r)],Z("#3d2e22")),c.face([t(e,s+.012,.1),t(n,s+.012,.1),t(n,s+.012,-r),t(e,s+.012,-r)],Z("#6a6157"));for(let g=.3;g<r;g+=.5)Ae(c,t,e,n,l-.12,l-.01,-g-.06,-g,u);for(let g=1;g<=3;g++){let x=Mt(e,n,g/4);c.face([t(x-.09,l-.36,0),t(x-.09,l-.36,-r),t(x-.09,l-.1,-r),t(x-.09,l-.1,0)],u),c.face([t(x+.09,l-.36,0),t(x+.09,l-.36,-r),t(x+.09,l-.1,-r),t(x+.09,l-.1,0)],u),c.face([t(x-.09,l-.36,0),t(x+.09,l-.36,0),t(x+.09,l-.36,-r),t(x-.09,l-.36,-r)],o)}for(let g of[e,n])Ae(c,t,g-.06,g+.06,s,l,-.02,.07,o)}function T_(i,t,e){let{high:n=2.8,rise:s=1.1,over:r=.4,wall:a="#b7aa92",roof:o="#878c8f",band:c=null,trim:l="#6e4a38",face:h=null,shutters:u=null,panel:f=.8,across:p=!1,monitor:g=null,holes:x=null}=e,d=i.get("plain"),m=i.get("siding"),_=an(t),v=(p?_.W:_.L)/2,M=(p?_.L:_.W)/2,S=Z(a),b=(H,tt)=>p?_.at(tt,-H):_.at(H,tt),y=(H,tt,it)=>{let[q,K]=b(H,tt);return X(q,it,-K)},w=[[-v,-M],[v,-M],[v,M],[-v,M]].map(([H,tt])=>b(H,tt)),R=w.map((H,tt)=>$c(H,w[(tt+1)%4],Fn(w)>0)),E=H=>[...R].sort((tt,it)=>hr(tt.to,H)-hr(it.to,H))[0],A=h===null?null:E(h),L=n-(c?n*.24:0),P=new Map(R.map(H=>[H,[]]));for(let H of x||[]){let tt=E(H.to),it=ye(H.at,.05,tt.l-.1),q=ye(it+H.wide,it+.05,tt.l-.05);P.get(tt).push({kind:"glass",...H,a:it,e:q,low:Math.min(H.low||0,n-.2),high:Math.min(H.high,R.indexOf(tt)%2===1&&H.kind==="glass"?n+s*.62:n)})}let T=(H,tt,it,q)=>{let K=0;for(let et of P.get(H).filter(Q=>Q.kind==="open"&&Q.high>tt&&Q.low<it).sort((Q,gt)=>Q.a-gt.a))et.a>K&&q(K,et.a,tt,it),et.low>tt&&q(et.a,et.e,tt,et.low),et.high<it&&q(et.a,et.e,et.high,it),K=Math.max(K,et.e);K<H.l&&q(K,H.l,tt,it)};if(R.forEach((H,tt)=>{let it=tt%2===1,q=H===A&&u,K=Z("#4a433c");if(T(H,.25,L,(et,Q,gt,dt)=>qe(m,H,et,Q,gt,dt,0,S)),T(H,0,.28,(et,Q)=>Ae(d,H,et,Q,0,e.base?.52:.28,0,.05,Z(e.base||"#aaa69c"))),c&&qe(m,H,0,H.l,L,n,.02,Z(c)),it&&m.face([H(0,n),H(H.l,n),H(H.l/2,n+s)],Z(c||a)),x?.some(et=>et.kind==="open")&&T(H,.02,n-.03,(et,Q,gt,dt)=>qe(d,H,et,Q,gt,dt,-.07,K)),q){let[et,Q,gt,dt]=u,ut=Q/gt,ot=Z("#c6c4bb"),lt=Z("#5e4a40");qe(m,H,et-.1,et+Q+.1,dt,n,.03,S);for(let xt=0;xt<gt;xt++)qe(i.get("slats"),H,et+xt*ut,et+(xt+1)*ut,.05,dt,.04,ot);for(let xt=0;xt<=gt;xt++)Ae(d,H,et+xt*ut-.06,et+xt*ut+.06,0,dt,.03,.13,lt);Ae(d,H,et-.1,et+Q+.1,dt-.06,dt+.1,.03,.15,lt),Ae(d,H,et-.3,et+Q+.3,-.03,.05,0,1.5,Z("#b8b1a2"))}for(let{kind:et,a:Q,e:gt,low:dt,high:ut}of P.get(H)){let ot=Z(et==="open"?"#6d6558":et==="door"?"#aeb0ab":"#8d8f8c");if(et==="glass"){qe(d,H,Q,gt,dt,ut,.03,Z("#5b6466"));for(let lt=1;lt<Math.round((gt-Q)/.9);lt++){let xt=Mt(Q,gt,lt/Math.round((gt-Q)/.9));Ae(d,H,xt-.025,xt+.025,dt,ut,.03,.07,ot)}}et==="door"&&(qe(d,H,Q,gt,dt,ut,.03,Z("#c4c2b8")),Ae(d,H,Q,gt,Mt(dt,ut,.5)-.03,Mt(dt,ut,.5)+.03,.03,.07,ot));for(let lt of[Q,gt])Ae(d,H,lt-.04,lt+.04,dt,ut,0,.08,ot);Ae(d,H,Q-.04,gt+.04,ut-.03,ut+.05,0,.08,ot)}if(!u&&!x&&H.l>2.5)for(let et=0;et<Math.floor(H.l/3.2);et++){let Q=(et+.5)*H.l/Math.floor(H.l/3.2),gt=!et&&tt%2===0,dt=gt?.1:1;qe(d,H,Q-f,Q+f,dt,2.05,.03,Z("#444c50"));for(let ut of[-f,0,f])Ae(d,H,Q+ut-.03,Q+ut+.03,dt,2.05,.03,.07,Z("#b9b8b0"));for(let ut of[dt,2.05])Ae(d,H,Q-f,Q+f,ut-.04,ut+.04,.03,.07,Z("#b9b8b0"))}if(!it){let et=Z(l);Ae(d,H,-r,H.l+r,n-.16,n-.03,r-.02,r+.12,et);for(let Q of[.06,H.l-.06])d.tube([H(Q,n-.1,r),H(Q,n-.35,.12),H(Q,.1,.12)],[.05,.05,.05],et,6)}}),x?.some(H=>H.kind==="open"))for(let[H,tt]of[[n-.04,"#3b342d"],[.03,"#6f665b"]])d.face([[-v,-M],[v,-M],[v,M],[-v,M]].map(([it,q])=>y(it*.99,q*.99,H)),Z(tt));let N=v+r,U=M+r,F=n+s*(1+r/M)-r*s/M,B=n-r*s/M,D=Z(o),O=Z(l);m.face([y(-N,-U,B),y(N,-U,B),y(N,0,F),y(-N,0,F)],D),m.face([y(N,U,B),y(-N,U,B),y(-N,0,F),y(N,0,F)],D);for(let H of[-1,1])for(let tt of[-1,1])d.face([y(H*N,tt*U,B-.1),y(H*N,0,F-.1),y(H*N,0,F+.02),y(H*N,tt*U,B+.02)],O);if(!g)return d.tube([y(-N,0,F+.02),y(N,0,F+.02)],[.12,.12],D,6);let k=Math.min(g[0],M*.8),G=g[1],J=H=>F-s*H/M,V=.35;for(let H of[-1,1]){m.face([y(-N,H*(k+V),J(k+V)+G),y(N,H*(k+V),J(k+V)+G),y(N,0,F+G),y(-N,0,F+G)],D),d.face([y(-v,H*k,J(k)),y(v,H*k,J(k)),y(v,H*k,J(k)+G),y(-v,H*k,J(k)+G)],Z("#5d574d"));for(let tt of[-1,1])m.face([y(tt*v,H*k,J(k)-.05),y(tt*v,0,F-.05),y(tt*v,0,F+G),y(tt*v,H*k,J(k)+G)],Z(c||a)),d.face([y(tt*N,H*(k+V),J(k+V)+G-.1),y(tt*N,0,F+G-.1),y(tt*N,0,F+G+.02),y(tt*N,H*(k+V),J(k+V)+G+.02)],O)}}function A_(i,t,{high:e=2.5,rise:n=1.4,over:s=.5,glaze:r="#4b2f28",face:a=90,wall:o="#d9d8d0",roof:c="#c9c6bd",trim:l="#5b4438"}){let h=an(t),u=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([L,P])=>h.at(L*h.L/2,P*h.W/2)),f=u.map((L,P)=>$c(L,u[(P+1)%4],Fn(u)>0)),p=[...f].sort((L,P)=>hr(L.to,a)-hr(P.to,a))[0],g=i.get("plain"),x=i.get("haze"),d=Z("#33241e"),m=f.indexOf(p),_=Ce(77),v=f[(m+1)%4].l,M=e+n,S=L=>M-n*ye(L/v,-.3,1.3),b=i.get("siding");f.forEach((L,P)=>{let T=(P-m+4)%4,N=V=>T===0?M:T===2?e:S(T===1?V*1:L.l-V),U=T===0?[L.l*.17,L.l-.95]:null,F=Math.max(2,Math.round(L.l/.62)),B=L.l/F,D=V=>((T===1||T===3)&&hr(L.to,a)>80,N(V));for(let V=0;V<F;V++)for(let H=0;H<Math.max(D(V*B),D((V+1)*B));H+=.72){let tt=V*B,it=tt+B,q=(tt+it)/2;if(U&&q>U[0]&&q<U[1]&&H<2||U&&q>U[1])continue;let K=et=>Math.min(H+.72,D(et));x.face([L(tt,Math.min(H,D(tt))),L(it,Math.min(H,D(it))),L(it,K(it)),L(tt,K(tt))],mt(r,"#77605c",_()*.5))}for(let V=0;V<=F;V++)Ae(g,L,V*B-.02,V*B+.02,0,D(ye(V*B,0,L.l)),-.04,0,d);for(let V=.72;V<e;V+=.72)(!U||V>2)&&Ae(g,L,0,L.l,V-.02,V+.02,-.04,0,d);if(Ae(g,L,0,L.l,0,.1,0,.05,Z("#a9a59a")),T===1||T===3){let V=T===1?L.l*.3:L.l*.42;qe(g,L,V,V+1.1,.95,2.05,.02,Z("#4d565b"));for(let H of[V,V+.55,V+1.1])Ae(g,L,H-.025,H+.025,.92,2.08,.02,.06,d)}if(!U)return;let[O,k]=U,G=(k-O)/4,J=Z("#3a2c26");qe(g,L,O,k,.1,2.04,-.03,Z("#262322"));for(let V=0;V<4;V++)qe(x,L,O+V*G,O+(V+1)*G,.98,1.98,0,Z("#5b5f5f")),qe(g,L,O+V*G,O+(V+1)*G,.12,.94,.005,mt("#77776f","#5c5c56",_())),Ae(g,L,O+V*G-.03,O+V*G+.03,.08,2.04,0,.05,J);Ae(g,L,k-.03,k+.03,.08,2.04,0,.05,J);for(let V of[.08,.93,2.02])Ae(g,L,O,k,V,V+.06,0,.05,J);qe(b,L,k+.05,L.l,.1,M-.05,.01,Z(o))});let y=L=>[Math.sin(p.to*Ts)*L,Math.cos(p.to*Ts)*L],w=(L,P,T)=>{let N=p(L,T),[U,F]=y(P);return X(N.x+U,N.y,N.z-F)},R=p.l,E=[[-.25,s],[R+.25,s],[R+.25,-v-.2],[-.25,-v-.2]],A=L=>S(-L);b.face(E.map(([L,P])=>w(L,P,A(P)+.12)),Z(c)),g.face(E.map(([L,P])=>w(L,P,A(P)+.02)),Z("#8d8a86")),E.forEach(([L,P],T)=>{let[N,U]=E[(T+1)%4];g.face([w(L,P,A(P)-.1),w(N,U,A(U)-.1),w(N,U,A(U)+.15),w(L,P,A(P)+.15)],Z(l))}),g.face([[.05,-.05],[R-.05,-.05],[R-.05,-v+.05],[.05,-v+.05]].map(([L,P])=>w(L,P,.04)),Z("#5a5048"));for(let[L,P,T,N,U]of[[R*.35,-v*.6,.5,1.25,"#8d8a84"],[R*.52,-v*.75,.35,1.6,"#9b3f36"],[R*.66,-v*.7,.45,1.1,"#b8b5ac"],[R*.2,-v*.5,.4,.8,"#6f6558"]])Et(g,(B,D,O)=>w(L+B,P+D,O),-T,T,-.25,.25,.04,N,Z(U))}function R_(i,t,e,n,s){let r=an(e),a=n.across?{L:r.W,W:r.L,at:(T,N)=>r.at(N,-T)}:r,o=a.L/2,c=a.W/2,{film:l="clear",high:h=Math.min(3.5,1.5+c*.58),side:u=1.5,ends:f=[],lining:p=null,posts:g=!1,skirt:x=0,tape:d=null}=n,m=(T,N,U)=>{let[F,B]=a.at(T,N);return X(F,U,-B)},_=T=>{let N=ye(1-Math.abs(T)/c,0,1);return u+(h-u)*(.66*Math.pow(Math.sin(N*Math.PI/2),.62)+.34*N)},v=16,M=Array.from({length:v+1},(T,N)=>-c*Math.cos(N/v*Math.PI)),S=t.get("steel"),b=Z("#aab0b1"),y=Math.max(2,Math.round(a.L/.9)),w=a.L/y,R=Ce(Math.round(a.L*31+a.W*7)),E=(T,N)=>{let U=At(.42,.78,Pa(T*.5+9,N*1.4+3))*.75;return l==="white"?mt("#e8e9e8","#8b8c84",U):l==="shade"?mt("#33363b","#24272b",U):mt("#ffffff","#d5d6c8",U)},A=(T,N,U)=>{let F=T.c.length;T.face(N,U[0]),U.forEach((B,D)=>{T.c[F+D*3]=B.r,T.c[F+D*3+1]=B.g,T.c[F+D*3+2]=B.b})},L=t.get(l==="white"?"tarp":l==="shade"?"plain":"clear"),P=t.get(l==="white"?"tarp":"haze");for(let T=0;T<y;T++){let N=-o+T*w,U=N+w;for(let F=0;F<v;F++){let B=M[F],D=M[F+1];A(L,[m(N,B,_(B)),m(U,B,_(B)),m(U,D,_(D)),m(N,D,_(D))],[[N,B],[U,B],[U,D],[N,D]].map(([O,k])=>E(O+k*.3,_(k))))}for(let F of[-1,1])P.face([m(N,F*c,x),m(U,F*c,x),m(U,F*c,u),m(N,F*c,u)],l==="white"?mt("#e8e9e8","#bfc0b8",At(.4,.8,Pa(N*.4+20,F*2+7))*.6):mt("#f3f3ea","#cfcdba",R()*.8)),l==="shade"&&L.face([m(N,F*(c+.02),u-.35),m(U,F*(c+.02),u-.35),m(U,F*c,u),m(N,F*c,u)],E(N,u)),p&&t.get("plain").face([m(N,F*(c-.07),0),m(U,F*(c-.07),0),m(U,F*(c-.07),u),m(N,F*(c-.07),u)],Z(p))}for(let T=0;T<=y;T++){let N=-o+T*w;S.tube([m(N,-c+.03,0),...M.filter((U,F)=>F%2===0).map(U=>m(N,U*.99,_(U)-.03)),m(N,c-.03,0)],()=>.019,b,4)}for(let T of[-.98,-.6,0,.6,.98])S.tube([m(-o,T*c,_(T*c)-.05),m(o,T*c,_(T*c)-.05)],[.017,.017],b,4);if(g)for(let T=-o+.25;T<o;T+=Math.max(2.6,a.L/6))t.get("plain").tube([m(T,.05,0),m(T,.05,h-.05)],[.065,.055],Z("#796d64"),5);for(let T of[-1,1]){let[N,U]=a.at(T*o,0),[F,B]=a.at(0,0),D=(Math.atan2(N-F,U-B)/Ts+360)%360,O=f.find(K=>hr(K.to,D)<60),k=T>0?1:-1,G=O?.gap&&O.gap.map(K=>K*c*k).sort((K,et)=>K-et),J=O?.high??2.3,V=G&&G[0]<=-c&&G[1]>=c&&J>h,H=(K,et,Q=0)=>m(T*(o+Q),K,et);if(V)continue;let tt=[...M,...G||[]].filter(K=>Math.abs(K)<=c).sort((K,et)=>K-et),it=t.get((O?.film??l)==="white"?"tarp":"haze"),q=()=>l==="white"?mt("#ebecea","#c9cac4",R()*.6):mt("#f1f2ea","#c9cabb",R());tt.slice(1).forEach((K,et)=>{let Q=tt[et];if(K-Q<1e-4)return;let gt=G&&(Q+K)/2>G[0]&&(Q+K)/2<G[1],dt=gt?J:0;(_(Q)>dt||_(K)>dt)&&it.face([H(Q,Math.min(dt,_(Q))),H(K,Math.min(dt,_(K))),H(K,_(K)),H(Q,_(Q))],q())});for(let K of[.75,1.5,2.25])if(K<h-.2){let et=K<u?c:c*Math.sqrt(ye(1-(K-u)/(h-u),0,1))*.98;for(let[Q,gt]of G&&K<J?[[-et,G[0]],[G[1],et]]:[[-et,et]])gt-Q>.1&&S.tube([H(Q,K,.02),H(gt,K,.02)],[.015,.015],b,4)}for(let K of G||[-c*.45,0,c*.45])Math.abs(K)<c*.98&&S.tube([H(K,0,.02),H(K,_(K)-.03,.02)],[.022,.022],b,5);if(G&&S.tube([H(G[0],J,.02),H(G[1],J,.02)],[.022,.022],b,5),d&&t.get("plain").tube(M.map(K=>H(K,_(K)+.01,.02)),()=>.017,Z(d),4),O?.door){let K=O.door>0?G[k>0?1:0]:G[k>0?0:1],et=Math.min(1.7,G[1]-G[0]),Q=(O.door>0?1:-1)*k,gt=K+Q*et*.35,dt=(ut,ot)=>{let lt=ut*et*.93;return H(Mt(K,gt,ut),ot,.05+lt)};it.face([dt(0,.05),dt(1,.05),dt(1,J),dt(0,J)],q());for(let[ut,ot]of[[[0,.05],[1,.05]],[[0,J],[1,J]],[[0,.05],[0,J]],[[1,.05],[1,J]],[[.5,.05],[.5,J]],[[0,J/2],[1,J/2]]])S.tube([dt(...ut),dt(...ot)],[.02,.02],b,4)}}n.floor!==!1&&i.add(gn(e,-.012,s.soil(0,"#dcc8ae"),.4))}function Kc(i,t,e,n,s){Pd(s);let r=new Jc;e==="house"?R_(i,r,t,n,s):n.glaze?A_(r,t,n):e==="shed"?T_(r,t,n):b_(r,t,n),r.put(i,s,e==="house"?1:0)}function Vh(i=1){let t=new ge,e=Ce(5);for(let n=0;n<i;n++){let s=i>1?n*2.4+e()*.5:Math.PI/2,r=i>1?.1+e()*.42:.02,a=i>1?.7+e()*.4:1,o=i>1?(e()-.5)*.35:0,c=i>1?(e()-.5)*.35:0,l=new pt(1,1,1).multiplyScalar(i>1?.78+e()*.34:1),h=Math.cos(s),u=Math.sin(s),f=[[0,0],[.21,.45],[0,1],[-.21,.45]].map(([p,g],x)=>t.vertex(X(o+(h*g-u*p)*a,(x===2?r*.7:x?r*.75:0)*a,c+(u*g+h*p)*a),X(h*.35-u*p*.8,1,u*.35+h*p*.8).normalize(),0,0,x?l:l.clone().multiplyScalar(.7)));t.i.push(f[0],f[1],f[2],f[0],f[2],f[3])}return t.done()}var Zc=(i,t,e,n,s,r,a,o,c)=>{let l=i.p.length/3,h=9,u=6,f=c()*9;for(let p=0;p<=u;p++)for(let g=0;g<=h;g++){let x=p/u*Math.PI,d=g/h*It,m=.86+.16*Math.sin(d*3+f)*Math.sin(x*2)+.08*Math.sin(d*5+f*2),_=X(Math.sin(x)*Math.cos(d),Math.cos(x),Math.sin(x)*Math.sin(d));i.vertex(X(t+_.x*s*m,e+_.y*r*m,n+_.z*a*m),_,0,0,o.clone().multiplyScalar(.72+.36*Math.max(0,_.y)))}for(let p=0;p<u;p++)for(let g=0;g<h;g++){let x=l+p*(h+1)+g,d=x+h+1;i.i.push(x,x+1,d,d,x+1,d+1)}},Gh=class{constructor(t,e,n){let s=Vh(),r=Vh(8),a=Vh(4),o=(c,l)=>new ze(t,c,e.grass,l);Object.assign(this,{kit:e,month:n,pile:new Map,scene:t,near:o(r,{to:10}),far:o(a,{from:10,to:110}),needle:o(e.tuft,{to:9}),brush:o(e.tuft,{from:9,to:110}),dot:o(s,{to:30}),straw:o(e.weedFar,{to:45})})}at(t,e){let n=Math.round(t/40)+","+Math.round(e/40),s=this.pile.get(n);return s||this.pile.set(n,s=new Jc),s}crown(t,e,n,s,r,a,o,c,{lo:l,hi:h,size:u=.11,many:f=46,needle:p=!1,dark:g,few:x=3}){Zc(t,e,n,s,r*.8,a*.8,o*.8,Z(g||l).clone().multiplyScalar(.6),c);let d=1.35*4*Math.PI*Math.pow((Math.pow(r*a,1.6)+Math.pow(r*o,1.6)+Math.pow(a*o,1.6))/3,1/1.6),m=Math.round(d*f);for(let _=0;_<m;_++){let v=1-2*c(),M=c()*It,S=Math.sqrt(1-v*v),b=.76+c()*c()*.3,y=[e+S*Math.cos(M)*r*b,n+v*a*b,s+S*Math.sin(M)*o*b];if(y[1]<.02)continue;let w=mt(l,h,ye(.4+v*.35+(c()-.5)*.8,0,1)),R=Math.acos(v),E=u*(.7+c()*.6);if(p){let A=Ne(...y,(1-v)*.8*Math.sin(M),0,-(1-v)*.8*Math.cos(M),E,E);this.needle.add(A,w),_%4===0&&this.brush.add(Ne(...y,(1-v)*.6*Math.sin(M),0,-(1-v)*.6*Math.cos(M),E*2.4,E*1.7),w)}else{let A=Ne(...y,R*.85+(c()-.5)*.8,Math.PI/2-M+(c()-.5)*.8,(c()-.5)*.8,E*1.05);this.near.add(A,w),_%x===0&&this.far.add(Ne(...y,R*.85+(c()-.5)*.6,Math.PI/2-M,(c()-.5)*.6,E*(x>3?3.2:2.3)),w)}}}specks(t,e,n,s,r,a,o,c,l,h,u=-1){for(let f=0;f<o;f++){let p=Mt(u,1,h()),g=h()*It,x=Math.sqrt(1-p*p),d=mt(...l,h());for(let m=0;m<3;m++)this.dot.add(Ne(t+x*Math.cos(g)*s*1.02,e+p*r*1.02,n+x*Math.sin(g)*a*1.02,m*2.1,h()*It,m,c),d)}}bare(t,e,n,s,r,{colour:a="#6a5d52",depth:o=4,wide:c=1,leaves:l=null}){let h=Z(a),u=[],f=(p,g,x,d,m)=>{let _=[p],v=m>2?4:3,M=p,S=g.clone();for(let y=0;y<v;y++)S=S.clone().add(X((r()-.5)*.55,(r()-.25)*.3,(r()-.5)*.55)).normalize(),M=M.clone().addScaledVector(S,x/v),_.push(M);if(t.tube(_,y=>d*(1-.42*y),h.clone().multiplyScalar(.85+r()*.35),m>2?6:m>1?4:3),!m){for(let y=0;y<3;y++){let w=S.clone().multiplyScalar(.7).add(X((r()-.5)*1.5,(r()-.15)*.8,(r()-.5)*1.5)).normalize(),R=x*(.7+r()*.8),E=_[1+y%v].clone();t.tube([E,E.clone().addScaledVector(w,R*.55).add(X((r()-.5)*R*.15,0,(r()-.5)*R*.15)),E.clone().addScaledVector(w,R)],[d*.55,d*.4,d*.2],h,3)}u.push(M);return}let b=m===o?3+Math.floor(r()*2):2+Math.floor(r()*2.4);for(let y=0;y<b;y++){let w=(y+r()*.6)/b*It,R=m===o?.95*c:.75,E=S.clone().multiplyScalar(1-R*.45).add(X(Math.cos(w)*R,.18,Math.sin(w)*R)).normalize();f(_[y%2&&m<o?v-1:v],E,x*(.62+r()*.22),d*.56,m-1)}};if(f(X(e,-.05,n),X((r()-.5)*.3,1,(r()-.5)*.3),s*.34,s*.032,o),l)for(let p of u)for(let g=0;g<9;g++){let x=[p.x+(r()-.5)*.5,p.y+(r()-.5)*.4,p.z+(r()-.5)*.5],d=mt(...l,r());this.near.add(Ne(...x,r()*2-1,r()*It,r()-.5,.13+r()*.06),d),g%3===0&&this.far.add(Ne(...x,r()*2-1,r()*It,r()-.5,.3),d)}}done(){for(let t of this.pile.values())t.put(this.scene,this.kit);return[this.near,this.far,this.needle,this.brush,this.dot,this.straw].map(t=>t.ready())}},Et=(i,t,e,n,s,r,a,o,c,l=1)=>{let h=(u,f,p)=>t(u,f,p);i.face([h(e,s,a),h(n,s,a),h(n,s,o),h(e,s,o)],c,l),i.face([h(n,r,a),h(e,r,a),h(e,r,o),h(n,r,o)],c,l),i.face([h(n,s,a),h(n,r,a),h(n,r,o),h(n,s,o)],c,l),i.face([h(e,r,a),h(e,s,a),h(e,s,o),h(e,r,o)],c,l),i.face([h(e,s,o),h(n,s,o),h(n,r,o),h(e,r,o)],c,l)},Es=(i,t,e,n,s,r,a,o=14)=>i.face(Array.from({length:o},(c,l)=>t(e+Math.cos(l/o*It)*r,n+Math.sin(l/o*It)*r,s)),a),Ia=(i,t,e,n,s,r,a,o,c=o,l=a)=>{i.tube([t(e,n,s),t(e,n,r)],[a,l],o,14),Es(i,t,e,n,r,l,c)},ts=(i,t,e,n,s,r,a,o)=>{let c=(h,u,f)=>t(e+u,n+Math.cos(h)*f,s+Math.sin(h)*f);for(let h=0;h<16;h++){let u=h/16*It,f=(h+1)/16*It;i.face([c(u,-r,s),c(f,-r,s),c(f,r,s),c(u,r,s)],a);for(let p of[-r,r])i.face([c(u,p,s*.55),c(f,p,s*.55),c(f,p,s),c(u,p,s)],a),i.face([t(e+p,n,s),c(u,p,s*.55),c(f,p,s*.55)],o)}};function C_(i,t,e,n=.31){for(let s=0;s<4;s++){let r=.03+s*n/4;for(let[a,o,c,l]of[[-.26,.26,-.18,-.165],[-.26,.26,.165,.18],[-.26,-.245,-.18,.18],[.245,.26,-.18,.18]])Et(i,t,a,o,c,l,r,r+n/4-.022,e)}for(let s of[-.26,-.02,.24])for(let r of[-.18,.16])Et(i,t,s,s+.02,r,r+.02,0,n,e);Et(i,t,-.26,.26,-.18,.18,0,.03,Z("#a8781c"))}var Rd=()=>Z("#3a3c3f"),Hh=(i,t,e,n,s)=>{let r=(a,[o,c])=>t(a*n(c),o,c);for(let a of[-1,1])gi(i,(o,c,l)=>r(o,[c,l]),e.map(([o,c])=>[a,o,c]),s);e.forEach((a,o)=>{let c=e[(o+1)%e.length];i.face([r(-1,a),r(1,a),r(1,c),r(-1,c)],s)})},gi=(i,t,e,n)=>{let s=e.map(r=>t(...r));i.face(s,n),i.face(s.reverse(),n)};function Cd(i,t,e,{color:n,long:s,wide:r,floor:a,wheels:o,body:c,cabin:l,roof:h,rear:u,side:f,posts:p,lamp:g,band:x,glow:d}){let m=e(0,0,0),_=i.at(m.x,-m.z).get("steel"),v=Z(n),M=Z("#1a2025"),S=Z("#1b1c1e"),b=r/2,y=l[0][1],w=Math.max(...l.map(B=>B[1])),R=B=>B>y?Mt(b*.965,h,(B-y)/(w-y)):B<.55?b*Mt(.93,1,(B-a)/(.55-a)):b*Mt(1,.965,(B-.55)/(y-.55));Hh(_,e,c,R,v),Hh(_,e,l,R,v),Et(t,e,-b*.8,b*.8,-s/2+.25,s/2-.3,a-.06,a+.1,S);let[E,A]=l,L=(B,D)=>{let O=Mt(E[0],A[0],B),k=Mt(E[1],A[1],B);return[D*R(k)*.86,O-.012,k+.004]};gi(_,e,[L(u[0],-1),L(u[0],1),L(u[1],1),L(u[1],-1)],M);for(let B of[-1,1]){gi(_,e,f.map(([D,O])=>[B*(R(O)+.008),D,O]),M);for(let D of p)gi(_,e,[[B*(R(y+.06)+.013),D-.035,y+.06],[B*(R(y+.06)+.013),D+.035,y+.06],[B*(R(w-.18)+.013),D+.035,w-.18],[B*(R(w-.18)+.013),D-.035,w-.18]],v)}let P=l.at(-1),T=l.at(-2),N=(B,D)=>{let O=Mt(P[0],T[0],B),k=Mt(P[1],T[1],B);return[D*R(k)*.88,O+.012,k+.004]};gi(_,e,[N(.08,-1),N(.08,1),N(.9,1),N(.9,-1)],M);let U=Math.min(...c.map(B=>B[0])),F=U+.03;Et(t,e,-b*.6,b*.6,U-.012,F,Mt(...g,.35),Mt(...g,.72),Z(x));for(let B of[-1,1])Et(t,e,B*b*.8-.12,B*b*.8+.12,U-.03,F+.1,g[0],g[1],Z(d)),Et(t,e,B*b*.8-.05,B*b*.8+.05,U-.036,F,g[0]+.02,g[0]+.1,Z("#e9e4da"));Et(t,e,-b*.6,b*.6,U-.016,F,Mt(...g,.72),Mt(...g,.72)+.02,Z("#b9bcbd")),Et(t,e,-.165,.165,U-.022,F,g[0]-.17,g[0]-.01,Z("#e6e6e0")),Et(_,e,-b*.92,b*.92,U-.05,U+.1,.3,.5,v),Et(t,e,-b*.6,b*.6,U-.03,U+.05,.24,.31,S);for(let B of[-1,1])Et(_,e,B*(b+.1)-.07,B*(b+.1)+.07,P[0]-.42,P[0]-.26,y+.02,y+.16,v);for(let B of[-1,1])for(let D of o.slice(0,2)){let O=o[2];ts(t,e,B*(b-.1),D,O,.105,S,Z("#85888a")),t.face(Array.from({length:14},(k,G)=>e(B*(b+.002),D+Math.cos(G/13*Math.PI)*(O+.05),O+Math.sin(G/13*Math.PI)*(O+.05))),S)}}var I_={lamp(i,t,e){let n=Z("#7d4433");Ia(t,e,0,0,0,.12,.28,Z("#9c988e")),t.tube([e(0,0,0),e(0,0,2.6),e(.02,0,6.9)],[.075,.07,.045],n,8),t.tube([e(0,0,6.85),e(0,0,7)],[.05,.2],Z("#3f3a37"),8),t.tube([e(0,0,7),e(0,0,7.2)],[.2,.05],Z("#3f3a37"),8),Ia(t,e,0,.12,6.55,6.85,.07,Z("#e9e9e2"))},tower(i,t,e,{size:n=1}){let s=Z("#c4463a"),r=Z("#e9e6e2"),a=60*n;for(let o=0;o<10;o++){let c=o*a/10,l=c+a/10,h=Mt(5,1.7,o/10)*n,u=Mt(5,1.7,(o+1)/10)*n,f=o%2?r:s;for(let p=0;p<4;p++){let[g,x]=[[1,1],[1,-1],[-1,-1],[-1,1]][p],[d,m]=[[1,-1],[-1,-1],[-1,1],[1,1]][p];t.tube([e(g*h,x*h,c),e(g*u,x*u,l)],[.24,.24],f,4),t.tube([e(g*h,x*h,c),e(d*u,m*u,l)],[.13,.13],f,3),t.tube([e(g*u,x*u,l),e(d*u,m*u,l)],[.14,.14],f,3)}}for(let[o,c]of[[.7,s],[.78,r],[.86,s]])Ia(t,e,0,0,a*o,a*o+.5,4.6*n,c),t.tube([e(0,0,a*o+.5),e(0,0,a*o+2)],[4.6*n,4.6*n],c,12);t.tube([e(0,0,a),e(0,0,a*1.12)],[.3,.12],s,5)},tractor(i,t,e){let n=Z("#b32a24"),s=Z("#2a2b2d"),r=Z("#c8bfae"),a=Z("#6f6b63");for(let o of[-1,1])ts(t,e,o*.72,-.95,.66,.17,s,r),ts(t,e,o*.62,1.05,.42,.13,s,r),Et(t,e,o*.72-.2,o*.72+.2,-1.5,-.35,1.32,1.42,n);Et(t,e,-.33,.33,.1,1.75,.62,1.28,n),Et(t,e,-.3,.3,1.75,1.8,.7,1.2,s);for(let o of[-.2,.2])Et(t,e,o-.09,o+.09,1.8,1.83,.98,1.12,Z("#f3f0dd"));Et(t,e,-.4,.4,-1.35,.1,.55,.95,s),Et(t,e,-.25,.25,-1,-.45,.95,1.1,s),Et(t,e,-.25,.25,-1.1,-1,1.05,1.55,s);for(let o of[-.55,.55])for(let c of[-1.35,-.15])t.tube([e(o,c,1.35),e(o,c,2.25)],[.035,.035],s,5);Et(t,e,-.68,.68,-1.6,.15,2.25,2.33,Z("#34373a"));for(let o of[-.52,.52])t.tube([e(o,-.1,1.25),e(o,1.5,1.45),e(o,2.2,.55),e(o,2.5,.35)],[.07,.07,.07,.06],n,5);t.face([e(-.9,2.45,.08),e(.9,2.45,.08),e(.9,2.55,.72),e(-.9,2.55,.72)],a),t.face([e(-.9,2.45,.08),e(.9,2.45,.08),e(.9,3.05,.04),e(-.9,3.05,.04)],a);for(let o of[-.9,.9])t.face([e(o,2.45,.08),e(o,3.05,.04),e(o,2.55,.72)],a)},tank(i,t,e,{color:n="#d9c04c"}){let s=Z(n),r=12,a=(c,l)=>Array.from({length:r},(h,u)=>{let f=u/r*It,p=g=>Math.sign(g)*Math.pow(Math.abs(g),.55);return e(p(Math.cos(f))*.42*l,c,.46+p(Math.sin(f))*.44*l)}),o=[[-.62,.82],[-.56,1],[-.22,1],[-.18,.93],[-.12,1],[.12,1],[.18,.93],[.22,1],[.56,1],[.62,.82]].map(c=>a(...c));o.slice(1).forEach((c,l)=>c.forEach((h,u)=>t.face([o[l][u],o[l][(u+1)%r],c[(u+1)%r],h],s))),t.face(o[0],s),t.face(o.at(-1),s),Ia(t,e,0,.1,.88,.97,.14,Z("#2b2c2e"))},tub(i,t,e,{color:n="#b9d6da"}){let s=Z(n),r=Z("#7c4a33"),a=Z("#dfeeee");Et(t,e,-.52,.52,-.36,-.34,.06,.6,s),Et(t,e,-.52,.52,.34,.36,.06,.6,s),Et(t,e,-.52,-.5,-.36,.36,.06,.6,s),Et(t,e,.5,.52,-.36,.36,.06,.6,s),Et(t,e,-.5,.5,-.34,.34,.05,.16,a);for(let[o,c,l,h]of[[-.56,.56,-.4,-.32],[-.56,.56,.32,.4],[-.56,-.48,-.4,.4],[.48,.56,-.4,.4]])Et(t,e,o,c,l,h,.6,.65,a);for(let o of[-.365,.365])t.face([e(-.1,o,.08),e(.5,o,.08),e(.5,o,.52),e(.12,o,.4),e(-.05,o,.22)],r)},well(i,t,e,{size:n=1,high:s=.86}){let r=(o,c,l)=>e(o*n,c*n,l/.86*s),a=Z("#8d8576");t.tube([r(0,0,0),r(0,0,.86)],[.76*n,.76*n],a,20),t.tube([r(0,0,.86),r(0,0,.5)],[.66*n,.66*n],Z("#6d675c"),20);for(let o=0;o<20;o++){let c=o/20*It,l=(o+1)/20*It,h=(u,f)=>r(Math.cos(u)*f,Math.sin(u)*f,.86);t.face([h(c,.66),h(l,.66),h(l,.76),h(c,.76)],Z("#a39b8b"))}Es(t,r,0,0,.55,.68,Z("#4b463d"),20)},hose(i,t,e,{size:n=1,color:s=null},r){let a=(h,u,f)=>e(h*n,u*n,f*n),o=.016*(n>1?1.4:1),c=s||"#8a8577",l=s||"#6b7880";for(let h=0;h<7;h++){let u=.36+r()*.34,f=(r()-.5)*.25,p=(r()-.5)*.25;t.tube(Array.from({length:19},(g,x)=>{let d=x/18*It;return a(f+Math.cos(d)*u,p+Math.sin(d)*u*.72,.03+h*.018+.012*Math.sin(d*3+h))}),()=>o,mt(c,l,r()),5)}t.tube(Array.from({length:12},(h,u)=>a(.6+u*.17,.2+.22*Math.sin(u*.8),.03)),()=>o,Z(c),5)},reel(i,t,e){let n=Z("#dcdad1"),s=Z("#3b3f42");for(let r of[-.17,.17]){for(let a=0;a<16;a++){let o=a/16*It,c=(a+1)/16*It,l=(h,u)=>e(r,Math.cos(h)*u,.38+Math.sin(h)*u);t.face([l(o,.22),l(c,.22),l(c,.3),l(o,.3)],n)}t.tube([e(r,-.28,.02),e(r,0,.38),e(r,.28,.02)],[.022,.022,.022],n,5)}t.tube([e(-.16,0,.38),e(.16,0,.38)],[.24,.24],s,14)},tap(i,t,e){Et(t,e,-.07,.07,-.07,.07,0,.95,Z("#e3dfd2")),t.tube([e(0,.06,.82),e(0,.18,.82),e(0,.2,.74)],[.018,.018,.018],Z("#b9a25a"),5),Et(t,e,-.35,.35,.15,.65,0,.08,Z("#a9a397"))},crate(i,t,e,{color:n="#e3961f",n:s=1},r){for(let a=0;a<s;a++){let o=a?(r()-.5)*.05:0;C_(t,(c,l,h)=>e(c+o,l,h+a*.31),a%3===2?mt(n,"#8d7a3a",.25):Z(n))}},bin(i,t,e,{color:n="#cfcdbb",size:s=1}){let r=Z(n),a=s;t.tube([e(0,0,0),e(0,0,.72*a)],[.24*a,.31*a],r,12),Es(t,e,0,0,.66*a,.29*a,Z("#4d4a43"),12)},compost(i,t,e){let n=Z("#5f9f90");t.tube([e(0,0,0),e(0,0,.55),e(0,0,.8)],[.46,.38,.31],n,14),Ia(t,e,0,0,.8,.88,.33,n)},pallet(i,t,e,{color:n="#2f62ad"}){let s=Z(n);for(let r=0;r<6;r++)Et(t,e,-.55+r*.19,-.55+r*.19+.15,-.55,.55,.1,.14,s);for(let r of[-.52,-.06,.4])Et(t,e,-.55,.55,r,r+.12,0,.1,s)},bricks(i,t,e,{long:n=4},s){let r=Math.max(1,Math.round(n/.42));for(let a=0;a<r;a++)for(let o of a%3===2?[0]:[-.16,.16]){let c=-n/2+(a+.5)*n/r,l=2+Math.floor(s()*4);for(let h=0;h<l;h++){let u=(s()-.5)*.05;Et(t,e,o-.15+u,o+.15+u,c-.19,c+.19,h*.062,h*.062+.056,mt("#7d7e7c","#a3a39f",s()))}}},canes(i,t,e,{long:n=2.2,color:s="#3f9a72",n:r=12,tall:a=0},o){for(let c=0;c<r;c++){let l=(o()-.5)*.35,h=(o()-.5)*.35;t.tube(a?[e(l-.1,0,0),e(h*2.2+.25,.2,a)]:[e(l,-n/2,.03+o()*.08),e(h,n/2,.03+o()*.08)],[.011,.011],Z(s),4)}},logs(i,t,e,{long:n=2.6},s){for(let r=0;r<26;r++){let a=.1+Math.floor(r/7)*.17,o=(r%7-3)*.2+(s()-.5)*.1,c=(s()-.5)*.6;t.tube([e(o*n/1.6,-.55+c*.4,a),e(o*n/1.6+(s()-.5)*.5,.55+c*.4,a+(s()-.5)*.16)],[.07+s()*.05,.05+s()*.05],mt("#4c4238","#7b6c5c",s()),6)}for(let r=0;r<60;r++){let a=e((s()-.5)*n,(s()-.5)*1.1+.5,.35+s()*.35);i.straw.add(Ne(a.x,a.y,a.z,(s()-.5)*2,s()*It,(s()-.5)*2,.55+s()*.4),mt("#7b7163","#a39a88",s()))}},heap(i,t,e,{long:n=1.6},s){for(let r=0;r<34;r++){let a=s()*It,o=.5+s()*.8,c=(s()-.5)*n,l=(s()-.5)*n*.6,h=.05+s()*.45;t.tube([e(c-Math.cos(a)*o/2,l-Math.sin(a)*o/2,h*.5),e(c,l,h+.05),e(c+Math.cos(a)*o/2,l+Math.sin(a)*o/2,h*.6)],[.018,.014,.006],mt("#6b5442","#957a60",s()),4)}},cover(i,t,e){let n=Z("#a9bcc0"),s=Z("#80563f");t.face([e(-.85,-.6,.08),e(.85,-.6,.08),e(.72,-.5,.72),e(-.72,-.5,.72)],n),t.face([e(.85,.6,.08),e(-.85,.6,.08),e(-.72,.5,.72),e(.72,.5,.72)],n);for(let r of[-1,1])t.face([e(r*.85,-.6,.08),e(r*.85,.6,.08),e(r*.72,.5,.72),e(r*.72,-.5,.72)],n);Et(t,e,-.95,.95,-.68,.68,0,.08,Z("#c0c8c6"));for(let r of[-1,1])t.face([e(-1,r*.68,.72),e(1,r*.68,.72),e(1,0,.92),e(-1,0,.92)],s)},trays(i,t,e,{n=12,color:s="#2f3133"}){for(let r=0;r<n;r++)Et(t,e,-.31,.31,-.16,.16,r*.055,r*.055+.045,Z(s))},seedlings(i,t,e,{long:n=2.4},s){Et(t,e,-.35,.35,-n/2,n/2,.02,.08,Z("#3a3b3c"));for(let r=0;r<n*70;r++){let a=e((s()-.5)*.62,(s()-.5)*n,.08);i.dot.add(Ne(a.x,a.y+.05,a.z,-1+s()*2,s()*It,s(),.07+s()*.04),mt("#4d8a3a","#8dbb5a",s()))}},boards(i,t,e,n,s){for(let r=0;r<5;r++){let a=-.5+r*.16;t.face([e(a,-.75,0),e(a,.75,0),e(a-.45,.75,1.75+s()*.15),e(a-.45,-.75,1.75)],mt("#64584f","#8f8073",s()))}},shelf(i,t,e,{long:n=2},s){let r=Z("#cfd0c8");for(let a of[-.4,.4])for(let o of[-n/2,0,n/2])t.tube([e(a,o,0),e(a,o,1.45)],[.022,.022],r,5);for(let a=0;a<5;a++)for(let o of[-.4,.4])t.tube([e(o,-n/2,.2+a*.29),e(o,n/2,.2+a*.29)],[.018,.018],r,4)},bench(i,t,e,{long:n=2.2},s){Et(t,e,-.6,.6,-n/2,n/2,.62,.7,Z("#36506e"));for(let r of[-.5,.5])for(let a of[-n/2+.1,n/2-.1])Et(t,e,r-.04,r+.04,a-.04,a+.04,0,.62,Z("#3b3f42"));for(let r=0;r<9;r++){let a=(s()-.5)*.8,o=(s()-.5)*(n-.4),c=.12+s()*.14;Et(t,e,a-c,a+c,o-c,o+c,.7,.8+s()*.35,mt("#9a8464","#d8cfb8",s()))}},barrow(i,t,e){let n=Z("#4b5a6e");t.face([e(-.3,-.45,.55),e(.3,-.45,.55),e(.24,.3,.35),e(-.24,.3,.35)],n);for(let s of[-1,1])t.face([e(s*.3,-.45,.55),e(s*.24,.3,.35),e(s*.36,.45,.68),e(s*.4,-.5,.75)],n);t.face([e(-.24,.3,.35),e(.24,.3,.35),e(.36,.45,.68),e(-.36,.45,.68)],n);for(let s of[-.25,.25])t.tube([e(s,-1,.62),e(s,-.3,.42),e(s*.4,.55,.2)],[.018,.018,.018],Z("#4f6fa0"),5);ts(t,e,0,.6,.19,.04,Z("#2a2b2d"),Z("#9a9a94"))},pot(i,t,e,{color:n="#d8577e",size:s=1},r){let a=s;t.tube([e(0,0,.28*a),e(0,0,.62*a)],[.17*a,.23*a],Z(n),12),Es(t,e,0,0,.58*a,.21*a,Z("#4a3d33"),12);for(let c=0;c<4;c++){let l=c/4*It;t.tube([e(Math.cos(l)*.17*a,Math.sin(l)*.17*a,.34*a),e(Math.cos(l)*.2*a,Math.sin(l)*.2*a,0)],[.008,.008],Z("#35383a"),3)}let o=e(0,0,1.05*a);t.tube([e(0,0,.55*a),o],[.018,.012],Z("#5d5140"),5),i.crown(t,o.x,o.y,o.z,.32*a,.34*a,.32*a,r,{lo:"#6b8548",hi:"#bfc76e",size:.1,many:70,dark:"#53663c"})},net(i,t,e,{long:n=2,color:s="#2a66b0"},r){for(let a=0;a<10;a++){let o=(r()-.5)*n;t.tube([e(o-.4,(r()-.5)*.6,.05),e(o,(r()-.5)*.5,.14+r()*.12),e(o+.4,(r()-.5)*.6,.05)],[.03,.08,.03],mt(s,"#e8ecec",r()*.5),5)}},sheet(i,t,e,{long:n=1.6,color:s="#eceae4"},r){let c=r()*9,l=(h,u)=>{let f=h/9-.5,p=u/6-.5,g=1-Math.pow(Math.max(Math.abs(f),Math.abs(p))*2,3);return e(f*n*(1+.15*Math.sin(u*2+c)),p*n*.6*(1+.2*Math.sin(h*1.7+c)),.015+g*(.1+.12*Math.abs(Math.sin(h*2.3+c)*Math.cos(u*1.9+c))))};for(let h=0;h<9;h++)for(let u=0;u<6;u++)t.face([l(h,u),l(h+1,u),l(h+1,u+1),l(h,u+1)],mt(s,"#8f9088",r()*.4))},panel(i,t,e,{long:n=1,high:s=1.9,color:r="#3f8088"},a){for(let o=0;o<5;o++){let c=-n/2+o*n/5;t.face([e(c,0,.03),e(c+n/5,0,.03),e(c+n/5,.03*(o%2),s-.05*a()),e(c,.03*((o+1)%2),s-.05*a())],mt(r,"#26494e",a()*.35))}},ladder(i,t,e,{long:n=2.6,tall:s=0}){let r=Z("#b9bcb8");for(let o of[-.24,.24]){let c=(l,h=0)=>s?e(o,l*n*.35,.04+l*s+h):e(o,-n/2+l*n,.12+h);t.tube([c(0),c(1)],[.028,.028],r,4)}let a=Math.round(n/.3);for(let o=1;o<a;o++){let c=o/a;t.tube(s?[e(-.24,c*n*.35,.04+c*s),e(.24,c*n*.35,.04+c*s)]:[e(-.24,-n/2+c*n,.12),e(.24,-n/2+c*n,.12)],[.02,.02],r,4)}},carrier(i,t,e){let n=Z("#b2434a"),s=Z("#2b2c2e"),r=Z("#3a3936");for(let a of[-.42,.42])Et(t,e,a-.13,a+.13,-1,1,.05,.42,r),ts(t,e,a,.9,.22,.13,r,Z("#77736a")),ts(t,e,a,-.9,.22,.13,r,Z("#77736a"));Et(t,e,-.55,.55,-1.15,.35,.5,.6,n);for(let a of[-.55,.53])for(let o of[.62,.86,1.1])Et(t,e,a,a+.03,-1.15,.35,o,o+.06,n);Et(t,e,-.55,.55,-1.15,-1.12,.6,1.1,n),Et(t,e,-.34,.34,.72,1.2,.42,.95,n),t.face([e(-.34,1.2,.95),e(.34,1.2,.95),e(.26,.8,1.12),e(-.26,.8,1.12)],n),Et(t,e,-.52,.52,1.12,1.24,.4,.56,n);for(let a of[-.24,.24])Et(t,e,a-.07,a+.07,1.2,1.23,.66,.8,Z("#efeadb"));Et(t,e,-.24,.24,.36,.62,.62,.98,s);for(let a of[-.48,.48])t.tube([e(a,.35,.6),e(a,.35,1.62)],[.028,.028],n,5);for(let a of[1.3,1.62])t.tube([e(-.48,.35,a),e(.48,.35,a)],[.028,.028],n,5);t.tube([e(0,.85,1.1),e(0,.72,1.28)],[.02,.02],s,4),Es(t,e,0,.72,1.29,.17,s,12)},crawler(i,t,e){let n=Z("#b0705a"),s=Z("#3a3836");for(let r of[-.38,.38])Et(t,e,r-.12,r+.12,-.75,.75,.04,.32,s);Et(t,e,-.42,.42,-.7,.7,.34,.62,n),Et(t,e,-.4,.02,-.1,.6,.62,1.12,n),Et(t,e,.1,.4,-.55,.25,.62,.98,n),Et(t,e,.14,.36,.2,.5,.62,1.2,n),Et(t,e,.16,.34,.46,.52,1,1.16,Z("#ece8da"));for(let r of[-.3,.3])t.tube([e(r,-.6,.6),e(r,-1,1.05)],[.02,.02],s,4)},plow(i,t,e){let n=Z("#4c4f52"),s=Z("#d8bf3a");Et(t,e,-.95,.95,-.06,.06,.72,.86,n);for(let r of[-.8,.8])Et(t,e,r-.12,r+.12,-.12,.12,.7,.98,n),t.tube([e(r,0,.7),e(r*1.02,.12,.3)],[.05,.05],s,5),t.face([e(r-.05,.06,.34),e(r+.05,.06,.34),e(r+.03,.24,.03),e(r-.03,.24,.03)],Z("#7a4a34"));for(let r of[-.38,.38])t.tube([e(r,0,.8),e(r*.9,-.1,.05)],[.035,.035],Rd(),5),t.tube([e(r*.9,-.35,.04),e(r*.9,.35,.04)],[.03,.03],Rd(),5);for(let r of[-.25,.25])t.tube([e(r,0,.86),e(r*.7,-.15,1.15)],[.04,.04],n,5)},van(i,t,e,{color:n="#24395c"}){Cd(i,t,e,{color:n,long:3.7,wide:1.62,floor:.24,wheels:[-1.22,1.2,.31],body:[[-1.8,.26],[-1.85,.5],[-1.83,1.02],[1.18,1.02],[1.62,.9],[1.82,.62],[1.8,.26]],cabin:[[-1.83,1.02],[-1.72,1.6],[-1.55,1.74],[.35,1.76],[.62,1.68],[1.18,1.02]],roof:.64,rear:[.08,.8],side:[[-1.45,1.08],[-1.42,1.54],[.32,1.6],[.86,1.08]],posts:[-.62,.18],lamp:[.8,1.1],band:"#b9241f",glow:"#e23a30"})},wagon(i,t,e,{color:n="#17191c"}){Cd(i,t,e,{color:n,long:4.45,wide:1.74,floor:.22,wheels:[-1.28,1.26,.32],body:[[-2.16,.3],[-2.22,.52],[-2.18,.92],[1.05,.92],[1.95,.8],[2.2,.6],[2.18,.24]],cabin:[[-2.18,.92],[-1.78,1.42],[-1.5,1.52],[.1,1.54],[.36,1.48],[1.05,.92]],roof:.62,rear:[.1,.86],side:[[-1.72,.98],[-1.42,1.38],[.12,1.42],[.72,.98]],posts:[-.86,-.06],lamp:[.66,.9],band:"#2a2c30",glow:"#c9302b"})},keitruck(i,t,e,{color:n="#dadad3"}){let s=e(0,0,0),r=i.at(s.x,-s.z).get("steel"),a=Z(n),o=Z("#26282a"),c=Z("#20272b"),l=Z("#b52b24");Hh(r,e,[[.18,.42],[.18,1.68],[.32,1.77],[1.02,1.77],[1.2,1.68],[1.56,.98],[1.64,.86],[1.64,.36],[1,.34]],h=>h<1?.735:Mt(.735,.6,(h-1)/.77),a),gi(r,e,[[-.52,.168,1.18],[.52,.168,1.18],[.48,.168,1.56],[-.48,.168,1.56]],c),gi(r,e,[[-.62,1.545,1.02],[.62,1.545,1.02],[.56,1.225,1.64],[-.56,1.225,1.64]],c);for(let h of[-1,1])gi(r,e,[[h*.742,.42,1.02],[h*.742,1.38,1.02],[h*.655,1.12,1.6],[h*.655,.42,1.6]],c);for(let h of[-1,1]){for(let u of[.34,1.3])gi(r,e,[[h*.739,u,.42],[h*.739,u+.012,.42],[h*.739,u+.012,1],[h*.739,u,1]],Z("#8f8f88"));gi(r,e,[[h*.744,.4,.88],[h*.744,.52,.88],[h*.744,.52,.91],[h*.744,.4,.91]],o)}Et(r,e,-.71,.71,-1.65,.12,.6,.68,a);for(let h of[-1,1])Et(r,e,h*.71-.02,h*.71+.02,-1.65,.12,.66,.95,a);Et(r,e,-.73,.73,-1.68,-1.64,.62,.95,a),Et(r,e,-.7,.7,-1.62,.1,.68,.69,Z("#8d8d86"));for(let h of[.7,.8,.9])Et(r,e,-.72,.72,-1.7,-1.68,h,h+.012,Z("#b5b5ae"));for(let h of[-.55,.55])r.tube([e(h,.1,.68),e(h,.1,1.62)],[.022,.022],a,5);for(let h of[1.15,1.62])r.tube([e(-.55,.1,h),e(.55,.1,h)],[.022,.022],a,5);Et(t,e,-.4,.4,-1.55,1.4,.34,.58,o),Et(r,e,-.72,.72,-1.66,-1.6,.44,.58,a);for(let h of[-1,1])Et(t,e,h*.6-.11,h*.6+.11,-1.7,-1.66,.46,.56,l),Et(t,e,h*.4-.05,h*.4+.05,-1.7,-1.66,.46,.56,Z("#d98a2b")),Et(t,e,h*.63-.1,h*.63+.1,-1.52,-1.49,.1,.4,o);gi(t,e,[[-.165,-1.71,.4],[.165,-1.71,.4],[.165,-1.71,.565],[-.165,-1.71,.565]],Z("#d9b52c"));for(let h of[-.62,.62])for(let u of[-1.12,1.02])ts(t,e,h,u,.27,.07,Z("#1d1e20"),Z("#8f918f"))},aircon(i,t,e,{high:n=.12}){let s=Z("#dcdad0"),r=Z("#77797a"),a=n;Et(t,e,-.4,.4,-.15,.15,a+.06,a+.62,s);for(let o of[-.3,.3])Et(t,e,o-.03,o+.03,-.17,.17,a,a+.06,Z("#8d8f8d"));t.face(Array.from({length:18},(o,c)=>e(-.09+Math.cos(c/18*It)*.23,.156,a+.34+Math.sin(c/18*It)*.23)),r);for(let o=1;o<9;o++){let c=a+.11+o*.051,l=Math.sqrt(Math.max(0,.053-(c-a-.34)**2));l>.02&&t.tube([e(-.09-l,.165,c),e(-.09+l,.165,c)],[.006,.006],s,3)}t.tube([e(.36,0,a+.6),e(.36,-.05,a+1.02),e(.3,-.12,a+1.14),e(.05,-.3,a+1.2)],[.035,.035,.035,.035],Z("#e4e2d9"),7)},antenna(i,t,e,{high:n=6}){let s=Z("#83878a"),r=n;t.tube([e(0,0,r-.6),e(0,0,r+2)],[.028,.022],s,6);let a=(o,c=0,l=0)=>e(c,-.45+o*1.35,r+1.55+o*1+l);t.tube([a(0),a(1)],[.02,.016],s,5);for(let o=0;o<13;o++){let c=o/12;t.tube([a(c,-.26+c*.1),a(c,.26-c*.1)],[.009,.009],s,3)}for(let o of[-.18,.18])t.tube([a(0,-.24,o),a(0,.24,o)],[.009,.009],s,3);t.face(Array.from({length:16},(o,c)=>e(Math.cos(c/16*It)*.24,.16+Math.sin(c/16*It)*.05,r+.32+Math.sin(c/16*It)*.29)),Z("#c9ccca")),t.tube([e(0,0,r+.3),e(0,.12,r+.32)],[.03,.03],s,5),t.tube([e(0,.14,r+.05),e(0,.44,r+.22)],[.012,.012],s,4);for(let[o,c]of[[1.9,.9],[-1.9,.9],[1.6,-1.8],[-1.6,-1.8]])t.tube([e(0,0,r+1.3),e(o,c,r-.25)],[.005,.005],s,3)},mailpost(i,t,e,n,s){let r=Z("#3a3f44"),a=Z("#b3b6b6"),o=Z("#8b8f90");Et(t,e,-.42,.42,-.22,.22,0,.2,Z("#6d7275"));for(let l of[-.36,.36])for(let h of[-.13,.13])t.tube([e(l,h,.16),e(l,h,1.22)],[.012,.012],r,4);for(let l of[-.36,.36])for(let h=0;h<7;h++)t.tube([e(l,-.12,.34+h*.12),e(l,0,.42+h*.12),e(l,.12,.34+h*.12)],[.008,.012,.008],r,3);for(let l=0;l<6;l++)t.tube([e(-.36,-.12+l*.048,.66),e(.36,-.12+l*.048,.66)],[.006,.006],r,3);Et(t,e,-.27,.27,-.15,.15,.92,1.32,a),Et(t,e,-.28,.28,.15,.165,1.18,1.33,Z("#c7cacb")),Et(t,e,-.27,.27,.15,.158,1.155,1.175,o),Et(t,e,.02,.2,.158,.162,1.09,1.15,Z("#ecebe5")),t.tube([e(-.02,.02,.2),e(-.02,.02,.4)],[.085,.11],Z("#c98a5b"),12);let c=e(-.02,.02,.52);i.crown(t,c.x,c.y,c.z,.2,.13,.17,s,{lo:"#3f5a35",hi:"#7d9a55",size:.055,many:240,dark:"#3d5233"});for(let l=0;l<4;l++){let h=e(-.18+l*.12,.06*(l%2),.62+l%3*.05);for(let u=0;u<4;u++)i.dot.add(Ne(h.x,h.y,h.z,u*1.5,u*2.1,u,.055),mt("#d2264a","#ee5f7e",s()))}},tote(i,t,e,{color:n="#d98791"}){let s=Z("#7f8284"),r=Z(n),a=mt(n,"#ffffff",.12),o=(c,l,h,u)=>[e(-h,-u,l),e(h,-u,l),e(h,u,l),e(-h,u,l)][c];for(let c=0;c<4;c++){let l=(c+1)%4;t.face([o(c,0,.19,.3),o(l,0,.19,.3),o(l,.4,.23,.35),o(c,.4,.23,.35)],s),t.face([o(c,.38,.255,.38),o(l,.38,.255,.38),o(l,.46,.245,.37),o(c,.46,.245,.37)],a),t.face([o(c,.46,.235,.36),o(l,.46,.235,.36),o(l,.56,.18,.3),o(c,.56,.18,.3)],r)}t.face([0,1,2,3].map(c=>o(c,.56,.18,.3)),a),Et(t,e,-.11,.12,-.16,.06,.56,.565,Z("#ddd6c4"))},boots(i,t,e){let n=Z("#1f2123");for(let s of[-.1,.1])t.tube([e(s,-.03,.06),e(s,-.03,.3)],[.05,.062],n,9),Es(t,e,s,-.03,.3,.055,Z("#3b3d3f"),9),t.tube([e(s,-.07,.045),e(s,.14,.045)],[.045,.04],n,8)},carton(i,t,e,{size:n=1}){let s=Z("#a5825a"),r=n;Et(t,e,-.24*r,.24*r,-.18*r,.18*r,0,.4*r,s);for(let a of[-1,1])t.face([e(-.24*r,a*.18*r,.4*r),e(.24*r,a*.18*r,.4*r),e(.24*r,a*.3*r,.5*r),e(-.24*r,a*.3*r,.5*r)],mt("#a5825a","#d9bd92",.35))},porchlight(i,t,e,{high:n=2.7}){let s=Z("#d9d6c8"),r=n;t.tube([e(0,0,r),e(0,.1,r)],[.05,.05],Z("#7a3b30"),8),t.tube([e(0,.08,r),e(0,.12,r),e(0,.2,r),e(0,.26,r),e(0,.285,r)],[.06,.1,.115,.08,.01],Z("#efeee6"),10);for(let a=0;a<6;a++){let o=a/6*It,c=l=>e(Math.cos(o)*.125*Math.sin(l),.2-Math.cos(l)*.1,r+Math.sin(o)*.125*Math.sin(l));t.tube([c(.7),c(1.5),c(2.4),c(3.1)],[.007,.007,.007,.007],s,3)}},shrine(i,t,e,n,s){let r=(o=.5)=>mt("#5e6058","#8f8d82",o),a=(o,c,l,h,u)=>Et(t,e,-o,o,-c,c,l,h,r(u),1);a(.62,.55,0,.3,.1),a(.5,.43,.3,.56,.25),a(.36,.32,.56,.66,.6),a(.3,.27,.66,.78,.35),a(.24,.21,.78,1.2,.7),Et(t,e,-.12,.12,.205,.215,.84,1.14,Z("#35352f")),a(.3,.27,1.2,1.27,.5);for(let o of[-1,1])t.face([e(-.46,o*.4,1.27),e(.46,o*.4,1.27),e(.36,0,1.62),e(-.36,0,1.62)],r(.3));for(let o of[-1,1])t.face([e(o*.46,-.4,1.27),e(o*.46,.4,1.27),e(o*.36,0,1.62)],r(.55));t.face([e(-.46,-.4,1.27),e(.46,-.4,1.27),e(.46,.4,1.27),e(-.46,.4,1.27)],r(0)),Et(t,e,-.4,.4,-.06,.06,1.6,1.72,r(.6));for(let o of[-1,1])t.tube([e(o*.3,0,1.7),e(o*.38,0,1.82),e(o*.44,0,1.96)],[.05,.045,.02],r(.75),5),t.tube([e(o*.12,0,1.7),e(o*.12,0,1.84)],[.045,.045],r(.65),6);Et(t,e,-.4,.4,.72,1.02,0,.09,r(.5))},statue(i,t,e,n,s){let r=Z("#a9a48f"),a=c=>Zc(t,c.x,c.y,c.z,.115,.1,.11,r,()=>.02),o=(c,l,h,u)=>Zc(t,c.x,c.y,c.z,l,h,u,r,()=>.02);t.tube([e(0,0,0),e(0,0,.1),e(0,0,.12)],[.17,.15,.12],Z("#7b776a"),10),o(e(0,0,.24),.13,.15,.13);for(let c of[-1,1])o(e(c*.07,.09,.15),.045,.05,.06),t.tube([e(c*.075,-.01,.52),e(c*.1,-.01,.6)],[.045,.008],r,5);o(e(0,.02,.44),.155,.125,.14),a(e(0,.1,.41));for(let c of[-1,1])Es(t,(l,h,u)=>e(l,.158,u+h),c*.055,0,.475,.016,Z("#3d3b34"),8)},stones(i,t,e,{long:n=3,wide:s=2},r){let a=Math.round((n+s)*2/.34);for(let o=0;o<a;o++){let c=o/a*It,l=Math.cos(c)*s/2*(.94+r()*.1),h=Math.sin(c)*n/2*(.94+r()*.1),u=e(l,h,.05),f=.12+r()*.1;Zc(t,u.x,u.y,u.z,f,.09+r()*.07,f*(.8+r()*.5),mt("#54524a","#8a877b",r()),r)}for(let o=0;o<n*s*46;o++){let c=r()*It,l=Math.sqrt(r())*.46,h=e(Math.cos(c)*l*s,Math.sin(c)*l*n,.012+r()*.05);i.dot.add(Ne(h.x,h.y,h.z,(r()-.5)*.9,r()*It,(r()-.5)*.9,.075+r()*.06),mt("#5d4334","#a9805c",r()))}for(let o=0;o<n*s*3;o++){let c=r()*It,l=Math.sqrt(r())*.42,h=e(Math.cos(c)*l*s,Math.sin(c)*l*n,0);i.straw.add(Ne(h.x,h.y,h.z,(r()-.5)*2.4,r()*It,(r()-.5)*2,.25+r()*.25),mt("#6b5442","#9a8063",r()))}},laundry(i,t,e,{long:n=2.8}){let s=e(0,0,0),r=i.at(s.x,-s.z).get("steel"),a=Z("#a9adad"),o=Z("#8f8b80"),c=n/2-.45;for(let l of[-c,c]){for(let h=0;h<4;h++){let u=[[-1,-1],[1,-1],[1,1],[-1,1]],[f,p]=u[h],[g,x]=u[(h+1)%4];t.face([e(f*.27,l+p*.2,0),e(g*.27,l+x*.2,0),e(g*.15,l+x*.11,.12),e(f*.15,l+p*.11,.12)],o)}Et(t,e,-.15,.15,l-.11,l+.11,.11,.12,o),r.tube([e(-.03,l,.1),e(-.03,l,1.22),e(-.09,l,1.33),e(-.22,l,1.38),e(-.46,l,1.39)],[.022,.022,.022,.022,.022],a,7),r.tube([e(.03,l,.1),e(.03,l,1.48),e(.09,l,1.59),e(.22,l,1.64),e(.5,l,1.65)],[.022,.022,.022,.022,.022],a,7)}for(let[l,h,u,f]of[[-.4,1.425,a,0],[.2,1.685,a,.1],[.44,1.69,Z("#8a6b57"),-.15]])r.tube([e(l,-n/2+f,h),e(l,n/2+f,h)],[.017,.017],u,6)},coldroom(i,t,e,{wide:n=2.7,long:s=1.8,high:r=2}){let a=n/2,o=s/2,c=Z("#bdb5a0"),l=Z("#cfc9b7"),h=Z("#9b9382"),u=Z("#b9bcbd"),f=Z("#4b4e4c");Et(t,e,-a,a,-o,o,.04,r,c),Et(t,e,-a-.015,a+.015,-o-.015,o+.015,r-.05,r,l),Et(t,e,-a-.01,a+.01,-o-.01,o+.01,0,.07,h);for(let d of[-1,1])for(let m=1;m<Math.round(n/.9);m++){let _=-a+m*n/Math.round(n/.9);Et(t,e,_-.006,_+.006,d*o-.006,d*o+.006,.07,r-.05,h)}for(let d of[-1,1])for(let m=1;m<Math.round(s/.9);m++){let _=-o+m*s/Math.round(s/.9);Et(t,e,d*a-.006,d*a+.006,_-.006,_+.006,.07,r-.05,h)}let p=-.08*n,g=.42;Et(t,e,p-g-.05,p+g+.05,o,o+.015,.05,r-.14,h),Et(t,e,p-g,p+g,o,o+.055,.1,r-.18,Z("#c8c0ab")),Et(t,e,p+g-.02,p+g+.05,o+.05,o+.09,r*.47,r*.47+.07,u),Et(t,e,p+g-.22,p+g+.02,o+.09,o+.115,r*.47+.015,r*.47+.055,u);for(let d of[.4,r-.5])Et(t,e,p-g-.07,p-g+.05,o+.04,o+.075,d,d+.1,u);let x=p+g+.24;Et(t,e,x-.07,x+.07,o,o+.05,r*.7,r*.7+.24,f),Et(t,e,x-.045,x+.045,o+.05,o+.054,r*.7+.15,r*.7+.2,Z("#e0402f")),Et(t,e,x-.07,x+.07,o,o+.006,r*.7-.17,r*.7-.05,Z("#ece8dc")),Et(t,e,a*.35,a*.85,-o*.55,o*.05,r,r+.36,f);for(let d=0;d<6;d++)Et(t,e,a*.36,a*.84,o*.05,o*.05+.012,r+.04+d*.05,r+.06+d*.05,Z("#8b8f8d"));Et(t,e,a*.02,a*.28,-o*.5,-o*.1,r,r+.2,Z("#3b3e3d")),t.tube([e(a+.02,o*.2,r-.35),e(a+.1,o*.1,r-.42),e(a+.16,-o*.2,r-.95),e(a+.1,-o*.8,.75)],[.018,.018,.018,.018],Z("#8c7a58"),5)},tyres(i,t,e,{long:n=2},s){let r=Z("#2a2a29"),a=Z("#7b7a74"),o=Z("#34373a"),c=Z("#a5463c"),l=n/2,h=(u,f,p,g,x)=>ts(t,(d,m,_)=>e(u+d*Math.cos(p)-m*Math.sin(p),g+d*Math.sin(p)+m*Math.cos(p),_+f),0,0,.29,.09,x,a);for(let u of[-l,0,l])for(let f of[-.22,.22]){t.tube([e(u,f,0),e(u,f,1.32)],[.018,.018],o,6);for(let p of[.12,.8])Et(t,e,u-.03,u+.03,f-.03,f+.03,p-.03,p+.03,c)}for(let u of[.12,.8])for(let f of[-.22,.22])t.tube([e(-l,f,u),e(l,f,u)],[.018,.018],o,6);for(let u of[.13,.81])for(let f=0;f<Math.floor(n/.3);f++)(u<.5||f%4!==3)&&h(-l+.18+f*.29,u,(s()-.5)*.16,0,mt("#242423","#3d3b38",s()));for(let u=0;u<4;u++)h(-l-.26-u*.21,0,.1*u,.05,mt("#5e5a56","#8a827b",s()))},icebox(i,t,e){let n=Z("#e6e6e0");Et(t,e,-.27,.27,-.28,.28,0,1.3,n),Et(t,e,-.265,.265,.28,.31,.03,.74,n),Et(t,e,-.265,.265,.28,.31,.77,1.28,n);for(let s of[.6,.84])Et(t,e,.18,.22,.31,.335,s,s+.12,Z("#a8aaa6"));Et(t,e,-.24,.22,-.2,.18,1.3,1.56,Z("#d4d5cf")),Et(t,e,-.22,.06,.18,.185,1.33,1.53,Z("#2b2e30"))},worktable(i,t,e,{long:n=1.8},s){let r=Z("#b08e63"),a=n/2;Et(t,e,-.45,.45,-a,a,.7,.725,Z("#8c7259"));for(let o of[-.38,.38])t.face([e(o,-a,.62),e(o,a,.62),e(o,a,.7),e(o,-a,.7)],r);for(let o of[-.38,.38])for(let c of[-a+.08,a-.08])Et(t,e,o-.045,o+.045,c-.045,c+.045,0,.7,r);for(let o=0;o<6;o++){let c=(s()-.5)*.6,l=(o/5-.5)*(n-.4),h=.07+s()*.1;Et(t,e,c-h,c+h,l-h*1.2,l+h*1.2,.725,.75+s()*.1,Z(["#c9a878","#dfe3e0","#2f5f9c","#d8b43a","#e2ddd0","#8fa27b"][o]))}},dried(i,t,e,{high:n=3,n:s=80},r){for(let a=0;a<s;a++){let o=r()*It,c=Math.sqrt(r())*.62,l=Math.cos(o)*c*1.4,h=Math.sin(o)*c,u=.45+r()*.75,f=(r()-.5)*.3;t.tube([e(l*.6,h*.6,n),e(l,h,n-u*.5),e(l+f,h+f*.6,n-u)],[.004,.004,.009],mt("#6f6245","#a3956e",r()),3)}},striplight(i,t,e,{high:n=2.6,long:s=1.25}){let r=s/2;Et(t,e,-.06,.06,-r,r,n,n+.05,Z("#d9dad2")),t.tube([e(0,-r+.04,n-.02),e(0,r-.04,n-.02)],[.016,.016],Z("#f4f4ec"),6);for(let a of[-r+.1,r-.1])t.tube([e(0,a,n+.05),e(0,a,n+.45)],[.006,.006],Z("#6d6a62"),3)},window(i,t,e,{wide:n=1.4,high:s=.95,tall:r=.95}){let a=e(0,0,0),o=i.at(a.x,-a.z).get("tarp"),c=n/2,l=r||.95,h=Z("#a9a294");o.face([e(-c,.012,s),e(c,.012,s),e(c,.012,s+l),e(-c,.012,s+l)],Z("#dbe5e8")),o.face([e(c,.012,s),e(-c,.012,s),e(-c,.012,s+l),e(c,.012,s+l)],Z("#dbe5e8"));for(let u of[-c,0,c])Et(t,e,u-.025,u+.025,0,.05,s-.03,s+l+.03,h);for(let u of[s-.05,s+l])Et(t,e,-c-.03,c+.03,0,.06,u,u+.05,h)},deck(i,t,e,{long:n=1.6},s){for(let r=0;r<7;r++){let a=-.36+r*.105;Et(t,e,a,a+.09,-n/2,n/2,.4,.44,mt("#6e685e","#938c80",s()))}for(let r of[-n/2+.18,n/2-.18]){Et(t,e,-.34,.34,r-.04,r+.04,.32,.4,Z("#5d574d"));for(let a of[-.28,.28])Et(t,e,a-.05,a+.05,r-.05,r+.05,0,.34,Z("#5d574d"))}},niwaki(i,t,e,{high:n=3.6,color:s="dark"},r){let a=s==="gold",o=a?{lo:"#75823f",hi:"#c2b95c",dark:"#565f38"}:{lo:"#3d4d3c",hi:"#6f8258",dark:"#333f33"},c=Z("#6b5b4c"),l=u=>e(.22*Math.sin(u*4+n),.16*Math.cos(u*5),u*n*.86);t.tube(Array.from({length:7},(u,f)=>l(f/6)),u=>.13*(1-.6*u),c,7);let h=[[0,0,1,.62],...Array.from({length:6},(u,f)=>{let p=.4+f*.09,g=f*2.4+n;return[Math.cos(g)*(1.25-p*.55),Math.sin(g)*(1.25-p*.55),p,.6-.18*p+r()*.12]})];for(let[u,f,p,g]of h){let x=e(u,f,p*n*.95);if(u||f){let d=l(ye(p-.12,0,1));t.tube([d,X(Mt(d.x,x.x,.5),Mt(d.y,x.y,.35),Mt(d.z,x.z,.5)),x],[.06,.05,.03],c,5)}i.crown(t,x.x,x.y+.08,x.z,g,g*.42,g,r,{...o,needle:!0,size:a?.13:.11,many:75})}},camellia(i,t,e,{high:n=2.8,wide:s=1.1},r){let a=e(0,0,n*.56);t.tube([e(0,0,0),a],[.07,.05],Z("#6f6355"),6),i.crown(t,a.x,a.y,a.z,s,n*.46,s,r,{lo:"#36463a",hi:"#667a57",size:.12,many:48}),i.specks(a.x,a.y,a.z,s,n*.46,s,i.month<5||i.month>10?22:0,.09,["#b3202c","#e0485a"],r,-.35)},citrus(i,t,e,{high:n=2.2,wide:s=1},r){let a=e(0,0,n*.54);t.tube([e(0,0,0),a],[.06,.045],Z("#6f6355"),6),i.crown(t,a.x,a.y,a.z,s,n*.46,s,r,{lo:"#46603c",hi:"#86a05c",size:.12,many:46}),i.specks(a.x,a.y-.1,a.z,s,n*.42,s,i.month<3||i.month>9?18:0,.1,["#ee8a1c","#f6a93a"],r,-.35)},evergreen(i,t,e,{high:n=5,wide:s=1.8},r){t.tube([e(0,0,0),e(.1,0,n*.5)],[.14,.09],Z("#5d5145"),7);for(let[a,o,c,l]of[[0,0,.66,.86],[.5,.3,.48,.8],[-.5,-.2,.52,.78],[.1,-.5,.42,.7]]){let h=e(a*s*.7,o*s*.7,c*n);i.crown(t,h.x,h.y,h.z,s*l*.8,n*.3*l*1.1,s*l*.8,r,{lo:"#33433a",hi:"#617556",size:.17,many:24})}},bush(i,t,e,{high:n=.9,wide:s=.8,long:r=0,color:a="#5e7d3c"},o){let c=e(0,0,n*.42),l=e(1,0,0).sub(e(0,0,0)),h=r?Math.max(1,Math.round(r/s/1.1)):1;for(let u=0;u<h;u++){let f=h>1?(u/(h-1)-.5)*(r-s*1.6):0,p=mt(a,"#34382f",.5),g=mt(a,"#c9c795",.16);i.crown(t,c.x+l.x*f,c.y,c.z+l.z*f,s*(.95+o()*.1),n*.58*(.92+o()*.16),s*.95,o,{lo:"#"+p.getHexString(),hi:"#"+g.getHexString(),size:.078,many:84})}},mahonia(i,t,e,{high:n=1.6},s){for(let r=0;r<7;r++){let a=r*2.4,o=.15+s()*.45,c=e(Math.cos(a)*o,Math.sin(a)*o,n*(.5+s()*.42));if(t.tube([e(Math.cos(a)*o*.3,Math.sin(a)*o*.3,0),c],[.025,.018],Z("#7b6a50"),4),i.crown(t,c.x,c.y-.12,c.z,.42,.34,.42,s,{lo:"#415a44",hi:"#86a067",size:.17,many:34}),i.month<4||i.month>10)for(let l=0;l<7;l++){let h=l*.9;for(let u=0;u<7;u++)i.dot.add(Ne(c.x+Math.cos(h)*(.05+u*.03),c.y+.2+u*.035,c.z+Math.sin(h)*(.05+u*.03),s()*3,s()*It,s()*3,.055),mt("#e3c21e","#f3e068",s()))}}},bare(i,t,e,{high:n=4,wide:s=1,color:r="#6a5d52"},a){let o=e(0,0,0),c=i.month;i.bare(t,o.x,o.z,n,a,{colour:r,wide:s,depth:n>3?4:3,leaves:c>3&&c<11?["#4c7a34","#93b552"]:c===11?["#c0672a","#dba23c"]:null})},fern(i,t,e,{high:n=1.6},s){for(let r=0;r<26;r++){let a=e((s()-.5)*1.1,(s()-.5)*1.1,-.02);i.straw.add(Ne(a.x,a.y,a.z,(s()-.5)*.3,s()*It,(s()-.5)*.3,n*(.7+s()*.4)),mt("#7f9a3a","#d0a83e",s()))}}},Id={concrete:["#c3bcae",0,()=>"#a9a398"],leaf:["#9c7d62",.1],lawn:["#cdb78c",.25,i=>i>4&&i<11?"#93a066":"#b5a68e"],moss:["#a6a588",.5],gravel:["#ded7c8",0],soil:["#d9c6ae",0],green:["#a3aa90",.8],leafy:["#97a492",1]};function Ld(i,t,e,n){if(!t?.length)return[];Pd(e);let s=new Gh(i,e,n),r=[];if(t.forEach((a,o)=>{if(a.kind==="patch"&&a.tone==="puddle"){let x=an(a.ring).at(0,0),d=a.ring.length,m=gn(Array.from({length:d*7},(_,v)=>{let M=Math.floor(v/7),S=v%7/7,[b,y,w,R]=[-1,0,1,2].map(L=>a.ring[(M+L+d)%d]),E=L=>.5*(2*y[L]+(w[L]-b[L])*S+(2*b[L]-5*y[L]+4*w[L]-R[L])*S*S+(3*y[L]-b[L]-3*w[L]+R[L])*S*S*S),A=.86+.3*Pa(v*.6+3,d);return[0,1].map(L=>x[L]+(E(L)-x[L])*A)}),-.008,e.mud,1);m.renderOrder=2,i.add(m);return}if(a.kind==="patch"){let[x,d,m]=Id[a.tone]||Id.soil,_=gn(a.ring,-.034+o*.0012,e.soil(d,x),.3);m&&_.material.color.set(m(n)),_.material.polygonOffset=!0,_.material.polygonOffsetFactor=_.material.polygonOffsetUnits=-.5,i.add(_);return}if(a.kind==="hedge"){let{high:x=.85,wide:d=.9,color:m="#5c7440"}=a,_=Ce(900+o*13),v=mt(m,"#34402f",.5),M=mt(m,"#a3a869",.36);a.line.slice(1).forEach(([S,b],y)=>{let[w,R]=a.line[y],E=Math.hypot(S-w,b-R),A=ye(Math.round(E/Math.max(.8,d*.7)),1,200);for(let L=0;L<A;L++){let P=(L+.5)/A,T=Mt(w,S,P)+(_()-.5)*.16,N=Mt(R,b,P)+(_()-.5)*.16,U=.88+_()*.26;s.crown(s.at(T,N).get("plain"),T,x*.44*U,-N,d*.56*U,x*.54*U,d*.56*U,_,{lo:"#"+v.getHexString(),hi:"#"+M.getHexString(),size:.088,many:Math.min(32,64/(d*d+x*x)),few:5})}});return}if(a.kind==="fence"){let{high:x=1.6,color:d="#cfd2d0"}=a;a.line.slice(1).forEach((m,_)=>{let v=a.line[_],M=$c(v,m),S=s.at(...v),b=Z(d);qe(S.get("siding"),M,0,M.l,.05,x,0,b,1.6);for(let y=0;y<=M.l+.01;y+=M.l/ye(Math.round(M.l/2),1,300))Ae(S.get("plain"),M,y-.03,y+.03,0,x+.04,-.03,.03,Z("#a7aaa8"));Ae(S.get("plain"),M,0,M.l,x-.03,x+.04,-.03,.03,Z("#a7aaa8"))});return}if(a.kind==="canopy"){let{high:x=2.4,tall:d=2.9,color:m="#c9ccca",turn:_=0,n:v=1}=a,M=[Math.sin(_*Ts),Math.cos(_*Ts)],S=a.ring.map(([P,T])=>P*M[0]+T*M[1]),b=Math.min(...S),y=Math.max(...S),w=P=>Mt(d||x,x,(S[P]-b)/(y-b||1)),R=s.at(...a.ring[0]),E=Z(v?"#5a4c40":"#8b9092"),A=a.ring.map(([P,T],N)=>X(P,w(N),-T)),L=a.ring.map(([P,T],N)=>X(P,w(N)-.09,-T));R.get("siding").face(A,Z(m)),R.get("plain").face(L,E),a.ring.forEach((P,T)=>{let N=(T+1)%a.ring.length;if(R.get("plain").face([L[T],L[N],A[N],A[T]],E),!v||(S[T]+S[N])/2<Mt(b,y,.8))return;let U=a.ring[N],F=Math.hypot(U[0]-P[0],U[1]-P[1]),B=v>1?Math.round(v):ye(Math.round(F/3.4),1,40);for(let D=0;D<=B;D++){let O=Mt(.03,.97,D/B),k=Mt(P[0],U[0],O)-M[0]*.35,G=Mt(P[1],U[1],O)-M[1]*.35;R.get("plain").tube([X(k,0,-G),X(k,x-.05,-G)],[.075,.07],Z("#8d857b"),6)}});return}if(a.kind==="wire"){let x=Z("#a7a9a6"),d=11,m=a.line.map(([_,v],M)=>{let[S,b]=a.line[M+1]?[a.line[M],a.line[M+1]]:[a.line[M-1]||[_-1,v],a.line[M]],y=Math.hypot(b[0]-S[0],b[1]-S[1])||1,w=[-(b[1]-S[1])/y,(b[0]-S[0])/y],R=s.at(_,v).get("plain"),E=(A,L)=>X(_+w[0]*A,L,-(v+w[1]*A));R.tube([E(0,0),E(0,d)],[.17,.11],x,8);for(let A of[d-.5,d-1.5])R.tube([E(-.9,A),E(.9,A)],[.05,.05],Z("#7d8280"),4);return M%2&&R.tube([E(.42,d-3.1),E(.42,d-2.2)],[.24,.24],Z("#b9bdbb"),10),[E(-.8,d-.45),E(0,d-.45),E(.8,d-.45),E(-.7,d-1.45),E(.7,d-1.45),E(.1,d-3.6),E(.1,d-4.2)]});m.slice(1).forEach((_,v)=>_.forEach((M,S)=>{let b=m[v][S],y=10,w=b.distanceTo(M)*.022;for(let R=0;R<y;R++)for(let E of[R/y,(R+1)/y])r.push(Mt(b.x,M.x,E),Mt(b.y,M.y,E)-w*4*E*(1-E),Mt(b.z,M.z,E))}));return}let c=I_[a.kind];if(!c)return;let[l,h]=a.at,u=(a.turn||0)*Ts,f=Math.sin(u),p=Math.cos(u),g=(x,d,m)=>X(l+d*f+x*p,m,-(h+d*p-x*f));c(s,s.at(l,h).get("plain"),g,a,Ce(1e3+o*37+Math.round(l*10)))}),r.length){let a=new $e;a.setAttribute("position",new Ge(new Float32Array(r),3));let o=new fi(a,e.cable);o.frustumCulled=!1,i.add(o)}return s.done()}var Kn=X(0,1,0),un=(i,t)=>i.clone().multiplyScalar(t),An=(i,t,e,n,s,r,a=1)=>{let o=[i.clone()],c=i.clone();for(let l=0;l<r;l++){let h=e+(n-e)*Math.pow((l+.5)/r,a);c.add(X(Math.sin(h)*Math.cos(t),Math.cos(h),Math.sin(h)*Math.sin(t)).multiplyScalar(s/r)),o.push(c.clone())}return o},Wh=(i,t,e=.5)=>n=>(i+(1-i)*At(.02,t,n))*Math.pow(Math.max(0,1-Math.pow(Math.max(0,(n-t)/(1.0001-t)),2.4)),e);function es(i,t,e,n,s,r,{rib:a=null,cup:o=.2,cols:c=1,wave:l=0,seed:h=0,soft:u=.3,ts:f=null}={}){let p=t.length-1,g=X(-Math.sin(e),0,Math.cos(e)),x=i.p.length/3,d=c===2?[-1,0,1]:[-1,1],m=d.length;t.forEach((_,v)=>{let M=f?f[v]:v/p,S=t[Math.min(v+1,p)].clone().sub(t[Math.max(v-1,0)]).normalize(),b=g.clone().cross(S),y=n(M)*(1+l*.45*Math.sin(M*23+h*2)),w=s.clone().lerp(r,At(0,.6,M));d.forEach(R=>i.vertex(_.clone().addScaledVector(g,R*y).addScaledVector(b,Math.abs(R)*y*(o+l*Math.sin(M*9+h+R*1.7))),b.clone().addScaledVector(g,-R*(o+.12)).lerp(Kn,u).normalize(),0,0,R||!a?w:w.clone().lerp(a,.42*(1-M*.6))))});for(let _=0;_<p;_++)for(let v=0;v<m-1;v++){let M=x+_*m+v;i.i.push(M,M+1,M+m,M+m,M+1,M+m+1)}}function Xh(i,t,e,{n,L:s,W:r,tilt:a,prof:o,colors:c,rib:l,cup:h=.25,wave:u=.1,bend:f=1.3,y:p=0,foot:g=.03,inner:x=.7,fade:d=null}){let m=e?e>1?.45:.75:1,_=Math.max(3,Math.round(n*m)),v=e?e>1?1.55:1.18:1;for(let M=0;M<_;M++){let S=M/Math.max(1,_-1),b=M*2.4+(t()-.5)*.44,y=s*(1-(1-x)*S)*(.92+t()*.14),w=a[0]+(a[1]-a[0])*S+(t()-.5)*.12,R=si(t,c).lerp(Se(c[1]),S*.55);d&&S<d[1]&&R.lerp(Se(d[0]),.3+t()*.5);let E=X(Math.cos(b)*g,p,Math.sin(b)*g),A=un(R,Mt(.4,.72,S)),L=e?null:An(E,b,w*.55,w*f,y,20,1.2),P=L?Dd.map(T=>L[Math.round(T*20)]):An(E,b,w*.55,w*f,y,e>1?2:3,1.2);es(i,P,b,T=>y*r*v*(e>1?[.35,1,.12][Math.round(T*2)]:o(T)),l?A.lerp(Se(l),.16):A,R,{rib:l&&!e?Se(l):null,cup:h,cols:e?1:2,wave:e?0:u,seed:t()*9,ts:e?null:Dd})}}var Dd=[0,.2,.4,.55,.7,.8,.9,.95,1],Se=i=>i.isColor?i.clone():mt(i,i,0);function dr(i,t,e,n,s=X(0,0,0),r=null){let a=i.p.length/3,o=t.length-1;t.forEach(([c,l],h)=>{let[u,f]=t[Math.max(0,h-1)],[p,g]=t[Math.min(o,h+1)],x=Math.hypot(p-u,g-f)||1,d=(g-f)/x,m=-(p-u)/x;for(let _=0;_<=e;_++){let v=_/e*It,M=X(Math.cos(v)*c,l,Math.sin(v)*c),S=X(Math.cos(v)*d,m,Math.sin(v)*d);r&&(M.applyAxisAngle(r[0],r[1]),S.applyAxisAngle(r[0],r[1])),i.vertex(M.add(s),S,0,0,n(h/o,v))}});for(let c=0;c<o;c++)for(let l=0;l<e;l++){let h=a+c*(e+1)+l,u=h+e+1;i.i.push(h,u,h+1,h+1,u,u+1)}}var pr=(i,t,e,n,s,r)=>{let a=r?r>1?3:4:6;dr(i,Array.from({length:a+1},(o,c)=>[t*Math.sin(Math.PI*c/a),-t*e*Math.cos(Math.PI*c/a)]),r?r>1?5:7:10,s,n)};function qh(i,t,e,n,s,r,a,o,{span:c=1.25,low:l=2.5,high:h=.1,off:u=.03}={}){let f=i.p.length/3,p=4;for(let g=0;g<=p;g++)for(let x=0;x<=p;x++){let d=g/p,m=x/p*2-1,_=l+(h-l)*d,v=c*(.5+.5*At(0,.4,d))*(1-.3*At(.75,1,d))/Math.pow(Math.max(.42,Math.sin(_)),.6),M=Math.max(Math.abs(m),At(.55,1,d)),S=e*(1+u+.1*M*M*M),b=r+m*v,y=X(Math.sin(_)*Math.cos(b),Math.cos(_)*n,Math.sin(_)*Math.sin(b));i.vertex(X(y.x*S,s+y.y*S,y.z*S),y.clone().addScaledVector(X(-Math.sin(b),0,Math.cos(b)),-m*.35).normalize(),0,0,a.clone().lerp(o,m===0?.42*(1-d*.5):.22*M).multiplyScalar(Mt(.62,1,At(0,.55,d))))}for(let g=0;g<p;g++)for(let x=0;x<p;x++){let d=f+g*(p+1)+x;i.i.push(d,d+1,d+p+1,d+p+1,d+1,d+p+2)}}function fr(i,t,e,n,s,r,a,o,c=.2,l=Kn,h=!1){let u=i.p.length/3,f=t.clone().addScaledVector(e,s*.42),p=n.clone().multiplyScalar(.35);if(h){i.vertex(t,l,0,0,a);for(let g of[1,-1])for(let[x,d]of[[.3,.92],[.68,.8]])i.vertex(t.clone().addScaledVector(e,s*x).addScaledVector(n,r*d*g).addScaledVector(Kn,-c*s*x*x),l.clone().addScaledVector(p,g).normalize(),0,0,o);i.vertex(t.clone().addScaledVector(e,s).addScaledVector(Kn,-c*s),l,0,0,o),i.i.push(u,u+1,u+3,u+1,u+2,u+3,u+3,u+2,u+4,u+2,u+5,u+4);return}i.vertex(t,l,0,0,a),i.vertex(f.clone().addScaledVector(n,r),l.clone().add(p).normalize(),0,0,o),i.vertex(t.clone().addScaledVector(e,s).addScaledVector(Kn,-c*s),l,0,0,o),i.vertex(f.clone().addScaledVector(n,-r),l.clone().sub(p).normalize(),0,0,o),i.i.push(u,u+1,u+2,u,u+2,u+3)}function Yh(i,t,e,{pairs:n,size:s,slim:r=.42,start:a=.3,tip:o=1.4,thick:c=.003,c:l,stalk:h,droop:u=.25,ends:f=.45,tube:p=!0}){let g=e.length-1,x=e.slice(1).reduce((m,_,v)=>m+_.distanceTo(e[v]),0),d=un(l,.62);p&&i.tube(e,m=>c*(1-.65*m),m=>h.clone().lerp(l,m*.5),3);for(let m=0;m<=n;m++){let _=m===n,v=_?.97:a+(1-a)*(m+.3)/n,M=Math.min(g-1,Math.floor(v*g)),S=e[M].clone().lerp(e[M+1],v*g-M),b=e[M+1].clone().sub(e[M]).normalize(),y=b.clone().cross(Kn);y.length()<.05&&y.set(1,0,0),y.normalize();let w=y.clone().cross(b).normalize().lerp(Kn,.35).normalize(),R=x*s*(_?o:f+(1-f)*Math.sin(Math.PI*(.25+.6*m/Math.max(1,n-1))))*(.88+t()*.22);for(let E of _?[0]:[-1,1]){let A=b.clone().multiplyScalar(E?.5:1).addScaledVector(y,E).addScaledVector(Kn,(t()-.4)*.2).normalize();fr(i,S,A,A.clone().cross(w).normalize(),R,R*r,d,l.clone().lerp(Se("#9dbd68"),t()*.3),u,w,!0)}}}function Nd(i,t,e,n,s,r,a,o,c,l=.3,h=2){let u=X(Math.cos(e)*Math.cos(n),-Math.sin(n),Math.sin(e)*Math.cos(n)),f=X(-Math.sin(e),0,Math.cos(e)),p=f.clone().cross(u),g=i.p.length/3,x=(d,m,_)=>{let v=-l*Math.max(0,d)*Math.max(0,d)+.12*m*m-.1*Math.max(0,-d),M=p.clone().addScaledVector(u,2*l*Math.max(0,d)*.6).addScaledVector(f,-.3*m).lerp(Kn,.2).normalize();i.vertex(t.clone().addScaledVector(u,d*s).addScaledVector(p,v*s).addScaledVector(f,m*s),M,0,0,_)};x(0,0,c);for(let d=1;d<=h;d++)for(let m=0;m<a;m++){let _=m/a*It,v=_<Math.PI?_:_-It,M=r(v)*d/h,S=m%2?0:.12;x(Math.cos(v)*M,Math.sin(v)*M,c.clone().lerp(o,ye(.35+d/h*.65-S*2,0,1)))}for(let d=0;d<a;d++)i.i.push(g,g+1+d,g+1+(d+1)%a);for(let d=0;d<h-1;d++)for(let m=0;m<a;m++){let _=g+1+d*a+m,v=g+1+d*a+(m+1)%a;i.i.push(_,_+a,v,v,_+a,v+a)}}function jc(i,t,e,n,s,r,a=5){let o=t()*It,c=X((t()-.5)*.8,1,(t()-.5)*.8).normalize(),l=X(1,0,0).addScaledVector(c,-c.x).normalize(),h=c.clone().cross(l);for(let u=0;u<a;u++){let f=o+u/a*It,p=l.clone().multiplyScalar(Math.cos(f)).addScaledVector(h,Math.sin(f)),g=l.clone().multiplyScalar(-Math.sin(f)).addScaledVector(h,Math.cos(f)),x=i.p.length/3;i.vertex(e,c,0,0,r),i.vertex(e.clone().addScaledVector(p,n*.7).addScaledVector(g,n*.42),c,0,0,s),i.vertex(e.clone().addScaledVector(p,n),c,0,0,s),i.vertex(e.clone().addScaledVector(p,n*.7).addScaledVector(g,-n*.42),c,0,0,s),i.i.push(x,x+1,x+2,x,x+2,x+3)}}function ur(i,t,{n:e,long:n,wide:s,tall:r,w:a,lean:o,low:c,high:l},h=1){a*=h;for(let u=0;u<e;u++){let f=(t()-.5)*n,p=(t()-.5)*s,g=t()*It,x=Math.cos(g),d=Math.sin(g),m=X(x*.3,1,d*.3).normalize(),_=i.p.length/3,v=r*(.72+t()*.3),M=si(t,l);i.vertex(X(f-d*a,0,p+x*a),m,0,0,c),i.vertex(X(f+d*a,0,p-x*a),m,0,0,c),i.vertex(X(f+x*o,v,p+d*o),m,0,0,M),i.i.push(_,_+1,_+2)}}var Da=(i,t)=>dr(i,[[t,-.004],[t*.8,.008],[0,.012]],8,()=>mt("#6b5541","#6b5541",0)),Jt=(i,t)=>i[t],Hn=(i,t,e)=>n=>e*(1-At(i,t,Math.abs(n))),P_=i=>t=>(t=Math.abs(t),i===0?.23*At(.075,.21,t)-.055*At(.32,.49,t):i===1?.17*At(.075,.21,t)-.055*At(.32,.49,t):i===2?.03+.025*At(.04,.25,t)-.015*At(.35,.5,t):i===3?.255*(1-At(.075,.43,t)):.36*(1-At(.075,.43,t)));function L_(i,t,e,n){let s=Jt([.165,.34,.42,.47,.52],e),r=Jt([.0026,.005,.0075,.01,.0118],e),a=Jt([2,4,5,6,6],e),o=Jt([.02,.035,.04,.045,.055],e),c=t()*It;n||i.tube([X(0,-.02,0),X(0,o*1.2,0)],()=>r*1.05,l=>mt("#e3e8c4","#9dbb7e",l),5);for(let l=0;l<a;l++){let h=l/Math.max(1,a-1),u=c+(l%2?0:Math.PI)+(t()-.5)*.8,f=(s-o)*(.8+.28*Math.sin(h*2.4))*(.92+t()*.16),p=(.52-.36*h)*(.8+t()*.4),g=mt("#4a8655","#5f9c74",t()),x=un(mt("#a8c088","#4f8c66",.55),n?.52:.66),d=g.clone().lerp(Se("#86b070"),n?.15:.4).multiplyScalar(n?.88:1),m=e>1&&t()<.2?.55:0;n?ri(i,u,f*Math.cos(p*.8)+o,f*Math.sin(p)*1.05,r*1.5,0,0,m*.3,x,d,2):i.tube(An(X(Math.cos(u)*r*.3,o*(.6+.4*h),Math.sin(u)*r*.3),u,p*.35,p*1.25+m,f,4,1.5),[r*.72,r*1.05,r*1.02,r*.72,r*.06],_=>_<.5?x.clone().lerp(g,_*2):g.clone().lerp(d,_*2-1),3)}}function D_(i,t,e,n){let s=Jt([.032,.125,.25,.39,.44],e),r=Jt([2,3,6,9,10],e);if(!e){for(let o of[0,Math.PI])ri(i,o+.2,.012,s,.003,0,0,0,Se("#6da23d"),Se("#8fbf58"),1);return}!n&&e>2&&dr(i,[[.018,-.01],[.016,.012],[.006,.022]],6,o=>mt("#e58a3c","#8aa04a",o));let a=n?Math.round(r*1.5):r;for(let o=0;o<a;o++){let c=o/Math.max(1,a-1),l=o*2.4+(t()-.5)*.6,h=.88-.62*c+(t()-.5)*.16,u=s*(.78+.26*Math.sin(c*2.6))*(.9+t()*.18),f=mt("#48852f","#86b651",(n?.12:.18)+.5*c*t()+t()*.2),p=un(f,n?.6:.5),g=An(X(0,0,0),l,h*.35,h*1.7+.15,u,n?2:4,1.3);if(es(i,g,l,x=>n?u*[.015,.075,.01][Math.round(x*2)]:.0022*(1-x*.6),p,f,{cup:.1}),!n)for(let x=0;x<5;x++){let d=.38+x*.145,m=Math.min(3,Math.floor(d*4)),_=g[m].clone().lerp(g[m+1],d*4-m),v=g[m+1].clone().sub(g[m]).normalize(),M=X(-Math.sin(l),0,Math.cos(l)),S=u*.26*Math.pow(Math.sin(Math.PI*(.24+.15*x)),.8);for(let b of[-1,1]){let y=v.clone().multiplyScalar(.6).addScaledVector(M,b*.85).addScaledVector(Kn,(t()-.4)*.3).normalize(),w=f.clone().lerp(Se("#93bd5c"),t()*.5);fr(i,_,y,y.clone().cross(Kn).normalize(),S,S*.13,p,w,.12);for(let R of[-.7,.7]){let E=y.clone().addScaledVector(y.clone().cross(Kn).normalize(),R).normalize();fr(i,_.clone().addScaledVector(y,S*.35),E,E.clone().cross(Kn).normalize(),S*.6,S*.1,p,w,.12)}}}}}function N_(i,t,e,n){let s=Jt([.17,.23,.46,.66,.6],e),r=Jt([.0022,.004,.0075,.0095,.008],e),a=Jt([3,4,7,9,8],e),o=Jt([0,0,.014,.034,.043],e),c=e===4&&t()<.8,l=t()*It,h=e===4?.35+t()*.4:e===3?.04:0;n<2&&Da(i,Math.max(.034,o*1.15)),o&&n<2&&pr(i,o,.9,X(0,o*.35,0),(f,p)=>mt("#c79a62","#e6d3aa",At(.4,1,f)*.6+.2*Math.abs(Math.sin(p*5))),n);let u=o?o*1.15:.01;for(let f=0;f<a;f++){let p=f/Math.max(1,a-1),g=(s-u)*(.7+.34*Math.sin(p*2.7))*(.9+t()*.18),x=mt("#4a8138","#5a9163",t()).lerp(Se("#c9b06a"),h*(.5+t()*.6)),d=un(mt("#a9c26c","#5a9163",.6),.7),m=x.clone().lerp(Se("#c3b56e"),e>3?.5:e>2?.2:.12);if(c){let M=l+(t()-.5)*.8,S=An(X(0,u,0),M,.5,1.75,g,4,.5);S.forEach(b=>{b.y=Math.max(b.y,.012+.012*p)}),n?es(i,[S[0],S[2],S[4]],M,b=>r*1.5*(1-b*.8),d,m,{cup:.1}):i.tube(S,[r*.8,r*1,r*.9,r*.6,r*.05],b=>x.clone().lerp(m,b),3);continue}let _=l+(f%2?0:Math.PI)+(t()-.5)*1.5,v=(.72-.55*p)*(e===1?1.25:1);n?ri(i,_,g*Math.cos(v*.8)+u,g*Math.sin(v),r*1.5,0,0,.06,d,m,2):i.tube(An(X(0,u*.8,0),_,v*.4,v*1.35+(t()<.25&&e>1?.8:0),g,4,1.6),[r*.72,r*1.1,r*1,r*.68,r*.05],M=>M<.4?d.clone().lerp(x,M*2.5):x.clone().lerp(m,(M-.4)*1.6),3)}}function U_(i,t,e,n){let s=Jt([0,0,0,.066,.097],e),r=Jt([.1,.2,.3,.31,.31],e),a=Jt([5,9,14,14,13],e);if(Xh(i,t,n,{n:a,L:r,W:.45,tilt:Jt([[1,.35],[1.25,.3],[1.42,.22],[1.55,1],[1.6,1.25]],e),prof:Wh(.3,.56),colors:["#4f8162","#7da67f"],rib:"#d3dfc2",cup:.24,wave:.13,bend:e<3?1.1:1,y:.015,foot:.01+.005*e,inner:e<3?.62:.74,fade:e===4?["#a8a95e",.12]:null}),!s)return;let o=.016+s*.74;if(pr(i,s*.98,.76,X(0,o,0),c=>mt("#658c66","#8db58a",At(.2,.8,c)),n),!n)for(let c=0;c<5;c++)qh(i,t,s,.76,o,c*2.4+(t()-.5)*.4,mt("#77a57a","#94bb90",t()),Se("#c3d8b8"),{off:.02+.014*(5-c),high:-.42+.1*c,low:2.6})}function O_(i,t,e,n){let[s,r]=Jt([[0,0],[0,0],[0,0],[1.5,.078],[1.7,.1]],e),a=Jt([.11,.23,.34,.36,.37],e),o=Jt([5,11,17,16,16],e);if(Xh(i,t,n,{n:o,L:a,W:.31,tilt:Jt([[.95,.3],[1.1,.25],[1.05,.12],[1.18,.34],[1.3,.4]],e),prof:Wh(.42,.66),colors:["#467f34","#7bad50"],rib:"#f1f2df",cup:.3,wave:.2,bend:1.2,y:.01,foot:.006+.0035*e,inner:.7,fade:e===4?["#b4ad62",.16]:null}),!r)return;let c=.01+r*s*.95;if(pr(i,r*.97,s,X(0,c,0),l=>mt("#a7bd7e","#7fa856",At(.2,.9,l)),n),!n)for(let l=0;l<6;l++)qh(i,t,r,s,c,l*2.4+(t()-.5)*.4,mt("#689a46","#8ab463",t()),Se("#d3dcb0"),{span:.95,low:2.75,high:-.3+.12*(l%3),off:.02+.012*(6-l)})}function F_(i,t,e,n){let s=Jt([0,0,0,.062,.084],e),r=Jt([.085,.145,.195,.205,.21],e),a=Jt([5,10,16,14,12],e);if(n<2&&Da(i,.042),Xh(i,t,n,{n:a,L:r,W:.5,tilt:Jt([[1,.3],[1.15,.2],[1.25,.15],[1.4,.7],[1.48,.95]],e),prof:Wh(.25,.66,.42),colors:["#5d9340","#8bb95c"],rib:"#e3ebc3",cup:.26,wave:.34,bend:1.15,y:.008,foot:.004+.002*e,inner:.65}),!s)return;let o=.008+s*.74;if(pr(i,s*.97,.75,X(0,o,0),c=>mt("#b4cc84","#9ac468",c),n),!n)for(let c=0;c<6;c++)qh(i,t,s,.75,o,c*2.4+(t()-.5)*.4,mt("#8bbb54","#b0d27c",t()),Se("#d3e1a8"),{off:.03+.014*(6-c),high:-.25+.12*(c%3),low:2.6})}function B_(i,t,e,n){let s=Jt([.04,.07,.14,.26,.33],e),r=Jt([.12,.26,.44,.53,.55],e),a=Jt([0,0,0,.04,.074],e),o=Jt([5,9,14,15,15],e),c=n?n>1?6:10:o,l=.009+.0035*e;n<2&&i.tube([X(0,-.01,0),X(0,s*.55,0),X(0,s+.02,0)],()=>l,f=>mt("#8fae7d","#a9c49a",f),n?4:6);let h=f=>f<.3?.12+.08*Math.abs(Math.sin(f*22)):.2+.8*At(.3,.55,f)*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(f-.6)/.4001),2.3)))-.19*At(.8,1,f);for(let f=0;f<c;f++){let p=f/Math.max(1,c-1),g=f*2.4+(t()-.5)*.4,x=r*(.8+.25*Math.sin(p*2.6))*(1-(e<3?.3:.42)*p),d=1.15-(e<3?.8:e===3?.5:.32)*p+(t()-.5)*.14,m=mt("#46785f","#6f9a80",t()),_=An(X(Math.cos(g)*.01,s*(.25+.72*p),Math.sin(g)*.01),g,d*.7,d*1.25+.15,x,n?n>1?2:3:6,1.4);es(i,_,g,v=>x*.24*(n>1?[.25,1.35,.2][Math.round(v*2)]:h(v)*(n?1.2:1)),un(mt("#a8bd98","#5b866a",.75),Mt(.5,.85,p)),m,{rib:n?null:Se("#c3d2ba"),cup:.2,cols:n?1:2,wave:n?0:.18,seed:t()*9})}if(!a)return;let u=s+a*.75;if(n)return pr(i,a,.8,X(0,u,0),f=>mt("#33573a","#557f50",f),n);for(let f=0,p=e===4?15:9;f<p;f++){let g=Math.sqrt((f+.5)/p),x=f*2.4,d=g*1.35,m=X(Math.sin(d)*Math.cos(x),Math.cos(d)*.8,Math.sin(d)*Math.sin(x)),_=a*(e===4?.36:.42);dr(i,Array.from({length:5},(v,M)=>[_*Math.sin(Math.PI*M/4)*(1+.1*(M%2)),-_*Math.cos(Math.PI*M/4)]),6,(v,M)=>mt("#3b6643","#6d9763",v*.6+.25*Math.abs(Math.sin(M*3+f))),m.multiplyScalar(a-_*.55).add(X(0,u,0)))}}function z_(i,t,e,n){let s=Jt([.03,.075,.14,.22,.27],e),r=Jt([2,4,7,10,12],e);if(!e){for(let c of[0,Math.PI])ri(i,c+t()*.4,.012,s,.0028,0,0,0,Se("#79b04c"),Se("#9cc76a"),1);return}let a=n?Math.ceil(r*.5):r,o=Jt([0,[1,.3],[1,.2],[.95,.12],[.9,.1]],e);for(let c=0;c<a;c++){let l=c/Math.max(1,a-1),h=c*2.4+(t()-.5)*.44,u=s*(1-.25*l)*(.92+t()*.14),f=o[0]+(o[1]-o[0])*l,p=mt("#3b7a3a","#5f9f4c",t()),g=An(X(0,.003,0),h,f*.55,f*1.35,u,n?2:4,1.2);es(i,g,h,x=>u*.25*(n?[.12,1.05,.25][Math.round(x*2)]:[.07,.09,.85,1,.1][Math.round(x*4)]),un(mt("#8fbf62","#4f9440",.3),Mt(.45,.8,l)),p,{cup:.16})}}function k_(i,t,e,n){let s=Jt([.035,.15,.28,.38,.41],e),r=Jt([2,5,9,14,17],e),a=Jt([0,0,.006,.05,.11],e),o=Jt([0,.003,.009,.028,.04],e);if(!e){for(let l of[0,Math.PI])fr(i,X(0,.012,0),X(Math.cos(l+.3),.35,Math.sin(l+.3)).normalize(),X(-Math.sin(l+.3),0,Math.cos(l+.3)),s,s*.45,Se("#6aa53e"),Se("#92c25c"),.2);return}a>.02&&dr(i,[[o,-.03],[o*.99,a*.55],[o*.88,a*.92],[o*.4,a+.004]],n?n>1?5:7:12,l=>mt("#f0efe2","#a9c67c",At(.35,.95,l)*.75));let c=n?n>1?6:Math.round(r*.65):r;for(let l=0;l<c;l++){let h=l/Math.max(1,c-1),u=l*2.4+(t()-.5)*.5,f=1-.72*h+(t()-.5)*.16,p=s*(.8+.28*Math.sin(h*2.5))*(.9+t()*.16),g=mt("#41803a","#6ba548",t()),x=An(X(Math.cos(u)*o*.3,a,Math.sin(u)*o*.3),u,f*.5,f*1.35+.1,p,n?n>1?2:3:6,1.3);n?es(i,x,u,d=>p*.17*(n>1?[.2,1,.3][Math.round(d*2)]:[.15,.7,1.05,.35][Math.round(d*3)]),un(g,.5),g,{cup:.12}):Yh(i,t,x,{pairs:e===1?3:6,size:e>1?.18:.22,slim:.3,start:.2,tip:1.7,thick:.0012*(1+e*.55),c:g,stalk:Se("#a9c77c"),droop:.12})}}function V_(i,t,e,n){let s=Jt([.035,.13,.29,.52,.42],e),r=Jt([1,3,4,5,4],e),a=Jt([2,5,8,10,9],e),o=e===4?.75:0;for(let c=0;c<(n>1?Math.min(3,r):r);c++){let l=It*c/r+(t()-.5)*.8,h=(.12+t()*.28)*(e===4?2.4:1),u=An(X(Math.cos(l)*.012*(r>1),-.01,Math.sin(l)*.012*(r>1)),l,h*.5,h*1.3,s*(.88+t()*.2)+.01,4,1.4),f=mt("#7ea257","#b9a566",o);n<2&&i.tube(u,g=>(.003+.0012*e)*(1-.5*g),()=>f,3);let p=n?n>1?3:Math.ceil(a*.6):a;for(let g=0;g<p;g++){let x=.22+.76*(g+.5)/p,d=Math.min(3,Math.floor(x*4)),m=u[d].clone().lerp(u[d+1],x*4-d),_=l+g*2.4,v=Math.min(.26,.055+s*.42)*(.75+.4*Math.sin(x*2.6))*(.85+t()*.25),M=1.05-.45*x+o*.8,S=mt("#45803d","#73a955",t()).lerp(Se("#ab9a58"),o*(.3+t()*.8)).multiplyScalar(Mt(.72,1,x));if(n){let b=X(Math.sin(M*1.1)*Math.cos(_),Math.cos(M*1.1),Math.sin(M*1.1)*Math.sin(_));fr(i,m,b,X(-Math.sin(_),0,Math.cos(_)),v*(n>1?1.5:1.1),v*(n>1?.62:.42),un(S,.6),S,.3)}else Yh(i,t,An(m,_,M*.7,M*1.4+.2,v,3,1.2),{pairs:2,size:.34,slim:.36,start:.35,tip:1.2,thick:.0022,c:S,stalk:Se("#8fae62"),droop:.2,ends:.7,tube:!1})}if(e===3&&n<2)for(let g=0;g<(n?1:4);g++){let x=u[4].clone().add(X((t()-.5)*.08,.02+t()*.05,(t()-.5)*.08));jc(i,t,x,n?.03:.018,Se("#f3eef8"),Se("#e8c04a"),n?3:5)}}}function G_(i,t,e,n){let s=Jt([.06,.26,.56,1.3,.95],e),r=Jt([1,3,5,7,5],e),a=Jt([.035,.13,.23,.34,.28],e),o=e===4,c=l=>.62+.3*Math.exp(-((l/.38)**2))+.16*Math.cos(l)**2+.07*Math.exp(-(((Math.abs(l)-2.45)/.4)**2))-.5*Math.exp(-(((Math.abs(l)-Math.PI)/.2)**2));for(let l=0;l<r;l++){let h=l/Math.max(1,r-1),u=l*2.4+(t()-.5),f=(.42-.34*h)*(o?1.5:1),p=s*(.72+.32*Math.sin(.6+h*1.6))*(.92+t()*.14),g=An(X(Math.cos(u)*.012,-.01,Math.sin(u)*.012),u,f*.3,f*1.5,p,n?2:5,1.3),x=.004+.0032*(e+1),d=o?mt("#7f9650","#bfa964",t()*.95):mt("#4b9144","#80b862",t());i.tube(g,m=>x*(1.35-.95*m),m=>mt("#b7c98a","#7fa65a",At(.05,.5,m)).multiplyScalar(Mt(.6,1,m)),n?3:5),Nd(i,g.at(-1),u+(t()-.5)*.5,.55+(t()-.4)*.4+(o?.3:0),a*(.85+t()*.23)*(.8+.3*Math.sin(.5+2.2*h)),c,n?n>1?7:9:16,d,un(d,.92).lerp(Se("#cfe0ac"),.35),.32,n?1:2)}}function Ud(i,t,e,n,s,r,a,o,c=.012){let l=t()*9,h=Array.from({length:s+1},(u,f)=>X(c*Math.sin(f*1.1+l)*(f?1:0),e*f/s,c*Math.cos(f*1.3+l)*(f?1:0)));return r<2&&i.tube(h,u=>n*(1.1-.6*u),u=>mt(a,o,u),r?3:5),u=>{let f=Math.min(s-1,Math.floor(u*s));return h[f].clone().lerp(h[f+1],u*s-f)}}function H_(i,t,e,n){let s=Jt([.22,.55,1,1.5,1.75],e);n<2&&Da(i,.05);let r=Ud(i,t,s,.004+.0022*e,n?5:12,n,"#7e9a55","#8fb560"),a=Jt([0,0,0,.12,.24],e),o=Math.max(5,Math.round(s/.078)),c=n?Math.max(4,Math.round(o*(n>1?.6:.8))):o;for(let l=0;l<c;l++){let h=(l+.7)/c;if(h<a)continue;let u=l*2.4+(t()-.5)*.6,f=Math.min(.4,.11+s*.36)*(.6+.5*Math.sin(Math.PI*Math.min(1,.28+.62*(1-h))))*(.88+t()*.22),p=mt("#356b34","#5c8f45",t()*.8+h*.2).multiplyScalar(Mt(.75,1,h)),g=An(r(h),u,1+(t()-.5)*.3,1.95,f,n?2:5,1.2);n?es(i,g,u,x=>f*(n>1?.34:.26)*[.25,1,.3][Math.round(x*2)],un(p,.65),p,{cup:.05}):Yh(i,t,g,{pairs:4,size:.36,slim:.38,start:.2,tip:1.15,thick:.0032,c:p,stalk:Se("#7f9f56"),droop:.15,ends:.6})}for(let l=0;l<Jt([0,1,3,5,6],e);l++){let h=.34+l*.255;if(h>s-.06)continue;let u=(t()<.5?0:Math.PI)+Math.PI/2+(t()-.5)*1.4,f=r(h/s).add(X(Math.cos(u)*.075,-.035,Math.sin(u)*.075)),p=Jt([0,0,1.1-l,3-l,5.2-l],e);for(let g=0;g<(n?2:4);g++){let x=u+(g-1.5)*1.5,d=f.clone().add(X(Math.cos(x)*.035,-.028*g,Math.sin(x)*.035));if(p<=0){n<2&&jc(i,t,d,n?.03:.02,Se("#f0d24a"),Se("#e0b030"),n?3:5);continue}let m=Math.min(.045,.022+.009*p)*(n?1.25:1),_=e===3?0:p>3.4?2:p>2.6&&g<2?1:0,v=["#a9c670","#dd8c42","#d23a26"][_];(n<2||_)&&pr(i,m,.84,d.add(X(0,-m,0)),M=>mt(v,_?"#a8542c":"#8fae45",At(.75,1,M)*.6),n?2:1)}}}function W_(i,t,e,n){let s=Jt([.16,.6,1.1,1.6,1.8],e);n<2&&Da(i,.05);let r=.21,a=g=>(g.z-=g.y*r,g),o=Ud(i,t,.001,.001,1,2),c=26,l=t()*9,h=g=>a(X(.03*Math.sin(g*c*.55+l)*Math.min(1,g*4),g*s,0));n<2&&i.tube(Array.from({length:n?5:11},(g,x)=>h(x/(n?4:10))),g=>.0055*(1.1-.5*g),()=>Se("#7ea257"),n?3:4);let u=Math.max(4,Math.round(s/.068)),f=n?Math.max(4,Math.round(u*(n>1?.55:.8))):u,p=g=>.78+.16*Math.cos(g*5)*(Math.abs(g)<2.3?1:.3)+.1*Math.cos(g)-.62*Math.exp(-(((Math.abs(g)-Math.PI)/.28)**2));for(let g=0;g<f;g++){let x=(g+.8)/f;if(e===4&&x<.14)continue;let d=h(Math.min(1,x)),m=Math.PI/2+(g%2?1.15:-1.15)*(.5+t()*.75),_=Jt([.075,.1,.122,.122,.122],e)*(.55+.5*At(0,.3,1-x))*(.85+t()*.25)*(n>1?1.35:1),v=mt("#4a8a40","#7bb258",t()).multiplyScalar(Mt(.8,1,x)),M=d.clone().add(X(Math.cos(m)*_*.7,_*.1,Math.sin(m)*_*.7));if(Nd(i,M,m,.5+(t()-.4)*.5,_,p,n?n>1?5:8:15,v,un(v,.8).lerp(Se("#b3cc85"),.3),.22,1),!(n>1)&&(e>1&&t()<(n?.25:.42)&&jc(i,t,d.clone().add(X((t()-.5)*.06,-.01,.05)),.028,Se("#f2cf38"),Se("#e09a22"),n?3:5),e>2&&x<(e===3?.5:.85)&&t()<(e===3?.3:.45))){let S=d.clone().add(X((t()-.5)*.07,.01,.1)),b=t()<.3?.6+t()*.4:1.1;i.tube([S,S.clone().add(X(.004,-.07*b,.004)),S.clone().add(X(.01,-.15*b,.01)),S.clone().add(X(.018,-.21*b,.016))],[.007*b,.016*b,.0165*b,.006*b],y=>mt("#2f6934","#6f9f52",At(.6,1,y)*.6),n?4:7)}}}function Od(i,t,e,n,s){let r=s.H[e],a=Math.min(r*.55,s.fork),o=s.trunk*(.6+.4*(e+1));Da(i,.05),i.tube([X(0,-.01,0),X(.004,a*.5,.003),X(0,a,0)],l=>o*(1.15-.25*l),()=>Se(s.bark),n?3:6);let c=(l,h,u,f)=>{let p=si(t,s.leaf).multiplyScalar(Mt(.72,1,f)),g=.95+(t()-.5)*.5;if(n>1)return fr(i,l,X(Math.sin(1.3)*Math.cos(h),Math.cos(1.3),Math.sin(1.3)*Math.sin(h)),X(-Math.sin(h),0,Math.cos(h)),u*1.25,u*s.W*1.3,un(p,.65),p,.35);let x=An(l,h,g*.9,g+1,u,n?2:4,1.2);es(i,x,h,d=>u*s.W*(n?[.15,1.1,.25][Math.round(d*2)]:[.05,.8,1.02,.66,.05][Math.round(d*4)]),un(p,.62),p,{rib:n?null:Se(s.vein),cols:n?1:2,cup:.12,wave:n?0:.14,seed:t()*9})};if(e<2)for(let l=0,h=s.young[e];l<h;l++)c(X(0,a*(.25+.75*l/h),0),l*2.4+(t()-.5)*.6,s.size[e]*(.75+.3*l/h),.6+.4*l/h);for(let[l,h]of e?s.arms:[[t()*It,.05]]){let u=l+(t()-.5)*.3,f=An(X(0,a,0),u,h*.9,h,r-a,6),p=(x,d)=>{let m=x.length-1,_=Math.min(m-1,Math.floor(d*m));return x[_].clone().lerp(x[_+1],d*m-_)},g=[];if(n<2&&i.tube(f,x=>o*.8*(1-.68*x),x=>mt(s.bark,s.shoot,x),n?3:4),e>1)for(let x=0;x<(n>1?2:5);x++){let d=(x+1)/6,m=An(p(f,d),u+(x%2?1:-1)*(.9+t()*.8),.75,1.05,s.side[e]*(.7+t()*.4)*(1.1-d*.5),3);n<1&&i.tube(m,_=>o*.42*(1-.6*_),()=>Se(s.shoot),3),g.push(m)}[f,...g].forEach((x,d)=>{let m=d?s.side[e]:r-a,_=Math.max(n>1?2:3,Math.round(m/(s.gap*(d?1.1:1))*(n?n>1?.45:.7:1)));for(let v=0;v<_;v++){let M=(v+.6)/_,S=p(x,M),b=v*2.4+(t()-.5)*.8+d;c(S,b,s.size[e]*(.75+t()*.35)*(1-.35*M)*(n>1?1.25:1),d?1:.8),n<2&&e&&t()<s.bloom*(e===1?3:1)&&jc(i,t,S.clone().add(X(Math.cos(b+1.6)*.03,-.012,Math.sin(b+1.6)*.03)),s.flower[1],Se(s.flower[0]),Se(s.flower[2]),n?3:5),e>2&&M<.8&&n<2&&t()<s.fruit[e]&&s.hang(i,t,S.clone().add(X(Math.cos(b+1.9)*s.out,-.02,Math.sin(b+1.9)*s.out)),n)}})}}var Fd={out:.06,trunk:.0042,young:[5,6],H:[.27,.52,.8,1.15,1.45],fork:.26,arms:[[Math.PI,.52],[0,.52],[-Math.PI/2,.16]],side:[0,0,.16,.24,.3],gap:.062,size:[.16,.24,.29,.31,.31],W:.31,bloom:.09,fruit:[0,0,0,.18,.26],bark:"#5a4550",shoot:"#6a4a72",vein:"#8a8e8c",leaf:["#3c6e40","#669653"],flower:["#a582c8",.024,"#eec23a"],hang:(i,t,e,n)=>{let s=.7+t()*.4;i.tube([e,e.clone().add(X(0,-.02*s,0)),e.clone().add(X(.004,-.07*s,.003)),e.clone().add(X(.012,-.13*s,.008)),e.clone().add(X(.02,-.165*s,.012))],[.006,.019*s,.026*s,.031*s,.008*s],r=>mt("#4b3a5c","#2c1a3c",At(0,.25,r)),n?5:9)}},X_={out:.085,trunk:.0032,young:[7,7],H:[.26,.4,.58,.78,1],fork:.19,arms:[[.2,.5],[Math.PI+.2,.5],[Math.PI/2,.42],[-Math.PI/2,.42]],side:[0,0,.12,.2,.25],gap:.042,size:[.11,.14,.17,.18,.18],W:.28,bloom:.12,fruit:[0,0,0,.09,.15],bark:"#6d8a4a",shoot:"#7ea257",vein:"#a5c57e",leaf:["#33743a","#5b9f4b"],flower:["#f6f5ec",.016,"#c9c7a8"],hang:(i,t,e,n)=>{let s=.8+t()*.35,r=mt("#3f8a38","#5da844",t()*.7);dr(i,n?[[.012,.004],[.026*s,-.02],[.004,-.086*s]]:[[.003,.008],[.012,.001],[.0235*s,-.012],[.0235*s,-.032*s],[.017*s,-.068*s],[.004,-.086*s]],n?5:9,(a,o)=>un(r,.82+.18*Math.abs(Math.cos(o*1.5))),e)}},q_=(i,t,e,n)=>Od(i,t,e,n,Fd),Y_=(i,t,e,n)=>Od(i,t,e,n,X_),Z_=()=>Se("#4f8a64"),La=(i,t,e,n=.0055)=>i.tube([t,e],()=>n,Z_,4),Qc={tomato:(i,t)=>La(i,X(.016,-.02,0),X(.016,t?1.9:.5,0)),cucumber:i=>La(i,X(.1,-.05,.04),X(.1,1.95,-.43)),nasu:(i,t)=>{if(!t)return La(i,X(.018,-.02,0),X(.018,.34,0),.005);for(let[e,n]of Fd.arms){let s=X(Math.sin(n)*Math.cos(e),Math.cos(n),Math.sin(n)*Math.sin(e)),r=X(0,.27,0);La(i,r.clone().addScaledVector(s,-.27/s.y),r.clone().addScaledVector(s,1.34/s.y),.005)}},piman:(i,t)=>La(i,X(.018,-.02,0),X(.018,t?1.05:.34,0),.005)},Bn=(...i)=>i,mr={negi:{shape:L_,pitch:1,rows:Bn(0),step:()=>.05,bed:P_,lod:[2.6,8.5],k:14,far:(i,t,e,n,s)=>ur(i,t,{n:22,long:n,wide:.06,tall:Jt([.165,.34,.42,.47,.52],e),w:Jt([.006,.01,.014,.017,.019],e),lean:Jt([.03,.06,.09,.11,.13],e),low:un(Se("#4f8c66"),.5),high:["#477f55","#6b9c6b"]},s)},carrot:{shape:D_,pitch:.6,rows:Bn(-.05,.05),step:i=>Jt([.025,.05,.1,.1,.1],i),bed:i=>Hn(.115,.27,Jt([.085,.09,.115,.12,.115],i)),lod:[1.9,6],k:i=>Jt([24,12,8,7,7],i),cover:3,far:(i,t,e,n,s)=>ur(i,t,{n:Jt([16,20,26,32,34],e),long:n,wide:.05+Jt([0,.06,.15,.27,.31],e),tall:Jt([.02,.11,.21,.32,.36],e),w:Jt([.004,.012,.018,.024,.026],e),lean:Jt([.015,.05,.09,.13,.15],e),low:un(Se("#4a8436"),.7),high:["#5f9448","#86b063"]},s)},onion:{shape:N_,pitch:1.5,rows:Bn(-.36,-.12,.12,.36),step:()=>.15,bed:()=>Hn(.5,.63,.1),film:.56,lod:[2.4,8],k:4,far:(i,t,e,n,s)=>ur(i,t,e===4?{n:26,long:n,wide:.26,tall:.2,w:.011,lean:.3,low:Se("#8f8f52"),high:["#9aa85a","#c9bb74"]}:{n:14,long:n,wide:.05,tall:Jt([.16,.22,.44,.62,0],e),w:Jt([.004,.007,.011,.014,0],e),lean:Jt([.05,.08,.13,.16,0],e),low:un(Se("#4f8a48"),.55),high:["#548a48","#93ad6c"]},s)},hakusai:{shape:O_,pitch:.6,rows:Bn(0),step:()=>.42,bed:i=>Hn(.125,.275,i?.115:.1),lod:[3.6,10],k:2,cover:3},cabbage:{shape:U_,pitch:.6,rows:Bn(0),step:()=>.36,bed:i=>Hn(.125,.275,i?.115:.1),lod:[3.4,10],k:2,cover:3},broccoli:{shape:B_,pitch:.6,rows:Bn(0),step:()=>.4,bed:i=>Hn(.125,.275,i?.115:.1),lod:[3.4,10],k:2,cover:2},lettuce:{shape:F_,pitch:1.31,rows:Bn(-.3,0,.3),step:()=>.3,bed:()=>Hn(.4,.52,.1),film:.46,lod:[3,9],k:2},spinach:{shape:z_,pitch:1.43,rows:Bn(-.4,-.24,-.08,.08,.24,.4),step:i=>Jt([.025,.04,.06,.06,.06],i),bed:()=>Hn(.47,.6,.055),lod:[2,5.5],k:i=>Jt([24,16,10,10,10],i),cover:3,far:(i,t,e,n,s)=>ur(i,t,{n:Jt([12,12,12,14,14],e),long:n,wide:.04+Jt([0,.03,.06,.09,.11],e),tall:Jt([.02,.06,.12,.18,.22],e),w:Jt([.004,.018,.032,.045,.052],e),lean:Jt([.01,.03,.05,.08,.09],e),low:un(Se("#3f7d3c"),.7),high:["#4f8d47","#79b362"]},s)},daikon:{shape:k_,pitch:.6,rows:Bn(0),step:i=>Jt([.09,.135,.27,.27,.27],i),bed:i=>Hn(.11,.26,Jt([.1,.105,.125,.135,.135],i)),lod:[2.5,8],k:i=>i<2?4:2,cover:3},potato:{shape:V_,pitch:.7,rows:Bn(0),step:()=>.3,bed:i=>Hn(.07,.31,Jt([.075,.09,.17,.21,.195],i)),lod:[3.4,9],k:2,cover:3},satoimo:{shape:G_,pitch:1,rows:Bn(0),step:()=>.45,bed:i=>Hn(.09,.4,Jt([.07,.08,.16,.22,.21],i)),lod:[4.5,12],k:1,cover:3,wall:3,clear:.75},tomato:{shape:H_,clear:.68,pitch:1.75,rows:Bn(-.29,.29),step:()=>.49,bed:()=>Hn(.46,.58,.15),film:.53,lod:[3.2,9],k:1,wall:1,pole:Qc.tomato,stay:!0,bar:i=>i?[[-.29,1.84],[.29,1.84]]:[]},cucumber:{shape:W_,clear:.55,pitch:1.85,rows:Bn(-.43,.43),step:()=>.49,bed:()=>Hn(.5,.62,.15),film:.57,lod:[3.8,11],k:1,wall:0,pole:Qc.cucumber,stay:!0,face:!0,bar:()=>[[0,1.92]],net:.4},nasu:{shape:q_,clear:.55,pitch:1.7,rows:Bn(0),step:()=>.6,bed:()=>Hn(.46,.58,.15),film:.53,lod:[3.2,9],k:1,wall:2,pole:Qc.nasu,stay:!0,along:!0},piman:{shape:Y_,clear:.55,pitch:1.35,rows:Bn(0),step:()=>.49,bed:()=>Hn(.32,.44,.15),film:.39,lod:[2.7,8],k:1,wall:3,pole:Qc.piman,stay:!0}};var Zh=i=>[0,0,1,1,2,3,3,3,4,4,4,0][i-1],J_=[["#d0bf98",.25],["#c6c096",.6],["#b4bd8c",.9],["#a9b886",.9],["#c4b283",.5]],Jh=(i,t)=>typeof i=="function"?i(t):i,tl=tn(64,51),$h=tn(32,37),Kh=new WeakMap;function Qh(i,t,e=!1,n=Kh.get(i)?.flip){let s=t.join(),r=Kh.get(i);if(r?.key===s&&r.flip===n)return r;let a=an(i),o=ye(Math.min(a.L,a.W)*.09,.35,1),c=t.length,l=a.W-o*2,h=a.L-(e?1.1:o)*2,u=c===1||l/c>=2,f=c>1?.3:0,p=t.map((x,d)=>{let{pitch:m,film:_,rows:v}=mr[x],M=u?l/c:l,S=u?h:h/c,b=_||Math.max(...v)+.12,y=Math.max(1,Math.floor((M-(u?f:0))/m+.12)),w=-h/2+(u?0:(n?c-1-d:d)*S)+(u?0:f),R=w+S-(u?0:f*2),E=-l/2+(u?d*M:0)+(M-y*m)/2,A=Array.from({length:y},(L,P)=>{let T=E+(P+.5)*m,N=[],U=B=>[-b,0,b].every(D=>{let[O,k]=a.at(B,T+D);return hn(i,O,k)&&On(i,O,k)>o*.85}),F=null;for(let B=w;B<=R+.24;B+=.25){let D=B<=R&&U(B);D&&F===null&&(F=B),!D&&F!==null&&(B-.25-F>1.2&&N.push([F,B-.25]),F=null)}return F!==null&&R-F>1.2&&N.push([F,R]),{q:T,spans:N}});return{crop:x,pitch:m,lines:A,band:{p0:w,p1:R,q0:E,q1:E+y*m}}}),g={key:s,box:a,edge:o,beds:p,side:u,flip:n};return Kh.set(i,g),g}var $_=(i,[t,e])=>At(t-.12,t+.42,i)*At(e+.12,e-.42,i),K_=(i,t)=>(tl(i*1.7+20,t*1.7+20)-.5)*.026+(tl(i*.45,t*.45+9)-.5)*.02,gr=(i,t,e,n,s)=>Math.max(0,i(n)*$_(t,s)+K_(t,e+n)*At(0,.05,i(n)));function Q_(i,t,{box:e,lines:n,pitch:s,bed:r,film:a,lift:o,long:c}){let l=Math.max(...[0,.1,.2,.3,.4,.5].map(g=>r(g*s))),h=[-.5,-.42,-.34,-.27,-.2,-.13,-.06,0,.06,.13,.2,.27,.34,.42,.5].map(g=>g*s),u=(g,x,d,m,_,v,M=()=>0)=>{let[S,b]=[m[0]-.15,m[1]+.15],y=Math.max(4,Math.ceil((b-S)/_)),w=[S,S+.2,S+.42,...Array.from({length:y-1},(A,L)=>Mt(S+.42,b-.42,(L+1)/y)),b-.42,b-.2,b],R=g.p.length/3,E=x.length;for(let A of w)for(let L of x){let P=gr(r,A,d,L,m),T=(gr(r,A,d,L+.02,m)-gr(r,A,d,L-.02,m))/.04,N=(gr(r,A+.06,d,L,m)-gr(r,A-.06,d,L,m))/.12,[U,F]=e.at(A,d+L),B=-N*e.u[0]-T*e.v[0],D=N*e.u[1]+T*e.v[1],O=Math.hypot(B,1,D);g.vertex(X(U,P+o+M(Math.abs(L)),-F),X(B/O,1/O,D/O),U*.42,-F*.42,v(P,A,d+L))}for(let A=0;A<w.length-1;A++)for(let L=0;L<E-1;L++){let P=R+A*E+L;g.i.push(P,P+E,P+1,P+1,P+E,P+E+1)}},f=(g,x,d)=>{let m=Mt(.8,1.04,At(0,l*.8,g))*(.92+tl(x*2.3,d*2.3+30)*.16);return new pt(m,m*.99,m*.97)},p=(g,x,d)=>{let m=.8+tl(x*5+7,d*9)*.4;return new pt(m,m,m)};for(let{q:g,spans:x}of n)for(let d of x){if(!a){u(i,c>3?h.filter((_,v)=>v%2===1||v===0||v===14||v===7):h,g,d,c,f);continue}let m=Math.min(c,.8);for(let _ of[-1,1])u(i,[s/2,Mt(a,s/2,.6),Mt(a,s/2,.25),a-.01,a-.05].map(v=>v*_).sort((v,M)=>v-M),g,d,m,f,v=>v<a-.03?-.03:.006);u(t,[-1,-.93,-.8,-.55,-.25,0,.25,.55,.8,.93,1].map(_=>_*a),g,d,m,p,_=>_>a*.97?-.02:.002)}}function j_(i,t,e,n,s){let r=new ge,a=new ge,o=Ce(s);i(r,Ce(5),t,2);let c=[],l=[],h=new pt(0,0,0),u=new pt(0,0,0),f=0,p=0;for(let m=0;m<r.p.length;m+=3)c.push(r.p[m+1]),l.push(Math.hypot(r.p[m],r.p[m+2]));let g=(m,_)=>[...m].sort((v,M)=>v-M)[Math.floor((m.length-1)*_)],x=g(c,.93),d=g(l,.88);return c.forEach((m,_)=>{let v=new pt(r.c[_*3],r.c[_*3+1],r.c[_*3+2]);m>x*.45?(u.add(v),f++):(h.add(v),p++)}),u.multiplyScalar(1/Math.max(1,f)),h.multiplyScalar(.7/Math.max(1,p)),ur(a,o,{n,long:e,wide:d*1.25,tall:x,w:Math.max(.02,d*.42),lean:d*.35,low:p?h:u.clone().multiplyScalar(.6),high:[u.clone().multiplyScalar(.9),u.clone().multiplyScalar(1.12)]}),a.done()}function Bd(i,t,e,n,s,r){let a=new ge,o=Ce(r);for(let c=0;c<n;c++){let l=a.p.length;i(a,o,t,e);for(let h=l;h<a.p.length;h+=3)a.p[h]+=(c-(n-1)/2)*s}return a.done()}function tM(i,t,{box:e,edge:n},s,{stage:r,state:a,kit:o,light:c,focus:l,lift:h,group:u,cold:f,seed:p}){let g=mr[s.crop],x=r===5,d=x?0:r,{band:m,pitch:_,lines:v}=s,M=g.bed(d),S=Jh(g.step,d),b=Ce(p),y=!x||!!a.ready,w=x?a.mulch&&(g.film||_*.36):g.film||a.mulch&&_*.36,R=x&&!a.ready&&!!a.tilled,E=o.earth("#"+(a.dry?mt("#9a8d7e","#e4dac8",.9):a.wet?mt("#9a8d7e","#62564b",.6):new pt("#9a8d7e")).getHexString()),A=D=>u.push(new ji(i,t,e,{band:m,margin:n*.6,...D})),L=new pt,P=(D,O,k,G,J,V=0)=>{let H=.88+he(D,O,7)*.18+($h(G*.21+50,J*.21+50)-.5)*.16;L.setRGB(H*(1+V*.1),H,H*(1-V*.06)),k.c=L},T=v.reduce((D,O)=>D+O.spans.reduce((k,[G,J])=>k+J-G,0),0),N=g.rows.length,U=(D,O,k)=>v[D]?.spans.find(([G,J])=>O>G+k&&O<J-k);if(y){let D=new ge,O=new ge;Q_(D,O,{box:e,lines:v,pitch:_,bed:M,film:w,lift:h,long:Math.max(l?.9:3.2,T*30/9e4)});let k=new de(D.done(),new Te({map:o.soil(0,E).map,color:E,vertexColors:!0,side:we}));if(k.receiveShadow=!0,k.castShadow=!0,i.add(k),w){let G=new de(O.done(),new Nn({color:"#2b2d30",vertexColors:!0,specular:"#2c3033",shininess:11,side:we}));G.receiveShadow=!0,i.add(G)}}else R&&lr(A,{map:o.soil(0,E).map,color:E,litter:o.grass,lift:h,seed:p,size:.55});let F=(D,O)=>{let k=Math.floor((O-m.q0)/_),G=v[k];return G&&y?gr(M,D,G.q,O-G.q,G.spans.find(([J,V])=>D>J-.2&&D<V+.2)||[1e9,1e9])+h:h},B=(D,O)=>w&&y&&Math.abs(O-m.q0-(Math.floor((O-m.q0)/_)+.5)*_)<w+.03;if(l&&!R){let D=o.soil(0,E).map,O=new Te({map:D,vertexColors:!0,side:we}),k=(J,V)=>(H,tt,it,q,K)=>{let[et,Q]=e.to(q,K);if(he(H,tt,4)>V||B(et,Q))return!1;it.s=J*(.4+he(H,tt,5)*.9),it.t=it.s*(.55+he(H,tt,6)*.4);let gt=1+he(H,tt,7)*.2;L.set(E).multiplyScalar(gt),it.c=L},G=[1,2,3].map(J=>kh(J*7+1));A({dp:.13,dq:.13,jitter:1,seed:p+31,put:k(.013,.8),y:F,tiers:[{shapes:G,material:O,from:0,to:4.2}]}),A({dp:.36,dq:.36,jitter:1,seed:p+35,put:k(.024,.45),y:F,tiers:[{shapes:G,material:O,from:0,to:11}]}),y||A({dp:.55,dq:.55,jitter:1,seed:p+39,put:(J,V,H,tt,it)=>{if(he(J,V,4)>.22)return!1;P(J,V,H,tt,it),L.multiplyScalar(.62)},y:F,tiers:[{shapes:[1,2].map(J=>or(J*5,!1)),material:o.grass,from:0,to:10}]})}if(!x){let D=a.reaped&&!g.stay&&d===4?.55:2,O=(dt,ut,ot,lt,xt)=>{a.sick&&he(dt,ut,9)<At(.36,.54,$h(lt*.36+20,xt*.36+20))?(L.multiply(new pt(1.45,.78,.4)),ot.t*=.78):a.dry&&(L.multiply(new pt(1.18,1.02,.74)),ot.t*=.84)},k=(dt,ut=.02)=>(ot,lt,xt,Lt,Tt)=>{let Rt=Math.floor(lt/N),wt=m.p0+(ot+.5)*S*dt;if(!U(Rt,wt,.32)||dt===1&&he(ot,lt,4)<ut||(Rt+(wt-m.p0)/(m.p1-m.p0))/v.length>D)return!1;let Xt=dt===1?ot:ot*dt,W=.9+he(Xt,lt,5)*.18;xt.s=dt>4?1:W,xt.t=dt>4?.94+he(ot,lt,5)*.12:W*(.95+he(Xt,lt,6)*.1),P(ot,lt,xt,Lt,Tt,he(ot,lt,8)-.5),O(ot,lt,xt,Lt,Tt)},G=g.face?(dt,ut)=>ut%N?Math.PI:0:g.along?(dt,ut)=>he(dt,ut,p+3)<.5?Math.PI:0:null,[J,V]=g.lod,H=Jh(g.k,d),tt={dq:_,rows:g.rows,seed:p,y:F,soft:.36},it=_>1?.03:.02,q=(dt,ut)=>Array.from({length:ut},(ot,lt)=>Bd(g.shape,d,dt,1,S,p*3+lt*17+dt*7));l&&A({...tt,dp:S,jitter:.22,wide:it,put:k(1),tiers:[{shapes:q(0,d?4:3),material:o.grass,from:g.clear||0,to:J,aim:G,plain:!0},{shapes:q(1,3),material:o.grass,from:J,to:V,aim:G,plain:!0}]});let K=()=>0,et=l?g.far?25:21:12,Q=(dt,ut)=>[1,2,3].map(ot=>{let lt=new ge;return g.far(lt,Ce(ot*31),d,S*dt*1.12,ut),lt.done()}),gt=g.far?Q(H,1):[1,2,3].map(dt=>Bd(g.shape,d,2,H,S,dt*31));if(A({...tt,dp:S*H,jitter:H>1?.05:.22,wide:it,put:k(H),cast:!0,tiers:[{shapes:gt,material:o.grass,from:l?V*.93:0,to:et,aim:H>1?K:G,plain:!0}]}),g.far)A({...tt,dp:S*H*3,jitter:.05,wide:it,put:k(H*3),tiers:[{shapes:Q(H*3,1.7),material:o.grass,from:et,to:1/0,aim:K,plain:!0}]});else{let dt=Math.max(1,Math.round(1.3/S)),ut=Math.ceil(12*Math.max(1,Jh(mr[s.crop].wall!==void 0?1.6:1,d)));A({...tt,dp:S*dt,jitter:.05,wide:it,put:k(dt),tiers:[{shapes:[1,2,3].map(ot=>j_(g.shape,d,S*dt*1.1,ut,ot*41)),material:o.grass,from:et,to:1/0,aim:K,plain:!0}]})}if(g.pole){let dt=Tt=>{let Rt=new ge;if(g.pole(Rt,d),Tt)for(let wt=0;wt<Rt.p.length;wt+=3)for(let Gt of[0,2])Rt.p[wt+Gt]+=Rt.n[wt+Gt]*.004;return Rt.done()};A({...tt,dp:S,jitter:.22,wide:it,put:(Tt,Rt,wt)=>{let Gt=m.p0+(Tt+.5)*S;if(!U(Math.floor(Rt/N),Gt,.32))return!1;wt.c=bs},cast:!0,tiers:[{shapes:[dt(!1)],material:o.plain,from:l?0:1/0,to:l?9:1/0,aim:G},{shapes:[dt(!0)],material:o.plain,from:l?9:0,to:1/0,aim:G}]});let ot=g.bar?.(d)||[],lt=new ge,xt=[],Lt=M(0);for(let{q:Tt,spans:Rt}of v)for(let[wt,Gt]of Rt){let Xt=(W,ce,qt)=>{let[Qt,bt]=e.at(W,Tt+ce);return X(Qt,qt+Lt+h,-bt)};for(let[W,ce]of ot)lt.tube(Array.from({length:Math.ceil((Gt-wt)/6)+1},(qt,Qt)=>Xt(Mt(wt+.4,Gt-.4,Qt/Math.ceil((Gt-wt)/6)),W,ce)),()=>.0075,mt("#4f8a64","#4f8a64",0),5);if(g.net)for(let W of[-1,1]){let ce=(Qt,bt)=>Xt(Qt,W*(.43-bt*.44),bt*1.9),qt=(Qt,bt)=>xt.push(Qt.x,Qt.y,Qt.z,bt.x,bt.y,bt.z);for(let Qt=1;Qt<=8;Qt++)qt(ce(wt+.4,Qt/8.2),ce(Gt-.4,Qt/8.2));for(let Qt=wt+.4;Qt<Gt-.4;Qt+=.24)qt(ce(Qt,.03),ce(Qt,1))}}if(ot.length){let Tt=new de(lt.done(),o.plain);Tt.castShadow=!0,i.add(Tt)}if(xt.length){let Tt=new $e;Tt.setAttribute("position",new Ge(new Float32Array(xt),3)),i.add(new fi(Tt,new ni({color:"#e8efe6",transparent:!0,opacity:.34})))}}}if(a.wet){let D=Ea(o,c,"#7d6a52",1),O=y?.028:.012,k=(G,J,V,H)=>{let it=b()*9,q=Array.from({length:26},(K,et)=>{let Q=et/26*It,gt=1+.16*Math.sin(Q*2+it)+.1*Math.sin(Q*3+it*2)+.05*Math.sin(Q*7+it);return e.at(G+Math.cos(Q)*gt*V,J+Math.sin(Q)*gt*H)});q.every(([K,et])=>hn(t,K,et))&&i.add(Ta(q,O+h+b()*6e-4,D))};if(y)for(let G=0;G<=v.length;G++){let J=v[Math.min(G,v.length-1)];for(let[V,H]of J.spans)for(let tt=V+b()*3;tt<H;tt+=2.5+b()*6){let it=1+b()*2.2;tt+it<H&&k(tt+it*.5,m.q0+G*_,it,_*.32)}}else for(let G=0;G<(m.p1-m.p0)*(m.q1-m.q0)*.05;G++){let J=.5+b()*b()*2.2;k(Mt(m.p0,m.p1,b()),Mt(m.q0,m.q1,b()),J*1.5,J*.8)}}if(a.weedy){let D=(J,V)=>At(.28,.62,$h(J*.33+10,V*.33+10)),O=f?.2:[.24,.34,.44,.5,.5,.4][r],k=f?["#7f9450","#b9b272"]:["#5a8a3c","#a3c468"],G=(J,V)=>(H,tt,it,q,K)=>{let[et,Q]=e.to(q,K),gt=D(q,K);if(he(H,tt,4)>J*(.45+gt*.85)||B(et,Q))return!1;it.s=V*(.6+he(H,tt,5)*.5),it.t=it.s*(.65+he(H,tt,6)*.6)*(.8+gt*.4),L.copy(mt(k[0],k[1],he(H,tt,7))),it.c=L};A({dp:.34,dq:.34,jitter:1,seed:p+61,put:G(.95,O),y:F,tiers:[{shapes:[o.weed],material:o.grass,from:.3,to:6},{shapes:[o.weedFar],material:o.grass,from:6,to:17}]}),A({dp:.75,dq:.75,jitter:1,seed:p+65,put:G(1.1,O*1.5),y:F,tiers:[{shapes:[o.weedFar],material:o.grass,from:17,to:45}]}),l&&A({dp:.15,dq:.15,jitter:1,seed:p+71,put:G(.8,.12),y:F,tiers:[{shapes:[o.tuft],material:o.grass,from:0,to:6}]})}}function Na(i,t,{parts:e,kit:n,light:s,month:r,focus:a,own:o,house:c=!1}){let l=Qh(t,e.map(M=>M.crop),c),{box:h}=l,u=[],f=Ce(41+Math.round(h.L*10)),p=r<3||r===12,g=a?0:-.008,x=e[0].state||{},d=x.dry,m=x.wet,_="#"+(d?mt("#9a8d7e","#e4dac8",.9):m?mt("#9a8d7e","#62564b",.6):new pt("#998c7d")).getHexString();if(i.add(gn(t,g-.002,n.soil(c?0:.1,_),.42)),e.forEach((M,S)=>tM(i,t,l,l.beds[S],{stage:M.stage,state:{...M.state},kit:n,light:s,focus:a,lift:g,group:u,cold:p,seed:101+S*400})),c&&o)Kc(i,t,"house",{...o,floor:!1},n);else if(c)Wc(i,t,"house",{...n,film:new ei({color:"#f1f4f0",side:we,transparent:!0,opacity:.52,depthWrite:!1})});else{let M=new ze(i,n.tuft,n.grass,{to:8}),S=new ze(i,n.tuft,n.grass,{from:8,to:a?55:1/0}),[b,y]=p?["#93905e","#bdae80"]:r>9?["#7f8a54","#b2ab72"]:["#648a4a","#9db873"],w=(p?.09:.14)*(x.weedy?2:1),R=(E,A)=>t.forEach(([L,P],T)=>{let[N,U]=t[(T+1)%t.length],F=Math.hypot(N-L,U-P)||1,B=Fn(t)>0?1:-1;for(let D=0;D<F*E;D++){let O=f(),k=-.45+(f()+f())*.42,G=Mt(L,N,O)-(U-P)/F*k*B,J=Mt(P,U,O)+(N-L)/F*k*B;A(G,-J)}});a&&R(30,(E,A)=>M.add(Ne(E,g-.01,A,0,f()*It,0,w*(.6+f()*.8),w*(.5+f()*.9)),mt(b,y,f()))),R(a?9:4,(E,A)=>S.add(Ne(E,g-.01,A,0,f()*It,0,w*2*(.7+f()*.6),w*(.7+f()*.7)),mt(b,y,f()))),u.push(M,S)}u.forEach(M=>M.ready());let v=Math.max(...e.map((M,S)=>M.stage===5&&!M.state?.ready?0:mr[M.crop].bed(M.stage===5?0:M.stage)(l.beds[S].pitch/2)));return{group:u,low:v}}function eM(i,t,e){let n=i.L/2-.6,s=Math.max(1,Math.round(n*2/5)),r=[...t].sort((p,g)=>p-g).reduce((p,g)=>p.length&&g-p.at(-1)<1.2?p:[...p,g],[]),a=(p,g)=>{p&&g&&(p.links.push(g),g.links.push(p))},o=r.map(p=>Array.from({length:s+1},(g,x)=>{let[d,m]=i.at(Mt(-n,n,x/s),p);return{x:d,z:-m,y:0,within:x>0&&x<s,links:[],off:e(d,m)}}));o.forEach((p,g)=>p.forEach((x,d)=>{a(x,p[d+1]),(d===0||d===s)&&a(x,o[g+1]?.[d])}));let c=o.flatMap(p=>[p[0],p[s]]),l=Math.abs,[h,u]=i.at(0,0),f=p=>({spot:c.map(x=>[x,(x.x-h)*p[0]+(-x.z-u)*p[1],l((x.x-h)*p[1]-(-x.z-u)*p[0])]).filter(x=>x[1]<0).sort((x,d)=>x[2]-d[2])[0][0],yaw:Math.atan2(-p[0],p[1])+.05});return{box:i,spots:o.flat(),start:f}}function zd({crop:i,parts:t,months:e,field:{house:n=!1}={}}){let s=t||[{crop:i}],r=s.some(o=>mr[o.crop].wall!==void 0),a=(o,c,l,h)=>t?{crop:o.crop,stage:h?o.now:o.steps[c],state:h?{...o.state,...l}:{}}:{crop:i,stage:c,state:l};return{months:e,airs:e.map(Zh),air:Zh,land:e.map(o=>J_[Zh(o)]),grow:(o,c,{stage:l,state:h,now:u=!1,...f})=>Na(o,c,{...f,house:n,parts:s.map(p=>a(p,l,h,u))}),stands(o,c){let{box:l,beds:h,side:u}=Qh(o,s.map(x=>x.crop),n),f=h.flatMap(x=>x.lines.map((d,m)=>m?d.q-x.pitch/2:null)).filter(x=>x!==null);h.slice(1).forEach((x,d)=>{x.band.q0>=h[d].band.q1-.01&&f.push((x.band.q0+h[d].band.q1)/2)});let p=n?eM(l,f.length?f:[h[0].band.q1+.05],c):qc(o,c,{lanes:f,across:!r,every:t?4:7});return{...p,start:x=>{let d=p.start(x);return u||Qh(o,s.map(m=>m.crop),n,l.to(d.spot.x,-d.spot.z)[0]>0),d},pitch:()=>r?-.12:-.24}}}}var Gd=8,jh=34,Hd=tn(32,37),el=i=>[0,0,1,1,2,3,3,3,4,4,4,0][i-1],nM=[["#d0bf98",.25],["#c6c096",.6],["#b4bd8c",.9],["#a9b886",.9],["#c4b283",.5]],iM=i=>i===5?0:i===6||i===7?1:i===8?2:i===9?3:5,sM=i=>an(i).at(0,0);function Vd(i){let t=i.filter(o=>o.walk!==!1).map(o=>({...o,line:o.line.map(c=>[...c])})),e=t.map(()=>[]),n=[],s=(o,[c,l])=>{let h={d:1/0};return o.slice(1).forEach(([u,f],p)=>{let[g,x]=o[p],d=u-g,m=f-x,_=ye(((c-g)*d+(l-x)*m)/(d*d+m*m||1),0,1),v=Math.hypot(c-g-d*_,l-x-m*_);v<h.d&&(h={d:v,k:p,t:_,p:[g+d*_,x+m*_]})}),h};t.forEach((o,c)=>{for(let l of[0,o.line.length-1]){let[h,u]=t.map((f,p)=>[p,p===c?{d:1/0}:s(f.line,o.line[l])]).sort((f,p)=>f[1].d-p[1].d)[0]||[0,{d:1/0}];u.d<Math.max(4,(t[h]?.wide||0)/2+2)&&(o.line[l]=u.p,e[h].push(u.p),(l===0||l===o.line.length-1)&&e[c].push(u.p))}}),t.forEach((o,c)=>t.slice(c+1).forEach((l,h)=>{o.line.slice(1).forEach((u,f)=>l.line.slice(1).forEach((p,g)=>{let x=o.line[f],d=l.line[g],m=u[0]-x[0],_=u[1]-x[1],v=p[0]-d[0],M=p[1]-d[1],S=m*M-_*v;if(Math.abs(S)<1e-9)return;let b=((d[0]-x[0])*M-(d[1]-x[1])*v)/S,y=((d[0]-x[0])*_-(d[1]-x[1])*m)/S;if(b>=0&&b<=1&&y>=0&&y<=1){let w=[x[0]+m*b,x[1]+_*b];e[c].push(w),e[c+1+h].push(w)}}))}));let r=([o,c],l)=>{let h=n.find(u=>Math.hypot(u.x-o,u.z+c)<1.3);return h||n.push(h={x:o,z:-c,y:0,within:!1,links:[]}),l==="yard"&&(h.yard=!0),h},a=(o,c)=>{o!==c&&!o.links.includes(c)&&(o.links.push(c),c.links.push(o))};return t.forEach(({line:o,kind:c},l)=>{let h=[0];o.slice(1).forEach((x,d)=>h.push(h[d]+Math.hypot(x[0]-o[d][0],x[1]-o[d][1])));let u=h.at(-1),f=x=>{let d=Math.max(0,Math.min(o.length-2,h.findIndex(_=>_>=x-1e-9)-1)),m=ye((x-h[d])/(h[d+1]-h[d]||1),0,1);return[Mt(o[d][0],o[d+1][0],m),Mt(o[d][1],o[d+1][1],m)]},p=[0,u,...e[l].map(x=>{let d=s(o,x);return h[d.k]+(h[d.k+1]-h[d.k])*d.t})].sort((x,d)=>x-d).filter((x,d,m)=>!d||x-m[d-1]>1.3);u-p.at(-1)>0&&p.length>1&&u-p.at(-1)<=1.3&&(p[p.length-1]=u);let g=r(f(p[0]),c);p.slice(1).forEach((x,d)=>{let m=p[d],_=Math.max(1,Math.round((x-m)/Gd));for(let v=1;v<=_;v++){let M=r(f(Mt(m,x,v/_)),c);a(g,M),g=M}})}),n}function rM(i){let t=[];for(;;){let e=new Set([i[0]]),n=[i[0]];for(;n.length;)for(let u of n.pop().links)e.has(u)||(e.add(u),n.push(u));let s=i.filter(u=>!e.has(u));if(!s.length)return t;let r=null;for(let u of e)for(let f of s){let p=Math.hypot(u.x-f.x,u.z-f.z);(!r||p<r.d)&&(r={d:p,a:u,b:f})}let{a,b:o,d:c}=r,l=Math.max(1,Math.round(c/Gd)),h=a;for(let u=1;u<=l;u++){let f=u===l?o:{x:Mt(a.x,o.x,u/l),z:Mt(a.z,o.z,u/l),y:0,within:!1,links:[]};u<l&&i.push(f),h.links.push(f),f.links.push(h),h=f}t.push({kind:"path",wide:1.6,line:[[a.x,-a.z],[o.x,-o.z]]})}}var aM=i=>i.map(t=>{let e=cr(t,-1.7);return{kind:"path",wide:1.6,line:[...e,e[0]]}}),oM={path:[[-.62,"#a9ad80"],[-.46,"#b3ae87"],[-.36,"#cfc0a0"],[-.18,"#cdbd9c"],[-.08,"#b2ae84"],[.08,"#b2ae84"],[.18,"#cdbd9c"],[.36,"#cfc0a0"],[.46,"#b3ae87"],[.62,"#a9ad80"]],yard:[[-.62,"#b9b08e"],[-.44,"#c9bda2"],[-.2,"#cdc3ab"],[.2,"#cdc3ab"],[.44,"#c9bda2"],[.62,"#b9b08e"]],road:[[-.5,"#8e979e"],[-.2,"#949da3"],[.2,"#949da3"],[.5,"#8e979e"]],side:[[-.5,"#b3b8bb"],[.5,"#b3b8bb"]]},cM={path:-.024,yard:-.021,road:-.017,side:-.012};function lM(i){let t=i.length,e=n=>{let[s,r]=i[n],[a,o]=i[n+1],c=Math.hypot(a-s,o-r)||1;return[-(o-r)/c,(a-s)/c]};return i.map((n,s)=>{let r=e(Math.max(0,s-1)),a=e(Math.min(t-2,s)),o=Math.max(.5,1+r[0]*a[0]+r[1]*a[1]);return[(r[0]+a[0])/o,(r[1]+a[1])/o]})}var hM=i=>i.flatMap((t,e)=>{let n=i[e+1];if(!n)return[t];let s=Math.max(1,Math.ceil(Math.hypot(n[0]-t[0],n[1]-t[1])/3));return Array.from({length:s},(r,a)=>[Mt(t[0],n[0],a/s),Mt(t[1],n[1],a/s)])});function uM(i,t,e,n){let s=new ge,r=new ge,a=new ge,o=X(0,1,0),c=new pt("#eceeea"),l=(f,p,g,x,d,m)=>{let _=f.p.length/3,v=x.length;p.forEach(([M,S],b)=>x.forEach(([y,w])=>{let R=M+g[b][0]*y,E=S+g[b][1]*y,A=.94+(Hd(R*.7+30,E*.7+30)-.5)*.2;f.vertex(X(R,d,-E),o,R*m,-E*m,w.clone().multiplyScalar(A))}));for(let M=0;M<p.length-1;M++)for(let S=0;S<v-1;S++){let b=_+M*v+S;f.i.push(b,b+v,b+1,b+1,b+v,b+v+1)}};t.forEach(({kind:f,wide:p,line:g},x)=>{if(f==="foot")return;if(f==="cross"){let[[S,b],[y,w]]=[g[0],g.at(-1)],R=Math.hypot(y-S,w-b),E=[(y-S)/R,(w-b)/R];for(let A=.6;A<R-.6;A+=.9)l(a,[[S+E[0]*A,b+E[1]*A],[S+E[0]*(A+.45),b+E[1]*(A+.45)]],[[-E[1],E[0]],[-E[1],E[0]]],[[-p/2,c],[p/2,c]],-.006,1);return}let d=hM(g),m=lM(d),_=cM[f]+x*2e-5,v=S=>/^#[ab][39a]/.test("#"+S.getHexString()),M=S=>{let b=f==="path"?S.clone().lerp(n,v(S)?.45:.06):S;return f==="path"||f==="yard"?new pt(e.earth("#"+b.getHexString(),f==="path"&&v(S)?.8:.28)):b};if(l(f==="road"||f==="side"?r:s,d,m,oM[f].map(([S,b])=>[S*p,M(new pt(b))]),_,.42),f==="road"){for(let S of p>5?[-1,1]:[])l(a,d,m,[[S*(p/2-.55)-.07,c],[S*(p/2-.55)+.07,c]].sort((b,y)=>b[0]-y[0]),-.0075,1);if(p>8)for(let S=0;S+1<d.length;S+=2)l(a,d.slice(S,S+2),m.slice(S,S+2),[[-.07,c],[.07,c]],-.0075,1)}});let h=e.soil(0,"#fff").map,u=(f,p,g)=>{if(!f.i.length)return;let x=new de(f.done(),new Te({vertexColors:!0,side:we,polygonOffset:!0,polygonOffsetFactor:-g,polygonOffsetUnits:-g,...p}));x.receiveShadow=!0,x.renderOrder=g,i.add(x)};u(s,{map:h},1),u(r,{map:h},2),u(a,{},3)}function fM(i,t,e,n,s){let r=n<3||n===12,[a,o]=r?["#8d8e6c","#b9b093"]:n>9?["#7f8a54","#b2ab72"]:["#5f8a45","#9db873"],c=r?.13:.2,l=Ce(77),h=new ze(i,e.tuft,e.grass,{to:13}),u=new ze(i,e.tuft,e.grass,{from:13,to:60}),f=t.flatMap((m,_)=>m.line.slice(1).map((v,M)=>({k:_,a:m.line[M],b:v,half:m.wide/2-.25}))),p=m=>[0,1].flatMap(_=>[Math.min(...m.map(v=>v[_])),Math.max(...m.map(v=>v[_]))]),g=(m,_,v)=>m[0]<_[1]+v&&m[1]>_[0]-v&&m[2]<_[3]+v&&m[3]>_[2]-v,x=s.map(m=>({q:m,s:p(m)}));f.forEach(m=>m.s=p([m.a,m.b]));let d=(m,_,v,M)=>v.every(({a:S,b,half:y})=>{let w=b[0]-S[0],R=b[1]-S[1],E=ye(((m-S[0])*w+(_-S[1])*R)/(w*w+R*R||1),0,1);return Math.hypot(m-S[0]-w*E,_-S[1]-R*E)>y})&&!M.some(({q:S})=>hn(S,m,_));return t.forEach(({kind:m,wide:_,line:v},M)=>{if(m==="foot"||m==="cross"||m==="road"&&_>8)return;let S=m==="path";v.slice(1).forEach((b,y)=>{let w=v[y],R=Math.hypot(b[0]-w[0],b[1]-w[1]),E=[-(b[1]-w[1])/R,(b[0]-w[0])/R],A=p([w,b]),L=f.filter(T=>T.k!==M&&g(T.s,A,_+T.half)),P=x.filter(T=>g(T.s,A,_));for(let T=0;T<R*(S?15:9);T++){let N=l(),U=S&&l()<.22,F=U?(l()-.5)*_*.2:(l()<.5?-1:1)*_*(.44+l()*l()*.34),B=Mt(w[0],b[0],N)+E[0]*F,D=Mt(w[1],b[1],N)+E[1]*F;if(!d(B,D,L,P))continue;let O=c*(U?.42:.55+l()*.9),k=mt(a,o,l());h.add(Ne(B,-.03,-D,0,l()*It,0,O*1.1,O),k),T%4===0&&u.add(Ne(B,-.03,-D,0,l()*It,0,O*2.6,O*1.1),k)}})}),[h.ready(),u.ready()]}function dM(i,t,{kit:e,month:n,rest:s,focus:r,state:a}){let o=an(t),c=[],l=n<3||n===12,h=s?["#bdb98d",.75]:["#a8997f",0];i.add(gn(t,-.01,e.soil(h[1],h[0]),.35));let u=p=>c.push(new ji(i,t,o,{margin:.3,...p})),f=new pt;if(!s&&r&&lr(u,{map:e.soil(0,h[0]).map,color:e.earth(h[0]),litter:e.grass,lift:-.01,size:.5}),s||a?.weedy){let p=l?.42:.66,[g,x]=l?["#8f9258","#c6b581"]:n>9?["#7d8a4e","#c2b072"]:["#5c8c40","#a3c06a"],d=(m,_)=>(v,M,S,b,y)=>{let w=At(.25,.7,Hd(b*.3+10,y*.3+10));if(he(v,M,4)>m*(.3+w*.8))return!1;S.s=p*_*(.55+he(v,M,5)*.5),S.t=S.s*(.45+w*.5)*(.7+he(v,M,6)*.5),f.copy(mt(g,x,he(v,M,7))),S.c=f};r&&u({dp:.5,dq:.5,jitter:1,seed:61,put:d(.85,1),tiers:[{shapes:[e.weed],material:e.grass,from:0,to:7},{shapes:[e.weedFar],material:e.grass,from:7,to:20}]}),u({dp:1.1,dq:1.1,jitter:1,seed:65,put:d(1,1.7),tiers:[{shapes:[e.weedFar],material:e.grass,from:r?20:0,to:110}]})}return c.forEach(p=>p.ready()),c}function Wd({site:i,houses:t,fields:e}){let n=i.roads.filter(d=>d.line.length>1),s=n.some(d=>d.walk!==!1)?Vd(n):[];if(s.length||(n=aM(i.rings),s=Vd(n)),!s.length)throw Error("\u6B69\u3051\u308B\u9053\u304C\u3042\u308A\u307E\u305B\u3093");n=[...n,...rM(s)];let r=s.map(d=>d.x),a=s.map(d=>-d.z),o=[Math.min(...r),Math.min(...a)],c=[Math.max(...r),Math.max(...a)],l={L:c[0]-o[0],W:c[1]-o[1],at:()=>[(o[0]+c[0])/2,(o[1]+c[1])/2]},h=[4,6,8,10,1],u=t.map(d=>d.ring),f=new Map([...t,...i.plots].flatMap(d=>{let m=d.look?.ends?.find(_=>_.gap);return m?[[d.ring,m.to*Math.PI/180]]:[]}));function p(d){let[m,_]=sM(d),v=(P,T,N,U)=>{let F=(B,D,O)=>(D[0]-B[0])*(O[1]-B[1])-(D[1]-B[1])*(O[0]-B[0]);return F(P,T,N)*F(P,T,U)<0&&F(N,U,P)*F(N,U,T)<0},M=P=>u.some(T=>T!==d&&!hn(T,m,_)&&T.some((N,U)=>v([P.x,-P.z],[m,_],N,T[(U+1)%T.length]))),S=s.map(P=>({s:P,gap:hn(d,P.x,-P.z)?0:On(d,P.x,-P.z),far:Math.hypot(P.x-m,-P.z-_)})),b=Math.min(...S.map(P=>P.gap)),y=f.get(d),w=P=>{let T=Math.atan2(P.x-m,-P.z-_)-y;return Math.abs(Math.atan2(Math.sin(T),Math.cos(T)))};if(y!==void 0){let P=S.map(T=>({...T,off:w(T.s)})).filter(T=>T.gap<16&&T.off<.6).sort((T,N)=>Math.abs(T.gap-4)+T.off*9-Math.abs(N.gap-4)-N.off*9)[0];if(P)return{spot:P.s,yaw:Math.atan2(-(m-P.s.x),_+P.s.z)}}let R=S.filter(P=>P.gap<b+(u.includes(d)?20:9)).map(P=>({...P,cost:(u.includes(d)?Math.abs(P.gap-7)*1.5+(P.s.yard?0:8)+(-P.s.z>_?5:0):P.gap*1.5+P.far*.6)+(M(P.s)?14:0)})).sort((P,T)=>P.cost-T.cost)[0],E=(P,T)=>Math.atan2(-(P-R.s.x),-(T-R.s.z)),A=E(m,-_),L=R.s.links.map(P=>{let T=E(P.x,P.z)-A;return Math.atan2(Math.sin(T),Math.cos(T))}).sort((P,T)=>Math.abs(P)-Math.abs(T))[0]||0;return{spot:R.s,yaw:A+(u.includes(d)?0:ye(L,-.62,.62))}}function g(d,m,_=1/0){let v=new Map([[d,{d:0,by:null}]]),M=new Set([d]),S=new Set;for(;M.size;){let b=null;for(let y of M)(!b||v.get(y).d<v.get(b).d)&&(b=y);if(M.delete(b),S.add(b),b===m){let y=[];for(let w=b;w;w=v.get(w).by)y.unshift(w);return y}for(let y of b.links){let w=v.get(b).d+Math.hypot(y.x-b.x,y.z-b.z);S.has(y)||w>_||v.has(y)&&v.get(y).d<=w||(v.set(y,{d:w,by:b}),M.add(y))}}return m?null:v}function x(d,m,{kit:_,light:v,month:M,now:S}){let b=new Set(Object.values(_)),y=new ui,w=new bi,R=new Re,E=i.plots.map(D=>{let O=an(D.ring),[k,G]=O.at(0,0);return{p:D,b:O,x:k,y:G,r:Math.hypot(O.L,O.W)/2+1,full:!1,rough:!1,group:[],holder:null,last:null}}),A=(D,O)=>hn(D.p.ring,O.x,-O.z)?0:On(D.p.ring,O.x,-O.z),L=(D,O)=>Math.min(...O.map(k=>A(D,k))),P=D=>{D.holder&&(D.holder.traverse(O=>{O.isInstancedMesh&&O.dispose(),O.geometry&&!b.has(O.geometry)&&!Object.values(_).includes(O.geometry)&&O.geometry.dispose()}),d.remove(D.holder))};function T(D,O,k=!1){let{p:G}=D,J=new pn,V=S?G.state||{}:{},H=O?[{x:D.x,z:-D.y,y:0,within:!0}]:null,tt={kit:_,light:v,month:M,focus:H,own:G.look};P(D),k?(J.add(gn(G.ring,-.01,_.soil(G.rest?.75:.15,G.rest?"#bdb98d":"#c4b192"),.35)),D.group=[]):G.crop==="kiwi"?D.group=ba(J,G.ring,{...tt,stage:S?G.now:Sa(M),state:S?V:{pruned:!0}}).group:G.crop==="rice"?D.group=Ca(J,G.ring,{...tt,stage:S?G.now:iM(M),state:V}).group:G.parts?D.group=Na(J,G.ring,{...tt,house:!!G.house,parts:G.parts.map(it=>S?{crop:it.crop,stage:it.now,state:{...it.state,...V}}:{crop:it.crop,stage:it.year[M-1],state:{}})}).group:D.group=dM(J,G.ring,{...tt,rest:!!G.rest,state:V}),Object.assign(D,{holder:J,full:O,rough:!k,last:null}),d.add(J)}let N=new pt(["#b3a77c","#a5ad74","#8fae62","#86a860","#aaa870"][el(M)]);uM(d,n,_,N);let U=fM(d,n,_,M,[...i.plots.map(D=>D.ring),...u]),F=!1;return{group:[],fill:D=>{for(let O of U)O.fill(D);for(let O of E){let k=L(O,D);if(!(O.last!==null&&O.last>112&&k>112)){O.last=k;for(let G of O.group)G.fill(D)}}},start(D){for(let O of E){let k=L(O,[D]);T(O,k<jh*.5,k>=jh*.5)}F=!0},near(D){let O=0;for(let k of E)!k.full&&L(k,[D])<jh*.5&&(T(k,!0),O++);return O},next(D){let O=F?E.map(J=>({i:J,d:L(J,[D])})).filter(({i:J,d:V})=>!J.full&&(V<110||!J.rough)).sort((J,V)=>J.d-V.d):[];if(!O.length)return!1;let{i:k,d:G}=O[0];T(k,G<110);for(let J of k.group)J.fill([D]);return k.last=L(k,[D]),!0},renew(D,O,k){let G=E[D];if(G){G.p=O,T(G,!0);for(let J of G.group)J.fill([k])}},bare(D,O){for(let k of E)if(L(k,[D])<O){k.last=null;for(let G of k.group)G.cast?G.fill(null):G.back?(G.mesh.castShadow=!0,G.fill([D],[9,1/0])):G.shadow&&G.fill([D],[0,9])}},cull(D,O){w.setFromProjectionMatrix(R.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse));for(let k of E)k.holder.visible=O||w.intersectsSphere(y.set(X(k.x,1,-k.y),k.r))}}}return{months:h,airs:h.map(el),air:el,land:h.map(d=>nM[el(d)]),grow:x,stop:p,route:g,roads:n,stands:()=>({box:l,spots:s,pitch:()=>-.05})}}var ns=Math.PI/180,SS=tn(24,77),tu=Math.sqrt,Rn=([i,t,e],[n,s,r],a,o)=>{let c=n-i,l=s-t,h=r-e,u=c*c+l*l+h*h||1,f=(p,g,x)=>{let d=p-i,m=g-t,_=x-e,v=Math.min(1,Math.max(0,(d*c+m*l+_*h)/u)),M=d-c*v,S=m-l*v,b=_-h*v;return f.t=v,tu(M*M+S*S+b*b)-a-(o-a)*v};return f},Cn=([i,t,e],[n,s,r])=>{let a=(o,c,l)=>{let h=(o-i)/n,u=(c-t)/s,f=(l-e)/r,p=tu(h*h+u*u+f*f),g=h/n,x=u/s,d=f/r,m=tu(g*g+x*x+d*d);return m<1e-6?-Math.min(n,s,r):p*(p-1)/m};return a.t=.5,a},Jd=(i,t,e)=>{let n=e-Math.abs(i-t);return n>0?Math.min(i,t)-n*n/e/4:Math.min(i,t)},eu=(i,t,e,n,s)=>{let r=9;for(let a=0;a<i.length;a++)r=Jd(r,i[a](e,n,s),t[a]);return r};function nu(i,[t,e],n){let s=[0,1,2].map(_=>Math.ceil((e[_]-t[_])/n)+1),[r,a,o]=s,c=new Float32Array(r*a*o),l=(_,v,M)=>_+r*(v+a*M),h=new Int32Array(r*a*o).fill(-1),u=[],f=[],p=4,g=p*n*1.45;for(let _=0;_<o;_+=p)for(let v=0;v<a;v+=p)for(let M=0;M<r;M+=p){let S=i(t[0]+(M+1.5)*n,t[1]+(v+1.5)*n,t[2]+(_+1.5)*n),b=Math.abs(S)>g;for(let y=_;y<Math.min(o,_+p);y++)for(let w=v;w<Math.min(a,v+p);w++)for(let R=M;R<Math.min(r,M+p);R++)c[l(R,w,y)]=b?S:i(t[0]+R*n,t[1]+w*n,t[2]+y*n)}let x=[];for(let _=0;_<8;_++)for(let v of[1,2,4])_&v||x.push([_,_|v]);for(let _=0;_<o-1;_++)for(let v=0;v<a-1;v++)for(let M=0;M<r-1;M++){let S=w=>c[l(M+(w&1),v+(w>>1&1),_+(w>>2&1))],b=[0,0,0],y=0;for(let[w,R]of x){let E=S(w),A=S(R);if(E<0==A<0)continue;let L=E/(E-A);for(let P=0;P<3;P++)b[P]+=Mt(w>>P&1,R>>P&1,L);y++}y&&(h[l(M,v,_)]=u.length/3,u.push(t[0]+(M+b[0]/y)*n,t[1]+(v+b[1]/y)*n,t[2]+(_+b[2]/y)*n))}for(let _=1;_<o-1;_++)for(let v=1;v<a-1;v++)for(let M=1;M<r-1;M++){let S=c[l(M,v,_)]<0,b=(y,w,R,E,A)=>{c[y]<0!==S&&(S?f.push(w,R,E,w,E,A):f.push(w,E,R,w,A,E))};b(l(M+1,v,_),h[l(M,v-1,_-1)],h[l(M,v,_-1)],h[l(M,v,_)],h[l(M,v-1,_)]),b(l(M,v+1,_),h[l(M-1,v,_-1)],h[l(M-1,v,_)],h[l(M,v,_)],h[l(M,v,_-1)]),b(l(M,v,_+1),h[l(M-1,v-1,_)],h[l(M,v-1,_)],h[l(M,v,_)],h[l(M-1,v,_)])}let d=n*.5,m=new Float32Array(u.length);for(let _=0;_<u.length;_+=3){let[v,M,S]=[u[_],u[_+1],u[_+2]],b=[i(v+d,M,S)-i(v-d,M,S),i(v,M+d,S)-i(v,M-d,S),i(v,M,S+d)-i(v,M,S-d)],y=Math.hypot(...b)||1;b.forEach((w,R)=>m[_+R]=w/y)}return{p:new Float32Array(u),n:m,faces:f}}var nl=[20.8,26.2,.6],il=[.24,.96,.12],Xd=(i,t,e,n)=>n[0]*.18-n[1]*.3+n[2]*.93,Ai=(i,t,e,n,s={})=>({coat:(r,a,o)=>{let c=Mt(i,t,r),l=s.inner?s.inner(c,a,o):0;return[n+c*e,(s.dark??.85)*(1-l),l*(s.cream??.8),s.tone??.3]},...s});function mM(){let i=(r,a)=>({len:1.5,comb:[-.7,-.6,0],k:5,coat:(o,c,l)=>{let h=Mt(r,a,o),u=Xd(...c,l),f=At(.62,.9,h);return[h*4.6+c[2]*.05,(1-At(.42,.92,u)*At(18,12.5,c[1]))*(1-f*.6),At(.55,.95,u)*At(17,11,c[1])*(1-f*.7),Mt(.55,.2,At(-.5,.7,u))*(1-f*.35)]}}),t=[.92,-.25,.2],e=(r,a,o)=>At(.25,.95,o[0]*t[0]+o[1]*t[1]+o[2]*t[2])*(1-r*.55),n=(r,a,o)=>At(-.2,.55,-o[0]*.5+o[1]*.55-o[2]*.1)*.9;return[[Cn([0,8.2,0],[9.6,8.3,9]),i(0,.1)],[Rn([0,8.8,0],[9,14.2,0],8.8,9),i(0,.45)],[Rn([9,14.2,0],[18.5,19,-.2],9,7.4),i(.45,.86)],[Cn([9,9.2,5],[9.4,7.4,6.2]),{len:1.7,comb:[-.3,-.8,.1],k:5,coat:(r,a,o)=>{let c=Xd(...a,o),l=At(15.5,11,a[1]);return[a[0]*.24,.75*(1-At(.1,.7,c)*l),At(0,.55,c)*l,.18]}}],[Cn([19.2,17.4,1],[7,8,7]),i(.86,.95)],[Rn([19.4,20,0],[21.4,28,.8],6.7,5.9),{len:1.3,comb:[-.1,-1,0],k:4,coat:(r,a,o)=>[r*2.2+.2,.42*(1-At(.2,.8,o[2])),.14*At(0,.7,o[2]),.26]}],[Cn([17.6,15.2,5.2],[4.5,6,3.9]),Ai(0,.2,5,.1,{len:1.1,comb:[.3,-.9,.1],k:3.5})],[Rn([18.2,14.6,5.8],[24.2,8.6,8.4],3.7,2.75),Ai(.1,.55,5,.1,{len:.8,comb:[.6,-.7,.2],k:2.5})],[Rn([24.2,8.6,8.4],[29.2,3.1,10],2.7,2.15),Ai(.55,1,5,.1,{len:.55,comb:[.6,-.7,.2],k:1.4,dark:.9})],[Cn([30.2,2.2,10.3],[2,1.6,1.9]),{len:.35,comb:[.9,-.3,.2],k:1.6,coat:()=>[0,0,.08,.24]}],[Cn([22,16,-4.4],[4.3,6,3.8]),Ai(0,.2,5,.4,{len:1.1,comb:[.3,-.9,0],k:3.5})],[Rn([22.4,15,-5],[26.4,8.6,-7.4],3.5,2.7),Ai(.1,.55,5,.4,{len:.8,comb:[.5,-.8,-.2],k:2.5})],[Rn([26.4,8.6,-7.4],[29.4,3,-8.4],2.6,2.1),Ai(.55,1,5,.4,{len:.55,comb:[.5,-.8,-.2],k:1.4,dark:.9})],[Cn([30.4,2.2,-8.5],[2,1.6,1.9]),{len:.35,comb:[.9,-.3,0],k:1.6,coat:()=>[0,0,.08,.24]}],[Rn([.6,9.6,3.6],[.8,9,13],7,4.7),Ai(0,.5,6,.15,{len:1.3,comb:[-.1,-.2,.9],k:3.5,dark:1,tone:.24,inner:e})],[Rn([.8,9,13],[-1.8,3.7,21.8],4.5,2.5),Ai(.5,1,6,.15,{len:.8,comb:[-.1,-.4,.9],k:1.8,dark:.85,tone:.22,inner:e})],[Rn([-1.8,3.4,21.6],[-2.7,3.5,25.6],2.3,1.9),{len:.4,comb:[0,0,1],k:1.6,coat:(r,a,o)=>[0,0,.05,.2]}],[Rn([9.4,6.4,5],[13,5.4,13],5.8,3.9),Ai(0,.5,6,.6,{len:1.3,comb:[.2,-.2,.9],k:3.5,inner:n,tone:.12})],[Rn([13,5.4,13],[11.6,3.3,20.2],3.7,2.4),Ai(.5,1,6,.6,{len:.8,comb:[0,-.3,.9],k:1.8,dark:.6,inner:n,tone:.12})],[Rn([11.6,3.1,20.2],[11.3,4.6,23.2],2.2,1.9),{len:.4,comb:[0,.4,.9],k:1.6,coat:(r,a,o)=>[0,0,.05,.2]}]]}function gM(i,t,e,n,s){let r=X(...t).normalize(),a=X().crossVectors(r,X(...e)).normalize(),o=X().crossVectors(a,r),c=X(),l=[[-1.62,-.35],[-.58,.25],[.58,.25],[1.62,-.35]],h=[[Cn([0,0,-.4],[2.25,1.6,2.5]),1],...l.map(([S,b])=>[Cn([S,-.22,1.75+b],[.86,.98,1.15]),.42])],u=h.map(S=>S[0]),f=h.map(S=>S[1]),p=(S,b,y)=>eu(u,f,S,b,y),x=nu((S,b,y)=>(c.set(S-i[0],b-i[1],y-i[2]).divideScalar(n),p(c.dot(a),c.dot(o),c.dot(r))*n),[i.map(S=>S-4.2*n),i.map(S=>S+4.2*n)],.46),d=x.p.length/3,m=new Float32Array(d*4),_=new Float32Array(d*4),v=new Float32Array(d*3),M=new Float32Array(d);for(let S=0;S<d;S++){c.set(x.p[S*3]-i[0],x.p[S*3+1]-i[1],x.p[S*3+2]-i[2]).divideScalar(n);let b=c.dot(a),y=c.dot(o),w=c.dot(r),R=-(x.n[S*3]*o.x+x.n[S*3+1]*o.y+x.n[S*3+2]*o.z),E=At(.3,.1,Math.min(...[-1.1,0,1.1].map(L=>Math.abs(b-L))))*At(1.2,1.9,w),A=At(.35,.6,R)*Math.max(...l.map(([L,P])=>At(.82,.55,Math.hypot((b-L)*1.15,(w-1.75-P)*.8))),At(1.4,1.1,Math.hypot(b*.95,(w+.75)*1.25)));m.set([0,E*.75,.1*(1-A),Mt(.1,s?.42:.2,At(-.1,.6,R))+1.6*A],S*4),_.set([r.x,r.y,r.z,Mt(.38,.05,Math.max(A,E))],S*4),v.set([r.x,r.y,r.z],S*3)}return{...x,coat:m,comb:_,axis:v,sway:M}}var xM=[[[31.2,1.9,10.5],[.96,-.12,.26],[.1,1,0],1.16,0],[[31.4,1.85,-8.6],[.99,-.12,-.05],[.1,1,0],1.14,0],[[-2.9,3.9,27.2],[-.12,.86,.5],[-.02,.5,-.86],1.05,1],[[11.1,5.4,24.4],[0,.9,.42],[.04,.42,-.9],1.02,1]];function _M(i){let t={faces:[]},e=0;for(let n of["p","n","coat","comb","axis","sway"]){let s=new Float32Array(i.reduce((a,o)=>a+o[n].length,0)),r=0;for(let a of i)s.set(a[n],r),r+=a[n].length;t[n]=s}for(let n of i){for(let s of n.faces)t.faces.push(s+e);e+=n.p.length/3}return t}var $d=null;function MM(){let i=mM(),t=i.map(h=>h[0]),e=i.map(h=>h[1].k),n=$d=(h,u,f)=>Math.max(eu(t,e,h,u,f),.15-u),s=nu(n,[[-12,-.6,-14],[36,33,31]],.95),r=s.p.length/3,a=new Float32Array(r*4),o=new Float32Array(r*4),c=new Float32Array(r*3),l=new Float32Array(r);for(let h=0;h<r;h++){let u=[s.p[h*3],s.p[h*3+1],s.p[h*3+2]],f=[s.n[h*3],s.n[h*3+1],s.n[h*3+2]],p=[];for(let S=0;S<t.length;S++){let b=t[S](u[0],u[1],u[2]);if(p.length>3&&b>=p[3].d)continue;let y=p.length;for(;y&&p[y-1].d>b;)y--;p.splice(y,0,{d:b,t:t[S].t,o:i[S][1]}),p.length>4&&p.pop()}let g=[0,0,0,0],x=[0,0,0,0],d=0;p.forEach((S,b)=>{let y=Math.exp(-(S.d-p[0].d)*1.5),w=S.o.coat(S.t,u,f);d+=y,b||(g[0]=w[0]*1e3);for(let R=1;R<4;R++)g[R]+=w[R]*y;S.o.comb.forEach((R,E)=>x[E]+=R*y),x[3]+=S.o.len*y}),a.set([g[0]/1e3,g[1]/d*(p[1].o.coat===p[0].o.coat?1:At(0,1.1,p[1].d-p[0].d)*.45+.55),g[2]/d,g[3]/d],h*4);let m=(u[0]-nl[0])*il[0]+(u[1]-nl[1])*il[1]+(u[2]-nl[2])*il[2],_=Math.hypot(u[0]-20.6,u[2]-.4)<11?1:0,v=p[0].o.comb,M=Math.hypot(...v)||1;l[h]=At(-6.5,1.6,m)*_,c.set(v.map(S=>S/M),h*3),o.set([x[0]/d,x[1]/d,x[2]/d,x[3]/d*(_?Mt(.12,1,At(.5,1.5,Math.abs(m+1.4))):1)*At(0,1.6,u[1]+.3)],h*4)}return _M([{...s,coat:a,comb:o,axis:c,sway:l},...xM.map(h=>gM(...h))])}var yM=[21.4,31.6,1.6],Ri=[2.75,.1,4.05];function vM(){let i=[[Cn([0,.3,-.4],[6.3,5.5,5.9]),2],[Cn([3.7,-1.8,1],[3.7,3.3,3.5]),2.4],[Cn([-3.7,-1.8,1],[3.7,3.3,3.5]),2.4],[Cn([0,-3.6,-1.6],[5.5,4.6,5]),3],[Rn([0,1.6,4.1],[0,-1.1,6.1],2.2,1.1),1.8],[Cn([1.3,-2.15,5.55],[1.8,1.35,1.6]),.8],[Cn([-1.3,-2.15,5.55],[1.8,1.35,1.6]),.8],[Cn([0,-3.5,4.7],[1.7,1.1,1.5]),1.2],[Rn([1.6,1.5,4.2],[4.1,1.2,3],1.15,1),1],[Rn([-1.6,1.5,4.2],[-4.1,1.2,3],1.15,1),1]],t=i.map(h=>h[0]),e=i.map(h=>h[1]),s=nu((h,u,f)=>{let p=eu(t,e,h,u,f),g=Math.abs(h)-Ri[0],x=(1-Math.hypot(g/1.22,(u-Ri[1]-g*.24)/.66,(f-Ri[2]-.7)/1.5))*.7;return-Jd(-p,-x,.25)},[[-8.4,-9,-8.5],[8.4,7.5,8.5]],.4),r=s.p.length/3,a=new Float32Array(r*4),o=new Float32Array(r*4),c=new Float32Array(r).fill(1),l=new Float32Array(r*3);for(let h=0;h<r;h++)l.set([0,.28,-.96],h*3);for(let h=0;h<r;h++){let[u,f,p]=[s.p[h*3],s.p[h*3+1],s.p[h*3+2]],g=Math.abs(u)-Ri[0],x=p>2.5?Math.hypot(g/1.22,(f-Ri[1]-g*.24)/.66):9,d=Math.hypot(u,f+1,p-6)||1;o.set([u/d,(f+1)/d,(p-6)/d,Mt(.22,.95,At(6,-1,p))*At(1.05,2.2,x)*(f<-2.4&&p<3?1.25:1)],h*4)}return{...s,coat:a,comb:o,sway:c,axis:l}}var SM=(i,t)=>{let e=new pt(t);return`const vec3 ${i}=vec3(${[e.r,e.g,e.b].map(n=>n.toFixed(4))});`},bM=[["LIGHT","#9f958a"],["GREY","#716962"],["DARK","#1f1b19"],["CREAM","#c9b698"],["WHITE","#c4baac"],["TAN","#806a58"],["SOLE","#231d1b"],["RIM","#211b19"]].map(i=>SM(...i)).join(`
`),Kd=`uniform mat4 uHead; attribute vec4 comb; attribute float sway;
  vec3 bend(vec3 p,float w){return mix(p,(uHead*vec4(p,1.)).xyz,w);} vec3 turn(vec3 n,float w){return normalize(mix(n,mat3(uHead)*n,w));}`;function wM(i,t){let e=$n(new Te({side:we}),{glow:.16,warm:[1,.98,.94]}),n=e.onBeforeCompile;return e.defines={[i]:1},e.alphaToCoverage=!0,e.onBeforeCompile=s=>{n(s),Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
      ${Kd} attribute float layer; attribute vec4 coat; attribute vec3 axis; flat varying vec3 vAxis; varying vec3 vRoot; varying float vLayer; varying vec4 vCoat; varying float vLong;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=turn(normal,sway);").replace("#include <begin_vertex>",`float h=layer*comb.w; vec3 lay=turn(comb.xyz+vec3(0.,-.15,0.),sway); lay-=objectNormal*dot(lay,objectNormal)*.8;
        vec3 transformed=bend(position,sway)+objectNormal*h*(1.-.35*layer)+lay*h*layer*.75;
        vRoot=position; vAxis=axis; vLayer=layer; vCoat=coat; vLong=comb.w;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      flat varying vec3 vAxis; varying vec3 vRoot; varying float vLayer; varying vec4 vCoat; varying float vLong; uniform float uCell;
      ${bM}
      float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float cloud(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
      vec3 face(vec3 p){
        float ax=abs(p.x), w=cloud(p*1.1)-.5, bx=ax-${Ri[0]}, e=p.z>2.5?length(vec2(bx/1.22,(p.y-${Ri[1]}-bx*.24)/.66)):9.;
        vec3 c=mix(mix(LIGHT,GREY,.45),GREY,smoothstep(1.5,5.,p.y)*.8);
        c=mix(c,LIGHT,smoothstep(-1.,-3.6,p.y)*.8);
        c=mix(c,LIGHT*1.15,smoothstep(2.5,1.6,e)*.75);
        float top=smoothstep(1.35,2.3,p.y), line=0.;
        for(int k=0;k<4;k++){float n=float(k),x0=(.05+n*1.12)*(.66+.11*p.y);line=max(line,smoothstep(.36,.14,abs(ax-x0+w*.55))*smoothstep(-.32,-.12,cloud(vec3(n*7.,p.y*.55+n*3.,p.z*.45))-.62+n*-.02));}
        c=mix(c,DARK,line*top*.92*smoothstep(5.2,4.,ax));
        float back=4.6-p.z, y1=.2-back*.26+w*.5, y2=y1-1.9;
        float cheek=max(smoothstep(.55,.25,abs(p.y-y1)),smoothstep(.55,.25,abs(p.y-y2)));
        c=mix(c,DARK,cheek*smoothstep(3.4,4.3,ax)*.7*smoothstep(-4.5,-1.,p.z));
        c=mix(c,TAN,smoothstep(1.35,.5,ax)*smoothstep(4.3,5.2,p.z)*smoothstep(-1.7,-1.1,p.y)*smoothstep(2.4,.4,p.y)*.8);
        c=mix(c,WHITE,smoothstep(4.0,5.0,p.z)*smoothstep(-.95,-1.6,p.y));
        c=mix(c,DARK,smoothstep(.20,.10,distance(vec2(fract(ax*1.6+.2)-.5,fract(p.y*1.7)-.5)*.6,vec2(0.)))*step(1.1,ax)*step(ax,2.9)*step(-2.9,p.y)*step(p.y,-1.7)*smoothstep(4.8,5.6,p.z)*.6);
        c=mix(c,WHITE,smoothstep(3.6,4.4,p.z)*smoothstep(-2.8,-3.3,p.y)*.9);
        c=mix(c,DARK,smoothstep(.34,.14,abs(p.y-(.05-(ax-3.6)*.42)))*smoothstep(3.5,3.9,ax)*smoothstep(5.6,4.6,ax)*.85);
        return mix(c,RIM,smoothstep(1.26,1.08,e));
      }
      vec3 fleece(vec3 p,vec4 k){
        float s=sin((k.x+(cloud(p*.42)-.5)*.75)*6.2832), band=smoothstep(-.42,.12,s);
        vec3 c=mix(LIGHT,GREY,clamp(k.w*1.5,0.,1.));
        c=mix(c,DARK,band*clamp(k.y,0.,1.)*.93);
        c=mix(c,CREAM,clamp(k.z,0.,1.));
        return mix(c,SOLE,clamp(k.w-.8,0.,1.));
      }`).replace("#include <color_fragment>",`
      vec3 flow=(vRoot-vAxis*dot(vRoot,vAxis)*.84)/uCell, cell=floor(flow), q=fract(flow)-.5; q-=(vec3(hash(cell+3.1),hash(cell+7.7),hash(cell+11.3))-.5)*.6;
      float blur=smoothstep(.7,1.7,length(fwidth(flow))), one=mix(hash(cell),.5,blur), tuft=cloud(vRoot*.9);
      float tall=mix(.45,1.,one)*mix(.7,1.,tuft);
      if(vLayer>.001){float far=length(q)*1.35, thin=mix(.86,.16,vLayer/tall), a=mix(vLayer>tall?0.:1.-smoothstep(thin-.12,thin+.12,far),clamp(1.05-2.6*vLayer/mix(.7,1.,tuft),0.,1.),blur); if(a<.12)discard; diffuseColor.a=a;}
      #ifdef FACE
        vec3 hue=face(vRoot);
      #else
        vec3 hue=fleece(vRoot,vCoat);
      #endif
      hue*=mix(mix(.74,1.10,vLong<.05?.85:vLayer),.46,blur)*(.90+.20*one);
      diffuseColor.rgb=hue;`)},e}function qd(i,t){let e=new ei({color:"#0f1012",transparent:!0,opacity:.4,side:we,depthWrite:!1,stencilWrite:!0,stencilRef:0,stencilFunc:lh,stencilZPass:ch});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,i,{sunDir:{value:t}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${Kd} uniform vec3 sunDir;`).replace("#include <begin_vertex>","vec3 transformed=bend(position,sway);").replace("#include <project_vertex>","vec4 onLand=modelMatrix*vec4(transformed,1.);onLand.xyz-=sunDir*((onLand.y+.018)/sunDir.y);vec4 mvPosition=viewMatrix*onLand;gl_Position=projectionMatrix*mvPosition;")},e}var Oa=16;function EM({p:i,n:t,faces:e,coat:n,comb:s,sway:r,axis:a}){let o=new sa,c=(l,h,u)=>o.setAttribute(l,new Ge(h,u));return c("position",i,3),c("normal",t,3),c("coat",n,4),c("comb",s,4),c("axis",a,3),c("sway",r,1),o.setIndex(e),o.setAttribute("layer",new fs(new Float32Array(Oa).map((l,h)=>h/(Oa-1)),1)),o.instanceCount=Oa,o}var is=26,Qn=12;function TM(){let i=(is+1)*(Qn+1),t={p:new Float32Array(i*3),n:new Float32Array(i*3),coat:new Float32Array(i*4),comb:new Float32Array(i*4),sway:new Float32Array(i),axis:new Float32Array(i*3),faces:[]};for(let e=0;e<i;e++)t.axis[e*3]=1;for(let e=0;e<=is;e++)for(let n=0;n<=Qn;n++){let s=e*(Qn+1)+n,r=e/is;t.coat.set([r*6.2+.45,r>.76?0:1,0,r>.76?.8+1.05*At(.76,.84,r):.26],s*4),t.comb[s*4+3]=2.3*At(1.03,.88,r)+.3,e<is&&n<Qn&&t.faces.push(s,s+1,s+Qn+1,s+1,s+Qn+2,s+Qn+1)}t.root=new Float32Array(i*3);for(let e=0;e<=is;e++)for(let n=0;n<=Qn;n++){let s=n/Qn*Math.PI*2;t.root.set([e*1.15,Math.cos(s)*2,Math.sin(s)*2],(e*(Qn+1)+n)*3)}return t}function Yd(i,t,e){let n=X(-7.2,4.6,-2.5),s=30/is,r=Math.sin(t*2.5)*e,a=Math.sin(t*2.5-1.1)*e,o=Math.max(0,Math.sin(t*1.25+.6))*e,c=X(0,1,0),l=X(),h=X(),u=X();for(let f=0;f<=is;f++){let p=f/is,g=(-168+p*62+r*p*30+a*p*p*46)*ns,x=Mt(2,1.6,p)*At(1.03,.9,p)*At(-.12,.05,p)+.05,d=(-26*At(.35,0,p)+(o*78-4)*At(.55,1,p))*ns;l.set(Math.cos(d)*Math.cos(g),Math.sin(d),-Math.cos(d)*Math.sin(g)),h.crossVectors(l,c).normalize(),u.crossVectors(h,l);for(let m=0;m<=Qn;m++){let _=m/Qn*Math.PI*2,v=Math.cos(_),M=Math.sin(_),S=f*(Qn+1)+m,b=[u.x*v+h.x*M,u.y*v+h.y*M,u.z*v+h.z*M];i.n.set(b,S*3),i.p.set([n.x+b[0]*x,Math.max(.1,n.y+b[1]*x),n.z+b[2]*x],S*3),i.comb[S*4]=l.x*.9,i.comb[S*4+1]=l.y*.9,i.comb[S*4+2]=l.z*.9}n.addScaledVector(l,s),n.y=Math.max(n.y,2.3)}}var AM=()=>yn("cat-eye",96,96,()=>(i,t)=>{let e=(i-.5)*2,n=(t-.5)*2,s=Math.hypot(e,n),r=Math.abs(e)<.17*Math.sqrt(Math.max(0,1-n*n/.62));if(Math.hypot(e+.22,n-.34)<.12)return[1,1,1];if(r)return[.03,.03,.03];if(s>.9)return[.1,.08,.07];let o=At(.2,.9,s);return[Mt(.62,.36,o),Mt(.62,.42,o),Mt(.3,.18,o)]}),RM=()=>yn("cat-collar",256,32,()=>(i,t)=>{let e=i*14%1-.5,n=e*2.6,s=(t-.46)*2.7,r=n*n+s*s-.42;return r*r*r-n*n*s*s*s*1.6<0?[.95,.9,.86]:[.7,.05,.1]});function Zd(i,t){let e=Z("#77716a"),n=Z("#4a4541"),s=Z("#a59b91"),r=Z("#8d7a70"),a=3.05,o=4.7,c=X(t*3.95,3.7,-.5),l=X(t*.42,.89,-.06).normalize(),h=X(t*.34,-.05,.94).normalize(),u=X().crossVectors(l,h).normalize().multiplyScalar(-t),f=10,p=7,g=(d,m,_)=>{let v=d/f*2-1,M=m/p,S=a*(1-Math.pow(M,1.25))*(1+.1*Math.sin(M*3.1)),b=v*1.45;return c.clone().addScaledVector(u,Math.sin(b)*S).addScaledVector(h,-Math.cos(b)*S*.62+S*.36+_*.16).addScaledVector(l,M*o-(1-M)*Math.abs(v)*.9)};for(let d=0;d<f;d++)for(let m=0;m<p;m++){let _=Math.abs((d+.5)/f*2-1),v=(m+.5)/p;i.face([g(d,m,0),g(d+1,m,0),g(d+1,m+1,0),g(d,m+1,0)],e.clone().lerp(n,At(.35,1,v)*.55)),i.face([g(d+1,m,1),g(d,m,1),g(d,m+1,1),g(d+1,m+1,1)],r.clone().lerp(s,At(.35,.85,_)).lerp(n,At(.55,1,v)*.45))}let x=Ce(t>0?3:8);for(let d=0;d<16;d++){let m=(x()-.5)*1.3,_=c.clone().addScaledVector(u,m*a*.8+t*-.4).addScaledVector(h,.5).addScaledVector(l,.3+x()*.8),v=_.clone().addScaledVector(l,1.6+x()*1.6).addScaledVector(u,(x()-.3)*1.4).addScaledVector(h,.35);i.tube([_,_.clone().lerp(v,.6).addScaledVector(h,.12),v],[.09,.06,.015],Z("#e2dacd"),3)}}var Ua=[],iu=()=>(Ua.length<2&&Ua.push(Ua.length?vM():MM()),Ua.length>1);function Qd(i,{at:t,turn:e=0,size:n=1},{dir:s}){let r=new pn,a=new pn;r.position.set(t[0],-.03,-t[1]),r.rotation.y=Math.PI-e*ns,r.scale.setScalar(.0112*n),r.add(a),a.position.set(-12,0,-6),i.add(r);let o=new Re,c={value:new Re},l={uHead:c},h=ot=>({uCell:{value:ot}}),u=s.clone().normalize();u.y<.12&&(u.y=.12);let f={body:{uHead:{value:o},...h(.19)},head:{uHead:{value:new Re},...h(.135)},tail:{uHead:c,...h(.21)}};for(;!iu(););let[p,g]=Ua,x=TM(),d=[],m=(ot,lt,xt,Lt)=>{let Tt=EM(ot),Rt=new de(Tt,wM(lt,xt));Rt.frustumCulled=!1,Rt.receiveShadow=!0,Lt.add(Rt);let wt=new de(Tt,qd(xt,u));return wt.frustumCulled=!1,wt.renderOrder=-.5,Lt.add(wt),wt.onBeforeRender=()=>{Tt.instanceCount=1},wt.onAfterRender=()=>{Tt.instanceCount=Tt.userData.layers},Tt.userData.layers=Oa,d.push(Rt),Rt};m(p,"BODY",f.body,a);let _=new pn,v=new pn;_.matrixAutoUpdate=!1,a.add(_),v.position.set(...yM),v.scale.setScalar(1.1),_.add(v),m(g,"FACE",f.head,v),Yd(x,0,1);let M=m({...x,p:x.p},"TAIL",f.tail,a),S=M.geometry;S.setAttribute("root",new Ge(x.root,3));{let ot=M.material.onBeforeCompile;M.material.onBeforeCompile=lt=>{ot(lt),lt.vertexShader=lt.vertexShader.replace("attribute float layer;","attribute float layer; attribute vec3 root;").replace("vRoot=position;","vRoot=root;")},M.material.customProgramCacheKey=()=>"cat-tail"}let b=new ge;Zd(b,1),Zd(b,-1);let y=(ot,lt,xt)=>{let Lt=b.p.length/3,Tt=10,Rt=7;for(let wt=0;wt<=Rt;wt++)for(let Gt=0;Gt<=Tt;Gt++){let Xt=wt/Rt*Math.PI,W=Gt/Tt*Math.PI*2,ce=X(Math.sin(Xt)*Math.cos(W),Math.cos(Xt),Math.sin(Xt)*Math.sin(W));b.vertex(X(ot[0]+ce.x*lt[0],ot[1]+ce.y*lt[1],ot[2]+ce.z*lt[2]),ce,0,0,xt)}for(let wt=0;wt<Rt;wt++)for(let Gt=0;Gt<Tt;Gt++){let Xt=Lt+wt*(Tt+1)+Gt,W=Xt+Tt+1;b.i.push(Xt,Xt+1,W,W,Xt+1,W+1)}},w=Z("#85503f");y([0,-1,7],[.86,.44,.46],w),y([0,-1.32,7.06],[.42,.4,.38],w);let R=Z("#3a2b28");b.tube([X(0,-1.55,7.12),X(0,-2.15,7.1)],[.06,.06],R,4);for(let ot of[-1,1])b.tube([X(0,-2.15,7.1),X(ot*.55,-2.55,6.98),X(ot*1.25,-2.62,6.62),X(ot*1.9,-2.35,6.05)],[.07,.07,.06,.03],R,4);let E=new Te({vertexColors:!0,side:we}),A=new de(b.done(),E);A.receiveShadow=!0,v.add(A);let L=new de(A.geometry,qd(l,u));L.frustumCulled=!1,L.renderOrder=-.5,v.add(L);let P=Ce(12),T=[];for(let ot of[-1,1])for(let lt=0;lt<7;lt++){let xt=-1.75-lt%4*.28,Lt=6.5+P()*3,Tt=(lt-3)*.11,Rt=X(ot*(1.5+P()*.8),xt,6.3),wt=Rt.clone().add(X(ot*Lt*.55,Lt*(Tt*.5+.03),-.6)),Gt=Rt.clone().add(X(ot*Lt,Lt*(Tt-.1),-2.2));T.push(...Rt,...wt,...wt,...Gt)}let N=new $e;N.setAttribute("position",new Ge(new Float32Array(T),3));let U=new fi(N,new ni({color:"#f4f1ea",transparent:!0,opacity:.75}));v.add(U);let F=[],B=new Nn({map:AM(),shininess:120,specular:"#8a8a80"}),D=new Te({color:"#6f675f",side:we}),O=new Te({color:"#2a2523",side:we});for(let ot of[-1,1]){let lt=new pn;lt.position.set(ot*Ri[0],Ri[1],Ri[2]),lt.rotation.y=ot*.3,v.add(lt);let xt=new gs(1.12,20,14),Lt=xt.attributes.uv,Tt=xt.attributes.position;for(let Xt=0;Xt<Lt.count;Xt++)Lt.setXY(Xt,Tt.getX(Xt)/2.1+.5,Tt.getY(Xt)/2.1+.5);lt.add(new de(xt,B));let Rt=(Xt,W,ce)=>new gs(Xt,18,8,Math.PI,Math.PI,W,ce),wt=new pn,Gt=new pn;wt.add(new de(Rt(1.2,0,Math.PI/2),D),new de(Rt(1.225,Math.PI/2-.17,.17),O)),Gt.add(new de(Rt(1.19,Math.PI/2,Math.PI/2),D),new de(Rt(1.215,Math.PI/2,.14),O)),wt.children.concat(Gt.children).forEach(Xt=>Xt.scale.z=-1),wt.rotation.order=Gt.rotation.order="ZXY",wt.rotation.z=ot*.17,Gt.rotation.z=ot*.12,lt.add(wt,Gt),F.push({up:wt,low:Gt})}let k=new pn;k.matrixAutoUpdate=!1,a.add(k);{let ot=new $e,lt=[],xt=[],Lt=[],Tt=[],Rt=new nt(...il).normalize(),wt=X().crossVectors(Rt,X(0,0,1)).normalize(),Gt=X().crossVectors(wt,Rt).normalize(),Xt=X(20.55,24.8,.45),W=40,ce=(bt,ie)=>{let Ht=3;for(;Ht<11&&$d(bt.x+ie.x*Ht,bt.y+ie.y*Ht,bt.z+ie.z*Ht)<0;)Ht+=.1;return Ht};for(let bt=0;bt<=W;bt++)for(let ie=0;ie<2;ie++){let Ht=bt/W*Math.PI*2,$t=wt.clone().multiplyScalar(Math.cos(Ht)).addScaledVector(Gt,Math.sin(Ht)),z=Xt.clone().addScaledVector($t,ce(Xt,$t)+.42).addScaledVector(Rt,(ie-.5)*1.45);if(lt.push(...z),xt.push(...$t),Lt.push(bt/W,ie),bt<W&&ie<1){let C=bt*2;Tt.push(C,C+1,C+2,C+2,C+1,C+3)}}ot.setAttribute("position",new Ge(new Float32Array(lt),3)),ot.setAttribute("normal",new Ge(new Float32Array(xt),3)),ot.setAttribute("uv",new Ge(new Float32Array(Lt),2)),ot.setIndex(Tt);let qt=new de(ot,new Nn({map:RM(),side:we,shininess:30,specular:"#442222"}));qt.receiveShadow=!0,k.add(qt);let Qt=new de(new gs(.85,14,10),new Nn({color:"#b9aa9a",shininess:90,specular:"#ffffff"}));Qt.position.copy(Xt).addScaledVector(Gt,ce(Xt,Gt)+.9).addScaledVector(Rt,-1.3),k.add(Qt)}let G=new Dn,J=new Dn,V=new kn,H=new nt(...nl),tt=new Re,it=X(),q={yaw:0,pitch:0,roll:0,x:0,y:0,z:0,lid:.56},K=null,et=(ot,lt,xt)=>ot.makeTranslation(H.x+q.x*xt,H.y+q.y*xt,H.z+q.z*xt).multiply(tt.makeRotationFromQuaternion(lt)).multiply(tt.makeTranslation(-H.x,-H.y,-H.z));function Q(ot,lt,xt){it.copy(lt.position),a.worldToLocal(it).sub(H);let Lt=ot%19,Tt={yaw:ye(Math.atan2(it.x,it.z)/ns,-62,72),pitch:ye(-Math.atan2(it.y-6,Math.hypot(it.x,it.z))/ns*.75,-38,8),roll:4,x:0,y:0,z:0,lid:.56};if(!xt&&Lt>6&&Lt<13.5){let wt=Math.sin(ot*7.2);Object.assign(Tt,{yaw:-60,pitch:46+wt*7,roll:-14,x:-3.4,y:-3.2+wt*.5,z:2.6,lid:.92})}else!xt&&Lt>=13.5&&Lt<16.5&&Object.assign(Tt,{yaw:66,pitch:-4,roll:0,lid:.36});!xt&&ot%4.3<.16&&(Tt.lid=1);let Rt=K===null||xt?1:1-Math.exp(-Math.min(.1,Math.max(0,ot-K))*(Tt.lid===1?40:5.5));K=ot;for(let wt in q)q[wt]=Mt(q[wt],Tt[wt],wt==="lid"?Math.min(1,Rt*2.2):Rt);G.setFromEuler(V.set(q.pitch*ns,q.yaw*ns,q.roll*ns,"YXZ")),J.identity().slerp(G,.69),et(o,G,1),_.matrix.copy(o),_.matrixWorldNeedsUpdate=!0,et(k.matrix,J,.69),k.matrixWorldNeedsUpdate=!0,F.forEach(({up:wt,low:Gt})=>{wt.rotation.x=Mt(-.95,.42,q.lid),Gt.rotation.x=Mt(.8,.36,q.lid)}),Yd(x,xt?1.1:ot,1);for(let wt of["position","normal","comb"])S.attributes[wt].needsUpdate=!0;a.scale.set(1,1+(xt?0:.006*Math.sin(ot*2.1)),1)}let gt=X(),dt=.62+.5*Math.min(1.6,Math.hypot(u.x,u.z)/u.y),ut=X(-u.x,0,-u.z).normalize().multiplyScalar(dt-.62);return{move(ot,lt,xt,Lt=1){gt.set(r.position.x,.2,r.position.z);let Tt=gt.distanceTo(lt.position),Rt=Tt/Lt;if(r.visible=Tt<60,!r.visible)return!1;let wt=Rt<2.4?Oa:Rt<4.5?10:Rt<9?6:Rt<18?4:2;d.forEach(Xt=>{Xt.geometry.instanceCount=Xt.geometry.userData.layers=wt,Xt.geometry.attributes.layer.array.forEach((W,ce,qt)=>qt[ce]=ce/(wt-1)),Xt.geometry.attributes.layer.needsUpdate=Xt.userData.n!==wt,Xt.userData.n=wt}),U.visible=Rt<4.5,Q(ot,lt,xt);let Gt=gt.clone().project(lt);return!xt&&Tt<22&&Gt.z<1&&Math.abs(Gt.x)<1.25&&Math.abs(Gt.y)<1.4},middle:()=>X(r.position.x,.15,r.position.z).add(ut),reach:dt,size:()=>({triangles:d.reduce((ot,lt)=>ot+lt.geometry.index.count/3*lt.geometry.instanceCount,0),vertices:d.map(ot=>ot.geometry.attributes.position.count)})}}var CM={kiwi:wa,rice:Yc},IM=(i,t,e)=>Math.min(...i.slice(1).map(([n,s],r)=>{let[a,o]=i[r],c=n-a,l=s-o,h=ye(((t-a)*c+(e-o)*l)/(c*c+l*l||1),0,1);return Math.hypot(t-a-c*h,e-o-l*h)})),PM=(i,t,e)=>{let n=(s,r,a)=>(r[0]-s[0])*(a[1]-s[1])-(r[1]-s[1])*(a[0]-s[0]);return i.some((s,r)=>{let a=i[(r+1)%i.length];return n(t,e,s)*n(t,e,a)<0&&n(s,a,t)*n(s,a,e)<0})},LM=[{top:"#6f9fd2",low:"#dde8ee",sun:"#ffe6c4",power:4.2,fill:2.6,ground:"#cfc4ae",trees:"#8b8f86"},{top:"#7aaadb",low:"#e3eef3",sun:"#fff0d2",power:4.4,fill:2.8,ground:"#c3cba9",trees:"#86a07c"},{top:"#72a8de",low:"#e1edf4",sun:"#fff4dd",power:4.6,fill:2.7,ground:"#bac7a0",trees:"#6f9470"},{top:"#6fa5dc",low:"#deebf2",sun:"#fff5e2",power:4.6,fill:2.6,ground:"#b4c29b",trees:"#648a66"},{top:"#729fd4",low:"#e2eaed",sun:"#ffe6bf",power:4.4,fill:2.6,ground:"#cac3a4",trees:"#87906f"}];function DM(i,t,e={}){let n=new Vc({canvas:i,antialias:!0,stencil:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});n.debug.checkShaderErrors=!1,n.shadowMap.enabled=!0,n.shadowMap.type=xs,n.shadowMap.autoUpdate=!1,n.toneMapping=aa,n.toneMappingExposure=.98;let s=t.site?Wd(t):null,r=new Ln(80,1,s?.18:.05,s?1700:900),a=1.5,o=pd(),c=new Map,l=s||(CM[t.crop||"kiwi"]??zd(t)),h={trim:s?new pt("#cfcac0"):null,steel:new Nn({vertexColors:!0,shininess:60,specular:"#8a9094"}),wire:new ni({color:"#6f777a",transparent:!0,opacity:.7}),tuft:md(Ce(4)),weed:Oh(Ce(12)),weedFar:Oh(Ce(12),!0),water:new Nn({color:"#6d7f8a",specular:"#ffffff",shininess:220,transparent:!0,opacity:.8}),grass:$n(new Te({vertexColors:!0,side:we}),{glow:.6,warm:[1.2,1.2,.6]}),plain:new Te({vertexColors:!0,side:we}),roof:new Te({vertexColors:!0,map:o,side:we}),film:new Te({vertexColors:!0,side:we,transparent:!0,opacity:.72,depthWrite:!1}),soil:(j,ht)=>{let Pt=Math.round(j*4)/4;return c.has(Pt)||c.set(Pt,ya(Pt)),new Te({map:c.get(Pt),color:h.earth(ht,j)})},earth:(j,ht=0)=>{if(t.soil!=="dark")return j;let Pt=new pt(j),jt=1-ye(ht,0,1)*.62,se=Pt.r*.3+Pt.g*.6+Pt.b*.1;return Pt.lerp(new pt(se,se*1.02,se*1.18),jt*.86).multiplyScalar(Mt(1,.31,jt)),"#"+Pt.getHexString()}},u=[],f=[],p=[],g=0,x=0,d=!1,m=[0,0],_=null,v=null,M=null,S=null,b=!0,y=0,w=1,R=[],E=null,A=null,L=0,P=0,T=1,N=0,U=0,F=0,B=0,D=t.stage,O=null,k=0,G=null,{box:J,grid:V,spots:H,start:tt,pitch:it}=l.stands(t.field?.ring,(j,ht)=>t.houses.some(Pt=>hn(Pt.ring,j,ht)||On(Pt.ring,j,ht)<.9));R=H||V.flat().filter(Boolean);let q=j=>j.links;function K(){_?.traverse(le=>{le.isInstancedMesh&&le.dispose(),le.geometry&&!Object.values(h).includes(le.geometry)&&le.geometry.dispose()});let j=D===t.stage,ht=j?t.month:l.months[D],Pt=LM[j&&l.air?l.air(ht):l.airs[D]],jt=j?t.state:{pruned:!0};_=new Or;let se=_d(ht),me=new pt(Pt.low);_.fog=new Ur(me,s?.0038:.0052);let ae=xd(Pt.top,Pt.low,se,Pt.sun);ae.frustumCulled=!1,ae.renderOrder=-1,_.add(ae),_.userData.dome=ae;let pe=new ta(new pt(Pt.top).lerp(new pt("#ffffff"),.55),new pt(Pt.ground),Pt.fill);_.add(pe),M=new ia(Pt.sun,Pt.power);let Ue=s?Q:Math.hypot(J.L,J.W)/2+4;M.position.copy(se).multiplyScalar(120),M.castShadow=!0,M.shadow.mapSize.set(2048,2048),M.shadow.bias=-6e-4,M.shadow.normalBias=.012,Object.assign(M.shadow.camera,{left:-Ue,right:Ue,top:Ue,bottom:-Ue,near:20,far:220}),M.shadow.camera.updateProjectionMatrix(),_.add(M,M.target),M.userData.dir=se;let He=s?1100:400,Ke=t.soil==="dark",on=gn([[-He,-He],[He,-He],[He,He],[-He,He]],-.05,h.soil(Ke?.5:l.airs[D]?.6:.25,Pt.ground),.12);Ke&&on.material.color.set(Pt.ground).lerp(new pt("#a9a79c"),.5).multiplyScalar(.62),_.add(on),t.fields.forEach(le=>{let[I,$]=le.around&&l.land?.[D]||[le.color,le.grass??0];_.add(gn(le.ring,-.03,h.soil($,I),.2))}),t.houses.forEach(le=>{try{if(le.look)return Kc(_,le.ring,le.type,le.look,h)}catch(I){console.warn(I)}Wc(_,le.ring,le.type,h)});try{u=Ld(_,t.things,h,ht)}catch(le){u=[],console.warn(le)}f=[],p=(t.things||[]).filter(le=>le.kind==="cat"),gd(_,"#"+new pt(Pt.trees).lerp(me,.18).getHexString(),X(0,0,0),...s?[430,1.7]:[]);let vn={dir:se,air:Pt},Oe={kit:h,month:ht,light:vn};if(t.kiwis?.forEach((le,I)=>ba(_,le,{...Oe,own:t.kiwiLooks?.[I],stage:l===wa?D:Sa(ht),state:{pruned:!0},focus:null})),v=l.grow(_,t.field?.ring,{...Oe,own:t.field?.look,stage:D,state:jt,now:j,focus:R.filter(le=>le.within)}),s){dt=!1,v.start(E),lt(),gt(),ot();return}v.low!==void 0&&R.forEach(le=>{le.within&&(le.y=v.low)}),t.vegs?.forEach(le=>v.group.push(...Na(_,le.ring,{...Oe,parts:le.parts.map(I=>j?{crop:I.crop,stage:I.now,state:I.state}:{crop:I.crop,stage:I.year[ht-1],state:{}}),focus:null}).group)),t.rices?.forEach(le=>v.group.push(...Ca(_,le,{...Oe,stage:D,state:{},focus:null}).group)),n.shadowMap.needsUpdate=!0,Tt(),n.render(_,r),lt(),et()}let et=()=>{let j=[E,A?.next||A?.to].filter(Boolean);for(let ht of u)ht.fill(j);if(s)return v.fill(j);v.group.forEach(ht=>ht.fill(j))},Q=52;function gt(){O=E,M.target.position.set(E.x,0,E.z),M.position.copy(M.userData.dir).multiplyScalar(120).add(M.target.position),v.bare([E],Q),Tt(),r.updateMatrixWorld(),v.cull(r,!0),n.shadowMap.needsUpdate=!0,n.render(_,r),et()}let dt=!1,ut=j=>!O||Math.hypot(E.x-O.x,E.z-O.z)>j;function ot(){clearTimeout(k),!(!s||!b)&&(k=setTimeout(()=>{if(b){if(A||Nt.size||N||document.hidden)return ot();v.next(E)?(W(),ot()):dt||(dt=!0,gt(),W())}},dt?140:30))}function lt(){let j=new ge,ht=new pt(1,1,1),Pt=X(0,1,0),jt=(me,ae,pe,Ue,He)=>{let Ke=X(pe-me,0,Ue-ae).normalize(),on=X(-Ke.z*He,0,Ke.x*He),vn=j.p.length/3;[[me,ae,1],[pe,Ue,1],[pe,Ue,-1],[me,ae,-1]].forEach(([Oe,le,I])=>j.vertex(X(Oe+on.x*I,0,le+on.z*I),Pt,0,0,ht)),j.i.push(vn,vn+1,vn+2,vn,vn+2,vn+3)};jt(-.3,.12,.02,-.12,.055),jt(.3,.12,-.02,-.12,.055);let se=j.done();S=Array.from({length:6},()=>[[0,"#23312a",.34,1.22],[.002,"#ffffff",.95,1]].map(([ae,pe,Ue,He])=>{let Ke=new de(se,new ei({color:pe,transparent:!0,opacity:Ue,depthTest:!1,side:we,fog:!1,toneMapped:!1}));return Ke.renderOrder=20+ae*100,Ke.scale.setScalar(He),Ke.position.y=ae,_.add(Ke),Ke})),Lt()}let xt=()=>ye(a/Math.tan(Math.max(.2,Math.atan(Math.tan(r.fov*T*Math.PI/360)*(1-2*(t.foot??0)/(i.clientHeight||1)))-.12)),2.3,5.6);function Lt(){let j=E&&!A?q(E):[],ht=xt();S.forEach((Pt,jt)=>Pt.forEach((se,me)=>{if(se.visible=!!j[jt],!j[jt])return;let ae=j[jt].x-E.x,pe=j[jt].z-E.z,Ue=Math.hypot(ae,pe);se.position.set(E.x+ae/Ue*ht,E.y+.05+me*.002,E.z+pe/Ue*ht),se.rotation.y=Math.atan2(-ae,-pe)}))}function Tt(){let j=A?A.now:E;r.position.set(j.x,j.y+a+(A?A.path?.016*Math.sin(A.s*4.2)*Math.min(1,A.v):.012*Math.sin(A.t*Math.PI*4):0),j.z),r.rotation.set(P,L,0,"YXZ");let ht=ye(2*Math.atan(Math.tan(31*Math.PI/180)/Math.max(.4,r.aspect))*180/Math.PI,62,88);r.fov=ht/T,r.updateProjectionMatrix(),_.userData.dome.position.copy(r.position)}function Rt(j){if(y=0,!b)return;let ht=Math.min(.05,(j-B)/1e3||.016),Pt=d&&!A&&!N&&!U;if(B=j,d=!1,A?.path)st(ht);else if(A){A.t=Math.min(1,A.t+ht/A.long);let ae=A.t,pe=ae*ae*(3-2*ae);A.now={x:Mt(A.from.x,A.to.x,pe),y:Mt(A.from.y,A.to.y,pe),z:Mt(A.from.z,A.to.z,pe)},ae===1&&(E=A.to,A=null,et(),Lt(),e.move?.(qt()))}if(N||U){let ae=Math.exp(-ht*5),pe=(1-ae)/5;L+=N*pe,P=ye(P+U*pe,-1.35,1.35),N*=ae,U*=ae,Math.hypot(N,U)<.02&&(N=U=0)}Tt(),s&&r.updateMatrixWorld(),!g&&p.some(wt)&&Gt();let jt=f.filter(ae=>ae.move(j/1e3,r,t.still,T)),se=Pt&&jt.length===1?Xt(jt[0]):null;if(se){let[ae,pe,Ue,He]=se,Ke=i.clientWidth,on=i.clientHeight;r.setViewOffset(Ke,on,ae,pe,Ue,He),n.setViewport(ae,on-pe-He,Ue,He),n.setScissor(ae,on-pe-He,Ue,He),n.setScissorTest(!0)}s&&v.cull(r);let me=performance.now();n.render(_,r),m[se?1:0]++,se?(r.clearViewOffset(),n.setViewport(0,0,i.clientWidth,i.clientHeight),n.setScissorTest(!1)):e.turn?.(qt()),(A||N)&&(F=ht>.045&&performance.now()-me<400?F+1:Math.max(0,F-1),F>14&&w>.6&&(w-=.2,F=0,ce())),A||N||U?W():jt.length&&(clearTimeout(x),x=setTimeout(()=>{y||!b||(W(),d=!0)},34))}let wt=j=>Math.hypot(j.at[0]-r.position.x,j.at[1]+r.position.z)<60;function Gt(){g=setTimeout(()=>{if(g=0,!b||!p.some(wt))return;if(A||Nt.size||N||!iu())return Gt();let j=p.find(wt);p.splice(p.indexOf(j),1),f.push(Qd(_,j,{dir:M.userData.dir})),W()},30)}function Xt(j){let ht=i.clientWidth,Pt=i.clientHeight,jt=n.getPixelRatio(),se=j.middle(),me=se.distanceTo(r.position),ae=se.project(r),pe=j.reach/Math.max(.3,Math.sqrt(Math.max(.01,me*me-j.reach*j.reach)))/Math.tan(r.fov*Math.PI/360)*Pt/2*1.25+6,Ue=I=>Math.floor(Math.max(0,I)*jt)/jt,He=(ae.x+1)/2*ht,Ke=(1-ae.y)/2*Pt,on=Ue(He-pe),vn=Ue(Ke-pe),Oe=Math.min(ht,Ue(He+pe)),le=Math.min(Pt,Ue(Ke+pe));return Oe-on>4&&le-vn>4?[on,vn,Oe-on,le-vn]:null}let W=()=>{d=!1,!y&&b&&(!A&&!N&&!U&&(B=performance.now()-16),y=requestAnimationFrame(Rt))};function ce(){let j=i.clientWidth||1,ht=i.clientHeight||1;n.setPixelRatio(Math.min(devicePixelRatio||1,2)*w*(j*ht>9e5?.8:1)),n.setSize(j,ht,!1),r.aspect=j/ht,S&&(Tt(),Lt()),W()}let qt=()=>({x:A?A.now.x:E.x,y:-(A?A.now.z:E.z),yaw:L,pitch:P,within:(A?.to||E).within,moving:!!A,stuck:!s&&Ht(),sides:s&&!A?[1,-1].map(j=>!!bt(j)):[!1,!1]}),Qt=()=>Math.atan(Math.tan(r.fov*Math.PI/360)*r.aspect)*.86,bt=j=>q(E).map(ht=>({s:ht,a:ie(ht)})).filter(ht=>Math.sign(ht.a||1)===j&&Math.abs(ht.a)>Qt()).sort((ht,Pt)=>Math.abs(ht.a)-Math.abs(Pt.a))[0]?.s,ie=(j,ht=L)=>{let Pt=Math.atan2(-(j.x-E.x),-(j.z-E.z))-ht;return Math.atan2(Math.sin(Pt),Math.cos(Pt))},Ht=()=>!A&&!E.within&&!q(E).some(j=>Math.abs(ie(j))<1.1);function $t(){let[j,ht]=J.at(0,0),Pt={x:j,z:-ht},jt=q(E).sort((me,ae)=>Math.abs(ie(me,ie(Pt,0)))-Math.abs(ie(ae,ie(Pt,0))))[0]||Pt,se=ie(jt);t.still?L+=se:N=se*5,U=0,W()}function z(j){if(A||!j||j.length<2)return!1;let ht=j.at(-1),Pt=[0];return j.slice(1).forEach((jt,se)=>Pt.push(Pt[se]+Math.hypot(jt.x-j[se].x,jt.z-j[se].z))),t.still?(L=Math.atan2(-(ht.x-j.at(-2).x),-(ht.z-j.at(-2).z)),Ct(ht),!0):(A={path:j,cum:Pt,total:Pt.at(-1),s:0,v:0,k:0,top:3.4+Pt.at(-1)*.09,to:ht,next:j[1],now:{x:E.x,y:E.y,z:E.z},turn:!0},N=U=0,et(),Lt(),W(),!0)}let C=j=>{let{path:ht,cum:Pt}=A,jt=Math.max(0,Math.min(ht.length-2,Pt.findIndex(me=>me>=j)-1)),se=ye((j-Pt[jt])/(Pt[jt+1]-Pt[jt]||1),0,1);return{k:jt,x:Mt(ht[jt].x,ht[jt+1].x,se),y:0,z:Mt(ht[jt].z,ht[jt+1].z,se)}};function st(j){let ht=A,Pt=ht.total-ht.s,jt=C(Math.min(ht.total,ht.s+2.6)),se=Pt>.4?Math.atan2(-(jt.x-ht.now.x),-(jt.z-ht.now.z))-L:0,me=Math.atan2(Math.sin(se),Math.cos(se));ht.turn&&(L+=me*(1-Math.exp(-j*3.2))),ht.v=Math.min(ht.top,ht.v+5*j,Math.sqrt(9*Pt)+.2,ht.turn?.3+ht.top*Math.max(0,Math.cos(Math.min(Math.abs(me),1.57))):ht.top),ht.s=Math.min(ht.total,ht.s+ht.v*j);let ae=C(ht.s);if(ht.now=ae,ht.s>=ht.total)return Ct(ht.to);ae.k!==ht.k&&(ht.k=ae.k,E=ht.path[ae.k],ht.next=ht.path[ae.k+1],v.near(ht.next),ut(26)?gt():et())}function Ct(j){if(E=j,A=null,v.near(E),ut(11)?gt():et(),G!==null){let ht=Math.atan2(Math.sin(G-L),Math.cos(G-L));t.still?L+=ht:N=ht*5,G=null}Lt(),ot(),W(),e.move?.(qt())}function St(j,ht){if(A)return!1;let Pt=i.clientWidth,jt=i.clientHeight,se=X(j/Pt*2-1,1-ht/jt*2,.5).unproject(r).sub(r.position).normalize(),me=se.y<-.02?a*Math.hypot(se.x,se.z)/-se.y:1/0,ae=Math.atan2(-se.x,-se.z),pe={x:E.x-Math.sin(ae)*me,z:E.z-Math.cos(ae)*me},Ue=(Oe,le)=>Math.hypot(Oe.x-le.x,Oe.z-le.z),He=q(E).map((Oe,le)=>{let I=S[le]?.[0];if(!I?.visible)return{miss:9};let $=I.position.clone().project(r);return{s:Oe,miss:Math.min($.z<1?Math.hypot(($.x+1)/2*Pt-j,(1-$.y)/2*jt-ht)/46:9,me<9?Ue(pe,I.position)/.95:9)}}).sort((Oe,le)=>Oe.miss-le.miss)[0];if(He?.miss<1)return _t(He.s);if(!s){let Oe=me<9&&q(E).map(le=>({s:le,miss:Ue(pe,le)})).sort((le,I)=>le.miss-I.miss)[0];return!!Oe&&Oe.miss<2.2&&_t(Oe.s)}if(me>22||t.houses.some(Oe=>PM(Oe.ring,[E.x,-E.z],[pe.x,-pe.z])))return!1;let Ke=s.roads.filter(Oe=>Oe.walk!==!1).map(Oe=>({half:Oe.wide/2,gap:IM(Oe.line,pe.x,-pe.z)-Oe.wide/2})).sort((Oe,le)=>Oe.gap-le.gap)[0];if(!Ke||Ke.gap>.6)return!1;let[on,{d:vn}]=[...s.route(E,null,45)].sort((Oe,le)=>Ue(Oe[0],pe)-Ue(le[0],pe))[0];return on===E?me>1.5&&yt(ae-L,.5):Ue(on,pe)<4.6+Ke.half&&vn<me*1.6+8&&z(s.route(E,on))}function Bt({ring:j,at:ht}){let Pt=j?s.stop(j):(([jt,se])=>{let me=[...R].sort((pe,Ue)=>Math.hypot(pe.x-jt,pe.z+se)-Math.hypot(Ue.x-jt,Ue.z+se))[0],ae=me.links.map(pe=>({q:pe,d:Math.abs(zt(me,pe))})).sort((pe,Ue)=>pe.d-Ue.d)[0]?.q;return{spot:me,yaw:ae?Math.atan2(-(ae.x-me.x),-(ae.z-me.z)):L}})(ht);return A=G=null,N=U=0,L=Pt.yaw,P=it(),T=1,Ct(Pt.spot),qt()}let zt=(j,ht)=>{let Pt=Math.atan2(-(ht.x-j.x),-(ht.z-j.z))-L;return Math.atan2(Math.sin(Pt),Math.cos(Pt))};function _t(j){return A||!j?!1:s?z([E,j]):(A={from:E,to:j,t:0,now:{x:E.x,y:E.y,z:E.z},long:t.still?.001:.55+Math.hypot(j.x-E.x,j.z-E.z)*.16},et(),Lt(),W(),!0)}function yt(j=0,ht=.95){let Pt=L+j,jt=me=>{let ae=Math.atan2(-(me.x-E.x),-(me.z-E.z))-Pt;return Math.abs(Math.atan2(Math.sin(ae),Math.cos(ae)))},se=q(E).sort((me,ae)=>jt(me)-jt(ae))[0];return!!se&&jt(se)<ht&&_t(se)}let Nt=new Map,Y=0,vt=0,ft=null,Ut=[],Ot=[0,0],Ft=()=>r.fov*Math.PI/180/(i.clientHeight||1),re=j=>{i.setPointerCapture?.(j.pointerId),Nt.set(j.pointerId,[j.clientX,j.clientY]),Nt.size===1?(Y=0,vt=performance.now(),Ut=[],Ot=[j.clientX,j.clientY]):Y=99,N=U=0,ft=null},be=j=>{let ht=Nt.get(j.pointerId);if(!ht)return;if(Nt.set(j.pointerId,[j.clientX,j.clientY]),Nt.size===2){let[se,me]=[...Nt.values()],ae=Math.hypot(se[0]-me[0],se[1]-me[1]);ft?T=ye(ft.zoom*ae/ft.l,.85,3):ft={l:ae,zoom:T},W();return}let Pt=j.clientX-ht[0],jt=j.clientY-ht[1];Y=Math.max(Y,Math.hypot(j.clientX-Ot[0],j.clientY-Ot[1])),A?.path&&Y>14&&(A.turn=!1),L+=Pt*Ft(),P=ye(P+jt*Ft(),-1.35,1.35),Ut.push([performance.now(),Pt*Ft(),jt*Ft()]),Ut=Ut.filter(se=>performance.now()-se[0]<90),W()},Dt=j=>{if(Nt.delete(j.pointerId)&&(ft=null,!(Nt.size||j.type==="pointercancel"))){if(Y<14){let ht=i.getBoundingClientRect();performance.now()-vt<700&&St(j.clientX-ht.left,j.clientY-ht.top);return}if(Ut.length>1){let ht=Math.max(.02,(performance.now()-Ut[0][0])/1e3);N=ye(Ut.reduce((Pt,jt)=>Pt+jt[1],0)/ht,-6,6),U=ye(Ut.reduce((Pt,jt)=>Pt+jt[2],0)/ht,-4,4),t.still&&(N=U=0),W()}}},ue=j=>{j.preventDefault(),T=ye(T*Math.exp(-j.deltaY*.0012),.85,3),W()},ve=j=>{j.preventDefault(),e.lost?.()};i.addEventListener("pointerdown",re),i.addEventListener("pointermove",be),i.addEventListener("pointerup",Dt),i.addEventListener("pointercancel",Dt),i.addEventListener("wheel",ue,{passive:!1}),i.addEventListener("webglcontextlost",ve);let Wt=new ResizeObserver(ce);Wt.observe(i);let Fe=s&&(t.visit?.ring?s.stop(t.visit.ring):null),[en,xi]=t.start||t.visit?.at||[0,0],xr=j=>Math.hypot(j.x-en,j.z+xi),ss=(j=>j.sort((ht,Pt)=>xr(ht)-xr(Pt))[0]);if(E=Fe?Fe.spot:tt||s?ss([...R]):ss(R.filter(j=>j.within))||ss([...R]),!E)throw Error("\u7ACB\u3066\u308B\u5834\u6240\u304C\u3042\u308A\u307E\u305B\u3093");let sl=[J.a,J.a+Math.PI].map(j=>[Math.cos(j),Math.sin(j)]),Fa=(s?[]:t.houses).map(j=>[j.ring.reduce((ht,Pt)=>ht+Pt[0],0)/j.ring.length,j.ring.reduce((ht,Pt)=>ht+Pt[1],0)/j.ring.length]),As=sl.sort((j,ht)=>{let Pt=jt=>Fa.reduce((se,me)=>se+(me[0]*jt[0]+me[1]*jt[1])/Math.hypot(...me,1),0);return Pt(ht)-Pt(j)})[0];if(L=t.yaw??Fe?.yaw??Math.atan2(-As[0],As[1])+.12,tt&&!t.start){let j=tt(As);E=j.spot,L=j.yaw}return P=t.pitch??(i.clientWidth>i.clientHeight?Math.min(0,it(t.stage)):it(t.stage)),ce(),K(),e.turn?.(qt()),{step:yt,where:qt,back:$t,redraw:W,visit:Bt,aside(j){return _t(bt(j))},renew(j,ht){t.site.plots[j]=ht,D!==t.stage?(D=t.stage,K()):(v.renew(j,ht,E),gt()),W()},reach({ring:j}){if(A)return!1;let ht=s.stop(j),Pt=s.route(E,ht.spot,75);return Pt?(G=ht.yaw,Pt.length>1?z(Pt):(Ct(E),!0)):!!Bt({ring:j})},put(j,ht){E={x:j,z:-ht,y:0,within:!1,links:[]},A=null,v.near(E),gt(),W()},grab(j){re(j),Y=99},busy:()=>!!A,roads:s?.roads,box:s?J:null,look(j,ht,Pt=T){L=j,P=ht,T=Pt,N=U=0,W()},point(j,ht,Pt=2){let jt=X(j,Pt,-ht).project(r);return{x:(jt.x+1)/2*i.clientWidth,y:(1-jt.y)/2*i.clientHeight,seen:jt.z<1&&Math.abs(jt.x)<1&&Math.abs(jt.y)<1}},turn(j){t.still?L+=j:N+=j*5,W()},stand(j,ht){return E=V?.[j]?.[ht]||R[j]||E,A=null,et(),Lt(),W(),qt()},size:()=>({grid:V?V.map(j=>j.map(ht=>ht?ht.within?2:1:0)):R.map(j=>[j.x,-j.z,j.within?2:1,j.links.map(ht=>R.indexOf(ht))]),here:R.indexOf(E),far:xt(),info:n.info.render,drawn:[...m],pets:f.map(j=>j.size()),memory:n.info.memory,quality:w}),stage(j){j!==D&&(D=j,K(),W())},update(j){t.state=j,D=t.stage,K(),W()},close(){b=!1,clearTimeout(k),clearTimeout(x),clearTimeout(g),cancelAnimationFrame(y),Wt.disconnect(),n.dispose(),n.forceContextLoss()}}}return ip(NM);})();
