/* three.js (c) 2010-2026 three.js authors, MIT License. 元のコードは walk/walk.mjs。node walk/build.cjs で作る。 */
var HatakeWalk=(()=>{var el=Object.defineProperty;var Jd=Object.getOwnPropertyDescriptor;var $d=Object.getOwnPropertyNames;var Kd=Object.prototype.hasOwnProperty;var nl=(i,t)=>{for(var e in t)el(i,e,{get:t[e],enumerable:!0})},Qd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of $d(t))!Kd.call(i,s)&&s!==e&&el(i,s,{get:()=>t[s],enumerable:!(n=Jd(t,s))||n.enumerable});return i};var jd=i=>Qd(el({},"__esModule",{value:!0}),i);var Ay={};nl(Ay,{open:()=>Ty});var Bu=0,zl=1,zu=2;var ms=1,ku=2,$s=3,$i=0,Un=1,be=2,gs=0,Ks=1,kl=2,Vl=3,Gl=4,Vu=5;var xs=100,Gu=101,Hu=102,Wu=103,Xu=104,qu=200,Yu=201,Zu=202,Ju=203,Hl=204,Wl=205,$u=206,Ku=207,Qu=208,ju=209,tf=210,ef=211,nf=212,sf=213,rf=214,lo=0,ho=1,uo=2,ks=3,fo=4,po=5,mo=6,go=7,ta=0,af=1,of=2,bi=0,Xl=1,ql=2,Yl=3,Zl=4,Jl=5,$l=6,ea=7;var Kl=300,_s=301,Qs=302,Jo=303,$o=304,Vs=1e3,_i=1001,xo=1002,pn=1003,cf=1004;var na=1005;var _n=1006,Ko=1007;var di=1008;var Vn=1009,Ql=1010,jl=1011,js=1012,Qo=1013,pi=1014,ii=1015,mi=1016,jo=1017,tc=1018,ys=1020,th=35902,eh=35899,nh=1021,ih=1022,Jn=1023,Ui=1026,Oi=1027,ec=1028,nc=1029,Ki=1030,ic=1031;var sc=1033,ia=33776,sa=33777,ra=33778,aa=33779,rc=35840,ac=35841,oc=35842,cc=35843,lc=36196,hc=37492,uc=37496,fc=37488,dc=37489,oa=37490,pc=37491,mc=37808,gc=37809,xc=37810,_c=37811,yc=37812,Mc=37813,vc=37814,Sc=37815,bc=37816,wc=37817,Ec=37818,Tc=37819,Ac=37820,Rc=37821,Cc=36492,Ic=36494,Pc=36495,Lc=36283,Dc=36284,ca=36285,Nc=36286;var wr=2300,_o=2301,oo=2302,Cl=2303,Il=2400,Pl=2401,Ll=2402;var lf=3200;var la=0,hf=1,Bi="",Pn="srgb",Er="srgb-linear",Tr="linear",ke="srgb";var co=7680;var sh=7682;var rh=514;var uf=519,ff=512,df=513,pf=514,ah=515,mf=516,gf=517,oh=518,ch=519,xf=35044;var lh="300 es",ti=2e3,Gs=2001;function tp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ep(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _f(){let i=Ar("canvas");return i.style.display="block",i}var nu={},Hs=null;function hh(...i){let t="THREE."+i.shift();Hs?Hs("log",t,...i):console.log(t,...i)}function yf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ue(...i){i=yf(i);let t="THREE."+i.shift();if(Hs)Hs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ge(...i){i=yf(i);let t="THREE."+i.shift();if(Hs)Hs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function vr(...i){let t=i.join(" ");t in nu||(nu[t]=!0,ue(...i))}function Mf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vf={[lo]:lo,[uo]:mo,[fo]:fo,[ks]:po,[ho]:ho,[mo]:uo,[go]:go,[po]:ks},yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var il=Math.PI/180,yo=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function np(i,t){return(i%t+t)%t}function sl(i,t,e){return(1-e)*i+e*t}function Sf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ip(i,t){if(t.constructor===Float32Array)return i;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function sp(i,t){if(t.constructor===Float32Array)return i;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var xh=class xh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xh.prototype.isVector2=!0;var $t=xh,Dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||c!==f||l!==p||h!==g){let d=c*f+l*p+h*g+u*x;d<0&&(f=-f,p=-p,g=-g,x=-x,d=-d);let m=1-o;if(d<.9995){let _=Math.acos(d),v=Math.sin(_);m=Math.sin(m*_)/v,o=Math.sin(o*_)/v,c=c*m+f*o,l=l*m+p*o,h=h*m+g*o,u=u*m+x*o}else{c=c*m+f*o,l=l*m+p*o,h=h*m+g*o,u=u*m+x*o;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*p-l*f,t[e+1]=c*g+h*f+l*u-o*p,t[e+2]=l*g+h*p+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_h=class _h{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rl.copy(this).projectOnVector(t),this.sub(rl)}reflect(t){return this.sub(rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_h.prototype.isVector3=!0;var et=_h,rl=new et,iu=new Dn,yh=class yh{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=s[0],d=s[3],m=s[6],_=s[1],v=s[4],y=s[7],S=s[2],b=s[5],M=s[8];return r[0]=a*x+o*_+c*S,r[3]=a*d+o*v+c*b,r[6]=a*m+o*y+c*M,r[1]=l*x+h*_+u*S,r[4]=l*d+h*v+u*b,r[7]=l*m+h*y+u*M,r[2]=f*x+p*_+g*S,r[5]=f*d+p*v+g*b,r[8]=f*m+p*y+g*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,p=l*r-a*c,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(al.makeScale(t,e)),this}rotate(t){return vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(al.makeRotation(-t)),this}translate(t,e){return vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};yh.prototype.isMatrix3=!0;var xe=yh,al=new xe,su=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rp(){let i={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ke&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ke&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Er]:{primaries:t,whitePoint:n,transfer:Tr,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),i}var Le=rp();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ws,Mo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ws===void 0&&(ws=Ar("canvas")),ws.width=t.width,ws.height=t.height;let s=ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ap=0,Ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=tr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ol(s[a].image)):r.push(ol(s[a]))}else r=ol(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var op=0,cl=new et,Bn=class i extends yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_i,s=_i,r=_n,a=di,o=Jn,c=Vn,l=i.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=tr(),this.name="",this.source=new Ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vs:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vs:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Kl;Bn.DEFAULT_ANISOTROPY=1;var Mh=class Mh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],x=c[2],d=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+d)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,y=(p+1)/2,S=(m+1)/2,b=(h+f)/4,M=(u+x)/4,w=(g+d)/4;return v>y&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=b/n,r=M/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=M/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((d-g)*(d-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(d-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mh.prototype.isVector4=!0;var Ze=Mh,vo=class extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ws(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends vo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rr=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var So=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Zo=class Zo{constructor(t,e,n,s,r,a,o,c,l,h,u,f,p,g,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,p,g,x,d)}set(t,e,n,s,r,a,o,c,l,h,u,f,p,g,x,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=g,m[11]=x,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),a=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,p=c*u,g=l*h,x=l*u;e[0]=f+x*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,p=c*u,g=l*h,x=l*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,p=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cp,t,lp)}lookAt(t,e,n){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),ki.crossVectors(n,Wn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),ki.crossVectors(n,Wn)),ki.normalize(),Fa.crossVectors(Wn,ki),s[0]=ki.x,s[4]=Fa.x,s[8]=Wn.x,s[1]=ki.y,s[5]=Fa.y,s[9]=Wn.y,s[2]=ki.z,s[6]=Fa.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],d=n[10],m=n[14],_=n[3],v=n[7],y=n[11],S=n[15],b=s[0],M=s[4],w=s[8],I=s[12],E=s[1],T=s[5],D=s[9],L=s[13],R=s[2],N=s[6],B=s[10],O=s[14],V=s[3],P=s[7],U=s[11],k=s[15];return r[0]=a*b+o*E+c*R+l*V,r[4]=a*M+o*T+c*N+l*P,r[8]=a*w+o*D+c*B+l*U,r[12]=a*I+o*L+c*O+l*k,r[1]=h*b+u*E+f*R+p*V,r[5]=h*M+u*T+f*N+p*P,r[9]=h*w+u*D+f*B+p*U,r[13]=h*I+u*L+f*O+p*k,r[2]=g*b+x*E+d*R+m*V,r[6]=g*M+x*T+d*N+m*P,r[10]=g*w+x*D+d*B+m*U,r[14]=g*I+x*L+d*O+m*k,r[3]=_*b+v*E+y*R+S*V,r[7]=_*M+v*T+y*N+S*P,r[11]=_*w+v*D+y*B+S*U,r[15]=_*I+v*L+y*O+S*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],x=t[7],d=t[11],m=t[15],_=c*p-l*f,v=o*p-l*u,y=o*f-c*u,S=a*p-l*h,b=a*f-c*h,M=a*u-o*h;return e*(x*_-d*v+m*y)-n*(g*_-d*S+m*b)+s*(g*v-x*S+m*M)-r*(g*y-x*b+d*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],x=t[13],d=t[14],m=t[15],_=e*o-n*a,v=e*c-s*a,y=e*l-r*a,S=n*c-s*o,b=n*l-r*o,M=s*l-r*c,w=h*x-u*g,I=h*d-f*g,E=h*m-p*g,T=u*d-f*x,D=u*m-p*x,L=f*m-p*d,R=_*L-v*D+y*T+S*E-b*I+M*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/R;return t[0]=(o*L-c*D+l*T)*N,t[1]=(s*D-n*L-r*T)*N,t[2]=(x*M-d*b+m*S)*N,t[3]=(f*b-u*M-p*S)*N,t[4]=(c*E-a*L-l*I)*N,t[5]=(e*L-s*E+r*I)*N,t[6]=(d*y-g*M-m*v)*N,t[7]=(h*M-f*y+p*v)*N,t[8]=(a*D-o*E+l*w)*N,t[9]=(n*E-e*D-r*w)*N,t[10]=(g*b-x*y+m*_)*N,t[11]=(u*y-h*b-p*_)*N,t[12]=(o*I-a*T-c*w)*N,t[13]=(e*T-n*I+s*w)*N,t[14]=(x*v-g*S-d*_)*N,t[15]=(h*S-u*v+f*_)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,p=r*h,g=r*u,x=a*h,d=a*u,m=o*u,_=c*l,v=c*h,y=c*u,S=n.x,b=n.y,M=n.z;return s[0]=(1-(x+m))*S,s[1]=(p+y)*S,s[2]=(g-v)*S,s[3]=0,s[4]=(p-y)*b,s[5]=(1-(f+m))*b,s[6]=(d+_)*b,s[7]=0,s[8]=(g+v)*M,s[9]=(d-_)*M,s[10]=(1-(f+x))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Es.set(s[0],s[1],s[2]).length(),o=Es.set(s[4],s[5],s[6]).length(),c=Es.set(s[8],s[9],s[10]).length();r<0&&(a=-a),oi.copy(this);let l=1/a,h=1/o,u=1/c;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,e.setFromRotationMatrix(oi),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=ti,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===ti)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Gs)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ti,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===ti)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Gs)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Zo.prototype.isMatrix4=!0;var Te=Zo,Es=new et,oi=new Te,cp=new et(0,0,0),lp=new et(1,1,1),ki=new et,Fa=new et,Wn=new et,au=new Te,ou=new Dn,zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hp=0,cu=new et,Ts=new Dn,Ci=new Te,Oa=new et,dr=new et,up=new et,fp=new Dn,lu=new et(1,0,0),hu=new et(0,1,0),uu=new et(0,0,1),fu={type:"added"},dp={type:"removed"},As={type:"childadded",child:null},ll={type:"childremoved",child:null},yn=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new et,e=new zn,n=new Dn,s=new et(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new xe}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oa.copy(t):Oa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(dr,Oa,this.up):Ci.lookAt(Oa,dr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(Ci),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fu),As.child=t,this.dispatchEvent(As),As.child=null):ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dp),ll.child=t,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fu),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,t,up),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,fp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};yn.DEFAULT_UP=new et(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},pp={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,n),m=this._getHandJoint(l,x);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function hl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=n,Le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Le.workingColorSpace){if(t=np(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=hl(a,r,t+1/3),this.g=hl(a,r,t),this.b=hl(a,r,t-1/3)}return Le.colorSpaceToWorking(this,s),this}setStyle(t,e=Pn){function n(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pn){let n=bf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pn){return Le.workingToColorSpace(wn.copy(this),t),Math.round(Re(wn.r*255,0,255))*65536+Math.round(Re(wn.g*255,0,255))*256+Math.round(Re(wn.b*255,0,255))}getHexString(t=Pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(wn.copy(this),e);let n=wn.r,s=wn.g,r=wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=Pn){Le.workingToColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,s=wn.b;return t!==Pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(Ba);let n=sl(Vi.h,Ba.h,e),s=sl(Vi.s,Ba.s,e),r=sl(Vi.l,Ba.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new dt;dt.NAMES=bf;var Ir=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new dt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Pr=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ci=new et,Ii=new et,ul=new et,Pi=new et,Rs=new et,Cs=new et,du=new et,fl=new et,dl=new et,pl=new et,ml=new Ze,gl=new Ze,xl=new Ze,Xi=class i{constructor(t=new et,e=new et,n=new et){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ci.subVectors(s,e),Ii.subVectors(n,e),ul.subVectors(t,e);let a=ci.dot(ci),o=ci.dot(Ii),c=ci.dot(ul),l=Ii.dot(Ii),h=Ii.dot(ul),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Pi.x),c.addScaledVector(a,Pi.y),c.addScaledVector(o,Pi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return ml.setScalar(0),gl.setScalar(0),xl.setScalar(0),ml.fromBufferAttribute(t,e),gl.fromBufferAttribute(t,n),xl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ml,r.x),a.addScaledVector(gl,r.y),a.addScaledVector(xl,r.z),a}static isFrontFacing(t,e,n,s){return ci.subVectors(n,e),Ii.subVectors(t,e),ci.cross(Ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ci.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Rs.subVectors(s,n),Cs.subVectors(r,n),fl.subVectors(t,n);let c=Rs.dot(fl),l=Cs.dot(fl);if(c<=0&&l<=0)return e.copy(n);dl.subVectors(t,s);let h=Rs.dot(dl),u=Cs.dot(dl);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Rs,a);pl.subVectors(t,r);let p=Rs.dot(pl),g=Cs.dot(pl);if(g>=0&&p<=g)return e.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Cs,o);let d=h*g-p*u;if(d<=0&&u-h>=0&&p-g>=0)return du.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(du,o);let m=1/(d+x+f);return a=x*m,o=f*m,e.copy(n).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mi=class{constructor(t=new et(1/0,1/0,1/0),e=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),za.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),za.copy(n.boundingBox)),za.applyMatrix4(t.matrixWorld),this.union(za)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),ka.subVectors(this.max,pr),Is.subVectors(t.a,pr),Ps.subVectors(t.b,pr),Ls.subVectors(t.c,pr),Gi.subVectors(Ps,Is),Hi.subVectors(Ls,Ps),rs.subVectors(Is,Ls);let e=[0,-Gi.z,Gi.y,0,-Hi.z,Hi.y,0,-rs.z,rs.y,Gi.z,0,-Gi.x,Hi.z,0,-Hi.x,rs.z,0,-rs.x,-Gi.y,Gi.x,0,-Hi.y,Hi.x,0,-rs.y,rs.x,0];return!_l(e,Is,Ps,Ls,ka)||(e=[1,0,0,0,1,0,0,0,1],!_l(e,Is,Ps,Ls,ka))?!1:(Va.crossVectors(Gi,Hi),e=[Va.x,Va.y,Va.z],_l(e,Is,Ps,Ls,ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new et,new et,new et,new et,new et,new et,new et,new et],li=new et,za=new Mi,Is=new et,Ps=new et,Ls=new et,Gi=new et,Hi=new et,rs=new et,pr=new et,ka=new et,Va=new et,as=new et;function _l(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){as.fromArray(i,r);let o=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),c=t.dot(as),l=e.dot(as),h=n.dot(as);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var nn=new et,Ga=new $t,mp=0,Ve=class extends yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xf,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=t!==void 0?uh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ga.fromBufferAttribute(this,e),Ga.applyMatrix3(t),this.setXY(e,Ga.x,Ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ip(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):sp(t,this.array)}};var Lr=class extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Dr=class extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var sn=class extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},gp=new Mi,mr=new et,yl=new et,ui=class{constructor(t=new et,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);let e=mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(yl)),this.expandByPoint(mr.copy(t.center).sub(yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xp=0,jn=new Te,Ml=new yn,Ds=new et,Xn=new Mi,gr=new Mi,fn=new et,Je=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tp(t)?Dr:Lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,n){return jn.makeTranslation(t,e,n),this.applyMatrix4(jn),this}scale(t,e,n){return jn.makeScale(t,e,n),this.applyMatrix4(jn),this}lookAt(t){return Ml.lookAt(t),Ml.updateMatrix(),this.applyMatrix4(Ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new sn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(t){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(Xn.min,gr.min),Xn.expandByPoint(fn),fn.addVectors(Xn.max,gr.max),Xn.expandByPoint(fn)):(Xn.expandByPoint(gr.min),Xn.expandByPoint(gr.max))}Xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)fn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(fn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)fn.fromBufferAttribute(o,l),c&&(Ds.fromBufferAttribute(t,l),fn.add(Ds)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new et,c[I]=new et;let h=new et,u=new et,f=new et,p=new $t,g=new $t,x=new $t,d=new et,m=new et;function _(I,E,T){l[I]=l[E]=l[T]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,T),p.fromBufferAttribute(r,I),g.fromBufferAttribute(r,E),x.fromBufferAttribute(r,T),u.sub(h),f.sub(h),g.sub(p),x.sub(p);let D=1/(g.x*x.y-x.x*g.y);isFinite(D)&&(d.copy(u).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(D),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(D),o[I].add(d),o[E].add(d),o[T].add(d),c[I].add(m),c[E].add(m),c[T].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,E=v.length;I<E;++I){let T=v[I],D=T.start,L=T.count;for(let R=D,N=D+L;R<N;R+=3)_(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let y=new et,S=new et,b=new et,M=new et;function w(I){b.fromBufferAttribute(s,I),M.copy(b);let E=o[I];y.copy(E),y.sub(b.multiplyScalar(b.dot(E))).normalize(),S.crossVectors(M,E);let D=S.dot(c[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,D)}for(let I=0,E=n.count;I<E;++I)l[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new et,r=new et,a=new et,o=new et,c=new et,l=new et,h=new et,u=new et;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),x=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,d),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,d),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let x=0,d=c.length;x<d;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let m=0;m<h;m++)f[g++]=l[p++]}return new Ve(f,h,u)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vl=new et,_p=new et,yp=new xe,hi=class{constructor(t=new et(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vl.subVectors(n,e).cross(_p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(vl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||yp.getNormalMatrix(t),s=this.coplanarPoint(vl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mp=0,vi=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=Ks,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=Wl,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=co,this.stencilZFail=co,this.stencilZPass=co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Di=new et,Sl=new et,Ha=new et,Wa=new et,Nr=class{constructor(t=new et,e=new et(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sl.copy(t).add(e).multiplyScalar(.5),Ha.copy(e).sub(t).normalize(),Wa.copy(this.origin).sub(Sl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ha),o=Wa.dot(this.direction),c=-Wa.dot(Ha),l=Wa.lengthSq(),h=Math.abs(1-a*a),u,f,p,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sl).addScaledVector(Ha,f),p}intersectSphere(t,e){if(t.radius<0)return null;Di.subVectors(t.center,this.origin);let n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,p=t.z-a.z,g=e.x-a.x,x=e.y-a.y,d=e.z-a.z,m=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(c),S=Math.abs(l),b=Math.abs(h),M,w,I,E,T,D,L,R,N,B,O,V;if(y>=S&&y>=b?(I=c,D=u,N=g,V=m,c>=0?(M=l,w=h,E=f,T=p,L=x,R=d,B=_,O=v):(M=h,w=l,E=p,T=f,L=d,R=x,B=v,O=_)):S>=b?(I=l,D=f,N=x,V=_,l>=0?(M=h,w=c,E=p,T=u,L=d,R=g,B=v,O=m):(M=c,w=h,E=u,T=p,L=g,R=d,B=m,O=v)):(I=h,D=p,N=d,V=v,h>=0?(M=c,w=l,E=u,T=f,L=g,R=x,B=m,O=_):(M=l,w=c,E=f,T=u,L=x,R=g,B=_,O=m)),I===0)return null;let P=M/I,U=w/I,k=1/I,z=E-P*D,Z=T-U*D,q=L-P*N,H=R-U*N,j=B-P*V,rt=O-U*V,J=j*H-rt*q,$=z*rt-Z*j,tt=q*Z-H*z;if(s){if(J<0||$<0||tt<0)return null}else if((J<0||$<0||tt<0)&&(J>0||$>0||tt>0))return null;let K=J+$+tt;if(K===0)return null;let ct=k*(J*D+$*N+tt*V);return(K>0?ct<0:ct>0)?null:this.at(ct/K,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ei=class extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=ta,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pu=new Te,os=new Nr,Xa=new ui,mu=new et,qa=new et,Ya=new et,Za=new et,bl=new et,Ja=new et,gu=new et,$a=new et,fe=class extends yn{constructor(t=new Je,e=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ja.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(bl.fromBufferAttribute(u,t),a?Ja.addScaledVector(bl,h):Ja.addScaledVector(bl.sub(e),h))}e.add(Ja)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(Xa.containsPoint(os.origin)===!1&&(os.intersectSphere(Xa,mu)===null||os.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(r).invert(),os.copy(t.ray).applyMatrix4(pu),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let d=f[g],m=a[d.materialIndex],_=Math.max(d.start,p.start),v=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let y=_,S=v;y<S;y+=3){let b=o.getX(y),M=o.getX(y+1),w=o.getX(y+2);s=Ka(this,m,t,n,l,h,u,b,M,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let _=o.getX(d),v=o.getX(d+1),y=o.getX(d+2);s=Ka(this,a,t,n,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let d=f[g],m=a[d.materialIndex],_=Math.max(d.start,p.start),v=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let y=_,S=v;y<S;y+=3){let b=y,M=y+1,w=y+2;s=Ka(this,m,t,n,l,h,u,b,M,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let _=d,v=d+1,y=d+2;s=Ka(this,a,t,n,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function vp(i,t,e,n,s,r,a,o){let c;if(t.side===Un?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===$i,o),c===null)return null;$a.copy(o),$a.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo($a);return l<e.near||l>e.far?null:{distance:l,point:$a.clone(),object:i}}function Ka(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,qa),i.getVertexPosition(c,Ya),i.getVertexPosition(l,Za);let h=vp(i,t,e,n,qa,Ya,Za,gu);if(h){let u=new et;Xi.getBarycoord(gu,qa,Ya,Za,u),s&&(h.uv=Xi.getInterpolatedAttribute(s,o,c,l,u,new $t)),r&&(h.uv1=Xi.getInterpolatedAttribute(r,o,c,l,u,new $t)),a&&(h.normal=Xi.getInterpolatedAttribute(a,o,c,l,u,new et),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new et,materialIndex:0};Xi.getNormal(qa,Ya,Za,f.normal),h.face=f,h.barycoord=u}return h}var ls=class extends Bn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=pn,h=pn,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hs=class extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ns=new Te,xu=new Te,Qa=[],_u=new Mi,Sp=new Te,xr=new fe,_r=new ui,us=class extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),_u.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(_u)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),_r.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(_r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(n),t.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),xu.multiplyMatrices(n,Ns),xr.matrixWorld=xu,xr.raycast(t,Qa);for(let a=0,o=Qa.length;a<o;a++){let c=Qa[a];c.instanceId=r,c.object=this,e.push(c)}Qa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ls(new Float32Array(s*this.count),s,this.count,ec,ii));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cs=new ui,bp=new $t(.5,.5),ja=new et,Si=class{constructor(t=new hi,e=new hi,n=new hi,s=new hi,r=new hi,a=new hi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],x=r[9],d=r[10],m=r[11],_=r[12],v=r[13],y=r[14],S=r[15];if(s[0].setComponents(l-a,p-h,m-g,S-_).normalize(),s[1].setComponents(l+a,p+h,m+g,S+_).normalize(),s[2].setComponents(l+o,p+u,m+x,S+v).normalize(),s[3].setComponents(l-o,p-u,m-x,S-v).normalize(),n)s[4].setComponents(c,f,d,y).normalize(),s[5].setComponents(l-c,p-f,m-d,S-y).normalize();else if(s[4].setComponents(l-c,p-f,m-d,S-y).normalize(),e===ti)s[5].setComponents(l+c,p+f,m+d,S+y).normalize();else if(e===Gs)s[5].setComponents(c,f,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);let e=bp.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ja.x=s.normal.x>0?t.max.x:t.min.x,ja.y=s.normal.y>0?t.max.y:t.min.y,ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yu=new Te,bo=class i{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Si),n[s].setFromProjectionMatrix(yu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Si),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ni=class extends vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},wo=new et,Eo=new et,Mu=new Te,yr=new Nr,to=new ui,wl=new et,vu=new et,To=class extends yn{constructor(t=new Je,e=new ni){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)wo.fromBufferAttribute(e,s-1),Eo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=wo.distanceTo(Eo);t.setAttribute("lineDistance",new sn(n,1))}else ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(s),to.radius+=r,t.ray.intersectsSphere(to)===!1)return;Mu.copy(s).invert(),yr.copy(t.ray).applyMatrix4(Mu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,d=g-1;x<d;x+=l){let m=h.getX(x),_=h.getX(x+1),v=eo(this,t,yr,c,m,_,x);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(g-1),d=h.getX(p),m=eo(this,t,yr,c,x,d,g-1);m&&e.push(m)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=p,d=g-1;x<d;x+=l){let m=eo(this,t,yr,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=eo(this,t,yr,c,g-1,p,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function eo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(wo.fromBufferAttribute(o,s),Eo.fromBufferAttribute(o,r),e.distanceSqToSegment(wo,Eo,wl,vu)>n)return;wl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(wl);if(!(l<t.near||l>t.far))return{distance:l,point:vu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Su=new et,bu=new et,fi=class extends To{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Su.fromBufferAttribute(e,s),bu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Su.distanceTo(bu);t.setAttribute("lineDistance",new sn(n,1))}else ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ur=class extends Bn{constructor(t=[],e=_s,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Fi=class extends Bn{constructor(t,e,n=pi,s,r,a,o=pn,c=pn,l,h=Ui,u=1){if(h!==Ui&&h!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fr=class extends Fi{constructor(t,e=pi,n=_s,s,r,a=pn,o=pn,c,l=Ui){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Or=class extends Bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qs=class i extends Je{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new sn(l,3)),this.setAttribute("normal",new sn(h,3)),this.setAttribute("uv",new sn(u,2));function g(x,d,m,_,v,y,S,b,M,w,I){let E=y/M,T=S/w,D=y/2,L=S/2,R=b/2,N=M+1,B=w+1,O=0,V=0,P=new et;for(let U=0;U<B;U++){let k=U*T-L;for(let z=0;z<N;z++){let Z=z*E-D;P[x]=Z*_,P[d]=k*v,P[m]=R,l.push(P.x,P.y,P.z),P[x]=0,P[d]=0,P[m]=b>0?1:-1,h.push(P.x,P.y,P.z),u.push(z/M),u.push(1-U/w),O+=1}}for(let U=0;U<w;U++)for(let k=0;k<M;k++){let z=f+k+N*U,Z=f+k+N*(U+1),q=f+(k+1)+N*(U+1),H=f+(k+1)+N*U;c.push(z,Z,H),c.push(Z,q,H),V+=6}o.addGroup(p,V,I),p+=V,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new $t:new et);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new et,s=[],r=[],a=[],o=new et,c=new Te;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new et)}r[0]=new et,a[0]=new et;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Re(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Re(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ys=class extends Yn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new $t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ao=class extends Ys{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var wu=new et,Eu=new et,El=new fh,Tl=new fh,Al=new fh,Ro=class extends Yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new et){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Eu.subVectors(s[0],s[1]).add(s[0]),l=Eu);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(wu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),d=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),d<1e-4&&(d=x),El.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,d),Tl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,d),Al.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,d)}else this.curveType==="catmullrom"&&(El.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Tl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Al.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(El.calc(c),Tl.calc(c),Al.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new et().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Tu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function wp(i,t){let e=1-i;return e*e*t}function Ep(i,t){return 2*(1-i)*i*t}function Tp(i,t){return i*i*t}function Sr(i,t,e,n){return wp(i,t)+Ep(i,e)+Tp(i,n)}function Ap(i,t){let e=1-i;return e*e*e*t}function Rp(i,t){let e=1-i;return 3*e*e*i*t}function Cp(i,t){return 3*(1-i)*i*i*t}function Ip(i,t){return i*i*i*t}function br(i,t,e,n,s){return Ap(i,t)+Rp(i,e)+Cp(i,n)+Ip(i,s)}var Br=class extends Yn{constructor(t=new $t,e=new $t,n=new $t,s=new $t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new $t){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(br(t,s.x,r.x,a.x,o.x),br(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Co=class extends Yn{constructor(t=new et,e=new et,n=new et,s=new et){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(br(t,s.x,r.x,a.x,o.x),br(t,s.y,r.y,a.y,o.y),br(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zr=class extends Yn{constructor(t=new $t,e=new $t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new $t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends Yn{constructor(t=new et,e=new et){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends Yn{constructor(t=new $t,e=new $t,n=new $t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $t){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Sr(t,s.x,r.x,a.x),Sr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends Yn{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Sr(t,s.x,r.x,a.x),Sr(t,s.y,r.y,a.y),Sr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vr=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new $t){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Tu(o,c.x,l.x,h.x,u.x),Tu(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new $t().fromArray(s))}return this}},Au=Object.freeze({__proto__:null,ArcCurve:Ao,CatmullRomCurve3:Ro,CubicBezierCurve:Br,CubicBezierCurve3:Co,EllipseCurve:Ys,LineCurve:zr,LineCurve3:Io,QuadraticBezierCurve:kr,QuadraticBezierCurve3:Po,SplineCurve:Vr}),Lo=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Au[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Au[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Gr=class extends Lo{constructor(t){super(),this.type="Path",this.currentPoint=new $t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new zr(this.currentPoint.clone(),new $t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new kr(this.currentPoint.clone(),new $t(t,e),new $t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Br(this.currentPoint.clone(),new $t(t,e),new $t(n,s),new $t(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Vr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Ys(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qi=class extends Gr{constructor(t){super(t),this.uuid=tr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Gr().fromJSON(s))}return this}};function Pp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=wf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Fp(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,u=c;for(let f=e;f<s;f+=e){let p=i[f],g=i[f+1];p<o&&(o=p),g<c&&(c=g),p>h&&(h=p),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Hr(r,a,e,o,c,l,0),a}function wf(i,t,e,n,s){let r;if(s===Yp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ru(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ru(a/n|0,i[a],i[a+1],r);return r&&Zs(r,r.next)&&(Xr(r),r=r.next),r}function fs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Zs(e,e.next)||Qe(e.prev,e,e.next)===0)){if(Xr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Hr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Vp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Dp(i,n,s,r):Lp(i)){t.push(c.i,i.i,l.i),Xr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Np(fs(i),t),Hr(i,t,e,n,s,r,2)):a===2&&Up(i,t,e,n,s,r):Hr(fs(i),t,e,n,s,r,1);break}}}function Lp(i){let t=i.prev,e=i,n=i.next;if(Qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),p=Math.max(o,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&Mr(s,o,r,c,a,l,g.x,g.y)&&Qe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Dp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Qe(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,p=Math.min(o,c,l),g=Math.min(h,u,f),x=Math.max(o,c,l),d=Math.max(h,u,f),m=Dl(p,g,t,e,n),_=Dl(x,d,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=m&&y&&y.z<=_;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=d&&v!==s&&v!==a&&Mr(o,h,c,u,l,f,v.x,v.y)&&Qe(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=p&&y.x<=x&&y.y>=g&&y.y<=d&&y!==s&&y!==a&&Mr(o,h,c,u,l,f,y.x,y.y)&&Qe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=d&&v!==s&&v!==a&&Mr(o,h,c,u,l,f,v.x,v.y)&&Qe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=d&&y!==s&&y!==a&&Mr(o,h,c,u,l,f,y.x,y.y)&&Qe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Np(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Zs(n,s)&&Tf(n,e,e.next,s)&&Wr(n,s)&&Wr(s,n)&&(t.push(n.i,e.i,s.i),Xr(e),Xr(e.next),e=i=s),e=e.next}while(e!==i);return fs(e)}function Up(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Wp(a,o)){let c=Af(a,o);a=fs(a,a.next),c=fs(c,c.next),Hr(a,t,e,n,s,r,0),Hr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Fp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=wf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Hp(l))}s.sort(Op);for(let r=0;r<s.length;r++)e=Bp(s[r],e);return e}function Op(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Bp(i,t){let e=zp(i,t);if(!e)return t;let n=Af(e,i);return fs(n,n.next),fs(e,e.next)}function zp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Zs(i,e))return e;do{if(Zs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Ef(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Wr(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&kp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function kp(i,t){return Qe(i.prev,i,t.prev)<0&&Qe(t.next,i,i.next)<0}function Vp(i,t,e,n){let s=i;do s.z===0&&(s.z=Dl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Gp(s)}function Gp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Dl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Hp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ef(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Mr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ef(i,t,e,n,s,r,a,o)}function Wp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Xp(i,t)&&(Wr(i,t)&&Wr(t,i)&&qp(i,t)&&(Qe(i.prev,i,t.prev)||Qe(i,t.prev,t))||Zs(i,t)&&Qe(i.prev,i,i.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Zs(i,t){return i.x===t.x&&i.y===t.y}function Tf(i,t,e,n){let s=io(Qe(i,t,e)),r=io(Qe(i,t,n)),a=io(Qe(e,n,i)),o=io(Qe(e,n,t));return!!(s!==r&&a!==o||s===0&&no(i,e,t)||r===0&&no(i,n,t)||a===0&&no(e,i,n)||o===0&&no(e,t,n))}function no(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function io(i){return i>0?1:i<0?-1:0}function Xp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Tf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Wr(i,t){return Qe(i.prev,i,i.next)<0?Qe(i,t,i.next)>=0&&Qe(i,i.prev,t)>=0:Qe(i,t,i.prev)<0||Qe(i,i.next,t)<0}function qp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Af(i,t){let e=Nl(i.i,i.x,i.y),n=Nl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ru(i,t,e,n){let s=Nl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ul=class{static triangulate(t,e,n=2){return Pp(t,e,n)}},zs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Cu(t),Iu(n,t);let a=t.length;e.forEach(Cu);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Iu(n,e[c]);let o=Ul.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Cu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Iu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var qr=class i extends Je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,p=[],g=[],x=[],d=[];for(let m=0;m<h;m++){let _=m*f-a;for(let v=0;v<l;v++){let y=v*u-r;g.push(y,-_,0),x.push(0,0,1),d.push(v/o),d.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<o;_++){let v=_+l*m,y=_+l*(m+1),S=_+1+l*(m+1),b=_+1+l*m;p.push(v,y,b),p.push(y,S,b)}this.setIndex(p),this.setAttribute("position",new sn(g,3)),this.setAttribute("normal",new sn(x,3)),this.setAttribute("uv",new sn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ds=class i extends Je{constructor(t=new qi([new $t(0,.5),new $t(-.5,-.5),new $t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new sn(s,3)),this.setAttribute("normal",new sn(r,3)),this.setAttribute("uv",new sn(a,2));function l(h){let u=s.length/3,f=h.extractPoints(e),p=f.shape,g=f.holes;zs.isClockWise(p)===!1&&(p=p.reverse());for(let d=0,m=g.length;d<m;d++){let _=g[d];zs.isClockWise(_)===!0&&(g[d]=_.reverse())}let x=zs.triangulateShape(p,g);for(let d=0,m=g.length;d<m;d++){let _=g[d];p=p.concat(_)}for(let d=0,m=p.length;d<m;d++){let _=p[d];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let d=0,m=x.length;d<m;d++){let _=x[d],v=_[0]+u,y=_[1]+u,S=_[2]+u;n.push(v,y,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Zp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Zp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ps=class i extends Je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new et,f=new et,p=[],g=[],x=[],d=[];for(let m=0;m<=n;m++){let _=[],v=m/n,y=a+v*o,S=t*Math.cos(y),b=Math.sqrt(t*t-S*S),M=0;m===0&&a===0?M=.5/e:m===n&&c===Math.PI&&(M=-.5/e);for(let w=0;w<=e;w++){let I=w/e,E=s+I*r;u.x=-b*Math.cos(E),u.y=S,u.z=b*Math.sin(E),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),d.push(I+M,1-v),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let v=h[m][_+1],y=h[m][_],S=h[m+1][_],b=h[m+1][_+1];(m!==0||a>0)&&p.push(v,y,b),(m!==n-1||c<Math.PI)&&p.push(y,S,b)}this.setIndex(p),this.setAttribute("position",new sn(g,3)),this.setAttribute("normal",new sn(x,3)),this.setAttribute("uv",new sn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ms(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Pu(s))s.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Pu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function En(i){let t={};for(let e=0;e<i.length;e++){let n=Ms(i[e]);for(let s in n)t[s]=n[s]}return t}function Pu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var Rf={clone:Ms,merge:En},$p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=Jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new dt().setHex(s.value);break;case"v2":this.uniforms[n].value=new $t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new et().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m3":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Do=class extends kn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Nn=class extends vi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new dt(16777215),this.specular=new dt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=ta,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ae=class extends vi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=ta,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},No=class extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uo=class extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Us(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function so(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Yi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fo=class extends Yi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Il,endingEnd:Il}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pl:r=t,o=2*e-n;break;case Ll:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Pl:a=t,c=2*n-e;break;case Ll:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,d=x*g,m=-f*d+2*f*x-f*g,_=(1+f)*d+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-p)*d+(1.5+p)*x+.5*g,y=p*d-p*x;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+_*a[l+S]+v*a[c+S]+y*a[u+S];return r}},Oo=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Bo=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zo=class extends Yi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),x=1-g;for(let d=0;d!==o;++d)r[d]=a[l+d]*x+a[c+d]*g;return r}let f=o*2,p=t-1;for(let g=0;g!==o;++g){let x=a[l+g],d=a[c+g],m=p*f+g*2,_=u[m],v=u[m+1],y=t*f+g*2,S=h[y],b=h[y+1],M=jp(n,e,_,S,s);r[g]=Cf(M,x,v,b,d)}return r}};function Cf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Qp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function jp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Cf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Qp(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Us(e,this.TimeBufferType),this.values=Us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Us(t.times,Array),values:Us(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),so(t.settings)&&(n.settings={inTangents:Us(t.settings.inTangents,Array),outTangents:Us(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case _o:e=this.InterpolantFactoryMethodLinear;break;case oo:e=this.InterpolantFactoryMethodSmooth;break;case Cl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ue("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return oo;case this.InterpolantFactoryMethodBezier:return Cl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;so(this.settings)&&(Lu(this.settings.inTangents,t),Lu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;so(this.settings)&&(Du(this.settings.inTangents,t),Du(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ge("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ge("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ge("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){ge("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&ep(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ge("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,so(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Du(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=_o;var Zi=class extends Zn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=wr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};ko.prototype.ValueTypeName="color";var Vo=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};Vo.prototype.ValueTypeName="number";var Go=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Dn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Yr=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Zn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=wr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};Ho.prototype.ValueTypeName="vector";var Wo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},If=new Wo,Xo=class{constructor(t){this.manager=t!==void 0?t:If,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends yn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Jr=class extends Zr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Rl=new Te,Nu=new et,Uu=new et,qo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Nu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nu),Uu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Rl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Rl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Gs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ro=new et,ao=new Dn,xi=new et,$r=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ro,ao,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ro,ao,xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ro,ao,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ro,ao,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wi=new et,Fu=new $t,Ou=new $t,Ln=class extends $r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(il*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Fu,Ou),e.subVectors(Ou,Fu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(il*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Kr=class extends $r{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fl=class extends qo{constructor(){super(new Kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qr=class extends Zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Fl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var jr=class extends Je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Fs=-90,Os=1,Js=class extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(Fs,Os,t,e);s.layers=this.layers,this.add(s);let r=new Ln(Fs,Os,t,e);r.layers=this.layers,this.add(r);let a=new Ln(Fs,Os,t,e);a.layers=this.layers,this.add(a);let o=new Ln(Fs,Os,t,e);o.layers=this.layers,this.add(o);let c=new Ln(Fs,Os,t,e);c.layers=this.layers,this.add(c);let l=new Ln(Fs,Os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yo=class extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ph="\\[\\]\\.:\\/",tm=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",em="[^"+ph.replace("\\.","")+"]",nm=/((?:WC+[\/:])*)/.source.replace("WC",mh),im=/(WCOD+)?/.source.replace("WCOD",em),sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),am=new RegExp("^"+nm+im+sm+rm+"$"),om=["material","materials","bones","map"],Ol=class{constructor(t,e,n){let s=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tm,"")}static parseTrackName(t){let e=am.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);om.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;ge("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=Ol;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cy=new Float32Array(1);var vh=class vh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};vh.prototype.isMatrix2=!0;var Bl=vh;function gh(i,t,e,n){let s=cm(n);switch(e){case nh:return i*t;case ec:return i*t/s.components*s.byteLength;case nc:return i*t/s.components*s.byteLength;case Ki:return i*t*2/s.components*s.byteLength;case ic:return i*t*2/s.components*s.byteLength;case ih:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case sc:return i*t*4/s.components*s.byteLength;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ac:case cc:return Math.max(i,16)*Math.max(t,8)/4;case rc:case oc:return Math.max(i,8)*Math.max(t,8)/2;case lc:case hc:case fc:case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uc:case oa:case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Cc:case Ic:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Lc:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ca:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cm(i){switch(i){case Vn:case Ql:return{byteLength:1,components:1};case js:case jl:case mi:return{byteLength:2,components:1};case jo:case tc:return{byteLength:2,components:4};case pi:case Qo:case ii:return{byteLength:4,components:1};case th:case eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Qf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function hm(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xm=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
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
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nm=`#define PI 3.141592653589793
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
} // validated`,Um=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Km=`#ifdef USE_GRADIENTMAP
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
}`,Qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o0=`PhysicalMaterial material;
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
#endif`,c0=`uniform sampler2D dfgLUT;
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
}`,l0=`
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,v0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w0=`#if defined( USE_MORPHCOLORS )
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
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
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
#endif`,A0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,N0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,$0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,Q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ug=`uniform sampler2D t2D;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform float backgroundBlurriness;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`#include <common>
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
}`,xg=`#if DEPTH_PACKING == 3200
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
}`,_g=`#define DISTANCE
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
}`,yg=`#define DISTANCE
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`uniform float scale;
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
}`,bg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Tg=`#define LAMBERT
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
}`,Ag=`#define LAMBERT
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
}`,Rg=`#define MATCAP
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
}`,Cg=`#define MATCAP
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
}`,Ig=`#define NORMAL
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
}`,Pg=`#define NORMAL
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
}`,Lg=`#define PHONG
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
}`,Dg=`#define PHONG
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
}`,Ng=`#define STANDARD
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
}`,Ug=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,Og=`#define TOON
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
}`,Bg=`uniform float size;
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
}`,zg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Vg=`uniform vec3 color;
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
}`,Gg=`uniform float rotation;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:um,alphahash_pars_fragment:fm,alphamap_fragment:dm,alphamap_pars_fragment:pm,alphatest_fragment:mm,alphatest_pars_fragment:gm,aomap_fragment:xm,aomap_pars_fragment:_m,batching_pars_vertex:ym,batching_vertex:Mm,begin_vertex:vm,beginnormal_vertex:Sm,bsdfs:bm,iridescence_fragment:wm,bumpmap_pars_fragment:Em,clipping_planes_fragment:Tm,clipping_planes_pars_fragment:Am,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Cm,color_fragment:Im,color_pars_fragment:Pm,color_pars_vertex:Lm,color_vertex:Dm,common:Nm,defaultnormal_vertex:Um,displacementmap_pars_vertex:Fm,displacementmap_vertex:Om,emissivemap_fragment:Bm,emissivemap_pars_fragment:zm,colorspace_fragment:km,colorspace_pars_fragment:Vm,envmap_fragment:Gm,envmap_common_pars_fragment:Hm,envmap_pars_fragment:Wm,envmap_pars_vertex:Xm,envmap_physical_pars_fragment:n0,envmap_vertex:qm,fog_vertex:Ym,fog_pars_vertex:Zm,fog_fragment:Jm,fog_pars_fragment:$m,gradientmap_pars_fragment:Km,lightmap_pars_fragment:Qm,lights_lambert_fragment:jm,lights_lambert_pars_fragment:t0,lights_pars_begin:e0,lights_toon_fragment:i0,lights_toon_pars_fragment:s0,lights_phong_fragment:r0,lights_phong_pars_fragment:a0,lights_physical_fragment:o0,lights_physical_pars_fragment:c0,lights_fragment_begin:l0,lights_fragment_maps:h0,lights_fragment_end:u0,lightprobes_pars_fragment:f0,logdepthbuf_fragment:d0,logdepthbuf_pars_fragment:p0,logdepthbuf_pars_vertex:m0,logdepthbuf_vertex:g0,map_fragment:x0,map_pars_fragment:_0,map_particle_fragment:y0,map_particle_pars_fragment:M0,metalnessmap_fragment:v0,metalnessmap_pars_fragment:S0,morphinstance_vertex:b0,morphcolor_vertex:w0,morphnormal_vertex:E0,morphtarget_pars_vertex:T0,morphtarget_vertex:A0,normal_fragment_begin:R0,normal_fragment_maps:C0,normal_pars_fragment:I0,normal_pars_vertex:P0,normal_vertex:L0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:N0,clearcoat_normal_fragment_maps:U0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:O0,opaque_fragment:B0,packing:z0,premultiplied_alpha_fragment:k0,project_vertex:V0,dithering_fragment:G0,dithering_pars_fragment:H0,roughnessmap_fragment:W0,roughnessmap_pars_fragment:X0,shadowmap_pars_fragment:q0,shadowmap_pars_vertex:Y0,shadowmap_vertex:Z0,shadowmask_pars_fragment:J0,skinbase_vertex:$0,skinning_pars_vertex:K0,skinning_vertex:Q0,skinnormal_vertex:j0,specularmap_fragment:tg,specularmap_pars_fragment:eg,tonemapping_fragment:ng,tonemapping_pars_fragment:ig,transmission_fragment:sg,transmission_pars_fragment:rg,uv_pars_fragment:ag,uv_pars_vertex:og,uv_vertex:cg,worldpos_vertex:lg,background_vert:hg,background_frag:ug,backgroundCube_vert:fg,backgroundCube_frag:dg,cube_vert:pg,cube_frag:mg,depth_vert:gg,depth_frag:xg,distance_vert:_g,distance_frag:yg,equirect_vert:Mg,equirect_frag:vg,linedashed_vert:Sg,linedashed_frag:bg,meshbasic_vert:wg,meshbasic_frag:Eg,meshlambert_vert:Tg,meshlambert_frag:Ag,meshmatcap_vert:Rg,meshmatcap_frag:Cg,meshnormal_vert:Ig,meshnormal_frag:Pg,meshphong_vert:Lg,meshphong_frag:Dg,meshphysical_vert:Ng,meshphysical_frag:Ug,meshtoon_vert:Fg,meshtoon_frag:Og,points_vert:Bg,points_frag:zg,shadow_vert:kg,shadow_frag:Vg,sprite_vert:Gg,sprite_frag:Hg},qt={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Ei={basic:{uniforms:En([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:En([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new dt(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:En([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:En([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:En([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new dt(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:En([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:En([qt.points,qt.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:En([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:En([qt.common,qt.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:En([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:En([qt.sprite,qt.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:En([qt.common,qt.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:En([qt.lights,qt.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};Ei.physical={uniforms:En([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var Uc={r:0,b:0,g:0},Wg=new Te,jf=new xe;jf.set(-1,0,0,0,1,0,0,0,1);function Xg(i,t,e,n,s,r){let a=new dt(0),o=s===!0?0:1,c,l,h=null,u=0,f=null;function p(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let y=_.backgroundBlurriness>0;v=t.get(v,y)}return v}function g(_){let v=!1,y=p(_);y===null?d(a,o):y&&y.isColor&&(d(y,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,v){let y=p(v);y&&y.isCubeTexture?(l===void 0&&(l=new fe(new qs(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Ms(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(v.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(jf),l.material.toneMapped=Le.getTransfer(y.colorSpace)!==ke,(h!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new fe(new qr(2,2),new kn({name:"BackgroundMaterial",uniforms:Ms(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Le.getTransfer(y.colorSpace)!==ke,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,v){_.getRGB(Uc,dh(i)),e.buffers.color.setClear(Uc.r,Uc.g,Uc.b,v,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),o=v,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,d(a,o)},render:g,addToRenderList:x,dispose:m}}function qg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(T,D,L,R,N){let B=!1,O=u(T,R,L,D);r!==O&&(r=O,l(r.object)),B=p(T,R,L,N),B&&g(T,R,L,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,y(T,D,L,R),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,D,L,R){let N=R.wireframe===!0,B=n[D.id];B===void 0&&(B={},n[D.id]=B);let O=T.isInstancedMesh===!0?T.id:0,V=B[O];V===void 0&&(V={},B[O]=V);let P=V[L.id];P===void 0&&(P={},V[L.id]=P);let U=P[N];return U===void 0&&(U=f(c()),P[N]=U),U}function f(T){let D=[],L=[],R=[];for(let N=0;N<e;N++)D[N]=0,L[N]=0,R[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:R,object:T,attributes:{},index:null}}function p(T,D,L,R){let N=r.attributes,B=D.attributes,O=0,V=L.getAttributes();for(let P in V)if(V[P].location>=0){let k=N[P],z=B[P];if(z===void 0&&(P==="instanceMatrix"&&T.instanceMatrix&&(z=T.instanceMatrix),P==="instanceColor"&&T.instanceColor&&(z=T.instanceColor)),k===void 0||k.attribute!==z||z&&k.data!==z.data)return!0;O++}return r.attributesNum!==O||r.index!==R}function g(T,D,L,R){let N={},B=D.attributes,O=0,V=L.getAttributes();for(let P in V)if(V[P].location>=0){let k=B[P];k===void 0&&(P==="instanceMatrix"&&T.instanceMatrix&&(k=T.instanceMatrix),P==="instanceColor"&&T.instanceColor&&(k=T.instanceColor));let z={};z.attribute=k,k&&k.data&&(z.data=k.data),N[P]=z,O++}r.attributes=N,r.attributesNum=O,r.index=R}function x(){let T=r.newAttributes;for(let D=0,L=T.length;D<L;D++)T[D]=0}function d(T){m(T,0)}function m(T,D){let L=r.newAttributes,R=r.enabledAttributes,N=r.attributeDivisors;L[T]=1,R[T]===0&&(i.enableVertexAttribArray(T),R[T]=1),N[T]!==D&&(i.vertexAttribDivisor(T,D),N[T]=D)}function _(){let T=r.newAttributes,D=r.enabledAttributes;for(let L=0,R=D.length;L<R;L++)D[L]!==T[L]&&(i.disableVertexAttribArray(L),D[L]=0)}function v(T,D,L,R,N,B,O){O===!0?i.vertexAttribIPointer(T,D,L,N,B):i.vertexAttribPointer(T,D,L,R,N,B)}function y(T,D,L,R){x();let N=R.attributes,B=L.getAttributes(),O=D.defaultAttributeValues;for(let V in B){let P=B[V];if(P.location>=0){let U=N[V];if(U===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(U=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(U=T.instanceColor)),U!==void 0){let k=U.normalized,z=U.itemSize,Z=t.get(U);if(Z===void 0)continue;let q=Z.buffer,H=Z.type,j=Z.bytesPerElement,rt=H===i.INT||H===i.UNSIGNED_INT||U.gpuType===Qo;if(U.isInterleavedBufferAttribute){let J=U.data,$=J.isInterleavedBuffer===!0?J.stride:J.itemSize,tt=U.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let K=0;K<P.locationSize;K++)m(P.location+K,J.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let K=0;K<P.locationSize;K++)d(P.location+K);i.bindBuffer(i.ARRAY_BUFFER,q);for(let K=0;K<P.locationSize;K++)v(P.location+K,z/P.locationSize,H,k,$*j,(tt+z/P.locationSize*K)*j,rt)}else{if(U.isInstancedBufferAttribute){for(let J=0;J<P.locationSize;J++)m(P.location+J,U.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let J=0;J<P.locationSize;J++)d(P.location+J);i.bindBuffer(i.ARRAY_BUFFER,q);for(let J=0;J<P.locationSize;J++)v(P.location+J,z/P.locationSize,H,k,z*j,z/P.locationSize*J*j,rt)}}else if(O!==void 0){let k=O[V];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(P.location,k);break;case 3:i.vertexAttrib3fv(P.location,k);break;case 4:i.vertexAttrib4fv(P.location,k);break;default:i.vertexAttrib1fv(P.location,k)}}}}_()}function S(){I();for(let T in n){let D=n[T];for(let L in D){let R=D[L];for(let N in R){let B=R[N];for(let O in B)h(B[O].object),delete B[O];delete R[N]}}delete n[T]}}function b(T){if(n[T.id]===void 0)return;let D=n[T.id];for(let L in D){let R=D[L];for(let N in R){let B=R[N];for(let O in B)h(B[O].object),delete B[O];delete R[N]}}delete n[T.id]}function M(T){for(let D in n){let L=n[D];for(let R in L){let N=L[R];if(N[T.id]===void 0)continue;let B=N[T.id];for(let O in B)h(B[O].object),delete B[O];delete N[T.id]}}}function w(T){for(let D in n){let L=n[D],R=T.isInstancedMesh===!0?T.id:0,N=L[R];if(N!==void 0){for(let B in N){let O=N[B];for(let V in O)h(O[V].object),delete O[V];delete N[B]}delete L[R],Object.keys(L).length===0&&delete n[D]}}}function I(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:d,disableUnusedAttributes:_}}function Yg(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let p=0;p<h;p++)f+=l[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Zg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==Jn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let w=M===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Vn&&M!==ii&&!w&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(ue("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,maxSamples:S,samples:b}}function Jg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new hi,o=new xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,d=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!d)r?h(null):l();else{let _=r?0:n,v=_*4,y=m.clippingState||null;c.value=y,y=h(g,f,v,p);for(let S=0;S!==v;++S)y[S]=e[S];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,d=null;if(x!==0){if(d=c.value,g!==!0||d===null){let m=p+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(d===null||d.length<m)&&(d=new Float32Array(m));for(let v=0,y=p;v!==x;++v,y+=4)a.copy(u[v]).applyMatrix4(_,o),a.normal.toArray(d,y),d[y+3]=a.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}var fa=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ur(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qs(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:gs});r.uniforms.tEquirect.value=e;let a=new fe(s,r),o=e.minFilter;return e.minFilter===di&&(e.minFilter=_n),new Js(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Pf=256,$g=3,Kg=20,td=256,ed=16,Qg=3,jg=new et,t1=new dt,Oc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Js(1,10,null),this._boxMesh=new fe(new qs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=jg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(t1));let d=new Js(n,s,h);return d.position.copy(o),d.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Pf,Sf(t))}_fromTexture(t,e){t.mapping===_s||t.mapping===Qs?this._setSize(t.image.length===0?Pf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Lf(t,!1,!1),n=Math.log2(t)-$g;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Lf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===_s||t.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Df()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=e1(),this._integrationMaterial=n1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ed);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Qg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(td*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=i1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Lf(i,t,e){return new fa(i,{minFilter:di,generateMipmaps:t,type:mi,colorSpace:Er,depthBuffer:e})}function da(i,t,e){return new kn({name:i,uniforms:t,vertexShader:Ee.cube_vert,fragmentShader:e,side:Un,blending:gs,depthTest:!1,depthWrite:!1})}function e1(){return da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${td}u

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
	`)}function n1(){return da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ed}},`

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
	`)}function i1(){return da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kg}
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
	`)}function Df(){return da("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nf(){return da("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function s1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Jo||p===$o)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new fa(g.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,g=p===Jo||p===$o,x=p===_s||p===Qs;if(g||x){let d=e.get(f),m=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Oc(i)),d=g?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let _=f.image;return g&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new Oc(i)),d=g?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function o(f,p){return p===Jo?f.mapping=_s:p===$o&&(f.mapping=Qs),f}function c(f){let p=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&p++;return p===g}function l(f){let p=f.target;p.removeEventListener("dispose",l);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function r1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vr("WebGLRenderer: "+n+" extension not supported."),s}}}function a1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let d in x)t.update(x[d],i.ARRAY_BUFFER)}function u(g){let x=g.index,d=g.attributes.position,m=0;if(d===void 0)return;let _=x!==null?x.array.length:d.array.length/3-1,v=d.count>=65535?Dr:Lr,y=new v(Math.ceil(_/3)*6,1),S=y.array;if(x!==null){let M=x.array;m=x.version;for(let w=0,I=0;w<_;w+=3){let E=M[w+0],T=M[w+1],D=M[w+2];S[I++]=E,S[I++]=T,S[I++]=T,S[I++]=D,S[I++]=D,S[I++]=E}}else{m=d.version;for(let M=0,w=0;M<_;M+=3){let I=M+0,E=M+1,T=M+2;S[w++]=I,S[w++]=E,S[w++]=E,S[w++]=T,S[w++]=T,S[w++]=I}}y.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,y)}function f(g){let x=r.get(g);if(x){let d=g.index;d!==null&&x.version<d.version&&u(g)}else u(g);return r.get(g)}function p(){for(let g in s){let x=s[g].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:p}}function o1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function l(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*a,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let x=0;for(let d=0;d<p;d++)x+=f[d];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function c1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function l1(i,t,e){let n=new WeakMap,s=new Ze;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let I=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=o.attributes.position.count*v,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*S*4*u),M=new Rr(b,y,S,u);M.type=ii,M.needsUpdate=!0;let w=v*4;for(let E=0;E<u;E++){let T=d[E],D=m[E],L=_[E],R=y*S*4*E;for(let N=0;N<T.count;N++){let B=N*w;p===!0&&(s.fromBufferAttribute(T,N),b[R+B+0]=s.x,b[R+B+1]=s.y,b[R+B+2]=s.z,b[R+B+3]=0),g===!0&&(s.fromBufferAttribute(D,N),b[R+B+4]=s.x,b[R+B+5]=s.y,b[R+B+6]=s.z,b[R+B+7]=0),x===!0&&(s.fromBufferAttribute(L,N),b[R+B+8]=s.x,b[R+B+9]=s.y,b[R+B+10]=s.z,b[R+B+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:M,size:new $t(y,S)},n.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function h1(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var u1={[Xl]:"LINEAR_TONE_MAPPING",[ql]:"REINHARD_TONE_MAPPING",[Yl]:"CINEON_TONE_MAPPING",[Zl]:"ACES_FILMIC_TONE_MAPPING",[$l]:"AGX_TONE_MAPPING",[ea]:"NEUTRAL_TONE_MAPPING",[Jl]:"CUSTOM_TONE_MAPPING"};function f1(i,t,e,n,s,r){let a=new qn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Je;h.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new sn([0,2,0,0,2,0],2));let u=new Do({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new fe(h,u),p=new Kr(-1,1,1,-1,0,1),g=null,x=null,d=!1,m,_=null,v=[],y=!1;this.setSize=function(S,b){a.setSize(S,b),o!==null&&o.setSize(S,b),c!==null&&c.setSize(S,b);for(let M=0;M<v.length;M++){let w=v[M];w.setSize&&w.setSize(S,b)}},this.setEffects=function(S){v=S,y=v.length>0&&v[0].isRenderPass===!0;let b=a.width,M=a.height;v.length>0&&o===null&&(o=new qn(b,M,{type:mi,depthBuffer:!1,stencilBuffer:!1}),c=new qn(b,M,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&v.some(I=>I.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new Fi(b,M),r===!0&&(l.format=Oi,l.type=ys)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let I=0;I<v.length;I++){let E=v[I];E.setSize&&E.setSize(b,M),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(S,b){if(d||S.toneMapping===bi&&v.length===0)return!1;if(_=b,b!==null){let M=b.width,w=b.height;(a.width!==M||a.height!==w)&&this.setSize(M,w)}return y===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=bi,!0},this.hasRenderPass=function(){return y},this.end=function(S,b){S.toneMapping=m,d=!0;let M=a,w=o;for(let I=0;I<v.length;I++){let E=v[I];E.enabled!==!1&&(E.render(S,w,M,b),E.needsSwap!==!1&&(M=w,w=w===o?c:o))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,u.defines={},Le.getTransfer(g)===ke&&(u.defines.SRGB_TRANSFER="");let I=u1[x];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,S.setRenderTarget(_),S.render(f,p),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var nd=new Bn,id=new Fi(1,1),sd=new Fr(1),rd=new Rr,ad=new So,od=new Ur,Uf=[],Ff=[],Of=new Float32Array(16),Bf=new Float32Array(9),zf=new Float32Array(4);function nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Uf[s];if(r===void 0&&(r=new Float32Array(s),Uf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zc(i,t){let e=Ff[t];e===void 0&&(e=new Int32Array(t),Ff[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function d1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function x1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;zf.set(n),i.uniformMatrix2fv(this.addr,!1,zf),on(e,n)}}function _1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;Bf.set(n),i.uniformMatrix3fv(this.addr,!1,Bf),on(e,n)}}function y1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;Of.set(n),i.uniformMatrix4fv(this.addr,!1,Of),on(e,n)}}function M1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function w1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function kc(i){return i.version===0&&(i.compareFunction=ch,i.needsUpdate=!0),i}function R1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=kc(id):r=nd,e.setTexture2D(t||r,s)}function C1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ad,s)}function I1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=kc(sd):r=od,e.setTextureCube(t||r,s)}function P1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rd,s)}function L1(i){switch(i){case 5126:return d1;case 35664:return p1;case 35665:return m1;case 35666:return g1;case 35674:return x1;case 35675:return _1;case 35676:return y1;case 5124:case 35670:return M1;case 35667:case 35671:return v1;case 35668:case 35672:return S1;case 35669:case 35673:return b1;case 5125:return w1;case 36294:return E1;case 36295:return T1;case 36296:return A1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return I1;case 36289:case 36303:case 36311:case 36292:return P1}}function D1(i,t){i.uniform1fv(this.addr,t)}function N1(i,t){let e=nr(t,this.size,2);i.uniform2fv(this.addr,e)}function U1(i,t){let e=nr(t,this.size,3);i.uniform3fv(this.addr,e)}function F1(i,t){let e=nr(t,this.size,4);i.uniform4fv(this.addr,e)}function O1(i,t){let e=nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function B1(i,t){let e=nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function z1(i,t){let e=nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function k1(i,t){i.uniform1iv(this.addr,t)}function V1(i,t){i.uniform2iv(this.addr,t)}function G1(i,t){i.uniform3iv(this.addr,t)}function H1(i,t){i.uniform4iv(this.addr,t)}function W1(i,t){i.uniform1uiv(this.addr,t)}function X1(i,t){i.uniform2uiv(this.addr,t)}function q1(i,t){i.uniform3uiv(this.addr,t)}function Y1(i,t){i.uniform4uiv(this.addr,t)}function Z1(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=kc(id):a=nd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function J1(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ad,r[a])}function $1(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=kc(sd):a=od;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function K1(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||rd,r[a])}function Q1(i){switch(i){case 5126:return D1;case 35664:return N1;case 35665:return U1;case 35666:return F1;case 35674:return O1;case 35675:return B1;case 35676:return z1;case 5124:case 35670:return k1;case 35667:case 35671:return V1;case 35668:case 35672:return G1;case 35669:case 35673:return H1;case 5125:return W1;case 36294:return X1;case 36295:return q1;case 36296:return Y1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return J1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return K1}}var wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=L1(e.type)}},Eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q1(e.type)}},Th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function kf(i,t){i.seq.push(t),i.map[t.id]=t}function j1(i,t,e){let n=i.name,s=n.length;for(Sh.lastIndex=0;;){let r=Sh.exec(n),a=Sh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){kf(e,l===void 0?new wh(o,i,t):new Eh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Th(o),kf(e,u)),e=u}}}var er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);j1(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Vf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var tx=37297,ex=0;function nx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Gf=new xe;function ix(i){Le._getMatrix(Gf,Le.workingColorSpace,i);let t=`mat3( ${Gf.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(i)){case Tr:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+nx(i.getShaderSource(t),o)}else return r}function sx(i,t){let e=ix(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rx={[Xl]:"Linear",[ql]:"Reinhard",[Yl]:"Cineon",[Zl]:"ACESFilmic",[$l]:"AgX",[ea]:"Neutral",[Jl]:"Custom"};function ax(i,t){let e=rx[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fc=new et;function ox(){Le.getLuminanceCoefficients(Fc);let i=Fc.x.toFixed(4),t=Fc.y.toFixed(4),e=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function lx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ua(i){return i!==""}function Wf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(ux,fx)}function fx(i,t){let e=Ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ah(e)}var dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qf(i){return i.replace(dx,px)}function px(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var mx={[ms]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function gx(i){return mx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xx={[Qs]:"ENVMAP_MODE_REFRACTION"};function _x(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yx={[ta]:"ENVMAP_BLENDING_MULTIPLY",[af]:"ENVMAP_BLENDING_MIX",[of]:"ENVMAP_BLENDING_ADD"};function Mx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yx[i.combine]||"ENVMAP_BLENDING_NONE"}function vx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=gx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_x(e),u=Mx(e),f=cx(e),p=lx(r),g=s.createProgram(),x,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ua).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ua).join(`
`),d.length>0&&(d+=`
`)):(x=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),d=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?Ee.tonemapping_pars_fragment:"",e.toneMapping!==bi?ax("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,sx("linearToOutputTexel",e.outputColorSpace),ox(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ua).join(`
`)),a=Ah(a),a=Wf(a,e),a=Xf(a,e),o=Ah(o),o=Wf(o,e),o=Xf(o,e),a=qf(a),o=qf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=m+x+a,v=m+d+o,y=Vf(s,s.VERTEX_SHADER,_),S=Vf(s,s.FRAGMENT_SHADER,v);s.attachShader(g,y),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(E){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(S)||"",R=T.trim(),N=D.trim(),B=L.trim(),O=!0,V=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,S);else{let P=Hf(s,y,"vertex"),U=Hf(s,S,"fragment");ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+R+`
`+P+`
`+U)}else R!==""?ue("WebGLProgram: Program Info Log:",R):(N===""||B==="")&&(V=!1);V&&(E.diagnostics={runnable:O,programLog:R,vertexShader:{log:N,prefix:x},fragmentShader:{log:B,prefix:d}})}s.deleteShader(y),s.deleteShader(S),M=new er(s,g),w=hx(s,g)}let M;this.getUniforms=function(){return M===void 0&&b(this),M};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,tx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ex++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=S,this}var Sx=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ch(t),e.set(t,n)),n}},Ch=class{constructor(t){this.id=Sx++,this.code=t,this.usedTimes=0}};function bx(i){return i===Ki||i===oa||i===ca}function wx(i,t,e,n,s,r){let a=new Cr,o=new Rh,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,w,I,E,T,D){let L=E.fog,R=T.geometry,N=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?E.environment:null,B=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,O=t.get(M.envMap||N,B),V=f[M.type],P=n.precision;M.precision!==null&&(P=n.getMaxPrecision(M.precision),P!==M.precision&&ue("WebGLProgram.getParameters:",M.precision,"not supported, using",P,"instead."));let U=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,k=U!==void 0?U.length:0,z=0;R.morphAttributes.position!==void 0&&(z=1),R.morphAttributes.normal!==void 0&&(z=2),R.morphAttributes.color!==void 0&&(z=3);let Z,q,H,j;if(V){let Ht=Ei[V];Z=Ht.vertexShader,q=Ht.fragmentShader}else{Z=M.vertexShader,q=M.fragmentShader;let Ht=o.getVertexShaderStage(M),Ue=o.getFragmentShaderStage(M);o.update(M,Ht,Ue),H=Ht.id,j=Ue.id}let rt=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),$=T.isInstancedMesh===!0,tt=T.isBatchedMesh===!0,K=!!M.map,ct=!!M.matcap,lt=!!O,ft=lt&&O.isPMREMTexture===!0,ht=!!M.aoMap,pt=!!M.lightMap,yt=!!M.bumpMap&&M.wireframe===!1,Ut=!!M.normalMap,Dt=!!M.displacementMap,Rt=!!M.emissiveMap,wt=!!M.metalnessMap,Vt=!!M.roughnessMap,Wt=M.anisotropy>0,G=M.clearcoat>0,oe=M.diffuseRoughness>0,Xt=M.dispersion>0,Kt=M.retroreflectivity>0,bt=M.iridescence>0,ne=M.sheen>0,Gt=M.transmission>0,Jt=Wt&&!!M.anisotropyMap,F=G&&!!M.clearcoatMap,A=G&&!!M.clearcoatNormalMap,nt=G&&!!M.clearcoatRoughnessMap,Tt=oe&&!!M.diffuseRoughnessMap,Mt=bt&&!!M.iridescenceMap,Ot=bt&&!!M.iridescenceThicknessMap,Bt=ne&&!!M.sheenColorMap,mt=ne&&!!M.sheenRoughnessMap,xt=!!M.specularMap,It=!!M.specularColorMap,X=!!M.specularIntensityMap,_t=Gt&&!!M.transmissionMap,ut=Gt&&!!M.thicknessMap,Pt=!!M.gradientMap,Lt=!!M.alphaMap,Nt=M.alphaTest>0,se=!!M.alphaHash,Se=!!M.extensions,Ct=bi;M.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Ct=i.toneMapping);let he=ft?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Me={shaderID:V,shaderType:M.type,shaderName:M.name,vertexShader:Z,fragmentShader:q,defines:M.defines,customVertexShaderID:H,customFragmentShaderID:j,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:P,batching:tt,batchingColor:tt&&T._colorsTexture!==null,instancing:$,instancingColor:$&&T.instanceColor!==null,instancingMorph:$&&T.morphTexture!==null,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:K,matcap:ct,envMap:lt,envMapMode:lt&&O.mapping,envMapPMREM:ft,envMapMaxLod:ft?he.length-1:null,envMapSize:ft?he[0].width:null,aoMap:ht,lightMap:pt,bumpMap:yt,normalMap:Ut,displacementMap:Dt,emissiveMap:Rt,normalMapObjectSpace:Ut&&M.normalMapType===hf,normalMapTangentSpace:Ut&&M.normalMapType===la,packedNormalMap:Ut&&M.normalMapType===la&&bx(M.normalMap.format),metalnessMap:wt,roughnessMap:Vt,anisotropy:Wt,anisotropyMap:Jt,clearcoat:G,clearcoatMap:F,clearcoatNormalMap:A,clearcoatRoughnessMap:nt,diffuseRoughness:oe,diffuseRoughnessMap:Tt,dispersion:Xt,retroreflection:Kt,iridescence:bt,iridescenceMap:Mt,iridescenceThicknessMap:Ot,sheen:ne,sheenColorMap:Bt,sheenRoughnessMap:mt,specularMap:xt,specularColorMap:It,specularIntensityMap:X,transmission:Gt,transmissionMap:_t,thicknessMap:ut,gradientMap:Pt,opaque:M.transparent===!1&&M.blending===Ks&&M.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Nt,alphaHash:se,combine:M.combine,mapUv:K&&p(M.map.channel),aoMapUv:ht&&p(M.aoMap.channel),lightMapUv:pt&&p(M.lightMap.channel),bumpMapUv:yt&&p(M.bumpMap.channel),normalMapUv:Ut&&p(M.normalMap.channel),displacementMapUv:Dt&&p(M.displacementMap.channel),emissiveMapUv:Rt&&p(M.emissiveMap.channel),metalnessMapUv:wt&&p(M.metalnessMap.channel),roughnessMapUv:Vt&&p(M.roughnessMap.channel),anisotropyMapUv:Jt&&p(M.anisotropyMap.channel),clearcoatMapUv:F&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&p(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Tt&&p(M.diffuseRoughnessMap.channel),iridescenceMapUv:Mt&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:mt&&p(M.sheenRoughnessMap.channel),specularMapUv:xt&&p(M.specularMap.channel),specularColorMapUv:It&&p(M.specularColorMap.channel),specularIntensityMapUv:X&&p(M.specularIntensityMap.channel),transmissionMapUv:_t&&p(M.transmissionMap.channel),thicknessMapUv:ut&&p(M.thicknessMap.channel),alphaMapUv:Lt&&p(M.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Ut||Wt),vertexNormals:!!R.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!R.attributes.uv&&(K||Lt),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||R.attributes.normal===void 0&&Ut===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:J,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:z,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:D.filter(Ht=>Ht.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ct,decodeVideoTexture:K&&M.map.isVideoTexture===!0&&Le.getTransfer(M.map.colorSpace)===ke,decodeVideoTextureEmissive:Rt&&M.emissiveMap.isVideoTexture===!0&&Le.getTransfer(M.emissiveMap.colorSpace)===ke,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===be,flipSided:M.side===Un,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Se&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&M.extensions.multiDraw===!0||tt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function x(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)w.push(I),w.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(d(w,M),m(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function d(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapPMREM),M.push(w.envMapMaxLod),M.push(w.envMapSize),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.diffuseRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.numSunLights),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numSunLightShadows),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.numLightProbeGrids),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function m(M,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function _(M){let w=f[M.type],I;if(w){let E=Ei[w];I=Rf.clone(E.uniforms)}else I=M.uniforms;return I}function v(M,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new vx(i,w,M,s),l.push(I),h.set(w,I)),I}function y(M){if(--M.usedTimes===0){let w=l.indexOf(M);l[w]=l[l.length-1],l.pop(),h.delete(M.cacheKey),M.destroy()}}function S(M){o.remove(M)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:v,releaseProgram:y,releaseShaderCache:S,programs:l,dispose:b}}function Ex(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Tx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Zf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,g,x,d,m){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:p,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:d,group:m},i[t]=_):(_.id=f.id,_.object=f,_.geometry=p,_.material=g,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=d,_.group=m),t++,_}function c(f,p,g,x,d,m,_){_.reversedDepth===!0&&(d=-d);let v=o(f,p,g,x,d,m);g.transmission>0?n.push(v):g.transparent===!0?s.push(v):e.push(v)}function l(f,p,g,x,d,m){let _=o(f,p,g,x,d,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,p){e.length>1&&e.sort(f||Tx),n.length>1&&n.sort(p||Zf),s.length>1&&s.sort(p||Zf)}function u(){for(let f=t,p=i.length;f<p;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Ax(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Jf,i.set(n,[a])):s>=r.length?(a=new Jf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Rx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new et,color:new dt};break;case"SpotLight":e={position:new et,direction:new et,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new et,color:new dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new et,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":e={color:new dt,position:new et,halfWidth:new et,halfHeight:new et};break}return i[t.id]=e,e}}}function Cx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ix=0;function Px(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Lx(i){let t=new Rx,e=Cx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new et);let s=new et,r=new Te,a=new Te;function o(l){let h=0,u=0,f=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let p=0,g=0,x=0,d=0,m=0,_=0,v=0,y=0,S=0,b=0,M=0,w=0,I=0,E=0;l.sort(Px);for(let D=0,L=l.length;D<L;D++){let R=l[D],N=R.color,B=R.intensity,O=R.distance,V=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ki?V=R.shadow.map.texture:V=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=N.r*B,u+=N.g*B,f+=N.b*B;else if(R.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(R.sh.coefficients[P],B);E++}else if(R.isSunLight){let P=t.get(R);if(P.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let U=R.shadow,k=e.get(R);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[g]=k,n.sunShadowMap[g]=V;let z=U.getViewportCount();for(let Z=0;Z<z;Z++)n.sunShadowMatrix[x+Z]=U.getMatrix(Z),n.sunShadowCascade[x+Z]=U._cascadeData[Z];x+=z,g++}n.sun[p]=P,p++}else if(R.isDirectionalLight){let P=t.get(R);if(P.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let U=R.shadow,k=e.get(R);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=R.shadow.matrix,S++}n.directional[d]=P,d++}else if(R.isSpotLight){let P=t.get(R);P.position.setFromMatrixPosition(R.matrixWorld),P.color.copy(N).multiplyScalar(B),P.distance=O,P.coneCos=Math.cos(R.angle),P.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),P.decay=R.decay,n.spot[_]=P;let U=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,U.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[_]=U.matrix,R.castShadow){let k=e.get(R);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=V,M++}_++}else if(R.isRectAreaLight){let P=t.get(R);P.color.copy(N).multiplyScalar(B),P.halfWidth.set(R.width*.5,0,0),P.halfHeight.set(0,R.height*.5,0),n.rectArea[v]=P,v++}else if(R.isPointLight){let P=t.get(R);if(P.color.copy(R.color).multiplyScalar(R.intensity),P.distance=R.distance,P.decay=R.decay,R.castShadow){let U=R.shadow,k=e.get(R);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,k.shadowCameraNear=U.camera.near,k.shadowCameraFar=U.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=R.shadow.matrix,b++}n.point[m]=P,m++}else if(R.isHemisphereLight){let P=t.get(R);P.skyColor.copy(R.color).multiplyScalar(B),P.groundColor.copy(R.groundColor).multiplyScalar(B),n.hemi[y]=P,y++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qt.LTC_FLOAT_1,n.rectAreaLTC2=qt.LTC_FLOAT_2):(n.rectAreaLTC1=qt.LTC_HALF_1,n.rectAreaLTC2=qt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.sunLength!==p||T.directionalLength!==d||T.pointLength!==m||T.spotLength!==_||T.rectAreaLength!==v||T.hemiLength!==y||T.numSunShadows!==g||T.numDirectionalShadows!==S||T.numPointShadows!==b||T.numSpotShadows!==M||T.numSpotMaps!==w||T.numLightProbes!==E)&&(n.sun.length=p,n.directional.length=d,n.spot.length=_,n.rectArea.length=v,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=E,T.sunLength=p,T.directionalLength=d,T.pointLength=m,T.spotLength=_,T.rectAreaLength=v,T.hemiLength=y,T.numSunShadows=g,T.numDirectionalShadows=S,T.numPointShadows=b,T.numSpotShadows=M,T.numSpotMaps=w,T.numLightProbes=E,n.version=Ix++)}function c(l,h){let u=0,f=0,p=0,g=0,x=0,d=0,m=h.matrixWorldInverse;for(let _=0,v=l.length;_<v;_++){let y=l[_];if(y.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(y.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let S=n.hemi[d];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),d++}}}return{setup:o,setupView:c,state:n}}function $f(i){let t=new Lx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Dx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new $f(i),t.set(s,[o])):r>=a.length?(o=new $f(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ux=`uniform sampler2D shadow_pass;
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
}`,Fx=[new et(1,0,0),new et(-1,0,0),new et(0,1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1)],Ox=[new et(0,-1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1),new et(0,-1,0),new et(0,-1,0)],Kf=new Te,ha=new et,bh=new et;function Bx(i,t,e){let n=new Si,s=new $t,r=new $t,a=new Ze,o=new No,c=new Uo,l={},h=e.maxTextureSize,u={[$i]:Un,[Un]:$i,[be]:be},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:Nx,fragmentShader:Ux}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Je;g.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new fe(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ms;let m=this.type;this.render=function(b,M,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===ku&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ms);let I=i.getRenderTarget(),E=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),D=i.state;D.setBlending(gs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=m!==this.type;L&&M.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(N=>N.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,N=b.length;R<N;R++){let B=b[R],O=B.shadow;if(O===void 0){ue("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let V=O.getFrameExtents();s.multiply(V),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,O.mapSize.y=r.y));let P=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=P,O.map===null||L===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===$s){if(B.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new qn(s.x,s.y,{format:Ki,type:mi,minFilter:_n,magFilter:_n,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new Fi(s.x,s.y,ii),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=Ui,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=pn,O.map.depthTexture.magFilter=pn}else B.isPointLight?(O.map=new fa(s.x),O.map.depthTexture=new Fr(s.x,pi)):(O.map=new qn(s.x,s.y),O.map.depthTexture=new Fi(s.x,s.y,pi)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=Ui,this.type===ms?(O.map.depthTexture.compareFunction=P?oh:ah,O.map.depthTexture.minFilter=_n,O.map.depthTexture.magFilter=_n):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=pn,O.map.depthTexture.magFilter=pn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let U=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();B.isPointLight!==!0&&O.updateMatrices(B,w);let k=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let z=0;z<U;z++){let Z=O.getCamera(z);if(B.isPointLight){let q=O.camera,H=O.matrix,j=B.distance||q.far;j!==q.far&&(q.far=j,q.updateProjectionMatrix()),ha.setFromMatrixPosition(B.matrixWorld),q.position.copy(ha),bh.copy(q.position),bh.add(Fx[z]),q.up.copy(Ox[z]),q.lookAt(bh),q.updateMatrixWorld(),H.makeTranslation(-ha.x,-ha.y,-ha.z),Kf.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Kf,q.coordinateSystem,q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,z),i.clear();else{z===0&&(i.setRenderTarget(O.map),i.clear());let q=O.getViewport(z);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),D.viewport(a)}n=O.getFrustum(z),y(M,w,Z,B,k,this.type)}O.isPointLightShadow!==!0&&this.type===$s&&_(O,w),O.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(I,E,T)};function _(b,M){let w=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new qn(s.x,s.y,{format:Ki,type:mi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(M,null,w,f,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(M,null,w,p,x,null)}function v(b,M,w,I){let E=null,T=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(T!==void 0)E=T;else if(E=w.isPointLight===!0?c:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let D=E.uuid,L=M.uuid,R=l[D];R===void 0&&(R={},l[D]=R);let N=R[L];N===void 0&&(N=E.clone(),R[L]=N,M.addEventListener("dispose",S)),E=N}if(E.visible=M.visible,E.wireframe=M.wireframe,I===$s?E.side=M.shadowSide!==null?M.shadowSide:M.side:E.side=M.shadowSide!==null?M.shadowSide:u[M.side],E.alphaMap=M.alphaMap,E.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,E.map=M.map,E.clipShadows=M.clipShadows,E.clippingPlanes=M.clippingPlanes,E.clipIntersection=M.clipIntersection,E.displacementMap=M.displacementMap,E.displacementScale=M.displacementScale,E.displacementBias=M.displacementBias,E.wireframeLinewidth=M.wireframeLinewidth,E.linewidth=M.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=i.properties.get(E);D.light=w}return E}function y(b,M,w,I,E,T){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===$s)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let R=t.update(b),N=b.material;if(Array.isArray(N)){let B=R.groups;for(let O=0,V=B.length;O<V;O++){let P=B[O],U=N[P.materialIndex];if(U&&U.visible){let k=v(b,U,I,T);b.onBeforeShadow(i,b,M,w,R,k,P),i.renderBufferDirect(w,null,R,k,b,P),b.onAfterShadow(i,b,M,w,R,k,P)}}}else if(N.visible){let B=v(b,N,I,T);b.onBeforeShadow(i,b,M,w,R,B,null),i.renderBufferDirect(w,null,R,B,b,null),b.onAfterShadow(i,b,M,w,R,B,null)}}let L=b.children;for(let R=0,N=L.length;R<N;R++)y(L[R],M,w,I,E,T)}function S(b){b.target.removeEventListener("dispose",S);for(let w in l){let I=l[w],E=b.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function zx(i,t){function e(){let X=!1,_t=new Ze,ut=null,Pt=new Ze(0,0,0,0);return{setMask:function(Lt){ut!==Lt&&!X&&(i.colorMask(Lt,Lt,Lt,Lt),ut=Lt)},setLocked:function(Lt){X=Lt},setClear:function(Lt,Nt,se,Se,Ct){Ct===!0&&(Lt*=Se,Nt*=Se,se*=Se),_t.set(Lt,Nt,se,Se),Pt.equals(_t)===!1&&(i.clearColor(Lt,Nt,se,Se),Pt.copy(_t))},reset:function(){X=!1,ut=null,Pt.set(-1,0,0,0)}}}function n(){let X=!1,_t=!1,ut=null,Pt=null,Lt=null;return{setReversed:function(Nt){if(_t!==Nt){let se=t.get("EXT_clip_control");Nt?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),_t=Nt;let Se=Lt;Lt=null,this.setClear(Se)}},getReversed:function(){return _t},setTest:function(Nt){Nt?J(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(Nt){ut!==Nt&&!X&&(i.depthMask(Nt),ut=Nt)},setFunc:function(Nt){if(_t&&(Nt=vf[Nt]),Pt!==Nt){switch(Nt){case lo:i.depthFunc(i.NEVER);break;case ho:i.depthFunc(i.ALWAYS);break;case uo:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case fo:i.depthFunc(i.EQUAL);break;case po:i.depthFunc(i.GEQUAL);break;case mo:i.depthFunc(i.GREATER);break;case go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=Nt}},setLocked:function(Nt){X=Nt},setClear:function(Nt){Lt!==Nt&&(Lt=Nt,_t&&(Nt=1-Nt),i.clearDepth(Nt))},reset:function(){X=!1,ut=null,Pt=null,Lt=null,_t=!1}}}function s(){let X=!1,_t=null,ut=null,Pt=null,Lt=null,Nt=null,se=null,Se=null,Ct=null;return{setTest:function(he){X||(he?J(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(he){_t!==he&&!X&&(i.stencilMask(he),_t=he)},setFunc:function(he,Me,Ht){(ut!==he||Pt!==Me||Lt!==Ht)&&(i.stencilFunc(he,Me,Ht),ut=he,Pt=Me,Lt=Ht)},setOp:function(he,Me,Ht){(Nt!==he||se!==Me||Se!==Ht)&&(i.stencilOp(he,Me,Ht),Nt=he,se=Me,Se=Ht)},setLocked:function(he){X=he},setClear:function(he){Ct!==he&&(i.clearStencil(he),Ct=he)},reset:function(){X=!1,_t=null,ut=null,Pt=null,Lt=null,Nt=null,se=null,Se=null,Ct=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},f={},p=new WeakMap,g=[],x=null,d=!1,m=null,_=null,v=null,y=null,S=null,b=null,M=null,w=new dt(0,0,0),I=0,E=!1,T=null,D=null,L=null,R=null,N=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(P)[1]),O=V>=1):P.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),O=V>=2);let U=null,k={},z=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),q=new Ze().fromArray(z),H=new Ze().fromArray(Z);function j(X,_t,ut,Pt){let Lt=new Uint8Array(4),Nt=i.createTexture();i.bindTexture(X,Nt),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let se=0;se<ut;se++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(_t+se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Nt}let rt={};rt[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),rt[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),rt[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(ks),yt(!1),Ut(zl),J(i.CULL_FACE),ht(gs);function J(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function $(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function tt(X,_t){return f[X]!==_t?(i.bindFramebuffer(X,_t),f[X]=_t,X===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=_t),X===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function K(X,_t){let ut=g,Pt=!1;if(X){ut=p.get(_t),ut===void 0&&(ut=[],p.set(_t,ut));let Lt=X.textures;if(ut.length!==Lt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,se=Lt.length;Nt<se;Nt++)ut[Nt]=i.COLOR_ATTACHMENT0+Nt;ut.length=Lt.length,Pt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(ut)}function ct(X){return x!==X?(i.useProgram(X),x=X,!0):!1}let lt={[xs]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[Hu]:i.FUNC_REVERSE_SUBTRACT};lt[Wu]=i.MIN,lt[Xu]=i.MAX;let ft={[qu]:i.ZERO,[Yu]:i.ONE,[Zu]:i.SRC_COLOR,[Hl]:i.SRC_ALPHA,[tf]:i.SRC_ALPHA_SATURATE,[Qu]:i.DST_COLOR,[$u]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[Wl]:i.ONE_MINUS_SRC_ALPHA,[ju]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[ef]:i.CONSTANT_COLOR,[nf]:i.ONE_MINUS_CONSTANT_COLOR,[sf]:i.CONSTANT_ALPHA,[rf]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(X,_t,ut,Pt,Lt,Nt,se,Se,Ct,he){if(X===gs){d===!0&&($(i.BLEND),d=!1);return}if(d===!1&&(J(i.BLEND),d=!0),X!==Vu){if(X!==m||he!==E){if((_!==xs||S!==xs)&&(i.blendEquation(i.FUNC_ADD),_=xs,S=xs),he)switch(X){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kl:i.blendFunc(i.ONE,i.ONE);break;case Vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ge("WebGLState: Invalid blending: ",X);break}else switch(X){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vl:ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gl:ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ge("WebGLState: Invalid blending: ",X);break}v=null,y=null,b=null,M=null,w.set(0,0,0),I=0,m=X,E=he}return}Lt=Lt||_t,Nt=Nt||ut,se=se||Pt,(_t!==_||Lt!==S)&&(i.blendEquationSeparate(lt[_t],lt[Lt]),_=_t,S=Lt),(ut!==v||Pt!==y||Nt!==b||se!==M)&&(i.blendFuncSeparate(ft[ut],ft[Pt],ft[Nt],ft[se]),v=ut,y=Pt,b=Nt,M=se),(Se.equals(w)===!1||Ct!==I)&&(i.blendColor(Se.r,Se.g,Se.b,Ct),w.copy(Se),I=Ct),m=X,E=!1}function pt(X,_t){X.side===be?$(i.CULL_FACE):J(i.CULL_FACE);let ut=X.side===Un;_t&&(ut=!ut),yt(ut),X.blending===Ks&&X.transparent===!1?ht(gs):ht(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);let Pt=X.stencilWrite;o.setTest(Pt),Pt&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Rt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(X){T!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),T=X)}function Ut(X){X!==Bu?(J(i.CULL_FACE),X!==D&&(X===zl?i.cullFace(i.BACK):X===zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),D=X}function Dt(X){X!==L&&(O&&i.lineWidth(X),L=X)}function Rt(X,_t,ut){X?(J(i.POLYGON_OFFSET_FILL),(R!==_t||N!==ut)&&(R=_t,N=ut,a.getReversed()&&(_t=-_t,ut=-ut),i.polygonOffset(_t,ut))):$(i.POLYGON_OFFSET_FILL)}function wt(X){X?J(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function Vt(X){X===void 0&&(X=i.TEXTURE0+B-1),U!==X&&(i.activeTexture(X),U=X)}function Wt(X,_t,ut){ut===void 0&&(U===null?ut=i.TEXTURE0+B-1:ut=U);let Pt=k[ut];Pt===void 0&&(Pt={type:void 0,texture:void 0},k[ut]=Pt),(Pt.type!==X||Pt.texture!==_t)&&(U!==ut&&(i.activeTexture(ut),U=ut),i.bindTexture(X,_t||rt[X]),Pt.type=X,Pt.texture=_t)}function G(){let X=k[U];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(X){ge("WebGLState:",X)}}function Xt(){try{i.compressedTexImage3D(...arguments)}catch(X){ge("WebGLState:",X)}}function Kt(){try{i.texSubImage2D(...arguments)}catch(X){ge("WebGLState:",X)}}function bt(){try{i.texSubImage3D(...arguments)}catch(X){ge("WebGLState:",X)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(X){ge("WebGLState:",X)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(X){ge("WebGLState:",X)}}function Jt(){try{i.texStorage2D(...arguments)}catch(X){ge("WebGLState:",X)}}function F(){try{i.texStorage3D(...arguments)}catch(X){ge("WebGLState:",X)}}function A(){try{i.texImage2D(...arguments)}catch(X){ge("WebGLState:",X)}}function nt(){try{i.texImage3D(...arguments)}catch(X){ge("WebGLState:",X)}}function Tt(X){return u[X]!==void 0?u[X]:i.getParameter(X)}function Mt(X,_t){u[X]!==_t&&(i.pixelStorei(X,_t),u[X]=_t)}function Ot(X){q.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),q.copy(X))}function Bt(X){H.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),H.copy(X))}function mt(X,_t){let ut=l.get(_t);ut===void 0&&(ut=new WeakMap,l.set(_t,ut));let Pt=ut.get(X);Pt===void 0&&(Pt=i.getUniformBlockIndex(_t,X.name),i.uniformBlockBinding(_t,Pt,Pt),ut.set(X,Pt))}function xt(X,_t,ut){let Lt=l.get(_t).get(X);c[Lt]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,ut),c[Lt]=ut)}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},U=null,k={},f={},c={},p=new WeakMap,g=[],x=null,d=!1,m=null,_=null,v=null,y=null,S=null,b=null,M=null,w=new dt(0,0,0),I=0,E=!1,T=null,D=null,L=null,R=null,N=null,q.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:$,bindFramebuffer:tt,drawBuffers:K,useProgram:ct,setBlending:ht,setMaterial:pt,setFlipSided:yt,setCullFace:Ut,setLineWidth:Dt,setPolygonOffset:Rt,setScissorTest:wt,activeTexture:Vt,bindTexture:Wt,unbindTexture:G,compressedTexImage2D:oe,compressedTexImage3D:Xt,texImage2D:A,texImage3D:nt,pixelStorei:Mt,getParameter:Tt,updateUBOMapping:mt,uniformBlockBinding:xt,texStorage2D:Jt,texStorage3D:F,texSubImage2D:Kt,texSubImage3D:bt,compressedTexSubImage2D:ne,compressedTexSubImage3D:Gt,scissor:Ot,viewport:Bt,reset:It}}function kx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $t,h=new WeakMap,u=new Set,f,p=new WeakMap,g=new Set,x=new FinalizationRegistry(F=>g.delete(F)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,A){return d?new OffscreenCanvas(F,A):Ar("canvas")}function _(F,A,nt){let Tt=1,Mt=Jt(F);if((Mt.width>nt||Mt.height>nt)&&(Tt=nt/Math.max(Mt.width,Mt.height)),Tt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Ot=Math.floor(Tt*Mt.width),Bt=Math.floor(Tt*Mt.height);f===void 0&&(f=m(Ot,Bt));let mt=A?m(Ot,Bt):f;return mt.width=Ot,mt.height=Bt,mt.getContext("2d").drawImage(F,0,0,Ot,Bt),ue("WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+Ot+"x"+Bt+")."),mt}else return"data"in F&&ue("WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),F;return F}function v(F){return F.generateMipmaps}function y(F){i.generateMipmap(F)}function S(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(F,A,nt,Tt,Mt,Ot=!1){if(F!==null){if(i[F]!==void 0)return i[F];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Bt;Tt&&(Bt=t.get("EXT_texture_norm16"),Bt||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let mt=A;if(A===i.RED&&(nt===i.FLOAT&&(mt=i.R32F),nt===i.HALF_FLOAT&&(mt=i.R16F),nt===i.UNSIGNED_BYTE&&(mt=i.R8),nt===i.UNSIGNED_SHORT&&Bt&&(mt=Bt.R16_EXT),nt===i.SHORT&&Bt&&(mt=Bt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(mt=i.R8UI),nt===i.UNSIGNED_SHORT&&(mt=i.R16UI),nt===i.UNSIGNED_INT&&(mt=i.R32UI),nt===i.BYTE&&(mt=i.R8I),nt===i.SHORT&&(mt=i.R16I),nt===i.INT&&(mt=i.R32I)),A===i.RG&&(nt===i.FLOAT&&(mt=i.RG32F),nt===i.HALF_FLOAT&&(mt=i.RG16F),nt===i.UNSIGNED_BYTE&&(mt=i.RG8),nt===i.UNSIGNED_SHORT&&Bt&&(mt=Bt.RG16_EXT),nt===i.SHORT&&Bt&&(mt=Bt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(mt=i.RG8UI),nt===i.UNSIGNED_SHORT&&(mt=i.RG16UI),nt===i.UNSIGNED_INT&&(mt=i.RG32UI),nt===i.BYTE&&(mt=i.RG8I),nt===i.SHORT&&(mt=i.RG16I),nt===i.INT&&(mt=i.RG32I)),A===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(mt=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(mt=i.RGB16UI),nt===i.UNSIGNED_INT&&(mt=i.RGB32UI),nt===i.BYTE&&(mt=i.RGB8I),nt===i.SHORT&&(mt=i.RGB16I),nt===i.INT&&(mt=i.RGB32I)),A===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(mt=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(mt=i.RGBA16UI),nt===i.UNSIGNED_INT&&(mt=i.RGBA32UI),nt===i.BYTE&&(mt=i.RGBA8I),nt===i.SHORT&&(mt=i.RGBA16I),nt===i.INT&&(mt=i.RGBA32I)),A===i.RGB&&(nt===i.UNSIGNED_SHORT&&Bt&&(mt=Bt.RGB16_EXT),nt===i.SHORT&&Bt&&(mt=Bt.RGB16_SNORM_EXT),nt===i.UNSIGNED_INT_5_9_9_9_REV&&(mt=i.RGB9_E5),nt===i.UNSIGNED_INT_10F_11F_11F_REV&&(mt=i.R11F_G11F_B10F)),A===i.RGBA){let xt=Ot?Tr:Le.getTransfer(Mt);nt===i.FLOAT&&(mt=i.RGBA32F),nt===i.HALF_FLOAT&&(mt=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(mt=xt===ke?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT&&Bt&&(mt=Bt.RGBA16_EXT),nt===i.SHORT&&Bt&&(mt=Bt.RGBA16_SNORM_EXT),nt===i.UNSIGNED_SHORT_4_4_4_4&&(mt=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(mt=i.RGB5_A1)}return(mt===i.R16F||mt===i.R32F||mt===i.RG16F||mt===i.RG32F||mt===i.RGBA16F||mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function M(F,A){let nt;return F?A===null||A===pi||A===ys?nt=i.DEPTH24_STENCIL8:A===ii?nt=i.DEPTH32F_STENCIL8:A===js&&(nt=i.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===pi||A===ys?nt=i.DEPTH_COMPONENT24:A===ii?nt=i.DEPTH_COMPONENT32F:A===js&&(nt=i.DEPTH_COMPONENT16),nt}function w(F,A){return v(F)===!0||F.isFramebufferTexture&&F.minFilter!==pn&&F.minFilter!==_n?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function I(F){let A=new WeakRef(F);n.get(F).__ref=A,g.add(A),x.register(F,A,A)}function E(F){let A=n.get(F).__ref;A!==void 0&&(g.delete(A),x.unregister(A))}function T(F){L(F.target)}function D(F){R(F.target)}function L(F){F.removeEventListener("dispose",T),E(F),B(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&u.delete(F)}function R(F){F.removeEventListener("dispose",D),E(F),V(F)}function N(){for(let F of g){let A=F.deref();A!==void 0&&(A.isRenderTarget===!0?R(A):L(A))}g.clear(),u.clear()}function B(F){let A=n.get(F);if(A.__webglInit===void 0)return;let nt=F.source,Tt=p.get(nt);if(Tt){let Mt=Tt[A.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&O(F),Object.keys(Tt).length===0&&p.delete(nt)}n.remove(F)}function O(F){let A=n.get(F);i.deleteTexture(A.__webglTexture);let nt=F.source,Tt=p.get(nt);delete Tt[A.__cacheKey],a.memory.textures--}function V(F){let A=n.get(F);A.__depthDisposeCallback&&A.__depthDisposeCallback();let nt=F.depthTexture;if(nt&&nt.renderTarget===F&&L(nt),F.isWebGLCubeRenderTarget)for(let Mt=0;Mt<6;Mt++){if(Array.isArray(A.__webglFramebuffer[Mt]))for(let Ot=0;Ot<A.__webglFramebuffer[Mt].length;Ot++)i.deleteFramebuffer(A.__webglFramebuffer[Mt][Ot]);else i.deleteFramebuffer(A.__webglFramebuffer[Mt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Mt])}else{if(Array.isArray(A.__webglFramebuffer))for(let Mt=0;Mt<A.__webglFramebuffer.length;Mt++)i.deleteFramebuffer(A.__webglFramebuffer[Mt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Mt=0;Mt<A.__webglColorRenderbuffer.length;Mt++)A.__webglColorRenderbuffer[Mt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Mt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Tt=F.textures;for(let Mt=0,Ot=Tt.length;Mt<Ot;Mt++){let Bt=n.get(Tt[Mt]);Bt.__webglTexture&&(i.deleteTexture(Bt.__webglTexture),a.memory.textures--),n.remove(Tt[Mt])}n.remove(F)}let P=0;function U(){P=0}function k(){return P}function z(F){P=F}function Z(){let F=P;return F>=s.maxTextures&&ue("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,F}function q(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.mipmapsAutoUpdate),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function H(F,A){let nt=n.get(F);if(F.isVideoTexture&&ne(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&nt.__version!==F.version){let Tt=F.image;if(Tt===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(Tt.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(nt,F,A);return}}else F.isExternalTexture&&(nt.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+A)}function j(F,A){let nt=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&nt.__version!==F.version){pt(nt,F,A);return}else F.isExternalTexture&&(nt.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+A)}function rt(F,A){let nt=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&nt.__version!==F.version){pt(nt,F,A);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+A)}function J(F,A){let nt=n.get(F);if(F.version>0&&nt.__version!==F.version){yt(nt,F,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+A)}let $={[Vs]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[xo]:i.MIRRORED_REPEAT},tt={[pn]:i.NEAREST,[cf]:i.NEAREST_MIPMAP_NEAREST,[na]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Ko]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},K={[ff]:i.NEVER,[ch]:i.ALWAYS,[df]:i.LESS,[ah]:i.LEQUAL,[pf]:i.EQUAL,[oh]:i.GEQUAL,[mf]:i.GREATER,[gf]:i.NOTEQUAL};function ct(F,A){if(A.type===ii&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===_n||A.magFilter===Ko||A.magFilter===na||A.magFilter===di||A.minFilter===_n||A.minFilter===Ko||A.minFilter===na||A.minFilter===di)&&ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,$[A.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,$[A.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,$[A.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,tt[A.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,tt[A.minFilter]),A.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,K[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===pn||A.minFilter!==na&&A.minFilter!==di||A.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function lt(F,A){let nt=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",T),I(A));let Tt=A.source,Mt=p.get(Tt);Mt===void 0&&(Mt={},p.set(Tt,Mt));let Ot=q(A);if(Ot!==F.__cacheKey){Mt[Ot]===void 0&&(Mt[Ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,nt=!0),Mt[Ot].usedTimes++;let Bt=Mt[F.__cacheKey];Bt!==void 0&&(Mt[F.__cacheKey].usedTimes--,Bt.usedTimes===0&&O(A)),F.__cacheKey=Ot,F.__webglTexture=Mt[Ot].texture}return nt}function ft(F,A,nt){return Math.floor(Math.floor(F/nt)/A)}function ht(F,A,nt,Tt){let Ot=F.updateRanges;if(Ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,nt,Tt,A.data);else{Ot.sort((X,_t)=>X.start-_t.start);let Bt=0;for(let X=1;X<Ot.length;X++){let _t=Ot[Bt],ut=Ot[X],Pt=_t.start+_t.count,Lt=ft(ut.start,A.width,4),Nt=ft(_t.start,A.width,4);ut.start<=Pt+1&&Lt===Nt&&ft(ut.start+ut.count-1,A.width,4)===Lt?_t.count=Math.max(_t.count,ut.start+ut.count-_t.start):(++Bt,Ot[Bt]=ut)}Ot.length=Bt+1;let mt=e.getParameter(i.UNPACK_ROW_LENGTH),xt=e.getParameter(i.UNPACK_SKIP_PIXELS),It=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let X=0,_t=Ot.length;X<_t;X++){let ut=Ot[X],Pt=Math.floor(ut.start/4),Lt=Math.ceil(ut.count/4),Nt=Pt%A.width,se=Math.floor(Pt/A.width),Se=Lt,Ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,se),e.texSubImage2D(i.TEXTURE_2D,0,Nt,se,Se,Ct,nt,Tt,A.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,mt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function pt(F,A,nt){let Tt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Tt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Tt=i.TEXTURE_3D);let Mt=lt(F,A),Ot=A.source;e.bindTexture(Tt,F.__webglTexture,i.TEXTURE0+nt);let Bt=n.get(Ot);if(Ot.version!==Bt.__version||Mt===!0){if(e.activeTexture(i.TEXTURE0+nt),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Ct=Le.getPrimaries(Le.workingColorSpace),he=A.colorSpace===Bi?null:Le.getPrimaries(A.colorSpace),Me=A.colorSpace===Bi||Ct===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let xt=_(A.image,!1,s.maxTextureSize);xt=Gt(A,xt);let It=r.convert(A.format,A.colorSpace),X=r.convert(A.type),_t=b(A.internalFormat,It,X,A.normalized,A.colorSpace,A.isVideoTexture);ct(Tt,A);let ut,Pt=A.mipmaps,Lt=A.isVideoTexture!==!0,Nt=Bt.__version===void 0||Mt===!0,se=Ot.dataReady,Se=w(A,xt);if(A.isDepthTexture)_t=M(A.format===Oi,A.type),Nt&&(Lt?e.texStorage2D(i.TEXTURE_2D,1,_t,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,_t,xt.width,xt.height,0,It,X,null));else if(A.isDataTexture)if(Pt.length>0){Lt&&Nt&&e.texStorage2D(i.TEXTURE_2D,Se,_t,Pt[0].width,Pt[0].height);for(let Ct=0,he=Pt.length;Ct<he;Ct++)ut=Pt[Ct],Lt?se&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,ut.width,ut.height,It,X,ut.data):e.texImage2D(i.TEXTURE_2D,Ct,_t,ut.width,ut.height,0,It,X,ut.data);A.generateMipmaps=!1}else Lt?(Nt&&e.texStorage2D(i.TEXTURE_2D,Se,_t,xt.width,xt.height),se&&ht(A,xt,It,X)):e.texImage2D(i.TEXTURE_2D,0,_t,xt.width,xt.height,0,It,X,xt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Lt&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Se,_t,Pt[0].width,Pt[0].height,xt.depth);for(let Ct=0,he=Pt.length;Ct<he;Ct++)if(ut=Pt[Ct],A.format!==Jn)if(It!==null)if(Lt){if(se)if(A.layerUpdates.size>0){let Me=gh(ut.width,ut.height,A.format,A.type);for(let Ht of A.layerUpdates){let Ue=ut.data.subarray(Ht*Me/ut.data.BYTES_PER_ELEMENT,(Ht+1)*Me/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,Ht,ut.width,ut.height,1,It,Ue)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,ut.width,ut.height,xt.depth,It,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ct,_t,ut.width,ut.height,xt.depth,0,ut.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?se&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,ut.width,ut.height,xt.depth,It,X,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ct,_t,ut.width,ut.height,xt.depth,0,It,X,ut.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Lt&&Nt&&e.texStorage2D(i.TEXTURE_2D,Se,_t,Pt[0].width,Pt[0].height);for(let Ct=0,he=Pt.length;Ct<he;Ct++)ut=Pt[Ct],A.format!==Jn?It!==null?Lt?se&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ct,0,0,ut.width,ut.height,It,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,Ct,_t,ut.width,ut.height,0,ut.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?se&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,ut.width,ut.height,It,X,ut.data):e.texImage2D(i.TEXTURE_2D,Ct,_t,ut.width,ut.height,0,It,X,ut.data)}else if(A.isDataArrayTexture)if(Lt){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Se,_t,xt.width,xt.height,xt.depth),se)if(A.layerUpdates.size>0){let Ct=gh(xt.width,xt.height,A.format,A.type);for(let he of A.layerUpdates){let Me=xt.data.subarray(he*Ct/xt.data.BYTES_PER_ELEMENT,(he+1)*Ct/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,xt.width,xt.height,1,It,X,Me)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,It,X,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,_t,xt.width,xt.height,xt.depth,0,It,X,xt.data);else if(A.isData3DTexture)Lt?(Nt&&e.texStorage3D(i.TEXTURE_3D,Se,_t,xt.width,xt.height,xt.depth),se&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,It,X,xt.data)):e.texImage3D(i.TEXTURE_3D,0,_t,xt.width,xt.height,xt.depth,0,It,X,xt.data);else if(A.isFramebufferTexture){if(Nt)if(Lt)e.texStorage2D(i.TEXTURE_2D,Se,_t,xt.width,xt.height);else{let Ct=xt.width,he=xt.height;for(let Me=0;Me<Se;Me++)e.texImage2D(i.TEXTURE_2D,Me,_t,Ct,he,0,It,X,null),Ct>>=1,he>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let Ct=i.canvas;if(Ct.hasAttribute("layoutsubtree")||Ct.setAttribute("layoutsubtree","true"),xt.parentNode!==Ct){Ct.appendChild(xt),u.add(A),Ct.onpaint=he=>{let Me=he.changedElements;for(let Ht of u)Me.includes(Ht.image)&&(Ht.needsUpdate=!0)},Ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,xt);else{let Me=i.RGBA,Ht=i.RGBA,Ue=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Me,Ht,Ue,xt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pt.length>0){if(Lt&&Nt){let Ct=Jt(Pt[0]);e.texStorage2D(i.TEXTURE_2D,Se,_t,Ct.width,Ct.height)}for(let Ct=0,he=Pt.length;Ct<he;Ct++)ut=Pt[Ct],Lt?se&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,It,X,ut):e.texImage2D(i.TEXTURE_2D,Ct,_t,It,X,ut);A.generateMipmaps=!1}else if(Lt){if(Nt){let Ct=Jt(xt);e.texStorage2D(i.TEXTURE_2D,Se,_t,Ct.width,Ct.height)}se&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,X,xt)}else e.texImage2D(i.TEXTURE_2D,0,_t,It,X,xt);v(A)&&A.mipmapsAutoUpdate===!0&&y(Tt),Bt.__version=Ot.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function yt(F,A,nt){if(A.image.length!==6)return;let Tt=lt(F,A),Mt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+nt);let Ot=n.get(Mt);if(Mt.version!==Ot.__version||Tt===!0){e.activeTexture(i.TEXTURE0+nt);let Bt=Le.getPrimaries(Le.workingColorSpace),mt=A.colorSpace===Bi?null:Le.getPrimaries(A.colorSpace),xt=A.colorSpace===Bi||Bt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let It=A.isCompressedTexture||A.image[0].isCompressedTexture,X=A.image[0]&&A.image[0].isDataTexture,_t=[];for(let Ht=0;Ht<6;Ht++)!It&&!X?_t[Ht]=_(A.image[Ht],!0,s.maxCubemapSize):_t[Ht]=X?A.image[Ht].image:A.image[Ht],_t[Ht]=Gt(A,_t[Ht]);let ut=_t[0],Pt=r.convert(A.format,A.colorSpace),Lt=r.convert(A.type),Nt=b(A.internalFormat,Pt,Lt,A.normalized,A.colorSpace),se=A.isVideoTexture!==!0,Se=Ot.__version===void 0||Tt===!0,Ct=Mt.dataReady,he=w(A,ut);ct(i.TEXTURE_CUBE_MAP,A);let Me;if(A.isDepthTexture){if(Nt=M(A.format===Oi,A.type),Se)if(se)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Nt,ut.width,ut.height);else for(let Ht=0;Ht<6;Ht++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Nt,ut.width,ut.height,0,Pt,Lt,null)}else if(It){se&&Se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,he,Nt,ut.width,ut.height);for(let Ht=0;Ht<6;Ht++){Me=_t[Ht].mipmaps;for(let Ue=0;Ue<Me.length;Ue++){let tn=Me[Ue];A.format!==Jn?Pt!==null?se?Ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ue,0,0,tn.width,tn.height,Pt,tn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ue,Nt,tn.width,tn.height,0,tn.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ue,0,0,tn.width,tn.height,Pt,Lt,tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ue,Nt,tn.width,tn.height,0,Pt,Lt,tn.data)}}}else{if(Me=A.mipmaps,se&&Se){Me.length>0&&he++;let Ht=Jt(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,he,Nt,Ht.width,Ht.height)}for(let Ht=0;Ht<6;Ht++)if(X){se?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,_t[Ht].width,_t[Ht].height,Pt,Lt,_t[Ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Nt,_t[Ht].width,_t[Ht].height,0,Pt,Lt,_t[Ht].data);for(let Ue=0;Ue<Me.length;Ue++){let gi=Me[Ue].image[Ht].image;se?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ue+1,0,0,gi.width,gi.height,Pt,Lt,gi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ue+1,Nt,gi.width,gi.height,0,Pt,Lt,gi.data)}}else{se?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,Pt,Lt,_t[Ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Nt,Pt,Lt,_t[Ht]);for(let Ue=0;Ue<Me.length;Ue++){let tn=Me[Ue];se?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ue+1,0,0,Pt,Lt,tn.image[Ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ue+1,Nt,Pt,Lt,tn.image[Ht])}}}v(A)&&A.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Ot.__version=Mt.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function Ut(F,A,nt,Tt,Mt,Ot){let Bt=r.convert(nt.format,nt.colorSpace),mt=r.convert(nt.type),xt=b(nt.internalFormat,Bt,mt,nt.normalized,nt.colorSpace),It=n.get(A),X=n.get(nt);if(X.__renderTarget=A,!It.__hasExternalTextures){let _t=Math.max(1,A.width>>Ot),ut=Math.max(1,A.height>>Ot);Mt===i.TEXTURE_3D||Mt===i.TEXTURE_2D_ARRAY?e.texImage3D(Mt,Ot,xt,_t,ut,A.depth,0,Bt,mt,null):e.texImage2D(Mt,Ot,xt,_t,ut,0,Bt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),bt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,Mt,X.__webglTexture,0,Kt(A)):(Mt===i.TEXTURE_2D||Mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Tt,Mt,X.__webglTexture,Ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(F,A,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,F),A.depthBuffer){let Tt=A.depthTexture,Mt=Tt&&Tt.isDepthTexture?Tt.type:null,Ot=M(A.stencilBuffer,Mt),Bt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;bt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(A),Ot,A.width,A.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(A),Ot,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,F)}else{let Tt=A.textures;for(let Mt=0;Mt<Tt.length;Mt++){let Ot=Tt[Mt],Bt=r.convert(Ot.format,Ot.colorSpace),mt=r.convert(Ot.type),xt=b(Ot.internalFormat,Bt,mt,Ot.normalized,Ot.colorSpace);bt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(A),xt,A.width,A.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(A),xt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,xt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(F,A,nt){let Tt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Mt=n.get(A.depthTexture);Mt.__renderTarget=A;let Ot=Tt?A.depthTexture.image[0]:A.depthTexture.image;(!Mt.__webglTexture||Ot.width!==A.width||Ot.height!==A.height)&&(Ot.width=A.width,Ot.height=A.height,A.depthTexture.needsUpdate=!0),Tt?J(A.depthTexture,0):H(A.depthTexture,0);let Bt=Mt.__webglTexture,mt=Kt(A),xt=Tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+nt:i.TEXTURE_2D,It=A.depthTexture.format===Oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ui)bt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,xt,Bt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,It,xt,Bt,0);else if(A.depthTexture.format===Oi)bt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,xt,Bt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,It,xt,Bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(F){let A=n.get(F),nt=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let Tt=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Tt){let Mt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Tt.removeEventListener("dispose",Mt)};Tt.addEventListener("dispose",Mt),A.__depthDisposeCallback=Mt}A.__boundDepthTexture=Tt}if(F.depthTexture&&!A.__autoAllocateDepthBuffer)if(nt)for(let Tt=0;Tt<6;Tt++)Rt(A.__webglFramebuffer[Tt],F,Tt);else F.texture.mipmaps.length>0?Rt(A.__webglFramebuffer[0],F,0):Rt(A.__webglFramebuffer,F,0);else if(nt){A.__webglDepthbuffer=[];for(let Tt=0;Tt<6;Tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Tt]),A.__webglDepthbuffer[Tt]===void 0)A.__webglDepthbuffer[Tt]=i.createRenderbuffer(),Dt(A.__webglDepthbuffer[Tt],F,!1);else{let Mt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=A.__webglDepthbuffer[Tt];i.bindRenderbuffer(i.RENDERBUFFER,Ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,Ot)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Dt(A.__webglDepthbuffer,F,!1);else{let Mt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,Ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(F,A,nt){let Tt=n.get(F);A!==void 0&&Ut(Tt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&wt(F)}function Wt(F){let A=F.texture,nt=n.get(F),Tt=n.get(A);F.addEventListener("dispose",D),I(F);let Mt=F.textures,Ot=F.isWebGLCubeRenderTarget===!0,Bt=Mt.length>1;if(Bt||(Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture()),Tt.__version=A.version,a.memory.textures++),Ot){nt.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(A.mipmaps.length>0){nt.__webglFramebuffer[mt]=[];for(let xt=0;xt<A.mipmaps.length;xt++)nt.__webglFramebuffer[mt][xt]=i.createFramebuffer()}else nt.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(A.mipmaps.length>0){nt.__webglFramebuffer=[];for(let mt=0;mt<A.mipmaps.length;mt++)nt.__webglFramebuffer[mt]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Bt)for(let mt=0,xt=Mt.length;mt<xt;mt++){let It=n.get(Mt[mt]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&bt(F)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let mt=0;mt<Mt.length;mt++){let xt=Mt[mt];nt.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[mt]);let It=r.convert(xt.format,xt.colorSpace),X=r.convert(xt.type),_t=b(xt.internalFormat,It,X,xt.normalized,xt.colorSpace,F.isXRRenderTarget===!0),ut=Kt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,_t,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,nt.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(nt.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ot){e.bindTexture(i.TEXTURE_CUBE_MAP,Tt.__webglTexture),ct(i.TEXTURE_CUBE_MAP,A);for(let mt=0;mt<6;mt++)if(A.mipmaps.length>0)for(let xt=0;xt<A.mipmaps.length;xt++)Ut(nt.__webglFramebuffer[mt][xt],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,xt);else Ut(nt.__webglFramebuffer[mt],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);v(A)?y(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Bt){for(let mt=0,xt=Mt.length;mt<xt;mt++){let It=Mt[mt],X=n.get(It),_t=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(_t=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,X.__webglTexture),ct(_t,It),Ut(nt.__webglFramebuffer,F,It,i.COLOR_ATTACHMENT0+mt,_t,0),v(It)&&y(_t)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(mt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,Tt.__webglTexture),ct(mt,A),A.mipmaps.length>0)for(let xt=0;xt<A.mipmaps.length;xt++)Ut(nt.__webglFramebuffer[xt],F,A,i.COLOR_ATTACHMENT0,mt,xt);else Ut(nt.__webglFramebuffer,F,A,i.COLOR_ATTACHMENT0,mt,0);v(A)?y(mt):A.mipmaps.length>0&&i.texParameteri(mt,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&wt(F)}function G(F){let A=F.textures;for(let nt=0,Tt=A.length;nt<Tt;nt++){let Mt=A[nt];if(v(Mt)&&Mt.mipmapsAutoUpdate===!0){let Ot=S(F),Bt=n.get(Mt).__webglTexture;e.bindTexture(Ot,Bt),y(Ot),e.unbindTexture()}}}let oe=[];function Xt(F){if(F.samples>0){if(bt(F)===!1){let A=F.textures,nt=F.width,Tt=F.height,Mt=i.COLOR_BUFFER_BIT,Ot=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=n.get(F),mt=A.length>1;if(mt)for(let It=0;It<A.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let It=0;It<A.length;It++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Mt|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Mt|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[It]);let X=n.get(A[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,nt,Tt,0,0,nt,Tt,Mt,i.NEAREST),c===!0&&(oe.length=0,oe.push(i.COLOR_ATTACHMENT0+It),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&oe.push(Ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let It=0;It<A.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[It]);let X=n.get(A[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,X,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&c){let A=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Kt(F){return Math.min(s.maxSamples,F.samples)}function bt(F){let A=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ne(F){let A=a.render.frame;h.get(F)!==A&&(h.set(F,A),F.update())}function Gt(F,A){let nt=F.colorSpace,Tt=F.format,Mt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||nt!==Er&&nt!==Bi&&(Le.getTransfer(nt)===ke?(Tt!==Jn||Mt!==Vn)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ge("WebGLTextures: Unsupported texture color space:",nt)),A}function Jt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=Z,this.resetTextureUnits=U,this.getTextureUnits=k,this.setTextureUnits=z,this.setTexture2D=H,this.setTexture2DArray=j,this.setTexture3D=rt,this.setTextureCube=J,this.rebindTextures=Vt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=bt,this.dispose=N}function Vx(i,t){function e(n,s=Bi){let r,a=Le.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ql)return i.BYTE;if(n===jl)return i.SHORT;if(n===js)return i.UNSIGNED_SHORT;if(n===Qo)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===nh)return i.ALPHA;if(n===ih)return i.RGB;if(n===Jn)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===ec)return i.RED;if(n===nc)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===ic)return i.RG_INTEGER;if(n===sc)return i.RGBA_INTEGER;if(n===ia||n===sa||n===ra||n===aa)if(a===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===ac||n===oc||n===cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lc||n===hc||n===uc||n===fc||n===dc||n===oa||n===pc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lc||n===hc)return a===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fc)return r.COMPRESSED_R11_EAC;if(n===dc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return r.COMPRESSED_RG11_EAC;if(n===pc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===mc||n===gc||n===xc||n===_c||n===yc||n===Mc||n===vc||n===Sc||n===bc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_c)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ec)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cc||n===Ic||n===Pc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cc)return a===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lc||n===Dc||n===ca||n===Nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hx=`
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

}`,Ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Or(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new kn({vertexShader:Gx,fragmentShader:Hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new qr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends yi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null,x=typeof XRWebGLBinding<"u",d=new Ih,m={},_=e.getContextAttributes(),v=null,y=null,S=[],b=[],M=new $t,w=null,I=null,E=new Ln;E.viewport=new Ze;let T=new Ln;T.viewport=new Ze;let D=[E,T],L=new Yo,R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let H=S[q];return H===void 0&&(H=new Xs,S[q]=H),H.getTargetRaySpace()},this.getControllerGrip=function(q){let H=S[q];return H===void 0&&(H=new Xs,S[q]=H),H.getGripSpace()},this.getHand=function(q){let H=S[q];return H===void 0&&(H=new Xs,S[q]=H),H.getHandSpace()};function B(q){let H=b.indexOf(q.inputSource);if(H===-1)return;let j=S[H];j!==void 0&&(j.update(q.inputSource,q.frame,l||a),j.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",V);for(let q=0;q<S.length;q++){let H=b[q];H!==null&&(b[q]=null,S[q].disconnect(H))}R=null,N=null,d.reset();for(let q in m)delete m[q];if(t.setRenderTarget(v),p=null,f=null,u=null,s=null,y=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(M.width,M.height,!1),I!==null){let q=I.camera;q.fov=I.fov,q.zoom=I.zoom,q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,rt=null,J=null;_.depth&&(J=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=_.stencil?Oi:Ui,rt=_.stencil?ys:pi);let $={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer($),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new qn(f.textureWidth,f.textureHeight,{format:Jn,type:Vn,depthTexture:new Fi(f.textureWidth,f.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let j={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new qn(p.framebufferWidth,p.framebufferHeight,{format:Jn,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function V(q){for(let H=0;H<q.removed.length;H++){let j=q.removed[H],rt=b.indexOf(j);rt>=0&&(b[rt]=null,S[rt].disconnect(j))}for(let H=0;H<q.added.length;H++){let j=q.added[H],rt=b.indexOf(j);if(rt===-1){for(let $=0;$<S.length;$++)if($>=b.length){b.push(j),rt=$;break}else if(b[$]===null){b[$]=j,rt=$;break}if(rt===-1)break}let J=S[rt];J&&J.connect(j)}}function P(q,H){H===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(H.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let H=q.near,j=q.far;d.texture!==null&&(d.depthNear>0&&(H=d.depthNear),d.depthFar>0&&(j=d.depthFar)),L.near=T.near=E.near=H,L.far=T.far=E.far=j,(R!==L.near||N!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),R=L.near,N=L.far),L.layers.mask=q.layers.mask|6,E.layers.mask=L.layers.mask&-5,T.layers.mask=L.layers.mask&-3;let rt=q.parent,J=L.cameras;P(L,rt);for(let $=0;$<J.length;$++)P(J[$],rt);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&q.isPerspectiveCamera&&(I={camera:q,fov:q.fov,zoom:q.zoom}),U(q,L,rt)};function U(q,H,j){j===null?q.matrix.copy(H.matrixWorld):(q.matrix.copy(j.matrixWorld),q.matrix.invert(),q.matrix.multiply(H.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(H.projectionMatrix),q.projectionMatrixInverse.copy(H.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=yo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(L)},this.getCameraTexture=function(q){return m[q]};let k=null;function z(q,H){if(h=H.getViewerPose(l||a),g=H,h!==null){let j=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let rt=!1;j.length!==L.cameras.length&&(L.cameras.length=0,rt=!0);for(let K=0;K<j.length;K++){let ct=j[K],lt=null;if(p!==null)lt=p.getViewport(ct);else{let ht=u.getViewSubImage(f,ct);lt=ht.viewport,K===0&&(t.setRenderTargetTextures(y,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(y))}let ft=D[K];ft===void 0&&(ft=new Ln,ft.layers.enable(K),ft.viewport=new Ze,D[K]=ft),ft.matrix.fromArray(ct.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(ct.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(lt.x,lt.y,lt.width,lt.height),K===0&&(L.matrix.copy(ft.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),rt===!0&&L.cameras.push(ft)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let K=u.getDepthInformation(j[0]);K&&K.isValid&&K.texture&&d.init(K,s.renderState)}if(J&&J.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let K=0;K<j.length;K++){let ct=j[K].camera;if(ct){let lt=m[ct];lt||(lt=new Or,m[ct]=lt);let ft=u.getCameraImage(ct);lt.sourceTexture=ft}}}}for(let j=0;j<S.length;j++){let rt=b[j],J=S[j];rt!==null&&J!==void 0&&J.update(rt,H,l||a)}k&&k(q,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),g=null}let Z=new Qf;Z.setAnimationLoop(z),this.setAnimationLoop=function(q){k=q},this.dispose=function(){}}},Wx=new Te,cd=new xe;cd.set(-1,0,0,0,1,0,0,0,1);function Xx(i,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,dh(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,_,v,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),u(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,y)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),x(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?c(d,m,_,v):m.isSpriteMaterial?l(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Un&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Un&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let _=t.get(m),v=_.envMap,y=_.envMapRotation;v&&(d.envMap.value=v,d.envMapRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(cd),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function c(d,m,_,v){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*_,d.scale.value=v*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function l(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function u(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,_){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Un&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function x(d,m){let _=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qx(i,t,e,n){let s={},r={};function a(_,v){let y=v.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,v){let y=s[_.id];y===void 0&&(g(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",d));let S=v.program;n.updateUBOMapping(_,S);let b=t.render.frame;r[_.id]!==b&&(l(_),r[_.id]=b)}function c(_){let v=i.createBuffer(),y=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function l(_){let v=s[_.id],y=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,M=y.length;b<M;b++){let w=y[b];if(Array.isArray(w))for(let I=0,E=w.length;I<E;I++)h(w[I],b,I,S);else h(w,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,v,y,S){if(f(_,v,y,S)===!0){let b=_.__offset,M=_.value;if(Array.isArray(M)){let w=0;for(let I=0;I<M.length;I++){let E=M[I],T=x(E,!0);u(E,_.__data,w),w+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function u(_,v,y){typeof _=="number"||typeof _=="boolean"?v[y]=_:_.isMatrix3?(v[y]=_.elements[0],v[y+1]=_.elements[1],v[y+2]=_.elements[2],v[y+3]=0,v[y+4]=_.elements[3],v[y+5]=_.elements[4],v[y+6]=_.elements[5],v[y+7]=0,v[y+8]=_.elements[6],v[y+9]=_.elements[7],v[y+10]=_.elements[8],v[y+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-y),y):_.toArray(v,y)}function f(_,v,y,S){let b=_.value,M=v+"_"+y;if(Array.isArray(b)){S[M]===void 0&&(S[M]=[]);let w=S[M],I=!1;for(let E=0;E<b.length;E++)p(b[E],w,E)===!0&&(I=!0);return I}return p(b,S,M)}function p(_,v,y){if(v[y]===void 0)return typeof _=="number"||typeof _=="boolean"?v[y]=_:ArrayBuffer.isView(_)?v[y]=_.slice():v[y]=_.clone(),!0;{let S=v[y];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return v[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function g(_){let v=_.uniforms,y=0,S=16;for(let M=0,w=v.length;M<w;M++){let I=Array.isArray(v[M])?v[M]:[v[M]];for(let E=0,T=I.length;E<T;E++){let D=I[E],L=Array.isArray(D.value)?D.value:[D.value],R=Array.isArray(v[M])||Array.isArray(D.value),N=y;for(let O=0,V=L.length;O<V;O++){let P=L[O],U=x(P,R),k=y%S,z=k%U.boundary,Z=k+z;y+=z,Z!==0&&S-Z<U.storage&&(y+=S-Z),O===0&&(N=y),y+=U.storage}let B=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new B((y-N)/Float32Array.BYTES_PER_ELEMENT),D.__offset=N}}let b=y%S;return b>0&&(y+=S-b),_.__size=y,_.__cache={},this}function x(_,v){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function d(_){let v=_.target;v.removeEventListener("dispose",d),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var Yx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function Zx(){return wi===null&&(wi=new ls(Yx,16,16,Ki,mi),wi.name="DFG_LUT",wi.minFilter=_n,wi.magFilter=_n,wi.wrapS=_i,wi.wrapT=_i,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var Bc=class{constructor(t={}){let{canvas:e=_f(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Vn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=p,d=new Set([sc,ic,nc]),m=new Set([Vn,pi,js,ys,jo,tc]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,b=null,M=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,T=!1,D=null,L=null,R=null,N=null;this._outputColorSpace=Pn;let B=0,O=0,V=null,P=-1,U=null,k=new Ze,z=new Ze,Z=null,q=new dt(0),H=0,j=e.width,rt=e.height,J=1,$=null,tt=null,K=new Ze(0,0,j,rt),ct=new Ze(0,0,j,rt),lt=!1,ft=new Si,ht=new bo,pt=!1,yt=!1,Ut=new Te,Dt=new et,Rt=new Ze,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function Wt(){return V===null?J:1}let G=n;function oe(C,Y){return e.getContext(C,Y)}let Xt,Kt,bt,ne,Gt,Jt,F,A,nt,Tt,Mt,Ot,Bt,mt,xt,It,X,_t,ut,Pt,Lt,Nt,se;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Me,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),G===null){let Y="webgl2";if(G=oe(Y,C),G===null)throw oe(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Se()}catch(C){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Me,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),ge("WebGLRenderer: "+C.message),C}function Se(){Xt=new r1(G),Xt.init(),Lt=new Vx(G,Xt),Kt=new Zg(G,Xt,t,Lt),bt=new zx(G,Xt),Kt.reversedDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),L=G.createFramebuffer(),R=G.createFramebuffer(),N=G.createFramebuffer(),ne=new c1(G),Gt=new Ex,Jt=new kx(G,Xt,bt,Gt,Kt,Lt,ne),F=new s1(E),A=new hm(G),Nt=new qg(G,A),nt=new a1(G,A,ne,Nt),Tt=new h1(G,nt,A,Nt,ne),_t=new l1(G,Kt,Jt),xt=new Jg(Gt),Mt=new wx(E,F,Xt,Kt,Nt,xt),Ot=new Xx(E,Gt),Bt=new Ax,mt=new Dx(Xt),X=new Xg(E,F,bt,Tt,g,c),It=new Bx(E,Tt,Kt),se=new qx(G,ne,Kt,bt),ut=new Yg(G,Xt,ne),Pt=new o1(G,Xt,ne),ne.programs=Mt.programs,E.capabilities=Kt,E.extensions=Xt,E.properties=Gt,E.renderLists=Bt,E.shadowMap=It,E.state=bt,E.info=ne}x!==Vn&&(I=new f1(x,e.width,e.height,o,s,r));let Ct=new Ph(E,G);this.xr=Ct,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let C=Xt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Xt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(C){C!==void 0&&(J=C,this.setSize(j,rt,!1))},this.getSize=function(C){return C.set(j,rt)},this.setSize=function(C,Y,at=!0){if(Ct.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}j=C,rt=Y,e.width=Math.floor(C*J),e.height=Math.floor(Y*J),at===!0&&(e.style.width=C+"px",e.style.height=Y+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(j*J,rt*J).floor()},this.setDrawingBufferSize=function(C,Y,at){j=C,rt=Y,J=at,e.width=Math.floor(C*at),e.height=Math.floor(Y*at),this.setViewport(0,0,C,Y)},this.setEffects=function(C){if(x===Vn){ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Y=0;Y<C.length;Y++)if(C[Y].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(k)},this.getViewport=function(C){return C.copy(K)},this.setViewport=function(C,Y,at,it){C.isVector4?K.set(C.x,C.y,C.z,C.w):K.set(C,Y,at,it),bt.viewport(k.copy(K).multiplyScalar(Wt()).round())},this.getScissor=function(C){return C.copy(ct)},this.setScissor=function(C,Y,at,it){C.isVector4?ct.set(C.x,C.y,C.z,C.w):ct.set(C,Y,at,it),bt.scissor(z.copy(ct).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(C){bt.setScissorTest(lt=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){tt=C},this.getClearColor=function(C){return C.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,at=!0){let it=0;if(C){let st=!1;if(V!==null){let kt=V.texture.format;st=d.has(kt)}if(st){let kt=V.texture.type,jt=m.has(kt),zt=X.getClearColor(),Yt=X.getClearAlpha(),ae=zt.r,_e=zt.g,Ie=zt.b;jt?(_[0]=ae,_[1]=_e,_[2]=Ie,_[3]=Yt,G.clearBufferuiv(G.COLOR,0,_)):(v[0]=ae,v[1]=_e,v[2]=Ie,v[3]=Yt,G.clearBufferiv(G.COLOR,0,v))}else it|=G.COLOR_BUFFER_BIT}Y&&(it|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(it|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&G.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),D=C},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Me,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),X.dispose(),Bt.dispose(),mt.dispose(),Jt.dispose(),Gt.dispose(),F.dispose(),Tt.dispose(),nt.dispose(),Nt.dispose(),se.dispose(),Mt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",Na),Ct.removeEventListener("sessionend",bs),Q.stop()};function he(C){C.preventDefault(),hh("WebGLRenderer: Context Lost."),T=!0}function Me(){hh("WebGLRenderer: Context Restored."),T=!1;let C=ne.autoReset,Y=It.enabled,at=It.autoUpdate,it=It.needsUpdate,st=It.type;Se(),ne.autoReset=C,It.enabled=Y,It.autoUpdate=at,It.needsUpdate=it,It.type=st}function Ht(C){ge("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ue(C){let Y=C.target;Y.removeEventListener("dispose",Ue),tn(Y)}function tn(C){gi(C),Gt.remove(C)}function gi(C){let Y=Gt.get(C).programs;Y!==void 0&&(Y.forEach(function(at){Mt.releaseProgram(at)}),C.isShaderMaterial&&Mt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,at,it,st,kt){Y===null&&(Y=wt);let jt=st.isMesh&&st.matrixWorld.determinantAffine()<0,zt=rn(C,Y,at,it,st);bt.setMaterial(it,jt);let Yt=at.index,ae=1;if(it.wireframe===!0){if(Yt=nt.getWireframeAttribute(at),Yt===void 0)return;ae=2}let _e=at.drawRange,Ie=at.attributes.position,te=_e.start*ae,Pe=(_e.start+_e.count)*ae;kt!==null&&(te=Math.max(te,kt.start*ae),Pe=Math.min(Pe,(kt.start+kt.count)*ae)),Yt!==null?(te=Math.max(te,0),Pe=Math.min(Pe,Yt.count)):Ie!=null&&(te=Math.max(te,0),Pe=Math.min(Pe,Ie.count));let en=Pe-te;if(en<0||en===1/0)return;Nt.setup(st,it,zt,at,Yt);let Xe,We=ut;if(Yt!==null&&(Xe=A.get(Yt),We=Pt,We.setIndex(Xe)),st.isMesh)it.wireframe===!0?(bt.setLineWidth(it.wireframeLinewidth*Wt()),We.setMode(G.LINES)):We.setMode(G.TRIANGLES);else if(st.isLine){let vn=it.linewidth;vn===void 0&&(vn=1),bt.setLineWidth(vn*Wt()),st.isLineSegments?We.setMode(G.LINES):st.isLineLoop?We.setMode(G.LINE_LOOP):We.setMode(G.LINE_STRIP)}else st.isPoints?We.setMode(G.POINTS):st.isSprite&&We.setMode(G.TRIANGLES);if(st.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))We.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let vn=st._multiDrawStarts,ee=st._multiDrawCounts,In=st._multiDrawCount,ze=Yt?A.get(Yt).bytesPerElement:1,is=Gt.get(it).currentProgram.getUniforms();for(let Sn=0;Sn<In;Sn++)is.setValue(G,"_gl_DrawID",Sn),We.render(vn[Sn]/ze,ee[Sn])}else if(st.isInstancedMesh)We.renderInstances(te,en,st.count);else if(at.isInstancedBufferGeometry){let vn=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,ee=Math.min(at.instanceCount,vn);We.renderInstances(te,en,ee)}else We.render(te,en)};function fr(C,Y,at,it){D!==null&&C.isNodeMaterial&&D.setObject(it,C),pt===!0&&xt.setState(C,at,!1),C.transparent===!0&&C.side===be&&C.forceSinglePass===!1?(C.side=Un,C.needsUpdate=!0,de(C,Y,it),C.side=$i,C.needsUpdate=!0,de(C,Y,it),C.side=be):de(C,Y,it)}this.compile=function(C,Y,at=null){at===null&&(at=C),D!==null&&D.renderStart(C,Y,at),b=mt.get(at),b.init(Y),w.push(b),at.traverseVisible(function(st){st.isLight&&st.layers.test(Y.layers)&&(b.pushLight(st),st.castShadow&&b.pushShadow(st))}),C!==at&&C.traverseVisible(function(st){st.isLight&&st.layers.test(Y.layers)&&(b.pushLight(st),st.castShadow&&b.pushShadow(st))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),yt=this.localClippingEnabled,pt=xt.init(this.clippingPlanes,yt),pt===!0&&xt.setGlobalState(this.clippingPlanes,Y),D!==null&&It.render(b.state.shadowsArray,at,Y);let it=new Set;return C.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let kt=st.material;if(kt)if(Array.isArray(kt))for(let jt=0;jt<kt.length;jt++){let zt=kt[jt];fr(zt,at,Y,st),it.add(zt)}else fr(kt,at,Y,st),it.add(kt)}),b=w.pop(),D!==null&&D.renderEnd(),it},this.compileAsync=function(C,Y,at=null){let it=this.compile(C,Y,at);return new Promise(st=>{function kt(){if(it.forEach(function(jt){let Yt=Gt.get(jt).currentProgram;(Yt===void 0||Yt.isReady())&&it.delete(jt)}),it.size===0){st(C);return}setTimeout(kt,10)}Xt.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let ns=null;function tl(C){ns&&ns(C)}function Na(){Q.stop()}function bs(){Q.start()}let Q=new Qf;Q.setAnimationLoop(tl),typeof self<"u"&&Q.setContext(self),this.setAnimationLoop=function(C){ns=C,Ct.setAnimationLoop(C),C===null?Q.stop():Q.start()},Ct.addEventListener("sessionstart",Na),Ct.addEventListener("sessionend",bs),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;D!==null&&D.renderStart(C,Y);let at=Ct.enabled===!0&&Ct.isPresenting===!0,it=I!==null&&(V===null||at)&&I.begin(E,V);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(Y),Y=Ct.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,Y,V),b=mt.get(C,w.length),b.init(Y),b.state.textureUnits=Jt.getTextureUnits(),w.push(b),Ut.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?ht.setFromArrayCamera(Y):ft.setFromProjectionMatrix(Ut,ti,Y.reversedDepth),yt=this.localClippingEnabled,pt=xt.init(this.clippingPlanes,yt),S=Bt.get(C,M.length),S.init(),M.push(S),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){let jt=E.xr.getDepthSensingMesh();jt!==null&&ot(jt,Y,-1/0,E.sortObjects)}ot(C,Y,0,E.sortObjects),S.finish(),D!==null&&D.updateLights(b.state.lightsArray),E.sortObjects===!0&&S.sort($,tt),Vt=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,Vt&&X.addToRenderList(S,C),this.info.autoReset===!0&&this.info.reset(),pt===!0&&xt.beginShadows();let st=b.state.shadowsArray;if(It.render(st,C,Y),pt===!0&&xt.endShadows(),(it&&I.hasRenderPass())===!1){let jt=S.opaque,zt=S.transmissive;if(b.setupLights(),Y.isArrayCamera){let Yt=Y.cameras;if(zt.length>0)for(let ae=0,_e=Yt.length;ae<_e;ae++){let Ie=Yt[ae];Qt(jt,zt,C,Ie)}Vt&&X.render(C);for(let ae=0,_e=Yt.length;ae<_e;ae++){let Ie=Yt[ae];At(S,C,Ie,Ie.viewport)}}else zt.length>0&&Qt(jt,zt,C,Y),Vt&&X.render(C),At(S,C,Y)}V!==null&&O===0&&(Jt.updateMultisampleRenderTarget(V),Jt.updateRenderTargetMipmap(V)),it&&I.end(E),C.isScene===!0&&C.onAfterRender(E,C,Y),Nt.resetDefaultState(),P=-1,U=null,w.pop(),w.length>0?(b=w[w.length-1],Jt.setTextureUnits(b.state.textureUnits),pt===!0&&xt.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,M.pop(),M.length>0?S=M[M.length-1]:S=null,D!==null&&D.renderEnd()};function ot(C,Y,at,it){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)at=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let jt=Y.isArrayCamera?ht:ft;if(!C.frustumCulled||C.intersectsFrustum(jt)){it&&Rt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ut);let zt=Tt.update(C),Yt=C.material;Yt.visible&&S.push(C,zt,Yt,at,Rt.z,null,Y)}}else if(C.isMesh||C.isLine||C.isPoints){let jt=Y.isArrayCamera?ht:ft;if(!C.frustumCulled||C.intersectsFrustum(jt)){let zt=Tt.update(C),Yt=C.material;if(it&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Rt.copy(C.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Rt.copy(zt.boundingSphere.center)),Rt.applyMatrix4(C.matrixWorld).applyMatrix4(Ut)),Array.isArray(Yt)){let ae=zt.groups;for(let _e=0,Ie=ae.length;_e<Ie;_e++){let te=ae[_e],Pe=Yt[te.materialIndex];Pe&&Pe.visible&&S.push(C,zt,Pe,at,Rt.z,te,Y)}}else Yt.visible&&S.push(C,zt,Yt,at,Rt.z,null,Y)}}}let kt=C.children;for(let jt=0,zt=kt.length;jt<zt;jt++)ot(kt[jt],Y,at,it)}function At(C,Y,at,it){let{opaque:st,transmissive:kt,transparent:jt}=C;b.setupLightsView(at),pt===!0&&xt.setGlobalState(E.clippingPlanes,at),it&&bt.viewport(k.copy(it)),st.length>0&&ie(st,Y,at),kt.length>0&&ie(kt,Y,at),jt.length>0&&ie(jt,Y,at),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Qt(C,Y,at,it){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[it.id]===void 0){let te=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[it.id]=new qn(1,1,{generateMipmaps:!0,type:te?mi:Vn,minFilter:di,samples:Math.max(4,Kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let kt=b.state.transmissionRenderTarget[it.id],jt=it.viewport||k;kt.setSize(jt.z*E.transmissionResolutionScale,jt.w*E.transmissionResolutionScale);let zt=E.getRenderTarget(),Yt=E.getActiveCubeFace(),ae=E.getActiveMipmapLevel();E.setRenderTarget(kt),E.getClearColor(q),H=E.getClearAlpha(),H<1&&E.setClearColor(16777215,.5),E.clear(),Vt&&X.render(at);let _e=E.toneMapping;E.toneMapping=bi;let Ie=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),b.setupLightsView(it),pt===!0&&xt.setGlobalState(E.clippingPlanes,it),ie(C,at,it),Jt.updateMultisampleRenderTarget(kt),Jt.updateRenderTargetMipmap(kt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Pe=0,en=Y.length;Pe<en;Pe++){let Xe=Y[Pe],{object:We,geometry:vn,material:ee,group:In}=Xe;if(ee.side===be&&We.layers.test(it.layers)){let ze=ee.side;ee.side=Un,ee.needsUpdate=!0,pe(We,at,it,vn,ee,In),ee.side=ze,ee.needsUpdate=!0,te=!0}}te===!0&&(Jt.updateMultisampleRenderTarget(kt),Jt.updateRenderTargetMipmap(kt))}E.setRenderTarget(zt,Yt,ae),E.setClearColor(q,H),Ie!==void 0&&(it.viewport=Ie),E.toneMapping=_e}function ie(C,Y,at){let it=Y.isScene===!0?Y.overrideMaterial:null;for(let st=0,kt=C.length;st<kt;st++){let jt=C[st],{object:zt,geometry:Yt,group:ae}=jt,_e=jt.material;_e.allowOverride===!0&&it!==null&&(_e=it),zt.layers.test(at.layers)&&pe(zt,Y,at,Yt,_e,ae)}}function pe(C,Y,at,it,st,kt){D!==null&&st.isNodeMaterial&&D.setObject(C,st),C.onBeforeRender(E,Y,at,it,st,kt),C.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),st.onBeforeRender(E,Y,at,it,C,kt),st.transparent===!0&&st.side===be&&st.forceSinglePass===!1?(st.side=Un,st.needsUpdate=!0,E.renderBufferDirect(at,Y,it,st,C,kt),st.side=$i,st.needsUpdate=!0,E.renderBufferDirect(at,Y,it,st,C,kt),st.side=be):E.renderBufferDirect(at,Y,it,st,C,kt),C.onAfterRender(E,Y,at,it,st,kt)}function re(C){let Y=0;for(let at of C)at.texture!==null&&Y++;return Y}function de(C,Y,at){Y.isScene!==!0&&(Y=wt);let it=Gt.get(C),st=b.state.lights,kt=b.state.shadowsArray,jt=st.state.version,zt=Mt.getParameters(C,st.state,kt,Y,at,b.state.lightProbeGridArray),Yt=Mt.getProgramCacheKey(zt),ae=it.programs;it.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Y.environment:null,it.fog=Y.fog;let _e=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;it.envMap=F.get(C.envMap||it.environment,_e),it.envMapRotation=it.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,ae===void 0&&(C.addEventListener("dispose",Ue),ae=new Map,it.programs=ae,it.programVariants=new Map);let Ie=ae.get(Yt);if(Ie!==void 0){if(it.currentProgram===Ie&&it.lightsStateVersion===jt)return $e(C,zt),Ie}else zt.uniforms=Mt.getUniforms(C),D!==null&&C.isNodeMaterial&&D.build(C,at,zt),C.onBeforeCompile(zt,E),Ie=Mt.acquireProgram(zt,Yt),ae.set(Yt,Ie),it.uniforms=zt.uniforms;let te=it.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(te.clippingPlanes=xt.uniform),$e(C,zt),it.needsLights=Ne(C),it.lightsStateVersion=jt,it.needsLights&&(te.ambientLightColor.value=st.state.ambient,te.lightProbe.value=st.state.probe,te.sunLights.value=st.state.sun,te.sunLightShadows.value=st.state.sunShadow,te.directionalLights.value=st.state.directional,te.directionalLightShadows.value=st.state.directionalShadow,te.spotLights.value=st.state.spot,te.spotLightShadows.value=st.state.spotShadow,te.rectAreaLights.value=st.state.rectArea,te.ltc_1.value=st.state.rectAreaLTC1,te.ltc_2.value=st.state.rectAreaLTC2,te.pointLights.value=st.state.point,te.pointLightShadows.value=st.state.pointShadow,te.hemisphereLights.value=st.state.hemi,te.sunShadowMatrix.value=st.state.sunShadowMatrix,te.sunShadowCascade.value=st.state.sunShadowCascade,te.directionalShadowMatrix.value=st.state.directionalShadowMatrix,te.spotLightMatrix.value=st.state.spotLightMatrix,te.spotLightMap.value=st.state.spotLightMap,te.pointShadowMatrix.value=st.state.pointShadowMatrix),it.numLightProbeGrids=re(b.state.lightProbeGridArray),it.currentProgram=Ie,it.uniformsList=null,Ie}function De(C,Y,at,it,st){let kt=Gt.get(C),jt=kt.currentProgram.id+","+it+","+st,zt=kt.programVariants.get(jt);return zt===void 0?(zt=de(C,Y,at),kt.programVariants.set(jt,zt)):(kt.currentProgram=zt,kt.uniformsList=null,kt.outputColorSpace=it,kt.toneMapping=st),zt}function Ge(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=er.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function $e(C,Y){let at=Gt.get(C);at.outputColorSpace=Y.outputColorSpace,at.batching=Y.batching,at.batchingColor=Y.batchingColor,at.instancing=Y.instancing,at.instancingColor=Y.instancingColor,at.instancingMorph=Y.instancingMorph,at.skinning=Y.skinning,at.morphTargets=Y.morphTargets,at.morphNormals=Y.morphNormals,at.morphColors=Y.morphColors,at.morphTargetsCount=Y.morphTargetsCount,at.numClippingPlanes=Y.numClippingPlanes,at.numIntersection=Y.numClipIntersection,at.vertexAlphas=Y.vertexAlphas,at.vertexTangents=Y.vertexTangents,at.toneMapping=Y.toneMapping}function rn(C,Y,at,it,st){Y.isScene!==!0&&(Y=wt),Jt.resetTextureUnits();let kt=Y.fog,jt=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?Y.environment:null,zt=V===null?E.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Le.workingColorSpace,Yt=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,ae=F.get(it.envMap||jt,Yt),_e=it.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Ie=!!at.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),te=!!at.morphAttributes.position,Pe=!!at.morphAttributes.normal,en=!!at.morphAttributes.color,Xe=bi;it.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Xe=E.toneMapping);let We=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,vn=We!==void 0?We.length:0,ee=Gt.get(it),In=b.state.lights;if(pt===!0&&(yt===!0||C!==U)){let Ke=C===U&&it.id===P;xt.setState(it,C,Ke)}let ze=!1,is=!1;it.version===ee.__version?ee.needsLights&&ee.lightsStateVersion!==In.state.version||st.isBatchedMesh&&ee.batching===!1||!st.isBatchedMesh&&ee.batching===!0||st.isBatchedMesh&&ee.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&ee.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&ee.instancing===!1||!st.isInstancedMesh&&ee.instancing===!0||st.isSkinnedMesh&&ee.skinning===!1||!st.isSkinnedMesh&&ee.skinning===!0||st.isInstancedMesh&&ee.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&ee.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&ee.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&ee.instancingMorph===!1&&st.morphTexture!==null||ee.envMap!==ae||it.fog===!0&&ee.fog!==kt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==xt.numPlanes||ee.numIntersection!==xt.numIntersection)||ee.vertexAlphas!==_e||ee.vertexTangents!==Ie||ee.morphTargets!==te||ee.morphNormals!==Pe||ee.morphColors!==en||ee.morphTargetsCount!==vn||ee.numLightProbeGrids!==re(b.state.lightProbeGridArray)?ze=!0:(ee.outputColorSpace!==zt||ee.toneMapping!==Xe)&&(is=!0):(ze=!0,ee.__version=it.version);let Sn=ee.currentProgram;(ze===!0||is===!0)&&(Sn=is===!0?De(it,Y,st,zt,Xe):de(it,Y,st),D&&it.isNodeMaterial&&D.onUpdateProgram(it,Sn,ee));let Ua=!1,zi=!1,ss=!1,Fe=Sn.getUniforms(),xn=ee.uniforms;if(bt.useProgram(Sn.program)&&(Ua=!0,zi=!0,ss=!0),it.id!==P&&(P=it.id,zi=!0),Ua||U!==C){bt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Fe.setValue(G,"projectionMatrix",C.projectionMatrix),Fe.setValue(G,"viewMatrix",C.matrixWorldInverse);let un=Fe.map.cameraPosition;un!==void 0&&un.setValue(G,Dt.setFromMatrixPosition(C.matrixWorld)),Kt.logarithmicDepthBuffer&&Fe.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Fe.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),U!==C&&(U=C,zi=!0,ss=!0)}if(ee.needsLights&&(In.state.sunShadowMap.length>0&&Fe.setValue(G,"sunShadowMap",In.state.sunShadowMap,Jt),In.state.directionalShadowMap.length>0&&Fe.setValue(G,"directionalShadowMap",In.state.directionalShadowMap,Jt),In.state.spotShadowMap.length>0&&Fe.setValue(G,"spotShadowMap",In.state.spotShadowMap,Jt),In.state.pointShadowMap.length>0&&Fe.setValue(G,"pointShadowMap",In.state.pointShadowMap,Jt)),st.isSkinnedMesh){Fe.setOptional(G,st,"bindMatrix"),Fe.setOptional(G,st,"bindMatrixInverse");let Ke=st.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Fe.setValue(G,"boneTexture",Ke.boneTexture,Jt))}st.isBatchedMesh&&(Fe.setOptional(G,st,"batchingTexture"),Fe.setValue(G,"batchingTexture",st._matricesTexture,Jt),Fe.setOptional(G,st,"batchingIdTexture"),Fe.setValue(G,"batchingIdTexture",st._indirectTexture,Jt),Fe.setOptional(G,st,"batchingColorTexture"),st._colorsTexture!==null&&Fe.setValue(G,"batchingColorTexture",st._colorsTexture,Jt));let ai=at.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&_t.update(st,at,Sn),(zi||ee.receiveShadow!==st.receiveShadow)&&(ee.receiveShadow=st.receiveShadow,Fe.setValue(G,"receiveShadow",st.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&Y.environment!==null&&(xn.envMapIntensity.value=Y.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=Zx()),zi){if(Fe.setValue(G,"toneMappingExposure",E.toneMappingExposure),ee.needsLights&&Mn(xn,ss),kt&&it.fog===!0&&Ot.refreshFogUniforms(xn,kt),Ot.refreshMaterialUniforms(xn,it,J,rt,b.state.transmissionRenderTarget[C.id]),ee.needsLights&&ee.numLightProbeGrids>0){let Ke=y,un=0;for(let Ri of b.state.lightProbeGridArray)Ri.texture!==null&&(Ke.textures[un]=Ri.texture,Ke.min[un]=Ri.boundingBox.min,Ke.max[un]=Ri.boundingBox.max,Ke.resolution[un]=Ri.resolution,un++);for(let Ri in Ke)Ke[Ri].length=un;xn.probesSH.value=Ke.textures,xn.probesMin.value=Ke.min,xn.probesMax.value=Ke.max,xn.probesResolution.value=Ke.resolution}er.upload(G,Ge(ee),xn,Jt)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(er.upload(G,Ge(ee),xn,Jt),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Fe.setValue(G,"center",st.center),Fe.setValue(G,"modelViewMatrix",st.modelViewMatrix),Fe.setValue(G,"normalMatrix",st.normalMatrix),Fe.setValue(G,"modelMatrix",st.matrixWorld),it.uniformsGroups!==void 0){let Ke=it.uniformsGroups;for(let un=0,Ri=Ke.length;un<Ri;un++){let eu=Ke[un];se.update(eu,Sn),se.bind(eu,Sn)}}return Sn}function Mn(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.sunLights.needsUpdate=Y,C.sunLightShadows.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function Ne(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(C,Y,at){let it=Gt.get(C);it.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),Gt.get(C.texture).__webglTexture=Y,Gt.get(C.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:at,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){let at=Gt.get(C);at.__webglFramebuffer=Y,at.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,at=0){V=C,B=Y,O=at;let it=null,st=!1,kt=!1;if(C){let zt=Gt.get(C);if(zt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(G.FRAMEBUFFER,zt.__webglFramebuffer),k.copy(C.viewport),z.copy(C.scissor),Z=C.scissorTest,bt.viewport(k),bt.scissor(z),bt.setScissorTest(Z),P=-1;return}else if(zt.__webglFramebuffer===void 0)Jt.setupRenderTarget(C);else if(zt.__hasExternalTextures)Jt.rebindTextures(C,Gt.get(C.texture).__webglTexture,Gt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let _e=C.depthTexture;if(zt.__boundDepthTexture!==_e){if(_e!==null&&Gt.has(_e)&&(C.width!==_e.image.width||C.height!==_e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(C)}}let Yt=C.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(kt=!0);let ae=Gt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ae[Y])?it=ae[Y][at]:it=ae[Y],st=!0):C.samples>0&&Jt.useMultisampledRTT(C)===!1?it=Gt.get(C).__webglMultisampledFramebuffer:Array.isArray(ae)?it=ae[at]:it=ae,k.copy(C.viewport),z.copy(C.scissor),Z=C.scissorTest}else k.copy(K).multiplyScalar(J).floor(),z.copy(ct).multiplyScalar(J).floor(),Z=lt;if(at!==0&&(it=L),bt.bindFramebuffer(G.FRAMEBUFFER,it)&&bt.drawBuffers(C,it),bt.viewport(k),bt.scissor(z),bt.setScissorTest(Z),st){let zt=Gt.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Y,zt.__webglTexture,at)}else if(kt){let zt=Y;for(let Yt=0;Yt<C.textures.length;Yt++){let ae=Gt.get(C.textures[Yt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Yt,ae.__webglTexture,at,zt)}}else if(C!==null&&at!==0){let zt=Gt.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,zt.__webglTexture,at)}P=-1};function ce(C){let Y=Gt.get(C);return(Y.__readFormat!==C.format||Y.__readType!==C.type)&&(Y.__readFormat=C.format,Y.__readType=C.type,Y.__formatReadable=Kt.textureFormatReadable(C.format),Y.__typeReadable=Kt.textureTypeReadable(C.type)),Y}this.readRenderTargetPixels=function(C,Y,at,it,st,kt,jt,zt=0){if(!(C&&C.isWebGLRenderTarget)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=Gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&jt!==void 0&&(Yt=Yt[jt],Array.isArray(Yt)&&(Yt=Yt[0])),Yt){bt.bindFramebuffer(G.FRAMEBUFFER,Yt);try{let ae=C.textures[zt],_e=ae.format,Ie=ae.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+zt);let te=ce(ae);if(te.__formatReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-it&&at>=0&&at<=C.height-st&&G.readPixels(Y,at,it,st,Lt.convert(_e),Lt.convert(Ie),kt)}finally{let ae=V!==null?Gt.get(V).__webglFramebuffer:null;bt.bindFramebuffer(G.FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(C,Y,at,it,st,kt,jt,zt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=Gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&jt!==void 0&&(Yt=Yt[jt],Array.isArray(Yt)&&(Yt=Yt[0])),Yt)if(Y>=0&&Y<=C.width-it&&at>=0&&at<=C.height-st){bt.bindFramebuffer(G.FRAMEBUFFER,Yt);let ae=C.textures[zt],_e=ae.format,Ie=ae.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+zt);let te=ce(ae);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Pe),G.bufferData(G.PIXEL_PACK_BUFFER,kt.byteLength,G.STREAM_READ),G.readPixels(Y,at,it,st,Lt.convert(_e),Lt.convert(Ie),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let en=V!==null?Gt.get(V).__webglFramebuffer:null;bt.bindFramebuffer(G.FRAMEBUFFER,en);let Xe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Mf(G,Xe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Pe),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,kt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Pe),G.deleteSync(Xe),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,at=0){let it=Math.pow(2,-at),st=Math.floor(C.image.width*it),kt=Math.floor(C.image.height*it),jt=Y!==null?Y.x:0,zt=Y!==null?Y.y:0;Jt.setTexture2D(C,0),G.copyTexSubImage2D(G.TEXTURE_2D,at,0,0,jt,zt,st,kt),bt.unbindTexture()},this.copyTextureToTexture=function(C,Y,at=null,it=null,st=0,kt=0){let jt,zt,Yt,ae,_e,Ie,te,Pe,en,Xe=C.isCompressedTexture?C.mipmaps[kt]:C.image;if(at!==null)jt=at.max.x-at.min.x,zt=at.max.y-at.min.y,Yt=at.isBox3?at.max.z-at.min.z:1,ae=at.min.x,_e=at.min.y,Ie=at.isBox3?at.min.z:0;else{let Fe=Math.pow(2,-st);jt=Math.floor(Xe.width*Fe),zt=Math.floor(Xe.height*Fe),C.isDataArrayTexture?Yt=Xe.depth:C.isData3DTexture?Yt=Math.floor(Xe.depth*Fe):Yt=1,ae=0,_e=0,Ie=0}it!==null?(te=it.x,Pe=it.y,en=it.z):(te=0,Pe=0,en=0);let We=Lt.convert(Y.format),vn=Lt.convert(Y.type),ee;Y.isData3DTexture?(Jt.setTexture3D(Y,0),ee=G.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Jt.setTexture2DArray(Y,0),ee=G.TEXTURE_2D_ARRAY):(Jt.setTexture2D(Y,0),ee=G.TEXTURE_2D),bt.activeTexture(G.TEXTURE0),bt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Y.flipY),bt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),bt.pixelStorei(G.UNPACK_ALIGNMENT,Y.unpackAlignment);let In=bt.getParameter(G.UNPACK_ROW_LENGTH),ze=bt.getParameter(G.UNPACK_IMAGE_HEIGHT),is=bt.getParameter(G.UNPACK_SKIP_PIXELS),Sn=bt.getParameter(G.UNPACK_SKIP_ROWS),Ua=bt.getParameter(G.UNPACK_SKIP_IMAGES);bt.pixelStorei(G.UNPACK_ROW_LENGTH,Xe.width),bt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Xe.height),bt.pixelStorei(G.UNPACK_SKIP_PIXELS,ae),bt.pixelStorei(G.UNPACK_SKIP_ROWS,_e),bt.pixelStorei(G.UNPACK_SKIP_IMAGES,Ie);let zi=C.isDataArrayTexture||C.isData3DTexture,ss=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){let Fe=Gt.get(C),xn=Gt.get(Y),ai=Gt.get(Fe.__renderTarget),Ke=Gt.get(xn.__renderTarget);bt.bindFramebuffer(G.READ_FRAMEBUFFER,ai.__webglFramebuffer),bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let un=0;un<Yt;un++)zi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Gt.get(C).__webglTexture,st,Ie+un),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Gt.get(Y).__webglTexture,kt,en+un)),G.blitFramebuffer(ae,_e,ae+jt,_e+zt,te,Pe,te+jt,Pe+zt,G.DEPTH_BUFFER_BIT,G.NEAREST);bt.bindFramebuffer(G.READ_FRAMEBUFFER,null),bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(st!==0||C.isRenderTargetTexture||Gt.has(C)){let Fe=Gt.get(C),xn=Gt.get(Y);bt.bindFramebuffer(G.READ_FRAMEBUFFER,R),bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,N);for(let ai=0;ai<Yt;ai++)zi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Fe.__webglTexture,st,Ie+ai):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Fe.__webglTexture,st),ss?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,xn.__webglTexture,kt,en+ai):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,xn.__webglTexture,kt),st!==0?G.blitFramebuffer(ae,_e,ae+jt,_e+zt,te,Pe,te+jt,Pe+zt,G.COLOR_BUFFER_BIT,G.NEAREST):ss?G.copyTexSubImage3D(ee,kt,te,Pe,en+ai,ae,_e,jt,zt):G.copyTexSubImage2D(ee,kt,te,Pe,ae,_e,jt,zt);bt.bindFramebuffer(G.READ_FRAMEBUFFER,null),bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ss?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(ee,kt,te,Pe,en,jt,zt,Yt,We,vn,Xe.data):Y.isCompressedArrayTexture?G.compressedTexSubImage3D(ee,kt,te,Pe,en,jt,zt,Yt,We,Xe.data):G.texSubImage3D(ee,kt,te,Pe,en,jt,zt,Yt,We,vn,Xe):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,kt,te,Pe,jt,zt,We,vn,Xe.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,kt,te,Pe,Xe.width,Xe.height,We,Xe.data):G.texSubImage2D(G.TEXTURE_2D,kt,te,Pe,jt,zt,We,vn,Xe);bt.pixelStorei(G.UNPACK_ROW_LENGTH,In),bt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ze),bt.pixelStorei(G.UNPACK_SKIP_PIXELS,is),bt.pixelStorei(G.UNPACK_SKIP_ROWS,Sn),bt.pixelStorei(G.UNPACK_SKIP_IMAGES,Ua),kt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&G.generateMipmap(ee),bt.unbindTexture()},this.initRenderTarget=function(C){Gt.get(C).__webglFramebuffer===void 0&&Jt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Jt.setTextureCube(C,0):C.isData3DTexture?Jt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Jt.setTexture2DArray(C,0):Jt.setTexture2D(C,0),bt.unbindTexture()},this.resetState=function(){B=0,O=0,V=null,bt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var Ft=Math.PI*2,W=(i,t,e)=>new et(i,t,e),St=(i,t,e)=>i+(t-i)*e,we=(i,t,e)=>Math.min(e,Math.max(t,i)),Et=(i,t,e)=>{let n=we((e-i)/(t-i),0,1);return n*n*(3-2*n)},Ce=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},ld=new Map,gt=i=>{let t=ld.get(i);return t||ld.set(i,t=new dt(i)),t},vt=(i,t,e)=>new dt().lerpColors(gt(i),gt(t),e),cn=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[a,o]=i[s],[c,l]=i[r];o>e!=l>e&&t<(c-a)*(e-o)/(l-o)+a&&(n=!n)}return n},Fn=(i,t,e)=>Math.min(...i.map(([n,s],r)=>{let[a,o]=i[(r+1)%i.length],c=a-n,l=o-s,h=we(((t-n)*c+(e-s)*l)/(c*c+l*l||1),0,1);return Math.hypot(t-n-c*h,e-s-l*h)}));function ln(i){let t=0,e=0;i.forEach(([h,u],f)=>{let[p,g]=i[(f+1)%i.length],x=Math.hypot(p-h,g-u);x>t&&(t=x,e=Math.atan2(g-u,p-h))});let n=[Math.cos(e),Math.sin(e)],s=[-n[1],n[0]],r=i.map(h=>h[0]*n[0]+h[1]*n[1]),a=i.map(h=>h[0]*s[0]+h[1]*s[1]),o=[Math.min(...r),Math.min(...a)],c=[Math.max(...r),Math.max(...a)],l=[(o[0]+c[0])/2,(o[1]+c[1])/2];return{a:e,u:n,v:s,L:c[0]-o[0],W:c[1]-o[1],at:(h,u)=>[n[0]*(l[0]+h)+s[0]*(l[1]+u),n[1]*(l[0]+h)+s[1]*(l[1]+u)],to:(h,u)=>[h*n[0]+u*n[1]-l[0],h*s[0]+u*s[1]-l[1]]}}var me=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[]}vertex(t,e,n,s,r){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.uv.push(n,s),this.c.push(r.r,r.g,r.b),this.p.length/3-1}tube(t,e,n,s=6,r=1){let a=this.p.length/3,o=t.length-1,c=W(1,0,0),l=0;t.forEach((h,u)=>{let f=t[Math.min(u+1,o)].clone().sub(t[Math.max(u-1,0)]).normalize();u&&(l+=h.distanceTo(t[u-1])),Math.abs(f.dot(c))>.95&&(c=Math.abs(f.y)<.9?W(0,1,0):W(0,0,1)),c=c.clone().addScaledVector(f,-c.dot(f)).normalize();let p=f.clone().cross(c),g=typeof e=="function"?e(u/o):e[u],x=n.isColor?n:n(u/o);for(let d=0;d<=s;d++){let m=d/s*Ft,_=c.clone().multiplyScalar(Math.cos(m)).addScaledVector(p,Math.sin(m));this.vertex(h.clone().addScaledVector(_,g),_,d/s*r,l*r,x)}});for(let h=0;h<o;h++)for(let u=0;u<s;u++){let f=a+h*(s+1)+u,p=f+s+1;this.i.push(f,f+1,p,p,f+1,p+1)}return this}face(t,e,n=1){let s=t[1].clone().sub(t[0]).cross(t[2].clone().sub(t[0])).normalize(),r=this.p.length/3,a=t[1].clone().sub(t[0]).normalize(),o=s.clone().cross(a);t.forEach(c=>{let l=c.clone().sub(t[0]);this.vertex(c,s,l.dot(a)*n,l.dot(o)*n,e)});for(let c=1;c<t.length-1;c++)this.i.push(r,r+c,r+c+1);return this}done(){let t=new Je;return t.setAttribute("position",new Ve(new Float32Array(this.p),3)),t.setAttribute("normal",new Ve(new Float32Array(this.n),3)),t.setAttribute("uv",new Ve(new Float32Array(this.uv),2)),t.setAttribute("color",new Ve(new Float32Array(this.c),3)),t.setIndex(this.i),t}};function je(i,t){let e=Ce(t),n=i,s=Float32Array.from({length:n*n},e);return(r,a)=>{let o=Math.floor(r),c=Math.floor(a),l=r-o,h=a-c,u=l*l*(3-2*l),f=h*h*(3-2*h),p=(g,x)=>s[(x%n+n)%n*n+(g%n+n)%n];return St(St(p(o,c),p(o+1,c),u),St(p(o,c+1),p(o+1,c+1),u),f)}}var hd=new Map;function Tn(i,t,e,n,s=!0){let r=hd.get(i);if(!r){hd.set(i,r=new Uint8Array(t*e*4));let o=n();for(let c=0;c<e;c++)for(let l=0;l<t;l++){let h=o(l/t,c/e),u=(c*t+l)*4;r[u]=we(h[0],0,1)*255,r[u+1]=we(h[1],0,1)*255,r[u+2]=we(h[2],0,1)*255,r[u+3]=255}}let a=new ls(r,t,e,Jn);return a.colorSpace=Pn,a.generateMipmaps=!0,a.minFilter=di,a.magFilter=_n,a.anisotropy=4,s&&(a.wrapS=a.wrapT=Vs),a.needsUpdate=!0,a}var ma=i=>{let t=je(64,3),e=je(64,8),n=512,s=ma.base??(ma.base=(()=>{let r=Ce(17),a=new Float32Array(n*n*3);for(let o=0;o<n;o++)for(let c=0;c<n;c++){let l=c/n,h=o/n,u=t(l*4,h*4),f=t(l*16,h*16),p=t(l*64,h*64),g=e(l*64+.5,h*64+.5),x=(o*n+c)*3;a[x]=.8+(u-.5)*.14+(f-.5)*.16+(p-.5)*.2+(r()-.5)*.22,a[x+1]=u*.4+f*.3+g*.3,a[x+2]=g}return a})());return Tn("soil"+i,n,n,()=>(r,a)=>{let o=(Math.round(a*n)*n+Math.round(r*n))*3,c=s[o],l=s[o+2],h=Et(.55-i*.65,1.1-i*.65,s[o+1])*.85;return[St(.95*c,.74*c+l*.05,h),St(.86*c,.82*c+l*.06,h),St(.75*c,.58*c,h)]})},ud=()=>Tn("roof",64,64,()=>(i,t)=>{let e=t*4%1,n=(i*4+Math.floor(t*4)%2*.5)%1,s=.95-Et(.75,1,e)*.45-Et(.1,0,Math.min(n,1-n))*.18;return[s,s,s]});function $n(i,{glow:t=0,warm:e=[1,1,1]}={}){return i.onBeforeCompile=n=>{n.uniforms.glow={value:t},n.uniforms.warm={value:new dt(...e)},n.fragmentShader=n.fragmentShader.replace("#include <lights_lambert_pars_fragment>",`#include <lights_lambert_pars_fragment>
      uniform float glow; uniform vec3 warm;
      void RE_Through( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
        float d=dot( geometryNormal, directLight.direction );
        reflectedLight.directDiffuse += ( saturate( d ) + glow * saturate( -d ) * warm ) * directLight.color * BRDF_Lambert( material.diffuseColor );
      }
      #undef RE_Direct
      #define RE_Direct RE_Through`)},i.customProgramCacheKey=()=>"lit"+t+e,i}var Be=class{constructor(t,e,n,{from:s=0,to:r=1/0,shadow:a=!1,receive:o=!0}={}){Object.assign(this,{scene:t,geometry:e,material:n,from:s,to:r,shadow:a,receive:o,n:0,room:256,m:new Float32Array(4096),c:new Float32Array(768),at:new Float32Array(512)})}add({elements:t},e){if(this.n===this.room){let s=(r,a)=>{let o=new Float32Array(this.room*2*a);return o.set(r),o};this.m=s(this.m,16),this.c=s(this.c,3),this.at=s(this.at,2),this.room*=2}let n=this.n++;this.m.set(t,n*16),this.c[n*3]=e.r,this.c[n*3+1]=e.g,this.c[n*3+2]=e.b,this.at[n*2]=t[12],this.at[n*2+1]=t[14]}ready(){let t=this.n;return this.mesh=new us(this.geometry,this.material,Math.max(1,t)),this.mesh.setColorAt(0,new dt(1,1,1)),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.shadow,this.mesh.receiveShadow=this.receive,this.scene.add(this.mesh),this.fill(this.shadow?null:[]),this}fill(t,[e,n]=[this.from,this.to]){let{m:s,c:r,at:a,mesh:o}=this,c=o.instanceMatrix.array,l=o.instanceColor.array,h=0;for(let u=0;u<this.n;u++){if(t){let f=1/0;for(let p of t)f=Math.min(f,Math.hypot(a[u*2]-p.x,a[u*2+1]-p.z));if(f<e||f>=n)continue}c.set(s.subarray(u*16,u*16+16),h*16),l.set(r.subarray(u*3,u*3+3),h*3),h++}o.count=h,o.visible=h>0;for(let[u,f]of[[o.instanceMatrix,16],[o.instanceColor,3]])u.clearUpdateRanges(),u.addUpdateRange(0,h*f),u.needsUpdate=!0}},pa={m:new Te,p:W(0,0,0),q:new Dn,e:new zn(0,0,0,"YXZ"),s:W(1,1,1)},Oe=(i,t,e,n,s,r,a,o=a)=>pa.m.compose(pa.p.set(i,t,e),pa.q.setFromEuler(pa.e.set(n,s,r,"YXZ")),pa.s.set(a,o,a));function Lh(i,t=!1){let e=new me,n=new dt(.4,.42,.34),s=new dt(1,1,1),r=new dt(1.25,1.05,.72),a=(o,c,l,h,u,f,p=s,g=0)=>{let x=Math.cos(o),d=Math.sin(o),m=W(x*.4,1,d*.4).normalize(),_=e.p.length/3;if(t){e.vertex(W(u-d*h,g,f+x*h),m,0,0,n),e.vertex(W(u+d*h,g,f-x*h),m,0,0,n),e.vertex(W(u+x*l*.8,g+c*.95,f+d*l*.8),m,0,0,p),e.i.push(_,_+1,_+2);return}[[0,0,1],[.12,.35,1],[.42,.75,.7],[1,1,0]].forEach(([v,y,S],b)=>{let M=b?b<3?n.clone().lerp(s,.45+b*.25):p:n;e.vertex(W(u+x*l*v-d*h*S,g+c*y*(1-.12*v),f+d*l*v+x*h*S),m,0,0,M),S&&e.vertex(W(u+x*l*v+d*h*S,g+c*y*(1-.12*v),f+d*l*v-x*h*S),m,0,0,M)}),e.i.push(_,_+1,_+2,_+2,_+1,_+3,_+2,_+3,_+4,_+4,_+3,_+5,_+4,_+5,_+6)};if(t){for(let o=0;o<22;o++)a(i()*Ft,.45+i()*.55,.15+i()*.4,.026+i()*.016,(i()-.5)*.42,(i()-.5)*.42,o<4?r:s);return e.done()}for(let o=0;o<13;o++)a(i()*Ft,.45+i()*.4,.15+i()*.45,.016+i()*.012,(i()-.5)*.35,(i()-.5)*.35);for(let o=0;o<4;o++){let c=i()*Ft,l=.85+i()*.35,h=(i()-.5)*.3,u=(i()-.5)*.3,f=.12;a(c,l,f,.006,h,u,r);for(let p=0;p<5;p++)a(c+p*1.3,l*.12,.05,.012,h+Math.cos(c)*f*.9,u+Math.sin(c)*f*.9,r,l*(.72+p*.045))}for(let o=0;o<7;o++)a(i()*Ft,.16+i()*.2,.2+i()*.16,.05+i()*.03,(i()-.5)*.3,(i()-.5)*.3);return e.done()}function fd(i){let t=new me,e=new dt(.42,.44,.38),n=new dt(1,1,1);for(let s=0;s<7;s++){let r=i()*Ft,a=.55+i()*.45,o=.15+i()*.5,c=.035,l=(i()-.5)*.35,h=(i()-.5)*.35,u=Math.cos(r),f=Math.sin(r),p=W(u*.3,1,f*.3).normalize(),g=t.p.length/3;t.vertex(W(l-f*c,0,h+u*c),p,0,0,e),t.vertex(W(l+f*c,0,h-u*c),p,0,0,e),t.vertex(W(l+u*o*.4-f*c*.8,a*.6,h+f*o*.4+u*c*.8),p,0,0,n),t.vertex(W(l+u*o*.4+f*c*.8,a*.6,h+f*o*.4-u*c*.8),p,0,0,n),t.vertex(W(l+u*o,a,h+f*o),p,0,0,n),t.i.push(g,g+1,g+2,g+2,g+1,g+3,g+2,g+3,g+4)}return t.done()}var mn=(i,t,e,n=.25)=>{let s=new qi(i.map(([l,h])=>new $t(l,h))),r=new ds(s);r.rotateX(-Math.PI/2);let a=r.attributes.position,o=r.attributes.uv;for(let l=0;l<a.count;l++)o.setXY(l,a.getX(l)*n,a.getZ(l)*n);let c=new fe(r,e);return c.position.y=t,c.receiveShadow=!0,c};function Vc(i,t,e,n){let s=ln(t),r=new me,a=Ce(Math.round(s.L*100)),o=(I,E,T)=>{let[D,L]=s.at(I,E);return W(D,T,-L)},c=s.L/2,l=s.W/2;if(e==="house"){let E=N=>{let B=N/10*Math.PI;return[-Math.cos(B)*l,1.15+Math.sin(B)*Math.min(1.7,l*.62)]},T=new dt("#ffffff"),D=new me,L=[[-l,0],...Array.from({length:11},(N,B)=>E(B)),[l,0]];for(let N=0;N<L.length-1;N++)r.face([o(-c,L[N][0],L[N][1]),o(c,L[N][0],L[N][1]),o(c,L[N+1][0],L[N+1][1]),o(-c,L[N+1][0],L[N+1][1])],T);for(let N of[-c,c])for(let B=1;B<L.length-1;B++)r.face([o(N,L[0][0],0),o(N,L[B][0],L[B][1]),o(N,L[B+1][0],L[B+1][1])],T);for(let N=-c;N<=c+.01;N+=c*2/Math.round(c*2/1.5))D.tube(L.map(([B,O])=>o(N,B,O)),()=>.02,new dt("#aab3b6"),4);i.add(new fe(r.done(),n.film));let R=new fe(D.done(),n.steel);i.add(R);return}let h=r,u=e==="home",f=u?3.3:2.7,p=u?2.3:1.2,g=u?.7:.4,x=u?new dt("#e9e2d3"):new dt("#b9ab95"),d=new dt("#4c5257"),m=u?new dt("#59646e"):new dt("#8d9296");for(let I=0;I<t.length;I++){let E=t[I],T=t[(I+1)%t.length],D=Math.hypot(T[0]-E[0],T[1]-E[1]);Gn(t)>0||([E,T]=[T,E]);let R=B=>W(St(E[0],T[0],B),0,-St(E[1],T[1],B)),N=W(- -(T[1]-E[1]),0,T[0]-E[0]).normalize();r.face([R(0),R(1),R(1).setY(f),R(0).setY(f)],x);for(let B=0;B<Math.floor(D/3);B++){let O=(B+.5)/Math.floor(D/3),V=.85/D,P=B===0&&I%3===0,U=P?.1:.9,k=2.1,z=N.clone().multiplyScalar(.03);if(r.face([R(O-V).setY(U).add(z),R(O+V).setY(U).add(z),R(O+V).setY(k).add(z),R(O-V).setY(k).add(z)],d),n.trim){let Z=.05/D,q=z.clone().multiplyScalar(1.8),H=(j,rt,J,$)=>h.face([R(O+j).setY(J).add(q),R(O+rt).setY(J).add(q),R(O+rt).setY($).add(q),R(O+j).setY($).add(q)],n.trim);H(-V-Z,-V+Z,U,k+.05),H(V-Z,V+Z,U,k+.05),H(-Z*.7,Z*.7,U,k),H(-V,V,k-.05,k+.05),H(-V-Z,V+Z,U-.05,U+.05)}}}let _=c+g,v=l+g,y=u?Math.max(.4,c-l):_,S=new me,b=f-.05,M=f+p,w=(I,E,T)=>o(I,E,T);S.face([w(-_,-v,b),w(_,-v,b),w(y,0,M),w(-y,0,M)],m,.8),S.face([w(_,v,b),w(-_,v,b),w(-y,0,M),w(y,0,M)],m,.8),S.face([w(_,-v,b),w(_,v,b),w(y,0,M)],m,.8),S.face([w(-_,v,b),w(-_,-v,b),w(-y,0,M)],m,.8);for(let[I,E]of[[r,n.plain],[S,n.roof]]){let T=new fe(I.done(),E);T.castShadow=T.receiveShadow=!0,i.add(T)}}var Gn=i=>i.reduce((t,[e,n],s)=>{let[r,a]=i[(s+1)%i.length];return t+e*a-r*n},0)/2;function dd(i,t,e,n=190,s=1){let r=new me,a=je(64,21),o=720,c=new dt(t),l=c.clone().lerp(new dt("#ffffff"),.12),h=f=>{let p=f*64/o;return(2+5*Math.pow(a(p,1.5),1.6)+2.6*a(p*4,4.5)+1.6*a(p*11.25,7.5))*s},u=(f,p,g)=>W(e.x+Math.cos(f/o*Ft)*g,p,e.z+Math.sin(f/o*Ft)*g);for(let f=0;f<o;f++){let p=r.p.length/3,g=W(0,1,0);r.vertex(u(f,-1,n),g,0,0,c),r.vertex(u(f+1,-1,n),g,0,0,c),r.vertex(u(f+1,h((f+1)%o),n),g,0,0,l),r.vertex(u(f,h(f),n),g,0,0,l),r.i.push(p,p+1,p+2,p,p+2,p+3)}i.add(new fe(r.done(),new ei({vertexColors:!0,side:be,fog:!1})))}var Dh=`uniform vec3 top,low,sun,warm;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    vec3 heaven(vec3 v){float y=max(v.y,0.);vec3 c=mix(low,top,pow(smoothstep(0.,.75,y),.62));
      vec2 p=v.xz/(y+.22)*1.5;float q=n(p)*.5+n(p*2.1+4.)*.27+n(p*4.3+9.)*.15+n(p*9.+2.)*.08;c=mix(c,vec3(1.),smoothstep(.50,.78,q)*.62*smoothstep(.02,.22,y));
      float s=max(dot(v,sun),0.);c+=warm*(pow(s,900.)*6.+pow(s,40.)*.22+pow(s,6.)*.08);
      return c;}`,pd=(i,t,e,n)=>new fe(new Je().copy(Jx()),new kn({side:be,depthWrite:!1,fog:!1,uniforms:{top:{value:new dt(i)},low:{value:new dt(t)},sun:{value:e},warm:{value:new dt(n)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;
${Dh}
    void main(){vec3 c=heaven(normalize(d));
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));function Jx(){let i=new me,t=new dt(1,1,1);for(let e=0;e<=12;e++)for(let n=0;n<=24;n++){let s=e/12*Math.PI,r=n/24*Ft,a=W(Math.sin(s)*Math.cos(r),Math.cos(s),Math.sin(s)*Math.sin(r)).multiplyScalar(400);i.vertex(a,a,0,0,t)}for(let e=0;e<12;e++)for(let n=0;n<24;n++){let s=e*25+n,r=s+25;i.i.push(s,r,s+1,r,r+1,s+1)}return i.done()}function md(i){let t=23.4*Math.sin((i*30.4-96)/365*Ft)*Math.PI/180,e=36.3*Math.PI/180,n=-28*Math.PI/180,s=Math.sin(e)*Math.sin(t)+Math.cos(e)*Math.cos(t)*Math.cos(n),r=-Math.cos(t)*Math.sin(n),a=Math.cos(e)*Math.sin(t)-Math.sin(e)*Math.cos(t)*Math.cos(n);return W(r,s,-a).normalize()}var ya={};nl(ya,{airs:()=>s_,grow:()=>_a,months:()=>i_,stageAt:()=>xa,stands:()=>a_});var Gc=()=>Tn("leaf",256,256,()=>(i,t)=>{let e=Gc.g??(Gc.g=je(32,5)),n=Math.abs(i-.5)*2,s=t-Math.pow(n,1.25)*.46+.06,r=(s*6.2%1+1)%1,a=Math.min(r,1-r)/6.2,o=Et(.03,.006,n),c=Et(.01,.002,a)*Et(1.05,.5,n)*.75,l=(s*31%1+1)%1,h=Et(.12,.02,Math.min(l,1-l))*.1,u=(e(i*31,t*31)-.5)*.09+(e(i*7,t*7)-.5)*.16,f=.05*Math.cos(r*Ft),p=.8+u-f*.8+h*.4+Math.max(o,c)*.17;return[p+Math.max(o,c)*.06,p+.01,p-.03]},!1),$x=()=>{let i=je(32,9);return Tn("bark",128,256,()=>(t,e)=>{let n=i(t*16,e*6)*.5+i(t*32,e*16)*.3+i(t*8,e*32)*.2,s=.55+n*.6-Et(.62,.72,i(t*16+7,e*5))*.28;return[s,s*.97,s*.93]})};function _d(i,t){let e=new me,n=new dt(1,1,1),s=W(0,1,0),r=i.length,a=[e.vertex(W(0,-t*.4,-.42),s,.5,.42,n)];i.forEach(([o,c])=>a.push(e.vertex(W(o,t*(o*o*2.2+Math.abs(c+.45)*.25),-c),W(-o*t*3,1,0).normalize(),.5+o*.94,c*.96+.02,n)));for(let o=0;o<r;o++)e.i.push(a[0],a[1+o],a[1+(o+1)%r]);return e.done()}var Nh=i=>Array.from({length:i},(t,e)=>{let n=e/i*Ft,s=Math.exp(-Math.pow(Math.min(n,Ft-n)/.36,2)),r=.52*(1-.44*s-.03*Math.cos(n*2)+.035*Math.exp(-Math.pow((n-Math.PI)/.3,2)));return[-Math.sin(n)*r,.49-Math.cos(n)*r]}),Kx=()=>_d(Nh(14),.22);function Qx(){let i=new me,t=26,e=new dt(1,1,1),n=Nh(t),s=(o,c,l,h)=>.22*(o*o*2.2+Math.abs(c-.45)*.25)*h+.018*Math.sin(l*7)*h*h-.09*(1-h)*.6,r=[],a=i.vertex(W(0,-.055,-.42),W(0,1,0),.5,.42,e);for(let o of[.55,1])n.forEach(([c,l],h)=>{let u=c*o,f=St(.42,l,o);r.push(i.vertex(W(u,s(u,f,h/t*Ft,o),-f),W(-u*.66,1,(f-.45)*.2).normalize(),.5+u*.94,f*.96+.02,e))});for(let o=0;o<t;o++){let c=(o+1)%t;i.i.push(a,r[o],r[c],r[o],r[t+o],r[t+c],r[o],r[t+c],r[c])}return i.done()}var jx=()=>_d(Nh(8),.2);function gd(i,t){let e=new me,n=[],s=new dt(1,1,1),r=new dt(.62,.6,.56);for(let l=0;l<=t;l++){let h=l/t*Math.PI,u=Math.sin(h)*.5,f=-.64+Math.cos(h)*.64;for(let p=0;p<=i;p++){let g=p/i*Ft,x=W(Math.cos(g)*Math.sin(h),Math.cos(h)*.8,Math.sin(g)*Math.sin(h)).normalize();n.push(e.vertex(W(Math.cos(g)*u,f,Math.sin(g)*u),x,p/i,l/t,l===t?r:s))}}for(let l=0;l<t;l++)for(let h=0;h<i;h++){let u=n[l*(i+1)+h],f=n[(l+1)*(i+1)+h];e.i.push(u,u+1,f,f,u+1,f+1)}let a=new dt(.55,.52,.36),o=W(0,1,0),c=e.p.length/3;return[[.035,-.02,0],[-.035,-.02,.03],[0,-.02,-.035],[0,1.25,0]].forEach(([l,h,u])=>e.vertex(W(l,h,u),o,0,0,a)),e.i.push(c,c+3,c+1,c+1,c+3,c+2,c+2,c+3,c),e.done()}function xd(i=!0){let t=new me,e=new dt("#fffdf2"),n=new dt("#f0e6bd"),s=new dt("#e2b43a"),r=W(0,-1,0);for(let a=0;a<6;a++){let o=a/6*Ft,c=(h,u,f)=>W(Math.cos(o+u)*h,f,Math.sin(o+u)*h),l=t.p.length/3;[[.05,0,0,n],[.34,-.46,-.1,e],[.5,-.26,-.18,e],[.5,.26,-.18,e],[.34,.46,-.1,e]].forEach(([h,u,f,p])=>t.vertex(c(h,u,f),r,0,0,p)),t.i.push(l,l+1,l+2,l,l+2,l+3,l,l+3,l+4)}for(let a=0;i&&a<14;a++){let o=a*2.4,c=.09+.09*(a%3)/2,l=W(Math.cos(o)*c,-.16,Math.sin(o)*c),h=.022,u=t.p.length/3;[[h,0,0],[-h,0,h],[-h,0,-h],[0,-h*2,0]].forEach(([f,p,g])=>t.vertex(W(l.x+f,l.y+p,l.z+g),r,0,0,s)),t.i.push(u,u+1,u+3,u+1,u+2,u+3,u+2,u,u+3)}return t.done()}var He=1.82,ga=[{leaf:0,grass:["#8f8a55","#b5a874",9,.1],soil:.12,floor:"#d6c8b2",dim:1},{leaf:34,size:.095,hue:["#97bd5c","#c0d888"],glow:1.15,grass:["#6b8f4a","#98b56c",24,.17],soil:.72,floor:"#cfcdb2",dim:.95},{leaf:86,size:.18,hue:["#5a8f43","#8fb863"],glow:1,grass:["#5c8a44","#88ac60",24,.2],soil:.8,floor:"#c9cbae",dim:.66,flower:9},{leaf:100,size:.2,hue:["#42743a","#6f9c50"],glow:.85,grass:["#517c3f","#7a9c57",22,.18],soil:.75,floor:"#c2c5a8",dim:.55,fruit:11,ripe:0},{leaf:62,size:.2,hue:["#8c9c58","#d6c076"],glow:1,grass:["#6b8238","#a09f56",16,.15],soil:.5,floor:"#d1c8ab",dim:.72,fruit:12,ripe:1}];function t_(i,t,e,n,s,r,a={}){let o=a.age==="old",c=a.age==="young",l=o?1.45:c?.5:1,h=Math.min(1,2200/Math.abs(Gn(t)));h<1&&(e={...e,leaf:e.leaf*h,size:e.size/Math.sqrt(h),fruit:e.fruit&&e.fruit*h,flower:e.flower&&e.flower*h,grass:e.grass&&e.grass.map((J,$)=>$===2?J*h:J)});let u=ln(t),f=Ce(71+Math.round(u.L*10)),p=Math.max(1,Math.round(u.W/5)),g=u.W/p,x=Math.max(1,Math.round(u.L/6)),d=u.L/x,m=(J,$,tt=0)=>{let[K,ct]=u.at(J,$);return cn(t,K,ct)&&(!tt||Fn(t,K,ct)>tt)},_=(J,$)=>{let[tt,K]=u.at(J,$);return[tt,-K]},v=new dt(o?"#80776f":"#8f8276"),y=new dt(o?"#8d827a":"#a39587"),S=-u.a,b=[],M=new dt(e.ripe?"#8a7a52":"#8ea562"),w=(J,$)=>{let tt=Ce(J),K=new me,ct=[],lt=d/2+.15,ft=tt()*6;for(let yt=0;yt<=9;yt++)ct.push(W(.05*Math.sin(yt*.9+ft),-.05+yt*(He-.1)/9,.05*Math.cos(yt*.7+ft)));let ht=yt=>v.clone().lerp(y,yt);K.tube(ct,yt=>l*(.085-.022*yt+.05*Math.exp(-yt*9)),ht(.05),$?9:6,2);let pt=[];for(let yt of[-1,1]){let Ut=[];for(let Rt=0;Rt<=8;Rt++){let wt=Rt/8;Ut.push(W(yt*lt*wt+ct[9].x*(1-wt),He-.13+.15*Et(0,.25,wt)+.015*Math.sin(Rt*2.1+ft),ct[9].z*(1-wt)+.05*Math.sin(Rt*1.3+yt+ft)))}K.tube(Ut,Rt=>l*(.052-.026*Rt),ht(.12),$?7:5,2);let Dt=$?9:7;for(let Rt=0;Rt<Dt;Rt++)for(let wt of[-1,1]){if(n.pruned&&(Rt*2+(wt>0))%5===4||c&&(Rt+(wt>0))%2)continue;let Vt=(Rt+.35+tt()*.3)/Dt,Wt=Ut[Math.round(Vt*8)].clone(),G=(n.pruned?.84+tt()*.14:.92+tt()*.25)*g/2,oe=[],Xt=$?7:4,Kt=tt()*6,bt=(tt()-.5)*(n.pruned?.25:.9);Wt.x=yt*lt*Vt;for(let ne=0;ne<=Xt;ne++){let Gt=ne/Xt;oe.push(W(Wt.x+bt*Gt*Gt+.025*Math.sin(ne*1.4+Kt),He+.02+.05*Et(0,.3,Gt)-(n.pruned?0:.16*Gt*Gt*tt())+.02*Math.sin(ne*2+Kt),Wt.z+wt*G*Gt))}if(K.tube(oe,ne=>.0112-.006*ne,ne=>ht(.45+.55*ne),$?5:3,1),pt.push(oe),$&&e.leaf)for(let ne=1;ne<=Xt;ne++)for(let Gt of[-1,1]){let Jt=oe[ne],F=(e.size<.12?.3:.36)*(.6+tt()*.6),A=Gt*(.1+tt()*.16),nt=(tt()-.5)*.3;K.tube([Jt,W(Jt.x+A*.4,Jt.y+F*.6,Jt.z+nt*.4),W(Jt.x+A,Jt.y+F,Jt.z+nt)],[.006,.0045,.002],M,3,1)}if($&&!e.leaf)for(let ne=1;ne<=Xt*2;ne++){let Gt=ne/(Xt*2),Jt=oe[Math.floor(Gt*Xt)].clone().lerp(oe[Math.min(Xt,Math.floor(Gt*Xt)+1)],Gt*Xt%1);K.tube([Jt,W(Jt.x+(ne%2?.016:-.016),Jt.y+.018,Jt.z)],[.009,.003],y,4,1)}}if(!n.pruned&&!e.leaf&&($||o))for(let Rt=0;Rt<(o?$?40:16:c?2:5);Rt++){let wt=Ut[Math.min(8,1+Rt%6+Math.floor(tt()*2))].clone(),Vt=[wt.clone()],Wt=.5+tt()*.6,G=(tt()-.5)*.8,oe=(tt()-.5)*.9;if(o){wt.z+=(tt()-.5)*g*.8,Vt[0]=wt.clone();let Xt=tt()*Ft,Kt=.6+tt()*1.3,bt=.06+tt()*tt()*.62,ne=tt()*6,Gt=$?9:5;for(let Jt=1;Jt<=Gt;Jt++){let F=Jt/Gt;Vt.push(W(wt.x+Math.cos(Xt+F*(ne-3)*.3)*Kt*F+.06*Math.sin(F*5+ne),wt.y+bt*Math.sin(F*2.7)+.035*Math.sin(F*7+ne),wt.z+Math.sin(Xt+F*(ne-3)*.3)*Kt*F+.06*Math.cos(F*5+ne)))}}else for(let Xt=1;Xt<=4;Xt++)Vt.push(W(wt.x+G*Xt*Xt/16,wt.y+Wt*Xt/4,wt.z+oe*Xt*Xt/16));K.tube(Vt,Xt=>(o?.0125:.01)-(o?.008:.005)*Xt,ht(.8),4,1)}}return K.done()},I=[1,2,3].map(J=>[...r?[new Be(i,w(J*13,!0),s.bark,{to:9,shadow:!0})]:[],new Be(i,w(J*13,!1),s.bark,{from:r?9:0})]),E=[],T=new dt(1,1,1);for(let J=0;J<p;J++)for(let $=0;$<x;$++){let tt=-u.L/2+($+.5)*d,K=-u.W/2+(J+.5)*g;if(!m(tt,K,.6))continue;let[ct,lt]=_(tt,K),ft=I[Math.floor(f()*3)],ht=Oe(ct,0,lt,0,-S+(f()<.5?Math.PI:0),0,1);E.push([ct,lt]),ft.forEach(pt=>pt.add(ht,T.clone().multiplyScalar(.86+f()*.22)))}b.push(...I.flat());let D=new me,L=new dt(a.post||"#c3c9cb"),R=new dt(a.lean?"#8b9195":"#c3c9cb"),N=[],B=(J,$)=>N.push(J.x,J.y,J.z,$.x,$.y,$.z),O=(J,$,tt)=>D.tube([W(J,-.1,$),W(J,He,$)],[tt,tt],L,6);for(let J=0;J<p;J++)for(let $=0;$<=x;$++){let tt=-u.L/2+$*d,K=-u.W/2+(J+.5)*g;if(m(tt,K,.5)){let[ct,lt]=_(tt,K);O(ct,lt,.021)}}t.forEach(([J,$],tt)=>{let[K,ct]=t[(tt+1)%t.length],lt=Math.max(1,Math.round(Math.hypot(K-J,ct-$)/3));if(D.tube([W(J,He,-$),W(K,He,-ct)],[.024,.024],R,6),!a.lean){for(let yt=0;yt<lt;yt++)O(St(J,K,yt/lt),-St($,ct,yt/lt),.024);return}let ft=Math.hypot(K-J,ct-$)||1,ht=Gn(t)>0?1:-1,pt=[(ct-$)/ft*ht,-(K-J)/ft*ht];for(let yt=0;yt<lt;yt++){let Ut=St(J,K,(yt+.5)/lt),Dt=St($,ct,(yt+.5)/lt);D.tube([W(Ut-pt[0]*1,-.1,-(Dt-pt[1]*1)),W(Ut+pt[0]*.06,He+.06,-(Dt+pt[1]*.06))],[.036,.036],R,8),B(W(Ut,He,-Dt),W(Ut+pt[0]*.55,0,-(Dt+pt[1]*.55)))}});let V=(J,$,tt,K)=>{let ct=null;for(let lt=J;lt<=$+1e-6;lt+=tt){let ft=lt<$&&K(lt);ft&&ct===null&&(ct=lt),!ft&&ct!==null&&(V.out(ct,lt-tt),ct=null)}ct!==null&&V.out(ct,$)},P=(J,$)=>{V.out=(tt,K)=>{for(let ct=tt;ct<K-.01;ct+=3){let lt=Math.min(K,ct+3),[ft,ht]=$?_(ct,J):_(J,ct),[pt,yt]=$?_(lt,J):_(J,lt);B(W(ft,He+.015,ht),W(pt,He+.015,yt))}},$?V(-u.L/2,u.L/2,.5,tt=>m(tt,J)):V(-u.W/2,u.W/2,.5,tt=>m(J,tt))};for(let J=-u.W/2+.3;J<u.W/2;J+=.6)P(J,!0);for(let J=-u.L/2+d/2;J<u.L/2;J+=d/2)P(J,!1);let U=new fe(D.done(),s.steel);U.castShadow=!0,i.add(U);let k=new Je;k.setAttribute("position",new Ve(new Float32Array(N),3)),i.add(new fi(k,s.wire)),a.net&&e_(i,t,a.net,s,f);let z=u.L*u.W,Z=(J,$)=>{for(let tt=0;tt<J*z;tt++){let K=(f()-.5)*u.L,ct=(f()-.5)*u.W;m(K,ct)&&$(..._(K,ct),ct)}},q=new dt(1,1,1),H=He+.03,j=r?5:0;if(e.leaf){let J=new Be(i,s.leafClose,s.leaf(e),{to:1.9}),$=new Be(i,s.leafNear,s.leaf(e),{from:1.9,to:j,shadow:!0}),tt=new Be(i,s.leafFar,s.leaf(e),{from:j,to:r?14:0}),K=new Be(i,s.leafFar,s.leaf(e),{from:r?14:0,shadow:!r}),ct=()=>n.sick&&f()<.3?vt("#a07a42","#cfae58",f()):vt(e.hue[0],e.hue[1],Math.pow(f(),1.3)).multiplyScalar(.88+f()*.24),lt=e.size<.12,ft=(pt,yt,Ut,Dt)=>Oe(pt,H+Dt,yt,(f()-.5)*(lt?1.6:1)+.12,f()*Ft,(f()-.5)*(lt?1.4:.9),Ut);r&&Z(e.leaf,(pt,yt)=>{let Ut=ft(pt,yt,e.size*(.72+f()*.5),(lt?.02:.04)+Math.pow(f(),1.7)*(lt?.34:.42)),Dt=ct();$.add(Ut,Dt),J.add(Ut,Dt)});let ht=lt?1.7:2.1;r&&Z(e.leaf/(ht*ht)*1.05,(pt,yt)=>tt.add(ft(pt,yt,e.size*ht*(.8+f()*.4),.05+f()*.32),ct())),Z(e.leaf/(ht*ht*3)*1.1,(pt,yt)=>K.add(ft(pt,yt,e.size*ht*1.73*(.8+f()*.4),.05+f()*.32),ct())),t.forEach(([pt,yt],Ut)=>{let[Dt,Rt]=t[(Ut+1)%t.length],wt=Math.hypot(Dt-pt,Rt-yt);for(let Vt=0;Vt<wt*e.leaf*.16;Vt++){let Wt=f(),G=f()*.55,oe=St(pt,Dt,Wt)+(Rt-yt)/wt*G,Xt=-(St(yt,Rt,Wt)-(Dt-pt)/wt*G),Kt=ft(oe,Xt,e.size*(.8+f()*.5),.25-G*.9+f()*.2),bt=ct();(r?$:K).add(Kt,bt),r&&(J.add(Kt,bt),tt.add(Kt,bt),f()<.4&&K.add(Kt,bt))}}),K.back=!0,b.push(J,$,tt,K)}let rt=(J,$)=>!r||r.every(tt=>Math.hypot(tt.x-J,tt.z-$)>.75);if(e.fruit&&r){let J=new Be(i,s.fruitNear,s.fruit,{to:5.5,shadow:!0}),$=new Be(i,s.fruitFar,s.fruit,{from:5.5,to:15}),tt=e.ripe?["#87714f","#a68d66"]:["#8a9458","#a59c6e"],K=e.ripe?.058:.04,ct=n.reaped?.3:1;Z(e.fruit/2.2*ct,(lt,ft)=>{if(!rt(lt,ft))return;let ht=1+Math.floor(f()*3.4);for(let pt=0;pt<ht;pt++){let yt=K*(.88+f()*.24),Ut=Oe(lt+(f()-.5)*.13,He-.02-f()*.13,ft+(f()-.5)*.13,(f()-.5)*.5,f()*Ft,(f()-.5)*.5,yt,yt*1.02),Dt=vt(...tt,f());J.add(Ut,Dt),pt%2===0&&$.add(Ut,Dt)}}),b.push(J,$)}if(e.flower&&r){let J=new Be(i,s.flowerShape,s.flower,{to:6}),$=new Be(i,s.flowerFar,s.flower,{from:6,to:18});Z(e.flower,(tt,K)=>{if(rt(tt,K)){let ct=Oe(tt,He-.03-f()*.11,K,(f()-.5)*.8,f()*Ft,(f()-.5)*.8,.068+f()*.018);J.add(ct,q),f()<.5&&$.add(ct,q)}}),b.push(J,$)}if(r){let[J,$,tt,K]=e.grass,ct=new Be(i,s.tuft,s.grass,{to:7}),lt=new Be(i,s.tuft,s.grass,{from:7,to:18});if(Z(tt,(ft,ht)=>ct.add(Oe(ft,-.01,ht,0,f()*Ft,0,K*(.7+f()*.7),K*(.6+f()*.8)),vt(J,$,f()))),Z(tt/7,(ft,ht)=>lt.add(Oe(ft,-.01,ht,0,f()*Ft,0,K*1.9*(.7+f()*.6),K*(.7+f()*.6)),vt(J,$,f()))),b.push(ct,lt),n.weedy){let ft=!e.leaf||e.ripe,[ht,pt]=ft?["#8d9a56","#c4b27c"]:["#5f9440","#9cc263"],yt=ft?.62:.92,Ut=new Be(i,s.weed,s.grass,{to:8,shadow:!0}),Dt=new Be(i,s.weedFar,s.grass,{from:8,to:24}),Rt=je(32,33),wt=(Vt,Wt)=>.55+.7*Et(.3,.7,Rt(Vt*.35+40,Wt*.35+40));Z(9,(Vt,Wt)=>{let G=wt(Vt,Wt);f()<G&&r.every(oe=>Math.hypot(oe.x-Vt,oe.z-Wt)>.55)&&Ut.add(Oe(Vt,-.02,Wt,0,f()*Ft,0,yt*(.55+f()*.35),yt*(.45+G*.45)*(.75+f()*.5)),vt(ht,pt,Math.pow(f(),1.2)))}),Z(3,(Vt,Wt)=>{let G=wt(Vt,Wt);f()<G&&Dt.add(Oe(Vt,-.02,Wt,0,f()*Ft,0,yt*(.95+f()*.6),yt*(.45+G*.45)*(.75+f()*.5)),vt(ht,pt,Math.pow(f(),1.2)))}),b.push(Ut,Dt)}if(n.wet){let ft=new me,ht=new dt(1,1,1);for(let yt=0;yt<z*.05;yt++){let Ut=(f()-.5)*u.L,Dt=(f()-.5)*u.W,Rt=.35+f()*f()*1.5;if(!m(Ut,Dt,Rt+.3))continue;let[wt,Vt]=_(Ut,Dt),Wt=18,G=ft.vertex(W(wt,.012,Vt),W(0,1,0),0,0,ht),oe=f()*9;for(let Xt=0;Xt<Wt;Xt++){let Kt=Xt/Wt*Ft,bt=Rt*(1+.22*Math.sin(Kt*2+oe)+.13*Math.sin(Kt*3+oe*2)+.07*Math.sin(Kt*7+oe));ft.vertex(W(wt+Math.cos(Kt)*bt*1.35,.012,Vt+Math.sin(Kt)*bt),W(0,1,0),0,0,ht)}for(let Xt=0;Xt<Wt;Xt++)ft.i.push(G,G+1+(Xt+1)%Wt,G+1+Xt)}let pt=new fe(ft.done(),s.water);pt.renderOrder=1,i.add(pt)}if(!e.leaf||e.ripe){let ft=new Be(i,s.leafFar,s.litter,{to:12});Z(e.leaf?3:o?30:c?1.2:7,(ht,pt)=>ft.add(Oe(ht,.012+f()*.02,pt,(f()-.5)*.5,f()*Ft,(f()-.5)*.6,(o?.16:.1)+f()*.08),vt(...o?["#a8947f","#d6c4ad"]:["#94785a","#c2a883"],f()))),b.push(ft)}if(n.cuttings){let ft=new me;for(let pt=0;pt<z*.55;pt++){let yt=(f()-.5)*u.L,Ut=(f()-.5)*u.W;if(!m(yt,Ut,.4))continue;let[Dt,Rt]=_(yt,Ut),wt=f()*Ft,Vt=.5+f()*1.1,Wt=[];for(let G=0;G<=4;G++){let oe=G/4-.5;Wt.push(W(Dt+Math.cos(wt)*Vt*oe+.05*Math.sin(G*2+pt),.03+.05*f(),Rt+Math.sin(wt)*Vt*oe+.05*Math.cos(G*2+pt)))}ft.tube(Wt,G=>.011-.005*G,v.clone().lerp(y,f()),4)}let ht=new fe(ft.done(),s.bark);ht.castShadow=ht.receiveShadow=!0,i.add(ht)}e.ripe&&n.reaped&&n_(i,s,r,_,u,f)}return b.forEach(J=>J.ready()),{box:u,group:b,trunks:E,wide:g,long:d,rows:p}}function e_(i,t,{color:e="#2a66b0",rolled:n=[],down:s=[],full:r=[]},a,o){let c=new me,l=new me;if(t.forEach(([h,u],f)=>{let[p,g]=t[(f+1)%t.length],x=Math.hypot(p-h,g-u),d=Math.max(2,Math.round(x/.45)),m=(y,S,b=0)=>W(St(h,p,y)+(g-u)/x*b,S,-(St(u,g,y)-(p-h)/x*b)),_=o()*9,v=y=>.07*Math.abs(Math.sin(y*x/3*Math.PI))+.03*Math.sin(y*x*1.7+_);if(n.includes(f)){c.tube(Array.from({length:d+1},(y,S)=>m(S/d,He+.14-v(S/d)*1.4,.05*Math.sin(S*1.3+_))),y=>.09+.05*Math.abs(Math.sin(y*x*1.1+_))+.03*Math.sin(y*x*3.1),y=>vt(e,"#0f3566",.25+.35*Math.sin(y*x*2.3+_)),7);for(let y=0;y<d;y++)if(o()<.45){let S=y/d,b=(y+1)/d,M=.1+o()*.22;l.face([m(S,He+.1,.02),m(b,He+.1,.02),m(b,He-M*.6,.04),m(S,He-M,.04)],vt(e,"#7fb0e0",o()*.4))}}if(s.includes(f)&&c.tube(Array.from({length:d+1},(y,S)=>{let b=S/d;return m(b,He-.62+.13*Math.sin(b*x*.9+_)+.05*Math.sin(b*x*2.7),.05)}),y=>.022+.014*Math.sin(y*x*2.1+_),vt(e,"#143a66",.4),5),s.includes(f))for(let y=0;y<d;y++){let S=y/d,b=(y+1)/d,M=w=>He-.62+.13*Math.sin(w*x*.9+_)+.05*Math.sin(w*x*2.7);for(let[w,I]of[[0,.5],[.5,1]])l.face([m(S,St(He+.05-v(S),M(S),I),.04+.03*Math.sin(y)),m(b,St(He+.05-v(b),M(b),I),.04+.03*Math.sin(y+1)),m(b,St(He+.05-v(b),M(b),w),.03),m(S,St(He+.05-v(S),M(S),w),.03)],vt(e,"#6fa3d8",o()*.35))}if(r.includes(f)){for(let y=0;y<d;y++){let S=y/d,b=(y+1)/d,M=w=>.05+.05*Math.sin(w*x*1.3+_);for(let[w,I]of[[0,.34],[.34,.67],[.67,1]])l.face([m(S,St(He+.05-v(S),.12,I),M(S)*(1+I)),m(b,St(He+.05-v(b),.12,I),M(b)*(1+I)),m(b,St(He+.05-v(b),.12,w),M(b)*(1+w)),m(S,St(He+.05-v(S),.12,w),M(S)*(1+w))],vt(e,"#6fa3d8",o()*.35))}c.tube(Array.from({length:d+1},(y,S)=>m(S/d,.11,.12)),()=>.02,vt(e,"#143a66",.4),4)}}),c.i.length){let h=new fe(c.done(),a.plain);h.castShadow=!0,i.add(h)}if(l.i.length){let h=new fe(l.done(),new Ae({vertexColors:!0,side:be,transparent:!0,opacity:.5,depthWrite:!1}));h.renderOrder=3,i.add(h)}}function n_(i,t,e,n,s,r){let a=new me,o=new dt("#e0ac1f"),c=new Be(i,t.fruitNear,t.fruit,{}),l=e.reduce((u,f)=>Math.hypot(f.x,f.z)<Math.hypot(u.x,u.z)?f:u);for(let[u,f,p]of[[1.5,-1.4,.2],[2.15,-1.1,-.15],[1.75,-2,1.3]]){let g=W(l.x+u,0,l.z+f),x=.26,d=.18,m=.3,_=(y,S,b)=>W(g.x+y*Math.cos(p)+b*Math.sin(p),S,g.z-y*Math.sin(p)+b*Math.cos(p)),v=(y,S,b,M,w,I)=>{let E=(T,D,L)=>_(T,D,L);a.face([E(y,b,I),E(S,b,I),E(S,M,I),E(y,M,I)],o),a.face([E(S,b,w),E(y,b,w),E(y,M,w),E(S,M,w)],o),a.face([E(S,b,I),E(S,b,w),E(S,M,w),E(S,M,I)],o),a.face([E(y,b,w),E(y,b,I),E(y,M,I),E(y,M,w)],o),a.face([E(y,M,I),E(S,M,I),E(S,M,w),E(y,M,w)],o)};v(-x,x,.02,.04,-d,d);for(let y=0;y<4;y++){let S=.04+y*m/4+.01,b=S+m/4-.02;v(-x,x,S,b,-d,-d+.015),v(-x,x,S,b,d-.015,d),v(-x,-x+.015,S,b,-d,d),v(x-.015,x,S,b,-d,d)}for(let y of[-x,x-.02])for(let S of[-d,d-.02])v(y,y+.02,.02,m+.05,S,S+.02);for(let y=0;y<70;y++){let S=_((r()-.5)*x*1.75,.2+r()*.12,(r()-.5)*d*1.7);c.add(Oe(S.x,S.y+.05,S.z,r()*3,r()*Ft,r()*3,.056),vt("#87714f","#a68d66",r()))}}let h=new fe(a.done(),t.plain);h.castShadow=h.receiveShadow=!0,i.add(h),c.ready()}var i_=[1,4,5,8,11],s_=[0,1,2,3,4],xa=i=>i===4?1:i===5?2:i>5&&i<10?3:i===10||i===11?4:0,r_=i=>{if(i.leafNear)return;let t=$x(),e=Gc(),n=new Map;Object.assign(i,{bark:$n(new Ae({map:t,vertexColors:!0})),leaf:s=>(n.has(s.glow)||n.set(s.glow,$n(new Ae({map:e,vertexColors:!0,side:be}),{glow:s.glow,warm:[1.35,1.4,.75]})),n.get(s.glow)),leafClose:Qx(),leafNear:Kx(),leafFar:jx(),fruitNear:gd(8,5),fruitFar:gd(4,2),flowerShape:xd(),flowerFar:xd(!1),fruit:$n(new Ae({vertexColors:!0}),{glow:.35}),flower:$n(new Ae({vertexColors:!0,side:be}),{glow:.8}),litter:new Ae({vertexColors:!0,side:be,map:e})})};function _a(i,t,{stage:e,state:n,kit:s,focus:r,own:a}){r_(s);let o=a?.age&&(!ga[e].leaf||ga[e].ripe)?{...ga[e],...a.age==="old"?{floor:"#e0b893",soil:0}:{soil:.35}}:ga[e],c=n.dry?{...o,floor:"#"+vt(o.floor,"#efe2c8",.75).getHexString(),soil:o.soil*.5,grass:[...o.grass.slice(0,2).map(h=>"#"+vt(h,"#c9b67c",.6).getHexString()),o.grass[2]*.6,o.grass[3]*.8]}:n.wet?{...o,floor:"#"+vt(o.floor,"#5a4a3a",.45).getHexString()}:o,l=r?mn(t,0,s.soil(c.soil,c.floor),.5):mn(t,-.01,s.soil(c.soil,c.floor),.32);return o!==ga[e]&&a.age==="old"&&l.material.color.set(n.wet?"#6a6260":"#918883"),i.add(l),t_(i,t,c,n,s,r,a)}function a_(i,t){let e=ln(i),n=Math.max(1,Math.round(e.W/5)),s=e.W/n,r=Math.max(1,Math.round(e.L/3)),a=[-e.L/2-2.6,...Array.from({length:r},(l,h)=>-e.L/2+(h+.5)*e.L/r),e.L/2+2.6],o=[-e.W/2-2.6,...n>1?Array.from({length:n-1},(l,h)=>-e.W/2+(h+1)*s):[s*.32],e.W/2+2.6],c=a.map(l=>o.map((h,u)=>{let[f,p]=e.at(l,h),g=e.at(l,h+(u&&u<o.length-1?.55:0));return t(f,p)?null:{x:g[0],z:-g[1],y:0,within:cn(i,f,p)}}));return c.forEach((l,h)=>l.forEach((u,f)=>{u&&(u.links=[[1,0],[-1,0],[0,1],[0,-1]].map(([p,g])=>c[h+p]?.[f+g]).filter(Boolean))})),{box:e,grid:c,pitch:l=>l?.12:.04}}var Wc={};nl(Wc,{airs:()=>l_,grow:()=>wa,land:()=>u_,months:()=>c_,stands:()=>p_});var vs=new dt(1,1,1),si=(i,[t,e],n=1)=>vt(t,e,Math.pow(i(),n));function ri(i,t,e,n,s,r,a,o,c,l,h){let u=Math.cos(t),f=Math.sin(t),p=W(u*.45,1,f*.45).normalize(),g=i.p.length/3;for(let x=0;x<h;x++){let d=x/h,m=n*Math.pow(d,1.7),_=e*(d-o*d*d*d),v=s*(1-d*d*.75),y=c.clone().lerp(l,Et(0,.75,d));i.vertex(W(r+u*m-f*v,_,a+f*m+u*v),p,0,0,y),i.vertex(W(r+u*m+f*v,_,a+f*m-u*v),p,0,0,y)}i.vertex(W(r+u*n,e*(1-o),a+f*n),p,0,0,l);for(let x=0;x<h-1;x++){let d=g+x*2;i.i.push(d,d+1,d+2,d+2,d+1,d+3)}i.i.push(g+h*2-2,g+h*2-1,g+h*2)}function ir(i,t){let e=Ce(i),n=new me,s=W(0,1,0);for(let r=0;r<(t?7:12);r++){let a=e()*Ft,o=.05+e()*.12,c=t?.007:.0028,l=(e()-.5)*.55,h=(e()-.5)*.55,u=.006+e()*.02,f=Math.cos(a),p=Math.sin(a),g=n.p.length/3,x=vt("#cdb67e","#efe0b0",e());for(let[d,m]of[[-1,-1],[-1,1],[1,-1],[1,1]])n.vertex(W(l+f*o*d-p*c*m,u+d*e()*.008,h+p*o*d+f*c*m),s,0,0,x);n.i.push(g,g+1,g+2,g+2,g+1,g+3)}return n.done()}function Fh(i){let t=Ce(i),e=new me,n=7,s=.55+t()*.35,r=W((t()-.5)*.5,s,(t()-.5)*.5),a=[],o=[],c=t()*Ft;for(let h=0;h<n;h++){let u=c+(h+t()*.7)/n*Ft,f=.7+t()*.6;a.push(W(Math.cos(u)*f*.7,s*(.45+t()*.5),Math.sin(u)*f*.7)),o.push(W(Math.cos(u)*f*1.05,-.08,Math.sin(u)*f*1.05))}let l=(h,u,f,p)=>{let g=u.clone().sub(h).cross(f.clone().sub(h)).normalize();g.dot(h.clone().add(u).add(f))<0&&g.negate();let x=new dt(1,1,1).multiplyScalar((.86+t()*.2)*p),d=e.p.length/3;for(let m of[h,u,f])e.vertex(m,g,m.x*.13+i*.1,(m.z+m.y)*.13,m===o[o.indexOf(m)]?x.clone().multiplyScalar(.62):x);e.i.push(d,d+1,d+2)};for(let h=0;h<n;h++){let u=(h+1)%n;l(r,a[u],a[h],1),l(a[h],a[u],o[h],.88),l(o[h],a[u],o[u],.88)}return e.done()}var le=(i,t,e)=>{let n=Math.imul(i+4096,73856093)^Math.imul(t+4096,19349663)^Math.imul(e+1,83492791);return n=Math.imul(n^n>>>15,739982445),n=Math.imul(n^n>>>12,695872825),((n^n>>>15)>>>0)/4294967296},Uh=new WeakMap;function o_(i,t){if(!Uh.has(i)){let e=Math.ceil(t.L/2),n=Math.ceil(t.W/2),s=new Uint8Array(e*n);for(let r=0;r<e;r++)for(let a=0;a<n;a++){let[o,c]=t.at(-t.L/2+r*2+1,-t.W/2+a*2+1);s[r*n+a]=Fn(i,o,c)<2.1?2:cn(i,o,c)?1:0}Uh.set(i,{m:n,kind:s,n:e})}return Uh.get(i)}var Qi=class{constructor(t,e,n,{dp:s,dq:r,rows:a=[0],band:o={p0:-n.L/2,p1:n.L/2,q0:-n.W/2,q1:n.W/2},margin:c=.5,jitter:l=.1,wide:h=l*r,seed:u=1,put:f=()=>{},y:p=0,cast:g=!1,soft:x=0,tiers:d}){let m=a.length;Object.assign(this,{box:n,dp:s,dq:r,rows:a,band:o,jitter:l,wide:h,seed:u,put:f,y:p,cast:g,soft:x,tiers:d,n:Math.ceil((o.p1-o.p0)/s-1e-6),m:Math.ceil((o.q1-o.q0)/r-1e-6)*m}),this.on=new Uint8Array(this.n*this.m);let _=0,v=o_(e,n);for(let y=0;y<this.n;y++)for(let S=0;S<this.m;S++){let[b,M]=this.cell(y,S);if(b>o.p1||M>o.q1)continue;let w=v.kind[Math.min(v.n-1,Math.max(0,Math.floor((b+n.L/2)/2)))*v.m+Math.min(v.m-1,Math.max(0,Math.floor((M+n.W/2)/2)))],I=w===1;if(w===2){let[E,T]=n.at(b,M);I=cn(e,E,T)&&Fn(e,E,T)>c}I&&(this.on[y*this.m+S]=1,_++)}for(let y of d){let S=Math.max(1,Math.ceil(Math.min(_,(y.to===1/0||g&&y===d.at(-1)?_:Math.PI*y.to*y.to/(s*r/m))*2.1)/y.shapes.length*1.25)+16);y.meshes=y.shapes.map(b=>{let M=new us(b,y.material,S);return M.setColorAt(0,vs),M.frustumCulled=!1,M.count=0,M.visible=!1,M.receiveShadow=!y.plain,M.castShadow=g,t.add(M),M}),y.room=S}this.reach=Math.max(...d.map(y=>y.to))*(1+x/2)}cell(t,e){let n=this.rows.length;return[this.band.p0+(t+.5)*this.dp,this.band.q0+(Math.floor(e/n)+.5)*this.dq+this.rows[e%n]]}ready(){return this.cast&&this.fill(null),this}fill(t){if(!t&&!this.cast)return;let{box:e,band:n,dp:s,dq:r,rows:a,n:o,m:c,on:l,seed:h,reach:u,wide:f}=this,p=a.length,g={s:1,t:1,x:0,z:0,c:vs},x=this.tiers.map(y=>y.meshes.map(()=>0)),d=e.a,m=this.tiers.length-1,_=t?t.map(y=>[y.x,-y.z,...e.to(y.x,-y.z)]):[[0,0,0,0]],v=!t||u===1/0;_.forEach(([,,y,S],b)=>{let M=(I,E,T)=>Math.max(0,Math.floor((I-u-E)/T)),w=(I,E,T,D)=>Math.min(D-1,Math.ceil((I+u-E)/T));for(let I=v?0:M(y,n.p0,s),E=v?o-1:w(y,n.p0,s,o);I<=E;I++)for(let T=v?0:M(S,n.q0,r)*p,D=v?c-1:(w(S,n.q0,r,c/p)+1)*p-1;T<=D;T++){if(!l[I*c+T])continue;let L=n.p0+(I+.5+(le(I,T,h)-.5)*this.jitter)*s,R=n.q0+(Math.floor(T/p)+.5)*r+a[T%p]+(le(I,T,h+1)-.5)*f,N=m;if(t){let j=1/0,rt=0;if(_.forEach(([,,J,$],tt)=>{let K=Math.hypot(L-J,R-$);K<j-1e-9&&(j=K,rt=tt)}),rt!==b||(this.soft&&(j*=1+(le(I,T,h+6)-.5)*this.soft),N=this.tiers.findIndex(J=>j>=J.from&&j<J.to),N<0))continue}g.s=g.t=1,g.c=vs;let[B,O]=e.at(L,R);if(this.put(I,T,g,B,O)===!1)continue;let V=this.tiers[N],P=Math.floor(le(I,T,h+2)*V.meshes.length),U=x[N][P];if(U>=V.room)continue;let k=V.aim?d+V.aim(I,T):V.square?d+(le(I,T,h+3)<.5?Math.PI:0):le(I,T,h+3)*Ft,z=Math.cos(k)*g.s,Z=Math.sin(k)*g.s,q=V.meshes[P];q.instanceMatrix.array.set([z,0,-Z,0,0,g.t,0,0,Z,0,z,0,B,typeof this.y=="function"?this.y(L,R):this.y,-O,1],U*16);let H=q.instanceColor.array;H[U*3]=g.c.r,H[U*3+1]=g.c.g,H[U*3+2]=g.c.b,x[N][P]++}}),this.tiers.forEach((y,S)=>y.meshes.forEach((b,M)=>{b.count=x[S][M],b.visible=b.count>0;for(let[w,I]of[[b.instanceMatrix,16],[b.instanceColor,3]])w.clearUpdateRanges(),w.addUpdateRange(0,b.count*I),w.needsUpdate=!0}))}};function sr(i,t){let e=Gn(i)>0?1:-1,n=i.length,s=r=>{let[a,o]=i[r],[c,l]=i[(r+1)%n],h=Math.hypot(c-a,l-o)||1;return[-(l-o)/h*e,(c-a)/h*e]};return i.map(([r,a],o)=>{let c=s((o+n-1)%n),l=s(o),h=Math.max(.35,1+c[0]*l[0]+c[1]*l[1]);return[r+(c[0]+l[0])*t/h,a+(c[1]+l[1])*t/h]})}var Ma=(i,{dir:t,air:e},n,s)=>new kn({uniforms:{top:{value:new dt(e.top)},low:{value:new dt(e.low)},sun:{value:t},warm:{value:new dt(e.sun)},trees:{value:new dt(e.trees)},bed:{value:new dt(n)},shade:{value:s}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 w;uniform vec3 trees,bed;uniform float shade;
    ${Dh}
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
    }`}),va=(i,t,e)=>{let n=new ds(new qi(i.map(([r,a])=>new $t(r,a))));n.rotateX(-Math.PI/2);let s=new fe(n,e);return s.position.y=t,s},yd=()=>Tn("crack",512,512,()=>{let i=Ce(23),t=7,e=Array.from({length:t*t},(s,r)=>[(r%t+.15+i()*.7)/t,(Math.floor(r/t)+.15+i()*.7)/t,.9+i()*.14]),n=je(64,4);return(s,r)=>{let a=s+(n(s*16,r*16)-.5)*.022,o=r+(n(s*16+9,r*16)-.5)*.022,c=Math.floor(a*t),l=Math.floor(o*t),h=9,u=9,f=1;for(let g=-1;g<=1;g++)for(let x=-1;x<=1;x++){let d=e[(l+x+t)%t*t+(c+g+t)%t],m=d[0]+Math.floor((c+g)/t)-a,_=d[1]+Math.floor((l+x)/t)-o,v=Math.sqrt(m*m+_*_);v<h?(u=h,h=v,f=d[2]):v<u&&(u=v)}let p=f*(.93+(n(s*64,r*64)-.5)*.16+(n(s*16+3,r*16)-.5)*.14)*St(.56,1,Et(.001,.011,u-h+(n(s*32,r*32)-.5)*.006));return[p,p*.985,p*.95]}});function Hc(i,t,{edge:e=0,low:n=0,lanes:s=null,across:r=!0,every:a=9}={}){let o=ln(i),c=Math.max(1,Math.round(o.W/a)),l=Math.max(1,Math.round(o.L/6)),h=i.length,u=(S,b,M)=>({x:S,z:-b,y:M?n:e,within:M,links:[],off:t(S,b)}),f=(S,b)=>{S&&b&&S!==b&&!S.off&&!b.off&&!S.links.includes(b)&&(S.links.push(b),b.links.push(S))},p=Array.from({length:c},(S,b)=>-o.W/2+(b+.5)*o.W/c),g=s?.length?[...new Set(p.map(S=>s.reduce((b,M)=>Math.abs(M-S)<Math.abs(b-S)?M:b)))]:p,x=Array.from({length:l},(S,b)=>g.map(M=>{let[w,I]=o.at(-o.L/2+(b+.5)*o.L/l,M);return cn(i,w,I)&&Fn(i,w,I)>1.6?u(w,I,!0):null})),d=i.map(([S,b])=>[[0,u(S,b,!1)]]),m=(S,b,M)=>{let w=null;if(i.forEach(([R,N],B)=>{let[O,V]=i[(B+1)%h],P=O-R,U=V-N,k=b*U-M*P;if(Math.abs(k)<1e-6)return;let z=R-S.x,Z=N+S.z,q=(z*U-Z*P)/k,H=(z*M-Z*b)/k;q>0&&q<12&&H>=0&&H<=1&&(!w||q<w.t)&&(w={t:q,k:H,i:B,l:Math.hypot(P,U)})}),!w)return null;let{k:I,i:E,l:T}=w,D=(1-I)*T<1.5?d[(E+1)%h][0]:d[E].find(([R])=>Math.abs(R-I)*T<1.5);if(D)return D[1];let L=u(St(i[E][0],i[(E+1)%h][0],I),St(i[E][1],i[(E+1)%h][1],I),!1);return d[E].push([I,L]),L};x.forEach((S,b)=>S.forEach((M,w)=>{if(M)for(let[I,E]of r?[[1,0],[-1,0],[0,1],[0,-1]]:[[1,0],[-1,0]])f(M,x[b+I]?.[w+E]||m(M,o.u[0]*I+o.v[0]*E,o.u[1]*I+o.v[1]*E))}));let _=d.flatMap((S,b)=>{let[M,w]=i[b],[I,E]=i[(b+1)%h],T=Math.hypot(I-M,E-w);return S.sort((D,L)=>D[0]-L[0]),S.flatMap(([D,L],R)=>{let N=S[R+1]?.[0]??1,B=Math.ceil((N-D)*T/7);return[L,...Array.from({length:Math.max(0,B-1)},(O,V)=>{let P=St(D,N,(V+1)/B);return u(St(M,I,P),St(w,E,P),!1)})]})});_.forEach((S,b)=>f(S,_[(b+1)%_.length]));let v=[..._,...x.flat()].filter(S=>S&&!S.off&&S.links.length);return{box:o,spots:v,start:S=>{let b=v.filter(E=>!E.within&&E.links.some(T=>T.within)),M=(b.length?b:v).map(E=>[E,E.x*S[0]-E.z*S[1],Math.abs(-E.x*S[1]-E.z*S[0])]),w=Math.min(...M.map(E=>E[1]));return{spot:M.filter(E=>E[1]<w+o.L*.12).sort((E,T)=>E[2]-T[2])[0][0],yaw:Math.atan2(-S[0],S[1])+.1}},pitch:()=>-.1}}function rr(i,{map:t,color:e,litter:n,lift:s=0,seed:r=0,size:a=1}){let o=new dt,c=u=>(f,p,g)=>{if(le(f,p,4)<.25)return!1;g.s=u*a*(.5+le(f,p,5)*.9),g.t=g.s*(.6+le(f,p,6)*.4);let x=.94+le(f,p,7)*.26;o.set(e).multiplyScalar(x),g.c=o},l=[1,2,3,4].map(u=>Fh(u*7)),h=new Ae({map:t,vertexColors:!0,side:be});i({dp:.11,dq:.11,jitter:1,seed:r+1,put:c(.05),y:s,tiers:[{shapes:l,material:h,from:0,to:6}]}),i({dp:.27,dq:.25,jitter:1,seed:r+31,put:c(.095),y:s,tiers:[{shapes:l,material:h,from:0,to:20}]}),i({dp:.62,dq:.55,jitter:1,seed:r+41,put:c(.13),y:s,tiers:[{shapes:l,material:h,from:20,to:55}]}),i({dp:.9,dq:.9,jitter:1,seed:r+51,put:(u,f)=>le(u,f,4)<.5&&void 0,y:s+.03,tiers:[{shapes:[ir(3,!1)],material:n,from:0,to:9}]})}var c_=[5,6,8,9,10,11],l_=[2,3,3,4,4,0],h_=[{tall:.17,blades:9,leaf:["#6f9a4c","#a9c77a"],water:!0,bed:"#a08e74",bank:["#6f8f52","#9cb573",.13]},{tall:.54,blades:24,leaf:["#446f3a","#86a65c"],water:!0,bed:"#8c7d66",bank:["#5f8449","#8fab66",.2]},{tall:.95,blades:22,leaf:["#456d3c","#86a35e"],ear:["#93a566","#bfc68f",.3],water:!0,bed:"#847661",bank:["#5c7f48","#8ca664",.2]},{tall:.93,blades:20,leaf:["#71854a","#b3ad6b"],ear:["#b3a262","#d8c88e",.75],bed:"#a6967b",bank:["#688449","#98a566",.17]},{tall:.86,blades:18,leaf:["#9a8a54","#cdb87c"],ear:["#b8924e","#dfc48c",1.1],bed:"#ad9c80",bank:["#7e8a54","#aea872",.16]},{bed:"#d9cab0",bank:["#8f8a5c","#b9ab80",.1]}],u_=[["#b9aa8c",.5],["#a3b487",.9],["#9cad80",.9],["#b9b384",.7],["#c4b283",.5],["#d0c2a4",.3]],Sa=.3,ba=.18,Ss=.25;function wd(i,t,e,n,s,r,a,o,c,l=0){let h=Math.cos(e),u=Math.sin(e),f=.17+t()*.04,p=.05+t()*.05,g=W(h*.3,1,u*.3).normalize(),x=d=>W(s+h*(p+f*(.25+.75*Math.min(1,a))*d),n+f*(.9*d*(1-Math.min(1,a)*.55)-a*.85*d*d),r+u*(p+f*(.25+.75*Math.min(1,a))*d));for(let d=0;d<c;d++){let m=(d+.4)/c,_=x(m),v=x(m+.06),y=v.clone().sub(_).normalize(),S=W(-u,0,h),b=l?1.9:1,M=(d%3-1)*(.0075-.0045*m)*b+(t()-.5)*.003,w=.0105*b,I=.004*b,E=si(t,o).multiplyScalar(.9+t()*.2),T=i.p.length/3;_.addScaledVector(S,M),_.y+=(d%2?.003:-.003)*b;let D=y.clone().addScaledVector(S,Math.sign(M)*.35).normalize(),L=S.clone().multiplyScalar(I);L.y+=(d%2?1:-1)*I*.7;for(let R of[_.clone().addScaledVector(D,-w*.7),_.clone().add(L),_.clone().addScaledVector(D,w),_.clone().sub(L)])i.vertex(R,g,0,0,E);i.i.push(T,T+1,T+2,T,T+2,T+3)}}function Md(i,t,e){let n=Ce(i),s=new me,{tall:r,blades:a,leaf:o,ear:c}=t,l=new dt(o[0]).multiplyScalar(.42),h=r<.3,u=e?Math.round(a*(h?.6:.42)):a,f=e?1.75:1,p=h?.022:.045;for(let g=0;g<u;g++){let x=n()*Ft,d=r*(.68+n()*.36);ri(s,x,d,r*(h?.16+n()*.3:.14+n()*.34),(h?.0032:.0052)*f*(.8+n()*.4),Math.cos(x)*p*n(),Math.sin(x)*p*n(),h?.02:.06+n()*.22,l,si(n,o),e?2:h?3:4)}if(c)for(let g=0;g<(e?4:7);g++){let x=n()*Ft,d=r*(.84+n()*.12);e||ri(s,x,d,.05,.0022,0,0,0,l,si(n,o),2),wd(s,n,x,d,Math.cos(x)*.02,Math.sin(x)*.02,c[2]*(.8+n()*.4),c,e?8:26,e)}return s.done()}function vd(i,t,e,n,s){let r=Ce(i),a=new me,{tall:o,leaf:c,ear:l}=t,h=new dt(c[0]).multiplyScalar(.5),u=o<.3,f=(p,g,x,d,m,_,v,y)=>{let S=a.p.length/3,b=Math.cos(x),M=Math.sin(x),w=W(b*.3,1,M*.3).normalize();a.vertex(W(p-M*m,y?d:0,g+b*m),w,0,0,y?v:h),a.vertex(W(p+M*m,y?d:0,g-b*m),w,0,0,y?v:h),a.vertex(W(p+b*_,y?d-y:d,g+M*_),w,0,0,v),a.i.push(S,S+1,S+2)};for(let p=0;p<s;p++){let g=u?(Math.floor(r()*3)-1)*ba+(r()-.5)*.05:(r()-.5)*e,x=u?(r()<.5?-.5:.5)*Sa+(r()-.5)*.05:(r()-.5)*n,d=r()*Ft;f(g,x,d,o*(.75+r()*.27),u?.01:.02,o*(.12+r()*.25),si(r,c)),l&&p%2&&f(g,x,d,o*(.9+r()*.1),.014,.13,si(r,l),.03+l[2]*.07)}return a.done()}function Sd(i,t,e){let n=Ce(i),s=new me,r=new dt("#4d7030"),a=t?["#7f9c4a","#bccb7e"]:["#83ad4c","#c0da84"],o=["#59483a","#8f7458"];for(let c=0;c<(e?5:9);c++){let l=n()*Ft;ri(s,l,.55+n()*.38,.22+n()*.22,e?.02:.0115,Math.cos(l)*.02,Math.sin(l)*.02,.05+n()*.18,r,si(n,a),e?2:4)}if(t)for(let c=0;c<(e?4:7);c++){let l=n()*Ft,h=.8+n()*.16;ri(s,l,h,.08,e?.006:.003,0,0,0,r,si(n,a),2),wd(s,n,l,h,Math.cos(l)*.02,Math.sin(l)*.02,.35+n()*.35,o,e?9:24,e)}return s.done()}function bd(i,t,e){let n=Ce(i),s=new me,r=new dt("#8c7a58");for(let a=0;a<(e?7:17);a++){let o=n()*Ft,c=Math.sqrt(n())*.042;ri(s,o,.075+n()*.05,.012+n()*.02,(e?.008:.0034)*(.8+n()*.5),Math.cos(o)*c,Math.sin(o)*c,0,r,vt("#c9b27c","#e8d8a8",n()),e?1:2)}for(let a=0;a<(e?2:6);a++){let o=n()*Ft;ri(s,o,.1+n()*.1,.05+n()*.06,e?.006:.0036,0,0,.1,r,t?vt("#86a84a","#b0c464",n()):vt("#b39c66","#cdb984",n()),e?1:3)}return s.done()}function f_(i,t,e,n){let s=new me,r=[[-.6,-.05],[-.27,Ss],[.22,Ss],[.46,-.02]].map(([c,l])=>sr(t,c).map(([h,u])=>W(h,l+n,-u))),a=Gn(t)>0;for(let c=0;c<3;c++)t.forEach((l,h)=>{let u=(h+1)%t.length,f=[r[c][h],r[c][u],r[c+1][u],r[c+1][h]],p=f[1].clone().sub(f[0]).cross(f[3].clone().sub(f[0])).normalize(),g=s.p.length/3;p.y<0&&p.negate(),f.forEach(x=>s.vertex(x,p,x.x*.45,x.z*.45+x.y*.45,vs)),a?s.i.push(g,g+1,g+2,g,g+2,g+3):s.i.push(g,g+2,g+1,g,g+3,g+2)});let o=new fe(s.done(),e);o.castShadow=o.receiveShadow=!0,i.add(o)}function d_(i,t,e){let n=je(64,12),s=t.ear?vt(t.leaf[1],t.ear[1],.45):vt(t.leaf[0],t.leaf[1],.7),r=Tn("canopy",256,256,()=>(c,l)=>{let h=.74+n(c*64,l*64)*.3+n(c*32+5,l*32)*.14+(n(c*8,l*8)-.5)*.1;return[h,h,h*.96]}),a=$n(new Ae({map:r,color:s}),{glow:.3}),o=a.onBeforeCompile;return a.onBeforeCompile=c=>{o(c),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`float away=length(vViewPosition);if(away<${e.toFixed(1)}+fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*9.)discard;
#include <map_fragment>`)},a.customProgramCacheKey=()=>"canopy"+e,a}function wa(i,t,{stage:e,state:n={},month:s,kit:r,light:a,focus:o}){let c=h_[e],l=ln(t),h=[],u=Ce(41+Math.round(l.L*10)),f=sr(t,.4),p=e===5,g=o?0:-.006,x=!n.dry&&(p?!!n.flooded:c.water&&!n.drained||!!n.wet),d=p&&n.tilled&&!x,m=n.dry||n.drained&&!p,_=je(32,37),v="#"+(d?new dt("#b59c80"):n.dry?vt(c.bed,"#e6d9bf",.65):n.wet?vt(c.bed,"#6b5946",.5):m?vt(c.bed,"#c9b99c",.5):new dt(c.bed)).getHexString(),y=m&&!d?new Ae({map:yd(),color:v}):r.soil(0,v);if(i.add(mn(f,g,y,m?.55:d?.7:.4)),f_(i,t,r.soil(p||n.dry?.35:.8,p?"#c2b795":"#a9ad86"),g),x)i.add(va(f,.045+g,Ma(r,a,p?"#a58c6c":c.bed,p?1:[1,.62,.5][e]||1)));else if(n.wet){let B=Ma(r,a,"#7d6a52",1);for(let O=0;O<l.L*l.W*.05;O++){let V=(u()-.5)*l.L,P=(u()-.5)*l.W,U=.5+u()*u()*2.6,[k,z]=l.at(V,P),Z=u()*9;!cn(t,k,z)||Fn(t,k,z)<U*1.3+.5||i.add(va(Array.from({length:26},(q,H)=>{let j=H/26*Ft,rt=U*(1+.22*Math.sin(j*2+Z)+.13*Math.sin(j*3+Z*2)+.07*Math.sin(j*7+Z)),[J,$]=[Math.cos(j)*rt*1.5,Math.sin(j)*rt*.8];return[k+l.u[0]*J+l.v[0]*$,z+l.u[1]*J+l.v[1]*$]}),.012+g+O*1e-5,B))}}let S=.62,b=B=>h.push(new Qi(i,t,l,{margin:S,...B})),M=new dt,w=(B,O,V,P,U,k=0)=>{let z=.86+le(B,O,7)*.22+(_(P*.13+50,U*.13+50)-.5)*.16;M.setRGB(z*(1+k*.1),z,z*(1-k*.06)),V.c=M};if(p){if(!x)if(d)rr(b,{map:y.map,color:v,litter:r.grass,lift:g});else{let B=s===10||s===11;b({dp:ba,dq:Sa,put:(V,P,U,k,z)=>{if(le(V,P,4)<.03)return!1;U.s=.9+le(V,P,5)*.25,U.t=.8+le(V,P,6)*.4,w(V,P,U,k,z)},y:g,tiers:[{shapes:[1,2,3,4].map(V=>bd(V*11,B,0)),material:r.grass,from:0,to:7},{shapes:[1,2,3].map(V=>bd(V*13,B,1)),material:r.grass,from:7,to:26}]}),b({dp:.5,dq:.5,jitter:1,seed:31,put:(V,P,U,k,z)=>{if(le(V,P,4)>(n.reaped||s===10||s===11?.92:.55))return!1;w(V,P,U,k,z),!n.reaped&&s!==10&&s!==11&&M.multiplyScalar(.84)},y:g,tiers:[{shapes:[1,2,3].map(V=>ir(V*5,!1)),material:r.grass,from:0,to:9},{shapes:[1,2].map(V=>ir(V*7,!0)),material:r.grass,from:9,to:32}]})}}else{let B=(z,Z,q,H,j)=>{n.sick&&le(z,Z,9)<Et(.42,.62,_(H*.3+20,j*.3+20))?M.multiply(e>2?new dt(.78,.58,.48):new dt(1.4,.88,.58)):n.dry&&M.multiply(new dt(1.22,1.02,.72))},O=(z,Z,q,H,j)=>{q.s=.92+le(z,Z,5)*.18,q.t=.88+le(z,Z,6)*.2,w(z,Z,q,H,j,le(z,Z,8)-.5),B(z,Z,q,H,j)},V=c.tall<.3,P=V?5:3.2,U=V?17:10,k=V?46:34;if(o!==void 0&&b({dp:ba,dq:Sa,put:O,y:g,tiers:[{shapes:[1,2,3,4].map(z=>Md(z*17,c,0)),material:r.grass,from:.36,to:P},{shapes:[1,2,3].map(z=>Md(z*29,c,1)),material:r.grass,from:P,to:U}]}),b({dp:ba*3,dq:Sa*2,jitter:V?.02:.4,seed:11,put:O,y:g,tiers:[{shapes:[1,2,3].map(z=>vd(z*31,c,ba*3.4,Sa*2.3,V?18:15)),material:r.grass,from:U,to:k,square:V}]}),!V){b({dp:1.5,dq:1.2,jitter:.9,seed:21,put:O,y:g,tiers:[{shapes:[1,2,3].map(Z=>vd(Z*37,{...c,tall:c.tall*1.02},1.7,1.4,22)),material:r.grass,from:k,to:1/0}]});let z=mn(sr(t,.75),c.tall*(c.ear?.8:.72)+g,d_(r,c,k*.62),.35);z.receiveShadow=!1,i.add(z)}}if(n.weedy)if(p){let B=(O,V,P,U,k)=>{let z=Et(.25,.65,_(U*.33+10,k*.33+10));if(le(O,V,4)>.35+z*.65)return!1;P.s=.16+le(O,V,5)*.12,P.t=(.1+z*.16)*(.7+le(O,V,6)*.6),M.copy(vt("#6f9440","#a8b868",le(O,V,7))),P.c=M};b({dp:.17,dq:.17,jitter:1,seed:61,put:B,y:g,tiers:[{shapes:[r.tuft],material:r.grass,from:0,to:8}]}),b({dp:.42,dq:.42,jitter:1,seed:71,put:(O,V,P,U,k)=>{if(B(O,V,P,U,k)===!1)return!1;P.s*=2.1},y:g,tiers:[{shapes:[r.tuft],material:r.grass,from:8,to:40}]})}else{let B=e>1,O=[.36,.86,1.34,1.3,1.22][e],V=(z,Z)=>Et(.32,.62,_(z*.28+10,Z*.28+10)),P=(z,Z,q,H,j)=>{if(le(z,Z,4)>.38+V(H,j)*.55)return!1;q.s=O*(.85+le(z,Z,5)*.3),q.t=O*(.86+le(z,Z,6)*.26),w(z,Z,q,H,j)},U=[1,2,3].map(z=>Sd(z*19,B,0)),k=[1,2].map(z=>Sd(z*23,B,1));b({dp:e?.54:.44,dq:e?.5:.42,jitter:1,seed:61,put:P,y:g,tiers:[{shapes:U,material:r.grass,from:.8,to:7},{shapes:k,material:r.grass,from:7,to:20}]}),b({dp:1.05,dq:1.05,jitter:1,seed:65,put:P,y:g,tiers:[{shapes:k,material:r.grass,from:20,to:90}]}),e<2&&b({dp:.15,dq:.15,jitter:1,seed:81,put:(z,Z,q,H,j)=>{let rt=V(H+30,j);if(le(z,Z,4)>.25+rt*.7)return!1;q.s=.1+le(z,Z,5)*.09,q.t=.1+le(z,Z,6)*.1,M.copy(vt("#5f8a3c","#93b45a",le(z,Z,7))),q.c=M},y:g+.02,tiers:[{shapes:[r.tuft],material:r.grass,from:0,to:7.5}]}),e<2&&b({dp:.4,dq:.4,jitter:1,seed:91,put:(z,Z,q,H,j)=>{let rt=V(H+30,j);if(le(z,Z,4)>.25+rt*.7)return!1;q.s=.34,q.t=.16,M.copy(vt("#5f8a3c","#93b45a",le(z,Z,7))),q.c=M},y:g+.02,tiers:[{shapes:[r.tuft],material:r.grass,from:7.5,to:30}]})}let[I,E,T]=c.bank,D=new Be(i,r.tuft,r.grass,{to:8}),L=new Be(i,r.tuft,r.grass,{from:8,to:o?60:1/0}),R=n.weedy?2.1:1,N=(B,O)=>t.forEach(([V,P],U)=>{let[k,z]=t[(U+1)%t.length],Z=Math.hypot(k-V,z-P),q=Gn(t)>0?1:-1;for(let H=0;H<Z*B;H++){let j=u(),rt=(u()-.5)*1.02-.03,J=St(V,k,j)-(z-P)/Z*rt*q,$=St(P,z,j)+(k-V)/Z*rt*q,tt=Et(.28,.1,Math.abs(rt)),K=rt<-.27?St(-.05,Ss,(rt+.6)/.33):rt>.22?St(Ss,-.02,(rt-.22)/.24):Ss;O(J,-$,we(K,-.05,Ss)+g,tt)}});if(o&&N(46,(B,O,V,P)=>{let U=T*(.6+u()*.8)*(1-P*.55);D.add(Oe(B,V-.012,O,0,u()*Ft,0,T*(.7+u()*.6),U*St(R,1,P)),vt(I,E,u()))}),N(o?11:5,(B,O,V,P)=>L.add(Oe(B,V-.012,O,0,u()*Ft,0,T*2*(.7+u()*.6),T*(.7+u()*.7)*(1-P*.5)*St(R,1,P)),vt(I,E,u()))),h.push(D,L),n.weedy&&o){let B=new Be(i,r.weed,r.grass,{to:9}),O=new Be(i,r.weedFar,r.grass,{from:9}),V=p?.4:.62;N(4,(P,U,k,z)=>{if(z>.3)return;let Z=Oe(P,k-.02,U,0,u()*Ft,0,V*(.5+u()*.3),V*(.6+u()*.6)),q=p?vt("#8d9a56","#c4b27c",u()):vt("#5f9440","#a5c468",u());B.add(Z,q),O.add(Z,q)}),h.push(B,O)}return h.forEach(B=>B.ready()),{group:h}}var p_=(i,t)=>Hc(i,t,{edge:Ss,low:-.03});var Xc=je(32,91),Ra=Math.PI/180,m_=()=>Tn("ribs",128,16,()=>i=>{let t=i*8%1,e=.8+.2*Et(.08,.3,t)*Et(1,.8,t);return[e,e,e]}),g_=()=>Tn("slats",16,128,()=>(i,t)=>{let e=t*11%1,n=.72+.28*Et(0,.25,e)-.1*Et(.6,1,e);return[n,n,n]}),x_=()=>Tn("kawara",128,128,()=>(i,t)=>{let e=i*4%1,n=t*4%1,s=Math.pow(Math.abs(Math.cos(e*Math.PI)),.8),r=.5+.42*s-.26*Et(.8,1,n)+.1*Et(.25,.05,n)+(Xc(i*8,t*8)-.5)*.12;return[r*.98,r,r*1.03]});function Ad(i){if(i.siding)return i;let t={vertexColors:!0,side:be};return Object.assign(i,{siding:new Ae({...t,map:m_()}),slats:new Ae({...t,map:g_()}),kawara:new Nn({...t,map:x_(),shininess:34,specular:"#59616b"}),tarp:$n(new Ae(t),{glow:.28}),clear:new Ae({...t,transparent:!0,opacity:.26,depthWrite:!1}),haze:new Ae({...t,transparent:!0,opacity:.62,depthWrite:!1}),net:new Ae({...t,transparent:!0,opacity:.62,depthWrite:!1}),mud:new Nn({color:"#665e57",specular:"#4c565c",shininess:60,transparent:!0,opacity:.82}),cable:new ni({color:"#3d454b"})})}var qc=class{constructor(){this.of=new Map}get(t){let e=this.of.get(t);return e||this.of.set(t,e=new me),e}put(t,e,n=0){for(let[s,r]of this.of){if(!r.i.length)continue;let a=new fe(r.done(),e[s]),o=e[s].transparent;a.castShadow=!o||s==="haze",a.receiveShadow=!0,o&&(a.renderOrder=4+n),t.add(a)}}};function kh(i,t,e=!0){e||([i,t]=[t,i]);let n=Math.hypot(t[0]-i[0],t[1]-i[1])||1,s=[(t[0]-i[0])/n,(t[1]-i[1])/n];return Object.assign((r,a,o=0)=>W(i[0]+s[0]*r+s[1]*o,a,-(i[1]+s[1]*r-s[0]*o)),{l:n,to:(Math.atan2(s[1],-s[0])/Ra+360)%360})}var gn=(i,t,e,n,s,r,a,o,c=1)=>i.face([t(e,s,a),t(n,s,a),t(n,r,a),t(e,r,a)],o,c);function Ye(i,t,e,n,s,r,a,o,c){gn(i,t,e,n,s,r,o,c),i.face([t(e,s,a),t(e,s,o),t(e,r,o),t(e,r,a)],c),i.face([t(n,s,o),t(n,s,a),t(n,r,a),t(n,r,o)],c),i.face([t(e,r,o),t(n,r,o),t(n,r,a),t(e,r,a)],c),i.face([t(e,s,a),t(n,s,a),t(n,s,o),t(e,s,o)],c)}var Bh=(i,t)=>Math.abs(((i-t)%360+540)%360-180);function __(i,t,e){let{high:n=3.1,rise:s=2.4,over:r=.9,wall:a="#e8e4d8",base:o="#8d7550",box:c="#7b7f80",sash:l="#8a7350",roof:h="#7a828c",tile:u=!0,floors:f=1,wood:p=u}=e,g=Gn(t)>0,x=i.get("plain"),d=i.get("slats"),m=gt(a),_=gt("#40372f"),v=gt("#a5a198"),y=gt("#2f3539"),S=gt("#6a645b");t.forEach((I,E)=>{let T=kh(I,t[(E+1)%t.length],g),D=e.fronts?.find(P=>P.edge===E),L=D?.parts,R=gt(D?.sash||l),N=Math.max(1,Math.round(T.l/3.6)),B=L?L.split(" ").map(P=>[P[0],+P.slice(1)]):T.l<1.4?[["w",1]]:Array.from({length:N},()=>p?[["b",1],["k",.9],["b",1]]:[["w",1],["k",1],["w",1]]).flat(),O=T.l/B.reduce((P,U)=>P+U[1],0),V=0;for(let P=0;P<f;P++){let U=P*2.75,k=P===f-1?n:U+2.75,z=Math.min(U+2.62,k-.12);V=0,P||Ye(x,T,-.02,T.l+.02,0,.36,0,.05,v),gn(x,T,0,T.l,z,k,0,m),p&&Ye(x,T,0,T.l,z-.05,z+.07,0,.05,_),B.forEach(([Z,q],H)=>{let j=V+q*O,rt=j-V,J=U+.36;if(p&&(H||rt>.5)&&Ye(x,T,V-.06,V+.06,J,k,0,.055,_),(Z==="w"||Z==="k"||Z==="t")&&(gn(x,T,V,j,J,z,0,m),p&&e.low&&Z!=="t"&&gn(d,T,V,j,J,U+.95,.012,gt(o))),Z==="b"&&gn(i.get("siding"),T,V,j,J,z,0,gt(o)),Z==="t"&&Ye(d,T,V+.05,j-.05,J,U+2.26,0,.13,gt(c)),Z==="s"||Z==="k"){let $=Z==="s"?U+.42:U+1,tt=U+(Z==="s"?2.12:2),K=V+(Z==="k"?rt*.12:.05),ct=j-(Z==="k"?rt*.12:.05),lt=Math.max(2,Math.round((ct-K)/.92));gn(x,T,K,ct,$,tt,.03,y);for(let ft=0;ft<lt;ft++){let ht=K+(ct-K)*ft/lt,pt=(ct-K)/lt;Z==="s"&&ft%3!==1&&gn(x,T,ht+.04,ht+pt*(ft%3?.62:.96),$,tt,.035,S),Ye(x,T,ht-.022,ht+.022,$,tt,.03,.075,R)}for(let ft of[$,St($,tt,.42),tt])Ye(x,T,K-.05,ct+.05,ft-(ft===$?.07:.02),ft+.03,.03,.085,R);if(Ye(x,T,ct-.03,ct+.03,$,tt,.03,.085,R),Z==="s"){gn(x,T,K,ct,tt+.08,z-.07,.03,y);for(let ft=0;ft<=lt;ft+=2)Ye(x,T,K+(ct-K)*Math.min(ft,lt)/lt-.03,K+(ct-K)*Math.min(ft,lt)/lt+.03,tt,z,.03,.07,R)}}if(Z==="d"){gn(x,T,V,j,U+.1,z,.01,gt("#2e3134"));let $=gt("#6b7074");for(let K=V+.08;K<j-.05;K+=.115)Ye(x,T,K,K+.035,U+.12,U+2.05,.01,.05,$);for(let K of[.12,1,2.05])Ye(x,T,V+.03,j-.03,U+K,U+K+.07,.01,.06,$);Ye(x,T,(V+j)/2-.05,(V+j)/2+.05,U+.12,U+2.1,.01,.065,$);let tt=gt(h);i.get(u?"kawara":"siding").face([T(V-.5,U+2.5,1.25),T(j+.5,U+2.5,1.25),T(j+.5,U+2.95,.02),T(V-.5,U+2.95,.02)],tt),Ye(x,T,V-.5,j+.5,U+2.4,U+2.49,.02,1.25,_)}V=j})}});let b=i.get(u?"kawara":"siding"),M=gt(h),w=gt(u?"#5b626b":h).clone();for(let I of e.parts||[t]){let E=ln(I),T=E.L/2+r,D=E.W/2+r,L=(V,P,U)=>{let[k,z]=E.at(V,P);return W(k,U,-z)},R=n-.1,N=[[-T,-D],[T,-D],[T,D],[-T,D]];if(e.flat){x.face(N.map(([V,P])=>L(V,P,n+.25)),M),N.forEach(([V,P],U)=>{let[k,z]=N[(U+1)%4];x.face([L(V,P,n-.1),L(k,z,n-.1),L(k,z,n+.25),L(V,P,n+.25)],m)});continue}let B=Math.max(.3,T-D),O=R+s;if(b.face([L(-T,-D,R),L(T,-D,R),L(B,0,O),L(-B,0,O)],M),b.face([L(T,D,R),L(-T,D,R),L(-B,0,O),L(B,0,O)],M),b.face([L(T,-D,R),L(T,D,R),L(B,0,O)],M),b.face([L(-T,D,R),L(-T,-D,R),L(-B,0,O)],M),x.face(N.map(([V,P])=>L(V,P,R-.1)),_),N.forEach(([V,P],U)=>{let[k,z]=N[(U+1)%4];x.face([L(V,P,R-.12),L(k,z,R-.12),L(k,z,R+.03),L(V,P,R+.03)],u?w:_)}),!!u){x.tube([L(-B-.15,0,O+.1),L(B+.15,0,O+.1)],[.17,.17],w,6);for(let V of[-1,1]){for(let k of[-1,1])x.tube([L(V*B,0,O+.05),L(V*T,k*D,R+.07)],[.12,.12],w,6);let[P,U]=E.at(V*(B+.2),0);x.tube([W(P,O-.05,-U),W(P,O+.4,-U)],[.17,.11],w,6)}}}}function y_(i,t,e){let{high:n=2.8,rise:s=1.1,over:r=.4,wall:a="#b7aa92",roof:o="#878c8f",band:c=null,trim:l="#6e4a38",face:h=null,shutters:u=null,panel:f=.8,across:p=!1,monitor:g=null,holes:x=null}=e,d=i.get("plain"),m=i.get("siding"),_=ln(t),v=(p?_.W:_.L)/2,y=(p?_.L:_.W)/2,S=gt(a),b=(H,j)=>p?_.at(j,-H):_.at(H,j),M=(H,j,rt)=>{let[J,$]=b(H,j);return W(J,rt,-$)},w=[[-v,-y],[v,-y],[v,y],[-v,y]].map(([H,j])=>b(H,j)),I=w.map((H,j)=>kh(H,w[(j+1)%4],Gn(w)>0)),E=H=>[...I].sort((j,rt)=>Bh(j.to,H)-Bh(rt.to,H))[0],T=h===null?null:E(h),D=n-(c?n*.24:0),L=new Map(I.map(H=>[H,[]]));for(let H of x||[]){let j=E(H.to),rt=we(H.at,.05,j.l-.1),J=we(rt+H.wide,rt+.05,j.l-.05);L.get(j).push({kind:"glass",...H,a:rt,e:J,low:Math.min(H.low||0,n-.2),high:Math.min(H.high,n)})}let R=(H,j,rt,J)=>{let $=0;for(let tt of L.get(H).filter(K=>K.kind==="open"&&K.high>j&&K.low<rt).sort((K,ct)=>K.a-ct.a))tt.a>$&&J($,tt.a,j,rt),tt.low>j&&J(tt.a,tt.e,j,tt.low),tt.high<rt&&J(tt.a,tt.e,tt.high,rt),$=Math.max($,tt.e);$<H.l&&J($,H.l,j,rt)};if(I.forEach((H,j)=>{let rt=j%2===1,J=H===T&&u,$=gt("#4a433c");if(R(H,.25,D,(tt,K,ct,lt)=>gn(m,H,tt,K,ct,lt,0,S)),R(H,0,.28,(tt,K)=>Ye(d,H,tt,K,0,.28,0,.05,gt("#aaa69c"))),c&&gn(m,H,0,H.l,D,n,.02,gt(c)),rt&&m.face([H(0,n),H(H.l,n),H(H.l/2,n+s)],gt(c||a)),x?.some(tt=>tt.kind==="open")&&R(H,.02,n-.03,(tt,K,ct,lt)=>gn(d,H,tt,K,ct,lt,-.07,$)),J){let[tt,K,ct,lt]=u,ft=K/ct,ht=gt("#c6c4bb"),pt=gt("#5e4a40");gn(m,H,tt-.1,tt+K+.1,lt,n,.03,S);for(let yt=0;yt<ct;yt++)gn(i.get("slats"),H,tt+yt*ft,tt+(yt+1)*ft,.05,lt,.04,ht);for(let yt=0;yt<=ct;yt++)Ye(d,H,tt+yt*ft-.06,tt+yt*ft+.06,0,lt,.03,.13,pt);Ye(d,H,tt-.1,tt+K+.1,lt-.06,lt+.1,.03,.15,pt),Ye(d,H,tt-.3,tt+K+.3,-.03,.05,0,1.5,gt("#b8b1a2"))}for(let{kind:tt,a:K,e:ct,low:lt,high:ft}of L.get(H)){let ht=gt(tt==="open"?"#6d6558":tt==="door"?"#aeb0ab":"#8d8f8c");if(tt==="glass"){gn(d,H,K,ct,lt,ft,.03,gt("#5b6466"));for(let pt=1;pt<Math.round((ct-K)/.9);pt++){let yt=St(K,ct,pt/Math.round((ct-K)/.9));Ye(d,H,yt-.025,yt+.025,lt,ft,.03,.07,ht)}}tt==="door"&&(gn(d,H,K,ct,lt,ft,.03,gt("#c4c2b8")),Ye(d,H,K,ct,St(lt,ft,.5)-.03,St(lt,ft,.5)+.03,.03,.07,ht));for(let pt of[K,ct])Ye(d,H,pt-.04,pt+.04,lt,ft,0,.08,ht);Ye(d,H,K-.04,ct+.04,ft-.03,ft+.05,0,.08,ht)}if(!u&&!x&&H.l>2.5)for(let tt=0;tt<Math.floor(H.l/3.2);tt++){let K=(tt+.5)*H.l/Math.floor(H.l/3.2),ct=!tt&&j%2===0,lt=ct?.1:1;gn(d,H,K-f,K+f,lt,2.05,.03,gt("#444c50"));for(let ft of[-f,0,f])Ye(d,H,K+ft-.03,K+ft+.03,lt,2.05,.03,.07,gt("#b9b8b0"));for(let ft of[lt,2.05])Ye(d,H,K-f,K+f,ft-.04,ft+.04,.03,.07,gt("#b9b8b0"))}if(!rt){let tt=gt(l);Ye(d,H,-r,H.l+r,n-.16,n-.03,r-.02,r+.12,tt);for(let K of[.06,H.l-.06])d.tube([H(K,n-.1,r),H(K,n-.35,.12),H(K,.1,.12)],[.05,.05,.05],tt,6)}}),x?.some(H=>H.kind==="open"))for(let[H,j]of[[n-.04,"#3b342d"],[.03,"#6f665b"]])d.face([[-v,-y],[v,-y],[v,y],[-v,y]].map(([rt,J])=>M(rt*.99,J*.99,H)),gt(j));let N=v+r,B=y+r,O=n+s*(1+r/y)-r*s/y,V=n-r*s/y,P=gt(o),U=gt(l);m.face([M(-N,-B,V),M(N,-B,V),M(N,0,O),M(-N,0,O)],P),m.face([M(N,B,V),M(-N,B,V),M(-N,0,O),M(N,0,O)],P);for(let H of[-1,1])for(let j of[-1,1])d.face([M(H*N,j*B,V-.1),M(H*N,0,O-.1),M(H*N,0,O+.02),M(H*N,j*B,V+.02)],U);if(!g)return d.tube([M(-N,0,O+.02),M(N,0,O+.02)],[.12,.12],P,6);let k=Math.min(g[0],y*.8),z=g[1],Z=H=>O-s*H/y,q=.35;for(let H of[-1,1]){m.face([M(-N,H*(k+q),Z(k+q)+z),M(N,H*(k+q),Z(k+q)+z),M(N,0,O+z),M(-N,0,O+z)],P),d.face([M(-v,H*k,Z(k)),M(v,H*k,Z(k)),M(v,H*k,Z(k)+z),M(-v,H*k,Z(k)+z)],gt("#5d574d"));for(let j of[-1,1])m.face([M(j*v,H*k,Z(k)-.05),M(j*v,0,O-.05),M(j*v,0,O+z),M(j*v,H*k,Z(k)+z)],gt(c||a)),d.face([M(j*N,H*(k+q),Z(k+q)+z-.1),M(j*N,0,O+z-.1),M(j*N,0,O+z+.02),M(j*N,H*(k+q),Z(k+q)+z+.02)],U)}}function M_(i,t,e,n,s){let r=ln(e),a=n.across?{L:r.W,W:r.L,at:(R,N)=>r.at(N,-R)}:r,o=a.L/2,c=a.W/2,{film:l="clear",high:h=Math.min(3.5,1.5+c*.58),side:u=1.5,ends:f=[],lining:p=null,posts:g=!1,skirt:x=0,tape:d=null}=n,m=(R,N,B)=>{let[O,V]=a.at(R,N);return W(O,B,-V)},_=R=>{let N=we(1-Math.abs(R)/c,0,1);return u+(h-u)*(.66*Math.pow(Math.sin(N*Math.PI/2),.62)+.34*N)},v=16,y=Array.from({length:v+1},(R,N)=>-c*Math.cos(N/v*Math.PI)),S=t.get("steel"),b=gt("#aab0b1"),M=Math.max(2,Math.round(a.L/.9)),w=a.L/M,I=Ce(Math.round(a.L*31+a.W*7)),E=(R,N)=>{let B=Et(.42,.78,Xc(R*.5+9,N*1.4+3))*.75;return l==="white"?vt("#e8e9e8","#8b8c84",B):l==="shade"?vt("#33363b","#24272b",B):vt("#ffffff","#d5d6c8",B)},T=(R,N,B)=>{let O=R.c.length;R.face(N,B[0]),B.forEach((V,P)=>{R.c[O+P*3]=V.r,R.c[O+P*3+1]=V.g,R.c[O+P*3+2]=V.b})},D=t.get(l==="white"?"tarp":l==="shade"?"plain":"clear"),L=t.get(l==="white"?"tarp":"haze");for(let R=0;R<M;R++){let N=-o+R*w,B=N+w;for(let O=0;O<v;O++){let V=y[O],P=y[O+1];T(D,[m(N,V,_(V)),m(B,V,_(V)),m(B,P,_(P)),m(N,P,_(P))],[[N,V],[B,V],[B,P],[N,P]].map(([U,k])=>E(U+k*.3,_(k))))}for(let O of[-1,1])L.face([m(N,O*c,x),m(B,O*c,x),m(B,O*c,u),m(N,O*c,u)],l==="white"?vt("#e8e9e8","#bfc0b8",Et(.4,.8,Xc(N*.4+20,O*2+7))*.6):vt("#f3f3ea","#cfcdba",I()*.8)),l==="shade"&&D.face([m(N,O*(c+.02),u-.35),m(B,O*(c+.02),u-.35),m(B,O*c,u),m(N,O*c,u)],E(N,u)),p&&t.get("plain").face([m(N,O*(c-.07),0),m(B,O*(c-.07),0),m(B,O*(c-.07),u),m(N,O*(c-.07),u)],gt(p))}for(let R=0;R<=M;R++){let N=-o+R*w;S.tube([m(N,-c+.03,0),...y.filter((B,O)=>O%2===0).map(B=>m(N,B*.99,_(B)-.03)),m(N,c-.03,0)],()=>.019,b,4)}for(let R of[-.98,-.6,0,.6,.98])S.tube([m(-o,R*c,_(R*c)-.05),m(o,R*c,_(R*c)-.05)],[.017,.017],b,4);if(g)for(let R=-o+.25;R<o;R+=Math.max(2.6,a.L/6))t.get("plain").tube([m(R,.05,0),m(R,.05,h-.05)],[.065,.055],gt("#796d64"),5);for(let R of[-1,1]){let[N,B]=a.at(R*o,0),[O,V]=a.at(0,0),P=(Math.atan2(N-O,B-V)/Ra+360)%360,U=f.find($=>Bh($.to,P)<60),k=R>0?1:-1,z=U?.gap&&U.gap.map($=>$*c*k).sort(($,tt)=>$-tt),Z=U?.high??2.3,q=z&&z[0]<=-c&&z[1]>=c&&Z>h,H=($,tt,K=0)=>m(R*(o+K),$,tt);if(q)continue;let j=[...y,...z||[]].filter($=>Math.abs($)<=c).sort(($,tt)=>$-tt),rt=t.get((U?.film??l)==="white"?"tarp":"haze"),J=()=>l==="white"?vt("#ebecea","#c9cac4",I()*.6):vt("#f1f2ea","#c9cabb",I());j.slice(1).forEach(($,tt)=>{let K=j[tt];if($-K<1e-4)return;let ct=z&&(K+$)/2>z[0]&&(K+$)/2<z[1],lt=ct?Z:0;(_(K)>lt||_($)>lt)&&rt.face([H(K,Math.min(lt,_(K))),H($,Math.min(lt,_($))),H($,_($)),H(K,_(K))],J())});for(let $ of[.75,1.5,2.25])if($<h-.2){let tt=$<u?c:c*Math.sqrt(we(1-($-u)/(h-u),0,1))*.98;for(let[K,ct]of z&&$<Z?[[-tt,z[0]],[z[1],tt]]:[[-tt,tt]])ct-K>.1&&S.tube([H(K,$,.02),H(ct,$,.02)],[.015,.015],b,4)}for(let $ of z||[-c*.45,0,c*.45])Math.abs($)<c*.98&&S.tube([H($,0,.02),H($,_($)-.03,.02)],[.022,.022],b,5);if(z&&S.tube([H(z[0],Z,.02),H(z[1],Z,.02)],[.022,.022],b,5),d&&t.get("plain").tube(y.map($=>H($,_($)+.01,.02)),()=>.017,gt(d),4),U?.door){let $=U.door>0?z[k>0?1:0]:z[k>0?0:1],tt=Math.min(1.7,z[1]-z[0]),K=(U.door>0?1:-1)*k,ct=$+K*tt*.35,lt=(ft,ht)=>{let pt=ft*tt*.93;return H(St($,ct,ft),ht,.05+pt)};rt.face([lt(0,.05),lt(1,.05),lt(1,Z),lt(0,Z)],J());for(let[ft,ht]of[[[0,.05],[1,.05]],[[0,Z],[1,Z]],[[0,.05],[0,Z]],[[1,.05],[1,Z]],[[.5,.05],[.5,Z]],[[0,Z/2],[1,Z/2]]])S.tube([lt(...ft),lt(...ht)],[.02,.02],b,4)}}n.floor!==!1&&i.add(mn(e,-.012,s.soil(0,"#dcc8ae"),.4))}function Yc(i,t,e,n,s){Ad(s);let r=new qc;e==="house"?M_(i,r,t,n,s):e==="shed"?y_(r,t,n):__(r,t,n),r.put(i,s,e==="house"?1:0)}function Oh(i=1){let t=new me,e=Ce(5);for(let n=0;n<i;n++){let s=i>1?n*2.4+e()*.5:Math.PI/2,r=i>1?.1+e()*.42:.02,a=i>1?.7+e()*.4:1,o=i>1?(e()-.5)*.35:0,c=i>1?(e()-.5)*.35:0,l=new dt(1,1,1).multiplyScalar(i>1?.78+e()*.34:1),h=Math.cos(s),u=Math.sin(s),f=[[0,0],[.21,.45],[0,1],[-.21,.45]].map(([p,g],x)=>t.vertex(W(o+(h*g-u*p)*a,(x===2?r*.7:x?r*.75:0)*a,c+(u*g+h*p)*a),W(h*.35-u*p*.8,1,u*.35+h*p*.8).normalize(),0,0,x?l:l.clone().multiplyScalar(.7)));t.i.push(f[0],f[1],f[2],f[0],f[2],f[3])}return t.done()}var v_=(i,t,e,n,s,r,a,o,c)=>{let l=i.p.length/3,h=9,u=6,f=c()*9;for(let p=0;p<=u;p++)for(let g=0;g<=h;g++){let x=p/u*Math.PI,d=g/h*Ft,m=.86+.16*Math.sin(d*3+f)*Math.sin(x*2)+.08*Math.sin(d*5+f*2),_=W(Math.sin(x)*Math.cos(d),Math.cos(x),Math.sin(x)*Math.sin(d));i.vertex(W(t+_.x*s*m,e+_.y*r*m,n+_.z*a*m),_,0,0,o.clone().multiplyScalar(.72+.36*Math.max(0,_.y)))}for(let p=0;p<u;p++)for(let g=0;g<h;g++){let x=l+p*(h+1)+g,d=x+h+1;i.i.push(x,x+1,d,d,x+1,d+1)}},zh=class{constructor(t,e,n){let s=Oh(),r=Oh(8),a=Oh(4),o=(c,l)=>new Be(t,c,e.grass,l);Object.assign(this,{kit:e,month:n,pile:new Map,scene:t,near:o(r,{to:10}),far:o(a,{from:10,to:110}),needle:o(e.tuft,{to:9}),brush:o(e.tuft,{from:9,to:110}),dot:o(s,{to:30}),straw:o(e.weedFar,{to:45})})}at(t,e){let n=Math.round(t/40)+","+Math.round(e/40),s=this.pile.get(n);return s||this.pile.set(n,s=new qc),s}crown(t,e,n,s,r,a,o,c,{lo:l,hi:h,size:u=.11,many:f=46,needle:p=!1,dark:g,few:x=3}){v_(t,e,n,s,r*.8,a*.8,o*.8,gt(g||l).clone().multiplyScalar(.6),c);let d=1.35*4*Math.PI*Math.pow((Math.pow(r*a,1.6)+Math.pow(r*o,1.6)+Math.pow(a*o,1.6))/3,1/1.6),m=Math.round(d*f);for(let _=0;_<m;_++){let v=1-2*c(),y=c()*Ft,S=Math.sqrt(1-v*v),b=.76+c()*c()*.3,M=[e+S*Math.cos(y)*r*b,n+v*a*b,s+S*Math.sin(y)*o*b];if(M[1]<.02)continue;let w=vt(l,h,we(.4+v*.35+(c()-.5)*.8,0,1)),I=Math.acos(v),E=u*(.7+c()*.6);if(p){let T=Oe(...M,(1-v)*.8*Math.sin(y),0,-(1-v)*.8*Math.cos(y),E,E);this.needle.add(T,w),_%4===0&&this.brush.add(Oe(...M,(1-v)*.6*Math.sin(y),0,-(1-v)*.6*Math.cos(y),E*2.4,E*1.7),w)}else{let T=Oe(...M,I*.85+(c()-.5)*.8,Math.PI/2-y+(c()-.5)*.8,(c()-.5)*.8,E*1.05);this.near.add(T,w),_%x===0&&this.far.add(Oe(...M,I*.85+(c()-.5)*.6,Math.PI/2-y,(c()-.5)*.6,E*(x>3?3.2:2.3)),w)}}}specks(t,e,n,s,r,a,o,c,l,h,u=-1){for(let f=0;f<o;f++){let p=St(u,1,h()),g=h()*Ft,x=Math.sqrt(1-p*p),d=vt(...l,h());for(let m=0;m<3;m++)this.dot.add(Oe(t+x*Math.cos(g)*s*1.02,e+p*r*1.02,n+x*Math.sin(g)*a*1.02,m*2.1,h()*Ft,m,c),d)}}bare(t,e,n,s,r,{colour:a="#6a5d52",depth:o=4,wide:c=1,leaves:l=null}){let h=gt(a),u=[],f=(p,g,x,d,m)=>{let _=[p],v=m>2?4:3,y=p,S=g.clone();for(let M=0;M<v;M++)S=S.clone().add(W((r()-.5)*.55,(r()-.25)*.3,(r()-.5)*.55)).normalize(),y=y.clone().addScaledVector(S,x/v),_.push(y);if(t.tube(_,M=>d*(1-.42*M),h.clone().multiplyScalar(.85+r()*.35),m>2?6:m>1?4:3),!m){for(let M=0;M<3;M++){let w=S.clone().multiplyScalar(.7).add(W((r()-.5)*1.5,(r()-.15)*.8,(r()-.5)*1.5)).normalize(),I=x*(.7+r()*.8),E=_[1+M%v].clone();t.tube([E,E.clone().addScaledVector(w,I*.55).add(W((r()-.5)*I*.15,0,(r()-.5)*I*.15)),E.clone().addScaledVector(w,I)],[d*.55,d*.4,d*.2],h,3)}u.push(y);return}let b=m===o?3+Math.floor(r()*2):2+Math.floor(r()*2.4);for(let M=0;M<b;M++){let w=(M+r()*.6)/b*Ft,I=m===o?.95*c:.75,E=S.clone().multiplyScalar(1-I*.45).add(W(Math.cos(w)*I,.18,Math.sin(w)*I)).normalize();f(_[M%2&&m<o?v-1:v],E,x*(.62+r()*.22),d*.56,m-1)}};if(f(W(e,-.05,n),W((r()-.5)*.3,1,(r()-.5)*.3),s*.34,s*.032,o),l)for(let p of u)for(let g=0;g<9;g++){let x=[p.x+(r()-.5)*.5,p.y+(r()-.5)*.4,p.z+(r()-.5)*.5],d=vt(...l,r());this.near.add(Oe(...x,r()*2-1,r()*Ft,r()-.5,.13+r()*.06),d),g%3===0&&this.far.add(Oe(...x,r()*2-1,r()*Ft,r()-.5,.3),d)}}done(){for(let t of this.pile.values())t.put(this.scene,this.kit);return[this.near,this.far,this.needle,this.brush,this.dot,this.straw].map(t=>t.ready())}},ye=(i,t,e,n,s,r,a,o,c,l=1)=>{let h=(u,f,p)=>t(u,f,p);i.face([h(e,s,a),h(n,s,a),h(n,s,o),h(e,s,o)],c,l),i.face([h(n,r,a),h(e,r,a),h(e,r,o),h(n,r,o)],c,l),i.face([h(n,s,a),h(n,r,a),h(n,r,o),h(n,s,o)],c,l),i.face([h(e,r,a),h(e,s,a),h(e,s,o),h(e,r,o)],c,l),i.face([h(e,s,o),h(n,s,o),h(n,r,o),h(e,r,o)],c,l)},Aa=(i,t,e,n,s,r,a,o=14)=>i.face(Array.from({length:o},(c,l)=>t(e+Math.cos(l/o*Ft)*r,n+Math.sin(l/o*Ft)*r,s)),a),Ea=(i,t,e,n,s,r,a,o,c=o,l=a)=>{i.tube([t(e,n,s),t(e,n,r)],[a,l],o,14),Aa(i,t,e,n,r,l,c)},Ta=(i,t,e,n,s,r,a,o)=>{let c=(h,u,f)=>t(e+u,n+Math.cos(h)*f,s+Math.sin(h)*f);for(let h=0;h<16;h++){let u=h/16*Ft,f=(h+1)/16*Ft;i.face([c(u,-r,s),c(f,-r,s),c(f,r,s),c(u,r,s)],a);for(let p of[-r,r])i.face([c(u,p,s*.55),c(f,p,s*.55),c(f,p,s),c(u,p,s)],a),i.face([t(e+p,n,s),c(u,p,s*.55),c(f,p,s*.55)],o)}};function S_(i,t,e,n=.31){for(let s=0;s<4;s++){let r=.03+s*n/4;for(let[a,o,c,l]of[[-.26,.26,-.18,-.165],[-.26,.26,.165,.18],[-.26,-.245,-.18,.18],[.245,.26,-.18,.18]])ye(i,t,a,o,c,l,r,r+n/4-.022,e)}for(let s of[-.26,-.02,.24])for(let r of[-.18,.16])ye(i,t,s,s+.02,r,r+.02,0,n,e);ye(i,t,-.26,.26,-.18,.18,0,.03,gt("#a8781c"))}var Ed=()=>gt("#3a3c3f"),b_={lamp(i,t,e){let n=gt("#7d4433");Ea(t,e,0,0,0,.12,.28,gt("#9c988e")),t.tube([e(0,0,0),e(0,0,2.6),e(.02,0,6.9)],[.075,.07,.045],n,8),t.tube([e(0,0,6.85),e(0,0,7)],[.05,.2],gt("#3f3a37"),8),t.tube([e(0,0,7),e(0,0,7.2)],[.2,.05],gt("#3f3a37"),8),Ea(t,e,0,.12,6.55,6.85,.07,gt("#e9e9e2"))},tower(i,t,e,{size:n=1}){let s=gt("#c4463a"),r=gt("#e9e6e2"),a=60*n;for(let o=0;o<10;o++){let c=o*a/10,l=c+a/10,h=St(5,1.7,o/10)*n,u=St(5,1.7,(o+1)/10)*n,f=o%2?r:s;for(let p=0;p<4;p++){let[g,x]=[[1,1],[1,-1],[-1,-1],[-1,1]][p],[d,m]=[[1,-1],[-1,-1],[-1,1],[1,1]][p];t.tube([e(g*h,x*h,c),e(g*u,x*u,l)],[.24,.24],f,4),t.tube([e(g*h,x*h,c),e(d*u,m*u,l)],[.13,.13],f,3),t.tube([e(g*u,x*u,l),e(d*u,m*u,l)],[.14,.14],f,3)}}for(let[o,c]of[[.7,s],[.78,r],[.86,s]])Ea(t,e,0,0,a*o,a*o+.5,4.6*n,c),t.tube([e(0,0,a*o+.5),e(0,0,a*o+2)],[4.6*n,4.6*n],c,12);t.tube([e(0,0,a),e(0,0,a*1.12)],[.3,.12],s,5)},tractor(i,t,e){let n=gt("#b32a24"),s=gt("#2a2b2d"),r=gt("#c8bfae"),a=gt("#6f6b63");for(let o of[-1,1])Ta(t,e,o*.72,-.95,.66,.17,s,r),Ta(t,e,o*.62,1.05,.42,.13,s,r),ye(t,e,o*.72-.2,o*.72+.2,-1.5,-.35,1.32,1.42,n);ye(t,e,-.33,.33,.1,1.75,.62,1.28,n),ye(t,e,-.3,.3,1.75,1.8,.7,1.2,s);for(let o of[-.2,.2])ye(t,e,o-.09,o+.09,1.8,1.83,.98,1.12,gt("#f3f0dd"));ye(t,e,-.4,.4,-1.35,.1,.55,.95,s),ye(t,e,-.25,.25,-1,-.45,.95,1.1,s),ye(t,e,-.25,.25,-1.1,-1,1.05,1.55,s);for(let o of[-.55,.55])for(let c of[-1.35,-.15])t.tube([e(o,c,1.35),e(o,c,2.25)],[.035,.035],s,5);ye(t,e,-.68,.68,-1.6,.15,2.25,2.33,gt("#34373a"));for(let o of[-.52,.52])t.tube([e(o,-.1,1.25),e(o,1.5,1.45),e(o,2.2,.55),e(o,2.5,.35)],[.07,.07,.07,.06],n,5);t.face([e(-.9,2.45,.08),e(.9,2.45,.08),e(.9,2.55,.72),e(-.9,2.55,.72)],a),t.face([e(-.9,2.45,.08),e(.9,2.45,.08),e(.9,3.05,.04),e(-.9,3.05,.04)],a);for(let o of[-.9,.9])t.face([e(o,2.45,.08),e(o,3.05,.04),e(o,2.55,.72)],a)},tank(i,t,e,{color:n="#d9c04c"}){let s=gt(n),r=12,a=(c,l)=>Array.from({length:r},(h,u)=>{let f=u/r*Ft,p=g=>Math.sign(g)*Math.pow(Math.abs(g),.55);return e(p(Math.cos(f))*.42*l,c,.46+p(Math.sin(f))*.44*l)}),o=[[-.62,.82],[-.56,1],[-.22,1],[-.18,.93],[-.12,1],[.12,1],[.18,.93],[.22,1],[.56,1],[.62,.82]].map(c=>a(...c));o.slice(1).forEach((c,l)=>c.forEach((h,u)=>t.face([o[l][u],o[l][(u+1)%r],c[(u+1)%r],h],s))),t.face(o[0],s),t.face(o.at(-1),s),Ea(t,e,0,.1,.88,.97,.14,gt("#2b2c2e"))},tub(i,t,e,{color:n="#b9d6da"}){let s=gt(n),r=gt("#7c4a33"),a=gt("#dfeeee");ye(t,e,-.52,.52,-.36,-.34,.06,.6,s),ye(t,e,-.52,.52,.34,.36,.06,.6,s),ye(t,e,-.52,-.5,-.36,.36,.06,.6,s),ye(t,e,.5,.52,-.36,.36,.06,.6,s),ye(t,e,-.5,.5,-.34,.34,.05,.16,a);for(let[o,c,l,h]of[[-.56,.56,-.4,-.32],[-.56,.56,.32,.4],[-.56,-.48,-.4,.4],[.48,.56,-.4,.4]])ye(t,e,o,c,l,h,.6,.65,a);for(let o of[-.365,.365])t.face([e(-.1,o,.08),e(.5,o,.08),e(.5,o,.52),e(.12,o,.4),e(-.05,o,.22)],r)},well(i,t,e,{size:n=1,high:s=.86}){let r=(o,c,l)=>e(o*n,c*n,l/.86*s),a=gt("#8d8576");t.tube([r(0,0,0),r(0,0,.86)],[.76*n,.76*n],a,20),t.tube([r(0,0,.86),r(0,0,.5)],[.66*n,.66*n],gt("#6d675c"),20);for(let o=0;o<20;o++){let c=o/20*Ft,l=(o+1)/20*Ft,h=(u,f)=>r(Math.cos(u)*f,Math.sin(u)*f,.86);t.face([h(c,.66),h(l,.66),h(l,.76),h(c,.76)],gt("#a39b8b"))}Aa(t,r,0,0,.55,.68,gt("#4b463d"),20)},hose(i,t,e,{size:n=1,color:s=null},r){let a=(h,u,f)=>e(h*n,u*n,f*n),o=.016*(n>1?1.4:1),c=s||"#8a8577",l=s||"#6b7880";for(let h=0;h<7;h++){let u=.36+r()*.34,f=(r()-.5)*.25,p=(r()-.5)*.25;t.tube(Array.from({length:19},(g,x)=>{let d=x/18*Ft;return a(f+Math.cos(d)*u,p+Math.sin(d)*u*.72,.03+h*.018+.012*Math.sin(d*3+h))}),()=>o,vt(c,l,r()),5)}t.tube(Array.from({length:12},(h,u)=>a(.6+u*.17,.2+.22*Math.sin(u*.8),.03)),()=>o,gt(c),5)},reel(i,t,e){let n=gt("#dcdad1"),s=gt("#3b3f42");for(let r of[-.17,.17]){for(let a=0;a<16;a++){let o=a/16*Ft,c=(a+1)/16*Ft,l=(h,u)=>e(r,Math.cos(h)*u,.38+Math.sin(h)*u);t.face([l(o,.22),l(c,.22),l(c,.3),l(o,.3)],n)}t.tube([e(r,-.28,.02),e(r,0,.38),e(r,.28,.02)],[.022,.022,.022],n,5)}t.tube([e(-.16,0,.38),e(.16,0,.38)],[.24,.24],s,14)},tap(i,t,e){ye(t,e,-.07,.07,-.07,.07,0,.95,gt("#e3dfd2")),t.tube([e(0,.06,.82),e(0,.18,.82),e(0,.2,.74)],[.018,.018,.018],gt("#b9a25a"),5),ye(t,e,-.35,.35,.15,.65,0,.08,gt("#a9a397"))},crate(i,t,e,{color:n="#e3961f",n:s=1},r){for(let a=0;a<s;a++){let o=a?(r()-.5)*.05:0;S_(t,(c,l,h)=>e(c+o,l,h+a*.31),a%3===2?vt(n,"#8d7a3a",.25):gt(n))}},bin(i,t,e,{color:n="#cfcdbb",size:s=1}){let r=gt(n),a=s;t.tube([e(0,0,0),e(0,0,.72*a)],[.24*a,.31*a],r,12),Aa(t,e,0,0,.66*a,.29*a,gt("#4d4a43"),12)},compost(i,t,e){let n=gt("#5f9f90");t.tube([e(0,0,0),e(0,0,.55),e(0,0,.8)],[.46,.38,.31],n,14),Ea(t,e,0,0,.8,.88,.33,n)},pallet(i,t,e,{color:n="#2f62ad"}){let s=gt(n);for(let r=0;r<6;r++)ye(t,e,-.55+r*.19,-.55+r*.19+.15,-.55,.55,.1,.14,s);for(let r of[-.52,-.06,.4])ye(t,e,-.55,.55,r,r+.12,0,.1,s)},bricks(i,t,e,{long:n=4},s){let r=Math.max(1,Math.round(n/.42));for(let a=0;a<r;a++)for(let o of a%3===2?[0]:[-.16,.16]){let c=-n/2+(a+.5)*n/r,l=2+Math.floor(s()*4);for(let h=0;h<l;h++){let u=(s()-.5)*.05;ye(t,e,o-.15+u,o+.15+u,c-.19,c+.19,h*.062,h*.062+.056,vt("#7d7e7c","#a3a39f",s()))}}},canes(i,t,e,{long:n=2.2,color:s="#3f9a72",n:r=12,tall:a=0},o){for(let c=0;c<r;c++){let l=(o()-.5)*.35,h=(o()-.5)*.35;t.tube(a?[e(l-.1,0,0),e(h*2.2+.25,.2,a)]:[e(l,-n/2,.03+o()*.08),e(h,n/2,.03+o()*.08)],[.011,.011],gt(s),4)}},logs(i,t,e,{long:n=2.6},s){for(let r=0;r<26;r++){let a=.1+Math.floor(r/7)*.17,o=(r%7-3)*.2+(s()-.5)*.1,c=(s()-.5)*.6;t.tube([e(o*n/1.6,-.55+c*.4,a),e(o*n/1.6+(s()-.5)*.5,.55+c*.4,a+(s()-.5)*.16)],[.07+s()*.05,.05+s()*.05],vt("#4c4238","#7b6c5c",s()),6)}for(let r=0;r<60;r++){let a=e((s()-.5)*n,(s()-.5)*1.1+.5,.35+s()*.35);i.straw.add(Oe(a.x,a.y,a.z,(s()-.5)*2,s()*Ft,(s()-.5)*2,.55+s()*.4),vt("#7b7163","#a39a88",s()))}},heap(i,t,e,{long:n=1.6},s){for(let r=0;r<34;r++){let a=s()*Ft,o=.5+s()*.8,c=(s()-.5)*n,l=(s()-.5)*n*.6,h=.05+s()*.45;t.tube([e(c-Math.cos(a)*o/2,l-Math.sin(a)*o/2,h*.5),e(c,l,h+.05),e(c+Math.cos(a)*o/2,l+Math.sin(a)*o/2,h*.6)],[.018,.014,.006],vt("#6b5442","#957a60",s()),4)}},cover(i,t,e){let n=gt("#a9bcc0"),s=gt("#80563f");t.face([e(-.85,-.6,.08),e(.85,-.6,.08),e(.72,-.5,.72),e(-.72,-.5,.72)],n),t.face([e(.85,.6,.08),e(-.85,.6,.08),e(-.72,.5,.72),e(.72,.5,.72)],n);for(let r of[-1,1])t.face([e(r*.85,-.6,.08),e(r*.85,.6,.08),e(r*.72,.5,.72),e(r*.72,-.5,.72)],n);ye(t,e,-.95,.95,-.68,.68,0,.08,gt("#c0c8c6"));for(let r of[-1,1])t.face([e(-1,r*.68,.72),e(1,r*.68,.72),e(1,0,.92),e(-1,0,.92)],s)},trays(i,t,e,{n=12,color:s="#2f3133"}){for(let r=0;r<n;r++)ye(t,e,-.31,.31,-.16,.16,r*.055,r*.055+.045,gt(s))},seedlings(i,t,e,{long:n=2.4},s){ye(t,e,-.35,.35,-n/2,n/2,.02,.08,gt("#3a3b3c"));for(let r=0;r<n*70;r++){let a=e((s()-.5)*.62,(s()-.5)*n,.08);i.dot.add(Oe(a.x,a.y+.05,a.z,-1+s()*2,s()*Ft,s(),.07+s()*.04),vt("#4d8a3a","#8dbb5a",s()))}},boards(i,t,e,n,s){for(let r=0;r<5;r++){let a=-.5+r*.16;t.face([e(a,-.75,0),e(a,.75,0),e(a-.45,.75,1.75+s()*.15),e(a-.45,-.75,1.75)],vt("#64584f","#8f8073",s()))}},shelf(i,t,e,{long:n=2},s){let r=gt("#cfd0c8");for(let a of[-.4,.4])for(let o of[-n/2,0,n/2])t.tube([e(a,o,0),e(a,o,1.45)],[.022,.022],r,5);for(let a=0;a<5;a++)for(let o of[-.4,.4])t.tube([e(o,-n/2,.2+a*.29),e(o,n/2,.2+a*.29)],[.018,.018],r,4)},bench(i,t,e,{long:n=2.2},s){ye(t,e,-.6,.6,-n/2,n/2,.62,.7,gt("#36506e"));for(let r of[-.5,.5])for(let a of[-n/2+.1,n/2-.1])ye(t,e,r-.04,r+.04,a-.04,a+.04,0,.62,gt("#3b3f42"));for(let r=0;r<9;r++){let a=(s()-.5)*.8,o=(s()-.5)*(n-.4),c=.12+s()*.14;ye(t,e,a-c,a+c,o-c,o+c,.7,.8+s()*.35,vt("#9a8464","#d8cfb8",s()))}},barrow(i,t,e){let n=gt("#4b5a6e");t.face([e(-.3,-.45,.55),e(.3,-.45,.55),e(.24,.3,.35),e(-.24,.3,.35)],n);for(let s of[-1,1])t.face([e(s*.3,-.45,.55),e(s*.24,.3,.35),e(s*.36,.45,.68),e(s*.4,-.5,.75)],n);t.face([e(-.24,.3,.35),e(.24,.3,.35),e(.36,.45,.68),e(-.36,.45,.68)],n);for(let s of[-.25,.25])t.tube([e(s,-1,.62),e(s,-.3,.42),e(s*.4,.55,.2)],[.018,.018,.018],gt("#4f6fa0"),5);Ta(t,e,0,.6,.19,.04,gt("#2a2b2d"),gt("#9a9a94"))},pot(i,t,e,{color:n="#d8577e",size:s=1},r){let a=s;t.tube([e(0,0,.28*a),e(0,0,.62*a)],[.17*a,.23*a],gt(n),12),Aa(t,e,0,0,.58*a,.21*a,gt("#4a3d33"),12);for(let c=0;c<4;c++){let l=c/4*Ft;t.tube([e(Math.cos(l)*.17*a,Math.sin(l)*.17*a,.34*a),e(Math.cos(l)*.2*a,Math.sin(l)*.2*a,0)],[.008,.008],gt("#35383a"),3)}let o=e(0,0,1.05*a);t.tube([e(0,0,.55*a),o],[.018,.012],gt("#5d5140"),5),i.crown(t,o.x,o.y,o.z,.32*a,.34*a,.32*a,r,{lo:"#6b8548",hi:"#bfc76e",size:.1,many:70,dark:"#53663c"})},net(i,t,e,{long:n=2,color:s="#2a66b0"},r){for(let a=0;a<10;a++){let o=(r()-.5)*n;t.tube([e(o-.4,(r()-.5)*.6,.05),e(o,(r()-.5)*.5,.14+r()*.12),e(o+.4,(r()-.5)*.6,.05)],[.03,.08,.03],vt(s,"#e8ecec",r()*.5),5)}},sheet(i,t,e,{long:n=1.6,color:s="#eceae4"},r){let c=r()*9,l=(h,u)=>{let f=h/9-.5,p=u/6-.5,g=1-Math.pow(Math.max(Math.abs(f),Math.abs(p))*2,3);return e(f*n*(1+.15*Math.sin(u*2+c)),p*n*.6*(1+.2*Math.sin(h*1.7+c)),.015+g*(.1+.12*Math.abs(Math.sin(h*2.3+c)*Math.cos(u*1.9+c))))};for(let h=0;h<9;h++)for(let u=0;u<6;u++)t.face([l(h,u),l(h+1,u),l(h+1,u+1),l(h,u+1)],vt(s,"#8f9088",r()*.4))},panel(i,t,e,{long:n=1,high:s=1.9,color:r="#3f8088"},a){for(let o=0;o<5;o++){let c=-n/2+o*n/5;t.face([e(c,0,.03),e(c+n/5,0,.03),e(c+n/5,.03*(o%2),s-.05*a()),e(c,.03*((o+1)%2),s-.05*a())],vt(r,"#26494e",a()*.35))}},ladder(i,t,e,{long:n=2.6,tall:s=0}){let r=gt("#b9bcb8");for(let o of[-.24,.24]){let c=(l,h=0)=>s?e(o,l*n*.35,.04+l*s+h):e(o,-n/2+l*n,.12+h);t.tube([c(0),c(1)],[.028,.028],r,4)}let a=Math.round(n/.3);for(let o=1;o<a;o++){let c=o/a;t.tube(s?[e(-.24,c*n*.35,.04+c*s),e(.24,c*n*.35,.04+c*s)]:[e(-.24,-n/2+c*n,.12),e(.24,-n/2+c*n,.12)],[.02,.02],r,4)}},carrier(i,t,e){let n=gt("#b2434a"),s=gt("#2b2c2e"),r=gt("#3a3936");for(let a of[-.42,.42])ye(t,e,a-.13,a+.13,-1,1,.05,.42,r),Ta(t,e,a,.9,.22,.13,r,gt("#77736a")),Ta(t,e,a,-.9,.22,.13,r,gt("#77736a"));ye(t,e,-.55,.55,-1.15,.35,.5,.6,n);for(let a of[-.55,.53])for(let o of[.62,.86,1.1])ye(t,e,a,a+.03,-1.15,.35,o,o+.06,n);ye(t,e,-.55,.55,-1.15,-1.12,.6,1.1,n),ye(t,e,-.34,.34,.72,1.2,.42,.95,n),t.face([e(-.34,1.2,.95),e(.34,1.2,.95),e(.26,.8,1.12),e(-.26,.8,1.12)],n),ye(t,e,-.52,.52,1.12,1.24,.4,.56,n);for(let a of[-.24,.24])ye(t,e,a-.07,a+.07,1.2,1.23,.66,.8,gt("#efeadb"));ye(t,e,-.24,.24,.36,.62,.62,.98,s);for(let a of[-.48,.48])t.tube([e(a,.35,.6),e(a,.35,1.62)],[.028,.028],n,5);for(let a of[1.3,1.62])t.tube([e(-.48,.35,a),e(.48,.35,a)],[.028,.028],n,5);t.tube([e(0,.85,1.1),e(0,.72,1.28)],[.02,.02],s,4),Aa(t,e,0,.72,1.29,.17,s,12)},crawler(i,t,e){let n=gt("#b0705a"),s=gt("#3a3836");for(let r of[-.38,.38])ye(t,e,r-.12,r+.12,-.75,.75,.04,.32,s);ye(t,e,-.42,.42,-.7,.7,.34,.62,n),ye(t,e,-.4,.02,-.1,.6,.62,1.12,n),ye(t,e,.1,.4,-.55,.25,.62,.98,n),ye(t,e,.14,.36,.2,.5,.62,1.2,n),ye(t,e,.16,.34,.46,.52,1,1.16,gt("#ece8da"));for(let r of[-.3,.3])t.tube([e(r,-.6,.6),e(r,-1,1.05)],[.02,.02],s,4)},plow(i,t,e){let n=gt("#4c4f52"),s=gt("#d8bf3a");ye(t,e,-.95,.95,-.06,.06,.72,.86,n);for(let r of[-.8,.8])ye(t,e,r-.12,r+.12,-.12,.12,.7,.98,n),t.tube([e(r,0,.7),e(r*1.02,.12,.3)],[.05,.05],s,5),t.face([e(r-.05,.06,.34),e(r+.05,.06,.34),e(r+.03,.24,.03),e(r-.03,.24,.03)],gt("#7a4a34"));for(let r of[-.38,.38])t.tube([e(r,0,.8),e(r*.9,-.1,.05)],[.035,.035],Ed(),5),t.tube([e(r*.9,-.35,.04),e(r*.9,.35,.04)],[.03,.03],Ed(),5);for(let r of[-.25,.25])t.tube([e(r,0,.86),e(r*.7,-.15,1.15)],[.04,.04],n,5)},niwaki(i,t,e,{high:n=3.6,color:s="dark"},r){let a=s==="gold",o=a?{lo:"#75823f",hi:"#c2b95c",dark:"#565f38"}:{lo:"#3d4d3c",hi:"#6f8258",dark:"#333f33"},c=gt("#6b5b4c"),l=u=>e(.22*Math.sin(u*4+n),.16*Math.cos(u*5),u*n*.86);t.tube(Array.from({length:7},(u,f)=>l(f/6)),u=>.13*(1-.6*u),c,7);let h=[[0,0,1,.62],...Array.from({length:6},(u,f)=>{let p=.4+f*.09,g=f*2.4+n;return[Math.cos(g)*(1.25-p*.55),Math.sin(g)*(1.25-p*.55),p,.6-.18*p+r()*.12]})];for(let[u,f,p,g]of h){let x=e(u,f,p*n*.95);if(u||f){let d=l(we(p-.12,0,1));t.tube([d,W(St(d.x,x.x,.5),St(d.y,x.y,.35),St(d.z,x.z,.5)),x],[.06,.05,.03],c,5)}i.crown(t,x.x,x.y+.08,x.z,g,g*.42,g,r,{...o,needle:!0,size:a?.13:.11,many:75})}},camellia(i,t,e,{high:n=2.8,wide:s=1.1},r){let a=e(0,0,n*.56);t.tube([e(0,0,0),a],[.07,.05],gt("#6f6355"),6),i.crown(t,a.x,a.y,a.z,s,n*.46,s,r,{lo:"#36463a",hi:"#667a57",size:.12,many:48}),i.specks(a.x,a.y,a.z,s,n*.46,s,i.month<5||i.month>10?22:0,.09,["#b3202c","#e0485a"],r,-.35)},citrus(i,t,e,{high:n=2.2,wide:s=1},r){let a=e(0,0,n*.54);t.tube([e(0,0,0),a],[.06,.045],gt("#6f6355"),6),i.crown(t,a.x,a.y,a.z,s,n*.46,s,r,{lo:"#46603c",hi:"#86a05c",size:.12,many:46}),i.specks(a.x,a.y-.1,a.z,s,n*.42,s,i.month<3||i.month>9?18:0,.1,["#ee8a1c","#f6a93a"],r,-.35)},evergreen(i,t,e,{high:n=5,wide:s=1.8},r){t.tube([e(0,0,0),e(.1,0,n*.5)],[.14,.09],gt("#5d5145"),7);for(let[a,o,c,l]of[[0,0,.66,.86],[.5,.3,.48,.8],[-.5,-.2,.52,.78],[.1,-.5,.42,.7]]){let h=e(a*s*.7,o*s*.7,c*n);i.crown(t,h.x,h.y,h.z,s*l*.8,n*.3*l*1.1,s*l*.8,r,{lo:"#33433a",hi:"#617556",size:.17,many:24})}},bush(i,t,e,{high:n=.9,wide:s=.8,long:r=0,color:a="#5e7d3c"},o){let c=e(0,0,n*.42),l=e(1,0,0).sub(e(0,0,0)),h=r?Math.max(1,Math.round(r/s/1.1)):1;for(let u=0;u<h;u++){let f=h>1?(u/(h-1)-.5)*(r-s*1.6):0,p=vt(a,"#34382f",.5),g=vt(a,"#c9c795",.16);i.crown(t,c.x+l.x*f,c.y,c.z+l.z*f,s*(.95+o()*.1),n*.58*(.92+o()*.16),s*.95,o,{lo:"#"+p.getHexString(),hi:"#"+g.getHexString(),size:.078,many:84})}},mahonia(i,t,e,{high:n=1.6},s){for(let r=0;r<7;r++){let a=r*2.4,o=.15+s()*.45,c=e(Math.cos(a)*o,Math.sin(a)*o,n*(.5+s()*.42));if(t.tube([e(Math.cos(a)*o*.3,Math.sin(a)*o*.3,0),c],[.025,.018],gt("#7b6a50"),4),i.crown(t,c.x,c.y-.12,c.z,.42,.34,.42,s,{lo:"#415a44",hi:"#86a067",size:.17,many:34}),i.month<4||i.month>10)for(let l=0;l<7;l++){let h=l*.9;for(let u=0;u<7;u++)i.dot.add(Oe(c.x+Math.cos(h)*(.05+u*.03),c.y+.2+u*.035,c.z+Math.sin(h)*(.05+u*.03),s()*3,s()*Ft,s()*3,.055),vt("#e3c21e","#f3e068",s()))}}},bare(i,t,e,{high:n=4,wide:s=1,color:r="#6a5d52"},a){let o=e(0,0,0),c=i.month;i.bare(t,o.x,o.z,n,a,{colour:r,wide:s,depth:n>3?4:3,leaves:c>3&&c<11?["#4c7a34","#93b552"]:c===11?["#c0672a","#dba23c"]:null})},fern(i,t,e,{high:n=1.6},s){for(let r=0;r<26;r++){let a=e((s()-.5)*1.1,(s()-.5)*1.1,-.02);i.straw.add(Oe(a.x,a.y,a.z,(s()-.5)*.3,s()*Ft,(s()-.5)*.3,n*(.7+s()*.4)),vt("#7f9a3a","#d0a83e",s()))}}},Td={lawn:["#cdb78c",.25],moss:["#a6a588",.5],gravel:["#ded7c8",0],soil:["#d9c6ae",0],green:["#a3aa90",.8],leafy:["#97a492",1]};function Rd(i,t,e,n){if(!t?.length)return[];Ad(e);let s=new zh(i,e,n),r=[];if(t.forEach((a,o)=>{if(a.kind==="patch"&&a.tone==="puddle"){let x=ln(a.ring).at(0,0),d=a.ring.length,m=mn(Array.from({length:d*7},(_,v)=>{let y=Math.floor(v/7),S=v%7/7,[b,M,w,I]=[-1,0,1,2].map(D=>a.ring[(y+D+d)%d]),E=D=>.5*(2*M[D]+(w[D]-b[D])*S+(2*b[D]-5*M[D]+4*w[D]-I[D])*S*S+(3*M[D]-b[D]-3*w[D]+I[D])*S*S*S),T=.86+.3*Xc(v*.6+3,d);return[0,1].map(D=>x[D]+(E(D)-x[D])*T)}),-.008,e.mud,1);m.renderOrder=2,i.add(m);return}if(a.kind==="patch"){let[x,d]=Td[a.tone]||Td.soil,m=mn(a.ring,-.034+o*.0012,e.soil(d,x),.3);m.material.polygonOffset=!0,m.material.polygonOffsetFactor=m.material.polygonOffsetUnits=-.5,i.add(m);return}if(a.kind==="hedge"){let{high:x=.85,wide:d=.9,color:m="#5c7440"}=a,_=Ce(900+o*13),v=vt(m,"#34402f",.5),y=vt(m,"#a3a869",.36);a.line.slice(1).forEach(([S,b],M)=>{let[w,I]=a.line[M],E=Math.hypot(S-w,b-I),T=we(Math.round(E/Math.max(.8,d*.7)),1,200);for(let D=0;D<T;D++){let L=(D+.5)/T,R=St(w,S,L)+(_()-.5)*.16,N=St(I,b,L)+(_()-.5)*.16,B=.88+_()*.26;s.crown(s.at(R,N).get("plain"),R,x*.44*B,-N,d*.56*B,x*.54*B,d*.56*B,_,{lo:"#"+v.getHexString(),hi:"#"+y.getHexString(),size:.088,many:Math.min(32,64/(d*d+x*x)),few:5})}});return}if(a.kind==="fence"){let{high:x=1.6,color:d="#cfd2d0"}=a;a.line.slice(1).forEach((m,_)=>{let v=a.line[_],y=kh(v,m),S=s.at(...v),b=gt(d);gn(S.get("siding"),y,0,y.l,.05,x,0,b,1.6);for(let M=0;M<=y.l+.01;M+=y.l/we(Math.round(y.l/2),1,300))Ye(S.get("plain"),y,M-.03,M+.03,0,x+.04,-.03,.03,gt("#a7aaa8"));Ye(S.get("plain"),y,0,y.l,x-.03,x+.04,-.03,.03,gt("#a7aaa8"))});return}if(a.kind==="canopy"){let{high:x=2.4,tall:d=2.9,color:m="#c9ccca",turn:_=0,n:v=1}=a,y=[Math.sin(_*Ra),Math.cos(_*Ra)],S=a.ring.map(([L,R])=>L*y[0]+R*y[1]),b=Math.min(...S),M=Math.max(...S),w=L=>St(d||x,x,(S[L]-b)/(M-b||1)),I=s.at(...a.ring[0]),E=gt(v?"#5a4c40":"#8b9092"),T=a.ring.map(([L,R],N)=>W(L,w(N),-R)),D=a.ring.map(([L,R],N)=>W(L,w(N)-.09,-R));I.get("siding").face(T,gt(m)),I.get("plain").face(D,E),a.ring.forEach((L,R)=>{let N=(R+1)%a.ring.length;if(I.get("plain").face([D[R],D[N],T[N],T[R]],E),!v||(S[R]+S[N])/2<St(b,M,.8))return;let B=a.ring[N],O=Math.hypot(B[0]-L[0],B[1]-L[1]),V=we(Math.round(O/3.4),1,40);for(let P=0;P<=V;P++){let U=St(.03,.97,P/V),k=St(L[0],B[0],U)-y[0]*.35,z=St(L[1],B[1],U)-y[1]*.35;I.get("plain").tube([W(k,0,-z),W(k,x-.05,-z)],[.075,.07],E,5)}});return}if(a.kind==="wire"){let x=gt("#a7a9a6"),d=11,m=a.line.map(([_,v],y)=>{let[S,b]=a.line[y+1]?[a.line[y],a.line[y+1]]:[a.line[y-1]||[_-1,v],a.line[y]],M=Math.hypot(b[0]-S[0],b[1]-S[1])||1,w=[-(b[1]-S[1])/M,(b[0]-S[0])/M],I=s.at(_,v).get("plain"),E=(T,D)=>W(_+w[0]*T,D,-(v+w[1]*T));I.tube([E(0,0),E(0,d)],[.17,.11],x,8);for(let T of[d-.5,d-1.5])I.tube([E(-.9,T),E(.9,T)],[.05,.05],gt("#7d8280"),4);return y%2&&I.tube([E(.42,d-3.1),E(.42,d-2.2)],[.24,.24],gt("#b9bdbb"),10),[E(-.8,d-.45),E(0,d-.45),E(.8,d-.45),E(-.7,d-1.45),E(.7,d-1.45),E(.1,d-3.6),E(.1,d-4.2)]});m.slice(1).forEach((_,v)=>_.forEach((y,S)=>{let b=m[v][S],M=10,w=b.distanceTo(y)*.022;for(let I=0;I<M;I++)for(let E of[I/M,(I+1)/M])r.push(St(b.x,y.x,E),St(b.y,y.y,E)-w*4*E*(1-E),St(b.z,y.z,E))}));return}let c=b_[a.kind];if(!c)return;let[l,h]=a.at,u=(a.turn||0)*Ra,f=Math.sin(u),p=Math.cos(u),g=(x,d,m)=>W(l+d*f+x*p,m,-(h+d*p-x*f));c(s,s.at(l,h).get("plain"),g,a,Ce(1e3+o*37+Math.round(l*10)))}),r.length){let a=new Je;a.setAttribute("position",new Ve(new Float32Array(r),3));let o=new fi(a,e.cable);o.frustumCulled=!1,i.add(o)}return s.done()}var Kn=W(0,1,0),hn=(i,t)=>i.clone().multiplyScalar(t),An=(i,t,e,n,s,r,a=1)=>{let o=[i.clone()],c=i.clone();for(let l=0;l<r;l++){let h=e+(n-e)*Math.pow((l+.5)/r,a);c.add(W(Math.sin(h)*Math.cos(t),Math.cos(h),Math.sin(h)*Math.sin(t)).multiplyScalar(s/r)),o.push(c.clone())}return o},Vh=(i,t,e=.5)=>n=>(i+(1-i)*Et(.02,t,n))*Math.pow(Math.max(0,1-Math.pow(Math.max(0,(n-t)/(1.0001-t)),2.4)),e);function ji(i,t,e,n,s,r,{rib:a=null,cup:o=.2,cols:c=1,wave:l=0,seed:h=0,soft:u=.3,ts:f=null}={}){let p=t.length-1,g=W(-Math.sin(e),0,Math.cos(e)),x=i.p.length/3,d=c===2?[-1,0,1]:[-1,1],m=d.length;t.forEach((_,v)=>{let y=f?f[v]:v/p,S=t[Math.min(v+1,p)].clone().sub(t[Math.max(v-1,0)]).normalize(),b=g.clone().cross(S),M=n(y)*(1+l*.45*Math.sin(y*23+h*2)),w=s.clone().lerp(r,Et(0,.6,y));d.forEach(I=>i.vertex(_.clone().addScaledVector(g,I*M).addScaledVector(b,Math.abs(I)*M*(o+l*Math.sin(y*9+h+I*1.7))),b.clone().addScaledVector(g,-I*(o+.12)).lerp(Kn,u).normalize(),0,0,I||!a?w:w.clone().lerp(a,.42*(1-y*.6))))});for(let _=0;_<p;_++)for(let v=0;v<m-1;v++){let y=x+_*m+v;i.i.push(y,y+1,y+m,y+m,y+1,y+m+1)}}function Gh(i,t,e,{n,L:s,W:r,tilt:a,prof:o,colors:c,rib:l,cup:h=.25,wave:u=.1,bend:f=1.3,y:p=0,foot:g=.03,inner:x=.7,fade:d=null}){let m=e?e>1?.45:.75:1,_=Math.max(3,Math.round(n*m)),v=e?e>1?1.55:1.18:1;for(let y=0;y<_;y++){let S=y/Math.max(1,_-1),b=y*2.4+(t()-.5)*.44,M=s*(1-(1-x)*S)*(.92+t()*.14),w=a[0]+(a[1]-a[0])*S+(t()-.5)*.12,I=si(t,c).lerp(ve(c[1]),S*.55);d&&S<d[1]&&I.lerp(ve(d[0]),.3+t()*.5);let E=W(Math.cos(b)*g,p,Math.sin(b)*g),T=hn(I,St(.4,.72,S)),D=e?null:An(E,b,w*.55,w*f,M,20,1.2),L=D?Cd.map(R=>D[Math.round(R*20)]):An(E,b,w*.55,w*f,M,e>1?2:3,1.2);ji(i,L,b,R=>M*r*v*(e>1?[.35,1,.12][Math.round(R*2)]:o(R)),l?T.lerp(ve(l),.16):T,I,{rib:l&&!e?ve(l):null,cup:h,cols:e?1:2,wave:e?0:u,seed:t()*9,ts:e?null:Cd})}}var Cd=[0,.2,.4,.55,.7,.8,.9,.95,1],ve=i=>i.isColor?i.clone():vt(i,i,0);function cr(i,t,e,n,s=W(0,0,0),r=null){let a=i.p.length/3,o=t.length-1;t.forEach(([c,l],h)=>{let[u,f]=t[Math.max(0,h-1)],[p,g]=t[Math.min(o,h+1)],x=Math.hypot(p-u,g-f)||1,d=(g-f)/x,m=-(p-u)/x;for(let _=0;_<=e;_++){let v=_/e*Ft,y=W(Math.cos(v)*c,l,Math.sin(v)*c),S=W(Math.cos(v)*d,m,Math.sin(v)*d);r&&(y.applyAxisAngle(r[0],r[1]),S.applyAxisAngle(r[0],r[1])),i.vertex(y.add(s),S,0,0,n(h/o,v))}});for(let c=0;c<o;c++)for(let l=0;l<e;l++){let h=a+c*(e+1)+l,u=h+e+1;i.i.push(h,u,h+1,h+1,u,u+1)}}var lr=(i,t,e,n,s,r)=>{let a=r?r>1?3:4:6;cr(i,Array.from({length:a+1},(o,c)=>[t*Math.sin(Math.PI*c/a),-t*e*Math.cos(Math.PI*c/a)]),r?r>1?5:7:10,s,n)};function Hh(i,t,e,n,s,r,a,o,{span:c=1.25,low:l=2.5,high:h=.1,off:u=.03}={}){let f=i.p.length/3,p=4;for(let g=0;g<=p;g++)for(let x=0;x<=p;x++){let d=g/p,m=x/p*2-1,_=l+(h-l)*d,v=c*(.5+.5*Et(0,.4,d))*(1-.3*Et(.75,1,d))/Math.pow(Math.max(.42,Math.sin(_)),.6),y=Math.max(Math.abs(m),Et(.55,1,d)),S=e*(1+u+.1*y*y*y),b=r+m*v,M=W(Math.sin(_)*Math.cos(b),Math.cos(_)*n,Math.sin(_)*Math.sin(b));i.vertex(W(M.x*S,s+M.y*S,M.z*S),M.clone().addScaledVector(W(-Math.sin(b),0,Math.cos(b)),-m*.35).normalize(),0,0,a.clone().lerp(o,m===0?.42*(1-d*.5):.22*y).multiplyScalar(St(.62,1,Et(0,.55,d))))}for(let g=0;g<p;g++)for(let x=0;x<p;x++){let d=f+g*(p+1)+x;i.i.push(d,d+1,d+p+1,d+p+1,d+1,d+p+2)}}function or(i,t,e,n,s,r,a,o,c=.2,l=Kn,h=!1){let u=i.p.length/3,f=t.clone().addScaledVector(e,s*.42),p=n.clone().multiplyScalar(.35);if(h){i.vertex(t,l,0,0,a);for(let g of[1,-1])for(let[x,d]of[[.3,.92],[.68,.8]])i.vertex(t.clone().addScaledVector(e,s*x).addScaledVector(n,r*d*g).addScaledVector(Kn,-c*s*x*x),l.clone().addScaledVector(p,g).normalize(),0,0,o);i.vertex(t.clone().addScaledVector(e,s).addScaledVector(Kn,-c*s),l,0,0,o),i.i.push(u,u+1,u+3,u+1,u+2,u+3,u+3,u+2,u+4,u+2,u+5,u+4);return}i.vertex(t,l,0,0,a),i.vertex(f.clone().addScaledVector(n,r),l.clone().add(p).normalize(),0,0,o),i.vertex(t.clone().addScaledVector(e,s).addScaledVector(Kn,-c*s),l,0,0,o),i.vertex(f.clone().addScaledVector(n,-r),l.clone().sub(p).normalize(),0,0,o),i.i.push(u,u+1,u+2,u,u+2,u+3)}function Wh(i,t,e,{pairs:n,size:s,slim:r=.42,start:a=.3,tip:o=1.4,thick:c=.003,c:l,stalk:h,droop:u=.25,ends:f=.45,tube:p=!0}){let g=e.length-1,x=e.slice(1).reduce((m,_,v)=>m+_.distanceTo(e[v]),0),d=hn(l,.62);p&&i.tube(e,m=>c*(1-.65*m),m=>h.clone().lerp(l,m*.5),3);for(let m=0;m<=n;m++){let _=m===n,v=_?.97:a+(1-a)*(m+.3)/n,y=Math.min(g-1,Math.floor(v*g)),S=e[y].clone().lerp(e[y+1],v*g-y),b=e[y+1].clone().sub(e[y]).normalize(),M=b.clone().cross(Kn);M.length()<.05&&M.set(1,0,0),M.normalize();let w=M.clone().cross(b).normalize().lerp(Kn,.35).normalize(),I=x*s*(_?o:f+(1-f)*Math.sin(Math.PI*(.25+.6*m/Math.max(1,n-1))))*(.88+t()*.22);for(let E of _?[0]:[-1,1]){let T=b.clone().multiplyScalar(E?.5:1).addScaledVector(M,E).addScaledVector(Kn,(t()-.4)*.2).normalize();or(i,S,T,T.clone().cross(w).normalize(),I,I*r,d,l.clone().lerp(ve("#9dbd68"),t()*.3),u,w,!0)}}}function Id(i,t,e,n,s,r,a,o,c,l=.3,h=2){let u=W(Math.cos(e)*Math.cos(n),-Math.sin(n),Math.sin(e)*Math.cos(n)),f=W(-Math.sin(e),0,Math.cos(e)),p=f.clone().cross(u),g=i.p.length/3,x=(d,m,_)=>{let v=-l*Math.max(0,d)*Math.max(0,d)+.12*m*m-.1*Math.max(0,-d),y=p.clone().addScaledVector(u,2*l*Math.max(0,d)*.6).addScaledVector(f,-.3*m).lerp(Kn,.2).normalize();i.vertex(t.clone().addScaledVector(u,d*s).addScaledVector(p,v*s).addScaledVector(f,m*s),y,0,0,_)};x(0,0,c);for(let d=1;d<=h;d++)for(let m=0;m<a;m++){let _=m/a*Ft,v=_<Math.PI?_:_-Ft,y=r(v)*d/h,S=m%2?0:.12;x(Math.cos(v)*y,Math.sin(v)*y,c.clone().lerp(o,we(.35+d/h*.65-S*2,0,1)))}for(let d=0;d<a;d++)i.i.push(g,g+1+d,g+1+(d+1)%a);for(let d=0;d<h-1;d++)for(let m=0;m<a;m++){let _=g+1+d*a+m,v=g+1+d*a+(m+1)%a;i.i.push(_,_+a,v,v,_+a,v+a)}}function Jc(i,t,e,n,s,r,a=5){let o=t()*Ft,c=W((t()-.5)*.8,1,(t()-.5)*.8).normalize(),l=W(1,0,0).addScaledVector(c,-c.x).normalize(),h=c.clone().cross(l);for(let u=0;u<a;u++){let f=o+u/a*Ft,p=l.clone().multiplyScalar(Math.cos(f)).addScaledVector(h,Math.sin(f)),g=l.clone().multiplyScalar(-Math.sin(f)).addScaledVector(h,Math.cos(f)),x=i.p.length/3;i.vertex(e,c,0,0,r),i.vertex(e.clone().addScaledVector(p,n*.7).addScaledVector(g,n*.42),c,0,0,s),i.vertex(e.clone().addScaledVector(p,n),c,0,0,s),i.vertex(e.clone().addScaledVector(p,n*.7).addScaledVector(g,-n*.42),c,0,0,s),i.i.push(x,x+1,x+2,x,x+2,x+3)}}function ar(i,t,{n:e,long:n,wide:s,tall:r,w:a,lean:o,low:c,high:l},h=1){a*=h;for(let u=0;u<e;u++){let f=(t()-.5)*n,p=(t()-.5)*s,g=t()*Ft,x=Math.cos(g),d=Math.sin(g),m=W(x*.3,1,d*.3).normalize(),_=i.p.length/3,v=r*(.72+t()*.3),y=si(t,l);i.vertex(W(f-d*a,0,p+x*a),m,0,0,c),i.vertex(W(f+d*a,0,p-x*a),m,0,0,c),i.vertex(W(f+x*o,v,p+d*o),m,0,0,y),i.i.push(_,_+1,_+2)}}var Ia=(i,t)=>cr(i,[[t,-.004],[t*.8,.008],[0,.012]],8,()=>vt("#6b5541","#6b5541",0)),Zt=(i,t)=>i[t],Hn=(i,t,e)=>n=>e*(1-Et(i,t,Math.abs(n))),w_=i=>t=>(t=Math.abs(t),i===0?.23*Et(.075,.21,t)-.055*Et(.32,.49,t):i===1?.17*Et(.075,.21,t)-.055*Et(.32,.49,t):i===2?.03+.025*Et(.04,.25,t)-.015*Et(.35,.5,t):i===3?.255*(1-Et(.075,.43,t)):.36*(1-Et(.075,.43,t)));function E_(i,t,e,n){let s=Zt([.165,.34,.42,.47,.52],e),r=Zt([.0026,.005,.0075,.01,.0118],e),a=Zt([2,4,5,6,6],e),o=Zt([.02,.035,.04,.045,.055],e),c=t()*Ft;n||i.tube([W(0,-.02,0),W(0,o*1.2,0)],()=>r*1.05,l=>vt("#e3e8c4","#9dbb7e",l),5);for(let l=0;l<a;l++){let h=l/Math.max(1,a-1),u=c+(l%2?0:Math.PI)+(t()-.5)*.8,f=(s-o)*(.8+.28*Math.sin(h*2.4))*(.92+t()*.16),p=(.52-.36*h)*(.8+t()*.4),g=vt("#4a8655","#5f9c74",t()),x=hn(vt("#a8c088","#4f8c66",.55),n?.52:.66),d=g.clone().lerp(ve("#86b070"),n?.15:.4).multiplyScalar(n?.88:1),m=e>1&&t()<.2?.55:0;n?ri(i,u,f*Math.cos(p*.8)+o,f*Math.sin(p)*1.05,r*1.5,0,0,m*.3,x,d,2):i.tube(An(W(Math.cos(u)*r*.3,o*(.6+.4*h),Math.sin(u)*r*.3),u,p*.35,p*1.25+m,f,4,1.5),[r*.72,r*1.05,r*1.02,r*.72,r*.06],_=>_<.5?x.clone().lerp(g,_*2):g.clone().lerp(d,_*2-1),3)}}function T_(i,t,e,n){let s=Zt([.032,.125,.25,.39,.44],e),r=Zt([2,3,6,9,10],e);if(!e){for(let o of[0,Math.PI])ri(i,o+.2,.012,s,.003,0,0,0,ve("#6da23d"),ve("#8fbf58"),1);return}!n&&e>2&&cr(i,[[.018,-.01],[.016,.012],[.006,.022]],6,o=>vt("#e58a3c","#8aa04a",o));let a=n?Math.round(r*1.5):r;for(let o=0;o<a;o++){let c=o/Math.max(1,a-1),l=o*2.4+(t()-.5)*.6,h=.88-.62*c+(t()-.5)*.16,u=s*(.78+.26*Math.sin(c*2.6))*(.9+t()*.18),f=vt("#48852f","#86b651",(n?.12:.18)+.5*c*t()+t()*.2),p=hn(f,n?.6:.5),g=An(W(0,0,0),l,h*.35,h*1.7+.15,u,n?2:4,1.3);if(ji(i,g,l,x=>n?u*[.015,.075,.01][Math.round(x*2)]:.0022*(1-x*.6),p,f,{cup:.1}),!n)for(let x=0;x<5;x++){let d=.38+x*.145,m=Math.min(3,Math.floor(d*4)),_=g[m].clone().lerp(g[m+1],d*4-m),v=g[m+1].clone().sub(g[m]).normalize(),y=W(-Math.sin(l),0,Math.cos(l)),S=u*.26*Math.pow(Math.sin(Math.PI*(.24+.15*x)),.8);for(let b of[-1,1]){let M=v.clone().multiplyScalar(.6).addScaledVector(y,b*.85).addScaledVector(Kn,(t()-.4)*.3).normalize(),w=f.clone().lerp(ve("#93bd5c"),t()*.5);or(i,_,M,M.clone().cross(Kn).normalize(),S,S*.13,p,w,.12);for(let I of[-.7,.7]){let E=M.clone().addScaledVector(M.clone().cross(Kn).normalize(),I).normalize();or(i,_.clone().addScaledVector(M,S*.35),E,E.clone().cross(Kn).normalize(),S*.6,S*.1,p,w,.12)}}}}}function A_(i,t,e,n){let s=Zt([.17,.23,.46,.66,.6],e),r=Zt([.0022,.004,.0075,.0095,.008],e),a=Zt([3,4,7,9,8],e),o=Zt([0,0,.014,.034,.043],e),c=e===4&&t()<.8,l=t()*Ft,h=e===4?.35+t()*.4:e===3?.04:0;n<2&&Ia(i,Math.max(.034,o*1.15)),o&&n<2&&lr(i,o,.9,W(0,o*.35,0),(f,p)=>vt("#c79a62","#e6d3aa",Et(.4,1,f)*.6+.2*Math.abs(Math.sin(p*5))),n);let u=o?o*1.15:.01;for(let f=0;f<a;f++){let p=f/Math.max(1,a-1),g=(s-u)*(.7+.34*Math.sin(p*2.7))*(.9+t()*.18),x=vt("#4a8138","#5a9163",t()).lerp(ve("#c9b06a"),h*(.5+t()*.6)),d=hn(vt("#a9c26c","#5a9163",.6),.7),m=x.clone().lerp(ve("#c3b56e"),e>3?.5:e>2?.2:.12);if(c){let y=l+(t()-.5)*.8,S=An(W(0,u,0),y,.5,1.75,g,4,.5);S.forEach(b=>{b.y=Math.max(b.y,.012+.012*p)}),n?ji(i,[S[0],S[2],S[4]],y,b=>r*1.5*(1-b*.8),d,m,{cup:.1}):i.tube(S,[r*.8,r*1,r*.9,r*.6,r*.05],b=>x.clone().lerp(m,b),3);continue}let _=l+(f%2?0:Math.PI)+(t()-.5)*1.5,v=(.72-.55*p)*(e===1?1.25:1);n?ri(i,_,g*Math.cos(v*.8)+u,g*Math.sin(v),r*1.5,0,0,.06,d,m,2):i.tube(An(W(0,u*.8,0),_,v*.4,v*1.35+(t()<.25&&e>1?.8:0),g,4,1.6),[r*.72,r*1.1,r*1,r*.68,r*.05],y=>y<.4?d.clone().lerp(x,y*2.5):x.clone().lerp(m,(y-.4)*1.6),3)}}function R_(i,t,e,n){let s=Zt([0,0,0,.066,.097],e),r=Zt([.1,.2,.3,.31,.31],e),a=Zt([5,9,14,14,13],e);if(Gh(i,t,n,{n:a,L:r,W:.45,tilt:Zt([[1,.35],[1.25,.3],[1.42,.22],[1.55,1],[1.6,1.25]],e),prof:Vh(.3,.56),colors:["#4f8162","#7da67f"],rib:"#d3dfc2",cup:.24,wave:.13,bend:e<3?1.1:1,y:.015,foot:.01+.005*e,inner:e<3?.62:.74,fade:e===4?["#a8a95e",.12]:null}),!s)return;let o=.016+s*.74;if(lr(i,s*.98,.76,W(0,o,0),c=>vt("#658c66","#8db58a",Et(.2,.8,c)),n),!n)for(let c=0;c<5;c++)Hh(i,t,s,.76,o,c*2.4+(t()-.5)*.4,vt("#77a57a","#94bb90",t()),ve("#c3d8b8"),{off:.02+.014*(5-c),high:-.42+.1*c,low:2.6})}function C_(i,t,e,n){let[s,r]=Zt([[0,0],[0,0],[0,0],[1.5,.078],[1.7,.1]],e),a=Zt([.11,.23,.34,.36,.37],e),o=Zt([5,11,17,16,16],e);if(Gh(i,t,n,{n:o,L:a,W:.31,tilt:Zt([[.95,.3],[1.1,.25],[1.05,.12],[1.18,.34],[1.3,.4]],e),prof:Vh(.42,.66),colors:["#467f34","#7bad50"],rib:"#f1f2df",cup:.3,wave:.2,bend:1.2,y:.01,foot:.006+.0035*e,inner:.7,fade:e===4?["#b4ad62",.16]:null}),!r)return;let c=.01+r*s*.95;if(lr(i,r*.97,s,W(0,c,0),l=>vt("#a7bd7e","#7fa856",Et(.2,.9,l)),n),!n)for(let l=0;l<6;l++)Hh(i,t,r,s,c,l*2.4+(t()-.5)*.4,vt("#689a46","#8ab463",t()),ve("#d3dcb0"),{span:.95,low:2.75,high:-.3+.12*(l%3),off:.02+.012*(6-l)})}function I_(i,t,e,n){let s=Zt([0,0,0,.062,.084],e),r=Zt([.085,.145,.195,.205,.21],e),a=Zt([5,10,16,14,12],e);if(n<2&&Ia(i,.042),Gh(i,t,n,{n:a,L:r,W:.5,tilt:Zt([[1,.3],[1.15,.2],[1.25,.15],[1.4,.7],[1.48,.95]],e),prof:Vh(.25,.66,.42),colors:["#5d9340","#8bb95c"],rib:"#e3ebc3",cup:.26,wave:.34,bend:1.15,y:.008,foot:.004+.002*e,inner:.65}),!s)return;let o=.008+s*.74;if(lr(i,s*.97,.75,W(0,o,0),c=>vt("#b4cc84","#9ac468",c),n),!n)for(let c=0;c<6;c++)Hh(i,t,s,.75,o,c*2.4+(t()-.5)*.4,vt("#8bbb54","#b0d27c",t()),ve("#d3e1a8"),{off:.03+.014*(6-c),high:-.25+.12*(c%3),low:2.6})}function P_(i,t,e,n){let s=Zt([.04,.07,.14,.26,.33],e),r=Zt([.12,.26,.44,.53,.55],e),a=Zt([0,0,0,.04,.074],e),o=Zt([5,9,14,15,15],e),c=n?n>1?6:10:o,l=.009+.0035*e;n<2&&i.tube([W(0,-.01,0),W(0,s*.55,0),W(0,s+.02,0)],()=>l,f=>vt("#8fae7d","#a9c49a",f),n?4:6);let h=f=>f<.3?.12+.08*Math.abs(Math.sin(f*22)):.2+.8*Et(.3,.55,f)*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(f-.6)/.4001),2.3)))-.19*Et(.8,1,f);for(let f=0;f<c;f++){let p=f/Math.max(1,c-1),g=f*2.4+(t()-.5)*.4,x=r*(.8+.25*Math.sin(p*2.6))*(1-(e<3?.3:.42)*p),d=1.15-(e<3?.8:e===3?.5:.32)*p+(t()-.5)*.14,m=vt("#46785f","#6f9a80",t()),_=An(W(Math.cos(g)*.01,s*(.25+.72*p),Math.sin(g)*.01),g,d*.7,d*1.25+.15,x,n?n>1?2:3:6,1.4);ji(i,_,g,v=>x*.24*(n>1?[.25,1.35,.2][Math.round(v*2)]:h(v)*(n?1.2:1)),hn(vt("#a8bd98","#5b866a",.75),St(.5,.85,p)),m,{rib:n?null:ve("#c3d2ba"),cup:.2,cols:n?1:2,wave:n?0:.18,seed:t()*9})}if(!a)return;let u=s+a*.75;if(n)return lr(i,a,.8,W(0,u,0),f=>vt("#33573a","#557f50",f),n);for(let f=0,p=e===4?15:9;f<p;f++){let g=Math.sqrt((f+.5)/p),x=f*2.4,d=g*1.35,m=W(Math.sin(d)*Math.cos(x),Math.cos(d)*.8,Math.sin(d)*Math.sin(x)),_=a*(e===4?.36:.42);cr(i,Array.from({length:5},(v,y)=>[_*Math.sin(Math.PI*y/4)*(1+.1*(y%2)),-_*Math.cos(Math.PI*y/4)]),6,(v,y)=>vt("#3b6643","#6d9763",v*.6+.25*Math.abs(Math.sin(y*3+f))),m.multiplyScalar(a-_*.55).add(W(0,u,0)))}}function L_(i,t,e,n){let s=Zt([.03,.075,.14,.22,.27],e),r=Zt([2,4,7,10,12],e);if(!e){for(let c of[0,Math.PI])ri(i,c+t()*.4,.012,s,.0028,0,0,0,ve("#79b04c"),ve("#9cc76a"),1);return}let a=n?Math.ceil(r*.5):r,o=Zt([0,[1,.3],[1,.2],[.95,.12],[.9,.1]],e);for(let c=0;c<a;c++){let l=c/Math.max(1,a-1),h=c*2.4+(t()-.5)*.44,u=s*(1-.25*l)*(.92+t()*.14),f=o[0]+(o[1]-o[0])*l,p=vt("#3b7a3a","#5f9f4c",t()),g=An(W(0,.003,0),h,f*.55,f*1.35,u,n?2:4,1.2);ji(i,g,h,x=>u*.25*(n?[.12,1.05,.25][Math.round(x*2)]:[.07,.09,.85,1,.1][Math.round(x*4)]),hn(vt("#8fbf62","#4f9440",.3),St(.45,.8,l)),p,{cup:.16})}}function D_(i,t,e,n){let s=Zt([.035,.15,.28,.38,.41],e),r=Zt([2,5,9,14,17],e),a=Zt([0,0,.006,.05,.11],e),o=Zt([0,.003,.009,.028,.04],e);if(!e){for(let l of[0,Math.PI])or(i,W(0,.012,0),W(Math.cos(l+.3),.35,Math.sin(l+.3)).normalize(),W(-Math.sin(l+.3),0,Math.cos(l+.3)),s,s*.45,ve("#6aa53e"),ve("#92c25c"),.2);return}a>.02&&cr(i,[[o,-.03],[o*.99,a*.55],[o*.88,a*.92],[o*.4,a+.004]],n?n>1?5:7:12,l=>vt("#f0efe2","#a9c67c",Et(.35,.95,l)*.75));let c=n?n>1?6:Math.round(r*.65):r;for(let l=0;l<c;l++){let h=l/Math.max(1,c-1),u=l*2.4+(t()-.5)*.5,f=1-.72*h+(t()-.5)*.16,p=s*(.8+.28*Math.sin(h*2.5))*(.9+t()*.16),g=vt("#41803a","#6ba548",t()),x=An(W(Math.cos(u)*o*.3,a,Math.sin(u)*o*.3),u,f*.5,f*1.35+.1,p,n?n>1?2:3:6,1.3);n?ji(i,x,u,d=>p*.17*(n>1?[.2,1,.3][Math.round(d*2)]:[.15,.7,1.05,.35][Math.round(d*3)]),hn(g,.5),g,{cup:.12}):Wh(i,t,x,{pairs:e===1?3:6,size:e>1?.18:.22,slim:.3,start:.2,tip:1.7,thick:.0012*(1+e*.55),c:g,stalk:ve("#a9c77c"),droop:.12})}}function N_(i,t,e,n){let s=Zt([.035,.13,.29,.52,.42],e),r=Zt([1,3,4,5,4],e),a=Zt([2,5,8,10,9],e),o=e===4?.75:0;for(let c=0;c<(n>1?Math.min(3,r):r);c++){let l=Ft*c/r+(t()-.5)*.8,h=(.12+t()*.28)*(e===4?2.4:1),u=An(W(Math.cos(l)*.012*(r>1),-.01,Math.sin(l)*.012*(r>1)),l,h*.5,h*1.3,s*(.88+t()*.2)+.01,4,1.4),f=vt("#7ea257","#b9a566",o);n<2&&i.tube(u,g=>(.003+.0012*e)*(1-.5*g),()=>f,3);let p=n?n>1?3:Math.ceil(a*.6):a;for(let g=0;g<p;g++){let x=.22+.76*(g+.5)/p,d=Math.min(3,Math.floor(x*4)),m=u[d].clone().lerp(u[d+1],x*4-d),_=l+g*2.4,v=Math.min(.26,.055+s*.42)*(.75+.4*Math.sin(x*2.6))*(.85+t()*.25),y=1.05-.45*x+o*.8,S=vt("#45803d","#73a955",t()).lerp(ve("#ab9a58"),o*(.3+t()*.8)).multiplyScalar(St(.72,1,x));if(n){let b=W(Math.sin(y*1.1)*Math.cos(_),Math.cos(y*1.1),Math.sin(y*1.1)*Math.sin(_));or(i,m,b,W(-Math.sin(_),0,Math.cos(_)),v*(n>1?1.5:1.1),v*(n>1?.62:.42),hn(S,.6),S,.3)}else Wh(i,t,An(m,_,y*.7,y*1.4+.2,v,3,1.2),{pairs:2,size:.34,slim:.36,start:.35,tip:1.2,thick:.0022,c:S,stalk:ve("#8fae62"),droop:.2,ends:.7,tube:!1})}if(e===3&&n<2)for(let g=0;g<(n?1:4);g++){let x=u[4].clone().add(W((t()-.5)*.08,.02+t()*.05,(t()-.5)*.08));Jc(i,t,x,n?.03:.018,ve("#f3eef8"),ve("#e8c04a"),n?3:5)}}}function U_(i,t,e,n){let s=Zt([.06,.26,.56,1.3,.95],e),r=Zt([1,3,5,7,5],e),a=Zt([.035,.13,.23,.34,.28],e),o=e===4,c=l=>.62+.3*Math.exp(-((l/.38)**2))+.16*Math.cos(l)**2+.07*Math.exp(-(((Math.abs(l)-2.45)/.4)**2))-.5*Math.exp(-(((Math.abs(l)-Math.PI)/.2)**2));for(let l=0;l<r;l++){let h=l/Math.max(1,r-1),u=l*2.4+(t()-.5),f=(.42-.34*h)*(o?1.5:1),p=s*(.72+.32*Math.sin(.6+h*1.6))*(.92+t()*.14),g=An(W(Math.cos(u)*.012,-.01,Math.sin(u)*.012),u,f*.3,f*1.5,p,n?2:5,1.3),x=.004+.0032*(e+1),d=o?vt("#7f9650","#bfa964",t()*.95):vt("#4b9144","#80b862",t());i.tube(g,m=>x*(1.35-.95*m),m=>vt("#b7c98a","#7fa65a",Et(.05,.5,m)).multiplyScalar(St(.6,1,m)),n?3:5),Id(i,g.at(-1),u+(t()-.5)*.5,.55+(t()-.4)*.4+(o?.3:0),a*(.85+t()*.23)*(.8+.3*Math.sin(.5+2.2*h)),c,n?n>1?7:9:16,d,hn(d,.92).lerp(ve("#cfe0ac"),.35),.32,n?1:2)}}function Pd(i,t,e,n,s,r,a,o,c=.012){let l=t()*9,h=Array.from({length:s+1},(u,f)=>W(c*Math.sin(f*1.1+l)*(f?1:0),e*f/s,c*Math.cos(f*1.3+l)*(f?1:0)));return r<2&&i.tube(h,u=>n*(1.1-.6*u),u=>vt(a,o,u),r?3:5),u=>{let f=Math.min(s-1,Math.floor(u*s));return h[f].clone().lerp(h[f+1],u*s-f)}}function F_(i,t,e,n){let s=Zt([.22,.55,1,1.5,1.75],e);n<2&&Ia(i,.05);let r=Pd(i,t,s,.004+.0022*e,n?5:12,n,"#7e9a55","#8fb560"),a=Zt([0,0,0,.12,.24],e),o=Math.max(5,Math.round(s/.078)),c=n?Math.max(4,Math.round(o*(n>1?.6:.8))):o;for(let l=0;l<c;l++){let h=(l+.7)/c;if(h<a)continue;let u=l*2.4+(t()-.5)*.6,f=Math.min(.4,.11+s*.36)*(.6+.5*Math.sin(Math.PI*Math.min(1,.28+.62*(1-h))))*(.88+t()*.22),p=vt("#356b34","#5c8f45",t()*.8+h*.2).multiplyScalar(St(.75,1,h)),g=An(r(h),u,1+(t()-.5)*.3,1.95,f,n?2:5,1.2);n?ji(i,g,u,x=>f*(n>1?.34:.26)*[.25,1,.3][Math.round(x*2)],hn(p,.65),p,{cup:.05}):Wh(i,t,g,{pairs:4,size:.36,slim:.38,start:.2,tip:1.15,thick:.0032,c:p,stalk:ve("#7f9f56"),droop:.15,ends:.6})}for(let l=0;l<Zt([0,1,3,5,6],e);l++){let h=.34+l*.255;if(h>s-.06)continue;let u=(t()<.5?0:Math.PI)+Math.PI/2+(t()-.5)*1.4,f=r(h/s).add(W(Math.cos(u)*.075,-.035,Math.sin(u)*.075)),p=Zt([0,0,1.1-l,3-l,5.2-l],e);for(let g=0;g<(n?2:4);g++){let x=u+(g-1.5)*1.5,d=f.clone().add(W(Math.cos(x)*.035,-.028*g,Math.sin(x)*.035));if(p<=0){n<2&&Jc(i,t,d,n?.03:.02,ve("#f0d24a"),ve("#e0b030"),n?3:5);continue}let m=Math.min(.045,.022+.009*p)*(n?1.25:1),_=e===3?0:p>3.4?2:p>2.6&&g<2?1:0,v=["#a9c670","#dd8c42","#d23a26"][_];(n<2||_)&&lr(i,m,.84,d.add(W(0,-m,0)),y=>vt(v,_?"#a8542c":"#8fae45",Et(.75,1,y)*.6),n?2:1)}}}function O_(i,t,e,n){let s=Zt([.16,.6,1.1,1.6,1.8],e);n<2&&Ia(i,.05);let r=.21,a=g=>(g.z-=g.y*r,g),o=Pd(i,t,.001,.001,1,2),c=26,l=t()*9,h=g=>a(W(.03*Math.sin(g*c*.55+l)*Math.min(1,g*4),g*s,0));n<2&&i.tube(Array.from({length:n?5:11},(g,x)=>h(x/(n?4:10))),g=>.0055*(1.1-.5*g),()=>ve("#7ea257"),n?3:4);let u=Math.max(4,Math.round(s/.068)),f=n?Math.max(4,Math.round(u*(n>1?.55:.8))):u,p=g=>.78+.16*Math.cos(g*5)*(Math.abs(g)<2.3?1:.3)+.1*Math.cos(g)-.62*Math.exp(-(((Math.abs(g)-Math.PI)/.28)**2));for(let g=0;g<f;g++){let x=(g+.8)/f;if(e===4&&x<.14)continue;let d=h(Math.min(1,x)),m=Math.PI/2+(g%2?1.15:-1.15)*(.5+t()*.75),_=Zt([.075,.1,.122,.122,.122],e)*(.55+.5*Et(0,.3,1-x))*(.85+t()*.25)*(n>1?1.35:1),v=vt("#4a8a40","#7bb258",t()).multiplyScalar(St(.8,1,x)),y=d.clone().add(W(Math.cos(m)*_*.7,_*.1,Math.sin(m)*_*.7));if(Id(i,y,m,.5+(t()-.4)*.5,_,p,n?n>1?5:8:15,v,hn(v,.8).lerp(ve("#b3cc85"),.3),.22,1),!(n>1)&&(e>1&&t()<(n?.25:.42)&&Jc(i,t,d.clone().add(W((t()-.5)*.06,-.01,.05)),.028,ve("#f2cf38"),ve("#e09a22"),n?3:5),e>2&&x<(e===3?.5:.85)&&t()<(e===3?.3:.45))){let S=d.clone().add(W((t()-.5)*.07,.01,.1)),b=t()<.3?.6+t()*.4:1.1;i.tube([S,S.clone().add(W(.004,-.07*b,.004)),S.clone().add(W(.01,-.15*b,.01)),S.clone().add(W(.018,-.21*b,.016))],[.007*b,.016*b,.0165*b,.006*b],M=>vt("#2f6934","#6f9f52",Et(.6,1,M)*.6),n?4:7)}}}function Ld(i,t,e,n,s){let r=s.H[e],a=Math.min(r*.55,s.fork),o=s.trunk*(.6+.4*(e+1));Ia(i,.05),i.tube([W(0,-.01,0),W(.004,a*.5,.003),W(0,a,0)],l=>o*(1.15-.25*l),()=>ve(s.bark),n?3:6);let c=(l,h,u,f)=>{let p=si(t,s.leaf).multiplyScalar(St(.72,1,f)),g=.95+(t()-.5)*.5;if(n>1)return or(i,l,W(Math.sin(1.3)*Math.cos(h),Math.cos(1.3),Math.sin(1.3)*Math.sin(h)),W(-Math.sin(h),0,Math.cos(h)),u*1.25,u*s.W*1.3,hn(p,.65),p,.35);let x=An(l,h,g*.9,g+1,u,n?2:4,1.2);ji(i,x,h,d=>u*s.W*(n?[.15,1.1,.25][Math.round(d*2)]:[.05,.8,1.02,.66,.05][Math.round(d*4)]),hn(p,.62),p,{rib:n?null:ve(s.vein),cols:n?1:2,cup:.12,wave:n?0:.14,seed:t()*9})};if(e<2)for(let l=0,h=s.young[e];l<h;l++)c(W(0,a*(.25+.75*l/h),0),l*2.4+(t()-.5)*.6,s.size[e]*(.75+.3*l/h),.6+.4*l/h);for(let[l,h]of e?s.arms:[[t()*Ft,.05]]){let u=l+(t()-.5)*.3,f=An(W(0,a,0),u,h*.9,h,r-a,6),p=(x,d)=>{let m=x.length-1,_=Math.min(m-1,Math.floor(d*m));return x[_].clone().lerp(x[_+1],d*m-_)},g=[];if(n<2&&i.tube(f,x=>o*.8*(1-.68*x),x=>vt(s.bark,s.shoot,x),n?3:4),e>1)for(let x=0;x<(n>1?2:5);x++){let d=(x+1)/6,m=An(p(f,d),u+(x%2?1:-1)*(.9+t()*.8),.75,1.05,s.side[e]*(.7+t()*.4)*(1.1-d*.5),3);n<1&&i.tube(m,_=>o*.42*(1-.6*_),()=>ve(s.shoot),3),g.push(m)}[f,...g].forEach((x,d)=>{let m=d?s.side[e]:r-a,_=Math.max(n>1?2:3,Math.round(m/(s.gap*(d?1.1:1))*(n?n>1?.45:.7:1)));for(let v=0;v<_;v++){let y=(v+.6)/_,S=p(x,y),b=v*2.4+(t()-.5)*.8+d;c(S,b,s.size[e]*(.75+t()*.35)*(1-.35*y)*(n>1?1.25:1),d?1:.8),n<2&&e&&t()<s.bloom*(e===1?3:1)&&Jc(i,t,S.clone().add(W(Math.cos(b+1.6)*.03,-.012,Math.sin(b+1.6)*.03)),s.flower[1],ve(s.flower[0]),ve(s.flower[2]),n?3:5),e>2&&y<.8&&n<2&&t()<s.fruit[e]&&s.hang(i,t,S.clone().add(W(Math.cos(b+1.9)*s.out,-.02,Math.sin(b+1.9)*s.out)),n)}})}}var Dd={out:.06,trunk:.0042,young:[5,6],H:[.27,.52,.8,1.15,1.45],fork:.26,arms:[[Math.PI,.52],[0,.52],[-Math.PI/2,.16]],side:[0,0,.16,.24,.3],gap:.062,size:[.16,.24,.29,.31,.31],W:.31,bloom:.09,fruit:[0,0,0,.18,.26],bark:"#5a4550",shoot:"#6a4a72",vein:"#8a8e8c",leaf:["#3c6e40","#669653"],flower:["#a582c8",.024,"#eec23a"],hang:(i,t,e,n)=>{let s=.7+t()*.4;i.tube([e,e.clone().add(W(0,-.02*s,0)),e.clone().add(W(.004,-.07*s,.003)),e.clone().add(W(.012,-.13*s,.008)),e.clone().add(W(.02,-.165*s,.012))],[.006,.019*s,.026*s,.031*s,.008*s],r=>vt("#4b3a5c","#2c1a3c",Et(0,.25,r)),n?5:9)}},B_={out:.085,trunk:.0032,young:[7,7],H:[.26,.4,.58,.78,1],fork:.19,arms:[[.2,.5],[Math.PI+.2,.5],[Math.PI/2,.42],[-Math.PI/2,.42]],side:[0,0,.12,.2,.25],gap:.042,size:[.11,.14,.17,.18,.18],W:.28,bloom:.12,fruit:[0,0,0,.09,.15],bark:"#6d8a4a",shoot:"#7ea257",vein:"#a5c57e",leaf:["#33743a","#5b9f4b"],flower:["#f6f5ec",.016,"#c9c7a8"],hang:(i,t,e,n)=>{let s=.8+t()*.35,r=vt("#3f8a38","#5da844",t()*.7);cr(i,n?[[.012,.004],[.026*s,-.02],[.004,-.086*s]]:[[.003,.008],[.012,.001],[.0235*s,-.012],[.0235*s,-.032*s],[.017*s,-.068*s],[.004,-.086*s]],n?5:9,(a,o)=>hn(r,.82+.18*Math.abs(Math.cos(o*1.5))),e)}},z_=(i,t,e,n)=>Ld(i,t,e,n,Dd),k_=(i,t,e,n)=>Ld(i,t,e,n,B_),V_=()=>ve("#4f8a64"),Ca=(i,t,e,n=.0055)=>i.tube([t,e],()=>n,V_,4),Zc={tomato:(i,t)=>Ca(i,W(.016,-.02,0),W(.016,t?1.9:.5,0)),cucumber:i=>Ca(i,W(.1,-.05,.04),W(.1,1.95,-.43)),nasu:(i,t)=>{if(!t)return Ca(i,W(.018,-.02,0),W(.018,.34,0),.005);for(let[e,n]of Dd.arms){let s=W(Math.sin(n)*Math.cos(e),Math.cos(n),Math.sin(n)*Math.sin(e)),r=W(0,.27,0);Ca(i,r.clone().addScaledVector(s,-.27/s.y),r.clone().addScaledVector(s,1.34/s.y),.005)}},piman:(i,t)=>Ca(i,W(.018,-.02,0),W(.018,t?1.05:.34,0),.005)},On=(...i)=>i,hr={negi:{shape:E_,pitch:1,rows:On(0),step:()=>.05,bed:w_,lod:[2.6,8.5],k:14,far:(i,t,e,n,s)=>ar(i,t,{n:22,long:n,wide:.06,tall:Zt([.165,.34,.42,.47,.52],e),w:Zt([.006,.01,.014,.017,.019],e),lean:Zt([.03,.06,.09,.11,.13],e),low:hn(ve("#4f8c66"),.5),high:["#477f55","#6b9c6b"]},s)},carrot:{shape:T_,pitch:.6,rows:On(-.05,.05),step:i=>Zt([.025,.05,.1,.1,.1],i),bed:i=>Hn(.115,.27,Zt([.085,.09,.115,.12,.115],i)),lod:[1.9,6],k:i=>Zt([24,12,8,7,7],i),cover:3,far:(i,t,e,n,s)=>ar(i,t,{n:Zt([16,20,26,32,34],e),long:n,wide:.05+Zt([0,.06,.15,.27,.31],e),tall:Zt([.02,.11,.21,.32,.36],e),w:Zt([.004,.012,.018,.024,.026],e),lean:Zt([.015,.05,.09,.13,.15],e),low:hn(ve("#4a8436"),.7),high:["#5f9448","#86b063"]},s)},onion:{shape:A_,pitch:1.5,rows:On(-.36,-.12,.12,.36),step:()=>.15,bed:()=>Hn(.5,.63,.1),film:.56,lod:[2.4,8],k:4,far:(i,t,e,n,s)=>ar(i,t,e===4?{n:26,long:n,wide:.26,tall:.2,w:.011,lean:.3,low:ve("#8f8f52"),high:["#9aa85a","#c9bb74"]}:{n:14,long:n,wide:.05,tall:Zt([.16,.22,.44,.62,0],e),w:Zt([.004,.007,.011,.014,0],e),lean:Zt([.05,.08,.13,.16,0],e),low:hn(ve("#4f8a48"),.55),high:["#548a48","#93ad6c"]},s)},hakusai:{shape:C_,pitch:.6,rows:On(0),step:()=>.42,bed:i=>Hn(.125,.275,i?.115:.1),lod:[3.6,10],k:2,cover:3},cabbage:{shape:R_,pitch:.6,rows:On(0),step:()=>.36,bed:i=>Hn(.125,.275,i?.115:.1),lod:[3.4,10],k:2,cover:3},broccoli:{shape:P_,pitch:.6,rows:On(0),step:()=>.4,bed:i=>Hn(.125,.275,i?.115:.1),lod:[3.4,10],k:2,cover:2},lettuce:{shape:I_,pitch:1.31,rows:On(-.3,0,.3),step:()=>.3,bed:()=>Hn(.4,.52,.1),film:.46,lod:[3,9],k:2},spinach:{shape:L_,pitch:1.43,rows:On(-.4,-.24,-.08,.08,.24,.4),step:i=>Zt([.025,.04,.06,.06,.06],i),bed:()=>Hn(.47,.6,.055),lod:[2,5.5],k:i=>Zt([24,16,10,10,10],i),cover:3,far:(i,t,e,n,s)=>ar(i,t,{n:Zt([12,12,12,14,14],e),long:n,wide:.04+Zt([0,.03,.06,.09,.11],e),tall:Zt([.02,.06,.12,.18,.22],e),w:Zt([.004,.018,.032,.045,.052],e),lean:Zt([.01,.03,.05,.08,.09],e),low:hn(ve("#3f7d3c"),.7),high:["#4f8d47","#79b362"]},s)},daikon:{shape:D_,pitch:.6,rows:On(0),step:i=>Zt([.09,.135,.27,.27,.27],i),bed:i=>Hn(.11,.26,Zt([.1,.105,.125,.135,.135],i)),lod:[2.5,8],k:i=>i<2?4:2,cover:3},potato:{shape:N_,pitch:.7,rows:On(0),step:()=>.3,bed:i=>Hn(.07,.31,Zt([.075,.09,.17,.21,.195],i)),lod:[3.4,9],k:2,cover:3},satoimo:{shape:U_,pitch:1,rows:On(0),step:()=>.45,bed:i=>Hn(.09,.4,Zt([.07,.08,.16,.22,.21],i)),lod:[4.5,12],k:1,cover:3,wall:3,clear:.75},tomato:{shape:F_,clear:.68,pitch:1.75,rows:On(-.29,.29),step:()=>.49,bed:()=>Hn(.46,.58,.15),film:.53,lod:[3.2,9],k:1,wall:1,pole:Zc.tomato,stay:!0,bar:i=>i?[[-.29,1.84],[.29,1.84]]:[]},cucumber:{shape:O_,clear:.55,pitch:1.85,rows:On(-.43,.43),step:()=>.49,bed:()=>Hn(.5,.62,.15),film:.57,lod:[3.8,11],k:1,wall:0,pole:Zc.cucumber,stay:!0,face:!0,bar:()=>[[0,1.92]],net:.4},nasu:{shape:z_,clear:.55,pitch:1.7,rows:On(0),step:()=>.6,bed:()=>Hn(.46,.58,.15),film:.53,lod:[3.2,9],k:1,wall:2,pole:Zc.nasu,stay:!0,along:!0},piman:{shape:k_,clear:.55,pitch:1.35,rows:On(0),step:()=>.49,bed:()=>Hn(.32,.44,.15),film:.39,lod:[2.7,8],k:1,wall:3,pole:Zc.piman,stay:!0}};var Xh=i=>[0,0,1,1,2,3,3,3,4,4,4,0][i-1],G_=[["#d0bf98",.25],["#c6c096",.6],["#b4bd8c",.9],["#a9b886",.9],["#c4b283",.5]],qh=(i,t)=>typeof i=="function"?i(t):i,$c=je(64,51),Yh=je(32,37),Zh=new WeakMap;function Jh(i,t,e=!1,n=Zh.get(i)?.flip){let s=t.join(),r=Zh.get(i);if(r?.key===s&&r.flip===n)return r;let a=ln(i),o=we(Math.min(a.L,a.W)*.09,.35,1),c=t.length,l=a.W-o*2,h=a.L-(e?1.1:o)*2,u=c===1||l/c>=2,f=c>1?.3:0,p=t.map((x,d)=>{let{pitch:m,film:_,rows:v}=hr[x],y=u?l/c:l,S=u?h:h/c,b=_||Math.max(...v)+.12,M=Math.max(1,Math.floor((y-(u?f:0))/m+.12)),w=-h/2+(u?0:(n?c-1-d:d)*S)+(u?0:f),I=w+S-(u?0:f*2),E=-l/2+(u?d*y:0)+(y-M*m)/2,T=Array.from({length:M},(D,L)=>{let R=E+(L+.5)*m,N=[],B=V=>[-b,0,b].every(P=>{let[U,k]=a.at(V,R+P);return cn(i,U,k)&&Fn(i,U,k)>o*.85}),O=null;for(let V=w;V<=I+.24;V+=.25){let P=V<=I&&B(V);P&&O===null&&(O=V),!P&&O!==null&&(V-.25-O>1.2&&N.push([O,V-.25]),O=null)}return O!==null&&I-O>1.2&&N.push([O,I]),{q:R,spans:N}});return{crop:x,pitch:m,lines:T,band:{p0:w,p1:I,q0:E,q1:E+M*m}}}),g={key:s,box:a,edge:o,beds:p,side:u,flip:n};return Zh.set(i,g),g}var H_=(i,[t,e])=>Et(t-.12,t+.42,i)*Et(e+.12,e-.42,i),W_=(i,t)=>($c(i*1.7+20,t*1.7+20)-.5)*.026+($c(i*.45,t*.45+9)-.5)*.02,ur=(i,t,e,n,s)=>Math.max(0,i(n)*H_(t,s)+W_(t,e+n)*Et(0,.05,i(n)));function X_(i,t,{box:e,lines:n,pitch:s,bed:r,film:a,lift:o,long:c}){let l=Math.max(...[0,.1,.2,.3,.4,.5].map(g=>r(g*s))),h=[-.5,-.42,-.34,-.27,-.2,-.13,-.06,0,.06,.13,.2,.27,.34,.42,.5].map(g=>g*s),u=(g,x,d,m,_,v,y=()=>0)=>{let[S,b]=[m[0]-.15,m[1]+.15],M=Math.max(4,Math.ceil((b-S)/_)),w=[S,S+.2,S+.42,...Array.from({length:M-1},(T,D)=>St(S+.42,b-.42,(D+1)/M)),b-.42,b-.2,b],I=g.p.length/3,E=x.length;for(let T of w)for(let D of x){let L=ur(r,T,d,D,m),R=(ur(r,T,d,D+.02,m)-ur(r,T,d,D-.02,m))/.04,N=(ur(r,T+.06,d,D,m)-ur(r,T-.06,d,D,m))/.12,[B,O]=e.at(T,d+D),V=-N*e.u[0]-R*e.v[0],P=N*e.u[1]+R*e.v[1],U=Math.hypot(V,1,P);g.vertex(W(B,L+o+y(Math.abs(D)),-O),W(V/U,1/U,P/U),B*.42,-O*.42,v(L,T,d+D))}for(let T=0;T<w.length-1;T++)for(let D=0;D<E-1;D++){let L=I+T*E+D;g.i.push(L,L+E,L+1,L+1,L+E,L+E+1)}},f=(g,x,d)=>{let m=St(.8,1.04,Et(0,l*.8,g))*(.92+$c(x*2.3,d*2.3+30)*.16);return new dt(m,m*.99,m*.97)},p=(g,x,d)=>{let m=.8+$c(x*5+7,d*9)*.4;return new dt(m,m,m)};for(let{q:g,spans:x}of n)for(let d of x){if(!a){u(i,c>3?h.filter((_,v)=>v%2===1||v===0||v===14||v===7):h,g,d,c,f);continue}let m=Math.min(c,.8);for(let _ of[-1,1])u(i,[s/2,St(a,s/2,.6),St(a,s/2,.25),a-.01,a-.05].map(v=>v*_).sort((v,y)=>v-y),g,d,m,f,v=>v<a-.03?-.03:.006);u(t,[-1,-.93,-.8,-.55,-.25,0,.25,.55,.8,.93,1].map(_=>_*a),g,d,m,p,_=>_>a*.97?-.02:.002)}}function q_(i,t,e,n,s){let r=new me,a=new me,o=Ce(s);i(r,Ce(5),t,2);let c=[],l=[],h=new dt(0,0,0),u=new dt(0,0,0),f=0,p=0;for(let m=0;m<r.p.length;m+=3)c.push(r.p[m+1]),l.push(Math.hypot(r.p[m],r.p[m+2]));let g=(m,_)=>[...m].sort((v,y)=>v-y)[Math.floor((m.length-1)*_)],x=g(c,.93),d=g(l,.88);return c.forEach((m,_)=>{let v=new dt(r.c[_*3],r.c[_*3+1],r.c[_*3+2]);m>x*.45?(u.add(v),f++):(h.add(v),p++)}),u.multiplyScalar(1/Math.max(1,f)),h.multiplyScalar(.7/Math.max(1,p)),ar(a,o,{n,long:e,wide:d*1.25,tall:x,w:Math.max(.02,d*.42),lean:d*.35,low:p?h:u.clone().multiplyScalar(.6),high:[u.clone().multiplyScalar(.9),u.clone().multiplyScalar(1.12)]}),a.done()}function Nd(i,t,e,n,s,r){let a=new me,o=Ce(r);for(let c=0;c<n;c++){let l=a.p.length;i(a,o,t,e);for(let h=l;h<a.p.length;h+=3)a.p[h]+=(c-(n-1)/2)*s}return a.done()}function Y_(i,t,{box:e,edge:n},s,{stage:r,state:a,kit:o,light:c,focus:l,lift:h,group:u,cold:f,seed:p}){let g=hr[s.crop],x=r===5,d=x?0:r,{band:m,pitch:_,lines:v}=s,y=g.bed(d),S=qh(g.step,d),b=Ce(p),M=!x||!!a.ready,w=x?a.mulch&&(g.film||_*.36):g.film||a.mulch&&_*.36,I=x&&!a.ready&&!!a.tilled,E=o.earth("#"+(a.dry?vt("#9a8d7e","#e4dac8",.9):a.wet?vt("#9a8d7e","#62564b",.6):new dt("#9a8d7e")).getHexString()),T=P=>u.push(new Qi(i,t,e,{band:m,margin:n*.6,...P})),D=new dt,L=(P,U,k,z,Z,q=0)=>{let H=.88+le(P,U,7)*.18+(Yh(z*.21+50,Z*.21+50)-.5)*.16;D.setRGB(H*(1+q*.1),H,H*(1-q*.06)),k.c=D},R=v.reduce((P,U)=>P+U.spans.reduce((k,[z,Z])=>k+Z-z,0),0),N=g.rows.length,B=(P,U,k)=>v[P]?.spans.find(([z,Z])=>U>z+k&&U<Z-k);if(M){let P=new me,U=new me;X_(P,U,{box:e,lines:v,pitch:_,bed:y,film:w,lift:h,long:Math.max(l?.9:3.2,R*30/9e4)});let k=new fe(P.done(),new Ae({map:o.soil(0,E).map,color:E,vertexColors:!0,side:be}));if(k.receiveShadow=!0,k.castShadow=!0,i.add(k),w){let z=new fe(U.done(),new Nn({color:"#2b2d30",vertexColors:!0,specular:"#2c3033",shininess:11,side:be}));z.receiveShadow=!0,i.add(z)}}else I&&rr(T,{map:o.soil(0,E).map,color:E,litter:o.grass,lift:h,seed:p,size:.55});let O=(P,U)=>{let k=Math.floor((U-m.q0)/_),z=v[k];return z&&M?ur(y,P,z.q,U-z.q,z.spans.find(([Z,q])=>P>Z-.2&&P<q+.2)||[1e9,1e9])+h:h},V=(P,U)=>w&&M&&Math.abs(U-m.q0-(Math.floor((U-m.q0)/_)+.5)*_)<w+.03;if(l&&!I){let P=o.soil(0,E).map,U=new Ae({map:P,vertexColors:!0,side:be}),k=(Z,q)=>(H,j,rt,J,$)=>{let[tt,K]=e.to(J,$);if(le(H,j,4)>q||V(tt,K))return!1;rt.s=Z*(.4+le(H,j,5)*.9),rt.t=rt.s*(.55+le(H,j,6)*.4);let ct=1+le(H,j,7)*.2;D.set(E).multiplyScalar(ct),rt.c=D},z=[1,2,3].map(Z=>Fh(Z*7+1));T({dp:.13,dq:.13,jitter:1,seed:p+31,put:k(.013,.8),y:O,tiers:[{shapes:z,material:U,from:0,to:4.2}]}),T({dp:.36,dq:.36,jitter:1,seed:p+35,put:k(.024,.45),y:O,tiers:[{shapes:z,material:U,from:0,to:11}]}),M||T({dp:.55,dq:.55,jitter:1,seed:p+39,put:(Z,q,H,j,rt)=>{if(le(Z,q,4)>.22)return!1;L(Z,q,H,j,rt),D.multiplyScalar(.62)},y:O,tiers:[{shapes:[1,2].map(Z=>ir(Z*5,!1)),material:o.grass,from:0,to:10}]})}if(!x){let P=a.reaped&&!g.stay&&d===4?.55:2,U=(lt,ft,ht,pt,yt)=>{a.sick&&le(lt,ft,9)<Et(.36,.54,Yh(pt*.36+20,yt*.36+20))?(D.multiply(new dt(1.45,.78,.4)),ht.t*=.78):a.dry&&(D.multiply(new dt(1.18,1.02,.74)),ht.t*=.84)},k=(lt,ft=.02)=>(ht,pt,yt,Ut,Dt)=>{let Rt=Math.floor(pt/N),wt=m.p0+(ht+.5)*S*lt;if(!B(Rt,wt,.32)||lt===1&&le(ht,pt,4)<ft||(Rt+(wt-m.p0)/(m.p1-m.p0))/v.length>P)return!1;let Wt=lt===1?ht:ht*lt,G=.9+le(Wt,pt,5)*.18;yt.s=lt>4?1:G,yt.t=lt>4?.94+le(ht,pt,5)*.12:G*(.95+le(Wt,pt,6)*.1),L(ht,pt,yt,Ut,Dt,le(ht,pt,8)-.5),U(ht,pt,yt,Ut,Dt)},z=g.face?(lt,ft)=>ft%N?Math.PI:0:g.along?(lt,ft)=>le(lt,ft,p+3)<.5?Math.PI:0:null,[Z,q]=g.lod,H=qh(g.k,d),j={dq:_,rows:g.rows,seed:p,y:O,soft:.36},rt=_>1?.03:.02,J=(lt,ft)=>Array.from({length:ft},(ht,pt)=>Nd(g.shape,d,lt,1,S,p*3+pt*17+lt*7));l&&T({...j,dp:S,jitter:.22,wide:rt,put:k(1),tiers:[{shapes:J(0,d?4:3),material:o.grass,from:g.clear||0,to:Z,aim:z,plain:!0},{shapes:J(1,3),material:o.grass,from:Z,to:q,aim:z,plain:!0}]});let $=()=>0,tt=l?g.far?25:21:12,K=(lt,ft)=>[1,2,3].map(ht=>{let pt=new me;return g.far(pt,Ce(ht*31),d,S*lt*1.12,ft),pt.done()}),ct=g.far?K(H,1):[1,2,3].map(lt=>Nd(g.shape,d,2,H,S,lt*31));if(T({...j,dp:S*H,jitter:H>1?.05:.22,wide:rt,put:k(H),cast:!0,tiers:[{shapes:ct,material:o.grass,from:l?q*.93:0,to:tt,aim:H>1?$:z,plain:!0}]}),g.far)T({...j,dp:S*H*3,jitter:.05,wide:rt,put:k(H*3),tiers:[{shapes:K(H*3,1.7),material:o.grass,from:tt,to:1/0,aim:$,plain:!0}]});else{let lt=Math.max(1,Math.round(1.3/S)),ft=Math.ceil(12*Math.max(1,qh(hr[s.crop].wall!==void 0?1.6:1,d)));T({...j,dp:S*lt,jitter:.05,wide:rt,put:k(lt),tiers:[{shapes:[1,2,3].map(ht=>q_(g.shape,d,S*lt*1.1,ft,ht*41)),material:o.grass,from:tt,to:1/0,aim:$,plain:!0}]})}if(g.pole){let lt=Dt=>{let Rt=new me;if(g.pole(Rt,d),Dt)for(let wt=0;wt<Rt.p.length;wt+=3)for(let Vt of[0,2])Rt.p[wt+Vt]+=Rt.n[wt+Vt]*.004;return Rt.done()};T({...j,dp:S,jitter:.22,wide:rt,put:(Dt,Rt,wt)=>{let Vt=m.p0+(Dt+.5)*S;if(!B(Math.floor(Rt/N),Vt,.32))return!1;wt.c=vs},cast:!0,tiers:[{shapes:[lt(!1)],material:o.plain,from:l?0:1/0,to:l?9:1/0,aim:z},{shapes:[lt(!0)],material:o.plain,from:l?9:0,to:1/0,aim:z}]});let ht=g.bar?.(d)||[],pt=new me,yt=[],Ut=y(0);for(let{q:Dt,spans:Rt}of v)for(let[wt,Vt]of Rt){let Wt=(G,oe,Xt)=>{let[Kt,bt]=e.at(G,Dt+oe);return W(Kt,Xt+Ut+h,-bt)};for(let[G,oe]of ht)pt.tube(Array.from({length:Math.ceil((Vt-wt)/6)+1},(Xt,Kt)=>Wt(St(wt+.4,Vt-.4,Kt/Math.ceil((Vt-wt)/6)),G,oe)),()=>.0075,vt("#4f8a64","#4f8a64",0),5);if(g.net)for(let G of[-1,1]){let oe=(Kt,bt)=>Wt(Kt,G*(.43-bt*.44),bt*1.9),Xt=(Kt,bt)=>yt.push(Kt.x,Kt.y,Kt.z,bt.x,bt.y,bt.z);for(let Kt=1;Kt<=8;Kt++)Xt(oe(wt+.4,Kt/8.2),oe(Vt-.4,Kt/8.2));for(let Kt=wt+.4;Kt<Vt-.4;Kt+=.24)Xt(oe(Kt,.03),oe(Kt,1))}}if(ht.length){let Dt=new fe(pt.done(),o.plain);Dt.castShadow=!0,i.add(Dt)}if(yt.length){let Dt=new Je;Dt.setAttribute("position",new Ve(new Float32Array(yt),3)),i.add(new fi(Dt,new ni({color:"#e8efe6",transparent:!0,opacity:.34})))}}}if(a.wet){let P=Ma(o,c,"#7d6a52",1),U=M?.028:.012,k=(z,Z,q,H)=>{let rt=b()*9,J=Array.from({length:26},($,tt)=>{let K=tt/26*Ft,ct=1+.16*Math.sin(K*2+rt)+.1*Math.sin(K*3+rt*2)+.05*Math.sin(K*7+rt);return e.at(z+Math.cos(K)*ct*q,Z+Math.sin(K)*ct*H)});J.every(([$,tt])=>cn(t,$,tt))&&i.add(va(J,U+h+b()*6e-4,P))};if(M)for(let z=0;z<=v.length;z++){let Z=v[Math.min(z,v.length-1)];for(let[q,H]of Z.spans)for(let j=q+b()*3;j<H;j+=2.5+b()*6){let rt=1+b()*2.2;j+rt<H&&k(j+rt*.5,m.q0+z*_,rt,_*.32)}}else for(let z=0;z<(m.p1-m.p0)*(m.q1-m.q0)*.05;z++){let Z=.5+b()*b()*2.2;k(St(m.p0,m.p1,b()),St(m.q0,m.q1,b()),Z*1.5,Z*.8)}}if(a.weedy){let P=(Z,q)=>Et(.28,.62,Yh(Z*.33+10,q*.33+10)),U=f?.2:[.24,.34,.44,.5,.5,.4][r],k=f?["#7f9450","#b9b272"]:["#5a8a3c","#a3c468"],z=(Z,q)=>(H,j,rt,J,$)=>{let[tt,K]=e.to(J,$),ct=P(J,$);if(le(H,j,4)>Z*(.45+ct*.85)||V(tt,K))return!1;rt.s=q*(.6+le(H,j,5)*.5),rt.t=rt.s*(.65+le(H,j,6)*.6)*(.8+ct*.4),D.copy(vt(k[0],k[1],le(H,j,7))),rt.c=D};T({dp:.34,dq:.34,jitter:1,seed:p+61,put:z(.95,U),y:O,tiers:[{shapes:[o.weed],material:o.grass,from:.3,to:6},{shapes:[o.weedFar],material:o.grass,from:6,to:17}]}),T({dp:.75,dq:.75,jitter:1,seed:p+65,put:z(1.1,U*1.5),y:O,tiers:[{shapes:[o.weedFar],material:o.grass,from:17,to:45}]}),l&&T({dp:.15,dq:.15,jitter:1,seed:p+71,put:z(.8,.12),y:O,tiers:[{shapes:[o.tuft],material:o.grass,from:0,to:6}]})}}function Pa(i,t,{parts:e,kit:n,light:s,month:r,focus:a,own:o,house:c=!1}){let l=Jh(t,e.map(y=>y.crop),c),{box:h}=l,u=[],f=Ce(41+Math.round(h.L*10)),p=r<3||r===12,g=a?0:-.008,x=e[0].state||{},d=x.dry,m=x.wet,_="#"+(d?vt("#9a8d7e","#e4dac8",.9):m?vt("#9a8d7e","#62564b",.6):new dt("#998c7d")).getHexString();if(i.add(mn(t,g-.002,n.soil(c?0:.1,_),.42)),e.forEach((y,S)=>Y_(i,t,l,l.beds[S],{stage:y.stage,state:{...y.state},kit:n,light:s,focus:a,lift:g,group:u,cold:p,seed:101+S*400})),c&&o)Yc(i,t,"house",{...o,floor:!1},n);else if(c)Vc(i,t,"house",{...n,film:new ei({color:"#f1f4f0",side:be,transparent:!0,opacity:.52,depthWrite:!1})});else{let y=new Be(i,n.tuft,n.grass,{to:8}),S=new Be(i,n.tuft,n.grass,{from:8,to:a?55:1/0}),[b,M]=p?["#93905e","#bdae80"]:r>9?["#7f8a54","#b2ab72"]:["#648a4a","#9db873"],w=(p?.09:.14)*(x.weedy?2:1),I=(E,T)=>t.forEach(([D,L],R)=>{let[N,B]=t[(R+1)%t.length],O=Math.hypot(N-D,B-L)||1,V=Gn(t)>0?1:-1;for(let P=0;P<O*E;P++){let U=f(),k=-.45+(f()+f())*.42,z=St(D,N,U)-(B-L)/O*k*V,Z=St(L,B,U)+(N-D)/O*k*V;T(z,-Z)}});a&&I(30,(E,T)=>y.add(Oe(E,g-.01,T,0,f()*Ft,0,w*(.6+f()*.8),w*(.5+f()*.9)),vt(b,M,f()))),I(a?9:4,(E,T)=>S.add(Oe(E,g-.01,T,0,f()*Ft,0,w*2*(.7+f()*.6),w*(.7+f()*.7)),vt(b,M,f()))),u.push(y,S)}u.forEach(y=>y.ready());let v=Math.max(...e.map((y,S)=>y.stage===5&&!y.state?.ready?0:hr[y.crop].bed(y.stage===5?0:y.stage)(l.beds[S].pitch/2)));return{group:u,low:v}}function Z_(i,t,e){let n=i.L/2-.6,s=Math.max(1,Math.round(n*2/5)),r=[...t].sort((p,g)=>p-g).reduce((p,g)=>p.length&&g-p.at(-1)<1.2?p:[...p,g],[]),a=(p,g)=>{p&&g&&(p.links.push(g),g.links.push(p))},o=r.map(p=>Array.from({length:s+1},(g,x)=>{let[d,m]=i.at(St(-n,n,x/s),p);return{x:d,z:-m,y:0,within:x>0&&x<s,links:[],off:e(d,m)}}));o.forEach((p,g)=>p.forEach((x,d)=>{a(x,p[d+1]),(d===0||d===s)&&a(x,o[g+1]?.[d])}));let c=o.flatMap(p=>[p[0],p[s]]),l=Math.abs,[h,u]=i.at(0,0),f=p=>({spot:c.map(x=>[x,(x.x-h)*p[0]+(-x.z-u)*p[1],l((x.x-h)*p[1]-(-x.z-u)*p[0])]).filter(x=>x[1]<0).sort((x,d)=>x[2]-d[2])[0][0],yaw:Math.atan2(-p[0],p[1])+.05});return{box:i,spots:o.flat(),start:f}}function Ud({crop:i,parts:t,months:e,field:{house:n=!1}={}}){let s=t||[{crop:i}],r=s.some(o=>hr[o.crop].wall!==void 0),a=(o,c,l,h)=>t?{crop:o.crop,stage:h?o.now:o.steps[c],state:h?{...o.state,...l}:{}}:{crop:i,stage:c,state:l};return{months:e,airs:e.map(Xh),air:Xh,land:e.map(o=>G_[Xh(o)]),grow:(o,c,{stage:l,state:h,now:u=!1,...f})=>Pa(o,c,{...f,house:n,parts:s.map(p=>a(p,l,h,u))}),stands(o,c){let{box:l,beds:h,side:u}=Jh(o,s.map(x=>x.crop),n),f=h.flatMap(x=>x.lines.map((d,m)=>m?d.q-x.pitch/2:null)).filter(x=>x!==null);h.slice(1).forEach((x,d)=>{x.band.q0>=h[d].band.q1-.01&&f.push((x.band.q0+h[d].band.q1)/2)});let p=n?Z_(l,f.length?f:[h[0].band.q1+.05],c):Hc(o,c,{lanes:f,across:!r,every:t?4:7});return{...p,start:x=>{let d=p.start(x);return u||Jh(o,s.map(m=>m.crop),n,l.to(d.spot.x,-d.spot.z)[0]>0),d},pitch:()=>r?-.12:-.24}}}}var Bd=8,$h=34,zd=je(32,37),Kc=i=>[0,0,1,1,2,3,3,3,4,4,4,0][i-1],J_=[["#d0bf98",.25],["#c6c096",.6],["#b4bd8c",.9],["#a9b886",.9],["#c4b283",.5]],$_=i=>i===5?0:i===6||i===7?1:i===8?2:i===9?3:5,K_=i=>ln(i).at(0,0);function Od(i){let t=i.filter(o=>o.walk!==!1).map(o=>({...o,line:o.line.map(c=>[...c])})),e=t.map(()=>[]),n=[],s=(o,[c,l])=>{let h={d:1/0};return o.slice(1).forEach(([u,f],p)=>{let[g,x]=o[p],d=u-g,m=f-x,_=we(((c-g)*d+(l-x)*m)/(d*d+m*m||1),0,1),v=Math.hypot(c-g-d*_,l-x-m*_);v<h.d&&(h={d:v,k:p,t:_,p:[g+d*_,x+m*_]})}),h};t.forEach((o,c)=>{for(let l of[0,o.line.length-1]){let[h,u]=t.map((f,p)=>[p,p===c?{d:1/0}:s(f.line,o.line[l])]).sort((f,p)=>f[1].d-p[1].d)[0]||[0,{d:1/0}];u.d<Math.max(4,(t[h]?.wide||0)/2+2)&&(o.line[l]=u.p,e[h].push(u.p),(l===0||l===o.line.length-1)&&e[c].push(u.p))}}),t.forEach((o,c)=>t.slice(c+1).forEach((l,h)=>{o.line.slice(1).forEach((u,f)=>l.line.slice(1).forEach((p,g)=>{let x=o.line[f],d=l.line[g],m=u[0]-x[0],_=u[1]-x[1],v=p[0]-d[0],y=p[1]-d[1],S=m*y-_*v;if(Math.abs(S)<1e-9)return;let b=((d[0]-x[0])*y-(d[1]-x[1])*v)/S,M=((d[0]-x[0])*_-(d[1]-x[1])*m)/S;if(b>=0&&b<=1&&M>=0&&M<=1){let w=[x[0]+m*b,x[1]+_*b];e[c].push(w),e[c+1+h].push(w)}}))}));let r=([o,c],l)=>{let h=n.find(u=>Math.hypot(u.x-o,u.z+c)<1.3);return h||n.push(h={x:o,z:-c,y:0,within:!1,links:[]}),l==="yard"&&(h.yard=!0),h},a=(o,c)=>{o!==c&&!o.links.includes(c)&&(o.links.push(c),c.links.push(o))};return t.forEach(({line:o,kind:c},l)=>{let h=[0];o.slice(1).forEach((x,d)=>h.push(h[d]+Math.hypot(x[0]-o[d][0],x[1]-o[d][1])));let u=h.at(-1),f=x=>{let d=Math.max(0,Math.min(o.length-2,h.findIndex(_=>_>=x-1e-9)-1)),m=we((x-h[d])/(h[d+1]-h[d]||1),0,1);return[St(o[d][0],o[d+1][0],m),St(o[d][1],o[d+1][1],m)]},p=[0,u,...e[l].map(x=>{let d=s(o,x);return h[d.k]+(h[d.k+1]-h[d.k])*d.t})].sort((x,d)=>x-d).filter((x,d,m)=>!d||x-m[d-1]>1.3);u-p.at(-1)>0&&p.length>1&&u-p.at(-1)<=1.3&&(p[p.length-1]=u);let g=r(f(p[0]),c);p.slice(1).forEach((x,d)=>{let m=p[d],_=Math.max(1,Math.round((x-m)/Bd));for(let v=1;v<=_;v++){let y=r(f(St(m,x,v/_)),c);a(g,y),g=y}})}),n}function Q_(i){let t=[];for(;;){let e=new Set([i[0]]),n=[i[0]];for(;n.length;)for(let u of n.pop().links)e.has(u)||(e.add(u),n.push(u));let s=i.filter(u=>!e.has(u));if(!s.length)return t;let r=null;for(let u of e)for(let f of s){let p=Math.hypot(u.x-f.x,u.z-f.z);(!r||p<r.d)&&(r={d:p,a:u,b:f})}let{a,b:o,d:c}=r,l=Math.max(1,Math.round(c/Bd)),h=a;for(let u=1;u<=l;u++){let f=u===l?o:{x:St(a.x,o.x,u/l),z:St(a.z,o.z,u/l),y:0,within:!1,links:[]};u<l&&i.push(f),h.links.push(f),f.links.push(h),h=f}t.push({kind:"path",wide:1.6,line:[[a.x,-a.z],[o.x,-o.z]]})}}var j_=i=>i.map(t=>{let e=sr(t,-1.7);return{kind:"path",wide:1.6,line:[...e,e[0]]}}),ty={path:[[-.62,"#a9ad80"],[-.46,"#b3ae87"],[-.36,"#cfc0a0"],[-.18,"#cdbd9c"],[-.08,"#b2ae84"],[.08,"#b2ae84"],[.18,"#cdbd9c"],[.36,"#cfc0a0"],[.46,"#b3ae87"],[.62,"#a9ad80"]],yard:[[-.62,"#b9b08e"],[-.44,"#c9bda2"],[-.2,"#cdc3ab"],[.2,"#cdc3ab"],[.44,"#c9bda2"],[.62,"#b9b08e"]],road:[[-.5,"#8e979e"],[-.2,"#949da3"],[.2,"#949da3"],[.5,"#8e979e"]],side:[[-.5,"#b3b8bb"],[.5,"#b3b8bb"]]},ey={path:-.024,yard:-.021,road:-.017,side:-.012};function ny(i){let t=i.length,e=n=>{let[s,r]=i[n],[a,o]=i[n+1],c=Math.hypot(a-s,o-r)||1;return[-(o-r)/c,(a-s)/c]};return i.map((n,s)=>{let r=e(Math.max(0,s-1)),a=e(Math.min(t-2,s)),o=Math.max(.5,1+r[0]*a[0]+r[1]*a[1]);return[(r[0]+a[0])/o,(r[1]+a[1])/o]})}var iy=i=>i.flatMap((t,e)=>{let n=i[e+1];if(!n)return[t];let s=Math.max(1,Math.ceil(Math.hypot(n[0]-t[0],n[1]-t[1])/3));return Array.from({length:s},(r,a)=>[St(t[0],n[0],a/s),St(t[1],n[1],a/s)])});function sy(i,t,e,n){let s=new me,r=new me,a=new me,o=W(0,1,0),c=new dt("#eceeea"),l=(f,p,g,x,d,m)=>{let _=f.p.length/3,v=x.length;p.forEach(([y,S],b)=>x.forEach(([M,w])=>{let I=y+g[b][0]*M,E=S+g[b][1]*M,T=.94+(zd(I*.7+30,E*.7+30)-.5)*.2;f.vertex(W(I,d,-E),o,I*m,-E*m,w.clone().multiplyScalar(T))}));for(let y=0;y<p.length-1;y++)for(let S=0;S<v-1;S++){let b=_+y*v+S;f.i.push(b,b+v,b+1,b+1,b+v,b+v+1)}};t.forEach(({kind:f,wide:p,line:g},x)=>{if(f==="cross"){let[[S,b],[M,w]]=[g[0],g.at(-1)],I=Math.hypot(M-S,w-b),E=[(M-S)/I,(w-b)/I];for(let T=.6;T<I-.6;T+=.9)l(a,[[S+E[0]*T,b+E[1]*T],[S+E[0]*(T+.45),b+E[1]*(T+.45)]],[[-E[1],E[0]],[-E[1],E[0]]],[[-p/2,c],[p/2,c]],-.006,1);return}let d=iy(g),m=ny(d),_=ey[f]+x*2e-5,v=S=>/^#[ab][39a]/.test("#"+S.getHexString()),y=S=>{let b=f==="path"?S.clone().lerp(n,v(S)?.45:.06):S;return f==="path"||f==="yard"?new dt(e.earth("#"+b.getHexString(),f==="path"&&v(S)?.8:.28)):b};if(l(f==="road"||f==="side"?r:s,d,m,ty[f].map(([S,b])=>[S*p,y(new dt(b))]),_,.42),f==="road"){for(let S of p>5?[-1,1]:[])l(a,d,m,[[S*(p/2-.55)-.07,c],[S*(p/2-.55)+.07,c]].sort((b,M)=>b[0]-M[0]),-.0075,1);if(p>8)for(let S=0;S+1<d.length;S+=2)l(a,d.slice(S,S+2),m.slice(S,S+2),[[-.07,c],[.07,c]],-.0075,1)}});let h=e.soil(0,"#fff").map,u=(f,p,g)=>{if(!f.i.length)return;let x=new fe(f.done(),new Ae({vertexColors:!0,side:be,polygonOffset:!0,polygonOffsetFactor:-g,polygonOffsetUnits:-g,...p}));x.receiveShadow=!0,x.renderOrder=g,i.add(x)};u(s,{map:h},1),u(r,{map:h},2),u(a,{},3)}function ry(i,t,e,n,s){let r=n<3||n===12,[a,o]=r?["#8d8e6c","#b9b093"]:n>9?["#7f8a54","#b2ab72"]:["#5f8a45","#9db873"],c=r?.13:.2,l=Ce(77),h=new Be(i,e.tuft,e.grass,{to:13}),u=new Be(i,e.tuft,e.grass,{from:13,to:60}),f=t.flatMap((m,_)=>m.line.slice(1).map((v,y)=>({k:_,a:m.line[y],b:v,half:m.wide/2-.25}))),p=m=>[0,1].flatMap(_=>[Math.min(...m.map(v=>v[_])),Math.max(...m.map(v=>v[_]))]),g=(m,_,v)=>m[0]<_[1]+v&&m[1]>_[0]-v&&m[2]<_[3]+v&&m[3]>_[2]-v,x=s.map(m=>({q:m,s:p(m)}));f.forEach(m=>m.s=p([m.a,m.b]));let d=(m,_,v,y)=>v.every(({a:S,b,half:M})=>{let w=b[0]-S[0],I=b[1]-S[1],E=we(((m-S[0])*w+(_-S[1])*I)/(w*w+I*I||1),0,1);return Math.hypot(m-S[0]-w*E,_-S[1]-I*E)>M})&&!y.some(({q:S})=>cn(S,m,_));return t.forEach(({kind:m,wide:_,line:v},y)=>{if(m==="cross"||m==="road"&&_>8)return;let S=m==="path";v.slice(1).forEach((b,M)=>{let w=v[M],I=Math.hypot(b[0]-w[0],b[1]-w[1]),E=[-(b[1]-w[1])/I,(b[0]-w[0])/I],T=p([w,b]),D=f.filter(R=>R.k!==y&&g(R.s,T,_+R.half)),L=x.filter(R=>g(R.s,T,_));for(let R=0;R<I*(S?15:9);R++){let N=l(),B=S&&l()<.22,O=B?(l()-.5)*_*.2:(l()<.5?-1:1)*_*(.44+l()*l()*.34),V=St(w[0],b[0],N)+E[0]*O,P=St(w[1],b[1],N)+E[1]*O;if(!d(V,P,D,L))continue;let U=c*(B?.42:.55+l()*.9),k=vt(a,o,l());h.add(Oe(V,-.03,-P,0,l()*Ft,0,U*1.1,U),k),R%4===0&&u.add(Oe(V,-.03,-P,0,l()*Ft,0,U*2.6,U*1.1),k)}})}),[h.ready(),u.ready()]}function ay(i,t,{kit:e,month:n,rest:s,focus:r,state:a}){let o=ln(t),c=[],l=n<3||n===12,h=s?["#bdb98d",.75]:["#a8997f",0];i.add(mn(t,-.01,e.soil(h[1],h[0]),.35));let u=p=>c.push(new Qi(i,t,o,{margin:.3,...p})),f=new dt;if(!s&&r&&rr(u,{map:e.soil(0,h[0]).map,color:e.earth(h[0]),litter:e.grass,lift:-.01,size:.5}),s||a?.weedy){let p=l?.42:.66,[g,x]=l?["#8f9258","#c6b581"]:n>9?["#7d8a4e","#c2b072"]:["#5c8c40","#a3c06a"],d=(m,_)=>(v,y,S,b,M)=>{let w=Et(.25,.7,zd(b*.3+10,M*.3+10));if(le(v,y,4)>m*(.3+w*.8))return!1;S.s=p*_*(.55+le(v,y,5)*.5),S.t=S.s*(.45+w*.5)*(.7+le(v,y,6)*.5),f.copy(vt(g,x,le(v,y,7))),S.c=f};r&&u({dp:.5,dq:.5,jitter:1,seed:61,put:d(.85,1),tiers:[{shapes:[e.weed],material:e.grass,from:0,to:7},{shapes:[e.weedFar],material:e.grass,from:7,to:20}]}),u({dp:1.1,dq:1.1,jitter:1,seed:65,put:d(1,1.7),tiers:[{shapes:[e.weedFar],material:e.grass,from:r?20:0,to:110}]})}return c.forEach(p=>p.ready()),c}function kd({site:i,houses:t,fields:e}){let n=i.roads.filter(d=>d.line.length>1),s=n.some(d=>d.walk!==!1)?Od(n):[];if(s.length||(n=j_(i.rings),s=Od(n)),!s.length)throw Error("\u6B69\u3051\u308B\u9053\u304C\u3042\u308A\u307E\u305B\u3093");n=[...n,...Q_(s)];let r=s.map(d=>d.x),a=s.map(d=>-d.z),o=[Math.min(...r),Math.min(...a)],c=[Math.max(...r),Math.max(...a)],l={L:c[0]-o[0],W:c[1]-o[1],at:()=>[(o[0]+c[0])/2,(o[1]+c[1])/2]},h=[4,6,8,10,1],u=t.map(d=>d.ring),f=new Map([...t,...i.plots].flatMap(d=>{let m=d.look?.ends?.find(_=>_.gap);return m?[[d.ring,m.to*Math.PI/180]]:[]}));function p(d){let[m,_]=K_(d),v=(L,R,N,B)=>{let O=(V,P,U)=>(P[0]-V[0])*(U[1]-V[1])-(P[1]-V[1])*(U[0]-V[0]);return O(L,R,N)*O(L,R,B)<0&&O(N,B,L)*O(N,B,R)<0},y=L=>u.some(R=>R!==d&&!cn(R,m,_)&&R.some((N,B)=>v([L.x,-L.z],[m,_],N,R[(B+1)%R.length]))),S=s.map(L=>({s:L,gap:cn(d,L.x,-L.z)?0:Fn(d,L.x,-L.z),far:Math.hypot(L.x-m,-L.z-_)})),b=Math.min(...S.map(L=>L.gap)),M=f.get(d),w=L=>{let R=Math.atan2(L.x-m,-L.z-_)-M;return Math.abs(Math.atan2(Math.sin(R),Math.cos(R)))};if(M!==void 0){let L=S.map(R=>({...R,off:w(R.s)})).filter(R=>R.gap<16&&R.off<.6).sort((R,N)=>Math.abs(R.gap-4)+R.off*9-Math.abs(N.gap-4)-N.off*9)[0];if(L)return{spot:L.s,yaw:Math.atan2(-(m-L.s.x),_+L.s.z)}}let I=S.filter(L=>L.gap<b+(u.includes(d)?20:9)).map(L=>({...L,cost:(u.includes(d)?Math.abs(L.gap-7)*1.5+(L.s.yard?0:8)+(-L.s.z>_?5:0):L.gap*1.5+L.far*.6)+(y(L.s)?14:0)})).sort((L,R)=>L.cost-R.cost)[0],E=(L,R)=>Math.atan2(-(L-I.s.x),-(R-I.s.z)),T=E(m,-_),D=I.s.links.map(L=>{let R=E(L.x,L.z)-T;return Math.atan2(Math.sin(R),Math.cos(R))}).sort((L,R)=>Math.abs(L)-Math.abs(R))[0]||0;return{spot:I.s,yaw:T+(u.includes(d)?0:we(D,-.62,.62))}}function g(d,m,_=1/0){let v=new Map([[d,{d:0,by:null}]]),y=new Set([d]),S=new Set;for(;y.size;){let b=null;for(let M of y)(!b||v.get(M).d<v.get(b).d)&&(b=M);if(y.delete(b),S.add(b),b===m){let M=[];for(let w=b;w;w=v.get(w).by)M.unshift(w);return M}for(let M of b.links){let w=v.get(b).d+Math.hypot(M.x-b.x,M.z-b.z);S.has(M)||w>_||v.has(M)&&v.get(M).d<=w||(v.set(M,{d:w,by:b}),y.add(M))}}return m?null:v}function x(d,m,{kit:_,light:v,month:y,now:S}){let b=new Set(Object.values(_)),M=new ui,w=new Si,I=new Te,E=i.plots.map(P=>{let U=ln(P.ring),[k,z]=U.at(0,0);return{p:P,b:U,x:k,y:z,r:Math.hypot(U.L,U.W)/2+1,full:!1,rough:!1,group:[],holder:null,last:null}}),T=(P,U)=>cn(P.p.ring,U.x,-U.z)?0:Fn(P.p.ring,U.x,-U.z),D=(P,U)=>Math.min(...U.map(k=>T(P,k))),L=P=>{P.holder&&(P.holder.traverse(U=>{U.isInstancedMesh&&U.dispose(),U.geometry&&!b.has(U.geometry)&&!Object.values(_).includes(U.geometry)&&U.geometry.dispose()}),d.remove(P.holder))};function R(P,U,k=!1){let{p:z}=P,Z=new dn,q=S?z.state||{}:{},H=U?[{x:P.x,z:-P.y,y:0,within:!0}]:null,j={kit:_,light:v,month:y,focus:H,own:z.look};L(P),k?(Z.add(mn(z.ring,-.01,_.soil(z.rest?.75:.15,z.rest?"#bdb98d":"#c4b192"),.35)),P.group=[]):z.crop==="kiwi"?P.group=_a(Z,z.ring,{...j,stage:S?z.now:xa(y),state:S?q:{pruned:!0}}).group:z.crop==="rice"?P.group=wa(Z,z.ring,{...j,stage:S?z.now:$_(y),state:q}).group:z.parts?P.group=Pa(Z,z.ring,{...j,house:!!z.house,parts:z.parts.map(rt=>S?{crop:rt.crop,stage:rt.now,state:{...rt.state,...q}}:{crop:rt.crop,stage:rt.year[y-1],state:{}})}).group:P.group=ay(Z,z.ring,{...j,rest:!!z.rest,state:q}),Object.assign(P,{holder:Z,full:U,rough:!k,last:null}),d.add(Z)}let N=new dt(["#b3a77c","#a5ad74","#8fae62","#86a860","#aaa870"][Kc(y)]);sy(d,n,_,N);let B=ry(d,n,_,y,[...i.plots.map(P=>P.ring),...u]),O=!1;return{group:[],fill:P=>{for(let U of B)U.fill(P);for(let U of E){let k=D(U,P);if(!(U.last!==null&&U.last>112&&k>112)){U.last=k;for(let z of U.group)z.fill(P)}}},start(P){for(let U of E){let k=D(U,[P]);R(U,k<$h*.5,k>=$h*.5)}O=!0},near(P){let U=0;for(let k of E)!k.full&&D(k,[P])<$h*.5&&(R(k,!0),U++);return U},next(P){let U=O?E.map(Z=>({i:Z,d:D(Z,[P])})).filter(({i:Z,d:q})=>!Z.full&&(q<110||!Z.rough)).sort((Z,q)=>Z.d-q.d):[];if(!U.length)return!1;let{i:k,d:z}=U[0];R(k,z<110);for(let Z of k.group)Z.fill([P]);return k.last=D(k,[P]),!0},renew(P,U,k){let z=E[P];if(z){z.p=U,R(z,!0);for(let Z of z.group)Z.fill([k])}},bare(P,U){for(let k of E)if(D(k,[P])<U){k.last=null;for(let z of k.group)z.cast?z.fill(null):z.back?(z.mesh.castShadow=!0,z.fill([P],[9,1/0])):z.shadow&&z.fill([P],[0,9])}},cull(P,U){w.setFromProjectionMatrix(I.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse));for(let k of E)k.holder.visible=U||w.intersectsSphere(M.set(W(k.x,1,-k.y),k.r))}}}return{months:h,airs:h.map(Kc),air:Kc,land:h.map(d=>J_[Kc(d)]),grow:x,stop:p,route:g,roads:n,stands:()=>({box:l,spots:s,pitch:()=>-.05})}}var ts=Math.PI/180,mb=je(24,77),Kh=Math.sqrt,Rn=([i,t,e],[n,s,r],a,o)=>{let c=n-i,l=s-t,h=r-e,u=c*c+l*l+h*h||1,f=(p,g,x)=>{let d=p-i,m=g-t,_=x-e,v=Math.min(1,Math.max(0,(d*c+m*l+_*h)/u)),y=d-c*v,S=m-l*v,b=_-h*v;return f.t=v,Kh(y*y+S*S+b*b)-a-(o-a)*v};return f},Cn=([i,t,e],[n,s,r])=>{let a=(o,c,l)=>{let h=(o-i)/n,u=(c-t)/s,f=(l-e)/r,p=Kh(h*h+u*u+f*f),g=h/n,x=u/s,d=f/r,m=Kh(g*g+x*x+d*d);return m<1e-6?-Math.min(n,s,r):p*(p-1)/m};return a.t=.5,a},Xd=(i,t,e)=>{let n=e-Math.abs(i-t);return n>0?Math.min(i,t)-n*n/e/4:Math.min(i,t)},Qh=(i,t,e,n,s)=>{let r=9;for(let a=0;a<i.length;a++)r=Xd(r,i[a](e,n,s),t[a]);return r};function jh(i,[t,e],n){let s=[0,1,2].map(_=>Math.ceil((e[_]-t[_])/n)+1),[r,a,o]=s,c=new Float32Array(r*a*o),l=(_,v,y)=>_+r*(v+a*y),h=new Int32Array(r*a*o).fill(-1),u=[],f=[],p=4,g=p*n*1.45;for(let _=0;_<o;_+=p)for(let v=0;v<a;v+=p)for(let y=0;y<r;y+=p){let S=i(t[0]+(y+1.5)*n,t[1]+(v+1.5)*n,t[2]+(_+1.5)*n),b=Math.abs(S)>g;for(let M=_;M<Math.min(o,_+p);M++)for(let w=v;w<Math.min(a,v+p);w++)for(let I=y;I<Math.min(r,y+p);I++)c[l(I,w,M)]=b?S:i(t[0]+I*n,t[1]+w*n,t[2]+M*n)}let x=[];for(let _=0;_<8;_++)for(let v of[1,2,4])_&v||x.push([_,_|v]);for(let _=0;_<o-1;_++)for(let v=0;v<a-1;v++)for(let y=0;y<r-1;y++){let S=w=>c[l(y+(w&1),v+(w>>1&1),_+(w>>2&1))],b=[0,0,0],M=0;for(let[w,I]of x){let E=S(w),T=S(I);if(E<0==T<0)continue;let D=E/(E-T);for(let L=0;L<3;L++)b[L]+=St(w>>L&1,I>>L&1,D);M++}M&&(h[l(y,v,_)]=u.length/3,u.push(t[0]+(y+b[0]/M)*n,t[1]+(v+b[1]/M)*n,t[2]+(_+b[2]/M)*n))}for(let _=1;_<o-1;_++)for(let v=1;v<a-1;v++)for(let y=1;y<r-1;y++){let S=c[l(y,v,_)]<0,b=(M,w,I,E,T)=>{c[M]<0!==S&&(S?f.push(w,I,E,w,E,T):f.push(w,E,I,w,T,E))};b(l(y+1,v,_),h[l(y,v-1,_-1)],h[l(y,v,_-1)],h[l(y,v,_)],h[l(y,v-1,_)]),b(l(y,v+1,_),h[l(y-1,v,_-1)],h[l(y-1,v,_)],h[l(y,v,_)],h[l(y,v,_-1)]),b(l(y,v,_+1),h[l(y-1,v-1,_)],h[l(y,v-1,_)],h[l(y,v,_)],h[l(y-1,v,_)])}let d=n*.5,m=new Float32Array(u.length);for(let _=0;_<u.length;_+=3){let[v,y,S]=[u[_],u[_+1],u[_+2]],b=[i(v+d,y,S)-i(v-d,y,S),i(v,y+d,S)-i(v,y-d,S),i(v,y,S+d)-i(v,y,S-d)],M=Math.hypot(...b)||1;b.forEach((w,I)=>m[_+I]=w/M)}return{p:new Float32Array(u),n:m,faces:f}}var Qc=[20.8,26.2,.6],jc=[.24,.96,.12],Vd=(i,t,e,n)=>n[0]*.18-n[1]*.3+n[2]*.93,Ti=(i,t,e,n,s={})=>({coat:(r,a,o)=>{let c=St(i,t,r),l=s.inner?s.inner(c,a,o):0;return[n+c*e,(s.dark??.85)*(1-l),l*(s.cream??.8),s.tone??.3]},...s});function cy(){let i=(r,a)=>({len:1.5,comb:[-.7,-.6,0],k:5,coat:(o,c,l)=>{let h=St(r,a,o),u=Vd(...c,l),f=Et(.62,.9,h);return[h*4.6+c[2]*.05,(1-Et(.42,.92,u)*Et(18,12.5,c[1]))*(1-f*.6),Et(.55,.95,u)*Et(17,11,c[1])*(1-f*.7),St(.55,.2,Et(-.5,.7,u))*(1-f*.35)]}}),t=[.92,-.25,.2],e=(r,a,o)=>Et(.25,.95,o[0]*t[0]+o[1]*t[1]+o[2]*t[2])*(1-r*.55),n=(r,a,o)=>Et(-.2,.55,-o[0]*.5+o[1]*.55-o[2]*.1)*.9;return[[Cn([0,8.2,0],[9.6,8.3,9]),i(0,.1)],[Rn([0,8.8,0],[9,14.2,0],8.8,9),i(0,.45)],[Rn([9,14.2,0],[18.5,19,-.2],9,7.4),i(.45,.86)],[Cn([9,9.2,5],[9.4,7.4,6.2]),{len:1.7,comb:[-.3,-.8,.1],k:5,coat:(r,a,o)=>{let c=Vd(...a,o),l=Et(15.5,11,a[1]);return[a[0]*.24,.75*(1-Et(.1,.7,c)*l),Et(0,.55,c)*l,.18]}}],[Cn([19.2,17.4,1],[7,8,7]),i(.86,.95)],[Rn([19.4,20,0],[21.4,28,.8],6.7,5.9),{len:1.3,comb:[-.1,-1,0],k:4,coat:(r,a,o)=>[r*2.2+.2,.42*(1-Et(.2,.8,o[2])),.14*Et(0,.7,o[2]),.26]}],[Cn([17.6,15.2,5.2],[4.5,6,3.9]),Ti(0,.2,5,.1,{len:1.1,comb:[.3,-.9,.1],k:3.5})],[Rn([18.2,14.6,5.8],[24.2,8.6,8.4],3.7,2.75),Ti(.1,.55,5,.1,{len:.8,comb:[.6,-.7,.2],k:2.5})],[Rn([24.2,8.6,8.4],[29.2,3.1,10],2.7,2.15),Ti(.55,1,5,.1,{len:.55,comb:[.6,-.7,.2],k:1.4,dark:.9})],[Cn([30.2,2.2,10.3],[2,1.6,1.9]),{len:.35,comb:[.9,-.3,.2],k:1.6,coat:()=>[0,0,.08,.24]}],[Cn([22,16,-4.4],[4.3,6,3.8]),Ti(0,.2,5,.4,{len:1.1,comb:[.3,-.9,0],k:3.5})],[Rn([22.4,15,-5],[26.4,8.6,-7.4],3.5,2.7),Ti(.1,.55,5,.4,{len:.8,comb:[.5,-.8,-.2],k:2.5})],[Rn([26.4,8.6,-7.4],[29.4,3,-8.4],2.6,2.1),Ti(.55,1,5,.4,{len:.55,comb:[.5,-.8,-.2],k:1.4,dark:.9})],[Cn([30.4,2.2,-8.5],[2,1.6,1.9]),{len:.35,comb:[.9,-.3,0],k:1.6,coat:()=>[0,0,.08,.24]}],[Rn([.6,9.6,3.6],[.8,9,13],7,4.7),Ti(0,.5,6,.15,{len:1.3,comb:[-.1,-.2,.9],k:3.5,dark:1,tone:.24,inner:e})],[Rn([.8,9,13],[-1.8,3.7,21.8],4.5,2.5),Ti(.5,1,6,.15,{len:.8,comb:[-.1,-.4,.9],k:1.8,dark:.85,tone:.22,inner:e})],[Rn([-1.8,3.4,21.6],[-2.7,3.5,25.6],2.3,1.9),{len:.4,comb:[0,0,1],k:1.6,coat:(r,a,o)=>[0,0,.05,.2]}],[Rn([9.4,6.4,5],[13,5.4,13],5.8,3.9),Ti(0,.5,6,.6,{len:1.3,comb:[.2,-.2,.9],k:3.5,inner:n,tone:.12})],[Rn([13,5.4,13],[11.6,3.3,20.2],3.7,2.4),Ti(.5,1,6,.6,{len:.8,comb:[0,-.3,.9],k:1.8,dark:.6,inner:n,tone:.12})],[Rn([11.6,3.1,20.2],[11.3,4.6,23.2],2.2,1.9),{len:.4,comb:[0,.4,.9],k:1.6,coat:(r,a,o)=>[0,0,.05,.2]}]]}function ly(i,t,e,n,s){let r=W(...t).normalize(),a=W().crossVectors(r,W(...e)).normalize(),o=W().crossVectors(a,r),c=W(),l=[[-1.62,-.35],[-.58,.25],[.58,.25],[1.62,-.35]],h=[[Cn([0,0,-.4],[2.25,1.6,2.5]),1],...l.map(([S,b])=>[Cn([S,-.22,1.75+b],[.86,.98,1.15]),.42])],u=h.map(S=>S[0]),f=h.map(S=>S[1]),p=(S,b,M)=>Qh(u,f,S,b,M),x=jh((S,b,M)=>(c.set(S-i[0],b-i[1],M-i[2]).divideScalar(n),p(c.dot(a),c.dot(o),c.dot(r))*n),[i.map(S=>S-4.2*n),i.map(S=>S+4.2*n)],.46),d=x.p.length/3,m=new Float32Array(d*4),_=new Float32Array(d*4),v=new Float32Array(d*3),y=new Float32Array(d);for(let S=0;S<d;S++){c.set(x.p[S*3]-i[0],x.p[S*3+1]-i[1],x.p[S*3+2]-i[2]).divideScalar(n);let b=c.dot(a),M=c.dot(o),w=c.dot(r),I=-(x.n[S*3]*o.x+x.n[S*3+1]*o.y+x.n[S*3+2]*o.z),E=Et(.3,.1,Math.min(...[-1.1,0,1.1].map(D=>Math.abs(b-D))))*Et(1.2,1.9,w),T=Et(.35,.6,I)*Math.max(...l.map(([D,L])=>Et(.82,.55,Math.hypot((b-D)*1.15,(w-1.75-L)*.8))),Et(1.4,1.1,Math.hypot(b*.95,(w+.75)*1.25)));m.set([0,E*.75,.1*(1-T),St(.1,s?.42:.2,Et(-.1,.6,I))+1.6*T],S*4),_.set([r.x,r.y,r.z,St(.38,.05,Math.max(T,E))],S*4),v.set([r.x,r.y,r.z],S*3)}return{...x,coat:m,comb:_,axis:v,sway:y}}var hy=[[[31.2,1.9,10.5],[.96,-.12,.26],[.1,1,0],1.16,0],[[31.4,1.85,-8.6],[.99,-.12,-.05],[.1,1,0],1.14,0],[[-2.9,3.9,27.2],[-.12,.86,.5],[-.02,.5,-.86],1.05,1],[[11.1,5.4,24.4],[0,.9,.42],[.04,.42,-.9],1.02,1]];function uy(i){let t={faces:[]},e=0;for(let n of["p","n","coat","comb","axis","sway"]){let s=new Float32Array(i.reduce((a,o)=>a+o[n].length,0)),r=0;for(let a of i)s.set(a[n],r),r+=a[n].length;t[n]=s}for(let n of i){for(let s of n.faces)t.faces.push(s+e);e+=n.p.length/3}return t}var qd=null;function fy(){let i=cy(),t=i.map(h=>h[0]),e=i.map(h=>h[1].k),n=qd=(h,u,f)=>Math.max(Qh(t,e,h,u,f),.15-u),s=jh(n,[[-12,-.6,-14],[36,33,31]],.95),r=s.p.length/3,a=new Float32Array(r*4),o=new Float32Array(r*4),c=new Float32Array(r*3),l=new Float32Array(r);for(let h=0;h<r;h++){let u=[s.p[h*3],s.p[h*3+1],s.p[h*3+2]],f=[s.n[h*3],s.n[h*3+1],s.n[h*3+2]],p=[];for(let S=0;S<t.length;S++){let b=t[S](u[0],u[1],u[2]);if(p.length>3&&b>=p[3].d)continue;let M=p.length;for(;M&&p[M-1].d>b;)M--;p.splice(M,0,{d:b,t:t[S].t,o:i[S][1]}),p.length>4&&p.pop()}let g=[0,0,0,0],x=[0,0,0,0],d=0;p.forEach((S,b)=>{let M=Math.exp(-(S.d-p[0].d)*1.5),w=S.o.coat(S.t,u,f);d+=M,b||(g[0]=w[0]*1e3);for(let I=1;I<4;I++)g[I]+=w[I]*M;S.o.comb.forEach((I,E)=>x[E]+=I*M),x[3]+=S.o.len*M}),a.set([g[0]/1e3,g[1]/d*(p[1].o.coat===p[0].o.coat?1:Et(0,1.1,p[1].d-p[0].d)*.45+.55),g[2]/d,g[3]/d],h*4);let m=(u[0]-Qc[0])*jc[0]+(u[1]-Qc[1])*jc[1]+(u[2]-Qc[2])*jc[2],_=Math.hypot(u[0]-20.6,u[2]-.4)<11?1:0,v=p[0].o.comb,y=Math.hypot(...v)||1;l[h]=Et(-6.5,1.6,m)*_,c.set(v.map(S=>S/y),h*3),o.set([x[0]/d,x[1]/d,x[2]/d,x[3]/d*(_?St(.12,1,Et(.5,1.5,Math.abs(m+1.4))):1)*Et(0,1.6,u[1]+.3)],h*4)}return uy([{...s,coat:a,comb:o,axis:c,sway:l},...hy.map(h=>ly(...h))])}var dy=[21.4,31.6,1.6],Ai=[2.75,.1,4.05];function py(){let i=[[Cn([0,.3,-.4],[6.3,5.5,5.9]),2],[Cn([3.7,-1.8,1],[3.7,3.3,3.5]),2.4],[Cn([-3.7,-1.8,1],[3.7,3.3,3.5]),2.4],[Cn([0,-3.6,-1.6],[5.5,4.6,5]),3],[Rn([0,1.6,4.1],[0,-1.1,6.1],2.2,1.1),1.8],[Cn([1.3,-2.15,5.55],[1.8,1.35,1.6]),.8],[Cn([-1.3,-2.15,5.55],[1.8,1.35,1.6]),.8],[Cn([0,-3.5,4.7],[1.7,1.1,1.5]),1.2],[Rn([1.6,1.5,4.2],[4.1,1.2,3],1.15,1),1],[Rn([-1.6,1.5,4.2],[-4.1,1.2,3],1.15,1),1]],t=i.map(h=>h[0]),e=i.map(h=>h[1]),s=jh((h,u,f)=>{let p=Qh(t,e,h,u,f),g=Math.abs(h)-Ai[0],x=(1-Math.hypot(g/1.22,(u-Ai[1]-g*.24)/.66,(f-Ai[2]-.7)/1.5))*.7;return-Xd(-p,-x,.25)},[[-8.4,-9,-8.5],[8.4,7.5,8.5]],.4),r=s.p.length/3,a=new Float32Array(r*4),o=new Float32Array(r*4),c=new Float32Array(r).fill(1),l=new Float32Array(r*3);for(let h=0;h<r;h++)l.set([0,.28,-.96],h*3);for(let h=0;h<r;h++){let[u,f,p]=[s.p[h*3],s.p[h*3+1],s.p[h*3+2]],g=Math.abs(u)-Ai[0],x=p>2.5?Math.hypot(g/1.22,(f-Ai[1]-g*.24)/.66):9,d=Math.hypot(u,f+1,p-6)||1;o.set([u/d,(f+1)/d,(p-6)/d,St(.22,.95,Et(6,-1,p))*Et(1.05,2.2,x)*(f<-2.4&&p<3?1.25:1)],h*4)}return{...s,coat:a,comb:o,sway:c,axis:l}}var my=(i,t)=>{let e=new dt(t);return`const vec3 ${i}=vec3(${[e.r,e.g,e.b].map(n=>n.toFixed(4))});`},gy=[["LIGHT","#9f958a"],["GREY","#716962"],["DARK","#1f1b19"],["CREAM","#c9b698"],["WHITE","#c4baac"],["TAN","#806a58"],["SOLE","#231d1b"],["RIM","#211b19"]].map(i=>my(...i)).join(`
`),Yd=`uniform mat4 uHead; attribute vec4 comb; attribute float sway;
  vec3 bend(vec3 p,float w){return mix(p,(uHead*vec4(p,1.)).xyz,w);} vec3 turn(vec3 n,float w){return normalize(mix(n,mat3(uHead)*n,w));}`;function xy(i,t){let e=$n(new Ae({side:be}),{glow:.16,warm:[1,.98,.94]}),n=e.onBeforeCompile;return e.defines={[i]:1},e.alphaToCoverage=!0,e.onBeforeCompile=s=>{n(s),Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
      ${Yd} attribute float layer; attribute vec4 coat; attribute vec3 axis; flat varying vec3 vAxis; varying vec3 vRoot; varying float vLayer; varying vec4 vCoat; varying float vLong;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=turn(normal,sway);").replace("#include <begin_vertex>",`float h=layer*comb.w; vec3 lay=turn(comb.xyz+vec3(0.,-.15,0.),sway); lay-=objectNormal*dot(lay,objectNormal)*.8;
        vec3 transformed=bend(position,sway)+objectNormal*h*(1.-.35*layer)+lay*h*layer*.75;
        vRoot=position; vAxis=axis; vLayer=layer; vCoat=coat; vLong=comb.w;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      flat varying vec3 vAxis; varying vec3 vRoot; varying float vLayer; varying vec4 vCoat; varying float vLong; uniform float uCell;
      ${gy}
      float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float cloud(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
      vec3 face(vec3 p){
        float ax=abs(p.x), w=cloud(p*1.1)-.5, bx=ax-${Ai[0]}, e=p.z>2.5?length(vec2(bx/1.22,(p.y-${Ai[1]}-bx*.24)/.66)):9.;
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
      diffuseColor.rgb=hue;`)},e}function Gd(i,t){let e=new ei({color:"#0f1012",transparent:!0,opacity:.4,side:be,depthWrite:!1,stencilWrite:!0,stencilRef:0,stencilFunc:rh,stencilZPass:sh});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,i,{sunDir:{value:t}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${Yd} uniform vec3 sunDir;`).replace("#include <begin_vertex>","vec3 transformed=bend(position,sway);").replace("#include <project_vertex>","vec4 onLand=modelMatrix*vec4(transformed,1.);onLand.xyz-=sunDir*((onLand.y+.018)/sunDir.y);vec4 mvPosition=viewMatrix*onLand;gl_Position=projectionMatrix*mvPosition;")},e}var Da=16;function _y({p:i,n:t,faces:e,coat:n,comb:s,sway:r,axis:a}){let o=new jr,c=(l,h,u)=>o.setAttribute(l,new Ve(h,u));return c("position",i,3),c("normal",t,3),c("coat",n,4),c("comb",s,4),c("axis",a,3),c("sway",r,1),o.setIndex(e),o.setAttribute("layer",new hs(new Float32Array(Da).map((l,h)=>h/(Da-1)),1)),o.instanceCount=Da,o}var es=26,Qn=12;function yy(){let i=(es+1)*(Qn+1),t={p:new Float32Array(i*3),n:new Float32Array(i*3),coat:new Float32Array(i*4),comb:new Float32Array(i*4),sway:new Float32Array(i),axis:new Float32Array(i*3),faces:[]};for(let e=0;e<i;e++)t.axis[e*3]=1;for(let e=0;e<=es;e++)for(let n=0;n<=Qn;n++){let s=e*(Qn+1)+n,r=e/es;t.coat.set([r*6.2+.45,r>.76?0:1,0,r>.76?.8+1.05*Et(.76,.84,r):.26],s*4),t.comb[s*4+3]=2.3*Et(1.03,.88,r)+.3,e<es&&n<Qn&&t.faces.push(s,s+1,s+Qn+1,s+1,s+Qn+2,s+Qn+1)}t.root=new Float32Array(i*3);for(let e=0;e<=es;e++)for(let n=0;n<=Qn;n++){let s=n/Qn*Math.PI*2;t.root.set([e*1.15,Math.cos(s)*2,Math.sin(s)*2],(e*(Qn+1)+n)*3)}return t}function Hd(i,t,e){let n=W(-7.2,4.6,-2.5),s=30/es,r=Math.sin(t*2.5)*e,a=Math.sin(t*2.5-1.1)*e,o=Math.max(0,Math.sin(t*1.25+.6))*e,c=W(0,1,0),l=W(),h=W(),u=W();for(let f=0;f<=es;f++){let p=f/es,g=(-168+p*62+r*p*30+a*p*p*46)*ts,x=St(2,1.6,p)*Et(1.03,.9,p)*Et(-.12,.05,p)+.05,d=(-26*Et(.35,0,p)+(o*78-4)*Et(.55,1,p))*ts;l.set(Math.cos(d)*Math.cos(g),Math.sin(d),-Math.cos(d)*Math.sin(g)),h.crossVectors(l,c).normalize(),u.crossVectors(h,l);for(let m=0;m<=Qn;m++){let _=m/Qn*Math.PI*2,v=Math.cos(_),y=Math.sin(_),S=f*(Qn+1)+m,b=[u.x*v+h.x*y,u.y*v+h.y*y,u.z*v+h.z*y];i.n.set(b,S*3),i.p.set([n.x+b[0]*x,Math.max(.1,n.y+b[1]*x),n.z+b[2]*x],S*3),i.comb[S*4]=l.x*.9,i.comb[S*4+1]=l.y*.9,i.comb[S*4+2]=l.z*.9}n.addScaledVector(l,s),n.y=Math.max(n.y,2.3)}}var My=()=>Tn("cat-eye",96,96,()=>(i,t)=>{let e=(i-.5)*2,n=(t-.5)*2,s=Math.hypot(e,n),r=Math.abs(e)<.17*Math.sqrt(Math.max(0,1-n*n/.62));if(Math.hypot(e+.22,n-.34)<.12)return[1,1,1];if(r)return[.03,.03,.03];if(s>.9)return[.1,.08,.07];let o=Et(.2,.9,s);return[St(.62,.36,o),St(.62,.42,o),St(.3,.18,o)]}),vy=()=>Tn("cat-collar",256,32,()=>(i,t)=>{let e=i*14%1-.5,n=e*2.6,s=(t-.46)*2.7,r=n*n+s*s-.42;return r*r*r-n*n*s*s*s*1.6<0?[.95,.9,.86]:[.7,.05,.1]});function Wd(i,t){let e=gt("#77716a"),n=gt("#4a4541"),s=gt("#a59b91"),r=gt("#8d7a70"),a=3.05,o=4.7,c=W(t*3.95,3.7,-.5),l=W(t*.42,.89,-.06).normalize(),h=W(t*.34,-.05,.94).normalize(),u=W().crossVectors(l,h).normalize().multiplyScalar(-t),f=10,p=7,g=(d,m,_)=>{let v=d/f*2-1,y=m/p,S=a*(1-Math.pow(y,1.25))*(1+.1*Math.sin(y*3.1)),b=v*1.45;return c.clone().addScaledVector(u,Math.sin(b)*S).addScaledVector(h,-Math.cos(b)*S*.62+S*.36+_*.16).addScaledVector(l,y*o-(1-y)*Math.abs(v)*.9)};for(let d=0;d<f;d++)for(let m=0;m<p;m++){let _=Math.abs((d+.5)/f*2-1),v=(m+.5)/p;i.face([g(d,m,0),g(d+1,m,0),g(d+1,m+1,0),g(d,m+1,0)],e.clone().lerp(n,Et(.35,1,v)*.55)),i.face([g(d+1,m,1),g(d,m,1),g(d,m+1,1),g(d+1,m+1,1)],r.clone().lerp(s,Et(.35,.85,_)).lerp(n,Et(.55,1,v)*.45))}let x=Ce(t>0?3:8);for(let d=0;d<16;d++){let m=(x()-.5)*1.3,_=c.clone().addScaledVector(u,m*a*.8+t*-.4).addScaledVector(h,.5).addScaledVector(l,.3+x()*.8),v=_.clone().addScaledVector(l,1.6+x()*1.6).addScaledVector(u,(x()-.3)*1.4).addScaledVector(h,.35);i.tube([_,_.clone().lerp(v,.6).addScaledVector(h,.12),v],[.09,.06,.015],gt("#e2dacd"),3)}}var La=[],tu=()=>(La.length<2&&La.push(La.length?py():fy()),La.length>1);function Zd(i,{at:t,turn:e=0,size:n=1},{dir:s}){let r=new dn,a=new dn;r.position.set(t[0],-.03,-t[1]),r.rotation.y=Math.PI-e*ts,r.scale.setScalar(.0112*n),r.add(a),a.position.set(-12,0,-6),i.add(r);let o=new Te,c={value:new Te},l={uHead:c},h=ht=>({uCell:{value:ht}}),u=s.clone().normalize();u.y<.12&&(u.y=.12);let f={body:{uHead:{value:o},...h(.19)},head:{uHead:{value:new Te},...h(.135)},tail:{uHead:c,...h(.21)}};for(;!tu(););let[p,g]=La,x=yy(),d=[],m=(ht,pt,yt,Ut)=>{let Dt=_y(ht),Rt=new fe(Dt,xy(pt,yt));Rt.frustumCulled=!1,Rt.receiveShadow=!0,Ut.add(Rt);let wt=new fe(Dt,Gd(yt,u));return wt.frustumCulled=!1,wt.renderOrder=-.5,Ut.add(wt),wt.onBeforeRender=()=>{Dt.instanceCount=1},wt.onAfterRender=()=>{Dt.instanceCount=Dt.userData.layers},Dt.userData.layers=Da,d.push(Rt),Rt};m(p,"BODY",f.body,a);let _=new dn,v=new dn;_.matrixAutoUpdate=!1,a.add(_),v.position.set(...dy),v.scale.setScalar(1.1),_.add(v),m(g,"FACE",f.head,v),Hd(x,0,1);let y=m({...x,p:x.p},"TAIL",f.tail,a),S=y.geometry;S.setAttribute("root",new Ve(x.root,3));{let ht=y.material.onBeforeCompile;y.material.onBeforeCompile=pt=>{ht(pt),pt.vertexShader=pt.vertexShader.replace("attribute float layer;","attribute float layer; attribute vec3 root;").replace("vRoot=position;","vRoot=root;")},y.material.customProgramCacheKey=()=>"cat-tail"}let b=new me;Wd(b,1),Wd(b,-1);let M=(ht,pt,yt)=>{let Ut=b.p.length/3,Dt=10,Rt=7;for(let wt=0;wt<=Rt;wt++)for(let Vt=0;Vt<=Dt;Vt++){let Wt=wt/Rt*Math.PI,G=Vt/Dt*Math.PI*2,oe=W(Math.sin(Wt)*Math.cos(G),Math.cos(Wt),Math.sin(Wt)*Math.sin(G));b.vertex(W(ht[0]+oe.x*pt[0],ht[1]+oe.y*pt[1],ht[2]+oe.z*pt[2]),oe,0,0,yt)}for(let wt=0;wt<Rt;wt++)for(let Vt=0;Vt<Dt;Vt++){let Wt=Ut+wt*(Dt+1)+Vt,G=Wt+Dt+1;b.i.push(Wt,Wt+1,G,G,Wt+1,G+1)}},w=gt("#85503f");M([0,-1,7],[.86,.44,.46],w),M([0,-1.32,7.06],[.42,.4,.38],w);let I=gt("#3a2b28");b.tube([W(0,-1.55,7.12),W(0,-2.15,7.1)],[.06,.06],I,4);for(let ht of[-1,1])b.tube([W(0,-2.15,7.1),W(ht*.55,-2.55,6.98),W(ht*1.25,-2.62,6.62),W(ht*1.9,-2.35,6.05)],[.07,.07,.06,.03],I,4);let E=new Ae({vertexColors:!0,side:be}),T=new fe(b.done(),E);T.receiveShadow=!0,v.add(T);let D=new fe(T.geometry,Gd(l,u));D.frustumCulled=!1,D.renderOrder=-.5,v.add(D);let L=Ce(12),R=[];for(let ht of[-1,1])for(let pt=0;pt<7;pt++){let yt=-1.75-pt%4*.28,Ut=6.5+L()*3,Dt=(pt-3)*.11,Rt=W(ht*(1.5+L()*.8),yt,6.3),wt=Rt.clone().add(W(ht*Ut*.55,Ut*(Dt*.5+.03),-.6)),Vt=Rt.clone().add(W(ht*Ut,Ut*(Dt-.1),-2.2));R.push(...Rt,...wt,...wt,...Vt)}let N=new Je;N.setAttribute("position",new Ve(new Float32Array(R),3));let B=new fi(N,new ni({color:"#f4f1ea",transparent:!0,opacity:.75}));v.add(B);let O=[],V=new Nn({map:My(),shininess:120,specular:"#8a8a80"}),P=new Ae({color:"#6f675f",side:be}),U=new Ae({color:"#2a2523",side:be});for(let ht of[-1,1]){let pt=new dn;pt.position.set(ht*Ai[0],Ai[1],Ai[2]),pt.rotation.y=ht*.3,v.add(pt);let yt=new ps(1.12,20,14),Ut=yt.attributes.uv,Dt=yt.attributes.position;for(let Wt=0;Wt<Ut.count;Wt++)Ut.setXY(Wt,Dt.getX(Wt)/2.1+.5,Dt.getY(Wt)/2.1+.5);pt.add(new fe(yt,V));let Rt=(Wt,G,oe)=>new ps(Wt,18,8,Math.PI,Math.PI,G,oe),wt=new dn,Vt=new dn;wt.add(new fe(Rt(1.2,0,Math.PI/2),P),new fe(Rt(1.225,Math.PI/2-.17,.17),U)),Vt.add(new fe(Rt(1.19,Math.PI/2,Math.PI/2),P),new fe(Rt(1.215,Math.PI/2,.14),U)),wt.children.concat(Vt.children).forEach(Wt=>Wt.scale.z=-1),wt.rotation.order=Vt.rotation.order="ZXY",wt.rotation.z=ht*.17,Vt.rotation.z=ht*.12,pt.add(wt,Vt),O.push({up:wt,low:Vt})}let k=new dn;k.matrixAutoUpdate=!1,a.add(k);{let ht=new Je,pt=[],yt=[],Ut=[],Dt=[],Rt=new et(...jc).normalize(),wt=W().crossVectors(Rt,W(0,0,1)).normalize(),Vt=W().crossVectors(wt,Rt).normalize(),Wt=W(20.55,24.8,.45),G=40,oe=(bt,ne)=>{let Gt=3;for(;Gt<11&&qd(bt.x+ne.x*Gt,bt.y+ne.y*Gt,bt.z+ne.z*Gt)<0;)Gt+=.1;return Gt};for(let bt=0;bt<=G;bt++)for(let ne=0;ne<2;ne++){let Gt=bt/G*Math.PI*2,Jt=wt.clone().multiplyScalar(Math.cos(Gt)).addScaledVector(Vt,Math.sin(Gt)),F=Wt.clone().addScaledVector(Jt,oe(Wt,Jt)+.42).addScaledVector(Rt,(ne-.5)*1.45);if(pt.push(...F),yt.push(...Jt),Ut.push(bt/G,ne),bt<G&&ne<1){let A=bt*2;Dt.push(A,A+1,A+2,A+2,A+1,A+3)}}ht.setAttribute("position",new Ve(new Float32Array(pt),3)),ht.setAttribute("normal",new Ve(new Float32Array(yt),3)),ht.setAttribute("uv",new Ve(new Float32Array(Ut),2)),ht.setIndex(Dt);let Xt=new fe(ht,new Nn({map:vy(),side:be,shininess:30,specular:"#442222"}));Xt.receiveShadow=!0,k.add(Xt);let Kt=new fe(new ps(.85,14,10),new Nn({color:"#b9aa9a",shininess:90,specular:"#ffffff"}));Kt.position.copy(Wt).addScaledVector(Vt,oe(Wt,Vt)+.9).addScaledVector(Rt,-1.3),k.add(Kt)}let z=new Dn,Z=new Dn,q=new zn,H=new et(...Qc),j=new Te,rt=W(),J={yaw:0,pitch:0,roll:0,x:0,y:0,z:0,lid:.56},$=null,tt=(ht,pt,yt)=>ht.makeTranslation(H.x+J.x*yt,H.y+J.y*yt,H.z+J.z*yt).multiply(j.makeRotationFromQuaternion(pt)).multiply(j.makeTranslation(-H.x,-H.y,-H.z));function K(ht,pt,yt){rt.copy(pt.position),a.worldToLocal(rt).sub(H);let Ut=ht%19,Dt={yaw:we(Math.atan2(rt.x,rt.z)/ts,-62,72),pitch:we(-Math.atan2(rt.y-6,Math.hypot(rt.x,rt.z))/ts*.75,-38,8),roll:4,x:0,y:0,z:0,lid:.56};if(!yt&&Ut>6&&Ut<13.5){let wt=Math.sin(ht*7.2);Object.assign(Dt,{yaw:-60,pitch:46+wt*7,roll:-14,x:-3.4,y:-3.2+wt*.5,z:2.6,lid:.92})}else!yt&&Ut>=13.5&&Ut<16.5&&Object.assign(Dt,{yaw:66,pitch:-4,roll:0,lid:.36});!yt&&ht%4.3<.16&&(Dt.lid=1);let Rt=$===null||yt?1:1-Math.exp(-Math.min(.1,Math.max(0,ht-$))*(Dt.lid===1?40:5.5));$=ht;for(let wt in J)J[wt]=St(J[wt],Dt[wt],wt==="lid"?Math.min(1,Rt*2.2):Rt);z.setFromEuler(q.set(J.pitch*ts,J.yaw*ts,J.roll*ts,"YXZ")),Z.identity().slerp(z,.69),tt(o,z,1),_.matrix.copy(o),_.matrixWorldNeedsUpdate=!0,tt(k.matrix,Z,.69),k.matrixWorldNeedsUpdate=!0,O.forEach(({up:wt,low:Vt})=>{wt.rotation.x=St(-.95,.42,J.lid),Vt.rotation.x=St(.8,.36,J.lid)}),Hd(x,yt?1.1:ht,1);for(let wt of["position","normal","comb"])S.attributes[wt].needsUpdate=!0;a.scale.set(1,1+(yt?0:.006*Math.sin(ht*2.1)),1)}let ct=W(),lt=.62+.5*Math.min(1.6,Math.hypot(u.x,u.z)/u.y),ft=W(-u.x,0,-u.z).normalize().multiplyScalar(lt-.62);return{move(ht,pt,yt,Ut=1){ct.set(r.position.x,.2,r.position.z);let Dt=ct.distanceTo(pt.position),Rt=Dt/Ut;if(r.visible=Dt<60,!r.visible)return!1;let wt=Rt<2.4?Da:Rt<4.5?10:Rt<9?6:Rt<18?4:2;d.forEach(Wt=>{Wt.geometry.instanceCount=Wt.geometry.userData.layers=wt,Wt.geometry.attributes.layer.array.forEach((G,oe,Xt)=>Xt[oe]=oe/(wt-1)),Wt.geometry.attributes.layer.needsUpdate=Wt.userData.n!==wt,Wt.userData.n=wt}),B.visible=Rt<4.5,K(ht,pt,yt);let Vt=ct.clone().project(pt);return!yt&&Dt<22&&Vt.z<1&&Math.abs(Vt.x)<1.25&&Math.abs(Vt.y)<1.4},middle:()=>W(r.position.x,.15,r.position.z).add(ft),reach:lt,size:()=>({triangles:d.reduce((ht,pt)=>ht+pt.geometry.index.count/3*pt.geometry.instanceCount,0),vertices:d.map(ht=>ht.geometry.attributes.position.count)})}}var Sy={kiwi:ya,rice:Wc},by=(i,t,e)=>Math.min(...i.slice(1).map(([n,s],r)=>{let[a,o]=i[r],c=n-a,l=s-o,h=we(((t-a)*c+(e-o)*l)/(c*c+l*l||1),0,1);return Math.hypot(t-a-c*h,e-o-l*h)})),wy=(i,t,e)=>{let n=(s,r,a)=>(r[0]-s[0])*(a[1]-s[1])-(r[1]-s[1])*(a[0]-s[0]);return i.some((s,r)=>{let a=i[(r+1)%i.length];return n(t,e,s)*n(t,e,a)<0&&n(s,a,t)*n(s,a,e)<0})},Ey=[{top:"#6f9fd2",low:"#dde8ee",sun:"#ffe6c4",power:4.2,fill:2.6,ground:"#cfc4ae",trees:"#8b8f86"},{top:"#7aaadb",low:"#e3eef3",sun:"#fff0d2",power:4.4,fill:2.8,ground:"#c3cba9",trees:"#86a07c"},{top:"#72a8de",low:"#e1edf4",sun:"#fff4dd",power:4.6,fill:2.7,ground:"#bac7a0",trees:"#6f9470"},{top:"#6fa5dc",low:"#deebf2",sun:"#fff5e2",power:4.6,fill:2.6,ground:"#b4c29b",trees:"#648a66"},{top:"#729fd4",low:"#e2eaed",sun:"#ffe6bf",power:4.4,fill:2.6,ground:"#cac3a4",trees:"#87906f"}];function Ty(i,t,e={}){let n=new Bc({canvas:i,antialias:!0,stencil:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});n.debug.checkShaderErrors=!1,n.shadowMap.enabled=!0,n.shadowMap.type=ms,n.shadowMap.autoUpdate=!1,n.toneMapping=ea,n.toneMappingExposure=.98;let s=t.site?kd(t):null,r=new Ln(80,1,s?.18:.05,s?1700:900),a=1.5,o=ud(),c=new Map,l=s||(Sy[t.crop||"kiwi"]??Ud(t)),h={trim:s?new dt("#cfcac0"):null,steel:new Nn({vertexColors:!0,shininess:60,specular:"#8a9094"}),wire:new ni({color:"#6f777a",transparent:!0,opacity:.7}),tuft:fd(Ce(4)),weed:Lh(Ce(12)),weedFar:Lh(Ce(12),!0),water:new Nn({color:"#6d7f8a",specular:"#ffffff",shininess:220,transparent:!0,opacity:.8}),grass:$n(new Ae({vertexColors:!0,side:be}),{glow:.6,warm:[1.2,1.2,.6]}),plain:new Ae({vertexColors:!0,side:be}),roof:new Ae({vertexColors:!0,map:o,side:be}),film:new Ae({vertexColors:!0,side:be,transparent:!0,opacity:.72,depthWrite:!1}),soil:(Q,ot)=>{let At=Math.round(Q*4)/4;return c.has(At)||c.set(At,ma(At)),new Ae({map:c.get(At),color:h.earth(ot,Q)})},earth:(Q,ot=0)=>{if(t.soil!=="dark")return Q;let At=new dt(Q),Qt=1-we(ot,0,1)*.62,ie=At.r*.3+At.g*.6+At.b*.1;return At.lerp(new dt(ie,ie*1.02,ie*1.18),Qt*.86).multiplyScalar(St(1,.31,Qt)),"#"+At.getHexString()}},u=[],f=[],p=[],g=0,x=0,d=!1,m=[0,0],_=null,v=null,y=null,S=null,b=!0,M=0,w=1,I=[],E=null,T=null,D=0,L=0,R=1,N=0,B=0,O=0,V=0,P=t.stage,U=null,k=0,z=null,{box:Z,grid:q,spots:H,start:j,pitch:rt}=l.stands(t.field?.ring,(Q,ot)=>t.houses.some(At=>cn(At.ring,Q,ot)||Fn(At.ring,Q,ot)<.9));I=H||q.flat().filter(Boolean);let J=Q=>Q.links;function $(){_?.traverse(ce=>{ce.isInstancedMesh&&ce.dispose(),ce.geometry&&!Object.values(h).includes(ce.geometry)&&ce.geometry.dispose()});let Q=P===t.stage,ot=Q?t.month:l.months[P],At=Ey[Q&&l.air?l.air(ot):l.airs[P]],Qt=Q?t.state:{pruned:!0};_=new Pr;let ie=md(ot),pe=new dt(At.low);_.fog=new Ir(pe,s?.0038:.0052);let re=pd(At.top,At.low,ie,At.sun);re.frustumCulled=!1,re.renderOrder=-1,_.add(re),_.userData.dome=re;let de=new Jr(new dt(At.top).lerp(new dt("#ffffff"),.55),new dt(At.ground),At.fill);_.add(de),y=new Qr(At.sun,At.power);let De=s?K:Math.hypot(Z.L,Z.W)/2+4;y.position.copy(ie).multiplyScalar(120),y.castShadow=!0,y.shadow.mapSize.set(2048,2048),y.shadow.bias=-6e-4,y.shadow.normalBias=.012,Object.assign(y.shadow.camera,{left:-De,right:De,top:De,bottom:-De,near:20,far:220}),y.shadow.camera.updateProjectionMatrix(),_.add(y,y.target),y.userData.dir=ie;let Ge=s?1100:400,$e=t.soil==="dark",rn=mn([[-Ge,-Ge],[Ge,-Ge],[Ge,Ge],[-Ge,Ge]],-.05,h.soil($e?.5:l.airs[P]?.6:.25,At.ground),.12);$e&&rn.material.color.set(At.ground).lerp(new dt("#a9a79c"),.5).multiplyScalar(.62),_.add(rn),t.fields.forEach(ce=>{let[C,Y]=ce.around&&l.land?.[P]||[ce.color,ce.grass??0];_.add(mn(ce.ring,-.03,h.soil(Y,C),.2))}),t.houses.forEach(ce=>{try{if(ce.look)return Yc(_,ce.ring,ce.type,ce.look,h)}catch(C){console.warn(C)}Vc(_,ce.ring,ce.type,h)});try{u=Rd(_,t.things,h,ot)}catch(ce){u=[],console.warn(ce)}f=[],p=(t.things||[]).filter(ce=>ce.kind==="cat"),dd(_,"#"+new dt(At.trees).lerp(pe,.18).getHexString(),W(0,0,0),...s?[430,1.7]:[]);let Mn={dir:ie,air:At},Ne={kit:h,month:ot,light:Mn};if(t.kiwis?.forEach((ce,C)=>_a(_,ce,{...Ne,own:t.kiwiLooks?.[C],stage:l===ya?P:xa(ot),state:{pruned:!0},focus:null})),v=l.grow(_,t.field?.ring,{...Ne,own:t.field?.look,stage:P,state:Qt,now:Q,focus:I.filter(ce=>ce.within)}),s){lt=!1,v.start(E),pt(),ct(),ht();return}v.low!==void 0&&I.forEach(ce=>{ce.within&&(ce.y=v.low)}),t.vegs?.forEach(ce=>v.group.push(...Pa(_,ce.ring,{...Ne,parts:ce.parts.map(C=>Q?{crop:C.crop,stage:C.now,state:C.state}:{crop:C.crop,stage:C.year[ot-1],state:{}}),focus:null}).group)),t.rices?.forEach(ce=>v.group.push(...wa(_,ce,{...Ne,stage:P,state:{},focus:null}).group)),n.shadowMap.needsUpdate=!0,Dt(),n.render(_,r),pt(),tt()}let tt=()=>{let Q=[E,T?.next||T?.to].filter(Boolean);for(let ot of u)ot.fill(Q);if(s)return v.fill(Q);v.group.forEach(ot=>ot.fill(Q))},K=52;function ct(){U=E,y.target.position.set(E.x,0,E.z),y.position.copy(y.userData.dir).multiplyScalar(120).add(y.target.position),v.bare([E],K),Dt(),r.updateMatrixWorld(),v.cull(r,!0),n.shadowMap.needsUpdate=!0,n.render(_,r),tt()}let lt=!1,ft=Q=>!U||Math.hypot(E.x-U.x,E.z-U.z)>Q;function ht(){clearTimeout(k),!(!s||!b)&&(k=setTimeout(()=>{if(b){if(T||It.size||N||document.hidden)return ht();v.next(E)?(G(),ht()):lt||(lt=!0,ct(),G())}},lt?140:30))}function pt(){let Q=new me,ot=new dt(1,1,1),At=W(0,1,0),Qt=(pe,re,de,De,Ge)=>{let $e=W(de-pe,0,De-re).normalize(),rn=W(-$e.z*Ge,0,$e.x*Ge),Mn=Q.p.length/3;[[pe,re,1],[de,De,1],[de,De,-1],[pe,re,-1]].forEach(([Ne,ce,C])=>Q.vertex(W(Ne+rn.x*C,0,ce+rn.z*C),At,0,0,ot)),Q.i.push(Mn,Mn+1,Mn+2,Mn,Mn+2,Mn+3)};Qt(-.3,.12,.02,-.12,.055),Qt(.3,.12,-.02,-.12,.055);let ie=Q.done();S=Array.from({length:6},()=>[[0,"#23312a",.34,1.22],[.002,"#ffffff",.95,1]].map(([re,de,De,Ge])=>{let $e=new fe(ie,new ei({color:de,transparent:!0,opacity:De,depthTest:!1,side:be,fog:!1,toneMapped:!1}));return $e.renderOrder=20+re*100,$e.scale.setScalar(Ge),$e.position.y=re,_.add($e),$e})),Ut()}let yt=()=>we(a/Math.tan(Math.max(.2,Math.atan(Math.tan(r.fov*R*Math.PI/360)*(1-2*(t.foot??0)/(i.clientHeight||1)))-.12)),2.3,5.6);function Ut(){let Q=E&&!T?J(E):[],ot=yt();S.forEach((At,Qt)=>At.forEach((ie,pe)=>{if(ie.visible=!!Q[Qt],!Q[Qt])return;let re=Q[Qt].x-E.x,de=Q[Qt].z-E.z,De=Math.hypot(re,de);ie.position.set(E.x+re/De*ot,E.y+.05+pe*.002,E.z+de/De*ot),ie.rotation.y=Math.atan2(-re,-de)}))}function Dt(){let Q=T?T.now:E;r.position.set(Q.x,Q.y+a+(T?T.path?.016*Math.sin(T.s*4.2)*Math.min(1,T.v):.012*Math.sin(T.t*Math.PI*4):0),Q.z),r.rotation.set(L,D,0,"YXZ");let ot=we(2*Math.atan(Math.tan(31*Math.PI/180)/Math.max(.4,r.aspect))*180/Math.PI,62,88);r.fov=ot/R,r.updateProjectionMatrix(),_.userData.dome.position.copy(r.position)}function Rt(Q){if(M=0,!b)return;let ot=Math.min(.05,(Q-V)/1e3||.016),At=d&&!T&&!N&&!B;if(V=Q,d=!1,T?.path)nt(ot);else if(T){T.t=Math.min(1,T.t+ot/T.long);let re=T.t,de=re*re*(3-2*re);T.now={x:St(T.from.x,T.to.x,de),y:St(T.from.y,T.to.y,de),z:St(T.from.z,T.to.z,de)},re===1&&(E=T.to,T=null,tt(),Ut(),e.move?.(Xt()))}if(N||B){let re=Math.exp(-ot*5),de=(1-re)/5;D+=N*de,L=we(L+B*de,-1.35,1.35),N*=re,B*=re,Math.hypot(N,B)<.02&&(N=B=0)}Dt(),s&&r.updateMatrixWorld(),!g&&p.some(wt)&&Vt();let Qt=f.filter(re=>re.move(Q/1e3,r,t.still,R)),ie=At&&Qt.length===1?Wt(Qt[0]):null;if(ie){let[re,de,De,Ge]=ie,$e=i.clientWidth,rn=i.clientHeight;r.setViewOffset($e,rn,re,de,De,Ge),n.setViewport(re,rn-de-Ge,De,Ge),n.setScissor(re,rn-de-Ge,De,Ge),n.setScissorTest(!0)}s&&v.cull(r);let pe=performance.now();n.render(_,r),m[ie?1:0]++,ie?(r.clearViewOffset(),n.setViewport(0,0,i.clientWidth,i.clientHeight),n.setScissorTest(!1)):e.turn?.(Xt()),(T||N)&&(O=ot>.045&&performance.now()-pe<400?O+1:Math.max(0,O-1),O>14&&w>.6&&(w-=.2,O=0,oe())),T||N||B?G():Qt.length&&(clearTimeout(x),x=setTimeout(()=>{M||!b||(G(),d=!0)},34))}let wt=Q=>Math.hypot(Q.at[0]-r.position.x,Q.at[1]+r.position.z)<60;function Vt(){g=setTimeout(()=>{if(g=0,!b||!p.some(wt))return;if(T||It.size||N||!tu())return Vt();let Q=p.find(wt);p.splice(p.indexOf(Q),1),f.push(Zd(_,Q,{dir:y.userData.dir})),G()},30)}function Wt(Q){let ot=i.clientWidth,At=i.clientHeight,Qt=n.getPixelRatio(),ie=Q.middle(),pe=ie.distanceTo(r.position),re=ie.project(r),de=Q.reach/Math.max(.3,Math.sqrt(Math.max(.01,pe*pe-Q.reach*Q.reach)))/Math.tan(r.fov*Math.PI/360)*At/2*1.25+6,De=C=>Math.floor(Math.max(0,C)*Qt)/Qt,Ge=(re.x+1)/2*ot,$e=(1-re.y)/2*At,rn=De(Ge-de),Mn=De($e-de),Ne=Math.min(ot,De(Ge+de)),ce=Math.min(At,De($e+de));return Ne-rn>4&&ce-Mn>4?[rn,Mn,Ne-rn,ce-Mn]:null}let G=()=>{d=!1,!M&&b&&(!T&&!N&&!B&&(V=performance.now()-16),M=requestAnimationFrame(Rt))};function oe(){let Q=i.clientWidth||1,ot=i.clientHeight||1;n.setPixelRatio(Math.min(devicePixelRatio||1,2)*w*(Q*ot>9e5?.8:1)),n.setSize(Q,ot,!1),r.aspect=Q/ot,S&&(Dt(),Ut()),G()}let Xt=()=>({x:T?T.now.x:E.x,y:-(T?T.now.z:E.z),yaw:D,pitch:L,within:(T?.to||E).within,moving:!!T,stuck:!s&&Gt(),sides:s&&!T?[1,-1].map(Q=>!!bt(Q)):[!1,!1]}),Kt=()=>Math.atan(Math.tan(r.fov*Math.PI/360)*r.aspect)*.86,bt=Q=>J(E).map(ot=>({s:ot,a:ne(ot)})).filter(ot=>Math.sign(ot.a||1)===Q&&Math.abs(ot.a)>Kt()).sort((ot,At)=>Math.abs(ot.a)-Math.abs(At.a))[0]?.s,ne=(Q,ot=D)=>{let At=Math.atan2(-(Q.x-E.x),-(Q.z-E.z))-ot;return Math.atan2(Math.sin(At),Math.cos(At))},Gt=()=>!T&&!E.within&&!J(E).some(Q=>Math.abs(ne(Q))<1.1);function Jt(){let[Q,ot]=Z.at(0,0),At={x:Q,z:-ot},Qt=J(E).sort((pe,re)=>Math.abs(ne(pe,ne(At,0)))-Math.abs(ne(re,ne(At,0))))[0]||At,ie=ne(Qt);t.still?D+=ie:N=ie*5,B=0,G()}function F(Q){if(T||!Q||Q.length<2)return!1;let ot=Q.at(-1),At=[0];return Q.slice(1).forEach((Qt,ie)=>At.push(At[ie]+Math.hypot(Qt.x-Q[ie].x,Qt.z-Q[ie].z))),t.still?(D=Math.atan2(-(ot.x-Q.at(-2).x),-(ot.z-Q.at(-2).z)),Tt(ot),!0):(T={path:Q,cum:At,total:At.at(-1),s:0,v:0,k:0,top:3.4+At.at(-1)*.09,to:ot,next:Q[1],now:{x:E.x,y:E.y,z:E.z},turn:!0},N=B=0,tt(),Ut(),G(),!0)}let A=Q=>{let{path:ot,cum:At}=T,Qt=Math.max(0,Math.min(ot.length-2,At.findIndex(pe=>pe>=Q)-1)),ie=we((Q-At[Qt])/(At[Qt+1]-At[Qt]||1),0,1);return{k:Qt,x:St(ot[Qt].x,ot[Qt+1].x,ie),y:0,z:St(ot[Qt].z,ot[Qt+1].z,ie)}};function nt(Q){let ot=T,At=ot.total-ot.s,Qt=A(Math.min(ot.total,ot.s+2.6)),ie=At>.4?Math.atan2(-(Qt.x-ot.now.x),-(Qt.z-ot.now.z))-D:0,pe=Math.atan2(Math.sin(ie),Math.cos(ie));ot.turn&&(D+=pe*(1-Math.exp(-Q*3.2))),ot.v=Math.min(ot.top,ot.v+5*Q,Math.sqrt(9*At)+.2,ot.turn?.3+ot.top*Math.max(0,Math.cos(Math.min(Math.abs(pe),1.57))):ot.top),ot.s=Math.min(ot.total,ot.s+ot.v*Q);let re=A(ot.s);if(ot.now=re,ot.s>=ot.total)return Tt(ot.to);re.k!==ot.k&&(ot.k=re.k,E=ot.path[re.k],ot.next=ot.path[re.k+1],v.near(ot.next),ft(26)?ct():tt())}function Tt(Q){if(E=Q,T=null,v.near(E),ft(11)?ct():tt(),z!==null){let ot=Math.atan2(Math.sin(z-D),Math.cos(z-D));t.still?D+=ot:N=ot*5,z=null}Ut(),ht(),G(),e.move?.(Xt())}function Mt(Q,ot){if(T)return!1;let At=i.clientWidth,Qt=i.clientHeight,ie=W(Q/At*2-1,1-ot/Qt*2,.5).unproject(r).sub(r.position).normalize(),pe=ie.y<-.02?a*Math.hypot(ie.x,ie.z)/-ie.y:1/0,re=Math.atan2(-ie.x,-ie.z),de={x:E.x-Math.sin(re)*pe,z:E.z-Math.cos(re)*pe},De=(Ne,ce)=>Math.hypot(Ne.x-ce.x,Ne.z-ce.z),Ge=J(E).map((Ne,ce)=>{let C=S[ce]?.[0];if(!C?.visible)return{miss:9};let Y=C.position.clone().project(r);return{s:Ne,miss:Math.min(Y.z<1?Math.hypot((Y.x+1)/2*At-Q,(1-Y.y)/2*Qt-ot)/46:9,pe<9?De(de,C.position)/.95:9)}}).sort((Ne,ce)=>Ne.miss-ce.miss)[0];if(Ge?.miss<1)return mt(Ge.s);if(!s){let Ne=pe<9&&J(E).map(ce=>({s:ce,miss:De(de,ce)})).sort((ce,C)=>ce.miss-C.miss)[0];return!!Ne&&Ne.miss<2.2&&mt(Ne.s)}if(pe>22||t.houses.some(Ne=>wy(Ne.ring,[E.x,-E.z],[de.x,-de.z])))return!1;let $e=s.roads.filter(Ne=>Ne.walk!==!1).map(Ne=>({half:Ne.wide/2,gap:by(Ne.line,de.x,-de.z)-Ne.wide/2})).sort((Ne,ce)=>Ne.gap-ce.gap)[0];if(!$e||$e.gap>.6)return!1;let[rn,{d:Mn}]=[...s.route(E,null,45)].sort((Ne,ce)=>De(Ne[0],de)-De(ce[0],de))[0];return rn===E?pe>1.5&&xt(re-D,.5):De(rn,de)<4.6+$e.half&&Mn<pe*1.6+8&&F(s.route(E,rn))}function Ot({ring:Q,at:ot}){let At=Q?s.stop(Q):(([Qt,ie])=>{let pe=[...I].sort((de,De)=>Math.hypot(de.x-Qt,de.z+ie)-Math.hypot(De.x-Qt,De.z+ie))[0],re=pe.links.map(de=>({q:de,d:Math.abs(Bt(pe,de))})).sort((de,De)=>de.d-De.d)[0]?.q;return{spot:pe,yaw:re?Math.atan2(-(re.x-pe.x),-(re.z-pe.z)):D}})(ot);return T=z=null,N=B=0,D=At.yaw,L=rt(),R=1,Tt(At.spot),Xt()}let Bt=(Q,ot)=>{let At=Math.atan2(-(ot.x-Q.x),-(ot.z-Q.z))-D;return Math.atan2(Math.sin(At),Math.cos(At))};function mt(Q){return T||!Q?!1:s?F([E,Q]):(T={from:E,to:Q,t:0,now:{x:E.x,y:E.y,z:E.z},long:t.still?.001:.55+Math.hypot(Q.x-E.x,Q.z-E.z)*.16},tt(),Ut(),G(),!0)}function xt(Q=0,ot=.95){let At=D+Q,Qt=pe=>{let re=Math.atan2(-(pe.x-E.x),-(pe.z-E.z))-At;return Math.abs(Math.atan2(Math.sin(re),Math.cos(re)))},ie=J(E).sort((pe,re)=>Qt(pe)-Qt(re))[0];return!!ie&&Qt(ie)<ot&&mt(ie)}let It=new Map,X=0,_t=0,ut=null,Pt=[],Lt=[0,0],Nt=()=>r.fov*Math.PI/180/(i.clientHeight||1),se=Q=>{i.setPointerCapture?.(Q.pointerId),It.set(Q.pointerId,[Q.clientX,Q.clientY]),It.size===1?(X=0,_t=performance.now(),Pt=[],Lt=[Q.clientX,Q.clientY]):X=99,N=B=0,ut=null},Se=Q=>{let ot=It.get(Q.pointerId);if(!ot)return;if(It.set(Q.pointerId,[Q.clientX,Q.clientY]),It.size===2){let[ie,pe]=[...It.values()],re=Math.hypot(ie[0]-pe[0],ie[1]-pe[1]);ut?R=we(ut.zoom*re/ut.l,.85,3):ut={l:re,zoom:R},G();return}let At=Q.clientX-ot[0],Qt=Q.clientY-ot[1];X=Math.max(X,Math.hypot(Q.clientX-Lt[0],Q.clientY-Lt[1])),T?.path&&X>14&&(T.turn=!1),D+=At*Nt(),L=we(L+Qt*Nt(),-1.35,1.35),Pt.push([performance.now(),At*Nt(),Qt*Nt()]),Pt=Pt.filter(ie=>performance.now()-ie[0]<90),G()},Ct=Q=>{if(It.delete(Q.pointerId)&&(ut=null,!(It.size||Q.type==="pointercancel"))){if(X<14){let ot=i.getBoundingClientRect();performance.now()-_t<700&&Mt(Q.clientX-ot.left,Q.clientY-ot.top);return}if(Pt.length>1){let ot=Math.max(.02,(performance.now()-Pt[0][0])/1e3);N=we(Pt.reduce((At,Qt)=>At+Qt[1],0)/ot,-6,6),B=we(Pt.reduce((At,Qt)=>At+Qt[2],0)/ot,-4,4),t.still&&(N=B=0),G()}}},he=Q=>{Q.preventDefault(),R=we(R*Math.exp(-Q.deltaY*.0012),.85,3),G()},Me=Q=>{Q.preventDefault(),e.lost?.()};i.addEventListener("pointerdown",se),i.addEventListener("pointermove",Se),i.addEventListener("pointerup",Ct),i.addEventListener("pointercancel",Ct),i.addEventListener("wheel",he,{passive:!1}),i.addEventListener("webglcontextlost",Me);let Ht=new ResizeObserver(oe);Ht.observe(i);let Ue=s&&(t.visit?.ring?s.stop(t.visit.ring):null),[tn,gi]=t.start||t.visit?.at||[0,0],fr=Q=>Math.hypot(Q.x-tn,Q.z+gi),ns=(Q=>Q.sort((ot,At)=>fr(ot)-fr(At))[0]);if(E=Ue?Ue.spot:j||s?ns([...I]):ns(I.filter(Q=>Q.within))||ns([...I]),!E)throw Error("\u7ACB\u3066\u308B\u5834\u6240\u304C\u3042\u308A\u307E\u305B\u3093");let tl=[Z.a,Z.a+Math.PI].map(Q=>[Math.cos(Q),Math.sin(Q)]),Na=(s?[]:t.houses).map(Q=>[Q.ring.reduce((ot,At)=>ot+At[0],0)/Q.ring.length,Q.ring.reduce((ot,At)=>ot+At[1],0)/Q.ring.length]),bs=tl.sort((Q,ot)=>{let At=Qt=>Na.reduce((ie,pe)=>ie+(pe[0]*Qt[0]+pe[1]*Qt[1])/Math.hypot(...pe,1),0);return At(ot)-At(Q)})[0];if(D=t.yaw??Ue?.yaw??Math.atan2(-bs[0],bs[1])+.12,j&&!t.start){let Q=j(bs);E=Q.spot,D=Q.yaw}return L=t.pitch??(i.clientWidth>i.clientHeight?Math.min(0,rt(t.stage)):rt(t.stage)),oe(),$(),e.turn?.(Xt()),{step:xt,where:Xt,back:Jt,redraw:G,visit:Ot,aside(Q){return mt(bt(Q))},renew(Q,ot){t.site.plots[Q]=ot,P!==t.stage?(P=t.stage,$()):(v.renew(Q,ot,E),ct()),G()},reach({ring:Q}){if(T)return!1;let ot=s.stop(Q),At=s.route(E,ot.spot,75);return At?(z=ot.yaw,At.length>1?F(At):(Tt(E),!0)):!!Ot({ring:Q})},put(Q,ot){E={x:Q,z:-ot,y:0,within:!1,links:[]},T=null,v.near(E),ct(),G()},grab(Q){se(Q),X=99},busy:()=>!!T,roads:s?.roads,box:s?Z:null,look(Q,ot,At=R){D=Q,L=ot,R=At,N=B=0,G()},point(Q,ot,At=2){let Qt=W(Q,At,-ot).project(r);return{x:(Qt.x+1)/2*i.clientWidth,y:(1-Qt.y)/2*i.clientHeight,seen:Qt.z<1&&Math.abs(Qt.x)<1&&Math.abs(Qt.y)<1}},turn(Q){t.still?D+=Q:N+=Q*5,G()},stand(Q,ot){return E=q?.[Q]?.[ot]||I[Q]||E,T=null,tt(),Ut(),G(),Xt()},size:()=>({grid:q?q.map(Q=>Q.map(ot=>ot?ot.within?2:1:0)):I.map(Q=>[Q.x,-Q.z,Q.within?2:1,Q.links.map(ot=>I.indexOf(ot))]),here:I.indexOf(E),far:yt(),info:n.info.render,drawn:[...m],pets:f.map(Q=>Q.size()),memory:n.info.memory,quality:w}),stage(Q){Q!==P&&(P=Q,$(),G())},update(Q){t.state=Q,P=t.stage,$(),G()},close(){b=!1,clearTimeout(k),clearTimeout(x),clearTimeout(g),cancelAnimationFrame(M),Ht.disconnect(),n.dispose(),n.forceContextLoss()}}}return jd(Ay);})();
