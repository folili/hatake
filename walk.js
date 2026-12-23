/* three.js (c) 2010-2026 three.js authors, MIT License. 元のコードは walk/walk.mjs。node walk/build.cjs で作る。 */
var HatakeWalk=(()=>{var al=Object.defineProperty;var np=Object.getOwnPropertyDescriptor;var ip=Object.getOwnPropertyNames;var sp=Object.prototype.hasOwnProperty;var ol=(i,t)=>{for(var e in t)al(i,e,{get:t[e],enumerable:!0})},rp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of ip(t))!sp.call(i,s)&&s!==e&&al(i,s,{get:()=>t[s],enumerable:!(n=np(t,s))||n.enumerable});return i};var ap=i=>rp(al({},"__esModule",{value:!0}),i);var OM={};ol(OM,{open:()=>UM});var Gu=0,Wl=1,Hu=2;var ps=1,Wu=2,Ks=3,Zi=0,Pn=1,be=2,ms=0,Qs=1,Xl=2,ql=3,Yl=4,Xu=5;var gs=100,qu=101,Yu=102,Zu=103,Ju=104,$u=200,Ku=201,Qu=202,ju=203,Zl=204,Jl=205,tf=206,ef=207,nf=208,sf=209,rf=210,af=211,of=212,cf=213,lf=214,po=0,mo=1,go=2,Vs=3,xo=4,_o=5,Mo=6,yo=7,na=0,hf=1,uf=2,yi=0,$l=1,Kl=2,Ql=3,jl=4,th=5,eh=6,ia=7;var nh=300,xs=301,js=302,jo=303,tc=304,Gs=1e3,mi=1001,vo=1002,un=1003,ff=1004;var sa=1005;var pn=1006,ec=1007;var ci=1008;var Fn=1009,ih=1010,sh=1011,tr=1012,nc=1013,li=1014,Qn=1015,hi=1016,ic=1017,sc=1018,_s=1020,rh=35902,ah=35899,oh=1021,ch=1022,Xn=1023,Li=1026,Ni=1027,rc=1028,ac=1029,Ji=1030,oc=1031;var cc=1033,ra=33776,aa=33777,oa=33778,ca=33779,lc=35840,hc=35841,uc=35842,fc=35843,dc=36196,pc=37492,mc=37496,gc=37488,xc=37489,la=37490,_c=37491,Mc=37808,yc=37809,vc=37810,Sc=37811,bc=37812,wc=37813,Ec=37814,Tc=37815,Ac=37816,Rc=37817,Cc=37818,Ic=37819,Pc=37820,Lc=37821,Dc=36492,Nc=36494,Uc=36495,Oc=36283,Fc=36284,ha=36285,Bc=36286;var Tr=2300,So=2301,uo=2302,Nl=2303,Ul=2400,Ol=2401,Fl=2402;var df=3200;var ua=0,pf=1,Ui="",An="srgb",Ar="srgb-linear",Rr="linear",Ve="srgb";var fo=7680;var lh=7682;var hh=514;var mf=519,gf=512,xf=513,_f=514,uh=515,Mf=516,yf=517,fh=518,dh=519,vf=35044;var ph="300 es",$n=2e3,Hs=2001;function op(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){let i=Cr("canvas");return i.style.display="block",i}var au={},Ws=null;function mh(...i){let t="THREE."+i.shift();Ws?Ws("log",t,...i):console.log(t,...i)}function bf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function pe(...i){i=bf(i);let t="THREE."+i.shift();if(Ws)Ws("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function _e(...i){i=bf(i);let t="THREE."+i.shift();if(Ws)Ws("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function br(...i){let t=i.join(" ");t in au||(au[t]=!0,pe(...i))}function wf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ef={[po]:po,[go]:Mo,[xo]:xo,[Vs]:_o,[mo]:mo,[Mo]:go,[yo]:yo,[_o]:Vs},gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cl=Math.PI/180,bo=180/Math.PI;function er(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function De(i,t,e){return Math.max(t,Math.min(e,i))}function lp(i,t){return(i%t+t)%t}function ll(i,t,e){return(1-e)*i+e*t}function Tf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hp(i,t){if(t.constructor===Float32Array)return i;let e=gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function up(i,t){if(t.constructor===Float32Array)return i;let e=gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Sh=class Sh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sh.prototype.isVector2=!0;var ee=Sh,Cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||c!==f||l!==p||h!==m){let d=c*f+l*p+h*m+u*x;d<0&&(f=-f,p=-p,m=-m,x=-x,d=-d);let g=1-o;if(d<.9995){let _=Math.acos(d),v=Math.sin(_);g=Math.sin(g*_)/v,o=Math.sin(o*_)/v,c=c*g+f*o,l=l*g+p*o,h=h*g+m*o,u=u*g+x*o}else{c=c*g+f*o,l=l*g+p*o,h=h*g+m*o,u=u*g+x*o;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*u+c*p-l*f,t[e+1]=c*m+h*f+l*u-o*p,t[e+2]=l*m+h*p+o*f-c*u,t[e+3]=h*m-o*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),p=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*p*m,this._y=l*p*u-f*h*m,this._z=l*h*m+f*p*u,this._w=l*h*u-f*p*m;break;case"YXZ":this._x=f*h*u+l*p*m,this._y=l*p*u-f*h*m,this._z=l*h*m-f*p*u,this._w=l*h*u+f*p*m;break;case"ZXY":this._x=f*h*u-l*p*m,this._y=l*p*u+f*h*m,this._z=l*h*m+f*p*u,this._w=l*h*u-f*p*m;break;case"ZYX":this._x=f*h*u-l*p*m,this._y=l*p*u+f*h*m,this._z=l*h*m-f*p*u,this._w=l*h*u+f*p*m;break;case"YZX":this._x=f*h*u+l*p*m,this._y=l*p*u+f*h*m,this._z=l*h*m-f*p*u,this._w=l*h*u-f*p*m;break;case"XZY":this._x=f*h*u-l*p*m,this._y=l*p*u-f*h*m,this._z=l*h*m+f*p*u,this._w=l*h*u+f*p*m;break;default:pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bh=class bh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hl.copy(this).projectOnVector(t),this.sub(hl)}reflect(t){return this.sub(hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bh.prototype.isVector3=!0;var st=bh,hl=new st,ou=new Cn,wh=class wh{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],m=n[8],x=s[0],d=s[3],g=s[6],_=s[1],v=s[4],M=s[7],S=s[2],b=s[5],y=s[8];return r[0]=a*x+o*_+c*S,r[3]=a*d+o*v+c*b,r[6]=a*g+o*M+c*y,r[1]=l*x+h*_+u*S,r[4]=l*d+h*v+u*b,r[7]=l*g+h*M+u*y,r[2]=f*x+p*_+m*S,r[5]=f*d+p*v+m*b,r[8]=f*g+p*M+m*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,p=l*r-a*c,m=e*u+n*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return br("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ul.makeScale(t,e)),this}rotate(t){return br("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ul.makeRotation(-t)),this}translate(t,e){return br("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};wh.prototype.isMatrix3=!0;var ve=wh,ul=new ve,cu=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fp(){let i={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ve&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ve&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ar]:{primaries:t,whitePoint:n,transfer:Rr,toXYZ:cu,fromXYZ:lu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:t,whitePoint:n,transfer:Ve,toXYZ:cu,fromXYZ:lu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),i}var Ne=fp();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Es,wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Es===void 0&&(Es=Cr("canvas")),Es.width=t.width,Es.height=t.height;let s=Es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dp=0,Xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fl(s[a].image)):r.push(fl(s[a]))}else r=fl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(pe("Texture: Unable to serialize Texture."),{})}var pp=0,dl=new st,Nn=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=mi,s=mi,r=pn,a=ci,o=Xn,c=Fn,l=i.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=er(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){pe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gs:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gs:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=nh;Nn.DEFAULT_ANISOTROPY=1;var Eh=class Eh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],m=c[9],x=c[2],d=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+d)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,M=(p+1)/2,S=(g+1)/2,b=(h+f)/4,y=(u+x)/4,w=(m+d)/4;return v>M&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=b/n,r=y/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=y/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((d-m)*(d-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(d-m)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this.w=De(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this.w=De(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Eh.prototype.isVector4=!0;var Ze=Eh,Eo=class extends gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Nn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Eo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ir=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qo=class Qo{constructor(t,e,n,s,r,a,o,c,l,h,u,f,p,m,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,p,m,x,d)}set(t,e,n,s,r,a,o,c,l,h,u,f,p,m,x,d){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=m,g[11]=x,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),a=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,m=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+m*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=m+p*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,p=c*u,m=l*h,x=l*u;e[0]=f+x*o,e[4]=m*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,p=c*u,m=l*h,x=l*u;e[0]=f-x*o,e[4]=-a*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,p=a*u,m=o*h,x=o*u;e[0]=c*h,e[4]=m*l-p,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=p*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,p=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=x-f*u,e[8]=m*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*c,p=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=a*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mp,t,gp)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Bi.crossVectors(n,zn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Bi.crossVectors(n,zn)),Bi.normalize(),ka.crossVectors(zn,Bi),s[0]=Bi.x,s[4]=ka.x,s[8]=zn.x,s[1]=Bi.y,s[5]=ka.y,s[9]=zn.y,s[2]=Bi.z,s[6]=ka.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],m=n[2],x=n[6],d=n[10],g=n[14],_=n[3],v=n[7],M=n[11],S=n[15],b=s[0],y=s[4],w=s[8],R=s[12],E=s[1],T=s[5],L=s[9],P=s[13],A=s[2],N=s[6],O=s[10],F=s[14],k=s[3],D=s[7],U=s[11],z=s[15];return r[0]=a*b+o*E+c*A+l*k,r[4]=a*y+o*T+c*N+l*D,r[8]=a*w+o*L+c*O+l*U,r[12]=a*R+o*P+c*F+l*z,r[1]=h*b+u*E+f*A+p*k,r[5]=h*y+u*T+f*N+p*D,r[9]=h*w+u*L+f*O+p*U,r[13]=h*R+u*P+f*F+p*z,r[2]=m*b+x*E+d*A+g*k,r[6]=m*y+x*T+d*N+g*D,r[10]=m*w+x*L+d*O+g*U,r[14]=m*R+x*P+d*F+g*z,r[3]=_*b+v*E+M*A+S*k,r[7]=_*y+v*T+M*N+S*D,r[11]=_*w+v*L+M*O+S*U,r[15]=_*R+v*P+M*F+S*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],m=t[3],x=t[7],d=t[11],g=t[15],_=c*p-l*f,v=o*p-l*u,M=o*f-c*u,S=a*p-l*h,b=a*f-c*h,y=a*u-o*h;return e*(x*_-d*v+g*M)-n*(m*_-d*S+g*b)+s*(m*v-x*S+g*y)-r*(m*M-x*b+d*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],m=t[12],x=t[13],d=t[14],g=t[15],_=e*o-n*a,v=e*c-s*a,M=e*l-r*a,S=n*c-s*o,b=n*l-r*o,y=s*l-r*c,w=h*x-u*m,R=h*d-f*m,E=h*g-p*m,T=u*d-f*x,L=u*g-p*x,P=f*g-p*d,A=_*P-v*L+M*T+S*E-b*R+y*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/A;return t[0]=(o*P-c*L+l*T)*N,t[1]=(s*L-n*P-r*T)*N,t[2]=(x*y-d*b+g*S)*N,t[3]=(f*b-u*y-p*S)*N,t[4]=(c*E-a*P-l*R)*N,t[5]=(e*P-s*E+r*R)*N,t[6]=(d*M-m*y-g*v)*N,t[7]=(h*y-f*M+p*v)*N,t[8]=(a*L-o*E+l*w)*N,t[9]=(n*E-e*L-r*w)*N,t[10]=(m*b-x*M+g*_)*N,t[11]=(u*M-h*b-p*_)*N,t[12]=(o*R-a*T-c*w)*N,t[13]=(e*T-n*R+s*w)*N,t[14]=(x*v-m*S-d*_)*N,t[15]=(h*S-u*v+f*_)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,p=r*h,m=r*u,x=a*h,d=a*u,g=o*u,_=c*l,v=c*h,M=c*u,S=n.x,b=n.y,y=n.z;return s[0]=(1-(x+g))*S,s[1]=(p+M)*S,s[2]=(m-v)*S,s[3]=0,s[4]=(p-M)*b,s[5]=(1-(f+g))*b,s[6]=(d+_)*b,s[7]=0,s[8]=(m+v)*y,s[9]=(d-_)*y,s[10]=(1-(f+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ts.set(s[0],s[1],s[2]).length(),o=Ts.set(s[4],s[5],s[6]).length(),c=Ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ni.copy(this);let l=1/a,h=1/o,u=1/c;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,e.setFromRotationMatrix(ni),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=$n,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===$n)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Hs)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=$n,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===$n)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Hs)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Qo.prototype.isMatrix4=!0;var Pe=Qo,Ts=new st,ni=new Pe,mp=new st(0,0,0),gp=new st(1,1,1),Bi=new st,ka=new st,zn=new st,hu=new Pe,uu=new Cn,Un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-De(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(De(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uu.setFromEuler(this),this.setFromQuaternion(uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xp=0,fu=new st,As=new Cn,Ti=new Pe,Va=new st,mr=new st,_p=new st,Mp=new Cn,du=new st(1,0,0),pu=new st(0,1,0),mu=new st(0,0,1),gu={type:"added"},yp={type:"removed"},Rs={type:"childadded",child:null},pl={type:"childremoved",child:null},mn=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new st,e=new Un,n=new Cn,s=new st(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new ve}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(du,t)}rotateY(t){return this.rotateOnAxis(pu,t)}rotateZ(t){return this.rotateOnAxis(mu,t)}translateOnAxis(t,e){return fu.copy(t).applyQuaternion(this.quaternion),this.position.add(fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(du,t)}translateY(t){return this.translateOnAxis(pu,t)}translateZ(t){return this.translateOnAxis(mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Va.copy(t):Va.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(mr,Va,this.up):Ti.lookAt(Va,mr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),As.setFromRotationMatrix(Ti),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(_e("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):_e("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yp),pl.child=t,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,_p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mn.DEFAULT_UP=new st(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hn=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},vp={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,n),g=this._getHandJoint(l,x);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&f>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new hn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function ml(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ne.workingColorSpace){if(t=lp(t,1),e=De(e,0,1),n=De(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ml(a,r,t+1/3),this.g=ml(a,r,t),this.b=ml(a,r,t-1/3)}return Ne.colorSpaceToWorking(this,s),this}setStyle(t,e=An){function n(r){r!==void 0&&parseFloat(r)<1&&pe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:pe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);pe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){let n=Af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):pe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return Ne.workingToColorSpace(yn.copy(this),t),Math.round(De(yn.r*255,0,255))*65536+Math.round(De(yn.g*255,0,255))*256+Math.round(De(yn.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(yn.copy(this),e);let n=yn.r,s=yn.g,r=yn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=An){Ne.workingToColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,s=yn.b;return t!==An?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Ga);let n=ll(zi.h,Ga.h,e),s=ll(zi.s,Ga.s,e),r=ll(zi.l,Ga.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new pt;pt.NAMES=Af;var Lr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Dr=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ii=new st,Ai=new st,gl=new st,Ri=new st,Cs=new st,Is=new st,xu=new st,xl=new st,_l=new st,Ml=new st,yl=new Ze,vl=new Ze,Sl=new Ze,Hi=class i{constructor(t=new st,e=new st,n=new st){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ii.subVectors(t,e),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ii.subVectors(s,e),Ai.subVectors(n,e),gl.subVectors(t,e);let a=ii.dot(ii),o=ii.dot(Ai),c=ii.dot(gl),l=Ai.dot(Ai),h=Ai.dot(gl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(a,Ri.y),c.addScaledVector(o,Ri.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return yl.setScalar(0),vl.setScalar(0),Sl.setScalar(0),yl.fromBufferAttribute(t,e),vl.fromBufferAttribute(t,n),Sl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(yl,r.x),a.addScaledVector(vl,r.y),a.addScaledVector(Sl,r.z),a}static isFrontFacing(t,e,n,s){return ii.subVectors(n,e),Ai.subVectors(t,e),ii.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ii.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Cs.subVectors(s,n),Is.subVectors(r,n),xl.subVectors(t,n);let c=Cs.dot(xl),l=Is.dot(xl);if(c<=0&&l<=0)return e.copy(n);_l.subVectors(t,s);let h=Cs.dot(_l),u=Is.dot(_l);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Cs,a);Ml.subVectors(t,r);let p=Cs.dot(Ml),m=Is.dot(Ml);if(m>=0&&p<=m)return e.copy(r);let x=p*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Is,o);let d=h*m-p*u;if(d<=0&&u-h>=0&&p-m>=0)return xu.subVectors(r,s),o=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(xu,o);let g=1/(d+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(Cs,a).addScaledVector(Is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xi=class{constructor(t=new st(1/0,1/0,1/0),e=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,si):si.fromBufferAttribute(r,a),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(t.matrixWorld),this.union(Ha)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gr),Wa.subVectors(this.max,gr),Ps.subVectors(t.a,gr),Ls.subVectors(t.b,gr),Ds.subVectors(t.c,gr),ki.subVectors(Ls,Ps),Vi.subVectors(Ds,Ls),ss.subVectors(Ps,Ds);let e=[0,-ki.z,ki.y,0,-Vi.z,Vi.y,0,-ss.z,ss.y,ki.z,0,-ki.x,Vi.z,0,-Vi.x,ss.z,0,-ss.x,-ki.y,ki.x,0,-Vi.y,Vi.x,0,-ss.y,ss.x,0];return!bl(e,Ps,Ls,Ds,Wa)||(e=[1,0,0,0,1,0,0,0,1],!bl(e,Ps,Ls,Ds,Wa))?!1:(Xa.crossVectors(ki,Vi),e=[Xa.x,Xa.y,Xa.z],bl(e,Ps,Ls,Ds,Wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new st,new st,new st,new st,new st,new st,new st,new st],si=new st,Ha=new xi,Ps=new st,Ls=new st,Ds=new st,ki=new st,Vi=new st,ss=new st,gr=new st,Wa=new st,Xa=new st,rs=new st;function bl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rs.fromArray(i,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),c=t.dot(rs),l=e.dot(rs),h=n.dot(rs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var en=new st,qa=new ee,Sp=0,He=class extends gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vf,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=t!==void 0?gh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qa.fromBufferAttribute(this,e),qa.applyMatrix3(t),this.setXY(e,qa.x,qa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):up(t,this.array)}};var Nr=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ur=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var nn=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},bp=new xi,xr=new st,wl=new st,ai=class{constructor(t=new st,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(wl)),this.expandByPoint(xr.copy(t.center).sub(wl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wp=0,Jn=new Pe,El=new mn,Ns=new st,kn=new xi,_r=new xi,ln=new st,Je=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(op(t)?Ur:Nr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ve().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return El.lookAt(t),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new st,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];_r.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(kn.min,_r.min),kn.expandByPoint(ln),ln.addVectors(kn.max,_r.max),kn.expandByPoint(ln)):(kn.expandByPoint(_r.min),kn.expandByPoint(_r.max))}kn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ln));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ln.fromBufferAttribute(o,l),c&&(Ns.fromBufferAttribute(t,l),ln.add(Ns)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){_e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new st,c[R]=new st;let h=new st,u=new st,f=new st,p=new ee,m=new ee,x=new ee,d=new st,g=new st;function _(R,E,T){l[R]=l[E]=l[T]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,T),p.fromBufferAttribute(r,R),m.fromBufferAttribute(r,E),x.fromBufferAttribute(r,T),u.sub(h),f.sub(h),m.sub(p),x.sub(p);let L=1/(m.x*x.y-x.x*m.y);isFinite(L)&&(d.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(L),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(L),o[R].add(d),o[E].add(d),o[T].add(d),c[R].add(g),c[E].add(g),c[T].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,E=v.length;R<E;++R){let T=v[R],L=T.start,P=T.count;for(let A=L,N=L+P;A<N;A+=3)_(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let M=new st,S=new st,b=new st,y=new st;function w(R){b.fromBufferAttribute(s,R),y.copy(b);let E=o[R];M.copy(E),M.sub(b.multiplyScalar(b.dot(E))).normalize(),S.crossVectors(y,E);let L=S.dot(c[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,L)}for(let R=0,E=n.count;R<E;++R)l[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new st,r=new st,a=new st,o=new st,c=new st,l=new st,h=new st,u=new st;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),x=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,d),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,d),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),p=0,m=0;for(let x=0,d=c.length;x<d;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let g=0;g<h;g++)f[m++]=l[p++]}return new He(f,h,u)}if(this.index===null)return pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Tl=new st,Ep=new st,Tp=new ve,ri=class{constructor(t=new st(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Tl.subVectors(n,e).cross(Ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Tl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Tp.getNormalMatrix(t),s=this.coplanarPoint(Tl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ap=0,_i=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=er(),this.name="",this.type="Material",this.blending=Qs,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zl,this.blendDst=Jl,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fo,this.stencilZFail=fo,this.stencilZPass=fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){pe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ee().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ii=new st,Al=new st,Ya=new st,Za=new st,Or=class{constructor(t=new st,e=new st(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Al.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),Za.copy(this.origin).sub(Al);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ya),o=Za.dot(this.direction),c=-Za.dot(Ya),l=Za.lengthSq(),h=Math.abs(1-a*a),u,f,p,m;if(h>0)if(u=a*c-o,f=a*o-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,p=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Al).addScaledVector(Ya,f),p}intersectSphere(t,e){if(t.radius<0)return null;Ii.subVectors(t.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,p=t.z-a.z,m=e.x-a.x,x=e.y-a.y,d=e.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,M=Math.abs(c),S=Math.abs(l),b=Math.abs(h),y,w,R,E,T,L,P,A,N,O,F,k;if(M>=S&&M>=b?(R=c,L=u,N=m,k=g,c>=0?(y=l,w=h,E=f,T=p,P=x,A=d,O=_,F=v):(y=h,w=l,E=p,T=f,P=d,A=x,O=v,F=_)):S>=b?(R=l,L=f,N=x,k=_,l>=0?(y=h,w=c,E=p,T=u,P=d,A=m,O=v,F=g):(y=c,w=h,E=u,T=p,P=m,A=d,O=g,F=v)):(R=h,L=p,N=d,k=v,h>=0?(y=c,w=l,E=u,T=f,P=m,A=x,O=g,F=_):(y=l,w=c,E=f,T=u,P=x,A=m,O=_,F=g)),R===0)return null;let D=y/R,U=w/R,z=1/R,G=E-D*L,K=T-U*L,V=P-D*N,H=A-U*N,nt=O-D*k,at=F-U*k,Y=nt*H-at*V,tt=G*at-K*nt,it=V*K-H*G;if(s){if(Y<0||tt<0||it<0)return null}else if((Y<0||tt<0||it<0)&&(Y>0||tt>0||it>0))return null;let et=Y+tt+it;if(et===0)return null;let gt=z*(Y*L+tt*N+it*k);return(et>0?gt<0:gt>0)?null:this.at(gt/et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gn=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_u=new Pe,as=new Or,Ja=new ai,Mu=new st,$a=new st,Ka=new st,Qa=new st,Rl=new st,ja=new st,yu=new st,to=new st,de=class extends mn{constructor(t=new Je,e=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ja.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Rl.fromBufferAttribute(u,t),a?ja.addScaledVector(Rl,h):ja.addScaledVector(Rl.sub(e),h))}e.add(ja)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(Ja.containsPoint(as.origin)===!1&&(as.intersectSphere(Ja,Mu)===null||as.origin.distanceToSquared(Mu)>(t.far-t.near)**2))&&(_u.copy(r).invert(),as.copy(t.ray).applyMatrix4(_u),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let d=f[m],g=a[d.materialIndex],_=Math.max(d.start,p.start),v=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let M=_,S=v;M<S;M+=3){let b=o.getX(M),y=o.getX(M+1),w=o.getX(M+2);s=eo(this,g,t,n,l,h,u,b,y,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let d=m,g=x;d<g;d+=3){let _=o.getX(d),v=o.getX(d+1),M=o.getX(d+2);s=eo(this,a,t,n,l,h,u,_,v,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let d=f[m],g=a[d.materialIndex],_=Math.max(d.start,p.start),v=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let M=_,S=v;M<S;M+=3){let b=M,y=M+1,w=M+2;s=eo(this,g,t,n,l,h,u,b,y,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let d=m,g=x;d<g;d+=3){let _=d,v=d+1,M=d+2;s=eo(this,a,t,n,l,h,u,_,v,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Rp(i,t,e,n,s,r,a,o){let c;if(t.side===Pn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Zi,o),c===null)return null;to.copy(o),to.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(to);return l<e.near||l>e.far?null:{distance:l,point:to.clone(),object:i}}function eo(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,$a),i.getVertexPosition(c,Ka),i.getVertexPosition(l,Qa);let h=Rp(i,t,e,n,$a,Ka,Qa,yu);if(h){let u=new st;Hi.getBarycoord(yu,$a,Ka,Qa,u),s&&(h.uv=Hi.getInterpolatedAttribute(s,o,c,l,u,new ee)),r&&(h.uv1=Hi.getInterpolatedAttribute(r,o,c,l,u,new ee)),a&&(h.normal=Hi.getInterpolatedAttribute(a,o,c,l,u,new st),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new st,materialIndex:0};Hi.getNormal($a,Ka,Qa,f.normal),h.face=f,h.barycoord=u}return h}var cs=class extends Nn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=un,h=un,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ls=class extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Us=new Pe,vu=new Pe,no=[],Su=new xi,Cp=new Pe,Mr=new de,yr=new ai,hs=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),Su.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(Su)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),yr.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),t.ray.intersectsSphere(yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),vu.multiplyMatrices(n,Us),Mr.matrixWorld=vu,Mr.raycast(t,no);for(let a=0,o=no.length;a<o;a++){let c=no[a];c.instanceId=r,c.object=this,e.push(c)}no.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cs(new Float32Array(s*this.count),s,this.count,rc,Qn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},os=new ai,Ip=new ee(.5,.5),io=new st,Mi=class{constructor(t=new ri,e=new ri,n=new ri,s=new ri,r=new ri,a=new ri){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],p=r[7],m=r[8],x=r[9],d=r[10],g=r[11],_=r[12],v=r[13],M=r[14],S=r[15];if(s[0].setComponents(l-a,p-h,g-m,S-_).normalize(),s[1].setComponents(l+a,p+h,g+m,S+_).normalize(),s[2].setComponents(l+o,p+u,g+x,S+v).normalize(),s[3].setComponents(l-o,p-u,g-x,S-v).normalize(),n)s[4].setComponents(c,f,d,M).normalize(),s[5].setComponents(l-c,p-f,g-d,S-M).normalize();else if(s[4].setComponents(l-c,p-f,g-d,S-M).normalize(),e===$n)s[5].setComponents(l+c,p+f,g+d,S+M).normalize();else if(e===Hs)s[5].setComponents(c,f,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);let e=Ip.distanceTo(t.center);return os.radius=.7071067811865476+e,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(io.x=s.normal.x>0?t.max.x:t.min.x,io.y=s.normal.y>0?t.max.y:t.min.y,io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new Pe,Ao=class i{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Mi),n[s].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Mi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Kn=class extends _i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ro=new st,Co=new st,wu=new Pe,vr=new Or,so=new ai,Cl=new st,Eu=new st,Io=class extends mn{constructor(t=new Je,e=new Kn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ro.fromBufferAttribute(e,s-1),Co.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ro.distanceTo(Co);t.setAttribute("lineDistance",new nn(n,1))}else pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(s),so.radius+=r,t.ray.intersectsSphere(so)===!1)return;wu.copy(s).invert(),vr.copy(t.ray).applyMatrix4(wu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=p,d=m-1;x<d;x+=l){let g=h.getX(x),_=h.getX(x+1),v=ro(this,t,vr,c,g,_,x);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(m-1),d=h.getX(p),g=ro(this,t,vr,c,x,d,m-1);g&&e.push(g)}}else{let p=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=p,d=m-1;x<d;x+=l){let g=ro(this,t,vr,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=ro(this,t,vr,c,m-1,p,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ro(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ro.fromBufferAttribute(o,s),Co.fromBufferAttribute(o,r),e.distanceSqToSegment(Ro,Co,Cl,Eu)>n)return;Cl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Cl);if(!(l<t.near||l>t.far))return{distance:l,point:Eu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Tu=new st,Au=new st,oi=class extends Io{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Tu.fromBufferAttribute(e,s),Au.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Tu.distanceTo(Au);t.setAttribute("lineDistance",new nn(n,1))}else pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Fr=class extends Nn{constructor(t=[],e=xs,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Di=class extends Nn{constructor(t,e,n=li,s,r,a,o=un,c=un,l,h=Li,u=1){if(h!==Li&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Br=class extends Di{constructor(t,e=li,n=xs,s,r,a=un,o=un,c,l=Li){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},zr=class extends Nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ys=class i extends Je{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new nn(l,3)),this.setAttribute("normal",new nn(h,3)),this.setAttribute("uv",new nn(u,2));function m(x,d,g,_,v,M,S,b,y,w,R){let E=M/y,T=S/w,L=M/2,P=S/2,A=b/2,N=y+1,O=w+1,F=0,k=0,D=new st;for(let U=0;U<O;U++){let z=U*T-P;for(let G=0;G<N;G++){let K=G*E-L;D[x]=K*_,D[d]=z*v,D[g]=A,l.push(D.x,D.y,D.z),D[x]=0,D[d]=0,D[g]=b>0?1:-1,h.push(D.x,D.y,D.z),u.push(G/y),u.push(1-U/w),F+=1}}for(let U=0;U<w;U++)for(let z=0;z<y;z++){let G=f+z+N*U,K=f+z+N*(U+1),V=f+(z+1)+N*(U+1),H=f+(z+1)+N*U;c.push(G,K,H),c.push(K,V,H),k+=6}o.addGroup(p,k,R),p+=k,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ee:new st);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new st,s=[],r=[],a=[],o=new st,c=new Pe;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new st)}r[0]=new st,a[0]=new st;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(De(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(De(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Zs=class extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ee){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Po=class extends Zs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Ru=new st,Cu=new st,Il=new xh,Pl=new xh,Ll=new xh,Lo=class extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new st){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Cu.subVectors(s[0],s[1]).add(s[0]),l=Cu);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ru.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ru),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),d=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),m<1e-4&&(m=x),d<1e-4&&(d=x),Il.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,d),Pl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,d),Ll.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,d)}else this.curveType==="catmullrom"&&(Il.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Pl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ll.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Il.calc(c),Pl.calc(c),Ll.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Iu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Pp(i,t){let e=1-i;return e*e*t}function Lp(i,t){return 2*(1-i)*i*t}function Dp(i,t){return i*i*t}function wr(i,t,e,n){return Pp(i,t)+Lp(i,e)+Dp(i,n)}function Np(i,t){let e=1-i;return e*e*e*t}function Up(i,t){let e=1-i;return 3*e*e*i*t}function Op(i,t){return 3*(1-i)*i*i*t}function Fp(i,t){return i*i*i*t}function Er(i,t,e,n,s){return Np(i,t)+Up(i,e)+Op(i,n)+Fp(i,s)}var kr=class extends Hn{constructor(t=new ee,e=new ee,n=new ee,s=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ee){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Er(t,s.x,r.x,a.x,o.x),Er(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Do=class extends Hn{constructor(t=new st,e=new st,n=new st,s=new st){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Er(t,s.x,r.x,a.x,o.x),Er(t,s.y,r.y,a.y,o.y),Er(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vr=class extends Hn{constructor(t=new ee,e=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ee){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ee){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends Hn{constructor(t=new st,e=new st){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends Hn{constructor(t=new ee,e=new ee,n=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ee){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(wr(t,s.x,r.x,a.x),wr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends Hn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(wr(t,s.x,r.x,a.x),wr(t,s.y,r.y,a.y),wr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hr=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ee){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Iu(o,c.x,l.x,h.x,u.x),Iu(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ee().fromArray(s))}return this}},Pu=Object.freeze({__proto__:null,ArcCurve:Po,CatmullRomCurve3:Lo,CubicBezierCurve:kr,CubicBezierCurve3:Do,EllipseCurve:Zs,LineCurve:Vr,LineCurve3:No,QuadraticBezierCurve:Gr,QuadraticBezierCurve3:Uo,SplineCurve:Hr}),Oo=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Pu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Wr=class extends Oo{constructor(t){super(),this.type="Path",this.currentPoint=new ee,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Vr(this.currentPoint.clone(),new ee(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Gr(this.currentPoint.clone(),new ee(t,e),new ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new kr(this.currentPoint.clone(),new ee(t,e),new ee(n,s),new ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Hr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Zs(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wi=class extends Wr{constructor(t){super(t),this.uuid=er(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Wr().fromJSON(s))}return this}};function Bp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Rf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Hp(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,u=c;for(let f=e;f<s;f+=e){let p=i[f],m=i[f+1];p<o&&(o=p),m<c&&(c=m),p>h&&(h=p),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Xr(r,a,e,o,c,l,0),a}function Rf(i,t,e,n,s){let r;if(s===tm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Lu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Lu(a/n|0,i[a],i[a+1],r);return r&&Js(r,r.next)&&(Yr(r),r=r.next),r}function us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Js(e,e.next)||Qe(e.prev,e,e.next)===0)){if(Yr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Zp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?kp(i,n,s,r):zp(i)){t.push(c.i,i.i,l.i),Yr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Vp(us(i),t),Xr(i,t,e,n,s,r,2)):a===2&&Gp(i,t,e,n,s,r):Xr(us(i),t,e,n,s,r,1);break}}}function zp(i){let t=i.prev,e=i,n=i.next;if(Qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),p=Math.max(o,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=p&&Sr(s,o,r,c,a,l,m.x,m.y)&&Qe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function kp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Qe(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,p=Math.min(o,c,l),m=Math.min(h,u,f),x=Math.max(o,c,l),d=Math.max(h,u,f),g=Bl(p,m,t,e,n),_=Bl(x,d,t,e,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=g&&M&&M.z<=_;){if(v.x>=p&&v.x<=x&&v.y>=m&&v.y<=d&&v!==s&&v!==a&&Sr(o,h,c,u,l,f,v.x,v.y)&&Qe(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=p&&M.x<=x&&M.y>=m&&M.y<=d&&M!==s&&M!==a&&Sr(o,h,c,u,l,f,M.x,M.y)&&Qe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=g;){if(v.x>=p&&v.x<=x&&v.y>=m&&v.y<=d&&v!==s&&v!==a&&Sr(o,h,c,u,l,f,v.x,v.y)&&Qe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=_;){if(M.x>=p&&M.x<=x&&M.y>=m&&M.y<=d&&M!==s&&M!==a&&Sr(o,h,c,u,l,f,M.x,M.y)&&Qe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Vp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Js(n,s)&&If(n,e,e.next,s)&&qr(n,s)&&qr(s,n)&&(t.push(n.i,e.i,s.i),Yr(e),Yr(e.next),e=i=s),e=e.next}while(e!==i);return us(e)}function Gp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Kp(a,o)){let c=Pf(a,o);a=us(a,a.next),c=us(c,c.next),Xr(a,t,e,n,s,r,0),Xr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Hp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Rf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push($p(l))}s.sort(Wp);for(let r=0;r<s.length;r++)e=Xp(s[r],e);return e}function Wp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Xp(i,t){let e=qp(i,t);if(!e)return t;let n=Pf(e,i);return us(n,n.next),us(e,e.next)}function qp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Js(i,e))return e;do{if(Js(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Cf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);qr(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Yp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Yp(i,t){return Qe(i.prev,i,t.prev)<0&&Qe(t.next,i,i.next)<0}function Zp(i,t,e,n){let s=i;do s.z===0&&(s.z=Bl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jp(s)}function Jp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Bl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $p(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Cf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Sr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Cf(i,t,e,n,s,r,a,o)}function Kp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Qp(i,t)&&(qr(i,t)&&qr(t,i)&&jp(i,t)&&(Qe(i.prev,i,t.prev)||Qe(i,t.prev,t))||Js(i,t)&&Qe(i.prev,i,i.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Js(i,t){return i.x===t.x&&i.y===t.y}function If(i,t,e,n){let s=oo(Qe(i,t,e)),r=oo(Qe(i,t,n)),a=oo(Qe(e,n,i)),o=oo(Qe(e,n,t));return!!(s!==r&&a!==o||s===0&&ao(i,e,t)||r===0&&ao(i,n,t)||a===0&&ao(e,i,n)||o===0&&ao(e,t,n))}function ao(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function oo(i){return i>0?1:i<0?-1:0}function Qp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&If(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qr(i,t){return Qe(i.prev,i,i.next)<0?Qe(i,t,i.next)>=0&&Qe(i,i.prev,t)>=0:Qe(i,t,i.prev)<0||Qe(i,i.next,t)<0}function jp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Pf(i,t){let e=zl(i.i,i.x,i.y),n=zl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Lu(i,t,e,n){let s=zl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Yr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var kl=class{static triangulate(t,e,n=2){return Bp(t,e,n)}},ks=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Du(t),Nu(n,t);let a=t.length;e.forEach(Du);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Nu(n,e[c]);let o=kl.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Du(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Nu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Zr=class i extends Je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,p=[],m=[],x=[],d=[];for(let g=0;g<h;g++){let _=g*f-a;for(let v=0;v<l;v++){let M=v*u-r;m.push(M,-_,0),x.push(0,0,1),d.push(v/o),d.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let v=_+l*g,M=_+l*(g+1),S=_+1+l*(g+1),b=_+1+l*g;p.push(v,M,b),p.push(M,S,b)}this.setIndex(p),this.setAttribute("position",new nn(m,3)),this.setAttribute("normal",new nn(x,3)),this.setAttribute("uv",new nn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var fs=class i extends Je{constructor(t=new Wi([new ee(0,.5),new ee(-.5,-.5),new ee(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new nn(s,3)),this.setAttribute("normal",new nn(r,3)),this.setAttribute("uv",new nn(a,2));function l(h){let u=s.length/3,f=h.extractPoints(e),p=f.shape,m=f.holes;ks.isClockWise(p)===!1&&(p=p.reverse());for(let d=0,g=m.length;d<g;d++){let _=m[d];ks.isClockWise(_)===!0&&(m[d]=_.reverse())}let x=ks.triangulateShape(p,m);for(let d=0,g=m.length;d<g;d++){let _=m[d];p=p.concat(_)}for(let d=0,g=p.length;d<g;d++){let _=p[d];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let d=0,g=x.length;d<g;d++){let _=x[d],v=_[0]+u,M=_[1]+u,S=_[2]+u;n.push(v,M,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return em(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function em(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ds=class i extends Je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new st,f=new st,p=[],m=[],x=[],d=[];for(let g=0;g<=n;g++){let _=[],v=g/n,M=a+v*o,S=t*Math.cos(M),b=Math.sqrt(t*t-S*S),y=0;g===0&&a===0?y=.5/e:g===n&&c===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let R=w/e,E=s+R*r;u.x=-b*Math.cos(E),u.y=S,u.z=b*Math.sin(E),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),d.push(R+y,1-v),_.push(l++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let v=h[g][_+1],M=h[g][_],S=h[g+1][_],b=h[g+1][_+1];(g!==0||a>0)&&p.push(v,M,b),(g!==n-1||c<Math.PI)&&p.push(M,S,b)}this.setIndex(p),this.setAttribute("position",new nn(m,3)),this.setAttribute("normal",new nn(x,3)),this.setAttribute("uv",new nn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ms(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Uu(s))s.isRenderTargetTexture?(pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Uu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=Ms(i[e]);for(let s in n)t[s]=n[s]}return t}function Uu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function nm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _h(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}var Lf={clone:Ms,merge:vn},im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=im,this.fragmentShader=sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=nm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new pt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new st().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fo=class extends On{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var In=class extends _i{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new pt(16777215),this.specular=new pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=na,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Re=class extends _i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=na,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Bo=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zo=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Os(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function co(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ko=class extends Xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ul,endingEnd:Ul}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ol:r=t,o=2*e-n;break;case Fl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ol:a=t,c=2*n-e;break;case Fl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),x=m*m,d=x*m,g=-f*d+2*f*x-f*m,_=(1+f)*d+(-1.5-2*f)*x+(-.5+f)*m+1,v=(-1-p)*d+(1.5+p)*x+.5*m,M=p*d-p*x;for(let S=0;S!==o;++S)r[S]=g*a[h+S]+_*a[l+S]+v*a[c+S]+M*a[u+S];return r}},Vo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Go=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ho=class extends Xi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),x=1-m;for(let d=0;d!==o;++d)r[d]=a[l+d]*x+a[c+d]*m;return r}let f=o*2,p=t-1;for(let m=0;m!==o;++m){let x=a[l+m],d=a[c+m],g=p*f+m*2,_=u[g],v=u[g+1],M=t*f+m*2,S=h[M],b=h[M+1],y=am(n,e,_,S,s);r[m]=Df(y,x,v,b,d)}return r}};function Df(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function rm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function am(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Df(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=rm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Os(e,this.TimeBufferType),this.values=Os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Os(t.times,Array),values:Os(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),co(t.settings)&&(n.settings={inTangents:Os(t.settings.inTangents,Array),outTangents:Os(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ho(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Tr:e=this.InterpolantFactoryMethodDiscrete;break;case So:e=this.InterpolantFactoryMethodLinear;break;case uo:e=this.InterpolantFactoryMethodSmooth;break;case Nl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return pe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return uo;case this.InterpolantFactoryMethodBezier:return Nl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;co(this.settings)&&(Ou(this.settings.inTangents,t),Ou(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;co(this.settings)&&(Fu(this.settings.inTangents,t),Fu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(_e("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(_e("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){_e("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){_e("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&cp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){_e("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===uo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,f=u-n,p=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[p+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,co(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ou(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Fu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=So;var qi=class extends Wn{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Tr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};Wo.prototype.ValueTypeName="color";var Xo=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};Xo.prototype.ValueTypeName="number";var qo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Cn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Jr=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Wn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Tr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};Yo.prototype.ValueTypeName="vector";var Zo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nf=new Zo,Jo=class{constructor(t){this.manager=t!==void 0?t:Nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var $r=class extends mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Kr=class extends $r{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Dl=new Pe,Bu=new st,zu=new st,$o=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mi,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bu),zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Dl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Dl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Hs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Dl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},lo=new st,ho=new Cn,pi=new st,Qr=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(lo,ho,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,ho,pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(lo,ho,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,ho,pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gi=new st,ku=new ee,Vu=new ee,Rn=class extends Qr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,ku,Vu),e.subVectors(Vu,ku)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var jr=class extends Qr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vl=class extends $o{constructor(){super(new jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ta=class extends $r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Vl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ea=class extends Je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Fs=-90,Bs=1,$s=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Fs,Bs,t,e);s.layers=this.layers,this.add(s);let r=new Rn(Fs,Bs,t,e);r.layers=this.layers,this.add(r);let a=new Rn(Fs,Bs,t,e);a.layers=this.layers,this.add(a);let o=new Rn(Fs,Bs,t,e);o.layers=this.layers,this.add(o);let c=new Rn(Fs,Bs,t,e);c.layers=this.layers,this.add(c);let l=new Rn(Fs,Bs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ko=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mh="\\[\\]\\.:\\/",om=new RegExp("["+Mh+"]","g"),yh="[^"+Mh+"]",cm="[^"+Mh.replace("\\.","")+"]",lm=/((?:WC+[\/:])*)/.source.replace("WC",yh),hm=/(WCOD+)?/.source.replace("WCOD",cm),um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),dm=new RegExp("^"+lm+hm+um+fm+"$"),pm=["material","materials","bones","map"],Gl=class{constructor(t,e,n){let s=n||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(om,"")}static parseTrackName(t){let e=dm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){_e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){_e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){_e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){_e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){_e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){_e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){_e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;_e("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){_e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){_e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=Gl;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BM=new Float32Array(1);var Th=class Th{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Th.prototype.isMatrix2=!0;var Hl=Th;function vh(i,t,e,n){let s=mm(n);switch(e){case oh:return i*t;case rc:return i*t/s.components*s.byteLength;case ac:return i*t/s.components*s.byteLength;case Ji:return i*t*2/s.components*s.byteLength;case oc:return i*t*2/s.components*s.byteLength;case ch:return i*t*3/s.components*s.byteLength;case Xn:return i*t*4/s.components*s.byteLength;case cc:return i*t*4/s.components*s.byteLength;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oa:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:case fc:return Math.max(i,16)*Math.max(t,8)/4;case lc:case uc:return Math.max(i,8)*Math.max(t,8)/2;case dc:case pc:case gc:case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mc:case la:case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Dc:case Nc:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Oc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ha:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mm(i){switch(i){case Fn:case ih:return{byteLength:1,components:1};case tr:case sh:case hi:return{byteLength:2,components:1};case ic:case sc:return{byteLength:2,components:4};case li:case nc:case Qn:return{byteLength:4,components:1};case rh:case ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function nd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xm(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<u.length;p++){let m=u[f],x=u[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,m=u.length;p<m;p++){let x=u[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var _m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mm=`#ifdef USE_ALPHAHASH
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
#endif`,ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wm=`#ifdef USE_AOMAP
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
#endif`,Em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tm=`#ifdef USE_BATCHING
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
#endif`,Am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Im=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pm=`#ifdef USE_IRIDESCENCE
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
#endif`,Lm=`#ifdef USE_BUMPMAP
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vm=`#define PI 3.141592653589793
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
} // validated`,Gm=`vec3 transformedNormal = objectNormal;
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
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s0=`#ifdef USE_GRADIENTMAP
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
}`,r0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,l0=`#ifdef USE_ENVMAP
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
#endif`,h0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p0=`PhysicalMaterial material;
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
#endif`,m0=`uniform sampler2D dfgLUT;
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
}`,g0=`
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A0=`#if defined( USE_POINTS_UV )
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
#endif`,R0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P0=`#if defined( USE_MORPHCOLORS )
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
#endif`,L0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`#ifdef USE_MORPHTARGETS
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
#endif`,N0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,k0=`#ifdef USE_NORMALMAP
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
#endif`,V0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ng=`float getShadowMask() {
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
}`,ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_g=`uniform sampler2D t2D;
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform float backgroundBlurriness;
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`#include <common>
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
}`,wg=`#if DEPTH_PACKING == 3200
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
}`,Eg=`#define DISTANCE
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
}`,Tg=`#define DISTANCE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`uniform float scale;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Dg=`#define LAMBERT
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
}`,Ng=`#define LAMBERT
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
}`,Ug=`#define MATCAP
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
}`,Og=`#define MATCAP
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
}`,Fg=`#define NORMAL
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
}`,Bg=`#define NORMAL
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
}`,zg=`#define PHONG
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
}`,kg=`#define PHONG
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
}`,Vg=`#define STANDARD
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
}`,Gg=`#define STANDARD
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
}`,Hg=`#define TOON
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
}`,Wg=`#define TOON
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
}`,Xg=`uniform float size;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,Zg=`uniform vec3 color;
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
}`,Jg=`uniform float rotation;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:_m,alphahash_pars_fragment:Mm,alphamap_fragment:ym,alphamap_pars_fragment:vm,alphatest_fragment:Sm,alphatest_pars_fragment:bm,aomap_fragment:wm,aomap_pars_fragment:Em,batching_pars_vertex:Tm,batching_vertex:Am,begin_vertex:Rm,beginnormal_vertex:Cm,bsdfs:Im,iridescence_fragment:Pm,bumpmap_pars_fragment:Lm,clipping_planes_fragment:Dm,clipping_planes_pars_fragment:Nm,clipping_planes_pars_vertex:Um,clipping_planes_vertex:Om,color_fragment:Fm,color_pars_fragment:Bm,color_pars_vertex:zm,color_vertex:km,common:Vm,defaultnormal_vertex:Gm,displacementmap_pars_vertex:Hm,displacementmap_vertex:Wm,emissivemap_fragment:Xm,emissivemap_pars_fragment:qm,colorspace_fragment:Ym,colorspace_pars_fragment:Zm,envmap_fragment:Jm,envmap_common_pars_fragment:$m,envmap_pars_fragment:Km,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:l0,envmap_vertex:jm,fog_vertex:t0,fog_pars_vertex:e0,fog_fragment:n0,fog_pars_fragment:i0,gradientmap_pars_fragment:s0,lightmap_pars_fragment:r0,lights_lambert_fragment:a0,lights_lambert_pars_fragment:o0,lights_pars_begin:c0,lights_toon_fragment:h0,lights_toon_pars_fragment:u0,lights_phong_fragment:f0,lights_phong_pars_fragment:d0,lights_physical_fragment:p0,lights_physical_pars_fragment:m0,lights_fragment_begin:g0,lights_fragment_maps:x0,lights_fragment_end:_0,lightprobes_pars_fragment:M0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:S0,logdepthbuf_vertex:b0,map_fragment:w0,map_pars_fragment:E0,map_particle_fragment:T0,map_particle_pars_fragment:A0,metalnessmap_fragment:R0,metalnessmap_pars_fragment:C0,morphinstance_vertex:I0,morphcolor_vertex:P0,morphnormal_vertex:L0,morphtarget_pars_vertex:D0,morphtarget_vertex:N0,normal_fragment_begin:U0,normal_fragment_maps:O0,normal_pars_fragment:F0,normal_pars_vertex:B0,normal_vertex:z0,normalmap_pars_fragment:k0,clearcoat_normal_fragment_begin:V0,clearcoat_normal_fragment_maps:G0,clearcoat_pars_fragment:H0,iridescence_pars_fragment:W0,opaque_fragment:X0,packing:q0,premultiplied_alpha_fragment:Y0,project_vertex:Z0,dithering_fragment:J0,dithering_pars_fragment:$0,roughnessmap_fragment:K0,roughnessmap_pars_fragment:Q0,shadowmap_pars_fragment:j0,shadowmap_pars_vertex:tg,shadowmap_vertex:eg,shadowmask_pars_fragment:ng,skinbase_vertex:ig,skinning_pars_vertex:sg,skinning_vertex:rg,skinnormal_vertex:ag,specularmap_fragment:og,specularmap_pars_fragment:cg,tonemapping_fragment:lg,tonemapping_pars_fragment:hg,transmission_fragment:ug,transmission_pars_fragment:fg,uv_pars_fragment:dg,uv_pars_vertex:pg,uv_vertex:mg,worldpos_vertex:gg,background_vert:xg,background_frag:_g,backgroundCube_vert:Mg,backgroundCube_frag:yg,cube_vert:vg,cube_frag:Sg,depth_vert:bg,depth_frag:wg,distance_vert:Eg,distance_frag:Tg,equirect_vert:Ag,equirect_frag:Rg,linedashed_vert:Cg,linedashed_frag:Ig,meshbasic_vert:Pg,meshbasic_frag:Lg,meshlambert_vert:Dg,meshlambert_frag:Ng,meshmatcap_vert:Ug,meshmatcap_frag:Og,meshnormal_vert:Fg,meshnormal_frag:Bg,meshphong_vert:zg,meshphong_frag:kg,meshphysical_vert:Vg,meshphysical_frag:Gg,meshtoon_vert:Hg,meshtoon_frag:Wg,points_vert:Xg,points_frag:qg,shadow_vert:Yg,shadow_frag:Zg,sprite_vert:Jg,sprite_frag:$g},Kt={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Si={basic:{uniforms:vn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:vn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:vn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:vn([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:vn([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new pt(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:vn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:vn([Kt.points,Kt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:vn([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:vn([Kt.common,Kt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:vn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:vn([Kt.sprite,Kt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distance:{uniforms:vn([Kt.common,Kt.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distance_vert,fragmentShader:Te.distance_frag},shadow:{uniforms:vn([Kt.lights,Kt.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};Si.physical={uniforms:vn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var zc={r:0,b:0,g:0},Kg=new Pe,id=new ve;id.set(-1,0,0,0,1,0,0,0,1);function Qg(i,t,e,n,s,r){let a=new pt(0),o=s===!0?0:1,c,l,h=null,u=0,f=null;function p(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let M=_.backgroundBlurriness>0;v=t.get(v,M)}return v}function m(_){let v=!1,M=p(_);M===null?d(a,o):M&&M.isColor&&(d(M,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,v){let M=p(v);M&&M.isCubeTexture?(l===void 0&&(l=new de(new Ys(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Ms(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,b,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(id),l.material.toneMapped=Ne.getTransfer(M.colorSpace)!==Ve,(h!==M||u!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new de(new Zr(2,2),new On({name:"BackgroundMaterial",uniforms:Ms(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ne.getTransfer(M.colorSpace)!==Ve,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,v){_.getRGB(zc,_h(i)),e.buffers.color.setClear(zc.r,zc.g,zc.b,v,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),o=v,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,d(a,o)},render:m,addToRenderList:x,dispose:g}}function jg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(T,L,P,A,N){let O=!1,F=u(T,A,P,L);r!==F&&(r=F,l(r.object)),O=p(T,A,P,N),O&&m(T,A,P,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,M(T,L,P,A),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,L,P,A){let N=A.wireframe===!0,O=n[L.id];O===void 0&&(O={},n[L.id]=O);let F=T.isInstancedMesh===!0?T.id:0,k=O[F];k===void 0&&(k={},O[F]=k);let D=k[P.id];D===void 0&&(D={},k[P.id]=D);let U=D[N];return U===void 0&&(U=f(c()),D[N]=U),U}function f(T){let L=[],P=[],A=[];for(let N=0;N<e;N++)L[N]=0,P[N]=0,A[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:A,object:T,attributes:{},index:null}}function p(T,L,P,A){let N=r.attributes,O=L.attributes,F=0,k=P.getAttributes();for(let D in k)if(k[D].location>=0){let z=N[D],G=O[D];if(G===void 0&&(D==="instanceMatrix"&&T.instanceMatrix&&(G=T.instanceMatrix),D==="instanceColor"&&T.instanceColor&&(G=T.instanceColor)),z===void 0||z.attribute!==G||G&&z.data!==G.data)return!0;F++}return r.attributesNum!==F||r.index!==A}function m(T,L,P,A){let N={},O=L.attributes,F=0,k=P.getAttributes();for(let D in k)if(k[D].location>=0){let z=O[D];z===void 0&&(D==="instanceMatrix"&&T.instanceMatrix&&(z=T.instanceMatrix),D==="instanceColor"&&T.instanceColor&&(z=T.instanceColor));let G={};G.attribute=z,z&&z.data&&(G.data=z.data),N[D]=G,F++}r.attributes=N,r.attributesNum=F,r.index=A}function x(){let T=r.newAttributes;for(let L=0,P=T.length;L<P;L++)T[L]=0}function d(T){g(T,0)}function g(T,L){let P=r.newAttributes,A=r.enabledAttributes,N=r.attributeDivisors;P[T]=1,A[T]===0&&(i.enableVertexAttribArray(T),A[T]=1),N[T]!==L&&(i.vertexAttribDivisor(T,L),N[T]=L)}function _(){let T=r.newAttributes,L=r.enabledAttributes;for(let P=0,A=L.length;P<A;P++)L[P]!==T[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function v(T,L,P,A,N,O,F){F===!0?i.vertexAttribIPointer(T,L,P,N,O):i.vertexAttribPointer(T,L,P,A,N,O)}function M(T,L,P,A){x();let N=A.attributes,O=P.getAttributes(),F=L.defaultAttributeValues;for(let k in O){let D=O[k];if(D.location>=0){let U=N[k];if(U===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(U=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(U=T.instanceColor)),U!==void 0){let z=U.normalized,G=U.itemSize,K=t.get(U);if(K===void 0)continue;let V=K.buffer,H=K.type,nt=K.bytesPerElement,at=H===i.INT||H===i.UNSIGNED_INT||U.gpuType===nc;if(U.isInterleavedBufferAttribute){let Y=U.data,tt=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,it=U.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let et=0;et<D.locationSize;et++)g(D.location+et,Y.meshPerAttribute);T.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let et=0;et<D.locationSize;et++)d(D.location+et);i.bindBuffer(i.ARRAY_BUFFER,V);for(let et=0;et<D.locationSize;et++)v(D.location+et,G/D.locationSize,H,z,tt*nt,(it+G/D.locationSize*et)*nt,at)}else{if(U.isInstancedBufferAttribute){for(let Y=0;Y<D.locationSize;Y++)g(D.location+Y,U.meshPerAttribute);T.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let Y=0;Y<D.locationSize;Y++)d(D.location+Y);i.bindBuffer(i.ARRAY_BUFFER,V);for(let Y=0;Y<D.locationSize;Y++)v(D.location+Y,G/D.locationSize,H,z,G*nt,G/D.locationSize*Y*nt,at)}}else if(F!==void 0){let z=F[k];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(D.location,z);break;case 3:i.vertexAttrib3fv(D.location,z);break;case 4:i.vertexAttrib4fv(D.location,z);break;default:i.vertexAttrib1fv(D.location,z)}}}}_()}function S(){R();for(let T in n){let L=n[T];for(let P in L){let A=L[P];for(let N in A){let O=A[N];for(let F in O)h(O[F].object),delete O[F];delete A[N]}}delete n[T]}}function b(T){if(n[T.id]===void 0)return;let L=n[T.id];for(let P in L){let A=L[P];for(let N in A){let O=A[N];for(let F in O)h(O[F].object),delete O[F];delete A[N]}}delete n[T.id]}function y(T){for(let L in n){let P=n[L];for(let A in P){let N=P[A];if(N[T.id]===void 0)continue;let O=N[T.id];for(let F in O)h(O[F].object),delete O[F];delete N[T.id]}}}function w(T){for(let L in n){let P=n[L],A=T.isInstancedMesh===!0?T.id:0,N=P[A];if(N!==void 0){for(let O in N){let F=N[O];for(let k in F)h(F[k].object),delete F[k];delete N[O]}delete P[A],Object.keys(P).length===0&&delete n[L]}}}function R(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:d,disableUnusedAttributes:_}}function t1(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let p=0;p<h;p++)f+=l[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function e1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Xn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let w=y===hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Fn&&y!==Qn&&!w&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(pe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:M,maxSamples:S,samples:b}}function n1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ri,o=new ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let m=u.clippingPlanes,x=u.clipIntersection,d=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!d)r?h(null):l();else{let _=r?0:n,v=_*4,M=g.clippingState||null;c.value=M,M=h(m,f,v,p);for(let S=0;S!==v;++S)M[S]=e[S];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,m){let x=u!==null?u.length:0,d=null;if(x!==0){if(d=c.value,m!==!0||d===null){let g=p+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(d===null||d.length<g)&&(d=new Float32Array(g));for(let v=0,M=p;v!==x;++v,M+=4)a.copy(u[v]).applyMatrix4(_,o),a.normal.toArray(d,M),d[M+3]=a.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}var pa=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ys(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:ms});r.uniforms.tEquirect.value=e;let a=new de(s,r),o=e.minFilter;return e.minFilter===ci&&(e.minFilter=pn),new $s(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Uf=256,i1=3,s1=20,sd=256,rd=16,r1=3,a1=new st,o1=new pt,Vc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $s(1,10,null),this._boxMesh=new de(new Ys(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=a1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(o1));let d=new $s(n,s,h);return d.position.copy(o),d.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uf,Tf(t))}_fromTexture(t,e){t.mapping===xs||t.mapping===js?this._setSize(t.image.length===0?Uf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Of(t,!1,!1),n=Math.log2(t)-i1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Of(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===xs||t.mapping===js?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ff()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=c1(),this._integrationMaterial=l1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-r1)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(sd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=h1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Of(i,t,e){return new pa(i,{minFilter:ci,generateMipmaps:t,type:hi,colorSpace:Ar,depthBuffer:e})}function ma(i,t,e){return new On({name:i,uniforms:t,vertexShader:Te.cube_vert,fragmentShader:e,side:Pn,blending:ms,depthTest:!1,depthWrite:!1})}function c1(){return ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sd}u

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
	`)}function l1(){return ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rd}},`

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
	`)}function h1(){return ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s1}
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
	`)}function Ff(){return ma("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bf(){return ma("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function u1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===jo||p===tc)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new pa(m.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===jo||p===tc,x=p===xs||p===js;if(m||x){let d=e.get(f),g=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Vc(i)),d=m?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let _=f.image;return m&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new Vc(i)),d=m?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function o(f,p){return p===jo?f.mapping=xs:p===tc&&(f.mapping=js),f}function c(f){let p=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&p++;return p===m}function l(f){let p=f.target;p.removeEventListener("dispose",l);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function f1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&br("WebGLRenderer: "+n+" extension not supported."),s}}}function d1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let d in m.attributes)t.remove(m.attributes[d]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let d in x)t.update(x[d],i.ARRAY_BUFFER)}function u(m){let x=m.index,d=m.attributes.position,g=0;if(d===void 0)return;let _=x!==null?x.array.length:d.array.length/3-1,v=d.count>=65535?Ur:Nr,M=new v(Math.ceil(_/3)*6,1),S=M.array;if(x!==null){let y=x.array;g=x.version;for(let w=0,R=0;w<_;w+=3){let E=y[w+0],T=y[w+1],L=y[w+2];S[R++]=E,S[R++]=T,S[R++]=T,S[R++]=L,S[R++]=L,S[R++]=E}}else{g=d.version;for(let y=0,w=0;y<_;y+=3){let R=y+0,E=y+1,T=y+2;S[w++]=R,S[w++]=E,S[w++]=E,S[w++]=T,S[w++]=T,S[w++]=R}}M.version=g;let b=r.get(m);b&&t.remove(b),r.set(m,M)}function f(m){let x=r.get(m);if(x){let d=m.index;d!==null&&x.version<d.version&&u(m)}else u(m);return r.get(m)}function p(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:p}}function p1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function l(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*a,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let x=0;for(let d=0;d<p;d++)x+=f[d];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function m1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:_e("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function g1(i,t,e){let n=new WeakMap,s=new Ze;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let R=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;p===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let M=o.attributes.position.count*v,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*S*4*u),y=new Ir(b,M,S,u);y.type=Qn,y.needsUpdate=!0;let w=v*4;for(let E=0;E<u;E++){let T=d[E],L=g[E],P=_[E],A=M*S*4*E;for(let N=0;N<T.count;N++){let O=N*w;p===!0&&(s.fromBufferAttribute(T,N),b[A+O+0]=s.x,b[A+O+1]=s.y,b[A+O+2]=s.z,b[A+O+3]=0),m===!0&&(s.fromBufferAttribute(L,N),b[A+O+4]=s.x,b[A+O+5]=s.y,b[A+O+6]=s.z,b[A+O+7]=0),x===!0&&(s.fromBufferAttribute(P,N),b[A+O+8]=s.x,b[A+O+9]=s.y,b[A+O+10]=s.z,b[A+O+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new ee(M,S)},n.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let m=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function x1(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var _1={[$l]:"LINEAR_TONE_MAPPING",[Kl]:"REINHARD_TONE_MAPPING",[Ql]:"CINEON_TONE_MAPPING",[jl]:"ACES_FILMIC_TONE_MAPPING",[eh]:"AGX_TONE_MAPPING",[ia]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};function M1(i,t,e,n,s,r){let a=new Vn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Je;h.setAttribute("position",new nn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nn([0,2,0,0,2,0],2));let u=new Fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new de(h,u),p=new jr(-1,1,1,-1,0,1),m=null,x=null,d=!1,g,_=null,v=[],M=!1;this.setSize=function(S,b){a.setSize(S,b),o!==null&&o.setSize(S,b),c!==null&&c.setSize(S,b);for(let y=0;y<v.length;y++){let w=v[y];w.setSize&&w.setSize(S,b)}},this.setEffects=function(S){v=S,M=v.length>0&&v[0].isRenderPass===!0;let b=a.width,y=a.height;v.length>0&&o===null&&(o=new Vn(b,y,{type:hi,depthBuffer:!1,stencilBuffer:!1}),c=new Vn(b,y,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&v.some(R=>R.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new Di(b,y),r===!0&&(l.format=Ni,l.type=_s)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let R=0;R<v.length;R++){let E=v[R];E.setSize&&E.setSize(b,y),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(S,b){if(d||S.toneMapping===yi&&v.length===0)return!1;if(_=b,b!==null){let y=b.width,w=b.height;(a.width!==y||a.height!==w)&&this.setSize(y,w)}return M===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=yi,!0},this.hasRenderPass=function(){return M},this.end=function(S,b){S.toneMapping=g,d=!0;let y=a,w=o;for(let R=0;R<v.length;R++){let E=v[R];E.enabled!==!1&&(E.render(S,w,y,b),E.needsSwap!==!1&&(y=w,w=w===o?c:o))}if(m!==S.outputColorSpace||x!==S.toneMapping){m=S.outputColorSpace,x=S.toneMapping,u.defines={},Ne.getTransfer(m)===Ve&&(u.defines.SRGB_TRANSFER="");let R=_1[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,S.setRenderTarget(_),S.render(f,p),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var ad=new Nn,od=new Di(1,1),cd=new Br(1),ld=new Ir,hd=new To,ud=new Fr,zf=[],kf=[],Vf=new Float32Array(16),Gf=new Float32Array(9),Hf=new Float32Array(4);function ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zf[s];if(r===void 0&&(r=new Float32Array(s),zf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hc(i,t){let e=kf[t];e===void 0&&(e=new Int32Array(t),kf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function w1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;Hf.set(n),i.uniformMatrix2fv(this.addr,!1,Hf),an(e,n)}}function E1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;Gf.set(n),i.uniformMatrix3fv(this.addr,!1,Gf),an(e,n)}}function T1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;Vf.set(n),i.uniformMatrix4fv(this.addr,!1,Vf),an(e,n)}}function A1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function P1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function Wc(i){return i.version===0&&(i.compareFunction=dh,i.needsUpdate=!0),i}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wc(od):r=ad,e.setTexture2D(t||r,s)}function O1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hd,s)}function F1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wc(cd):r=ud,e.setTextureCube(t||r,s)}function B1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ld,s)}function z1(i){switch(i){case 5126:return y1;case 35664:return v1;case 35665:return S1;case 35666:return b1;case 35674:return w1;case 35675:return E1;case 35676:return T1;case 5124:case 35670:return A1;case 35667:case 35671:return R1;case 35668:case 35672:return C1;case 35669:case 35673:return I1;case 5125:return P1;case 36294:return L1;case 36295:return D1;case 36296:return N1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return O1;case 35680:case 36300:case 36308:case 36293:return F1;case 36289:case 36303:case 36311:case 36292:return B1}}function k1(i,t){i.uniform1fv(this.addr,t)}function V1(i,t){let e=ir(t,this.size,2);i.uniform2fv(this.addr,e)}function G1(i,t){let e=ir(t,this.size,3);i.uniform3fv(this.addr,e)}function H1(i,t){let e=ir(t,this.size,4);i.uniform4fv(this.addr,e)}function W1(i,t){let e=ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X1(i,t){let e=ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function q1(i,t){let e=ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Y1(i,t){i.uniform1iv(this.addr,t)}function Z1(i,t){i.uniform2iv(this.addr,t)}function J1(i,t){i.uniform3iv(this.addr,t)}function $1(i,t){i.uniform4iv(this.addr,t)}function K1(i,t){i.uniform1uiv(this.addr,t)}function Q1(i,t){i.uniform2uiv(this.addr,t)}function j1(i,t){i.uniform3uiv(this.addr,t)}function tx(i,t){i.uniform4uiv(this.addr,t)}function ex(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wc(od):a=ad;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function nx(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hd,r[a])}function ix(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wc(cd):a=ud;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function sx(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ld,r[a])}function rx(i){switch(i){case 5126:return k1;case 35664:return V1;case 35665:return G1;case 35666:return H1;case 35674:return W1;case 35675:return X1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return Z1;case 35668:case 35672:return J1;case 35669:case 35673:return $1;case 5125:return K1;case 36294:return Q1;case 36295:return j1;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}var Ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=z1(e.type)}},Ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rx(e.type)}},Ph=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ah=/(\w+)(\])?(\[|\.)?/g;function Wf(i,t){i.seq.push(t),i.map[t.id]=t}function ax(i,t,e){let n=i.name,s=n.length;for(Ah.lastIndex=0;;){let r=Ah.exec(n),a=Ah.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Wf(e,l===void 0?new Ch(o,i,t):new Ih(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Ph(o),Wf(e,u)),e=u}}}var nr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);ax(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Xf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ox=37297,cx=0;function lx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var qf=new ve;function hx(i){Ne._getMatrix(qf,Ne.workingColorSpace,i);let t=`mat3( ${qf.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(i)){case Rr:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return pe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+lx(i.getShaderSource(t),o)}else return r}function ux(i,t){let e=hx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fx={[$l]:"Linear",[Kl]:"Reinhard",[Ql]:"Cineon",[jl]:"ACESFilmic",[eh]:"AgX",[ia]:"Neutral",[th]:"Custom"};function dx(i,t){let e=fx[t];return e===void 0?(pe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kc=new st;function px(){Ne.getLuminanceCoefficients(kc);let i=kc.x.toFixed(4),t=kc.y.toFixed(4),e=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function gx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function da(i){return i!==""}function Zf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(i){return i.replace(_x,Mx)}function Mx(i,t){let e=Te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lh(e)}var yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(i){return i.replace(yx,vx)}function vx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Sx={[ps]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function bx(i){return Sx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wx={[js]:"ENVMAP_MODE_REFRACTION"};function Ex(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tx={[na]:"ENVMAP_BLENDING_MULTIPLY",[hf]:"ENVMAP_BLENDING_MIX",[uf]:"ENVMAP_BLENDING_ADD"};function Ax(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Tx[i.combine]||"ENVMAP_BLENDING_NONE"}function Rx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=bx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ex(e),u=Ax(e),f=mx(e),p=gx(r),m=s.createProgram(),x,d,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(da).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(da).join(`
`),d.length>0&&(d+=`
`)):(x=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),d=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?Te.tonemapping_pars_fragment:"",e.toneMapping!==yi?dx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,ux("linearToOutputTexel",e.outputColorSpace),px(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(da).join(`
`)),a=Lh(a),a=Zf(a,e),a=Jf(a,e),o=Lh(o),o=Zf(o,e),o=Jf(o,e),a=$f(a),o=$f(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=g+x+a,v=g+d+o,M=Xf(s,s.VERTEX_SHADER,_),S=Xf(s,s.FRAGMENT_SHADER,v);s.attachShader(m,M),s.attachShader(m,S),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(E){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(S)||"",A=T.trim(),N=L.trim(),O=P.trim(),F=!0,k=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,S);else{let D=Yf(s,M,"vertex"),U=Yf(s,S,"fragment");_e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+A+`
`+D+`
`+U)}else A!==""?pe("WebGLProgram: Program Info Log:",A):(N===""||O==="")&&(k=!1);k&&(E.diagnostics={runnable:F,programLog:A,vertexShader:{log:N,prefix:x},fragmentShader:{log:O,prefix:d}})}s.deleteShader(M),s.deleteShader(S),y=new nr(s,m),w=xx(s,m)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,ox)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}var Cx=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nh(t),e.set(t,n)),n}},Nh=class{constructor(t){this.id=Cx++,this.code=t,this.usedTimes=0}};function Ix(i){return i===Ji||i===la||i===ha}function Px(i,t,e,n,s,r){let a=new Pr,o=new Dh,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,w,R,E,T,L){let P=E.fog,A=T.geometry,N=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?E.environment:null,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,F=t.get(y.envMap||N,O),k=f[y.type],D=n.precision;y.precision!==null&&(D=n.getMaxPrecision(y.precision),D!==y.precision&&pe("WebGLProgram.getParameters:",y.precision,"not supported, using",D,"instead."));let U=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,z=U!==void 0?U.length:0,G=0;A.morphAttributes.position!==void 0&&(G=1),A.morphAttributes.normal!==void 0&&(G=2),A.morphAttributes.color!==void 0&&(G=3);let K,V,H,nt;if(k){let Xt=Si[k];K=Xt.vertexShader,V=Xt.fragmentShader}else{K=y.vertexShader,V=y.fragmentShader;let Xt=o.getVertexShaderStage(y),Be=o.getFragmentShaderStage(y);o.update(y,Xt,Be),H=Xt.id,nt=Be.id}let at=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),tt=T.isInstancedMesh===!0,it=T.isBatchedMesh===!0,et=!!y.map,gt=!!y.matcap,dt=!!F,ut=dt&&F.isPMREMTexture===!0,lt=!!y.aoMap,ht=!!y.lightMap,xt=!!y.bumpMap&&y.wireframe===!1,Ut=!!y.normalMap,Rt=!!y.displacementMap,Pt=!!y.emissiveMap,Tt=!!y.metalnessMap,Ht=!!y.roughnessMap,qt=y.anisotropy>0,W=y.clearcoat>0,he=y.diffuseRoughness>0,Yt=y.dispersion>0,ne=y.retroreflectivity>0,wt=y.iridescence>0,ae=y.sheen>0,Wt=y.transmission>0,te=qt&&!!y.anisotropyMap,B=W&&!!y.clearcoatMap,C=W&&!!y.clearcoatNormalMap,ot=W&&!!y.clearcoatRoughnessMap,Lt=he&&!!y.diffuseRoughnessMap,bt=wt&&!!y.iridescenceMap,kt=wt&&!!y.iridescenceThicknessMap,Ft=ae&&!!y.sheenColorMap,_t=ae&&!!y.sheenRoughnessMap,yt=!!y.specularMap,Gt=!!y.specularColorMap,$=!!y.specularIntensityMap,vt=Wt&&!!y.transmissionMap,ft=Wt&&!!y.thicknessMap,Vt=!!y.gradientMap,Nt=!!y.alphaMap,Bt=y.alphaTest>0,le=!!y.alphaHash,ge=!!y.extensions,It=yi;y.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(It=i.toneMapping);let ue=ut?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Me={shaderID:k,shaderType:y.type,shaderName:y.name,vertexShader:K,fragmentShader:V,defines:y.defines,customVertexShaderID:H,customFragmentShaderID:nt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:D,batching:it,batchingColor:it&&T._colorsTexture!==null,instancing:tt,instancingColor:tt&&T.instanceColor!==null,instancingMorph:tt&&T.morphTexture!==null,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Ne.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:et,matcap:gt,envMap:dt,envMapMode:dt&&F.mapping,envMapPMREM:ut,envMapMaxLod:ut?ue.length-1:null,envMapSize:ut?ue[0].width:null,aoMap:lt,lightMap:ht,bumpMap:xt,normalMap:Ut,displacementMap:Rt,emissiveMap:Pt,normalMapObjectSpace:Ut&&y.normalMapType===pf,normalMapTangentSpace:Ut&&y.normalMapType===ua,packedNormalMap:Ut&&y.normalMapType===ua&&Ix(y.normalMap.format),metalnessMap:Tt,roughnessMap:Ht,anisotropy:qt,anisotropyMap:te,clearcoat:W,clearcoatMap:B,clearcoatNormalMap:C,clearcoatRoughnessMap:ot,diffuseRoughness:he,diffuseRoughnessMap:Lt,dispersion:Yt,retroreflection:ne,iridescence:wt,iridescenceMap:bt,iridescenceThicknessMap:kt,sheen:ae,sheenColorMap:Ft,sheenRoughnessMap:_t,specularMap:yt,specularColorMap:Gt,specularIntensityMap:$,transmission:Wt,transmissionMap:vt,thicknessMap:ft,gradientMap:Vt,opaque:y.transparent===!1&&y.blending===Qs&&y.alphaToCoverage===!1,alphaMap:Nt,alphaTest:Bt,alphaHash:le,combine:y.combine,mapUv:et&&p(y.map.channel),aoMapUv:lt&&p(y.aoMap.channel),lightMapUv:ht&&p(y.lightMap.channel),bumpMapUv:xt&&p(y.bumpMap.channel),normalMapUv:Ut&&p(y.normalMap.channel),displacementMapUv:Rt&&p(y.displacementMap.channel),emissiveMapUv:Pt&&p(y.emissiveMap.channel),metalnessMapUv:Tt&&p(y.metalnessMap.channel),roughnessMapUv:Ht&&p(y.roughnessMap.channel),anisotropyMapUv:te&&p(y.anisotropyMap.channel),clearcoatMapUv:B&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:C&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Lt&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:bt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:_t&&p(y.sheenRoughnessMap.channel),specularMapUv:yt&&p(y.specularMap.channel),specularColorMapUv:Gt&&p(y.specularColorMap.channel),specularIntensityMapUv:$&&p(y.specularIntensityMap.channel),transmissionMapUv:vt&&p(y.transmissionMap.channel),thicknessMapUv:ft&&p(y.thicknessMap.channel),alphaMapUv:Nt&&p(y.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Ut||qt),vertexNormals:!!A.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!A.attributes.uv&&(et||Nt),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||A.attributes.normal===void 0&&Ut===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Y,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:G,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:L.filter(Xt=>Xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:It,decodeVideoTexture:et&&y.map.isVideoTexture===!0&&Ne.getTransfer(y.map.colorSpace)===Ve,decodeVideoTextureEmissive:Pt&&y.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(y.emissiveMap.colorSpace)===Ve,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===be,flipSided:y.side===Pn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ge&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&y.extensions.multiDraw===!0||it)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function x(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)w.push(R),w.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(d(w,y),g(w,y),w.push(i.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function d(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function g(y,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let w=f[y.type],R;if(w){let E=Si[w];R=Lf.clone(E.uniforms)}else R=y.uniforms;return R}function v(y,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new Rx(i,w,y,s),l.push(R),h.set(w,R)),R}function M(y){if(--y.usedTimes===0){let w=l.indexOf(y);l[w]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){o.remove(y)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:v,releaseProgram:M,releaseShaderCache:S,programs:l,dispose:b}}function Lx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Qf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,m,x,d,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:p,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:d,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=p,_.material=m,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=d,_.group=g),t++,_}function c(f,p,m,x,d,g,_){_.reversedDepth===!0&&(d=-d);let v=o(f,p,m,x,d,g);m.transmission>0?n.push(v):m.transparent===!0?s.push(v):e.push(v)}function l(f,p,m,x,d,g){let _=o(f,p,m,x,d,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,p){e.length>1&&e.sort(f||Dx),n.length>1&&n.sort(p||Qf),s.length>1&&s.sort(p||Qf)}function u(){for(let f=t,p=i.length;f<p;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Nx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new jf,i.set(n,[a])):s>=r.length?(a=new jf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ux(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new st,color:new pt};break;case"SpotLight":e={position:new st,direction:new st,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new st,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new st,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new st,halfWidth:new st,halfHeight:new st};break}return i[t.id]=e,e}}}function Ox(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Fx=0;function Bx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zx(i){let t=new Ux,e=Ox(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new st);let s=new st,r=new Pe,a=new Pe;function o(l){let h=0,u=0,f=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let p=0,m=0,x=0,d=0,g=0,_=0,v=0,M=0,S=0,b=0,y=0,w=0,R=0,E=0;l.sort(Bx);for(let L=0,P=l.length;L<P;L++){let A=l[L],N=A.color,O=A.intensity,F=A.distance,k=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Ji?k=A.shadow.map.texture:k=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=N.r*O,u+=N.g*O,f+=N.b*O;else if(A.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(A.sh.coefficients[D],O);E++}else if(A.isSunLight){let D=t.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let U=A.shadow,z=e.get(A);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[m]=z,n.sunShadowMap[m]=k;let G=U.getViewportCount();for(let K=0;K<G;K++)n.sunShadowMatrix[x+K]=U.getMatrix(K),n.sunShadowCascade[x+K]=U._cascadeData[K];x+=G,m++}n.sun[p]=D,p++}else if(A.isDirectionalLight){let D=t.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let U=A.shadow,z=e.get(A);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=A.shadow.matrix,S++}n.directional[d]=D,d++}else if(A.isSpotLight){let D=t.get(A);D.position.setFromMatrixPosition(A.matrixWorld),D.color.copy(N).multiplyScalar(O),D.distance=F,D.coneCos=Math.cos(A.angle),D.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),D.decay=A.decay,n.spot[_]=D;let U=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,U.updateMatrices(A),A.castShadow&&R++),n.spotLightMatrix[_]=U.matrix,A.castShadow){let z=e.get(A);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=k,y++}_++}else if(A.isRectAreaLight){let D=t.get(A);D.color.copy(N).multiplyScalar(O),D.halfWidth.set(A.width*.5,0,0),D.halfHeight.set(0,A.height*.5,0),n.rectArea[v]=D,v++}else if(A.isPointLight){let D=t.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),D.distance=A.distance,D.decay=A.decay,A.castShadow){let U=A.shadow,z=e.get(A);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,z.shadowCameraNear=U.camera.near,z.shadowCameraFar=U.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=A.shadow.matrix,b++}n.point[g]=D,g++}else if(A.isHemisphereLight){let D=t.get(A);D.skyColor.copy(A.color).multiplyScalar(O),D.groundColor.copy(A.groundColor).multiplyScalar(O),n.hemi[M]=D,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Kt.LTC_FLOAT_1,n.rectAreaLTC2=Kt.LTC_FLOAT_2):(n.rectAreaLTC1=Kt.LTC_HALF_1,n.rectAreaLTC2=Kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.sunLength!==p||T.directionalLength!==d||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==v||T.hemiLength!==M||T.numSunShadows!==m||T.numDirectionalShadows!==S||T.numPointShadows!==b||T.numSpotShadows!==y||T.numSpotMaps!==w||T.numLightProbes!==E)&&(n.sun.length=p,n.directional.length=d,n.spot.length=_,n.rectArea.length=v,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=E,T.sunLength=p,T.directionalLength=d,T.pointLength=g,T.spotLength=_,T.rectAreaLength=v,T.hemiLength=M,T.numSunShadows=m,T.numDirectionalShadows=S,T.numPointShadows=b,T.numSpotShadows=y,T.numSpotMaps=w,T.numLightProbes=E,n.version=Fx++)}function c(l,h){let u=0,f=0,p=0,m=0,x=0,d=0,g=h.matrixWorldInverse;for(let _=0,v=l.length;_<v;_++){let M=l[_];if(M.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(M.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let S=n.hemi[d];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),d++}}}return{setup:o,setupView:c,state:n}}function td(i){let t=new zx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function kx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new td(i),t.set(s,[o])):r>=a.length?(o=new td(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gx=`uniform sampler2D shadow_pass;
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
}`,Hx=[new st(1,0,0),new st(-1,0,0),new st(0,1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1)],Wx=[new st(0,-1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1),new st(0,-1,0),new st(0,-1,0)],ed=new Pe,fa=new st,Rh=new st;function Xx(i,t,e){let n=new Mi,s=new ee,r=new ee,a=new Ze,o=new Bo,c=new zo,l={},h=e.maxTextureSize,u={[Zi]:Pn,[Pn]:Zi,[be]:be},f=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:Vx,fragmentShader:Gx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Je;m.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new de(m,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ps;let g=this.type;this.render=function(b,y,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===Wu&&(pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ps);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ms),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=g!==this.type;P&&y.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(N=>N.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,N=b.length;A<N;A++){let O=b[A],F=O.shadow;if(F===void 0){pe("WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let k=F.getFrameExtents();s.multiply(k),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,F.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=D,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ks){if(O.isPointLight){pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Vn(s.x,s.y,{format:Ji,type:hi,minFilter:pn,magFilter:pn,generateMipmaps:!1}),F.map.texture.name=O.name+".shadowMap",F.map.depthTexture=new Di(s.x,s.y,Qn),F.map.depthTexture.name=O.name+".shadowMapDepth",F.map.depthTexture.format=Li,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=un,F.map.depthTexture.magFilter=un}else O.isPointLight?(F.map=new pa(s.x),F.map.depthTexture=new Br(s.x,li)):(F.map=new Vn(s.x,s.y),F.map.depthTexture=new Di(s.x,s.y,li)),F.map.depthTexture.name=O.name+".shadowMap",F.map.depthTexture.format=Li,this.type===ps?(F.map.depthTexture.compareFunction=D?fh:uh,F.map.depthTexture.minFilter=pn,F.map.depthTexture.magFilter=pn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=un,F.map.depthTexture.magFilter=un);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let U=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();O.isPointLight!==!0&&F.updateMatrices(O,w);let z=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:w.layers;for(let G=0;G<U;G++){let K=F.getCamera(G);if(O.isPointLight){let V=F.camera,H=F.matrix,nt=O.distance||V.far;nt!==V.far&&(V.far=nt,V.updateProjectionMatrix()),fa.setFromMatrixPosition(O.matrixWorld),V.position.copy(fa),Rh.copy(V.position),Rh.add(Hx[G]),V.up.copy(Wx[G]),V.lookAt(Rh),V.updateMatrixWorld(),H.makeTranslation(-fa.x,-fa.y,-fa.z),ed.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),F._frustum.setFromProjectionMatrix(ed,V.coordinateSystem,V.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,G),i.clear();else{G===0&&(i.setRenderTarget(F.map),i.clear());let V=F.getViewport(G);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),L.viewport(a)}n=F.getFrustum(G),M(y,w,K,O,z,this.type)}F.isPointLightShadow!==!0&&this.type===Ks&&_(F,w),F.needsUpdate=!1}g=this.type,d.needsUpdate=!1,i.setRenderTarget(R,E,T)};function _(b,y){let w=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Vn(s.x,s.y,{format:Ji,type:hi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(y,null,w,f,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(y,null,w,p,x,null)}function v(b,y,w,R){let E=null,T=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(T!==void 0)E=T;else if(E=w.isPointLight===!0?c:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let L=E.uuid,P=y.uuid,A=l[L];A===void 0&&(A={},l[L]=A);let N=A[P];N===void 0&&(N=E.clone(),A[P]=N,y.addEventListener("dispose",S)),E=N}if(E.visible=y.visible,E.wireframe=y.wireframe,R===Ks?E.side=y.shadowSide!==null?y.shadowSide:y.side:E.side=y.shadowSide!==null?y.shadowSide:u[y.side],E.alphaMap=y.alphaMap,E.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,E.map=y.map,E.clipShadows=y.clipShadows,E.clippingPlanes=y.clippingPlanes,E.clipIntersection=y.clipIntersection,E.displacementMap=y.displacementMap,E.displacementScale=y.displacementScale,E.displacementBias=y.displacementBias,E.wireframeLinewidth=y.wireframeLinewidth,E.linewidth=y.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=i.properties.get(E);L.light=w}return E}function M(b,y,w,R,E,T){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===Ks)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let A=t.update(b),N=b.material;if(Array.isArray(N)){let O=A.groups;for(let F=0,k=O.length;F<k;F++){let D=O[F],U=N[D.materialIndex];if(U&&U.visible){let z=v(b,U,R,T);b.onBeforeShadow(i,b,y,w,A,z,D),i.renderBufferDirect(w,null,A,z,b,D),b.onAfterShadow(i,b,y,w,A,z,D)}}}else if(N.visible){let O=v(b,N,R,T);b.onBeforeShadow(i,b,y,w,A,O,null),i.renderBufferDirect(w,null,A,O,b,null),b.onAfterShadow(i,b,y,w,A,O,null)}}let P=b.children;for(let A=0,N=P.length;A<N;A++)M(P[A],y,w,R,E,T)}function S(b){b.target.removeEventListener("dispose",S);for(let w in l){let R=l[w],E=b.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function qx(i,t){function e(){let $=!1,vt=new Ze,ft=null,Vt=new Ze(0,0,0,0);return{setMask:function(Nt){ft!==Nt&&!$&&(i.colorMask(Nt,Nt,Nt,Nt),ft=Nt)},setLocked:function(Nt){$=Nt},setClear:function(Nt,Bt,le,ge,It){It===!0&&(Nt*=ge,Bt*=ge,le*=ge),vt.set(Nt,Bt,le,ge),Vt.equals(vt)===!1&&(i.clearColor(Nt,Bt,le,ge),Vt.copy(vt))},reset:function(){$=!1,ft=null,Vt.set(-1,0,0,0)}}}function n(){let $=!1,vt=!1,ft=null,Vt=null,Nt=null;return{setReversed:function(Bt){if(vt!==Bt){let le=t.get("EXT_clip_control");Bt?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),vt=Bt;let ge=Nt;Nt=null,this.setClear(ge)}},getReversed:function(){return vt},setTest:function(Bt){Bt?Y(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(Bt){ft!==Bt&&!$&&(i.depthMask(Bt),ft=Bt)},setFunc:function(Bt){if(vt&&(Bt=Ef[Bt]),Vt!==Bt){switch(Bt){case po:i.depthFunc(i.NEVER);break;case mo:i.depthFunc(i.ALWAYS);break;case go:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case xo:i.depthFunc(i.EQUAL);break;case _o:i.depthFunc(i.GEQUAL);break;case Mo:i.depthFunc(i.GREATER);break;case yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Vt=Bt}},setLocked:function(Bt){$=Bt},setClear:function(Bt){Nt!==Bt&&(Nt=Bt,vt&&(Bt=1-Bt),i.clearDepth(Bt))},reset:function(){$=!1,ft=null,Vt=null,Nt=null,vt=!1}}}function s(){let $=!1,vt=null,ft=null,Vt=null,Nt=null,Bt=null,le=null,ge=null,It=null;return{setTest:function(ue){$||(ue?Y(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(ue){vt!==ue&&!$&&(i.stencilMask(ue),vt=ue)},setFunc:function(ue,Me,Xt){(ft!==ue||Vt!==Me||Nt!==Xt)&&(i.stencilFunc(ue,Me,Xt),ft=ue,Vt=Me,Nt=Xt)},setOp:function(ue,Me,Xt){(Bt!==ue||le!==Me||ge!==Xt)&&(i.stencilOp(ue,Me,Xt),Bt=ue,le=Me,ge=Xt)},setLocked:function(ue){$=ue},setClear:function(ue){It!==ue&&(i.clearStencil(ue),It=ue)},reset:function(){$=!1,vt=null,ft=null,Vt=null,Nt=null,Bt=null,le=null,ge=null,It=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},f={},p=new WeakMap,m=[],x=null,d=!1,g=null,_=null,v=null,M=null,S=null,b=null,y=null,w=new pt(0,0,0),R=0,E=!1,T=null,L=null,P=null,A=null,N=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,k=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(D)[1]),F=k>=1):D.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),F=k>=2);let U=null,z={},G=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),V=new Ze().fromArray(G),H=new Ze().fromArray(K);function nt($,vt,ft,Vt){let Nt=new Uint8Array(4),Bt=i.createTexture();i.bindTexture($,Bt),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let le=0;le<ft;le++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,Nt):i.texImage2D(vt+le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Nt);return Bt}let at={};at[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(i.DEPTH_TEST),a.setFunc(Vs),xt(!1),Ut(Wl),Y(i.CULL_FACE),lt(ms);function Y($){h[$]!==!0&&(i.enable($),h[$]=!0)}function tt($){h[$]!==!1&&(i.disable($),h[$]=!1)}function it($,vt){return f[$]!==vt?(i.bindFramebuffer($,vt),f[$]=vt,$===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=vt),$===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function et($,vt){let ft=m,Vt=!1;if($){ft=p.get(vt),ft===void 0&&(ft=[],p.set(vt,ft));let Nt=$.textures;if(ft.length!==Nt.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,le=Nt.length;Bt<le;Bt++)ft[Bt]=i.COLOR_ATTACHMENT0+Bt;ft.length=Nt.length,Vt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,Vt=!0);Vt&&i.drawBuffers(ft)}function gt($){return x!==$?(i.useProgram($),x=$,!0):!1}let dt={[gs]:i.FUNC_ADD,[qu]:i.FUNC_SUBTRACT,[Yu]:i.FUNC_REVERSE_SUBTRACT};dt[Zu]=i.MIN,dt[Ju]=i.MAX;let ut={[$u]:i.ZERO,[Ku]:i.ONE,[Qu]:i.SRC_COLOR,[Zl]:i.SRC_ALPHA,[rf]:i.SRC_ALPHA_SATURATE,[nf]:i.DST_COLOR,[tf]:i.DST_ALPHA,[ju]:i.ONE_MINUS_SRC_COLOR,[Jl]:i.ONE_MINUS_SRC_ALPHA,[sf]:i.ONE_MINUS_DST_COLOR,[ef]:i.ONE_MINUS_DST_ALPHA,[af]:i.CONSTANT_COLOR,[of]:i.ONE_MINUS_CONSTANT_COLOR,[cf]:i.CONSTANT_ALPHA,[lf]:i.ONE_MINUS_CONSTANT_ALPHA};function lt($,vt,ft,Vt,Nt,Bt,le,ge,It,ue){if($===ms){d===!0&&(tt(i.BLEND),d=!1);return}if(d===!1&&(Y(i.BLEND),d=!0),$!==Xu){if($!==g||ue!==E){if((_!==gs||S!==gs)&&(i.blendEquation(i.FUNC_ADD),_=gs,S=gs),ue)switch($){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xl:i.blendFunc(i.ONE,i.ONE);break;case ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:_e("WebGLState: Invalid blending: ",$);break}else switch($){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ql:_e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yl:_e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_e("WebGLState: Invalid blending: ",$);break}v=null,M=null,b=null,y=null,w.set(0,0,0),R=0,g=$,E=ue}return}Nt=Nt||vt,Bt=Bt||ft,le=le||Vt,(vt!==_||Nt!==S)&&(i.blendEquationSeparate(dt[vt],dt[Nt]),_=vt,S=Nt),(ft!==v||Vt!==M||Bt!==b||le!==y)&&(i.blendFuncSeparate(ut[ft],ut[Vt],ut[Bt],ut[le]),v=ft,M=Vt,b=Bt,y=le),(ge.equals(w)===!1||It!==R)&&(i.blendColor(ge.r,ge.g,ge.b,It),w.copy(ge),R=It),g=$,E=!1}function ht($,vt){$.side===be?tt(i.CULL_FACE):Y(i.CULL_FACE);let ft=$.side===Pn;vt&&(ft=!ft),xt(ft),$.blending===Qs&&$.transparent===!1?lt(ms):lt($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),r.setMask($.colorWrite);let Vt=$.stencilWrite;o.setTest(Vt),Vt&&(o.setMask($.stencilWriteMask),o.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),o.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Pt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt($){T!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),T=$)}function Ut($){$!==Gu?(Y(i.CULL_FACE),$!==L&&($===Wl?i.cullFace(i.BACK):$===Hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),L=$}function Rt($){$!==P&&(F&&i.lineWidth($),P=$)}function Pt($,vt,ft){$?(Y(i.POLYGON_OFFSET_FILL),(A!==vt||N!==ft)&&(A=vt,N=ft,a.getReversed()&&(vt=-vt,ft=-ft),i.polygonOffset(vt,ft))):tt(i.POLYGON_OFFSET_FILL)}function Tt($){$?Y(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function Ht($){$===void 0&&($=i.TEXTURE0+O-1),U!==$&&(i.activeTexture($),U=$)}function qt($,vt,ft){ft===void 0&&(U===null?ft=i.TEXTURE0+O-1:ft=U);let Vt=z[ft];Vt===void 0&&(Vt={type:void 0,texture:void 0},z[ft]=Vt),(Vt.type!==$||Vt.texture!==vt)&&(U!==ft&&(i.activeTexture(ft),U=ft),i.bindTexture($,vt||at[$]),Vt.type=$,Vt.texture=vt)}function W(){let $=z[U];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function he(){try{i.compressedTexImage2D(...arguments)}catch($){_e("WebGLState:",$)}}function Yt(){try{i.compressedTexImage3D(...arguments)}catch($){_e("WebGLState:",$)}}function ne(){try{i.texSubImage2D(...arguments)}catch($){_e("WebGLState:",$)}}function wt(){try{i.texSubImage3D(...arguments)}catch($){_e("WebGLState:",$)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch($){_e("WebGLState:",$)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch($){_e("WebGLState:",$)}}function te(){try{i.texStorage2D(...arguments)}catch($){_e("WebGLState:",$)}}function B(){try{i.texStorage3D(...arguments)}catch($){_e("WebGLState:",$)}}function C(){try{i.texImage2D(...arguments)}catch($){_e("WebGLState:",$)}}function ot(){try{i.texImage3D(...arguments)}catch($){_e("WebGLState:",$)}}function Lt($){return u[$]!==void 0?u[$]:i.getParameter($)}function bt($,vt){u[$]!==vt&&(i.pixelStorei($,vt),u[$]=vt)}function kt($){V.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),V.copy($))}function Ft($){H.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),H.copy($))}function _t($,vt){let ft=l.get(vt);ft===void 0&&(ft=new WeakMap,l.set(vt,ft));let Vt=ft.get($);Vt===void 0&&(Vt=i.getUniformBlockIndex(vt,$.name),i.uniformBlockBinding(vt,Vt,Vt),ft.set($,Vt))}function yt($,vt,ft){let Nt=l.get(vt).get($);c[Nt]!==ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,Nt,ft),c[Nt]=ft)}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},U=null,z={},f={},c={},p=new WeakMap,m=[],x=null,d=!1,g=null,_=null,v=null,M=null,S=null,b=null,y=null,w=new pt(0,0,0),R=0,E=!1,T=null,L=null,P=null,A=null,N=null,V.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Y,disable:tt,bindFramebuffer:it,drawBuffers:et,useProgram:gt,setBlending:lt,setMaterial:ht,setFlipSided:xt,setCullFace:Ut,setLineWidth:Rt,setPolygonOffset:Pt,setScissorTest:Tt,activeTexture:Ht,bindTexture:qt,unbindTexture:W,compressedTexImage2D:he,compressedTexImage3D:Yt,texImage2D:C,texImage3D:ot,pixelStorei:bt,getParameter:Lt,updateUBOMapping:_t,uniformBlockBinding:yt,texStorage2D:te,texStorage3D:B,texSubImage2D:ne,texSubImage3D:wt,compressedTexSubImage2D:ae,compressedTexSubImage3D:Wt,scissor:kt,viewport:Ft,reset:Gt}}function Yx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ee,h=new WeakMap,u=new Set,f,p=new WeakMap,m=new Set,x=new FinalizationRegistry(B=>m.delete(B)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,C){return d?new OffscreenCanvas(B,C):Cr("canvas")}function _(B,C,ot){let Lt=1,bt=te(B);if((bt.width>ot||bt.height>ot)&&(Lt=ot/Math.max(bt.width,bt.height)),Lt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let kt=Math.floor(Lt*bt.width),Ft=Math.floor(Lt*bt.height);f===void 0&&(f=g(kt,Ft));let _t=C?g(kt,Ft):f;return _t.width=kt,_t.height=Ft,_t.getContext("2d").drawImage(B,0,0,kt,Ft),pe("WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+kt+"x"+Ft+")."),_t}else return"data"in B&&pe("WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),B;return B}function v(B){return B.generateMipmaps}function M(B){i.generateMipmap(B)}function S(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(B,C,ot,Lt,bt,kt=!1){if(B!==null){if(i[B]!==void 0)return i[B];pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Ft;Lt&&(Ft=t.get("EXT_texture_norm16"),Ft||pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _t=C;if(C===i.RED&&(ot===i.FLOAT&&(_t=i.R32F),ot===i.HALF_FLOAT&&(_t=i.R16F),ot===i.UNSIGNED_BYTE&&(_t=i.R8),ot===i.UNSIGNED_SHORT&&Ft&&(_t=Ft.R16_EXT),ot===i.SHORT&&Ft&&(_t=Ft.R16_SNORM_EXT)),C===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(_t=i.R8UI),ot===i.UNSIGNED_SHORT&&(_t=i.R16UI),ot===i.UNSIGNED_INT&&(_t=i.R32UI),ot===i.BYTE&&(_t=i.R8I),ot===i.SHORT&&(_t=i.R16I),ot===i.INT&&(_t=i.R32I)),C===i.RG&&(ot===i.FLOAT&&(_t=i.RG32F),ot===i.HALF_FLOAT&&(_t=i.RG16F),ot===i.UNSIGNED_BYTE&&(_t=i.RG8),ot===i.UNSIGNED_SHORT&&Ft&&(_t=Ft.RG16_EXT),ot===i.SHORT&&Ft&&(_t=Ft.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(ot===i.UNSIGNED_BYTE&&(_t=i.RG8UI),ot===i.UNSIGNED_SHORT&&(_t=i.RG16UI),ot===i.UNSIGNED_INT&&(_t=i.RG32UI),ot===i.BYTE&&(_t=i.RG8I),ot===i.SHORT&&(_t=i.RG16I),ot===i.INT&&(_t=i.RG32I)),C===i.RGB_INTEGER&&(ot===i.UNSIGNED_BYTE&&(_t=i.RGB8UI),ot===i.UNSIGNED_SHORT&&(_t=i.RGB16UI),ot===i.UNSIGNED_INT&&(_t=i.RGB32UI),ot===i.BYTE&&(_t=i.RGB8I),ot===i.SHORT&&(_t=i.RGB16I),ot===i.INT&&(_t=i.RGB32I)),C===i.RGBA_INTEGER&&(ot===i.UNSIGNED_BYTE&&(_t=i.RGBA8UI),ot===i.UNSIGNED_SHORT&&(_t=i.RGBA16UI),ot===i.UNSIGNED_INT&&(_t=i.RGBA32UI),ot===i.BYTE&&(_t=i.RGBA8I),ot===i.SHORT&&(_t=i.RGBA16I),ot===i.INT&&(_t=i.RGBA32I)),C===i.RGB&&(ot===i.UNSIGNED_SHORT&&Ft&&(_t=Ft.RGB16_EXT),ot===i.SHORT&&Ft&&(_t=Ft.RGB16_SNORM_EXT),ot===i.UNSIGNED_INT_5_9_9_9_REV&&(_t=i.RGB9_E5),ot===i.UNSIGNED_INT_10F_11F_11F_REV&&(_t=i.R11F_G11F_B10F)),C===i.RGBA){let yt=kt?Rr:Ne.getTransfer(bt);ot===i.FLOAT&&(_t=i.RGBA32F),ot===i.HALF_FLOAT&&(_t=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(_t=yt===Ve?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT&&Ft&&(_t=Ft.RGBA16_EXT),ot===i.SHORT&&Ft&&(_t=Ft.RGBA16_SNORM_EXT),ot===i.UNSIGNED_SHORT_4_4_4_4&&(_t=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(_t=i.RGB5_A1)}return(_t===i.R16F||_t===i.R32F||_t===i.RG16F||_t===i.RG32F||_t===i.RGBA16F||_t===i.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function y(B,C){let ot;return B?C===null||C===li||C===_s?ot=i.DEPTH24_STENCIL8:C===Qn?ot=i.DEPTH32F_STENCIL8:C===tr&&(ot=i.DEPTH24_STENCIL8,pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===li||C===_s?ot=i.DEPTH_COMPONENT24:C===Qn?ot=i.DEPTH_COMPONENT32F:C===tr&&(ot=i.DEPTH_COMPONENT16),ot}function w(B,C){return v(B)===!0||B.isFramebufferTexture&&B.minFilter!==un&&B.minFilter!==pn?Math.log2(Math.max(C.width,C.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?C.mipmaps.length:1}function R(B){let C=new WeakRef(B);n.get(B).__ref=C,m.add(C),x.register(B,C,C)}function E(B){let C=n.get(B).__ref;C!==void 0&&(m.delete(C),x.unregister(C))}function T(B){P(B.target)}function L(B){A(B.target)}function P(B){B.removeEventListener("dispose",T),E(B),O(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&u.delete(B)}function A(B){B.removeEventListener("dispose",L),E(B),k(B)}function N(){for(let B of m){let C=B.deref();C!==void 0&&(C.isRenderTarget===!0?A(C):P(C))}m.clear(),u.clear()}function O(B){let C=n.get(B);if(C.__webglInit===void 0)return;let ot=B.source,Lt=p.get(ot);if(Lt){let bt=Lt[C.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&F(B),Object.keys(Lt).length===0&&p.delete(ot)}n.remove(B)}function F(B){let C=n.get(B);i.deleteTexture(C.__webglTexture);let ot=B.source,Lt=p.get(ot);delete Lt[C.__cacheKey],a.memory.textures--}function k(B){let C=n.get(B);C.__depthDisposeCallback&&C.__depthDisposeCallback();let ot=B.depthTexture;if(ot&&ot.renderTarget===B&&P(ot),B.isWebGLCubeRenderTarget)for(let bt=0;bt<6;bt++){if(Array.isArray(C.__webglFramebuffer[bt]))for(let kt=0;kt<C.__webglFramebuffer[bt].length;kt++)i.deleteFramebuffer(C.__webglFramebuffer[bt][kt]);else i.deleteFramebuffer(C.__webglFramebuffer[bt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[bt])}else{if(Array.isArray(C.__webglFramebuffer))for(let bt=0;bt<C.__webglFramebuffer.length;bt++)i.deleteFramebuffer(C.__webglFramebuffer[bt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let bt=0;bt<C.__webglColorRenderbuffer.length;bt++)C.__webglColorRenderbuffer[bt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[bt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Lt=B.textures;for(let bt=0,kt=Lt.length;bt<kt;bt++){let Ft=n.get(Lt[bt]);Ft.__webglTexture&&(i.deleteTexture(Ft.__webglTexture),a.memory.textures--),n.remove(Lt[bt])}n.remove(B)}let D=0;function U(){D=0}function z(){return D}function G(B){D=B}function K(){let B=D;return B>=s.maxTextures&&pe("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,B}function V(B){let C=[];return C.push(B.wrapS),C.push(B.wrapT),C.push(B.wrapR||0),C.push(B.magFilter),C.push(B.minFilter),C.push(B.anisotropy),C.push(B.internalFormat),C.push(B.format),C.push(B.type),C.push(B.generateMipmaps),C.push(B.mipmapsAutoUpdate),C.push(B.premultiplyAlpha),C.push(B.flipY),C.push(B.unpackAlignment),C.push(B.colorSpace),C.join()}function H(B,C){let ot=n.get(B);if(B.isVideoTexture&&ae(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&ot.__version!==B.version){let Lt=B.image;if(Lt===null)pe("WebGLRenderer: Texture marked for update but no image data found.");else if(Lt.complete===!1)pe("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(ot,B,C);return}}else B.isExternalTexture&&(ot.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+C)}function nt(B,C){let ot=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ot.__version!==B.version){ht(ot,B,C);return}else B.isExternalTexture&&(ot.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+C)}function at(B,C){let ot=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ot.__version!==B.version){ht(ot,B,C);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+C)}function Y(B,C){let ot=n.get(B);if(B.version>0&&ot.__version!==B.version){xt(ot,B,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+C)}let tt={[Gs]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[vo]:i.MIRRORED_REPEAT},it={[un]:i.NEAREST,[ff]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[ec]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},et={[gf]:i.NEVER,[dh]:i.ALWAYS,[xf]:i.LESS,[uh]:i.LEQUAL,[_f]:i.EQUAL,[fh]:i.GEQUAL,[Mf]:i.GREATER,[yf]:i.NOTEQUAL};function gt(B,C){if(C.type===Qn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===pn||C.magFilter===ec||C.magFilter===sa||C.magFilter===ci||C.minFilter===pn||C.minFilter===ec||C.minFilter===sa||C.minFilter===ci)&&pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,tt[C.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,tt[C.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,tt[C.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,it[C.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,it[C.minFilter]),C.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,et[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===un||C.minFilter!==sa&&C.minFilter!==ci||C.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function dt(B,C){let ot=!1;B.__webglInit===void 0&&(B.__webglInit=!0,C.addEventListener("dispose",T),R(C));let Lt=C.source,bt=p.get(Lt);bt===void 0&&(bt={},p.set(Lt,bt));let kt=V(C);if(kt!==B.__cacheKey){bt[kt]===void 0&&(bt[kt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ot=!0),bt[kt].usedTimes++;let Ft=bt[B.__cacheKey];Ft!==void 0&&(bt[B.__cacheKey].usedTimes--,Ft.usedTimes===0&&F(C)),B.__cacheKey=kt,B.__webglTexture=bt[kt].texture}return ot}function ut(B,C,ot){return Math.floor(Math.floor(B/ot)/C)}function lt(B,C,ot,Lt){let kt=B.updateRanges;if(kt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,ot,Lt,C.data);else{kt.sort(($,vt)=>$.start-vt.start);let Ft=0;for(let $=1;$<kt.length;$++){let vt=kt[Ft],ft=kt[$],Vt=vt.start+vt.count,Nt=ut(ft.start,C.width,4),Bt=ut(vt.start,C.width,4);ft.start<=Vt+1&&Nt===Bt&&ut(ft.start+ft.count-1,C.width,4)===Nt?vt.count=Math.max(vt.count,ft.start+ft.count-vt.start):(++Ft,kt[Ft]=ft)}kt.length=Ft+1;let _t=e.getParameter(i.UNPACK_ROW_LENGTH),yt=e.getParameter(i.UNPACK_SKIP_PIXELS),Gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let $=0,vt=kt.length;$<vt;$++){let ft=kt[$],Vt=Math.floor(ft.start/4),Nt=Math.ceil(ft.count/4),Bt=Vt%C.width,le=Math.floor(Vt/C.width),ge=Nt,It=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,le),e.texSubImage2D(i.TEXTURE_2D,0,Bt,le,ge,It,ot,Lt,C.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,_t),e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt)}}function ht(B,C,ot){let Lt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Lt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Lt=i.TEXTURE_3D);let bt=dt(B,C),kt=C.source;e.bindTexture(Lt,B.__webglTexture,i.TEXTURE0+ot);let Ft=n.get(kt);if(kt.version!==Ft.__version||bt===!0){if(e.activeTexture(i.TEXTURE0+ot),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let It=Ne.getPrimaries(Ne.workingColorSpace),ue=C.colorSpace===Ui?null:Ne.getPrimaries(C.colorSpace),Me=C.colorSpace===Ui||It===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let yt=_(C.image,!1,s.maxTextureSize);yt=Wt(C,yt);let Gt=r.convert(C.format,C.colorSpace),$=r.convert(C.type),vt=b(C.internalFormat,Gt,$,C.normalized,C.colorSpace,C.isVideoTexture);gt(Lt,C);let ft,Vt=C.mipmaps,Nt=C.isVideoTexture!==!0,Bt=Ft.__version===void 0||bt===!0,le=kt.dataReady,ge=w(C,yt);if(C.isDepthTexture)vt=y(C.format===Ni,C.type),Bt&&(Nt?e.texStorage2D(i.TEXTURE_2D,1,vt,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,vt,yt.width,yt.height,0,Gt,$,null));else if(C.isDataTexture)if(Vt.length>0){Nt&&Bt&&e.texStorage2D(i.TEXTURE_2D,ge,vt,Vt[0].width,Vt[0].height);for(let It=0,ue=Vt.length;It<ue;It++)ft=Vt[It],Nt?le&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,ft.width,ft.height,Gt,$,ft.data):e.texImage2D(i.TEXTURE_2D,It,vt,ft.width,ft.height,0,Gt,$,ft.data);C.generateMipmaps=!1}else Nt?(Bt&&e.texStorage2D(i.TEXTURE_2D,ge,vt,yt.width,yt.height),le&&lt(C,yt,Gt,$)):e.texImage2D(i.TEXTURE_2D,0,vt,yt.width,yt.height,0,Gt,$,yt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Nt&&Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ge,vt,Vt[0].width,Vt[0].height,yt.depth);for(let It=0,ue=Vt.length;It<ue;It++)if(ft=Vt[It],C.format!==Xn)if(Gt!==null)if(Nt){if(le)if(C.layerUpdates.size>0){let Me=vh(ft.width,ft.height,C.format,C.type);for(let Xt of C.layerUpdates){let Be=ft.data.subarray(Xt*Me/ft.data.BYTES_PER_ELEMENT,(Xt+1)*Me/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,Xt,ft.width,ft.height,1,Gt,Be)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,0,ft.width,ft.height,yt.depth,Gt,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,It,vt,ft.width,ft.height,yt.depth,0,ft.data,0,0);else pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?le&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,0,ft.width,ft.height,yt.depth,Gt,$,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,It,vt,ft.width,ft.height,yt.depth,0,Gt,$,ft.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Nt&&Bt&&e.texStorage2D(i.TEXTURE_2D,ge,vt,Vt[0].width,Vt[0].height);for(let It=0,ue=Vt.length;It<ue;It++)ft=Vt[It],C.format!==Xn?Gt!==null?Nt?le&&e.compressedTexSubImage2D(i.TEXTURE_2D,It,0,0,ft.width,ft.height,Gt,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,It,vt,ft.width,ft.height,0,ft.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?le&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,ft.width,ft.height,Gt,$,ft.data):e.texImage2D(i.TEXTURE_2D,It,vt,ft.width,ft.height,0,Gt,$,ft.data)}else if(C.isDataArrayTexture)if(Nt){if(Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ge,vt,yt.width,yt.height,yt.depth),le)if(C.layerUpdates.size>0){let It=vh(yt.width,yt.height,C.format,C.type);for(let ue of C.layerUpdates){let Me=yt.data.subarray(ue*It/yt.data.BYTES_PER_ELEMENT,(ue+1)*It/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,yt.width,yt.height,1,Gt,$,Me)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Gt,$,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,vt,yt.width,yt.height,yt.depth,0,Gt,$,yt.data);else if(C.isData3DTexture)Nt?(Bt&&e.texStorage3D(i.TEXTURE_3D,ge,vt,yt.width,yt.height,yt.depth),le&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Gt,$,yt.data)):e.texImage3D(i.TEXTURE_3D,0,vt,yt.width,yt.height,yt.depth,0,Gt,$,yt.data);else if(C.isFramebufferTexture){if(Bt)if(Nt)e.texStorage2D(i.TEXTURE_2D,ge,vt,yt.width,yt.height);else{let It=yt.width,ue=yt.height;for(let Me=0;Me<ge;Me++)e.texImage2D(i.TEXTURE_2D,Me,vt,It,ue,0,Gt,$,null),It>>=1,ue>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let It=i.canvas;if(It.hasAttribute("layoutsubtree")||It.setAttribute("layoutsubtree","true"),yt.parentNode!==It){It.appendChild(yt),u.add(C),It.onpaint=ue=>{let Me=ue.changedElements;for(let Xt of u)Me.includes(Xt.image)&&(Xt.needsUpdate=!0)},It.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,yt);else{let Me=i.RGBA,Xt=i.RGBA,Be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Me,Xt,Be,yt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Vt.length>0){if(Nt&&Bt){let It=te(Vt[0]);e.texStorage2D(i.TEXTURE_2D,ge,vt,It.width,It.height)}for(let It=0,ue=Vt.length;It<ue;It++)ft=Vt[It],Nt?le&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,Gt,$,ft):e.texImage2D(i.TEXTURE_2D,It,vt,Gt,$,ft);C.generateMipmaps=!1}else if(Nt){if(Bt){let It=te(yt);e.texStorage2D(i.TEXTURE_2D,ge,vt,It.width,It.height)}le&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Gt,$,yt)}else e.texImage2D(i.TEXTURE_2D,0,vt,Gt,$,yt);v(C)&&C.mipmapsAutoUpdate===!0&&M(Lt),Ft.__version=kt.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function xt(B,C,ot){if(C.image.length!==6)return;let Lt=dt(B,C),bt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+ot);let kt=n.get(bt);if(bt.version!==kt.__version||Lt===!0){e.activeTexture(i.TEXTURE0+ot);let Ft=Ne.getPrimaries(Ne.workingColorSpace),_t=C.colorSpace===Ui?null:Ne.getPrimaries(C.colorSpace),yt=C.colorSpace===Ui||Ft===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Gt=C.isCompressedTexture||C.image[0].isCompressedTexture,$=C.image[0]&&C.image[0].isDataTexture,vt=[];for(let Xt=0;Xt<6;Xt++)!Gt&&!$?vt[Xt]=_(C.image[Xt],!0,s.maxCubemapSize):vt[Xt]=$?C.image[Xt].image:C.image[Xt],vt[Xt]=Wt(C,vt[Xt]);let ft=vt[0],Vt=r.convert(C.format,C.colorSpace),Nt=r.convert(C.type),Bt=b(C.internalFormat,Vt,Nt,C.normalized,C.colorSpace),le=C.isVideoTexture!==!0,ge=kt.__version===void 0||Lt===!0,It=bt.dataReady,ue=w(C,ft);gt(i.TEXTURE_CUBE_MAP,C);let Me;if(C.isDepthTexture){if(Bt=y(C.format===Ni,C.type),ge)if(le)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Bt,ft.width,ft.height);else for(let Xt=0;Xt<6;Xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Bt,ft.width,ft.height,0,Vt,Nt,null)}else if(Gt){le&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Bt,ft.width,ft.height);for(let Xt=0;Xt<6;Xt++){Me=vt[Xt].mipmaps;for(let Be=0;Be<Me.length;Be++){let je=Me[Be];C.format!==Xn?Vt!==null?le?It&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Be,0,0,je.width,je.height,Vt,je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Be,Bt,je.width,je.height,0,je.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Be,0,0,je.width,je.height,Vt,Nt,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Be,Bt,je.width,je.height,0,Vt,Nt,je.data)}}}else{if(Me=C.mipmaps,le&&ge){Me.length>0&&ue++;let Xt=te(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Bt,Xt.width,Xt.height)}for(let Xt=0;Xt<6;Xt++)if($){le?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,vt[Xt].width,vt[Xt].height,Vt,Nt,vt[Xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Bt,vt[Xt].width,vt[Xt].height,0,Vt,Nt,vt[Xt].data);for(let Be=0;Be<Me.length;Be++){let fi=Me[Be].image[Xt].image;le?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Be+1,0,0,fi.width,fi.height,Vt,Nt,fi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Be+1,Bt,fi.width,fi.height,0,Vt,Nt,fi.data)}}else{le?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,Vt,Nt,vt[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Bt,Vt,Nt,vt[Xt]);for(let Be=0;Be<Me.length;Be++){let je=Me[Be];le?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Be+1,0,0,Vt,Nt,je.image[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Be+1,Bt,Vt,Nt,je.image[Xt])}}}v(C)&&C.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),kt.__version=bt.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function Ut(B,C,ot,Lt,bt,kt){let Ft=r.convert(ot.format,ot.colorSpace),_t=r.convert(ot.type),yt=b(ot.internalFormat,Ft,_t,ot.normalized,ot.colorSpace),Gt=n.get(C),$=n.get(ot);if($.__renderTarget=C,!Gt.__hasExternalTextures){let vt=Math.max(1,C.width>>kt),ft=Math.max(1,C.height>>kt);bt===i.TEXTURE_3D||bt===i.TEXTURE_2D_ARRAY?e.texImage3D(bt,kt,yt,vt,ft,C.depth,0,Ft,_t,null):e.texImage2D(bt,kt,yt,vt,ft,0,Ft,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),wt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,bt,$.__webglTexture,0,ne(C)):(bt===i.TEXTURE_2D||bt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Lt,bt,$.__webglTexture,kt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(B,C,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,B),C.depthBuffer){let Lt=C.depthTexture,bt=Lt&&Lt.isDepthTexture?Lt.type:null,kt=y(C.stencilBuffer,bt),Ft=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(C),kt,C.width,C.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(C),kt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,kt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ft,i.RENDERBUFFER,B)}else{let Lt=C.textures;for(let bt=0;bt<Lt.length;bt++){let kt=Lt[bt],Ft=r.convert(kt.format,kt.colorSpace),_t=r.convert(kt.type),yt=b(kt.internalFormat,Ft,_t,kt.normalized,kt.colorSpace);wt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(C),yt,C.width,C.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(C),yt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,yt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(B,C,ot){let Lt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let bt=n.get(C.depthTexture);bt.__renderTarget=C;let kt=Lt?C.depthTexture.image[0]:C.depthTexture.image;(!bt.__webglTexture||kt.width!==C.width||kt.height!==C.height)&&(kt.width=C.width,kt.height=C.height,C.depthTexture.needsUpdate=!0),Lt?Y(C.depthTexture,0):H(C.depthTexture,0);let Ft=bt.__webglTexture,_t=ne(C),yt=Lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+ot:i.TEXTURE_2D,Gt=C.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Li)wt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Gt,yt,Ft,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,Gt,yt,Ft,0);else if(C.depthTexture.format===Ni)wt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Gt,yt,Ft,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,Gt,yt,Ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(B){let C=n.get(B),ot=B.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==B.depthTexture){let Lt=B.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Lt){let bt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Lt.removeEventListener("dispose",bt)};Lt.addEventListener("dispose",bt),C.__depthDisposeCallback=bt}C.__boundDepthTexture=Lt}if(B.depthTexture&&!C.__autoAllocateDepthBuffer)if(ot)for(let Lt=0;Lt<6;Lt++)Pt(C.__webglFramebuffer[Lt],B,Lt);else B.texture.mipmaps.length>0?Pt(C.__webglFramebuffer[0],B,0):Pt(C.__webglFramebuffer,B,0);else if(ot){C.__webglDepthbuffer=[];for(let Lt=0;Lt<6;Lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Lt]),C.__webglDepthbuffer[Lt]===void 0)C.__webglDepthbuffer[Lt]=i.createRenderbuffer(),Rt(C.__webglDepthbuffer[Lt],B,!1);else{let bt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=C.__webglDepthbuffer[Lt];i.bindRenderbuffer(i.RENDERBUFFER,kt),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,kt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Rt(C.__webglDepthbuffer,B,!1);else{let bt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,kt),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,kt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(B,C,ot){let Lt=n.get(B);C!==void 0&&Ut(Lt.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&Tt(B)}function qt(B){let C=B.texture,ot=n.get(B),Lt=n.get(C);B.addEventListener("dispose",L),R(B);let bt=B.textures,kt=B.isWebGLCubeRenderTarget===!0,Ft=bt.length>1;if(Ft||(Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture()),Lt.__version=C.version,a.memory.textures++),kt){ot.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(C.mipmaps.length>0){ot.__webglFramebuffer[_t]=[];for(let yt=0;yt<C.mipmaps.length;yt++)ot.__webglFramebuffer[_t][yt]=i.createFramebuffer()}else ot.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(C.mipmaps.length>0){ot.__webglFramebuffer=[];for(let _t=0;_t<C.mipmaps.length;_t++)ot.__webglFramebuffer[_t]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(Ft)for(let _t=0,yt=bt.length;_t<yt;_t++){let Gt=n.get(bt[_t]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(B.samples>0&&wt(B)===!1){ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let _t=0;_t<bt.length;_t++){let yt=bt[_t];ot.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[_t]);let Gt=r.convert(yt.format,yt.colorSpace),$=r.convert(yt.type),vt=b(yt.internalFormat,Gt,$,yt.normalized,yt.colorSpace,B.isXRRenderTarget===!0),ft=ne(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,vt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,ot.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),Rt(ot.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(kt){e.bindTexture(i.TEXTURE_CUBE_MAP,Lt.__webglTexture),gt(i.TEXTURE_CUBE_MAP,C);for(let _t=0;_t<6;_t++)if(C.mipmaps.length>0)for(let yt=0;yt<C.mipmaps.length;yt++)Ut(ot.__webglFramebuffer[_t][yt],B,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,yt);else Ut(ot.__webglFramebuffer[_t],B,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);v(C)?M(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(Ft){for(let _t=0,yt=bt.length;_t<yt;_t++){let Gt=bt[_t],$=n.get(Gt),vt=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(vt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,$.__webglTexture),gt(vt,Gt),Ut(ot.__webglFramebuffer,B,Gt,i.COLOR_ATTACHMENT0+_t,vt,0),v(Gt)&&M(vt)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(_t=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,Lt.__webglTexture),gt(_t,C),C.mipmaps.length>0)for(let yt=0;yt<C.mipmaps.length;yt++)Ut(ot.__webglFramebuffer[yt],B,C,i.COLOR_ATTACHMENT0,_t,yt);else Ut(ot.__webglFramebuffer,B,C,i.COLOR_ATTACHMENT0,_t,0);v(C)?M(_t):C.mipmaps.length>0&&i.texParameteri(_t,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&Tt(B)}function W(B){let C=B.textures;for(let ot=0,Lt=C.length;ot<Lt;ot++){let bt=C[ot];if(v(bt)&&bt.mipmapsAutoUpdate===!0){let kt=S(B),Ft=n.get(bt).__webglTexture;e.bindTexture(kt,Ft),M(kt),e.unbindTexture()}}}let he=[];function Yt(B){if(B.samples>0){if(wt(B)===!1){let C=B.textures,ot=B.width,Lt=B.height,bt=i.COLOR_BUFFER_BIT,kt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=n.get(B),_t=C.length>1;if(_t)for(let Gt=0;Gt<C.length;Gt++)e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Gt=0;Gt<C.length;Gt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(bt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(bt|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Gt]);let $=n.get(C[Gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,ot,Lt,0,0,ot,Lt,bt,i.NEAREST),c===!0&&(he.length=0,he.push(i.COLOR_ATTACHMENT0+Gt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&he.push(kt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Gt=0;Gt<C.length;Gt++){e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Gt]);let $=n.get(C[Gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.TEXTURE_2D,$,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&c){let C=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function ne(B){return Math.min(s.maxSamples,B.samples)}function wt(B){let C=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ae(B){let C=a.render.frame;h.get(B)!==C&&(h.set(B,C),B.update())}function Wt(B,C){let ot=B.colorSpace,Lt=B.format,bt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||ot!==Ar&&ot!==Ui&&(Ne.getTransfer(ot)===Ve?(Lt!==Xn||bt!==Fn)&&pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_e("WebGLTextures: Unsupported texture color space:",ot)),C}function te(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=K,this.resetTextureUnits=U,this.getTextureUnits=z,this.setTextureUnits=G,this.setTexture2D=H,this.setTexture2DArray=nt,this.setTexture3D=at,this.setTextureCube=Y,this.rebindTextures=Ht,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=wt,this.dispose=N}function Zx(i,t){function e(n,s=Ui){let r,a=Ne.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ih)return i.BYTE;if(n===sh)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===nc)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===oh)return i.ALPHA;if(n===ch)return i.RGB;if(n===Xn)return i.RGBA;if(n===Li)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===rc)return i.RED;if(n===ac)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===oc)return i.RG_INTEGER;if(n===cc)return i.RGBA_INTEGER;if(n===ra||n===aa||n===oa||n===ca)if(a===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===hc||n===uc||n===fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===pc||n===mc||n===gc||n===xc||n===la||n===_c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dc||n===pc)return a===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gc)return r.COMPRESSED_R11_EAC;if(n===xc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===la)return r.COMPRESSED_RG11_EAC;if(n===_c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mc||n===yc||n===vc||n===Sc||n===bc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ic)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dc||n===Nc||n===Uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dc)return a===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oc||n===Fc||n===ha||n===Bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$x=`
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

}`,Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new On({vertexShader:Jx,fragmentShader:$x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Zr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends gi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,m=null,x=typeof XRWebGLBinding<"u",d=new Uh,g={},_=e.getContextAttributes(),v=null,M=null,S=[],b=[],y=new ee,w=null,R=null,E=new Rn;E.viewport=new Ze;let T=new Rn;T.viewport=new Ze;let L=[E,T],P=new Ko,A=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let H=S[V];return H===void 0&&(H=new qs,S[V]=H),H.getTargetRaySpace()},this.getControllerGrip=function(V){let H=S[V];return H===void 0&&(H=new qs,S[V]=H),H.getGripSpace()},this.getHand=function(V){let H=S[V];return H===void 0&&(H=new qs,S[V]=H),H.getHandSpace()};function O(V){let H=b.indexOf(V.inputSource);if(H===-1)return;let nt=S[H];nt!==void 0&&(nt.update(V.inputSource,V.frame,l||a),nt.dispatchEvent({type:V.type,data:V.inputSource}))}function F(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",k);for(let V=0;V<S.length;V++){let H=b[V];H!==null&&(b[V]=null,S[V].disconnect(H))}A=null,N=null,d.reset();for(let V in g)delete g[V];if(t.setRenderTarget(v),p=null,f=null,u=null,s=null,M=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(y.width,y.height,!1),R!==null){let V=R.camera;V.fov=R.fov,V.zoom=R.zoom,V.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",F),s.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,at=null,Y=null;_.depth&&(Y=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=_.stencil?Ni:Li,at=_.stencil?_s:li);let tt={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Vn(f.textureWidth,f.textureHeight,{format:Xn,type:Fn,depthTexture:new Di(f.textureWidth,f.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let nt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Vn(p.framebufferWidth,p.framebufferHeight,{format:Xn,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function k(V){for(let H=0;H<V.removed.length;H++){let nt=V.removed[H],at=b.indexOf(nt);at>=0&&(b[at]=null,S[at].disconnect(nt))}for(let H=0;H<V.added.length;H++){let nt=V.added[H],at=b.indexOf(nt);if(at===-1){for(let tt=0;tt<S.length;tt++)if(tt>=b.length){b.push(nt),at=tt;break}else if(b[tt]===null){b[tt]=nt,at=tt;break}if(at===-1)break}let Y=S[at];Y&&Y.connect(nt)}}function D(V,H){H===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(H.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let H=V.near,nt=V.far;d.texture!==null&&(d.depthNear>0&&(H=d.depthNear),d.depthFar>0&&(nt=d.depthFar)),P.near=T.near=E.near=H,P.far=T.far=E.far=nt,(A!==P.near||N!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),A=P.near,N=P.far),P.layers.mask=V.layers.mask|6,E.layers.mask=P.layers.mask&-5,T.layers.mask=P.layers.mask&-3;let at=V.parent,Y=P.cameras;D(P,at);for(let tt=0;tt<Y.length;tt++)D(Y[tt],at);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&V.isPerspectiveCamera&&(R={camera:V,fov:V.fov,zoom:V.zoom}),U(V,P,at)};function U(V,H,nt){nt===null?V.matrix.copy(H.matrixWorld):(V.matrix.copy(nt.matrixWorld),V.matrix.invert(),V.matrix.multiply(H.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(H.projectionMatrix),V.projectionMatrixInverse.copy(H.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=bo*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(P)},this.getCameraTexture=function(V){return g[V]};let z=null;function G(V,H){if(h=H.getViewerPose(l||a),m=H,h!==null){let nt=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let at=!1;nt.length!==P.cameras.length&&(P.cameras.length=0,at=!0);for(let et=0;et<nt.length;et++){let gt=nt[et],dt=null;if(p!==null)dt=p.getViewport(gt);else{let lt=u.getViewSubImage(f,gt);dt=lt.viewport,et===0&&(t.setRenderTargetTextures(M,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(M))}let ut=L[et];ut===void 0&&(ut=new Rn,ut.layers.enable(et),ut.viewport=new Ze,L[et]=ut),ut.matrix.fromArray(gt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(gt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(dt.x,dt.y,dt.width,dt.height),et===0&&(P.matrix.copy(ut.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),at===!0&&P.cameras.push(ut)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let et=u.getDepthInformation(nt[0]);et&&et.isValid&&et.texture&&d.init(et,s.renderState)}if(Y&&Y.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let et=0;et<nt.length;et++){let gt=nt[et].camera;if(gt){let dt=g[gt];dt||(dt=new zr,g[gt]=dt);let ut=u.getCameraImage(gt);dt.sourceTexture=ut}}}}for(let nt=0;nt<S.length;nt++){let at=b[nt],Y=S[nt];at!==null&&Y!==void 0&&Y.update(at,H,l||a)}z&&z(V,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),m=null}let K=new nd;K.setAnimationLoop(G),this.setAnimationLoop=function(V){z=V},this.dispose=function(){}}},Kx=new Pe,fd=new ve;fd.set(-1,0,0,0,1,0,0,0,1);function Qx(i,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function n(d,g){g.color.getRGB(d.fogColor.value,_h(i)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function s(d,g,_,v,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(d,g):g.isMeshLambertMaterial?(r(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(d,g),u(d,g)):g.isMeshPhongMaterial?(r(d,g),h(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(d,g),f(d,g),g.isMeshPhysicalMaterial&&p(d,g,M)):g.isMeshMatcapMaterial?(r(d,g),m(d,g)):g.isMeshDepthMaterial?r(d,g):g.isMeshDistanceMaterial?(r(d,g),x(d,g)):g.isMeshNormalMaterial?r(d,g):g.isLineBasicMaterial?(a(d,g),g.isLineDashedMaterial&&o(d,g)):g.isPointsMaterial?c(d,g,_,v):g.isSpriteMaterial?l(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===Pn&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===Pn&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);let _=t.get(g),v=_.envMap,M=_.envMapRotation;v&&(d.envMap.value=v,d.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(fd),d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}function a(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}function o(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function c(d,g,_,v){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*_,d.scale.value=v*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function l(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function h(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function u(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function f(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function p(d,g,_){d.ior.value=g.ior,g.diffuseRoughness>0&&(d.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Pn&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.retroreflectivity>0&&(d.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}function m(d,g){g.matcap&&(d.matcap.value=g.matcap)}function x(d,g){let _=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jx(i,t,e,n){let s={},r={};function a(_,v){let M=v.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,v){let M=s[_.id];M===void 0&&(m(_),M=c(_),s[_.id]=M,_.addEventListener("dispose",d));let S=v.program;n.updateUBOMapping(_,S);let b=t.render.frame;r[_.id]!==b&&(l(_),r[_.id]=b)}function c(_){let v=i.createBuffer(),M=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function l(_){let v=s[_.id],M=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,y=M.length;b<y;b++){let w=M[b];if(Array.isArray(w))for(let R=0,E=w.length;R<E;R++)h(w[R],b,R,S);else h(w,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,v,M,S){if(f(_,v,M,S)===!0){let b=_.__offset,y=_.value;if(Array.isArray(y)){let w=0;for(let R=0;R<y.length;R++){let E=y[R],T=x(E,!0);u(E,_.__data,w),w+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function u(_,v,M){typeof _=="number"||typeof _=="boolean"?v[M]=_:_.isMatrix3?(v[M]=_.elements[0],v[M+1]=_.elements[1],v[M+2]=_.elements[2],v[M+3]=0,v[M+4]=_.elements[3],v[M+5]=_.elements[4],v[M+6]=_.elements[5],v[M+7]=0,v[M+8]=_.elements[6],v[M+9]=_.elements[7],v[M+10]=_.elements[8],v[M+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-M),M):_.toArray(v,M)}function f(_,v,M,S){let b=_.value,y=v+"_"+M;if(Array.isArray(b)){S[y]===void 0&&(S[y]=[]);let w=S[y],R=!1;for(let E=0;E<b.length;E++)p(b[E],w,E)===!0&&(R=!0);return R}return p(b,S,y)}function p(_,v,M){if(v[M]===void 0)return typeof _=="number"||typeof _=="boolean"?v[M]=_:ArrayBuffer.isView(_)?v[M]=_.slice():v[M]=_.clone(),!0;{let S=v[M];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return v[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function m(_){let v=_.uniforms,M=0,S=16;for(let y=0,w=v.length;y<w;y++){let R=Array.isArray(v[y])?v[y]:[v[y]];for(let E=0,T=R.length;E<T;E++){let L=R[E],P=Array.isArray(L.value)?L.value:[L.value],A=Array.isArray(v[y])||Array.isArray(L.value),N=M;for(let F=0,k=P.length;F<k;F++){let D=P[F],U=x(D,A),z=M%S,G=z%U.boundary,K=z+G;M+=G,K!==0&&S-K<U.storage&&(M+=S-K),F===0&&(N=M),M+=U.storage}let O=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new O((M-N)/Float32Array.BYTES_PER_ELEMENT),L.__offset=N}}let b=M%S;return b>0&&(M+=S-b),_.__size=M,_.__cache={},this}function x(_,v){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):pe("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(_){let v=_.target;v.removeEventListener("dispose",d),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var t_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function e_(){return vi===null&&(vi=new cs(t_,16,16,Ji,hi),vi.name="DFG_LUT",vi.minFilter=pn,vi.magFilter=pn,vi.wrapS=mi,vi.wrapT=mi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var Gc=class{constructor(t={}){let{canvas:e=Sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Fn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=p,d=new Set([cc,oc,ac]),g=new Set([Fn,li,tr,_s,ic,sc]),_=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},S=null,b=null,y=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,T=!1,L=null,P=null,A=null,N=null;this._outputColorSpace=An;let O=0,F=0,k=null,D=-1,U=null,z=new Ze,G=new Ze,K=null,V=new pt(0),H=0,nt=e.width,at=e.height,Y=1,tt=null,it=null,et=new Ze(0,0,nt,at),gt=new Ze(0,0,nt,at),dt=!1,ut=new Mi,lt=new Ao,ht=!1,xt=!1,Ut=new Pe,Rt=new st,Pt=new Ze,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function qt(){return k===null?Y:1}let W=n;function he(I,Z){return e.getContext(I,Z)}let Yt,ne,wt,ae,Wt,te,B,C,ot,Lt,bt,kt,Ft,_t,yt,Gt,$,vt,ft,Vt,Nt,Bt,le;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ue,!1),e.addEventListener("webglcontextrestored",Me,!1),e.addEventListener("webglcontextcreationerror",Xt,!1),W===null){let Z="webgl2";if(W=he(Z,I),W===null)throw he(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ge()}catch(I){throw e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Me,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),_e("WebGLRenderer: "+I.message),I}function ge(){Yt=new f1(W),Yt.init(),Nt=new Zx(W,Yt),ne=new e1(W,Yt,t,Nt),wt=new qx(W,Yt),ne.reversedDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),P=W.createFramebuffer(),A=W.createFramebuffer(),N=W.createFramebuffer(),ae=new m1(W),Wt=new Lx,te=new Yx(W,Yt,wt,Wt,ne,Nt,ae),B=new u1(E),C=new xm(W),Bt=new jg(W,C),ot=new d1(W,C,ae,Bt),Lt=new x1(W,ot,C,Bt,ae),vt=new g1(W,ne,te),yt=new n1(Wt),bt=new Px(E,B,Yt,ne,Bt,yt),kt=new Qx(E,Wt),Ft=new Nx,_t=new kx(Yt),$=new Qg(E,B,wt,Lt,m,c),Gt=new Xx(E,Lt,ne),le=new jx(W,ae,ne,wt),ft=new t1(W,Yt,ae),Vt=new p1(W,Yt,ae),ae.programs=bt.programs,E.capabilities=ne,E.extensions=Yt,E.properties=Wt,E.renderLists=Ft,E.shadowMap=Gt,E.state=wt,E.info=ae}x!==Fn&&(R=new M1(x,e.width,e.height,o,s,r));let It=new Oh(E,W);this.xr=It,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let I=Yt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Yt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(I){I!==void 0&&(Y=I,this.setSize(nt,at,!1))},this.getSize=function(I){return I.set(nt,at)},this.setSize=function(I,Z,rt=!0){if(It.isPresenting){pe("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=I,at=Z,e.width=Math.floor(I*Y),e.height=Math.floor(Z*Y),rt===!0&&(e.style.width=I+"px",e.style.height=Z+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,I,Z)},this.getDrawingBufferSize=function(I){return I.set(nt*Y,at*Y).floor()},this.setDrawingBufferSize=function(I,Z,rt){nt=I,at=Z,Y=rt,e.width=Math.floor(I*rt),e.height=Math.floor(Z*rt),this.setViewport(0,0,I,Z)},this.setEffects=function(I){if(x===Fn){_e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let Z=0;Z<I.length;Z++)if(I[Z].isOutputPass===!0){pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(z)},this.getViewport=function(I){return I.copy(et)},this.setViewport=function(I,Z,rt,j){I.isVector4?et.set(I.x,I.y,I.z,I.w):et.set(I,Z,rt,j),wt.viewport(z.copy(et).multiplyScalar(qt()).round())},this.getScissor=function(I){return I.copy(gt)},this.setScissor=function(I,Z,rt,j){I.isVector4?gt.set(I.x,I.y,I.z,I.w):gt.set(I,Z,rt,j),wt.scissor(G.copy(gt).multiplyScalar(qt()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(I){wt.setScissorTest(dt=I)},this.setOpaqueSort=function(I){tt=I},this.setTransparentSort=function(I){it=I},this.getClearColor=function(I){return I.copy($.getClearColor())},this.setClearColor=function(){$.setClearColor(...arguments)},this.getClearAlpha=function(){return $.getClearAlpha()},this.setClearAlpha=function(){$.setClearAlpha(...arguments)},this.clear=function(I=!0,Z=!0,rt=!0){let j=0;if(I){let X=!1;if(k!==null){let St=k.texture.format;X=d.has(St)}if(X){let St=k.texture.type,zt=g.has(St),Ot=$.getClearColor(),$t=$.getClearAlpha(),oe=Ot.r,ye=Ot.g,Ae=Ot.b;zt?(_[0]=oe,_[1]=ye,_[2]=Ae,_[3]=$t,W.clearBufferuiv(W.COLOR,0,_)):(v[0]=oe,v[1]=ye,v[2]=Ae,v[3]=$t,W.clearBufferiv(W.COLOR,0,v))}else j|=W.COLOR_BUFFER_BIT}Z&&(j|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(j|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&W.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),L=I},this.dispose=function(){e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Me,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),$.dispose(),Ft.dispose(),_t.dispose(),te.dispose(),Wt.dispose(),B.dispose(),Lt.dispose(),ot.dispose(),Bt.dispose(),le.dispose(),bt.dispose(),It.dispose(),It.removeEventListener("sessionstart",Ua),It.removeEventListener("sessionend",Oa),di.stop()};function ue(I){I.preventDefault(),mh("WebGLRenderer: Context Lost."),T=!0}function Me(){mh("WebGLRenderer: Context Restored."),T=!1;let I=ae.autoReset,Z=Gt.enabled,rt=Gt.autoUpdate,j=Gt.needsUpdate,X=Gt.type;ge(),ae.autoReset=I,Gt.enabled=Z,Gt.autoUpdate=rt,Gt.needsUpdate=j,Gt.type=X}function Xt(I){_e("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Be(I){let Z=I.target;Z.removeEventListener("dispose",Be),je(Z)}function je(I){fi(I),Wt.remove(I)}function fi(I){let Z=Wt.get(I).programs;Z!==void 0&&(Z.forEach(function(rt){bt.releaseProgram(rt)}),I.isShaderMaterial&&bt.releaseShaderCache(I))}this.renderBufferDirect=function(I,Z,rt,j,X,St){Z===null&&(Z=Tt);let zt=X.isMesh&&X.matrixWorld.determinantAffine()<0,Ot=Jt(I,Z,rt,j,X);wt.setMaterial(j,zt);let $t=rt.index,oe=1;if(j.wireframe===!0){if($t=ot.getWireframeAttribute(rt),$t===void 0)return;oe=2}let ye=rt.drawRange,Ae=rt.attributes.position,ie=ye.start*oe,Ee=(ye.start+ye.count)*oe;St!==null&&(ie=Math.max(ie,St.start*oe),Ee=Math.min(Ee,(St.start+St.count)*oe)),$t!==null?(ie=Math.max(ie,0),Ee=Math.min(Ee,$t.count)):Ae!=null&&(ie=Math.max(ie,0),Ee=Math.min(Ee,Ae.count));let qe=Ee-ie;if(qe<0||qe===1/0)return;Bt.setup(X,j,Ot,rt,$t);let Ge,ke=ft;if($t!==null&&(Ge=C.get($t),ke=Vt,ke.setIndex(Ge)),X.isMesh)j.wireframe===!0?(wt.setLineWidth(j.wireframeLinewidth*qt()),ke.setMode(W.LINES)):ke.setMode(W.TRIANGLES);else if(X.isLine){let xn=j.linewidth;xn===void 0&&(xn=1),wt.setLineWidth(xn*qt()),X.isLineSegments?ke.setMode(W.LINES):X.isLineLoop?ke.setMode(W.LINE_LOOP):ke.setMode(W.LINE_STRIP)}else X.isPoints?ke.setMode(W.POINTS):X.isSprite&&ke.setMode(W.TRIANGLES);if(X.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))ke.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let xn=X._multiDrawStarts,re=X._multiDrawCounts,Tn=X._multiDrawCount,ze=$t?C.get($t).bytesPerElement:1,ns=Wt.get(j).currentProgram.getUniforms();for(let _n=0;_n<Tn;_n++)ns.setValue(W,"_gl_DrawID",_n),ke.render(xn[_n]/ze,re[_n])}else if(X.isInstancedMesh)ke.renderInstances(ie,qe,X.count);else if(rt.isInstancedBufferGeometry){let xn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,re=Math.min(rt.instanceCount,xn);ke.renderInstances(ie,qe,re)}else ke.render(ie,qe)};function Na(I,Z,rt,j){L!==null&&I.isNodeMaterial&&L.setObject(j,I),ht===!0&&yt.setState(I,rt,!1),I.transparent===!0&&I.side===be&&I.forceSinglePass===!1?(I.side=Pn,I.needsUpdate=!0,Et(I,Z,j),I.side=Zi,I.needsUpdate=!0,Et(I,Z,j),I.side=be):Et(I,Z,j)}this.compile=function(I,Z,rt=null){rt===null&&(rt=I),L!==null&&L.renderStart(I,Z,rt),b=_t.get(rt),b.init(Z),w.push(b),rt.traverseVisible(function(X){X.isLight&&X.layers.test(Z.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),I!==rt&&I.traverseVisible(function(X){X.isLight&&X.layers.test(Z.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),xt=this.localClippingEnabled,ht=yt.init(this.clippingPlanes,xt),ht===!0&&yt.setGlobalState(this.clippingPlanes,Z),L!==null&&Gt.render(b.state.shadowsArray,rt,Z);let j=new Set;return I.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let St=X.material;if(St)if(Array.isArray(St))for(let zt=0;zt<St.length;zt++){let Ot=St[zt];Na(Ot,rt,Z,X),j.add(Ot)}else Na(St,rt,Z,X),j.add(St)}),b=w.pop(),L!==null&&L.renderEnd(),j},this.compileAsync=function(I,Z,rt=null){let j=this.compile(I,Z,rt);return new Promise(X=>{function St(){if(j.forEach(function(zt){let $t=Wt.get(zt).currentProgram;($t===void 0||$t.isReady())&&j.delete(zt)}),j.size===0){X(I);return}setTimeout(St,10)}Yt.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let ws=null;function pr(I){ws&&ws(I)}function Ua(){di.stop()}function Oa(){di.start()}let di=new nd;di.setAnimationLoop(pr),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(I){ws=I,It.setAnimationLoop(I),I===null?di.stop():di.start()},It.addEventListener("sessionstart",Ua),It.addEventListener("sessionend",Oa),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0){_e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;L!==null&&L.renderStart(I,Z);let rt=It.enabled===!0&&It.isPresenting===!0,j=R!==null&&(k===null||rt)&&R.begin(E,k);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),It.enabled===!0&&It.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(It.cameraAutoUpdate===!0&&It.updateCamera(Z),Z=It.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,Z,k),b=_t.get(I,w.length),b.init(Z),b.state.textureUnits=te.getTextureUnits(),w.push(b),Ut.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?lt.setFromArrayCamera(Z):ut.setFromProjectionMatrix(Ut,$n,Z.reversedDepth),xt=this.localClippingEnabled,ht=yt.init(this.clippingPlanes,xt),S=Ft.get(I,y.length),S.init(),y.push(S),this.info.render.frame++,It.enabled===!0&&It.isPresenting===!0){let zt=E.xr.getDepthSensingMesh();zt!==null&&es(zt,Z,-1/0,E.sortObjects)}es(I,Z,0,E.sortObjects),S.finish(),L!==null&&L.updateLights(b.state.lightsArray),E.sortObjects===!0&&S.sort(tt,it),Ht=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,Ht&&$.addToRenderList(S,I),this.info.autoReset===!0&&this.info.reset(),ht===!0&&yt.beginShadows();let X=b.state.shadowsArray;if(Gt.render(X,I,Z),ht===!0&&yt.endShadows(),(j&&R.hasRenderPass())===!1){let zt=S.opaque,Ot=S.transmissive;if(b.setupLights(),Z.isArrayCamera){let $t=Z.cameras;if(Ot.length>0)for(let oe=0,ye=$t.length;oe<ye;oe++){let Ae=$t[oe];Ba(zt,Ot,I,Ae)}Ht&&$.render(I);for(let oe=0,ye=$t.length;oe<ye;oe++){let Ae=$t[oe];Fa(S,I,Ae,Ae.viewport)}}else Ot.length>0&&Ba(zt,Ot,I,Z),Ht&&$.render(I),Fa(S,I,Z)}k!==null&&F===0&&(te.updateMultisampleRenderTarget(k),te.updateRenderTargetMipmap(k)),j&&R.end(E),I.isScene===!0&&I.onAfterRender(E,I,Z),Bt.resetDefaultState(),D=-1,U=null,w.pop(),w.length>0?(b=w[w.length-1],te.setTextureUnits(b.state.textureUnits),ht===!0&&yt.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,L!==null&&L.renderEnd()};function es(I,Z,rt,j){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)rt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Z);else if(I.isLight)b.pushLight(I),I.castShadow&&b.pushShadow(I);else if(I.isSprite){let zt=Z.isArrayCamera?lt:ut;if(!I.frustumCulled||I.intersectsFrustum(zt)){j&&Pt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ut);let Ot=Lt.update(I),$t=I.material;$t.visible&&S.push(I,Ot,$t,rt,Pt.z,null,Z)}}else if(I.isMesh||I.isLine||I.isPoints){let zt=Z.isArrayCamera?lt:ut;if(!I.frustumCulled||I.intersectsFrustum(zt)){let Ot=Lt.update(I),$t=I.material;if(j&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Pt.copy(I.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Pt.copy(Ot.boundingSphere.center)),Pt.applyMatrix4(I.matrixWorld).applyMatrix4(Ut)),Array.isArray($t)){let oe=Ot.groups;for(let ye=0,Ae=oe.length;ye<Ae;ye++){let ie=oe[ye],Ee=$t[ie.materialIndex];Ee&&Ee.visible&&S.push(I,Ot,Ee,rt,Pt.z,ie,Z)}}else $t.visible&&S.push(I,Ot,$t,rt,Pt.z,null,Z)}}}let St=I.children;for(let zt=0,Ot=St.length;zt<Ot;zt++)es(St[zt],Z,rt,j)}function Fa(I,Z,rt,j){let{opaque:X,transmissive:St,transparent:zt}=I;b.setupLightsView(rt),ht===!0&&yt.setGlobalState(E.clippingPlanes,rt),j&&wt.viewport(z.copy(j)),X.length>0&&Oi(X,Z,rt),St.length>0&&Oi(St,Z,rt),zt.length>0&&Oi(zt,Z,rt),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Ba(I,Z,rt,j){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[j.id]===void 0){let ie=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[j.id]=new Vn(1,1,{generateMipmaps:!0,type:ie?hi:Fn,minFilter:ci,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ne.workingColorSpace})}let St=b.state.transmissionRenderTarget[j.id],zt=j.viewport||z;St.setSize(zt.z*E.transmissionResolutionScale,zt.w*E.transmissionResolutionScale);let Ot=E.getRenderTarget(),$t=E.getActiveCubeFace(),oe=E.getActiveMipmapLevel();E.setRenderTarget(St),E.getClearColor(V),H=E.getClearAlpha(),H<1&&E.setClearColor(16777215,.5),E.clear(),Ht&&$.render(rt);let ye=E.toneMapping;E.toneMapping=yi;let Ae=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),b.setupLightsView(j),ht===!0&&yt.setGlobalState(E.clippingPlanes,j),Oi(I,rt,j),te.updateMultisampleRenderTarget(St),te.updateRenderTargetMipmap(St),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Ee=0,qe=Z.length;Ee<qe;Ee++){let Ge=Z[Ee],{object:ke,geometry:xn,material:re,group:Tn}=Ge;if(re.side===be&&ke.layers.test(j.layers)){let ze=re.side;re.side=Pn,re.needsUpdate=!0,Q(ke,rt,j,xn,re,Tn),re.side=ze,re.needsUpdate=!0,ie=!0}}ie===!0&&(te.updateMultisampleRenderTarget(St),te.updateRenderTargetMipmap(St))}E.setRenderTarget(Ot,$t,oe),E.setClearColor(V,H),Ae!==void 0&&(j.viewport=Ae),E.toneMapping=ye}function Oi(I,Z,rt){let j=Z.isScene===!0?Z.overrideMaterial:null;for(let X=0,St=I.length;X<St;X++){let zt=I[X],{object:Ot,geometry:$t,group:oe}=zt,ye=zt.material;ye.allowOverride===!0&&j!==null&&(ye=j),Ot.layers.test(rt.layers)&&Q(Ot,Z,rt,$t,ye,oe)}}function Q(I,Z,rt,j,X,St){L!==null&&X.isNodeMaterial&&L.setObject(I,X),I.onBeforeRender(E,Z,rt,j,X,St),I.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),X.onBeforeRender(E,Z,rt,j,I,St),X.transparent===!0&&X.side===be&&X.forceSinglePass===!1?(X.side=Pn,X.needsUpdate=!0,E.renderBufferDirect(rt,Z,j,X,I,St),X.side=Zi,X.needsUpdate=!0,E.renderBufferDirect(rt,Z,j,X,I,St),X.side=be):E.renderBufferDirect(rt,Z,j,X,I,St),I.onAfterRender(E,Z,rt,j,X,St)}function ct(I){let Z=0;for(let rt of I)rt.texture!==null&&Z++;return Z}function Et(I,Z,rt){Z.isScene!==!0&&(Z=Tt);let j=Wt.get(I),X=b.state.lights,St=b.state.shadowsArray,zt=X.state.version,Ot=bt.getParameters(I,X.state,St,Z,rt,b.state.lightProbeGridArray),$t=bt.getProgramCacheKey(Ot),oe=j.programs;j.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Z.environment:null,j.fog=Z.fog;let ye=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;j.envMap=B.get(I.envMap||j.environment,ye),j.envMapRotation=j.environment!==null&&I.envMap===null?Z.environmentRotation:I.envMapRotation,oe===void 0&&(I.addEventListener("dispose",Be),oe=new Map,j.programs=oe,j.programVariants=new Map);let Ae=oe.get($t);if(Ae!==void 0){if(j.currentProgram===Ae&&j.lightsStateVersion===zt)return ce(I,Ot),Ae}else Ot.uniforms=bt.getUniforms(I),L!==null&&I.isNodeMaterial&&L.build(I,rt,Ot),I.onBeforeCompile(Ot,E),Ae=bt.acquireProgram(Ot,$t),oe.set($t,Ae),j.uniforms=Ot.uniforms;let ie=j.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(ie.clippingPlanes=yt.uniform),ce(I,Ot),j.needsLights=xe(I),j.lightsStateVersion=zt,j.needsLights&&(ie.ambientLightColor.value=X.state.ambient,ie.lightProbe.value=X.state.probe,ie.sunLights.value=X.state.sun,ie.sunLightShadows.value=X.state.sunShadow,ie.directionalLights.value=X.state.directional,ie.directionalLightShadows.value=X.state.directionalShadow,ie.spotLights.value=X.state.spot,ie.spotLightShadows.value=X.state.spotShadow,ie.rectAreaLights.value=X.state.rectArea,ie.ltc_1.value=X.state.rectAreaLTC1,ie.ltc_2.value=X.state.rectAreaLTC2,ie.pointLights.value=X.state.point,ie.pointLightShadows.value=X.state.pointShadow,ie.hemisphereLights.value=X.state.hemi,ie.sunShadowMatrix.value=X.state.sunShadowMatrix,ie.sunShadowCascade.value=X.state.sunShadowCascade,ie.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ie.spotLightMatrix.value=X.state.spotLightMatrix,ie.spotLightMap.value=X.state.spotLightMap,ie.pointShadowMatrix.value=X.state.pointShadowMatrix),j.numLightProbeGrids=ct(b.state.lightProbeGridArray),j.currentProgram=Ae,j.uniformsList=null,Ae}function Qt(I,Z,rt,j,X){let St=Wt.get(I),zt=St.currentProgram.id+","+j+","+X,Ot=St.programVariants.get(zt);return Ot===void 0?(Ot=Et(I,Z,rt),St.programVariants.set(zt,Ot)):(St.currentProgram=Ot,St.uniformsList=null,St.outputColorSpace=j,St.toneMapping=X),Ot}function Zt(I){if(I.uniformsList===null){let Z=I.currentProgram.getUniforms();I.uniformsList=nr.seqWithValue(Z.seq,I.uniforms)}return I.uniformsList}function ce(I,Z){let rt=Wt.get(I);rt.outputColorSpace=Z.outputColorSpace,rt.batching=Z.batching,rt.batchingColor=Z.batchingColor,rt.instancing=Z.instancing,rt.instancingColor=Z.instancingColor,rt.instancingMorph=Z.instancingMorph,rt.skinning=Z.skinning,rt.morphTargets=Z.morphTargets,rt.morphNormals=Z.morphNormals,rt.morphColors=Z.morphColors,rt.morphTargetsCount=Z.morphTargetsCount,rt.numClippingPlanes=Z.numClippingPlanes,rt.numIntersection=Z.numClipIntersection,rt.vertexAlphas=Z.vertexAlphas,rt.vertexTangents=Z.vertexTangents,rt.toneMapping=Z.toneMapping}function Jt(I,Z,rt,j,X){Z.isScene!==!0&&(Z=Tt),te.resetTextureUnits();let St=Z.fog,zt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?Z.environment:null,Ot=k===null?E.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ne.workingColorSpace,$t=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,oe=B.get(j.envMap||zt,$t),ye=j.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Ae=!!rt.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ie=!!rt.morphAttributes.position,Ee=!!rt.morphAttributes.normal,qe=!!rt.morphAttributes.color,Ge=yi;j.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ge=E.toneMapping);let ke=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,xn=ke!==void 0?ke.length:0,re=Wt.get(j),Tn=b.state.lights;if(ht===!0&&(xt===!0||I!==U)){let Ke=I===U&&j.id===D;yt.setState(j,I,Ke)}let ze=!1,ns=!1;j.version===re.__version?re.needsLights&&re.lightsStateVersion!==Tn.state.version||X.isBatchedMesh&&re.batching===!1||!X.isBatchedMesh&&re.batching===!0||X.isBatchedMesh&&re.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&re.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&re.instancing===!1||!X.isInstancedMesh&&re.instancing===!0||X.isSkinnedMesh&&re.skinning===!1||!X.isSkinnedMesh&&re.skinning===!0||X.isInstancedMesh&&re.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&re.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&re.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&re.instancingMorph===!1&&X.morphTexture!==null||re.envMap!==oe||j.fog===!0&&re.fog!==St||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==yt.numPlanes||re.numIntersection!==yt.numIntersection)||re.vertexAlphas!==ye||re.vertexTangents!==Ae||re.morphTargets!==ie||re.morphNormals!==Ee||re.morphColors!==qe||re.morphTargetsCount!==xn||re.numLightProbeGrids!==ct(b.state.lightProbeGridArray)?ze=!0:(re.outputColorSpace!==Ot||re.toneMapping!==Ge)&&(ns=!0):(ze=!0,re.__version=j.version);let _n=re.currentProgram;(ze===!0||ns===!0)&&(_n=ns===!0?Qt(j,Z,X,Ot,Ge):Et(j,Z,X),L&&j.isNodeMaterial&&L.onUpdateProgram(j,_n,re));let za=!1,Fi=!1,is=!1,Oe=_n.getUniforms(),dn=re.uniforms;if(wt.useProgram(_n.program)&&(za=!0,Fi=!0,is=!0),j.id!==D&&(D=j.id,Fi=!0),za||U!==I){wt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Oe.setValue(W,"projectionMatrix",I.projectionMatrix),Oe.setValue(W,"viewMatrix",I.matrixWorldInverse);let cn=Oe.map.cameraPosition;cn!==void 0&&cn.setValue(W,Rt.setFromMatrixPosition(I.matrixWorld)),ne.logarithmicDepthBuffer&&Oe.setValue(W,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Oe.setValue(W,"isOrthographic",I.isOrthographicCamera===!0),U!==I&&(U=I,Fi=!0,is=!0)}if(re.needsLights&&(Tn.state.sunShadowMap.length>0&&Oe.setValue(W,"sunShadowMap",Tn.state.sunShadowMap,te),Tn.state.directionalShadowMap.length>0&&Oe.setValue(W,"directionalShadowMap",Tn.state.directionalShadowMap,te),Tn.state.spotShadowMap.length>0&&Oe.setValue(W,"spotShadowMap",Tn.state.spotShadowMap,te),Tn.state.pointShadowMap.length>0&&Oe.setValue(W,"pointShadowMap",Tn.state.pointShadowMap,te)),X.isSkinnedMesh){Oe.setOptional(W,X,"bindMatrix"),Oe.setOptional(W,X,"bindMatrixInverse");let Ke=X.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Oe.setValue(W,"boneTexture",Ke.boneTexture,te))}X.isBatchedMesh&&(Oe.setOptional(W,X,"batchingTexture"),Oe.setValue(W,"batchingTexture",X._matricesTexture,te),Oe.setOptional(W,X,"batchingIdTexture"),Oe.setValue(W,"batchingIdTexture",X._indirectTexture,te),Oe.setOptional(W,X,"batchingColorTexture"),X._colorsTexture!==null&&Oe.setValue(W,"batchingColorTexture",X._colorsTexture,te));let ei=rt.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&vt.update(X,rt,_n),(Fi||re.receiveShadow!==X.receiveShadow)&&(re.receiveShadow=X.receiveShadow,Oe.setValue(W,"receiveShadow",X.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&Z.environment!==null&&(dn.envMapIntensity.value=Z.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=e_()),Fi){if(Oe.setValue(W,"toneMappingExposure",E.toneMappingExposure),re.needsLights&&se(dn,is),St&&j.fog===!0&&kt.refreshFogUniforms(dn,St),kt.refreshMaterialUniforms(dn,j,Y,at,b.state.transmissionRenderTarget[I.id]),re.needsLights&&re.numLightProbeGrids>0){let Ke=M,cn=0;for(let Ei of b.state.lightProbeGridArray)Ei.texture!==null&&(Ke.textures[cn]=Ei.texture,Ke.min[cn]=Ei.boundingBox.min,Ke.max[cn]=Ei.boundingBox.max,Ke.resolution[cn]=Ei.resolution,cn++);for(let Ei in Ke)Ke[Ei].length=cn;dn.probesSH.value=Ke.textures,dn.probesMin.value=Ke.min,dn.probesMax.value=Ke.max,dn.probesResolution.value=Ke.resolution}nr.upload(W,Zt(re),dn,te)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(nr.upload(W,Zt(re),dn,te),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Oe.setValue(W,"center",X.center),Oe.setValue(W,"modelViewMatrix",X.modelViewMatrix),Oe.setValue(W,"normalMatrix",X.normalMatrix),Oe.setValue(W,"modelMatrix",X.matrixWorld),j.uniformsGroups!==void 0){let Ke=j.uniformsGroups;for(let cn=0,Ei=Ke.length;cn<Ei;cn++){let ru=Ke[cn];le.update(ru,_n),le.bind(ru,_n)}}return _n}function se(I,Z){I.ambientLightColor.needsUpdate=Z,I.lightProbe.needsUpdate=Z,I.sunLights.needsUpdate=Z,I.sunLightShadows.needsUpdate=Z,I.directionalLights.needsUpdate=Z,I.directionalLightShadows.needsUpdate=Z,I.pointLights.needsUpdate=Z,I.pointLightShadows.needsUpdate=Z,I.spotLights.needsUpdate=Z,I.spotLightShadows.needsUpdate=Z,I.rectAreaLights.needsUpdate=Z,I.hemisphereLights.needsUpdate=Z}function xe(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(I,Z,rt){let j=Wt.get(I);j.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Wt.get(I.texture).__webglTexture=Z,Wt.get(I.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:rt,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Z){let rt=Wt.get(I);rt.__webglFramebuffer=Z,rt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(I,Z=0,rt=0){k=I,O=Z,F=rt;let j=null,X=!1,St=!1;if(I){let Ot=Wt.get(I);if(Ot.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(W.FRAMEBUFFER,Ot.__webglFramebuffer),z.copy(I.viewport),G.copy(I.scissor),K=I.scissorTest,wt.viewport(z),wt.scissor(G),wt.setScissorTest(K),D=-1;return}else if(Ot.__webglFramebuffer===void 0)te.setupRenderTarget(I);else if(Ot.__hasExternalTextures)te.rebindTextures(I,Wt.get(I.texture).__webglTexture,Wt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ye=I.depthTexture;if(Ot.__boundDepthTexture!==ye){if(ye!==null&&Wt.has(ye)&&(I.width!==ye.image.width||I.height!==ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(I)}}let $t=I.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(St=!0);let oe=Wt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(oe[Z])?j=oe[Z][rt]:j=oe[Z],X=!0):I.samples>0&&te.useMultisampledRTT(I)===!1?j=Wt.get(I).__webglMultisampledFramebuffer:Array.isArray(oe)?j=oe[rt]:j=oe,z.copy(I.viewport),G.copy(I.scissor),K=I.scissorTest}else z.copy(et).multiplyScalar(Y).floor(),G.copy(gt).multiplyScalar(Y).floor(),K=dt;if(rt!==0&&(j=P),wt.bindFramebuffer(W.FRAMEBUFFER,j)&&wt.drawBuffers(I,j),wt.viewport(z),wt.scissor(G),wt.setScissorTest(K),X){let Ot=Wt.get(I.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ot.__webglTexture,rt)}else if(St){let Ot=Z;for(let $t=0;$t<I.textures.length;$t++){let oe=Wt.get(I.textures[$t]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+$t,oe.__webglTexture,rt,Ot)}}else if(I!==null&&rt!==0){let Ot=Wt.get(I.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ot.__webglTexture,rt)}D=-1};function Ie(I){let Z=Wt.get(I);return(Z.__readFormat!==I.format||Z.__readType!==I.type)&&(Z.__readFormat=I.format,Z.__readType=I.type,Z.__formatReadable=ne.textureFormatReadable(I.format),Z.__typeReadable=ne.textureTypeReadable(I.type)),Z}this.readRenderTargetPixels=function(I,Z,rt,j,X,St,zt,Ot=0){if(!(I&&I.isWebGLRenderTarget)){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=Wt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&zt!==void 0&&($t=$t[zt],Array.isArray($t)&&($t=$t[0])),$t){wt.bindFramebuffer(W.FRAMEBUFFER,$t);try{let oe=I.textures[Ot],ye=oe.format,Ae=oe.type;I.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ot);let ie=Ie(oe);if(ie.__formatReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=I.width-j&&rt>=0&&rt<=I.height-X&&W.readPixels(Z,rt,j,X,Nt.convert(ye),Nt.convert(Ae),St)}finally{let oe=k!==null?Wt.get(k).__webglFramebuffer:null;wt.bindFramebuffer(W.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(I,Z,rt,j,X,St,zt,Ot=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=Wt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&zt!==void 0&&($t=$t[zt],Array.isArray($t)&&($t=$t[0])),$t)if(Z>=0&&Z<=I.width-j&&rt>=0&&rt<=I.height-X){wt.bindFramebuffer(W.FRAMEBUFFER,$t);let oe=I.textures[Ot],ye=oe.format,Ae=oe.type;I.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ot);let ie=Ie(oe);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ee),W.bufferData(W.PIXEL_PACK_BUFFER,St.byteLength,W.STREAM_READ),W.readPixels(Z,rt,j,X,Nt.convert(ye),Nt.convert(Ae),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let qe=k!==null?Wt.get(k).__webglFramebuffer:null;wt.bindFramebuffer(W.FRAMEBUFFER,qe);let Ge=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await wf(W,Ge,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ee),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,St),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Ee),W.deleteSync(Ge),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Z=null,rt=0){let j=Math.pow(2,-rt),X=Math.floor(I.image.width*j),St=Math.floor(I.image.height*j),zt=Z!==null?Z.x:0,Ot=Z!==null?Z.y:0;te.setTexture2D(I,0),W.copyTexSubImage2D(W.TEXTURE_2D,rt,0,0,zt,Ot,X,St),wt.unbindTexture()},this.copyTextureToTexture=function(I,Z,rt=null,j=null,X=0,St=0){let zt,Ot,$t,oe,ye,Ae,ie,Ee,qe,Ge=I.isCompressedTexture?I.mipmaps[St]:I.image;if(rt!==null)zt=rt.max.x-rt.min.x,Ot=rt.max.y-rt.min.y,$t=rt.isBox3?rt.max.z-rt.min.z:1,oe=rt.min.x,ye=rt.min.y,Ae=rt.isBox3?rt.min.z:0;else{let Oe=Math.pow(2,-X);zt=Math.floor(Ge.width*Oe),Ot=Math.floor(Ge.height*Oe),I.isDataArrayTexture?$t=Ge.depth:I.isData3DTexture?$t=Math.floor(Ge.depth*Oe):$t=1,oe=0,ye=0,Ae=0}j!==null?(ie=j.x,Ee=j.y,qe=j.z):(ie=0,Ee=0,qe=0);let ke=Nt.convert(Z.format),xn=Nt.convert(Z.type),re;Z.isData3DTexture?(te.setTexture3D(Z,0),re=W.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(te.setTexture2DArray(Z,0),re=W.TEXTURE_2D_ARRAY):(te.setTexture2D(Z,0),re=W.TEXTURE_2D),wt.activeTexture(W.TEXTURE0),wt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Z.flipY),wt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),wt.pixelStorei(W.UNPACK_ALIGNMENT,Z.unpackAlignment);let Tn=wt.getParameter(W.UNPACK_ROW_LENGTH),ze=wt.getParameter(W.UNPACK_IMAGE_HEIGHT),ns=wt.getParameter(W.UNPACK_SKIP_PIXELS),_n=wt.getParameter(W.UNPACK_SKIP_ROWS),za=wt.getParameter(W.UNPACK_SKIP_IMAGES);wt.pixelStorei(W.UNPACK_ROW_LENGTH,Ge.width),wt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ge.height),wt.pixelStorei(W.UNPACK_SKIP_PIXELS,oe),wt.pixelStorei(W.UNPACK_SKIP_ROWS,ye),wt.pixelStorei(W.UNPACK_SKIP_IMAGES,Ae);let Fi=I.isDataArrayTexture||I.isData3DTexture,is=Z.isDataArrayTexture||Z.isData3DTexture;if(I.isDepthTexture){let Oe=Wt.get(I),dn=Wt.get(Z),ei=Wt.get(Oe.__renderTarget),Ke=Wt.get(dn.__renderTarget);wt.bindFramebuffer(W.READ_FRAMEBUFFER,ei.__webglFramebuffer),wt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let cn=0;cn<$t;cn++)Fi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Wt.get(I).__webglTexture,X,Ae+cn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Wt.get(Z).__webglTexture,St,qe+cn)),W.blitFramebuffer(oe,ye,oe+zt,ye+Ot,ie,Ee,ie+zt,Ee+Ot,W.DEPTH_BUFFER_BIT,W.NEAREST);wt.bindFramebuffer(W.READ_FRAMEBUFFER,null),wt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(X!==0||I.isRenderTargetTexture||Wt.has(I)){let Oe=Wt.get(I),dn=Wt.get(Z);wt.bindFramebuffer(W.READ_FRAMEBUFFER,A),wt.bindFramebuffer(W.DRAW_FRAMEBUFFER,N);for(let ei=0;ei<$t;ei++)Fi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Oe.__webglTexture,X,Ae+ei):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Oe.__webglTexture,X),is?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,dn.__webglTexture,St,qe+ei):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,dn.__webglTexture,St),X!==0?W.blitFramebuffer(oe,ye,oe+zt,ye+Ot,ie,Ee,ie+zt,Ee+Ot,W.COLOR_BUFFER_BIT,W.NEAREST):is?W.copyTexSubImage3D(re,St,ie,Ee,qe+ei,oe,ye,zt,Ot):W.copyTexSubImage2D(re,St,ie,Ee,oe,ye,zt,Ot);wt.bindFramebuffer(W.READ_FRAMEBUFFER,null),wt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else is?I.isDataTexture||I.isData3DTexture?W.texSubImage3D(re,St,ie,Ee,qe,zt,Ot,$t,ke,xn,Ge.data):Z.isCompressedArrayTexture?W.compressedTexSubImage3D(re,St,ie,Ee,qe,zt,Ot,$t,ke,Ge.data):W.texSubImage3D(re,St,ie,Ee,qe,zt,Ot,$t,ke,xn,Ge):I.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,St,ie,Ee,zt,Ot,ke,xn,Ge.data):I.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,St,ie,Ee,Ge.width,Ge.height,ke,Ge.data):W.texSubImage2D(W.TEXTURE_2D,St,ie,Ee,zt,Ot,ke,xn,Ge);wt.pixelStorei(W.UNPACK_ROW_LENGTH,Tn),wt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ze),wt.pixelStorei(W.UNPACK_SKIP_PIXELS,ns),wt.pixelStorei(W.UNPACK_SKIP_ROWS,_n),wt.pixelStorei(W.UNPACK_SKIP_IMAGES,za),St===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&W.generateMipmap(re),wt.unbindTexture()},this.initRenderTarget=function(I){Wt.get(I).__webglFramebuffer===void 0&&te.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?te.setTextureCube(I,0):I.isData3DTexture?te.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?te.setTexture2DArray(I,0):te.setTexture2D(I,0),wt.unbindTexture()},this.resetState=function(){O=0,F=0,k=null,wt.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}};var Dt=Math.PI*2,q=(i,t,e)=>new st(i,t,e),Mt=(i,t,e)=>i+(t-i)*e,Se=(i,t,e)=>Math.min(e,Math.max(t,i)),Ct=(i,t,e)=>{let n=Se((e-i)/(t-i),0,1);return n*n*(3-2*n)},Le=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},dd=new Map,J=i=>{let t=dd.get(i);return t||dd.set(i,t=new pt(i)),t},mt=(i,t,e)=>new pt().lerpColors(J(i),J(t),e),$e=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[a,o]=i[s],[c,l]=i[r];o>e!=l>e&&t<(c-a)*(e-o)/(l-o)+a&&(n=!n)}return n},Sn=(i,t,e)=>Math.min(...i.map(([n,s],r)=>{let[a,o]=i[(r+1)%i.length],c=a-n,l=o-s,h=Se(((t-n)*c+(e-s)*l)/(c*c+l*l||1),0,1);return Math.hypot(t-n-c*h,e-s-l*h)}));function sn(i){let t=0,e=0;i.forEach(([h,u],f)=>{let[p,m]=i[(f+1)%i.length],x=Math.hypot(p-h,m-u);x>t&&(t=x,e=Math.atan2(m-u,p-h))});let n=[Math.cos(e),Math.sin(e)],s=[-n[1],n[0]],r=i.map(h=>h[0]*n[0]+h[1]*n[1]),a=i.map(h=>h[0]*s[0]+h[1]*s[1]),o=[Math.min(...r),Math.min(...a)],c=[Math.max(...r),Math.max(...a)],l=[(o[0]+c[0])/2,(o[1]+c[1])/2];return{a:e,u:n,v:s,L:c[0]-o[0],W:c[1]-o[1],at:(h,u)=>[n[0]*(l[0]+h)+s[0]*(l[1]+u),n[1]*(l[0]+h)+s[1]*(l[1]+u)],to:(h,u)=>[h*n[0]+u*n[1]-l[0],h*s[0]+u*s[1]-l[1]]}}var me=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[]}vertex(t,e,n,s,r){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.uv.push(n,s),this.c.push(r.r,r.g,r.b),this.p.length/3-1}tube(t,e,n,s=6,r=1){let a=this.p.length/3,o=t.length-1,c=q(1,0,0),l=0;t.forEach((h,u)=>{let f=t[Math.min(u+1,o)].clone().sub(t[Math.max(u-1,0)]).normalize();u&&(l+=h.distanceTo(t[u-1])),Math.abs(f.dot(c))>.95&&(c=Math.abs(f.y)<.9?q(0,1,0):q(0,0,1)),c=c.clone().addScaledVector(f,-c.dot(f)).normalize();let p=f.clone().cross(c),m=typeof e=="function"?e(u/o):e[u],x=n.isColor?n:n(u/o);for(let d=0;d<=s;d++){let g=d/s*Dt,_=c.clone().multiplyScalar(Math.cos(g)).addScaledVector(p,Math.sin(g));this.vertex(h.clone().addScaledVector(_,m),_,d/s*r,l*r,x)}});for(let h=0;h<o;h++)for(let u=0;u<s;u++){let f=a+h*(s+1)+u,p=f+s+1;this.i.push(f,f+1,p,p,f+1,p+1)}return this}face(t,e,n=1){let s=t[1].clone().sub(t[0]).cross(t[2].clone().sub(t[0])).normalize(),r=this.p.length/3,a=t[1].clone().sub(t[0]).normalize(),o=s.clone().cross(a);t.forEach(c=>{let l=c.clone().sub(t[0]);this.vertex(c,s,l.dot(a)*n,l.dot(o)*n,e)});for(let c=1;c<t.length-1;c++)this.i.push(r,r+c,r+c+1);return this}done(){let t=new Je;return t.setAttribute("position",new He(new Float32Array(this.p),3)),t.setAttribute("normal",new He(new Float32Array(this.n),3)),t.setAttribute("uv",new He(new Float32Array(this.uv),2)),t.setAttribute("color",new He(new Float32Array(this.c),3)),t.setIndex(this.i),t}};function tn(i,t){let e=Le(t),n=i,s=Float32Array.from({length:n*n},e);return(r,a)=>{let o=Math.floor(r),c=Math.floor(a),l=r-o,h=a-c,u=l*l*(3-2*l),f=h*h*(3-2*h),p=(m,x)=>s[(x%n+n)%n*n+(m%n+n)%n];return Mt(Mt(p(o,c),p(o+1,c),u),Mt(p(o,c+1),p(o+1,c+1),u),f)}}var pd=new Map;function gn(i,t,e,n,s=!0){let r=pd.get(i);if(!r){pd.set(i,r=new Uint8Array(t*e*4));let o=n();for(let c=0;c<e;c++)for(let l=0;l<t;l++){let h=o(l/t,c/e),u=(c*t+l)*4;r[u]=Se(h[0],0,1)*255,r[u+1]=Se(h[1],0,1)*255,r[u+2]=Se(h[2],0,1)*255,r[u+3]=255}}let a=new cs(r,t,e,Xn);return a.colorSpace=An,a.generateMipmaps=!0,a.minFilter=ci,a.magFilter=pn,a.anisotropy=4,s&&(a.wrapS=a.wrapT=Gs),a.needsUpdate=!0,a}var xa=i=>{let t=tn(64,3),e=tn(64,8),n=512,s=xa.base??(xa.base=(()=>{let r=Le(17),a=new Float32Array(n*n*3);for(let o=0;o<n;o++)for(let c=0;c<n;c++){let l=c/n,h=o/n,u=t(l*4,h*4),f=t(l*16,h*16),p=t(l*64,h*64),m=e(l*64+.5,h*64+.5),x=(o*n+c)*3;a[x]=.8+(u-.5)*.14+(f-.5)*.16+(p-.5)*.2+(r()-.5)*.22,a[x+1]=u*.4+f*.3+m*.3,a[x+2]=m}return a})());return gn("soil"+i,n,n,()=>(r,a)=>{let o=(Math.round(a*n)*n+Math.round(r*n))*3,c=s[o],l=s[o+2],h=Ct(.55-i*.65,1.1-i*.65,s[o+1])*.85;return[Mt(.95*c,.74*c+l*.05,h),Mt(.86*c,.82*c+l*.06,h),Mt(.75*c,.58*c,h)]})},md=()=>gn("roof",64,64,()=>(i,t)=>{let e=t*4%1,n=(i*4+Math.floor(t*4)%2*.5)%1,s=.95-Ct(.75,1,e)*.45-Ct(.1,0,Math.min(n,1-n))*.18;return[s,s,s]});function qn(i,{glow:t=0,warm:e=[1,1,1]}={}){return i.onBeforeCompile=n=>{n.uniforms.glow={value:t},n.uniforms.warm={value:new pt(...e)},n.fragmentShader=n.fragmentShader.replace("#include <lights_lambert_pars_fragment>",`#include <lights_lambert_pars_fragment>
      uniform float glow; uniform vec3 warm;
      void RE_Through( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
        float d=dot( geometryNormal, directLight.direction );
        reflectedLight.directDiffuse += ( saturate( d ) + glow * saturate( -d ) * warm ) * directLight.color * BRDF_Lambert( material.diffuseColor );
      }
      #undef RE_Direct
      #define RE_Direct RE_Through`)},i.customProgramCacheKey=()=>"lit"+t+e,i}var Fe=class{constructor(t,e,n,{from:s=0,to:r=1/0,shadow:a=!1,receive:o=!0}={}){Object.assign(this,{scene:t,geometry:e,material:n,from:s,to:r,shadow:a,receive:o,n:0,room:256,m:new Float32Array(4096),c:new Float32Array(768),at:new Float32Array(512)})}add({elements:t},e){if(this.n===this.room){let s=(r,a)=>{let o=new Float32Array(this.room*2*a);return o.set(r),o};this.m=s(this.m,16),this.c=s(this.c,3),this.at=s(this.at,2),this.room*=2}let n=this.n++;this.m.set(t,n*16),this.c[n*3]=e.r,this.c[n*3+1]=e.g,this.c[n*3+2]=e.b,this.at[n*2]=t[12],this.at[n*2+1]=t[14]}ready(){let t=this.n;return this.mesh=new hs(this.geometry,this.material,Math.max(1,t)),this.mesh.setColorAt(0,new pt(1,1,1)),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.shadow,this.mesh.receiveShadow=this.receive,this.scene.add(this.mesh),this.fill(this.shadow?null:[]),this}fill(t,[e,n]=[this.from,this.to]){let{m:s,c:r,at:a,mesh:o}=this,c=o.instanceMatrix.array,l=o.instanceColor.array,h=0;for(let u=0;u<this.n;u++){if(t){let f=1/0;for(let p of t)f=Math.min(f,Math.hypot(a[u*2]-p.x,a[u*2+1]-p.z));if(f<e||f>=n)continue}c.set(s.subarray(u*16,u*16+16),h*16),l.set(r.subarray(u*3,u*3+3),h*3),h++}o.count=h,o.visible=h>0;for(let[u,f]of[[o.instanceMatrix,16],[o.instanceColor,3]])u.clearUpdateRanges(),u.addUpdateRange(0,h*f),u.needsUpdate=!0}},ga={m:new Pe,p:q(0,0,0),q:new Cn,e:new Un(0,0,0,"YXZ"),s:q(1,1,1)},Ue=(i,t,e,n,s,r,a,o=a)=>ga.m.compose(ga.p.set(i,t,e),ga.q.setFromEuler(ga.e.set(n,s,r,"YXZ")),ga.s.set(a,o,a));function Fh(i,t=!1){let e=new me,n=new pt(.4,.42,.34),s=new pt(1,1,1),r=new pt(1.25,1.05,.72),a=(o,c,l,h,u,f,p=s,m=0)=>{let x=Math.cos(o),d=Math.sin(o),g=q(x*.4,1,d*.4).normalize(),_=e.p.length/3;if(t){e.vertex(q(u-d*h,m,f+x*h),g,0,0,n),e.vertex(q(u+d*h,m,f-x*h),g,0,0,n),e.vertex(q(u+x*l*.8,m+c*.95,f+d*l*.8),g,0,0,p),e.i.push(_,_+1,_+2);return}[[0,0,1],[.12,.35,1],[.42,.75,.7],[1,1,0]].forEach(([v,M,S],b)=>{let y=b?b<3?n.clone().lerp(s,.45+b*.25):p:n;e.vertex(q(u+x*l*v-d*h*S,m+c*M*(1-.12*v),f+d*l*v+x*h*S),g,0,0,y),S&&e.vertex(q(u+x*l*v+d*h*S,m+c*M*(1-.12*v),f+d*l*v-x*h*S),g,0,0,y)}),e.i.push(_,_+1,_+2,_+2,_+1,_+3,_+2,_+3,_+4,_+4,_+3,_+5,_+4,_+5,_+6)};if(t){for(let o=0;o<22;o++)a(i()*Dt,.45+i()*.55,.15+i()*.4,.026+i()*.016,(i()-.5)*.42,(i()-.5)*.42,o<4?r:s);return e.done()}for(let o=0;o<13;o++)a(i()*Dt,.45+i()*.4,.15+i()*.45,.016+i()*.012,(i()-.5)*.35,(i()-.5)*.35);for(let o=0;o<4;o++){let c=i()*Dt,l=.85+i()*.35,h=(i()-.5)*.3,u=(i()-.5)*.3,f=.12;a(c,l,f,.006,h,u,r);for(let p=0;p<5;p++)a(c+p*1.3,l*.12,.05,.012,h+Math.cos(c)*f*.9,u+Math.sin(c)*f*.9,r,l*(.72+p*.045))}for(let o=0;o<7;o++)a(i()*Dt,.16+i()*.2,.2+i()*.16,.05+i()*.03,(i()-.5)*.3,(i()-.5)*.3);return e.done()}function gd(i){let t=new me,e=new pt(.42,.44,.38),n=new pt(1,1,1);for(let s=0;s<7;s++){let r=i()*Dt,a=.55+i()*.45,o=.15+i()*.5,c=.035,l=(i()-.5)*.35,h=(i()-.5)*.35,u=Math.cos(r),f=Math.sin(r),p=q(u*.3,1,f*.3).normalize(),m=t.p.length/3;t.vertex(q(l-f*c,0,h+u*c),p,0,0,e),t.vertex(q(l+f*c,0,h-u*c),p,0,0,e),t.vertex(q(l+u*o*.4-f*c*.8,a*.6,h+f*o*.4+u*c*.8),p,0,0,n),t.vertex(q(l+u*o*.4+f*c*.8,a*.6,h+f*o*.4-u*c*.8),p,0,0,n),t.vertex(q(l+u*o,a,h+f*o),p,0,0,n),t.i.push(m,m+1,m+2,m+2,m+1,m+3,m+2,m+3,m+4)}return t.done()}var fn=(i,t,e,n=.25)=>{let s=new Wi(i.map(([l,h])=>new ee(l,h))),r=new fs(s);r.rotateX(-Math.PI/2);let a=r.attributes.position,o=r.attributes.uv;for(let l=0;l<a.count;l++)o.setXY(l,a.getX(l)*n,a.getZ(l)*n);let c=new de(r,e);return c.position.y=t,c.receiveShadow=!0,c};function Xc(i,t,e,n){let s=sn(t),r=new me,a=Le(Math.round(s.L*100)),o=(R,E,T)=>{let[L,P]=s.at(R,E);return q(L,T,-P)},c=s.L/2,l=s.W/2;if(e==="house"){let E=N=>{let O=N/10*Math.PI;return[-Math.cos(O)*l,1.15+Math.sin(O)*Math.min(1.7,l*.62)]},T=new pt("#ffffff"),L=new me,P=[[-l,0],...Array.from({length:11},(N,O)=>E(O)),[l,0]];for(let N=0;N<P.length-1;N++)r.face([o(-c,P[N][0],P[N][1]),o(c,P[N][0],P[N][1]),o(c,P[N+1][0],P[N+1][1]),o(-c,P[N+1][0],P[N+1][1])],T);for(let N of[-c,c])for(let O=1;O<P.length-1;O++)r.face([o(N,P[0][0],0),o(N,P[O][0],P[O][1]),o(N,P[O+1][0],P[O+1][1])],T);for(let N=-c;N<=c+.01;N+=c*2/Math.round(c*2/1.5))L.tube(P.map(([O,F])=>o(N,O,F)),()=>.02,new pt("#aab3b6"),4);i.add(new de(r.done(),n.film));let A=new de(L.done(),n.steel);i.add(A);return}let h=r,u=e==="home",f=u?3.3:2.7,p=u?2.3:1.2,m=u?.7:.4,x=u?new pt("#e9e2d3"):new pt("#b9ab95"),d=new pt("#4c5257"),g=u?new pt("#59646e"):new pt("#8d9296");for(let R=0;R<t.length;R++){let E=t[R],T=t[(R+1)%t.length],L=Math.hypot(T[0]-E[0],T[1]-E[1]);Ln(t)>0||([E,T]=[T,E]);let A=O=>q(Mt(E[0],T[0],O),0,-Mt(E[1],T[1],O)),N=q(- -(T[1]-E[1]),0,T[0]-E[0]).normalize();r.face([A(0),A(1),A(1).setY(f),A(0).setY(f)],x);for(let O=0;O<Math.floor(L/3);O++){let F=(O+.5)/Math.floor(L/3),k=.85/L,D=O===0&&R%3===0,U=D?.1:.9,z=2.1,G=N.clone().multiplyScalar(.03);if(r.face([A(F-k).setY(U).add(G),A(F+k).setY(U).add(G),A(F+k).setY(z).add(G),A(F-k).setY(z).add(G)],d),n.trim){let K=.05/L,V=G.clone().multiplyScalar(1.8),H=(nt,at,Y,tt)=>h.face([A(F+nt).setY(Y).add(V),A(F+at).setY(Y).add(V),A(F+at).setY(tt).add(V),A(F+nt).setY(tt).add(V)],n.trim);H(-k-K,-k+K,U,z+.05),H(k-K,k+K,U,z+.05),H(-K*.7,K*.7,U,z),H(-k,k,z-.05,z+.05),H(-k-K,k+K,U-.05,U+.05)}}}let _=c+m,v=l+m,M=u?Math.max(.4,c-l):_,S=new me,b=f-.05,y=f+p,w=(R,E,T)=>o(R,E,T);S.face([w(-_,-v,b),w(_,-v,b),w(M,0,y),w(-M,0,y)],g,.8),S.face([w(_,v,b),w(-_,v,b),w(-M,0,y),w(M,0,y)],g,.8),S.face([w(_,-v,b),w(_,v,b),w(M,0,y)],g,.8),S.face([w(-_,v,b),w(-_,-v,b),w(-M,0,y)],g,.8);for(let[R,E]of[[r,n.plain],[S,n.roof]]){let T=new de(R.done(),E);T.castShadow=T.receiveShadow=!0,i.add(T)}}var Ln=i=>i.reduce((t,[e,n],s)=>{let[r,a]=i[(s+1)%i.length];return t+e*a-r*n},0)/2;function xd(i,t,e,n=190,s=1){let r=new me,a=tn(64,21),o=720,c=new pt(t),l=c.clone().lerp(new pt("#ffffff"),.12),h=f=>{let p=f*64/o;return(2+5*Math.pow(a(p,1.5),1.6)+2.6*a(p*4,4.5)+1.6*a(p*11.25,7.5))*s},u=(f,p,m)=>q(e.x+Math.cos(f/o*Dt)*m,p,e.z+Math.sin(f/o*Dt)*m);for(let f=0;f<o;f++){let p=r.p.length/3,m=q(0,1,0);r.vertex(u(f,-1,n),m,0,0,c),r.vertex(u(f+1,-1,n),m,0,0,c),r.vertex(u(f+1,h((f+1)%o),n),m,0,0,l),r.vertex(u(f,h(f),n),m,0,0,l),r.i.push(p,p+1,p+2,p,p+2,p+3)}i.add(new de(r.done(),new Gn({vertexColors:!0,side:be,fog:!1})))}var Bh=`uniform vec3 top,low,sun,warm;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    vec3 heaven(vec3 v){float y=max(v.y,0.);vec3 c=mix(low,top,pow(smoothstep(0.,.75,y),.62));
      vec2 p=v.xz/(y+.22)*1.5;float q=n(p)*.5+n(p*2.1+4.)*.27+n(p*4.3+9.)*.15+n(p*9.+2.)*.08;c=mix(c,vec3(1.),smoothstep(.50,.78,q)*.62*smoothstep(.02,.22,y));
      float s=max(dot(v,sun),0.);c+=warm*(pow(s,900.)*6.+pow(s,40.)*.22+pow(s,6.)*.08);
      return c;}`,_d=(i,t,e,n)=>new de(new Je().copy(n_()),new On({side:be,depthWrite:!1,fog:!1,uniforms:{top:{value:new pt(i)},low:{value:new pt(t)},sun:{value:e},warm:{value:new pt(n)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;
${Bh}
    void main(){vec3 c=heaven(normalize(d));
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));function n_(){let i=new me,t=new pt(1,1,1);for(let e=0;e<=12;e++)for(let n=0;n<=24;n++){let s=e/12*Math.PI,r=n/24*Dt,a=q(Math.sin(s)*Math.cos(r),Math.cos(s),Math.sin(s)*Math.sin(r)).multiplyScalar(400);i.vertex(a,a,0,0,t)}for(let e=0;e<12;e++)for(let n=0;n<24;n++){let s=e*25+n,r=s+25;i.i.push(s,r,s+1,r,r+1,s+1)}return i.done()}function Md(i){let t=23.4*Math.sin((i*30.4-96)/365*Dt)*Math.PI/180,e=36.3*Math.PI/180,n=-28*Math.PI/180,s=Math.sin(e)*Math.sin(t)+Math.cos(e)*Math.cos(t)*Math.cos(n),r=-Math.cos(t)*Math.sin(n),a=Math.cos(e)*Math.sin(t)-Math.sin(e)*Math.cos(t)*Math.cos(n);return q(r,s,-a).normalize()}var va={};ol(va,{airs:()=>u_,grow:()=>ya,months:()=>h_,stageAt:()=>Ma,stands:()=>d_});var qc=()=>gn("leaf",256,256,()=>(i,t)=>{let e=qc.g??(qc.g=tn(32,5)),n=Math.abs(i-.5)*2,s=t-Math.pow(n,1.25)*.46+.06,r=(s*6.2%1+1)%1,a=Math.min(r,1-r)/6.2,o=Ct(.03,.006,n),c=Ct(.01,.002,a)*Ct(1.05,.5,n)*.75,l=(s*31%1+1)%1,h=Ct(.12,.02,Math.min(l,1-l))*.1,u=(e(i*31,t*31)-.5)*.09+(e(i*7,t*7)-.5)*.16,f=.05*Math.cos(r*Dt),p=.8+u-f*.8+h*.4+Math.max(o,c)*.17;return[p+Math.max(o,c)*.06,p+.01,p-.03]},!1),i_=()=>{let i=tn(32,9);return gn("bark",128,256,()=>(t,e)=>{let n=i(t*16,e*6)*.5+i(t*32,e*16)*.3+i(t*8,e*32)*.2,s=.55+n*.6-Ct(.62,.72,i(t*16+7,e*5))*.28;return[s,s*.97,s*.93]})};function Sd(i,t){let e=new me,n=new pt(1,1,1),s=q(0,1,0),r=i.length,a=[e.vertex(q(0,-t*.4,-.42),s,.5,.42,n)];i.forEach(([o,c])=>a.push(e.vertex(q(o,t*(o*o*2.2+Math.abs(c+.45)*.25),-c),q(-o*t*3,1,0).normalize(),.5+o*.94,c*.96+.02,n)));for(let o=0;o<r;o++)e.i.push(a[0],a[1+o],a[1+(o+1)%r]);return e.done()}var zh=i=>Array.from({length:i},(t,e)=>{let n=e/i*Dt,s=Math.exp(-Math.pow(Math.min(n,Dt-n)/.36,2)),r=.52*(1-.44*s-.03*Math.cos(n*2)+.035*Math.exp(-Math.pow((n-Math.PI)/.3,2)));return[-Math.sin(n)*r,.49-Math.cos(n)*r]}),s_=()=>Sd(zh(14),.22);function r_(){let i=new me,t=26,e=new pt(1,1,1),n=zh(t),s=(o,c,l,h)=>.22*(o*o*2.2+Math.abs(c-.45)*.25)*h+.018*Math.sin(l*7)*h*h-.09*(1-h)*.6,r=[],a=i.vertex(q(0,-.055,-.42),q(0,1,0),.5,.42,e);for(let o of[.55,1])n.forEach(([c,l],h)=>{let u=c*o,f=Mt(.42,l,o);r.push(i.vertex(q(u,s(u,f,h/t*Dt,o),-f),q(-u*.66,1,(f-.45)*.2).normalize(),.5+u*.94,f*.96+.02,e))});for(let o=0;o<t;o++){let c=(o+1)%t;i.i.push(a,r[o],r[c],r[o],r[t+o],r[t+c],r[o],r[t+c],r[c])}return i.done()}var a_=()=>Sd(zh(8),.2);function yd(i,t){let e=new me,n=[],s=new pt(1,1,1),r=new pt(.62,.6,.56);for(let l=0;l<=t;l++){let h=l/t*Math.PI,u=Math.sin(h)*.5,f=-.64+Math.cos(h)*.64;for(let p=0;p<=i;p++){let m=p/i*Dt,x=q(Math.cos(m)*Math.sin(h),Math.cos(h)*.8,Math.sin(m)*Math.sin(h)).normalize();n.push(e.vertex(q(Math.cos(m)*u,f,Math.sin(m)*u),x,p/i,l/t,l===t?r:s))}}for(let l=0;l<t;l++)for(let h=0;h<i;h++){let u=n[l*(i+1)+h],f=n[(l+1)*(i+1)+h];e.i.push(u,u+1,f,f,u+1,f+1)}let a=new pt(.55,.52,.36),o=q(0,1,0),c=e.p.length/3;return[[.035,-.02,0],[-.035,-.02,.03],[0,-.02,-.035],[0,1.25,0]].forEach(([l,h,u])=>e.vertex(q(l,h,u),o,0,0,a)),e.i.push(c,c+3,c+1,c+1,c+3,c+2,c+2,c+3,c),e.done()}function vd(i=!0){let t=new me,e=new pt("#fffdf2"),n=new pt("#f0e6bd"),s=new pt("#e2b43a"),r=q(0,-1,0);for(let a=0;a<6;a++){let o=a/6*Dt,c=(h,u,f)=>q(Math.cos(o+u)*h,f,Math.sin(o+u)*h),l=t.p.length/3;[[.05,0,0,n],[.34,-.46,-.1,e],[.5,-.26,-.18,e],[.5,.26,-.18,e],[.34,.46,-.1,e]].forEach(([h,u,f,p])=>t.vertex(c(h,u,f),r,0,0,p)),t.i.push(l,l+1,l+2,l,l+2,l+3,l,l+3,l+4)}for(let a=0;i&&a<14;a++){let o=a*2.4,c=.09+.09*(a%3)/2,l=q(Math.cos(o)*c,-.16,Math.sin(o)*c),h=.022,u=t.p.length/3;[[h,0,0],[-h,0,h],[-h,0,-h],[0,-h*2,0]].forEach(([f,p,m])=>t.vertex(q(l.x+f,l.y+p,l.z+m),r,0,0,s)),t.i.push(u,u+1,u+3,u+1,u+2,u+3,u+2,u,u+3)}return t.done()}var We=1.82,_a=[{leaf:0,grass:["#8f8a55","#b5a874",9,.1],soil:.12,floor:"#d6c8b2",dim:1},{leaf:34,size:.095,hue:["#97bd5c","#c0d888"],glow:1.15,grass:["#6b8f4a","#98b56c",24,.17],soil:.72,floor:"#cfcdb2",dim:.95},{leaf:86,size:.18,hue:["#5a8f43","#8fb863"],glow:1,grass:["#5c8a44","#88ac60",24,.2],soil:.8,floor:"#c9cbae",dim:.66,flower:9},{leaf:100,size:.2,hue:["#42743a","#6f9c50"],glow:.85,grass:["#517c3f","#7a9c57",22,.18],soil:.75,floor:"#c2c5a8",dim:.55,fruit:11,ripe:0},{leaf:62,size:.2,hue:["#8c9c58","#d6c076"],glow:1,grass:["#6b8238","#a09f56",16,.15],soil:.5,floor:"#d1c8ab",dim:.72,fruit:12,ripe:1}];function o_(i,t,e,n,s,r,a={}){let o=a.age==="old",c=a.age==="young",l=o?1.45:c?.5:1,h=Math.min(1,2200/Math.abs(Ln(t)));h<1&&(e={...e,leaf:e.leaf*h,size:e.size/Math.sqrt(h),fruit:e.fruit&&e.fruit*h,flower:e.flower&&e.flower*h,grass:e.grass&&e.grass.map((Y,tt)=>tt===2?Y*h:Y)});let u=sn(t),f=Le(71+Math.round(u.L*10)),p=Math.max(1,Math.round(u.W/5)),m=u.W/p,x=Math.max(1,Math.round(u.L/6)),d=u.L/x,g=(Y,tt,it=0)=>{let[et,gt]=u.at(Y,tt);return $e(t,et,gt)&&(!it||Sn(t,et,gt)>it)},_=(Y,tt)=>{let[it,et]=u.at(Y,tt);return[it,-et]},v=new pt(o?"#80776f":"#8f8276"),M=new pt(o?"#8d827a":"#a39587"),S=-u.a,b=[],y=new pt(e.ripe?"#8a7a52":"#8ea562"),w=(Y,tt)=>{let it=Le(Y),et=new me,gt=[],dt=d/2+.15,ut=it()*6;for(let xt=0;xt<=9;xt++)gt.push(q(.05*Math.sin(xt*.9+ut),-.05+xt*(We-.1)/9,.05*Math.cos(xt*.7+ut)));let lt=xt=>v.clone().lerp(M,xt);et.tube(gt,xt=>l*(.085-.022*xt+.05*Math.exp(-xt*9)),lt(.05),tt?9:6,2);let ht=[];for(let xt of[-1,1]){let Ut=[];for(let Pt=0;Pt<=8;Pt++){let Tt=Pt/8;Ut.push(q(xt*dt*Tt+gt[9].x*(1-Tt),We-.13+.15*Ct(0,.25,Tt)+.015*Math.sin(Pt*2.1+ut),gt[9].z*(1-Tt)+.05*Math.sin(Pt*1.3+xt+ut)))}et.tube(Ut,Pt=>l*(.052-.026*Pt),lt(.12),tt?7:5,2);let Rt=tt?9:7;for(let Pt=0;Pt<Rt;Pt++)for(let Tt of[-1,1]){if(n.pruned&&(Pt*2+(Tt>0))%5===4||c&&(Pt+(Tt>0))%2)continue;let Ht=(Pt+.35+it()*.3)/Rt,qt=Ut[Math.round(Ht*8)].clone(),W=(n.pruned?.84+it()*.14:.92+it()*.25)*m/2,he=[],Yt=tt?7:4,ne=it()*6,wt=(it()-.5)*(n.pruned?.25:.9);qt.x=xt*dt*Ht;for(let ae=0;ae<=Yt;ae++){let Wt=ae/Yt;he.push(q(qt.x+wt*Wt*Wt+.025*Math.sin(ae*1.4+ne),We+.02+.05*Ct(0,.3,Wt)-(n.pruned?0:.16*Wt*Wt*it())+.02*Math.sin(ae*2+ne),qt.z+Tt*W*Wt))}if(et.tube(he,ae=>.0112-.006*ae,ae=>lt(.45+.55*ae),tt?5:3,1),ht.push(he),tt&&e.leaf)for(let ae=1;ae<=Yt;ae++)for(let Wt of[-1,1]){let te=he[ae],B=(e.size<.12?.3:.36)*(.6+it()*.6),C=Wt*(.1+it()*.16),ot=(it()-.5)*.3;et.tube([te,q(te.x+C*.4,te.y+B*.6,te.z+ot*.4),q(te.x+C,te.y+B,te.z+ot)],[.006,.0045,.002],y,3,1)}if(tt&&!e.leaf)for(let ae=1;ae<=Yt*2;ae++){let Wt=ae/(Yt*2),te=he[Math.floor(Wt*Yt)].clone().lerp(he[Math.min(Yt,Math.floor(Wt*Yt)+1)],Wt*Yt%1);et.tube([te,q(te.x+(ae%2?.016:-.016),te.y+.018,te.z)],[.009,.003],M,4,1)}}if(!n.pruned&&!e.leaf&&(tt||o))for(let Pt=0;Pt<(o?tt?40:16:c?2:5);Pt++){let Tt=Ut[Math.min(8,1+Pt%6+Math.floor(it()*2))].clone(),Ht=[Tt.clone()],qt=.5+it()*.6,W=(it()-.5)*.8,he=(it()-.5)*.9;if(o){Tt.z+=(it()-.5)*m*.8,Ht[0]=Tt.clone();let Yt=it()*Dt,ne=.6+it()*1.3,wt=.06+it()*it()*.62,ae=it()*6,Wt=tt?9:5;for(let te=1;te<=Wt;te++){let B=te/Wt;Ht.push(q(Tt.x+Math.cos(Yt+B*(ae-3)*.3)*ne*B+.06*Math.sin(B*5+ae),Tt.y+wt*Math.sin(B*2.7)+.035*Math.sin(B*7+ae),Tt.z+Math.sin(Yt+B*(ae-3)*.3)*ne*B+.06*Math.cos(B*5+ae)))}}else for(let Yt=1;Yt<=4;Yt++)Ht.push(q(Tt.x+W*Yt*Yt/16,Tt.y+qt*Yt/4,Tt.z+he*Yt*Yt/16));et.tube(Ht,Yt=>(o?.0125:.01)-(o?.008:.005)*Yt,lt(.8),4,1)}}return et.done()},R=[1,2,3].map(Y=>[...r?[new Fe(i,w(Y*13,!0),s.bark,{to:9,shadow:!0})]:[],new Fe(i,w(Y*13,!1),s.bark,{from:r?9:0})]),E=[],T=new pt(1,1,1);for(let Y=0;Y<p;Y++)for(let tt=0;tt<x;tt++){let it=-u.L/2+(tt+.5)*d,et=-u.W/2+(Y+.5)*m;if(!g(it,et,.6))continue;let[gt,dt]=_(it,et),ut=R[Math.floor(f()*3)],lt=Ue(gt,0,dt,0,-S+(f()<.5?Math.PI:0),0,1);E.push([gt,dt]),ut.forEach(ht=>ht.add(lt,T.clone().multiplyScalar(.86+f()*.22)))}b.push(...R.flat());let L=new me,P=new pt(a.post||"#c3c9cb"),A=new pt(a.lean?"#8b9195":"#c3c9cb"),N=[],O=(Y,tt)=>N.push(Y.x,Y.y,Y.z,tt.x,tt.y,tt.z),F=(Y,tt,it)=>L.tube([q(Y,-.1,tt),q(Y,We,tt)],[it,it],P,6);for(let Y=0;Y<p;Y++)for(let tt=0;tt<=x;tt++){let it=-u.L/2+tt*d,et=-u.W/2+(Y+.5)*m;if(g(it,et,.5)){let[gt,dt]=_(it,et);F(gt,dt,.021)}}t.forEach(([Y,tt],it)=>{let[et,gt]=t[(it+1)%t.length],dt=Math.max(1,Math.round(Math.hypot(et-Y,gt-tt)/3));if(L.tube([q(Y,We,-tt),q(et,We,-gt)],[.024,.024],A,6),!a.lean){for(let xt=0;xt<dt;xt++)F(Mt(Y,et,xt/dt),-Mt(tt,gt,xt/dt),.024);return}let ut=Math.hypot(et-Y,gt-tt)||1,lt=Ln(t)>0?1:-1,ht=[(gt-tt)/ut*lt,-(et-Y)/ut*lt];for(let xt=0;xt<dt;xt++){let Ut=Mt(Y,et,(xt+.5)/dt),Rt=Mt(tt,gt,(xt+.5)/dt);L.tube([q(Ut-ht[0]*1,-.1,-(Rt-ht[1]*1)),q(Ut+ht[0]*.06,We+.06,-(Rt+ht[1]*.06))],[.036,.036],A,8),O(q(Ut,We,-Rt),q(Ut+ht[0]*.55,0,-(Rt+ht[1]*.55)))}});let k=(Y,tt,it,et)=>{let gt=null;for(let dt=Y;dt<=tt+1e-6;dt+=it){let ut=dt<tt&&et(dt);ut&&gt===null&&(gt=dt),!ut&&gt!==null&&(k.out(gt,dt-it),gt=null)}gt!==null&&k.out(gt,tt)},D=(Y,tt)=>{k.out=(it,et)=>{for(let gt=it;gt<et-.01;gt+=3){let dt=Math.min(et,gt+3),[ut,lt]=tt?_(gt,Y):_(Y,gt),[ht,xt]=tt?_(dt,Y):_(Y,dt);O(q(ut,We+.015,lt),q(ht,We+.015,xt))}},tt?k(-u.L/2,u.L/2,.5,it=>g(it,Y)):k(-u.W/2,u.W/2,.5,it=>g(Y,it))};for(let Y=-u.W/2+.3;Y<u.W/2;Y+=.6)D(Y,!0);for(let Y=-u.L/2+d/2;Y<u.L/2;Y+=d/2)D(Y,!1);let U=new de(L.done(),s.steel);U.castShadow=!0,i.add(U);let z=new Je;z.setAttribute("position",new He(new Float32Array(N),3)),i.add(new oi(z,s.wire)),a.net&&c_(i,t,a.net,s,f);let G=u.L*u.W,K=(Y,tt)=>{for(let it=0;it<Y*G;it++){let et=(f()-.5)*u.L,gt=(f()-.5)*u.W;g(et,gt)&&tt(..._(et,gt),gt)}},V=new pt(1,1,1),H=We+.03,nt=r?5:0;if(e.leaf){let Y=new Fe(i,s.leafClose,s.leaf(e),{to:1.9}),tt=new Fe(i,s.leafNear,s.leaf(e),{from:1.9,to:nt,shadow:!0}),it=new Fe(i,s.leafFar,s.leaf(e),{from:nt,to:r?14:0}),et=new Fe(i,s.leafFar,s.leaf(e),{from:r?14:0,shadow:!r}),gt=()=>n.sick&&f()<.3?mt("#a07a42","#cfae58",f()):mt(e.hue[0],e.hue[1],Math.pow(f(),1.3)).multiplyScalar(.88+f()*.24),dt=e.size<.12,ut=(ht,xt,Ut,Rt)=>Ue(ht,H+Rt,xt,(f()-.5)*(dt?1.6:1)+.12,f()*Dt,(f()-.5)*(dt?1.4:.9),Ut);r&&K(e.leaf,(ht,xt)=>{let Ut=ut(ht,xt,e.size*(.72+f()*.5),(dt?.02:.04)+Math.pow(f(),1.7)*(dt?.34:.42)),Rt=gt();tt.add(Ut,Rt),Y.add(Ut,Rt)});let lt=dt?1.7:2.1;r&&K(e.leaf/(lt*lt)*1.05,(ht,xt)=>it.add(ut(ht,xt,e.size*lt*(.8+f()*.4),.05+f()*.32),gt())),K(e.leaf/(lt*lt*3)*1.1,(ht,xt)=>et.add(ut(ht,xt,e.size*lt*1.73*(.8+f()*.4),.05+f()*.32),gt())),t.forEach(([ht,xt],Ut)=>{let[Rt,Pt]=t[(Ut+1)%t.length],Tt=Math.hypot(Rt-ht,Pt-xt);for(let Ht=0;Ht<Tt*e.leaf*.16;Ht++){let qt=f(),W=f()*.55,he=Mt(ht,Rt,qt)+(Pt-xt)/Tt*W,Yt=-(Mt(xt,Pt,qt)-(Rt-ht)/Tt*W),ne=ut(he,Yt,e.size*(.8+f()*.5),.25-W*.9+f()*.2),wt=gt();(r?tt:et).add(ne,wt),r&&(Y.add(ne,wt),it.add(ne,wt),f()<.4&&et.add(ne,wt))}}),et.back=!0,b.push(Y,tt,it,et)}let at=(Y,tt)=>!r||r.every(it=>Math.hypot(it.x-Y,it.z-tt)>.75);if(e.fruit&&r){let Y=new Fe(i,s.fruitNear,s.fruit,{to:5.5,shadow:!0}),tt=new Fe(i,s.fruitFar,s.fruit,{from:5.5,to:15}),it=e.ripe?["#87714f","#a68d66"]:["#8a9458","#a59c6e"],et=e.ripe?.058:.04,gt=n.reaped?.3:1;K(e.fruit/2.2*gt,(dt,ut)=>{if(!at(dt,ut))return;let lt=1+Math.floor(f()*3.4);for(let ht=0;ht<lt;ht++){let xt=et*(.88+f()*.24),Ut=Ue(dt+(f()-.5)*.13,We-.02-f()*.13,ut+(f()-.5)*.13,(f()-.5)*.5,f()*Dt,(f()-.5)*.5,xt,xt*1.02),Rt=mt(...it,f());Y.add(Ut,Rt),ht%2===0&&tt.add(Ut,Rt)}}),b.push(Y,tt)}if(e.flower&&r){let Y=new Fe(i,s.flowerShape,s.flower,{to:6}),tt=new Fe(i,s.flowerFar,s.flower,{from:6,to:18});K(e.flower,(it,et)=>{if(at(it,et)){let gt=Ue(it,We-.03-f()*.11,et,(f()-.5)*.8,f()*Dt,(f()-.5)*.8,.068+f()*.018);Y.add(gt,V),f()<.5&&tt.add(gt,V)}}),b.push(Y,tt)}if(r){let[Y,tt,it,et]=e.grass,gt=new Fe(i,s.tuft,s.grass,{to:7}),dt=new Fe(i,s.tuft,s.grass,{from:7,to:18});if(K(it,(ut,lt)=>gt.add(Ue(ut,-.01,lt,0,f()*Dt,0,et*(.7+f()*.7),et*(.6+f()*.8)),mt(Y,tt,f()))),K(it/7,(ut,lt)=>dt.add(Ue(ut,-.01,lt,0,f()*Dt,0,et*1.9*(.7+f()*.6),et*(.7+f()*.6)),mt(Y,tt,f()))),b.push(gt,dt),n.weedy){let ut=!e.leaf||e.ripe,[lt,ht]=ut?["#8d9a56","#c4b27c"]:["#5f9440","#9cc263"],xt=ut?.62:.92,Ut=new Fe(i,s.weed,s.grass,{to:8,shadow:!0}),Rt=new Fe(i,s.weedFar,s.grass,{from:8,to:24}),Pt=tn(32,33),Tt=(Ht,qt)=>.55+.7*Ct(.3,.7,Pt(Ht*.35+40,qt*.35+40));K(9,(Ht,qt)=>{let W=Tt(Ht,qt);f()<W&&r.every(he=>Math.hypot(he.x-Ht,he.z-qt)>.55)&&Ut.add(Ue(Ht,-.02,qt,0,f()*Dt,0,xt*(.55+f()*.35),xt*(.45+W*.45)*(.75+f()*.5)),mt(lt,ht,Math.pow(f(),1.2)))}),K(3,(Ht,qt)=>{let W=Tt(Ht,qt);f()<W&&Rt.add(Ue(Ht,-.02,qt,0,f()*Dt,0,xt*(.95+f()*.6),xt*(.45+W*.45)*(.75+f()*.5)),mt(lt,ht,Math.pow(f(),1.2)))}),b.push(Ut,Rt)}if(n.wet){let ut=new me,lt=new pt(1,1,1);for(let xt=0;xt<G*.05;xt++){let Ut=(f()-.5)*u.L,Rt=(f()-.5)*u.W,Pt=.35+f()*f()*1.5;if(!g(Ut,Rt,Pt+.3))continue;let[Tt,Ht]=_(Ut,Rt),qt=18,W=ut.vertex(q(Tt,.012,Ht),q(0,1,0),0,0,lt),he=f()*9;for(let Yt=0;Yt<qt;Yt++){let ne=Yt/qt*Dt,wt=Pt*(1+.22*Math.sin(ne*2+he)+.13*Math.sin(ne*3+he*2)+.07*Math.sin(ne*7+he));ut.vertex(q(Tt+Math.cos(ne)*wt*1.35,.012,Ht+Math.sin(ne)*wt),q(0,1,0),0,0,lt)}for(let Yt=0;Yt<qt;Yt++)ut.i.push(W,W+1+(Yt+1)%qt,W+1+Yt)}let ht=new de(ut.done(),s.water);ht.renderOrder=1,i.add(ht)}if(!e.leaf||e.ripe){let ut=new Fe(i,s.leafFar,s.litter,{to:12});K(e.leaf?3:o?30:c?1.2:7,(lt,ht)=>ut.add(Ue(lt,.012+f()*.02,ht,(f()-.5)*.5,f()*Dt,(f()-.5)*.6,(o?.16:.1)+f()*.08),mt(...o?["#a8947f","#d6c4ad"]:["#94785a","#c2a883"],f()))),b.push(ut)}if(n.cuttings){let ut=new me;for(let ht=0;ht<G*.55;ht++){let xt=(f()-.5)*u.L,Ut=(f()-.5)*u.W;if(!g(xt,Ut,.4))continue;let[Rt,Pt]=_(xt,Ut),Tt=f()*Dt,Ht=.5+f()*1.1,qt=[];for(let W=0;W<=4;W++){let he=W/4-.5;qt.push(q(Rt+Math.cos(Tt)*Ht*he+.05*Math.sin(W*2+ht),.03+.05*f(),Pt+Math.sin(Tt)*Ht*he+.05*Math.cos(W*2+ht)))}ut.tube(qt,W=>.011-.005*W,v.clone().lerp(M,f()),4)}let lt=new de(ut.done(),s.bark);lt.castShadow=lt.receiveShadow=!0,i.add(lt)}e.ripe&&n.reaped&&l_(i,s,r,_,u,f)}return b.forEach(Y=>Y.ready()),{box:u,group:b,trunks:E,wide:m,long:d,rows:p}}function c_(i,t,{color:e="#2a66b0",rolled:n=[],down:s=[],full:r=[]},a,o){let c=new me,l=new me;if(t.forEach(([h,u],f)=>{let[p,m]=t[(f+1)%t.length],x=Math.hypot(p-h,m-u),d=Math.max(2,Math.round(x/.45)),g=(M,S,b=0)=>q(Mt(h,p,M)+(m-u)/x*b,S,-(Mt(u,m,M)-(p-h)/x*b)),_=o()*9,v=M=>.07*Math.abs(Math.sin(M*x/3*Math.PI))+.03*Math.sin(M*x*1.7+_);if(n.includes(f)){c.tube(Array.from({length:d+1},(M,S)=>g(S/d,We+.14-v(S/d)*1.4,.05*Math.sin(S*1.3+_))),M=>.09+.05*Math.abs(Math.sin(M*x*1.1+_))+.03*Math.sin(M*x*3.1),M=>mt(e,"#0f3566",.25+.35*Math.sin(M*x*2.3+_)),7);for(let M=0;M<d;M++)if(o()<.45){let S=M/d,b=(M+1)/d,y=.1+o()*.22;l.face([g(S,We+.1,.02),g(b,We+.1,.02),g(b,We-y*.6,.04),g(S,We-y,.04)],mt(e,"#7fb0e0",o()*.4))}}if(s.includes(f)&&c.tube(Array.from({length:d+1},(M,S)=>{let b=S/d;return g(b,We-.62+.13*Math.sin(b*x*.9+_)+.05*Math.sin(b*x*2.7),.05)}),M=>.022+.014*Math.sin(M*x*2.1+_),mt(e,"#143a66",.4),5),s.includes(f))for(let M=0;M<d;M++){let S=M/d,b=(M+1)/d,y=w=>We-.62+.13*Math.sin(w*x*.9+_)+.05*Math.sin(w*x*2.7);for(let[w,R]of[[0,.5],[.5,1]])l.face([g(S,Mt(We+.05-v(S),y(S),R),.04+.03*Math.sin(M)),g(b,Mt(We+.05-v(b),y(b),R),.04+.03*Math.sin(M+1)),g(b,Mt(We+.05-v(b),y(b),w),.03),g(S,Mt(We+.05-v(S),y(S),w),.03)],mt(e,"#6fa3d8",o()*.35))}if(r.includes(f)){for(let M=0;M<d;M++){let S=M/d,b=(M+1)/d,y=w=>.05+.05*Math.sin(w*x*1.3+_);for(let[w,R]of[[0,.34],[.34,.67],[.67,1]])l.face([g(S,Mt(We+.05-v(S),.12,R),y(S)*(1+R)),g(b,Mt(We+.05-v(b),.12,R),y(b)*(1+R)),g(b,Mt(We+.05-v(b),.12,w),y(b)*(1+w)),g(S,Mt(We+.05-v(S),.12,w),y(S)*(1+w))],mt(e,"#6fa3d8",o()*.35))}c.tube(Array.from({length:d+1},(M,S)=>g(S/d,.11,.12)),()=>.02,mt(e,"#143a66",.4),4)}}),c.i.length){let h=new de(c.done(),a.plain);h.castShadow=!0,i.add(h)}if(l.i.length){let h=new de(l.done(),new Re({vertexColors:!0,side:be,transparent:!0,opacity:.5,depthWrite:!1}));h.renderOrder=3,i.add(h)}}function l_(i,t,e,n,s,r){let a=new me,o=new pt("#e0ac1f"),c=new Fe(i,t.fruitNear,t.fruit,{}),l=e.reduce((u,f)=>Math.hypot(f.x,f.z)<Math.hypot(u.x,u.z)?f:u);for(let[u,f,p]of[[1.5,-1.4,.2],[2.15,-1.1,-.15],[1.75,-2,1.3]]){let m=q(l.x+u,0,l.z+f),x=.26,d=.18,g=.3,_=(M,S,b)=>q(m.x+M*Math.cos(p)+b*Math.sin(p),S,m.z-M*Math.sin(p)+b*Math.cos(p)),v=(M,S,b,y,w,R)=>{let E=(T,L,P)=>_(T,L,P);a.face([E(M,b,R),E(S,b,R),E(S,y,R),E(M,y,R)],o),a.face([E(S,b,w),E(M,b,w),E(M,y,w),E(S,y,w)],o),a.face([E(S,b,R),E(S,b,w),E(S,y,w),E(S,y,R)],o),a.face([E(M,b,w),E(M,b,R),E(M,y,R),E(M,y,w)],o),a.face([E(M,y,R),E(S,y,R),E(S,y,w),E(M,y,w)],o)};v(-x,x,.02,.04,-d,d);for(let M=0;M<4;M++){let S=.04+M*g/4+.01,b=S+g/4-.02;v(-x,x,S,b,-d,-d+.015),v(-x,x,S,b,d-.015,d),v(-x,-x+.015,S,b,-d,d),v(x-.015,x,S,b,-d,d)}for(let M of[-x,x-.02])for(let S of[-d,d-.02])v(M,M+.02,.02,g+.05,S,S+.02);for(let M=0;M<70;M++){let S=_((r()-.5)*x*1.75,.2+r()*.12,(r()-.5)*d*1.7);c.add(Ue(S.x,S.y+.05,S.z,r()*3,r()*Dt,r()*3,.056),mt("#87714f","#a68d66",r()))}}let h=new de(a.done(),t.plain);h.castShadow=h.receiveShadow=!0,i.add(h),c.ready()}var h_=[1,4,5,8,11],u_=[0,1,2,3,4],Ma=i=>i===4?1:i===5?2:i>5&&i<10?3:i===10||i===11?4:0,f_=i=>{if(i.leafNear)return;let t=i_(),e=qc(),n=new Map;Object.assign(i,{bark:qn(new Re({map:t,vertexColors:!0})),leaf:s=>(n.has(s.glow)||n.set(s.glow,qn(new Re({map:e,vertexColors:!0,side:be}),{glow:s.glow,warm:[1.35,1.4,.75]})),n.get(s.glow)),leafClose:r_(),leafNear:s_(),leafFar:a_(),fruitNear:yd(8,5),fruitFar:yd(4,2),flowerShape:vd(),flowerFar:vd(!1),fruit:qn(new Re({vertexColors:!0}),{glow:.35}),flower:qn(new Re({vertexColors:!0,side:be}),{glow:.8}),litter:new Re({vertexColors:!0,side:be,map:e})})};function ya(i,t,{stage:e,state:n,kit:s,focus:r,own:a}){f_(s);let o=a?.age&&(!_a[e].leaf||_a[e].ripe)?{..._a[e],...a.age==="old"?{floor:"#e0b893",soil:0}:{soil:.35}}:_a[e],c=n.dry?{...o,floor:"#"+mt(o.floor,"#efe2c8",.75).getHexString(),soil:o.soil*.5,grass:[...o.grass.slice(0,2).map(h=>"#"+mt(h,"#c9b67c",.6).getHexString()),o.grass[2]*.6,o.grass[3]*.8]}:n.wet?{...o,floor:"#"+mt(o.floor,"#5a4a3a",.45).getHexString()}:o,l=r?fn(t,0,s.soil(c.soil,c.floor),.5):fn(t,-.01,s.soil(c.soil,c.floor),.32);return o!==_a[e]&&a.age==="old"&&l.material.color.set(n.wet?"#6a6260":"#918883"),i.add(l),o_(i,t,c,n,s,r,a)}function d_(i,t){let e=sn(i),n=Math.max(1,Math.round(e.W/5)),s=e.W/n,r=Math.max(1,Math.round(e.L/3)),a=[-e.L/2-2.6,...Array.from({length:r},(l,h)=>-e.L/2+(h+.5)*e.L/r),e.L/2+2.6],o=[-e.W/2-2.6,...n>1?Array.from({length:n-1},(l,h)=>-e.W/2+(h+1)*s):[s*.32],e.W/2+2.6],c=a.map(l=>o.map((h,u)=>{let[f,p]=e.at(l,h),m=e.at(l,h+(u&&u<o.length-1?.55:0));return t(f,p)?null:{x:m[0],z:-m[1],y:0,within:$e(i,f,p)}}));return c.forEach((l,h)=>l.forEach((u,f)=>{u&&(u.links=[[1,0],[-1,0],[0,1],[0,-1]].map(([p,m])=>c[h+p]?.[f+m]).filter(Boolean))})),{box:e,grid:c,pitch:l=>l?.12:.04}}var Zc={};ol(Zc,{airs:()=>g_,grow:()=>Ta,land:()=>__,months:()=>m_,stands:()=>v_});var ys=new pt(1,1,1),jn=(i,[t,e],n=1)=>mt(t,e,Math.pow(i(),n));function ti(i,t,e,n,s,r,a,o,c,l,h){let u=Math.cos(t),f=Math.sin(t),p=q(u*.45,1,f*.45).normalize(),m=i.p.length/3;for(let x=0;x<h;x++){let d=x/h,g=n*Math.pow(d,1.7),_=e*(d-o*d*d*d),v=s*(1-d*d*.75),M=c.clone().lerp(l,Ct(0,.75,d));i.vertex(q(r+u*g-f*v,_,a+f*g+u*v),p,0,0,M),i.vertex(q(r+u*g+f*v,_,a+f*g-u*v),p,0,0,M)}i.vertex(q(r+u*n,e*(1-o),a+f*n),p,0,0,l);for(let x=0;x<h-1;x++){let d=m+x*2;i.i.push(d,d+1,d+2,d+2,d+1,d+3)}i.i.push(m+h*2-2,m+h*2-1,m+h*2)}function sr(i,t){let e=Le(i),n=new me,s=q(0,1,0);for(let r=0;r<(t?7:12);r++){let a=e()*Dt,o=.05+e()*.12,c=t?.007:.0028,l=(e()-.5)*.55,h=(e()-.5)*.55,u=.006+e()*.02,f=Math.cos(a),p=Math.sin(a),m=n.p.length/3,x=mt("#cdb67e","#efe0b0",e());for(let[d,g]of[[-1,-1],[-1,1],[1,-1],[1,1]])n.vertex(q(l+f*o*d-p*c*g,u+d*e()*.008,h+p*o*d+f*c*g),s,0,0,x);n.i.push(m,m+1,m+2,m+2,m+1,m+3)}return n.done()}function Vh(i){let t=Le(i),e=new me,n=7,s=.55+t()*.35,r=q((t()-.5)*.5,s,(t()-.5)*.5),a=[],o=[],c=t()*Dt;for(let h=0;h<n;h++){let u=c+(h+t()*.7)/n*Dt,f=.7+t()*.6;a.push(q(Math.cos(u)*f*.7,s*(.45+t()*.5),Math.sin(u)*f*.7)),o.push(q(Math.cos(u)*f*1.05,-.08,Math.sin(u)*f*1.05))}let l=(h,u,f,p)=>{let m=u.clone().sub(h).cross(f.clone().sub(h)).normalize();m.dot(h.clone().add(u).add(f))<0&&m.negate();let x=new pt(1,1,1).multiplyScalar((.86+t()*.2)*p),d=e.p.length/3;for(let g of[h,u,f])e.vertex(g,m,g.x*.13+i*.1,(g.z+g.y)*.13,g===o[o.indexOf(g)]?x.clone().multiplyScalar(.62):x);e.i.push(d,d+1,d+2)};for(let h=0;h<n;h++){let u=(h+1)%n;l(r,a[u],a[h],1),l(a[h],a[u],o[h],.88),l(o[h],a[u],o[u],.88)}return e.done()}var fe=(i,t,e)=>{let n=Math.imul(i+4096,73856093)^Math.imul(t+4096,19349663)^Math.imul(e+1,83492791);return n=Math.imul(n^n>>>15,739982445),n=Math.imul(n^n>>>12,695872825),((n^n>>>15)>>>0)/4294967296},kh=new WeakMap;function p_(i,t){if(!kh.has(i)){let e=Math.ceil(t.L/2),n=Math.ceil(t.W/2),s=new Uint8Array(e*n);for(let r=0;r<e;r++)for(let a=0;a<n;a++){let[o,c]=t.at(-t.L/2+r*2+1,-t.W/2+a*2+1);s[r*n+a]=Sn(i,o,c)<2.1?2:$e(i,o,c)?1:0}kh.set(i,{m:n,kind:s,n:e})}return kh.get(i)}var $i=class{constructor(t,e,n,{dp:s,dq:r,rows:a=[0],band:o={p0:-n.L/2,p1:n.L/2,q0:-n.W/2,q1:n.W/2},margin:c=.5,jitter:l=.1,wide:h=l*r,seed:u=1,put:f=()=>{},y:p=0,cast:m=!1,soft:x=0,tiers:d}){let g=a.length;Object.assign(this,{box:n,dp:s,dq:r,rows:a,band:o,jitter:l,wide:h,seed:u,put:f,y:p,cast:m,soft:x,tiers:d,n:Math.ceil((o.p1-o.p0)/s-1e-6),m:Math.ceil((o.q1-o.q0)/r-1e-6)*g}),this.on=new Uint8Array(this.n*this.m);let _=0,v=p_(e,n);for(let M=0;M<this.n;M++)for(let S=0;S<this.m;S++){let[b,y]=this.cell(M,S);if(b>o.p1||y>o.q1)continue;let w=v.kind[Math.min(v.n-1,Math.max(0,Math.floor((b+n.L/2)/2)))*v.m+Math.min(v.m-1,Math.max(0,Math.floor((y+n.W/2)/2)))],R=w===1;if(w===2){let[E,T]=n.at(b,y);R=$e(e,E,T)&&Sn(e,E,T)>c}R&&(this.on[M*this.m+S]=1,_++)}for(let M of d){let S=Math.max(1,Math.ceil(Math.min(_,(M.to===1/0||m&&M===d.at(-1)?_:Math.PI*M.to*M.to/(s*r/g))*2.1)/M.shapes.length*1.25)+16);M.meshes=M.shapes.map(b=>{let y=new hs(b,M.material,S);return y.setColorAt(0,ys),y.frustumCulled=!1,y.count=0,y.visible=!1,y.receiveShadow=!M.plain,y.castShadow=m,t.add(y),y}),M.room=S}this.reach=Math.max(...d.map(M=>M.to))*(1+x/2)}cell(t,e){let n=this.rows.length;return[this.band.p0+(t+.5)*this.dp,this.band.q0+(Math.floor(e/n)+.5)*this.dq+this.rows[e%n]]}ready(){return this.cast&&this.fill(null),this}fill(t){if(!t&&!this.cast)return;let{box:e,band:n,dp:s,dq:r,rows:a,n:o,m:c,on:l,seed:h,reach:u,wide:f}=this,p=a.length,m={s:1,t:1,x:0,z:0,c:ys},x=this.tiers.map(M=>M.meshes.map(()=>0)),d=e.a,g=this.tiers.length-1,_=t?t.map(M=>[M.x,-M.z,...e.to(M.x,-M.z)]):[[0,0,0,0]],v=!t||u===1/0;_.forEach(([,,M,S],b)=>{let y=(R,E,T)=>Math.max(0,Math.floor((R-u-E)/T)),w=(R,E,T,L)=>Math.min(L-1,Math.ceil((R+u-E)/T));for(let R=v?0:y(M,n.p0,s),E=v?o-1:w(M,n.p0,s,o);R<=E;R++)for(let T=v?0:y(S,n.q0,r)*p,L=v?c-1:(w(S,n.q0,r,c/p)+1)*p-1;T<=L;T++){if(!l[R*c+T])continue;let P=n.p0+(R+.5+(fe(R,T,h)-.5)*this.jitter)*s,A=n.q0+(Math.floor(T/p)+.5)*r+a[T%p]+(fe(R,T,h+1)-.5)*f,N=g;if(t){let nt=1/0,at=0;if(_.forEach(([,,Y,tt],it)=>{let et=Math.hypot(P-Y,A-tt);et<nt-1e-9&&(nt=et,at=it)}),at!==b||(this.soft&&(nt*=1+(fe(R,T,h+6)-.5)*this.soft),N=this.tiers.findIndex(Y=>nt>=Y.from&&nt<Y.to),N<0))continue}m.s=m.t=1,m.c=ys;let[O,F]=e.at(P,A);if(this.put(R,T,m,O,F)===!1)continue;let k=this.tiers[N],D=Math.floor(fe(R,T,h+2)*k.meshes.length),U=x[N][D];if(U>=k.room)continue;let z=k.aim?d+k.aim(R,T):k.square?d+(fe(R,T,h+3)<.5?Math.PI:0):fe(R,T,h+3)*Dt,G=Math.cos(z)*m.s,K=Math.sin(z)*m.s,V=k.meshes[D];V.instanceMatrix.array.set([G,0,-K,0,0,m.t,0,0,K,0,G,0,O,typeof this.y=="function"?this.y(P,A):this.y,-F,1],U*16);let H=V.instanceColor.array;H[U*3]=m.c.r,H[U*3+1]=m.c.g,H[U*3+2]=m.c.b,x[N][D]++}}),this.tiers.forEach((M,S)=>M.meshes.forEach((b,y)=>{b.count=x[S][y],b.visible=b.count>0;for(let[w,R]of[[b.instanceMatrix,16],[b.instanceColor,3]])w.clearUpdateRanges(),w.addUpdateRange(0,b.count*R),w.needsUpdate=!0}))}};function rr(i,t){let e=Ln(i)>0?1:-1,n=i.length,s=r=>{let[a,o]=i[r],[c,l]=i[(r+1)%n],h=Math.hypot(c-a,l-o)||1;return[-(l-o)/h*e,(c-a)/h*e]};return i.map(([r,a],o)=>{let c=s((o+n-1)%n),l=s(o),h=Math.max(.35,1+c[0]*l[0]+c[1]*l[1]);return[r+(c[0]+l[0])*t/h,a+(c[1]+l[1])*t/h]})}var Sa=(i,{dir:t,air:e},n,s)=>new On({uniforms:{top:{value:new pt(e.top)},low:{value:new pt(e.low)},sun:{value:t},warm:{value:new pt(e.sun)},trees:{value:new pt(e.trees)},bed:{value:new pt(n)},shade:{value:s}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 w;uniform vec3 trees,bed;uniform float shade;
    ${Bh}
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
    }`}),ba=(i,t,e)=>{let n=new fs(new Wi(i.map(([r,a])=>new ee(r,a))));n.rotateX(-Math.PI/2);let s=new de(n,e);return s.position.y=t,s},bd=()=>gn("crack",512,512,()=>{let i=Le(23),t=7,e=Array.from({length:t*t},(s,r)=>[(r%t+.15+i()*.7)/t,(Math.floor(r/t)+.15+i()*.7)/t,.9+i()*.14]),n=tn(64,4);return(s,r)=>{let a=s+(n(s*16,r*16)-.5)*.022,o=r+(n(s*16+9,r*16)-.5)*.022,c=Math.floor(a*t),l=Math.floor(o*t),h=9,u=9,f=1;for(let m=-1;m<=1;m++)for(let x=-1;x<=1;x++){let d=e[(l+x+t)%t*t+(c+m+t)%t],g=d[0]+Math.floor((c+m)/t)-a,_=d[1]+Math.floor((l+x)/t)-o,v=Math.sqrt(g*g+_*_);v<h?(u=h,h=v,f=d[2]):v<u&&(u=v)}let p=f*(.93+(n(s*64,r*64)-.5)*.16+(n(s*16+3,r*16)-.5)*.14)*Mt(.56,1,Ct(.001,.011,u-h+(n(s*32,r*32)-.5)*.006));return[p,p*.985,p*.95]}});function Yc(i,t,{edge:e=0,low:n=0,lanes:s=null,across:r=!0,every:a=9}={}){let o=sn(i),c=Math.max(1,Math.round(o.W/a)),l=Math.max(1,Math.round(o.L/6)),h=i.length,u=(S,b,y)=>({x:S,z:-b,y:y?n:e,within:y,links:[],off:t(S,b)}),f=(S,b)=>{S&&b&&S!==b&&!S.off&&!b.off&&!S.links.includes(b)&&(S.links.push(b),b.links.push(S))},p=Array.from({length:c},(S,b)=>-o.W/2+(b+.5)*o.W/c),m=s?.length?[...new Set(p.map(S=>s.reduce((b,y)=>Math.abs(y-S)<Math.abs(b-S)?y:b)))]:p,x=Array.from({length:l},(S,b)=>m.map(y=>{let[w,R]=o.at(-o.L/2+(b+.5)*o.L/l,y);return $e(i,w,R)&&Sn(i,w,R)>1.6?u(w,R,!0):null})),d=i.map(([S,b])=>[[0,u(S,b,!1)]]),g=(S,b,y)=>{let w=null;if(i.forEach(([A,N],O)=>{let[F,k]=i[(O+1)%h],D=F-A,U=k-N,z=b*U-y*D;if(Math.abs(z)<1e-6)return;let G=A-S.x,K=N+S.z,V=(G*U-K*D)/z,H=(G*y-K*b)/z;V>0&&V<12&&H>=0&&H<=1&&(!w||V<w.t)&&(w={t:V,k:H,i:O,l:Math.hypot(D,U)})}),!w)return null;let{k:R,i:E,l:T}=w,L=(1-R)*T<1.5?d[(E+1)%h][0]:d[E].find(([A])=>Math.abs(A-R)*T<1.5);if(L)return L[1];let P=u(Mt(i[E][0],i[(E+1)%h][0],R),Mt(i[E][1],i[(E+1)%h][1],R),!1);return d[E].push([R,P]),P};x.forEach((S,b)=>S.forEach((y,w)=>{if(y)for(let[R,E]of r?[[1,0],[-1,0],[0,1],[0,-1]]:[[1,0],[-1,0]])f(y,x[b+R]?.[w+E]||g(y,o.u[0]*R+o.v[0]*E,o.u[1]*R+o.v[1]*E))}));let _=d.flatMap((S,b)=>{let[y,w]=i[b],[R,E]=i[(b+1)%h],T=Math.hypot(R-y,E-w);return S.sort((L,P)=>L[0]-P[0]),S.flatMap(([L,P],A)=>{let N=S[A+1]?.[0]??1,O=Math.ceil((N-L)*T/7);return[P,...Array.from({length:Math.max(0,O-1)},(F,k)=>{let D=Mt(L,N,(k+1)/O);return u(Mt(y,R,D),Mt(w,E,D),!1)})]})});_.forEach((S,b)=>f(S,_[(b+1)%_.length]));let v=[..._,...x.flat()].filter(S=>S&&!S.off&&S.links.length);return{box:o,spots:v,start:S=>{let b=v.filter(E=>!E.within&&E.links.some(T=>T.within)),y=(b.length?b:v).map(E=>[E,E.x*S[0]-E.z*S[1],Math.abs(-E.x*S[1]-E.z*S[0])]),w=Math.min(...y.map(E=>E[1]));return{spot:y.filter(E=>E[1]<w+o.L*.12).sort((E,T)=>E[2]-T[2])[0][0],yaw:Math.atan2(-S[0],S[1])+.1}},pitch:()=>-.1}}function ar(i,{map:t,color:e,litter:n,lift:s=0,seed:r=0,size:a=1}){let o=new pt,c=u=>(f,p,m)=>{if(fe(f,p,4)<.25)return!1;m.s=u*a*(.5+fe(f,p,5)*.9),m.t=m.s*(.6+fe(f,p,6)*.4);let x=.94+fe(f,p,7)*.26;o.set(e).multiplyScalar(x),m.c=o},l=[1,2,3,4].map(u=>Vh(u*7)),h=new Re({map:t,vertexColors:!0,side:be});i({dp:.11,dq:.11,jitter:1,seed:r+1,put:c(.05),y:s,tiers:[{shapes:l,material:h,from:0,to:6}]}),i({dp:.27,dq:.25,jitter:1,seed:r+31,put:c(.095),y:s,tiers:[{shapes:l,material:h,from:0,to:20}]}),i({dp:.62,dq:.55,jitter:1,seed:r+41,put:c(.13),y:s,tiers:[{shapes:l,material:h,from:20,to:55}]}),i({dp:.9,dq:.9,jitter:1,seed:r+51,put:(u,f)=>fe(u,f,4)<.5&&void 0,y:s+.03,tiers:[{shapes:[sr(3,!1)],material:n,from:0,to:9}]})}var m_=[5,6,8,9,10,11],g_=[2,3,3,4,4,0],x_=[{tall:.17,blades:9,leaf:["#6f9a4c","#a9c77a"],water:!0,bed:"#a08e74",bank:["#6f8f52","#9cb573",.13]},{tall:.54,blades:24,leaf:["#446f3a","#86a65c"],water:!0,bed:"#8c7d66",bank:["#5f8449","#8fab66",.2]},{tall:.95,blades:22,leaf:["#456d3c","#86a35e"],ear:["#93a566","#bfc68f",.3],water:!0,bed:"#847661",bank:["#5c7f48","#8ca664",.2]},{tall:.93,blades:20,leaf:["#71854a","#b3ad6b"],ear:["#b3a262","#d8c88e",.75],bed:"#a6967b",bank:["#688449","#98a566",.17]},{tall:.86,blades:18,leaf:["#9a8a54","#cdb87c"],ear:["#b8924e","#dfc48c",1.1],bed:"#ad9c80",bank:["#7e8a54","#aea872",.16]},{bed:"#d9cab0",bank:["#8f8a5c","#b9ab80",.1]}],__=[["#b9aa8c",.5],["#a3b487",.9],["#9cad80",.9],["#b9b384",.7],["#c4b283",.5],["#d0c2a4",.3]],wa=.3,Ea=.18,vs=.25;function Rd(i,t,e,n,s,r,a,o,c,l=0){let h=Math.cos(e),u=Math.sin(e),f=.17+t()*.04,p=.05+t()*.05,m=q(h*.3,1,u*.3).normalize(),x=d=>q(s+h*(p+f*(.25+.75*Math.min(1,a))*d),n+f*(.9*d*(1-Math.min(1,a)*.55)-a*.85*d*d),r+u*(p+f*(.25+.75*Math.min(1,a))*d));for(let d=0;d<c;d++){let g=(d+.4)/c,_=x(g),v=x(g+.06),M=v.clone().sub(_).normalize(),S=q(-u,0,h),b=l?1.9:1,y=(d%3-1)*(.0075-.0045*g)*b+(t()-.5)*.003,w=.0105*b,R=.004*b,E=jn(t,o).multiplyScalar(.9+t()*.2),T=i.p.length/3;_.addScaledVector(S,y),_.y+=(d%2?.003:-.003)*b;let L=M.clone().addScaledVector(S,Math.sign(y)*.35).normalize(),P=S.clone().multiplyScalar(R);P.y+=(d%2?1:-1)*R*.7;for(let A of[_.clone().addScaledVector(L,-w*.7),_.clone().add(P),_.clone().addScaledVector(L,w),_.clone().sub(P)])i.vertex(A,m,0,0,E);i.i.push(T,T+1,T+2,T,T+2,T+3)}}function wd(i,t,e){let n=Le(i),s=new me,{tall:r,blades:a,leaf:o,ear:c}=t,l=new pt(o[0]).multiplyScalar(.42),h=r<.3,u=e?Math.round(a*(h?.6:.42)):a,f=e?1.75:1,p=h?.022:.045;for(let m=0;m<u;m++){let x=n()*Dt,d=r*(.68+n()*.36);ti(s,x,d,r*(h?.16+n()*.3:.14+n()*.34),(h?.0032:.0052)*f*(.8+n()*.4),Math.cos(x)*p*n(),Math.sin(x)*p*n(),h?.02:.06+n()*.22,l,jn(n,o),e?2:h?3:4)}if(c)for(let m=0;m<(e?4:7);m++){let x=n()*Dt,d=r*(.84+n()*.12);e||ti(s,x,d,.05,.0022,0,0,0,l,jn(n,o),2),Rd(s,n,x,d,Math.cos(x)*.02,Math.sin(x)*.02,c[2]*(.8+n()*.4),c,e?8:26,e)}return s.done()}function Ed(i,t,e,n,s){let r=Le(i),a=new me,{tall:o,leaf:c,ear:l}=t,h=new pt(c[0]).multiplyScalar(.5),u=o<.3,f=(p,m,x,d,g,_,v,M)=>{let S=a.p.length/3,b=Math.cos(x),y=Math.sin(x),w=q(b*.3,1,y*.3).normalize();a.vertex(q(p-y*g,M?d:0,m+b*g),w,0,0,M?v:h),a.vertex(q(p+y*g,M?d:0,m-b*g),w,0,0,M?v:h),a.vertex(q(p+b*_,M?d-M:d,m+y*_),w,0,0,v),a.i.push(S,S+1,S+2)};for(let p=0;p<s;p++){let m=u?(Math.floor(r()*3)-1)*Ea+(r()-.5)*.05:(r()-.5)*e,x=u?(r()<.5?-.5:.5)*wa+(r()-.5)*.05:(r()-.5)*n,d=r()*Dt;f(m,x,d,o*(.75+r()*.27),u?.01:.02,o*(.12+r()*.25),jn(r,c)),l&&p%2&&f(m,x,d,o*(.9+r()*.1),.014,.13,jn(r,l),.03+l[2]*.07)}return a.done()}function Td(i,t,e){let n=Le(i),s=new me,r=new pt("#4d7030"),a=t?["#7f9c4a","#bccb7e"]:["#83ad4c","#c0da84"],o=["#59483a","#8f7458"];for(let c=0;c<(e?5:9);c++){let l=n()*Dt;ti(s,l,.55+n()*.38,.22+n()*.22,e?.02:.0115,Math.cos(l)*.02,Math.sin(l)*.02,.05+n()*.18,r,jn(n,a),e?2:4)}if(t)for(let c=0;c<(e?4:7);c++){let l=n()*Dt,h=.8+n()*.16;ti(s,l,h,.08,e?.006:.003,0,0,0,r,jn(n,a),2),Rd(s,n,l,h,Math.cos(l)*.02,Math.sin(l)*.02,.35+n()*.35,o,e?9:24,e)}return s.done()}function Ad(i,t,e){let n=Le(i),s=new me,r=new pt("#8c7a58");for(let a=0;a<(e?7:17);a++){let o=n()*Dt,c=Math.sqrt(n())*.042;ti(s,o,.075+n()*.05,.012+n()*.02,(e?.008:.0034)*(.8+n()*.5),Math.cos(o)*c,Math.sin(o)*c,0,r,mt("#c9b27c","#e8d8a8",n()),e?1:2)}for(let a=0;a<(e?2:6);a++){let o=n()*Dt;ti(s,o,.1+n()*.1,.05+n()*.06,e?.006:.0036,0,0,.1,r,t?mt("#86a84a","#b0c464",n()):mt("#b39c66","#cdb984",n()),e?1:3)}return s.done()}function M_(i,t,e,n){let s=new me,r=[[-.6,-.05],[-.27,vs],[.22,vs],[.46,-.02]].map(([c,l])=>rr(t,c).map(([h,u])=>q(h,l+n,-u))),a=Ln(t)>0;for(let c=0;c<3;c++)t.forEach((l,h)=>{let u=(h+1)%t.length,f=[r[c][h],r[c][u],r[c+1][u],r[c+1][h]],p=f[1].clone().sub(f[0]).cross(f[3].clone().sub(f[0])).normalize(),m=s.p.length/3;p.y<0&&p.negate(),f.forEach(x=>s.vertex(x,p,x.x*.45,x.z*.45+x.y*.45,ys)),a?s.i.push(m,m+1,m+2,m,m+2,m+3):s.i.push(m,m+2,m+1,m,m+3,m+2)});let o=new de(s.done(),e);o.castShadow=o.receiveShadow=!0,i.add(o)}function y_(i,t,e){let n=tn(64,12),s=t.ear?mt(t.leaf[1],t.ear[1],.45):mt(t.leaf[0],t.leaf[1],.7),r=gn("canopy",256,256,()=>(c,l)=>{let h=.74+n(c*64,l*64)*.3+n(c*32+5,l*32)*.14+(n(c*8,l*8)-.5)*.1;return[h,h,h*.96]}),a=qn(new Re({map:r,color:s}),{glow:.3}),o=a.onBeforeCompile;return a.onBeforeCompile=c=>{o(c),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`float away=length(vViewPosition);if(away<${e.toFixed(1)}+fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*9.)discard;
#include <map_fragment>`)},a.customProgramCacheKey=()=>"canopy"+e,a}function Ta(i,t,{stage:e,state:n={},month:s,kit:r,light:a,focus:o}){let c=x_[e],l=sn(t),h=[],u=Le(41+Math.round(l.L*10)),f=rr(t,.4),p=e===5,m=o?0:-.006,x=!n.dry&&(p?!!n.flooded:c.water&&!n.drained||!!n.wet),d=p&&n.tilled&&!x,g=n.dry||n.drained&&!p,_=tn(32,37),v="#"+(d?new pt("#b59c80"):n.dry?mt(c.bed,"#e6d9bf",.65):n.wet?mt(c.bed,"#6b5946",.5):g?mt(c.bed,"#c9b99c",.5):new pt(c.bed)).getHexString(),M=g&&!d?new Re({map:bd(),color:v}):r.soil(0,v);if(i.add(fn(f,m,M,g?.55:d?.7:.4)),M_(i,t,r.soil(p||n.dry?.35:.8,p?"#c2b795":"#a9ad86"),m),x)i.add(ba(f,.045+m,Sa(r,a,p?"#a58c6c":c.bed,p?1:[1,.62,.5][e]||1)));else if(n.wet){let O=Sa(r,a,"#7d6a52",1);for(let F=0;F<l.L*l.W*.05;F++){let k=(u()-.5)*l.L,D=(u()-.5)*l.W,U=.5+u()*u()*2.6,[z,G]=l.at(k,D),K=u()*9;!$e(t,z,G)||Sn(t,z,G)<U*1.3+.5||i.add(ba(Array.from({length:26},(V,H)=>{let nt=H/26*Dt,at=U*(1+.22*Math.sin(nt*2+K)+.13*Math.sin(nt*3+K*2)+.07*Math.sin(nt*7+K)),[Y,tt]=[Math.cos(nt)*at*1.5,Math.sin(nt)*at*.8];return[z+l.u[0]*Y+l.v[0]*tt,G+l.u[1]*Y+l.v[1]*tt]}),.012+m+F*1e-5,O))}}let S=.62,b=O=>h.push(new $i(i,t,l,{margin:S,...O})),y=new pt,w=(O,F,k,D,U,z=0)=>{let G=.86+fe(O,F,7)*.22+(_(D*.13+50,U*.13+50)-.5)*.16;y.setRGB(G*(1+z*.1),G,G*(1-z*.06)),k.c=y};if(p){if(!x)if(d)ar(b,{map:M.map,color:v,litter:r.grass,lift:m});else{let O=s===10||s===11;b({dp:Ea,dq:wa,put:(k,D,U,z,G)=>{if(fe(k,D,4)<.03)return!1;U.s=.9+fe(k,D,5)*.25,U.t=.8+fe(k,D,6)*.4,w(k,D,U,z,G)},y:m,tiers:[{shapes:[1,2,3,4].map(k=>Ad(k*11,O,0)),material:r.grass,from:0,to:7},{shapes:[1,2,3].map(k=>Ad(k*13,O,1)),material:r.grass,from:7,to:26}]}),b({dp:.5,dq:.5,jitter:1,seed:31,put:(k,D,U,z,G)=>{if(fe(k,D,4)>(n.reaped||s===10||s===11?.92:.55))return!1;w(k,D,U,z,G),!n.reaped&&s!==10&&s!==11&&y.multiplyScalar(.84)},y:m,tiers:[{shapes:[1,2,3].map(k=>sr(k*5,!1)),material:r.grass,from:0,to:9},{shapes:[1,2].map(k=>sr(k*7,!0)),material:r.grass,from:9,to:32}]})}}else{let O=(G,K,V,H,nt)=>{n.sick&&fe(G,K,9)<Ct(.42,.62,_(H*.3+20,nt*.3+20))?y.multiply(e>2?new pt(.78,.58,.48):new pt(1.4,.88,.58)):n.dry&&y.multiply(new pt(1.22,1.02,.72))},F=(G,K,V,H,nt)=>{V.s=.92+fe(G,K,5)*.18,V.t=.88+fe(G,K,6)*.2,w(G,K,V,H,nt,fe(G,K,8)-.5),O(G,K,V,H,nt)},k=c.tall<.3,D=k?5:3.2,U=k?17:10,z=k?46:34;if(o!==void 0&&b({dp:Ea,dq:wa,put:F,y:m,tiers:[{shapes:[1,2,3,4].map(G=>wd(G*17,c,0)),material:r.grass,from:.36,to:D},{shapes:[1,2,3].map(G=>wd(G*29,c,1)),material:r.grass,from:D,to:U}]}),b({dp:Ea*3,dq:wa*2,jitter:k?.02:.4,seed:11,put:F,y:m,tiers:[{shapes:[1,2,3].map(G=>Ed(G*31,c,Ea*3.4,wa*2.3,k?18:15)),material:r.grass,from:U,to:z,square:k}]}),!k){b({dp:1.5,dq:1.2,jitter:.9,seed:21,put:F,y:m,tiers:[{shapes:[1,2,3].map(K=>Ed(K*37,{...c,tall:c.tall*1.02},1.7,1.4,22)),material:r.grass,from:z,to:1/0}]});let G=fn(rr(t,.75),c.tall*(c.ear?.8:.72)+m,y_(r,c,z*.62),.35);G.receiveShadow=!1,i.add(G)}}if(n.weedy)if(p){let O=(F,k,D,U,z)=>{let G=Ct(.25,.65,_(U*.33+10,z*.33+10));if(fe(F,k,4)>.35+G*.65)return!1;D.s=.16+fe(F,k,5)*.12,D.t=(.1+G*.16)*(.7+fe(F,k,6)*.6),y.copy(mt("#6f9440","#a8b868",fe(F,k,7))),D.c=y};b({dp:.17,dq:.17,jitter:1,seed:61,put:O,y:m,tiers:[{shapes:[r.tuft],material:r.grass,from:0,to:8}]}),b({dp:.42,dq:.42,jitter:1,seed:71,put:(F,k,D,U,z)=>{if(O(F,k,D,U,z)===!1)return!1;D.s*=2.1},y:m,tiers:[{shapes:[r.tuft],material:r.grass,from:8,to:40}]})}else{let O=e>1,F=[.36,.86,1.34,1.3,1.22][e],k=(G,K)=>Ct(.32,.62,_(G*.28+10,K*.28+10)),D=(G,K,V,H,nt)=>{if(fe(G,K,4)>.38+k(H,nt)*.55)return!1;V.s=F*(.85+fe(G,K,5)*.3),V.t=F*(.86+fe(G,K,6)*.26),w(G,K,V,H,nt)},U=[1,2,3].map(G=>Td(G*19,O,0)),z=[1,2].map(G=>Td(G*23,O,1));b({dp:e?.54:.44,dq:e?.5:.42,jitter:1,seed:61,put:D,y:m,tiers:[{shapes:U,material:r.grass,from:.8,to:7},{shapes:z,material:r.grass,from:7,to:20}]}),b({dp:1.05,dq:1.05,jitter:1,seed:65,put:D,y:m,tiers:[{shapes:z,material:r.grass,from:20,to:90}]}),e<2&&b({dp:.15,dq:.15,jitter:1,seed:81,put:(G,K,V,H,nt)=>{let at=k(H+30,nt);if(fe(G,K,4)>.25+at*.7)return!1;V.s=.1+fe(G,K,5)*.09,V.t=.1+fe(G,K,6)*.1,y.copy(mt("#5f8a3c","#93b45a",fe(G,K,7))),V.c=y},y:m+.02,tiers:[{shapes:[r.tuft],material:r.grass,from:0,to:7.5}]}),e<2&&b({dp:.4,dq:.4,jitter:1,seed:91,put:(G,K,V,H,nt)=>{let at=k(H+30,nt);if(fe(G,K,4)>.25+at*.7)return!1;V.s=.34,V.t=.16,y.copy(mt("#5f8a3c","#93b45a",fe(G,K,7))),V.c=y},y:m+.02,tiers:[{shapes:[r.tuft],material:r.grass,from:7.5,to:30}]})}let[R,E,T]=c.bank,L=new Fe(i,r.tuft,r.grass,{to:8}),P=new Fe(i,r.tuft,r.grass,{from:8,to:o?60:1/0}),A=n.weedy?2.1:1,N=(O,F)=>t.forEach(([k,D],U)=>{let[z,G]=t[(U+1)%t.length],K=Math.hypot(z-k,G-D),V=Ln(t)>0?1:-1;for(let H=0;H<K*O;H++){let nt=u(),at=(u()-.5)*1.02-.03,Y=Mt(k,z,nt)-(G-D)/K*at*V,tt=Mt(D,G,nt)+(z-k)/K*at*V,it=Ct(.28,.1,Math.abs(at)),et=at<-.27?Mt(-.05,vs,(at+.6)/.33):at>.22?Mt(vs,-.02,(at-.22)/.24):vs;F(Y,-tt,Se(et,-.05,vs)+m,it)}});if(o&&N(46,(O,F,k,D)=>{let U=T*(.6+u()*.8)*(1-D*.55);L.add(Ue(O,k-.012,F,0,u()*Dt,0,T*(.7+u()*.6),U*Mt(A,1,D)),mt(R,E,u()))}),N(o?11:5,(O,F,k,D)=>P.add(Ue(O,k-.012,F,0,u()*Dt,0,T*2*(.7+u()*.6),T*(.7+u()*.7)*(1-D*.5)*Mt(A,1,D)),mt(R,E,u()))),h.push(L,P),n.weedy&&o){let O=new Fe(i,r.weed,r.grass,{to:9}),F=new Fe(i,r.weedFar,r.grass,{from:9}),k=p?.4:.62;N(4,(D,U,z,G)=>{if(G>.3)return;let K=Ue(D,z-.02,U,0,u()*Dt,0,k*(.5+u()*.3),k*(.6+u()*.6)),V=p?mt("#8d9a56","#c4b27c",u()):mt("#5f9440","#a5c468",u());O.add(K,V),F.add(K,V)}),h.push(O,F)}return h.forEach(O=>O.ready()),{group:h}}var v_=(i,t)=>Yc(i,t,{edge:vs,low:-.03});var Ra=tn(32,91),bs=Math.PI/180,S_=()=>gn("ribs",128,16,()=>i=>{let t=i*8%1,e=.8+.2*Ct(.08,.3,t)*Ct(1,.8,t);return[e,e,e]}),b_=()=>gn("slats",16,128,()=>(i,t)=>{let e=t*11%1,n=.72+.28*Ct(0,.25,e)-.1*Ct(.6,1,e);return[n,n,n]}),w_=()=>gn("tiles",128,128,()=>(i,t)=>{let e=t*12,n=e%1,s=(i*3+Math.floor(e)*.37%1)%1,r=.8+.16*Ra(i*24+Math.floor(e)*7,t*60)-.22*Ct(.8,1,n)-.1*Ct(.95,1,s);return[r,r,r]}),E_=()=>gn("kawara",128,128,()=>(i,t)=>{let e=i*4%1,n=t*4%1,s=Math.pow(Math.abs(Math.cos(e*Math.PI)),.8),r=.5+.42*s-.26*Ct(.8,1,n)+.1*Ct(.25,.05,n)+(Ra(i*8,t*8)-.5)*.12;return[r*.98,r,r*1.03]});function Ld(i){if(i.siding)return i;let t={vertexColors:!0,side:be};return Object.assign(i,{siding:new Re({...t,map:S_()}),slats:new Re({...t,map:b_()}),tiles:new Re({...t,map:w_()}),kawara:new In({...t,map:E_(),shininess:34,specular:"#59616b"}),tarp:qn(new Re(t),{glow:.28}),clear:new Re({...t,transparent:!0,opacity:.26,depthWrite:!1}),haze:new Re({...t,transparent:!0,opacity:.62,depthWrite:!1}),net:new Re({...t,transparent:!0,opacity:.62,depthWrite:!1}),mud:new In({color:"#665e57",specular:"#4c565c",shininess:60,transparent:!0,opacity:.82}),cable:new Kn({color:"#3d454b"})})}var $c=class{constructor(){this.of=new Map}get(t){let e=this.of.get(t);return e||this.of.set(t,e=new me),e}put(t,e,n=0){for(let[s,r]of this.of){if(!r.i.length)continue;let a=new de(r.done(),e[s]),o=e[s].transparent;a.castShadow=!o||s==="haze",a.receiveShadow=!0,o&&(a.renderOrder=4+n),t.add(a)}}};function Kc(i,t,e=!0){e||([i,t]=[t,i]);let n=Math.hypot(t[0]-i[0],t[1]-i[1])||1,s=[(t[0]-i[0])/n,(t[1]-i[1])/n];return Object.assign((r,a,o=0)=>q(i[0]+s[0]*r+s[1]*o,a,-(i[1]+s[1]*r-s[0]*o)),{l:n,to:(Math.atan2(s[1],-s[0])/bs+360)%360})}var Xe=(i,t,e,n,s,r,a,o,c=1)=>i.face([t(e,s,a),t(n,s,a),t(n,r,a),t(e,r,a)],o,c);function Ce(i,t,e,n,s,r,a,o,c){Xe(i,t,e,n,s,r,o,c),i.face([t(e,s,a),t(e,s,o),t(e,r,o),t(e,r,a)],c),i.face([t(n,s,o),t(n,s,a),t(n,r,a),t(n,r,o)],c),i.face([t(e,r,o),t(n,r,o),t(n,r,a),t(e,r,a)],c),i.face([t(e,s,a),t(n,s,a),t(n,s,o),t(e,s,o)],c)}var or=(i,t)=>Math.abs(((i-t)%360+540)%360-180);function T_(i,t,e){let{high:n=3.1,rise:s=2.4,over:r=.9,wall:a="#e8e4d8",base:o="#8d7550",box:c="#7b7f80",sash:l="#8a7350",roof:h="#7a828c",tile:u=!0,floors:f=1,wood:p=u,story:m=2.75,clad:x=!1}=e,d=Ln(t)>0,g=i.get("plain"),_=i.get("slats"),v=J(a),M=J("#40372f"),S=J("#a5a198"),b=J("#2f3539"),y=J("#6a645b");t.forEach((T,L)=>{let P=Kc(T,t[(L+1)%t.length],d),A=Math.max(1,Math.round(P.l/3.6)),N=P.l<1.4?[["w",1]]:Array.from({length:A},()=>p?[["b",1],["k",.9],["b",1]]:[["w",1],["k",1],["w",1]]).flat(),O=x?i.get("tiles"):g;for(let F=0;F<f;F++){let k=e.fronts?.find(Y=>Y.edge===L&&(Y.floor===void 0||Y.floor===F)),D=k?.parts?k.parts.split(" ").map(Y=>[Y[0],+Y.slice(1)]):N,U=J(k?.sash||l),z=J(k?.base||o),G=D.some(Y=>Y[0]==="o"),K=P.l/D.reduce((Y,tt)=>Y+tt[1],0),V=F*m,H=F===f-1?n:V+m,nt=Math.min(V+2.62,H-.12),at=0;if(!F)if(!G)Ce(g,P,-.02,P.l+.02,0,k?.base?.12:.36,0,.05,S);else{let Y=0;for(let[tt,it]of D)tt!=="o"&&tt!=="d"&&Ce(g,P,Y*K,(Y+it)*K,0,.36,0,.05,S),Y+=it}Xe(O,P,0,P.l,nt,H,0,v),p&&Ce(g,P,0,P.l,nt-.05,nt+.07,0,.05,M),D.forEach(([Y,tt],it)=>{let et=at+tt*K,gt=et-at,dt=V+.36;if(p&&(it||gt>.5)&&Ce(g,P,at-.06,at+.06,dt,H,0,.055,M),(Y==="w"||Y==="k"||Y==="t")&&(Xe(O,P,at,et,dt,nt,0,v),p&&e.low&&Y!=="t"&&Xe(_,P,at,et,dt,V+.95,.012,J(o))),Y==="b"&&Xe(k?.base?g:i.get("siding"),P,at,et,k?.base?V+.12:dt,nt,k?.base?.012:0,z),Y==="b"&&k?.base)for(let ut=at+.45;ut<et-.1;ut+=.45)Xe(g,P,ut-.008,ut+.008,V+.12,nt,.016,mt(k.base,"#2b241d",.55));if(Y==="o"&&(A_(i,P,at,et,V,k,M),Xe(g,P,at,et,nt-.02,H,.03,M)),Y==="t"&&Ce(_,P,at+.05,et-.05,dt,V+2.26,0,.13,J(c)),Y==="s"||Y==="k"){let ut=Y==="s"?V+.42:V+1,lt=V+(Y==="s"?2.12:2),ht=at+(Y==="k"?gt*.12:.05),xt=et-(Y==="k"?gt*.12:.05),Ut=Math.max(2,Math.round((xt-ht)/.92));Xe(g,P,ht,xt,ut,lt,.03,b);for(let Rt=0;Rt<Ut;Rt++){let Pt=ht+(xt-ht)*Rt/Ut,Tt=(xt-ht)/Ut;Y==="s"&&Rt%3!==1&&Xe(g,P,Pt+.04,Pt+Tt*(Rt%3?.62:.96),ut,lt,.035,y),Ce(g,P,Pt-.022,Pt+.022,ut,lt,.03,.075,U)}for(let Rt of Y==="k"&&!p?[ut,lt]:[ut,Mt(ut,lt,.42),lt])Ce(g,P,ht-.05,xt+.05,Rt-(Rt===ut?.07:.02),Rt+.03,.03,.085,U);if(Ce(g,P,xt-.03,xt+.03,ut,lt,.03,.085,U),Y==="s"){Xe(g,P,ht,xt,lt+.08,nt-.07,.03,b);for(let Rt=0;Rt<=Ut;Rt+=2)Ce(g,P,ht+(xt-ht)*Math.min(Rt,Ut)/Ut-.03,ht+(xt-ht)*Math.min(Rt,Ut)/Ut+.03,lt,nt,.03,.07,U)}}if(Y==="d"){Xe(g,P,at,et,V+.1,nt,.01,J("#2e3134"));let ut=J("#6b7074");for(let lt=at+.08;lt<et-.05;lt+=.115)Ce(g,P,lt,lt+.035,V+.12,V+2.05,.01,.05,ut);for(let lt of[.12,1,2.05])Ce(g,P,at+.03,et-.03,V+lt,V+lt+.07,.01,.06,ut);if(Ce(g,P,(at+et)/2-.05,(at+et)/2+.05,V+.12,V+2.1,.01,.065,ut),!G){let lt=J(h);i.get(u?"kawara":"siding").face([P(at-.5,V+2.5,1.25),P(et+.5,V+2.5,1.25),P(et+.5,V+2.95,.02),P(at-.5,V+2.95,.02)],lt),Ce(g,P,at-.5,et+.5,V+2.4,V+2.49,.02,1.25,M)}}at=et})}});let w=i.get(u?"kawara":"siding"),R=J(h),E=J(u?"#5b626b":h).clone();for(let T of e.parts||[t]){let L=sn(T),P=L.L/2+r,A=L.W/2+r,N=(U,z,G)=>{let[K,V]=L.at(U,z);return q(K,G,-V)},O=n-.1,F=[[-P,-A],[P,-A],[P,A],[-P,A]];if(e.flat){g.face(F.map(([U,z])=>N(U,z,n+.25)),R),F.forEach(([U,z],G)=>{let[K,V]=F[(G+1)%4];g.face([N(U,z,n-.1),N(K,V,n-.1),N(K,V,n+.25),N(U,z,n+.25)],v)});continue}let k=Math.max(.3,P-A),D=O+s;if(w.face([N(-P,-A,O),N(P,-A,O),N(k,0,D),N(-k,0,D)],R),w.face([N(P,A,O),N(-P,A,O),N(-k,0,D),N(k,0,D)],R),w.face([N(P,-A,O),N(P,A,O),N(k,0,D)],R),w.face([N(-P,A,O),N(-P,-A,O),N(-k,0,D)],R),g.face(F.map(([U,z])=>N(U,z,O-.1)),M),F.forEach(([U,z],G)=>{let[K,V]=F[(G+1)%4];g.face([N(U,z,O-.12),N(K,V,O-.12),N(K,V,O+.03),N(U,z,O+.03)],u?E:M)}),!!u){g.tube([N(-k-.15,0,D+.1),N(k+.15,0,D+.1)],[.17,.17],E,6);for(let U of[-1,1]){for(let K of[-1,1])g.tube([N(U*k,0,D+.05),N(U*P,K*A,O+.07)],[.12,.12],E,6);let[z,G]=L.at(U*(k+.2),0);g.tube([q(z,D-.05,-G),q(z,D+.4,-G)],[.17,.11],E,6)}}}}function A_(i,t,e,n,s,{deep:r=3.4,inside:a="#3b342d"},o){if(n-e>3)return R_(i,t,e,n,s,r,a,o);let c=i.get("plain"),l=s+2.6,h=J(a),u=mt(a,"#2a241e",.45),f=mt(a,"#201b17",.62),p=.46;for(let[g,_]of[[e+.02,.02],[n-.02,-.02]]){c.face([t(g,s,0),t(g,s,-r*.45),t(g,l,-r*.45),t(g,l,0)],h),c.face([t(g,s,-r*.45),t(g,s,-r),t(g,l,-r),t(g,l,-r*.45)],u);for(let v=p;v<r;v+=p)c.face([t(g+_*.3,s,-v),t(g+_*.3,s,-v-.03),t(g+_*.3,l,-v-.03),t(g+_*.3,l,-v)],f)}Xe(c,t,e,n,s,l,-r,u),c.face([t(e,l,0),t(n,l,0),t(n,l,-r),t(e,l,-r)],J("#241e19")),c.face([t(e,s+.05,.35),t(n,s+.05,.35),t(n,s+.05,-r),t(e,s+.05,-r)],J("#8b8172"));for(let g=.25;g<r;g+=.45)Ce(c,t,e,n,l-.1,l-.01,-g-.06,-g,o);let m=Math.min(1.9,(n-e)*.62),x=n-m-.05,d=J("#8a6f45");Xe(c,t,x,x+m,s+1.05,s+1.95,-r+.03,J("#59605f"));for(let g of[x,x+m/2,x+m])Ce(c,t,g-.025,g+.025,s+1.02,s+1.98,-r+.03,-r+.07,d);for(let g of[1.02,1.95])Ce(c,t,x,x+m,s+g,s+g+.05,-r+.03,-r+.07,d);for(let g of[e,n])Ce(c,t,g-.06,g+.06,s,l+.1,-.02,.07,o);n-e<3&&c.tube([t(e-.13,s+.05,.12),t(e-.13,l-.25,.12),t(e-.2,l+.05,.3)],[.04,.04,.04],J("#6f8a7d"),7)}function R_(i,t,e,n,s,r,a,o){let c=i.get("plain"),l=s+3.1,h=J(a),u=J("#4a392c"),f=mt(a,"#5d5246",.35),p=(m,x)=>{c.face([m(0,s),m(x,s),m(x,s+.45),m(0,s+.45)],f),c.face([m(0,s+.45),m(x,s+.45),m(x,l),m(0,l)],h);let d=Math.max(1,Math.round(x/1.85));for(let g=0;g<=d;g++){let _=Se(g/d*x,.07,x-.07);c.face([m(_-.07,s,.03),m(_+.07,s,.03),m(_+.07,l,.03),m(_-.07,l,.03)],u)}c.face([m(0,s+.42,.025),m(x,s+.42,.025),m(x,s+.53,.025),m(0,s+.53,.025)],u)};p((m,x,d=0)=>t(e+m,x,-r+d),n-e),p((m,x,d=0)=>t(e+.02+d,x,-m),r),p((m,x,d=0)=>t(n-.02-d,x,-m),r),c.face([t(e,l,0),t(n,l,0),t(n,l,-r),t(e,l,-r)],J("#3d2e22")),c.face([t(e,s+.012,.1),t(n,s+.012,.1),t(n,s+.012,-r),t(e,s+.012,-r)],J("#6a6157"));for(let m=.3;m<r;m+=.5)Ce(c,t,e,n,l-.12,l-.01,-m-.06,-m,u);for(let m=1;m<=3;m++){let x=Mt(e,n,m/4);c.face([t(x-.09,l-.36,0),t(x-.09,l-.36,-r),t(x-.09,l-.1,-r),t(x-.09,l-.1,0)],u),c.face([t(x+.09,l-.36,0),t(x+.09,l-.36,-r),t(x+.09,l-.1,-r),t(x+.09,l-.1,0)],u),c.face([t(x-.09,l-.36,0),t(x+.09,l-.36,0),t(x+.09,l-.36,-r),t(x-.09,l-.36,-r)],o)}for(let m of[e,n])Ce(c,t,m-.06,m+.06,s,l,-.02,.07,o)}function C_(i,t,e){let{high:n=2.8,rise:s=1.1,over:r=.4,wall:a="#b7aa92",roof:o="#878c8f",band:c=null,trim:l="#6e4a38",face:h=null,shutters:u=null,panel:f=.8,across:p=!1,monitor:m=null,holes:x=null}=e,d=i.get("plain"),g=i.get("siding"),_=sn(t),v=(p?_.W:_.L)/2,M=(p?_.L:_.W)/2,S=J(a),b=(H,nt)=>p?_.at(nt,-H):_.at(H,nt),y=(H,nt,at)=>{let[Y,tt]=b(H,nt);return q(Y,at,-tt)},w=[[-v,-M],[v,-M],[v,M],[-v,M]].map(([H,nt])=>b(H,nt)),R=w.map((H,nt)=>Kc(H,w[(nt+1)%4],Ln(w)>0)),E=H=>[...R].sort((nt,at)=>or(nt.to,H)-or(at.to,H))[0],T=h===null?null:E(h),L=n-(c?n*.24:0),P=new Map(R.map(H=>[H,[]]));for(let H of x||[]){let nt=E(H.to),at=Se(H.at,.05,nt.l-.1),Y=Se(at+H.wide,at+.05,nt.l-.05);P.get(nt).push({kind:"glass",...H,a:at,e:Y,low:Math.min(H.low||0,n-.2),high:Math.min(H.high,R.indexOf(nt)%2===1&&H.kind==="glass"?n+s*.62:n)})}let A=(H,nt,at,Y)=>{let tt=0;for(let it of P.get(H).filter(et=>et.kind==="open"&&et.high>nt&&et.low<at).sort((et,gt)=>et.a-gt.a))it.a>tt&&Y(tt,it.a,nt,at),it.low>nt&&Y(it.a,it.e,nt,it.low),it.high<at&&Y(it.a,it.e,it.high,at),tt=Math.max(tt,it.e);tt<H.l&&Y(tt,H.l,nt,at)};if(R.forEach((H,nt)=>{let at=nt%2===1,Y=H===T&&u,tt=J("#4a433c");if(A(H,.25,L,(it,et,gt,dt)=>Xe(g,H,it,et,gt,dt,0,S)),A(H,0,.28,(it,et)=>Ce(d,H,it,et,0,e.base?.52:.28,0,.05,J(e.base||"#aaa69c"))),c&&Xe(g,H,0,H.l,L,n,.02,J(c)),at&&g.face([H(0,n),H(H.l,n),H(H.l/2,n+s)],J(c||a)),x?.some(it=>it.kind==="open")&&A(H,.02,n-.03,(it,et,gt,dt)=>Xe(d,H,it,et,gt,dt,-.07,tt)),Y){let[it,et,gt,dt]=u,ut=et/gt,lt=J("#c6c4bb"),ht=J("#5e4a40");Xe(g,H,it-.1,it+et+.1,dt,n,.03,S);for(let xt=0;xt<gt;xt++)Xe(i.get("slats"),H,it+xt*ut,it+(xt+1)*ut,.05,dt,.04,lt);for(let xt=0;xt<=gt;xt++)Ce(d,H,it+xt*ut-.06,it+xt*ut+.06,0,dt,.03,.13,ht);Ce(d,H,it-.1,it+et+.1,dt-.06,dt+.1,.03,.15,ht),Ce(d,H,it-.3,it+et+.3,-.03,.05,0,1.5,J("#b8b1a2"))}for(let{kind:it,a:et,e:gt,low:dt,high:ut}of P.get(H)){let lt=J(it==="open"?"#6d6558":it==="door"?"#aeb0ab":"#8d8f8c");if(it==="glass"){Xe(d,H,et,gt,dt,ut,.03,J("#5b6466"));for(let ht=1;ht<Math.round((gt-et)/.9);ht++){let xt=Mt(et,gt,ht/Math.round((gt-et)/.9));Ce(d,H,xt-.025,xt+.025,dt,ut,.03,.07,lt)}}it==="door"&&(Xe(d,H,et,gt,dt,ut,.03,J("#c4c2b8")),Ce(d,H,et,gt,Mt(dt,ut,.5)-.03,Mt(dt,ut,.5)+.03,.03,.07,lt));for(let ht of[et,gt])Ce(d,H,ht-.04,ht+.04,dt,ut,0,.08,lt);Ce(d,H,et-.04,gt+.04,ut-.03,ut+.05,0,.08,lt)}if(!u&&!x&&H.l>2.5)for(let it=0;it<Math.floor(H.l/3.2);it++){let et=(it+.5)*H.l/Math.floor(H.l/3.2),gt=!it&&nt%2===0,dt=gt?.1:1;Xe(d,H,et-f,et+f,dt,2.05,.03,J("#444c50"));for(let ut of[-f,0,f])Ce(d,H,et+ut-.03,et+ut+.03,dt,2.05,.03,.07,J("#b9b8b0"));for(let ut of[dt,2.05])Ce(d,H,et-f,et+f,ut-.04,ut+.04,.03,.07,J("#b9b8b0"))}if(!at){let it=J(l);Ce(d,H,-r,H.l+r,n-.16,n-.03,r-.02,r+.12,it);for(let et of[.06,H.l-.06])d.tube([H(et,n-.1,r),H(et,n-.35,.12),H(et,.1,.12)],[.05,.05,.05],it,6)}}),x?.some(H=>H.kind==="open"))for(let[H,nt]of[[n-.04,"#3b342d"],[.03,"#6f665b"]])d.face([[-v,-M],[v,-M],[v,M],[-v,M]].map(([at,Y])=>y(at*.99,Y*.99,H)),J(nt));let N=v+r,O=M+r,F=n+s*(1+r/M)-r*s/M,k=n-r*s/M,D=J(o),U=J(l);g.face([y(-N,-O,k),y(N,-O,k),y(N,0,F),y(-N,0,F)],D),g.face([y(N,O,k),y(-N,O,k),y(-N,0,F),y(N,0,F)],D);for(let H of[-1,1])for(let nt of[-1,1])d.face([y(H*N,nt*O,k-.1),y(H*N,0,F-.1),y(H*N,0,F+.02),y(H*N,nt*O,k+.02)],U);if(!m)return d.tube([y(-N,0,F+.02),y(N,0,F+.02)],[.12,.12],D,6);let z=Math.min(m[0],M*.8),G=m[1],K=H=>F-s*H/M,V=.35;for(let H of[-1,1]){g.face([y(-N,H*(z+V),K(z+V)+G),y(N,H*(z+V),K(z+V)+G),y(N,0,F+G),y(-N,0,F+G)],D),d.face([y(-v,H*z,K(z)),y(v,H*z,K(z)),y(v,H*z,K(z)+G),y(-v,H*z,K(z)+G)],J("#5d574d"));for(let nt of[-1,1])g.face([y(nt*v,H*z,K(z)-.05),y(nt*v,0,F-.05),y(nt*v,0,F+G),y(nt*v,H*z,K(z)+G)],J(c||a)),d.face([y(nt*N,H*(z+V),K(z+V)+G-.1),y(nt*N,0,F+G-.1),y(nt*N,0,F+G+.02),y(nt*N,H*(z+V),K(z+V)+G+.02)],U)}}function I_(i,t,{high:e=2.5,rise:n=1.4,over:s=.5,glaze:r="#4b2f28",face:a=90,wall:o="#d9d8d0",roof:c="#c9c6bd",trim:l="#5b4438"}){let h=sn(t),u=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([L,P])=>h.at(L*h.L/2,P*h.W/2)),f=u.map((L,P)=>Kc(L,u[(P+1)%4],Ln(u)>0)),p=[...f].sort((L,P)=>or(L.to,a)-or(P.to,a))[0],m=i.get("plain"),x=i.get("haze"),d=J("#33241e"),g=f.indexOf(p),_=Le(77),v=f[(g+1)%4].l,M=e+n,S=L=>M-n*Se(L/v,-.3,1.3),b=i.get("siding");f.forEach((L,P)=>{let A=(P-g+4)%4,N=V=>A===0?M:A===2?e:S(A===1?V*1:L.l-V),O=A===0?[L.l*.17,L.l-.95]:null,F=Math.max(2,Math.round(L.l/.62)),k=L.l/F,D=V=>((A===1||A===3)&&or(L.to,a)>80,N(V));for(let V=0;V<F;V++)for(let H=0;H<Math.max(D(V*k),D((V+1)*k));H+=.72){let nt=V*k,at=nt+k,Y=(nt+at)/2;if(O&&Y>O[0]&&Y<O[1]&&H<2||O&&Y>O[1])continue;let tt=it=>Math.min(H+.72,D(it));x.face([L(nt,Math.min(H,D(nt))),L(at,Math.min(H,D(at))),L(at,tt(at)),L(nt,tt(nt))],mt(r,"#77605c",_()*.5))}for(let V=0;V<=F;V++)Ce(m,L,V*k-.02,V*k+.02,0,D(Se(V*k,0,L.l)),-.04,0,d);for(let V=.72;V<e;V+=.72)(!O||V>2)&&Ce(m,L,0,L.l,V-.02,V+.02,-.04,0,d);if(Ce(m,L,0,L.l,0,.1,0,.05,J("#a9a59a")),A===1||A===3){let V=A===1?L.l*.3:L.l*.42;Xe(m,L,V,V+1.1,.95,2.05,.02,J("#4d565b"));for(let H of[V,V+.55,V+1.1])Ce(m,L,H-.025,H+.025,.92,2.08,.02,.06,d)}if(!O)return;let[U,z]=O,G=(z-U)/4,K=J("#3a2c26");Xe(m,L,U,z,.1,2.04,-.03,J("#262322"));for(let V=0;V<4;V++)Xe(x,L,U+V*G,U+(V+1)*G,.98,1.98,0,J("#5b5f5f")),Xe(m,L,U+V*G,U+(V+1)*G,.12,.94,.005,mt("#77776f","#5c5c56",_())),Ce(m,L,U+V*G-.03,U+V*G+.03,.08,2.04,0,.05,K);Ce(m,L,z-.03,z+.03,.08,2.04,0,.05,K);for(let V of[.08,.93,2.02])Ce(m,L,U,z,V,V+.06,0,.05,K);Xe(b,L,z+.05,L.l,.1,M-.05,.01,J(o))});let y=L=>[Math.sin(p.to*bs)*L,Math.cos(p.to*bs)*L],w=(L,P,A)=>{let N=p(L,A),[O,F]=y(P);return q(N.x+O,N.y,N.z-F)},R=p.l,E=[[-.25,s],[R+.25,s],[R+.25,-v-.2],[-.25,-v-.2]],T=L=>S(-L);b.face(E.map(([L,P])=>w(L,P,T(P)+.12)),J(c)),m.face(E.map(([L,P])=>w(L,P,T(P)+.02)),J("#8d8a86")),E.forEach(([L,P],A)=>{let[N,O]=E[(A+1)%4];m.face([w(L,P,T(P)-.1),w(N,O,T(O)-.1),w(N,O,T(O)+.15),w(L,P,T(P)+.15)],J(l))}),m.face([[.05,-.05],[R-.05,-.05],[R-.05,-v+.05],[.05,-v+.05]].map(([L,P])=>w(L,P,.04)),J("#5a5048"));for(let[L,P,A,N,O]of[[R*.35,-v*.6,.5,1.25,"#8d8a84"],[R*.52,-v*.75,.35,1.6,"#9b3f36"],[R*.66,-v*.7,.45,1.1,"#b8b5ac"],[R*.2,-v*.5,.4,.8,"#6f6558"]])At(m,(k,D,U)=>w(L+k,P+D,U),-A,A,-.25,.25,.04,N,J(O))}function P_(i,t,e,n,s){let r=sn(e),a=n.across?{L:r.W,W:r.L,at:(A,N)=>r.at(N,-A)}:r,o=a.L/2,c=a.W/2,{film:l="clear",high:h=Math.min(3.5,1.5+c*.58),side:u=1.5,ends:f=[],lining:p=null,posts:m=!1,skirt:x=0,tape:d=null}=n,g=(A,N,O)=>{let[F,k]=a.at(A,N);return q(F,O,-k)},_=A=>{let N=Se(1-Math.abs(A)/c,0,1);return u+(h-u)*(.66*Math.pow(Math.sin(N*Math.PI/2),.62)+.34*N)},v=16,M=Array.from({length:v+1},(A,N)=>-c*Math.cos(N/v*Math.PI)),S=t.get("steel"),b=J("#aab0b1"),y=Math.max(2,Math.round(a.L/.9)),w=a.L/y,R=Le(Math.round(a.L*31+a.W*7)),E=(A,N)=>{let O=Ct(.42,.78,Ra(A*.5+9,N*1.4+3))*.75;return l==="white"?mt("#e8e9e8","#8b8c84",O):l==="shade"?mt("#33363b","#24272b",O):mt("#ffffff","#d5d6c8",O)},T=(A,N,O)=>{let F=A.c.length;A.face(N,O[0]),O.forEach((k,D)=>{A.c[F+D*3]=k.r,A.c[F+D*3+1]=k.g,A.c[F+D*3+2]=k.b})},L=t.get(l==="white"?"tarp":l==="shade"?"plain":"clear"),P=t.get(l==="white"?"tarp":"haze");for(let A=0;A<y;A++){let N=-o+A*w,O=N+w;for(let F=0;F<v;F++){let k=M[F],D=M[F+1];T(L,[g(N,k,_(k)),g(O,k,_(k)),g(O,D,_(D)),g(N,D,_(D))],[[N,k],[O,k],[O,D],[N,D]].map(([U,z])=>E(U+z*.3,_(z))))}for(let F of[-1,1])P.face([g(N,F*c,x),g(O,F*c,x),g(O,F*c,u),g(N,F*c,u)],l==="white"?mt("#e8e9e8","#bfc0b8",Ct(.4,.8,Ra(N*.4+20,F*2+7))*.6):mt("#f3f3ea","#cfcdba",R()*.8)),l==="shade"&&L.face([g(N,F*(c+.02),u-.35),g(O,F*(c+.02),u-.35),g(O,F*c,u),g(N,F*c,u)],E(N,u)),p&&t.get("plain").face([g(N,F*(c-.07),0),g(O,F*(c-.07),0),g(O,F*(c-.07),u),g(N,F*(c-.07),u)],J(p))}for(let A=0;A<=y;A++){let N=-o+A*w;S.tube([g(N,-c+.03,0),...M.filter((O,F)=>F%2===0).map(O=>g(N,O*.99,_(O)-.03)),g(N,c-.03,0)],()=>.019,b,4)}for(let A of[-.98,-.6,0,.6,.98])S.tube([g(-o,A*c,_(A*c)-.05),g(o,A*c,_(A*c)-.05)],[.017,.017],b,4);if(m)for(let A=-o+.25;A<o;A+=Math.max(2.6,a.L/6))t.get("plain").tube([g(A,.05,0),g(A,.05,h-.05)],[.065,.055],J("#796d64"),5);for(let A of[-1,1]){let[N,O]=a.at(A*o,0),[F,k]=a.at(0,0),D=(Math.atan2(N-F,O-k)/bs+360)%360,U=f.find(tt=>or(tt.to,D)<60),z=A>0?1:-1,G=U?.gap&&U.gap.map(tt=>tt*c*z).sort((tt,it)=>tt-it),K=U?.high??2.3,V=G&&G[0]<=-c&&G[1]>=c&&K>h,H=(tt,it,et=0)=>g(A*(o+et),tt,it);if(V)continue;let nt=[...M,...G||[]].filter(tt=>Math.abs(tt)<=c).sort((tt,it)=>tt-it),at=t.get((U?.film??l)==="white"?"tarp":"haze"),Y=()=>l==="white"?mt("#ebecea","#c9cac4",R()*.6):mt("#f1f2ea","#c9cabb",R());nt.slice(1).forEach((tt,it)=>{let et=nt[it];if(tt-et<1e-4)return;let gt=G&&(et+tt)/2>G[0]&&(et+tt)/2<G[1],dt=gt?K:0;(_(et)>dt||_(tt)>dt)&&at.face([H(et,Math.min(dt,_(et))),H(tt,Math.min(dt,_(tt))),H(tt,_(tt)),H(et,_(et))],Y())});for(let tt of[.75,1.5,2.25])if(tt<h-.2){let it=tt<u?c:c*Math.sqrt(Se(1-(tt-u)/(h-u),0,1))*.98;for(let[et,gt]of G&&tt<K?[[-it,G[0]],[G[1],it]]:[[-it,it]])gt-et>.1&&S.tube([H(et,tt,.02),H(gt,tt,.02)],[.015,.015],b,4)}for(let tt of G||[-c*.45,0,c*.45])Math.abs(tt)<c*.98&&S.tube([H(tt,0,.02),H(tt,_(tt)-.03,.02)],[.022,.022],b,5);if(G&&S.tube([H(G[0],K,.02),H(G[1],K,.02)],[.022,.022],b,5),d&&t.get("plain").tube(M.map(tt=>H(tt,_(tt)+.01,.02)),()=>.017,J(d),4),U?.door){let tt=U.door>0?G[z>0?1:0]:G[z>0?0:1],it=Math.min(1.7,G[1]-G[0]),et=(U.door>0?1:-1)*z,gt=tt+et*it*.35,dt=(ut,lt)=>{let ht=ut*it*.93;return H(Mt(tt,gt,ut),lt,.05+ht)};at.face([dt(0,.05),dt(1,.05),dt(1,K),dt(0,K)],Y());for(let[ut,lt]of[[[0,.05],[1,.05]],[[0,K],[1,K]],[[0,.05],[0,K]],[[1,.05],[1,K]],[[.5,.05],[.5,K]],[[0,K/2],[1,K/2]]])S.tube([dt(...ut),dt(...lt)],[.02,.02],b,4)}}n.floor!==!1&&i.add(fn(e,-.012,s.soil(0,"#dcc8ae"),.4))}function Qc(i,t,e,n,s){Ld(s);let r=new $c;e==="house"?P_(i,r,t,n,s):n.glaze?I_(r,t,n):e==="shed"?C_(r,t,n):T_(r,t,n),r.put(i,s,e==="house"?1:0)}function Gh(i=1){let t=new me,e=Le(5);for(let n=0;n<i;n++){let s=i>1?n*2.4+e()*.5:Math.PI/2,r=i>1?.1+e()*.42:.02,a=i>1?.7+e()*.4:1,o=i>1?(e()-.5)*.35:0,c=i>1?(e()-.5)*.35:0,l=new pt(1,1,1).multiplyScalar(i>1?.78+e()*.34:1),h=Math.cos(s),u=Math.sin(s),f=[[0,0],[.21,.45],[0,1],[-.21,.45]].map(([p,m],x)=>t.vertex(q(o+(h*m-u*p)*a,(x===2?r*.7:x?r*.75:0)*a,c+(u*m+h*p)*a),q(h*.35-u*p*.8,1,u*.35+h*p*.8).normalize(),0,0,x?l:l.clone().multiplyScalar(.7)));t.i.push(f[0],f[1],f[2],f[0],f[2],f[3])}return t.done()}var Jc=(i,t,e,n,s,r,a,o,c)=>{let l=i.p.length/3,h=9,u=6,f=c()*9;for(let p=0;p<=u;p++)for(let m=0;m<=h;m++){let x=p/u*Math.PI,d=m/h*Dt,g=.86+.16*Math.sin(d*3+f)*Math.sin(x*2)+.08*Math.sin(d*5+f*2),_=q(Math.sin(x)*Math.cos(d),Math.cos(x),Math.sin(x)*Math.sin(d));i.vertex(q(t+_.x*s*g,e+_.y*r*g,n+_.z*a*g),_,0,0,o.clone().multiplyScalar(.72+.36*Math.max(0,_.y)))}for(let p=0;p<u;p++)for(let m=0;m<h;m++){let x=l+p*(h+1)+m,d=x+h+1;i.i.push(x,x+1,d,d,x+1,d+1)}},Hh=class{constructor(t,e,n){let s=Gh(),r=Gh(8),a=Gh(4),o=(c,l)=>new Fe(t,c,e.grass,l);Object.assign(this,{kit:e,month:n,pile:new Map,scene:t,near:o(r,{to:10}),far:o(a,{from:10,to:110}),needle:o(e.tuft,{to:9}),brush:o(e.tuft,{from:9,to:110}),dot:o(s,{to:30}),straw:o(e.weedFar,{to:45})})}at(t,e){let n=Math.round(t/40)+","+Math.round(e/40),s=this.pile.get(n);return s||this.pile.set(n,s=new $c),s}crown(t,e,n,s,r,a,o,c,{lo:l,hi:h,size:u=.11,many:f=46,needle:p=!1,dark:m,few:x=3}){Jc(t,e,n,s,r*.8,a*.8,o*.8,J(m||l).clone().multiplyScalar(.6),c);let d=1.35*4*Math.PI*Math.pow((Math.pow(r*a,1.6)+Math.pow(r*o,1.6)+Math.pow(a*o,1.6))/3,1/1.6),g=Math.round(d*f);for(let _=0;_<g;_++){let v=1-2*c(),M=c()*Dt,S=Math.sqrt(1-v*v),b=.76+c()*c()*.3,y=[e+S*Math.cos(M)*r*b,n+v*a*b,s+S*Math.sin(M)*o*b];if(y[1]<.02)continue;let w=mt(l,h,Se(.4+v*.35+(c()-.5)*.8,0,1)),R=Math.acos(v),E=u*(.7+c()*.6);if(p){let T=Ue(...y,(1-v)*.8*Math.sin(M),0,-(1-v)*.8*Math.cos(M),E,E);this.needle.add(T,w),_%4===0&&this.brush.add(Ue(...y,(1-v)*.6*Math.sin(M),0,-(1-v)*.6*Math.cos(M),E*2.4,E*1.7),w)}else{let T=Ue(...y,R*.85+(c()-.5)*.8,Math.PI/2-M+(c()-.5)*.8,(c()-.5)*.8,E*1.05);this.near.add(T,w),_%x===0&&this.far.add(Ue(...y,R*.85+(c()-.5)*.6,Math.PI/2-M,(c()-.5)*.6,E*(x>3?3.2:2.3)),w)}}}specks(t,e,n,s,r,a,o,c,l,h,u=-1){for(let f=0;f<o;f++){let p=Mt(u,1,h()),m=h()*Dt,x=Math.sqrt(1-p*p),d=mt(...l,h());for(let g=0;g<3;g++)this.dot.add(Ue(t+x*Math.cos(m)*s*1.02,e+p*r*1.02,n+x*Math.sin(m)*a*1.02,g*2.1,h()*Dt,g,c),d)}}bare(t,e,n,s,r,{colour:a="#6a5d52",depth:o=4,wide:c=1,leaves:l=null}){let h=J(a),u=[],f=(p,m,x,d,g)=>{let _=[p],v=g>2?4:3,M=p,S=m.clone();for(let y=0;y<v;y++)S=S.clone().add(q((r()-.5)*.55,(r()-.25)*.3,(r()-.5)*.55)).normalize(),M=M.clone().addScaledVector(S,x/v),_.push(M);if(t.tube(_,y=>d*(1-.42*y),h.clone().multiplyScalar(.85+r()*.35),g>2?6:g>1?4:3),!g){for(let y=0;y<3;y++){let w=S.clone().multiplyScalar(.7).add(q((r()-.5)*1.5,(r()-.15)*.8,(r()-.5)*1.5)).normalize(),R=x*(.7+r()*.8),E=_[1+y%v].clone();t.tube([E,E.clone().addScaledVector(w,R*.55).add(q((r()-.5)*R*.15,0,(r()-.5)*R*.15)),E.clone().addScaledVector(w,R)],[d*.55,d*.4,d*.2],h,3)}u.push(M);return}let b=g===o?3+Math.floor(r()*2):2+Math.floor(r()*2.4);for(let y=0;y<b;y++){let w=(y+r()*.6)/b*Dt,R=g===o?.95*c:.75,E=S.clone().multiplyScalar(1-R*.45).add(q(Math.cos(w)*R,.18,Math.sin(w)*R)).normalize();f(_[y%2&&g<o?v-1:v],E,x*(.62+r()*.22),d*.56,g-1)}};if(f(q(e,-.05,n),q((r()-.5)*.3,1,(r()-.5)*.3),s*.34,s*.032,o),l)for(let p of u)for(let m=0;m<9;m++){let x=[p.x+(r()-.5)*.5,p.y+(r()-.5)*.4,p.z+(r()-.5)*.5],d=mt(...l,r());this.near.add(Ue(...x,r()*2-1,r()*Dt,r()-.5,.13+r()*.06),d),m%3===0&&this.far.add(Ue(...x,r()*2-1,r()*Dt,r()-.5,.3),d)}}done(){for(let t of this.pile.values())t.put(this.scene,this.kit);return[this.near,this.far,this.needle,this.brush,this.dot,this.straw].map(t=>t.ready())}},At=(i,t,e,n,s,r,a,o,c,l=1)=>{let h=(u,f,p)=>t(u,f,p);i.face([h(e,s,a),h(n,s,a),h(n,s,o),h(e,s,o)],c,l),i.face([h(n,r,a),h(e,r,a),h(e,r,o),h(n,r,o)],c,l),i.face([h(n,s,a),h(n,r,a),h(n,r,o),h(n,s,o)],c,l),i.face([h(e,r,a),h(e,s,a),h(e,s,o),h(e,r,o)],c,l),i.face([h(e,s,o),h(n,s,o),h(n,r,o),h(e,r,o)],c,l)},Ss=(i,t,e,n,s,r,a,o=14)=>i.face(Array.from({length:o},(c,l)=>t(e+Math.cos(l/o*Dt)*r,n+Math.sin(l/o*Dt)*r,s)),a),Aa=(i,t,e,n,s,r,a,o,c=o,l=a)=>{i.tube([t(e,n,s),t(e,n,r)],[a,l],o,14),Ss(i,t,e,n,r,l,c)},Ki=(i,t,e,n,s,r,a,o)=>{let c=(h,u,f)=>t(e+u,n+Math.cos(h)*f,s+Math.sin(h)*f);for(let h=0;h<16;h++){let u=h/16*Dt,f=(h+1)/16*Dt;i.face([c(u,-r,s),c(f,-r,s),c(f,r,s),c(u,r,s)],a);for(let p of[-r,r])i.face([c(u,p,s*.55),c(f,p,s*.55),c(f,p,s),c(u,p,s)],a),i.face([t(e+p,n,s),c(u,p,s*.55),c(f,p,s*.55)],o)}};function L_(i,t,e,n=.31){for(let s=0;s<4;s++){let r=.03+s*n/4;for(let[a,o,c,l]of[[-.26,.26,-.18,-.165],[-.26,.26,.165,.18],[-.26,-.245,-.18,.18],[.245,.26,-.18,.18]])At(i,t,a,o,c,l,r,r+n/4-.022,e)}for(let s of[-.26,-.02,.24])for(let r of[-.18,.16])At(i,t,s,s+.02,r,r+.02,0,n,e);At(i,t,-.26,.26,-.18,.18,0,.03,J("#a8781c"))}var Cd=()=>J("#3a3c3f"),Wh=(i,t,e,n,s)=>{let r=(a,[o,c])=>t(a*n(c),o,c);for(let a of[-1,1])ui(i,(o,c,l)=>r(o,[c,l]),e.map(([o,c])=>[a,o,c]),s);e.forEach((a,o)=>{let c=e[(o+1)%e.length];i.face([r(-1,a),r(1,a),r(1,c),r(-1,c)],s)})},ui=(i,t,e,n)=>{let s=e.map(r=>t(...r));i.face(s,n),i.face(s.reverse(),n)};function Id(i,t,e,{color:n,long:s,wide:r,floor:a,wheels:o,body:c,cabin:l,roof:h,rear:u,side:f,posts:p,lamp:m,band:x,glow:d}){let g=e(0,0,0),_=i.at(g.x,-g.z).get("steel"),v=J(n),M=J("#1a2025"),S=J("#1b1c1e"),b=r/2,y=l[0][1],w=Math.max(...l.map(k=>k[1])),R=k=>k>y?Mt(b*.965,h,(k-y)/(w-y)):k<.55?b*Mt(.93,1,(k-a)/(.55-a)):b*Mt(1,.965,(k-.55)/(y-.55));Wh(_,e,c,R,v),Wh(_,e,l,R,v),At(t,e,-b*.8,b*.8,-s/2+.25,s/2-.3,a-.06,a+.1,S);let[E,T]=l,L=(k,D)=>{let U=Mt(E[0],T[0],k),z=Mt(E[1],T[1],k);return[D*R(z)*.86,U-.012,z+.004]};ui(_,e,[L(u[0],-1),L(u[0],1),L(u[1],1),L(u[1],-1)],M);for(let k of[-1,1]){ui(_,e,f.map(([D,U])=>[k*(R(U)+.008),D,U]),M);for(let D of p)ui(_,e,[[k*(R(y+.06)+.013),D-.035,y+.06],[k*(R(y+.06)+.013),D+.035,y+.06],[k*(R(w-.18)+.013),D+.035,w-.18],[k*(R(w-.18)+.013),D-.035,w-.18]],v)}let P=l.at(-1),A=l.at(-2),N=(k,D)=>{let U=Mt(P[0],A[0],k),z=Mt(P[1],A[1],k);return[D*R(z)*.88,U+.012,z+.004]};ui(_,e,[N(.08,-1),N(.08,1),N(.9,1),N(.9,-1)],M);let O=Math.min(...c.map(k=>k[0])),F=O+.03;At(t,e,-b*.6,b*.6,O-.012,F,Mt(...m,.35),Mt(...m,.72),J(x));for(let k of[-1,1])At(t,e,k*b*.8-.12,k*b*.8+.12,O-.03,F+.1,m[0],m[1],J(d)),At(t,e,k*b*.8-.05,k*b*.8+.05,O-.036,F,m[0]+.02,m[0]+.1,J("#e9e4da"));At(t,e,-b*.6,b*.6,O-.016,F,Mt(...m,.72),Mt(...m,.72)+.02,J("#b9bcbd")),At(t,e,-.165,.165,O-.022,F,m[0]-.17,m[0]-.01,J("#e6e6e0")),At(_,e,-b*.92,b*.92,O-.05,O+.1,.3,.5,v),At(t,e,-b*.6,b*.6,O-.03,O+.05,.24,.31,S);for(let k of[-1,1])At(_,e,k*(b+.1)-.07,k*(b+.1)+.07,P[0]-.42,P[0]-.26,y+.02,y+.16,v);for(let k of[-1,1])for(let D of o.slice(0,2)){let U=o[2];Ki(t,e,k*(b-.1),D,U,.105,S,J("#85888a")),t.face(Array.from({length:14},(z,G)=>e(k*(b+.002),D+Math.cos(G/13*Math.PI)*(U+.05),U+Math.sin(G/13*Math.PI)*(U+.05))),S)}}var D_={lamp(i,t,e){let n=J("#7d4433");Aa(t,e,0,0,0,.12,.28,J("#9c988e")),t.tube([e(0,0,0),e(0,0,2.6),e(.02,0,6.9)],[.075,.07,.045],n,8),t.tube([e(0,0,6.85),e(0,0,7)],[.05,.2],J("#3f3a37"),8),t.tube([e(0,0,7),e(0,0,7.2)],[.2,.05],J("#3f3a37"),8),Aa(t,e,0,.12,6.55,6.85,.07,J("#e9e9e2"))},tower(i,t,e,{size:n=1}){let s=J("#c4463a"),r=J("#e9e6e2"),a=60*n;for(let o=0;o<10;o++){let c=o*a/10,l=c+a/10,h=Mt(5,1.7,o/10)*n,u=Mt(5,1.7,(o+1)/10)*n,f=o%2?r:s;for(let p=0;p<4;p++){let[m,x]=[[1,1],[1,-1],[-1,-1],[-1,1]][p],[d,g]=[[1,-1],[-1,-1],[-1,1],[1,1]][p];t.tube([e(m*h,x*h,c),e(m*u,x*u,l)],[.24,.24],f,4),t.tube([e(m*h,x*h,c),e(d*u,g*u,l)],[.13,.13],f,3),t.tube([e(m*u,x*u,l),e(d*u,g*u,l)],[.14,.14],f,3)}}for(let[o,c]of[[.7,s],[.78,r],[.86,s]])Aa(t,e,0,0,a*o,a*o+.5,4.6*n,c),t.tube([e(0,0,a*o+.5),e(0,0,a*o+2)],[4.6*n,4.6*n],c,12);t.tube([e(0,0,a),e(0,0,a*1.12)],[.3,.12],s,5)},tractor(i,t,e){let n=J("#b32a24"),s=J("#2a2b2d"),r=J("#c8bfae"),a=J("#6f6b63");for(let o of[-1,1])Ki(t,e,o*.72,-.95,.66,.17,s,r),Ki(t,e,o*.62,1.05,.42,.13,s,r),At(t,e,o*.72-.2,o*.72+.2,-1.5,-.35,1.32,1.42,n);At(t,e,-.33,.33,.1,1.75,.62,1.28,n),At(t,e,-.3,.3,1.75,1.8,.7,1.2,s);for(let o of[-.2,.2])At(t,e,o-.09,o+.09,1.8,1.83,.98,1.12,J("#f3f0dd"));At(t,e,-.4,.4,-1.35,.1,.55,.95,s),At(t,e,-.25,.25,-1,-.45,.95,1.1,s),At(t,e,-.25,.25,-1.1,-1,1.05,1.55,s);for(let o of[-.55,.55])for(let c of[-1.35,-.15])t.tube([e(o,c,1.35),e(o,c,2.25)],[.035,.035],s,5);At(t,e,-.68,.68,-1.6,.15,2.25,2.33,J("#34373a"));for(let o of[-.52,.52])t.tube([e(o,-.1,1.25),e(o,1.5,1.45),e(o,2.2,.55),e(o,2.5,.35)],[.07,.07,.07,.06],n,5);t.face([e(-.9,2.45,.08),e(.9,2.45,.08),e(.9,2.55,.72),e(-.9,2.55,.72)],a),t.face([e(-.9,2.45,.08),e(.9,2.45,.08),e(.9,3.05,.04),e(-.9,3.05,.04)],a);for(let o of[-.9,.9])t.face([e(o,2.45,.08),e(o,3.05,.04),e(o,2.55,.72)],a)},tank(i,t,e,{color:n="#d9c04c"}){let s=J(n),r=12,a=(c,l)=>Array.from({length:r},(h,u)=>{let f=u/r*Dt,p=m=>Math.sign(m)*Math.pow(Math.abs(m),.55);return e(p(Math.cos(f))*.42*l,c,.46+p(Math.sin(f))*.44*l)}),o=[[-.62,.82],[-.56,1],[-.22,1],[-.18,.93],[-.12,1],[.12,1],[.18,.93],[.22,1],[.56,1],[.62,.82]].map(c=>a(...c));o.slice(1).forEach((c,l)=>c.forEach((h,u)=>t.face([o[l][u],o[l][(u+1)%r],c[(u+1)%r],h],s))),t.face(o[0],s),t.face(o.at(-1),s),Aa(t,e,0,.1,.88,.97,.14,J("#2b2c2e"))},tub(i,t,e,{color:n="#b9d6da"}){let s=J(n),r=J("#7c4a33"),a=J("#dfeeee");At(t,e,-.52,.52,-.36,-.34,.06,.6,s),At(t,e,-.52,.52,.34,.36,.06,.6,s),At(t,e,-.52,-.5,-.36,.36,.06,.6,s),At(t,e,.5,.52,-.36,.36,.06,.6,s),At(t,e,-.5,.5,-.34,.34,.05,.16,a);for(let[o,c,l,h]of[[-.56,.56,-.4,-.32],[-.56,.56,.32,.4],[-.56,-.48,-.4,.4],[.48,.56,-.4,.4]])At(t,e,o,c,l,h,.6,.65,a);for(let o of[-.365,.365])t.face([e(-.1,o,.08),e(.5,o,.08),e(.5,o,.52),e(.12,o,.4),e(-.05,o,.22)],r)},well(i,t,e,{size:n=1,high:s=.86}){let r=(o,c,l)=>e(o*n,c*n,l/.86*s),a=J("#8d8576");t.tube([r(0,0,0),r(0,0,.86)],[.76*n,.76*n],a,20),t.tube([r(0,0,.86),r(0,0,.5)],[.66*n,.66*n],J("#6d675c"),20);for(let o=0;o<20;o++){let c=o/20*Dt,l=(o+1)/20*Dt,h=(u,f)=>r(Math.cos(u)*f,Math.sin(u)*f,.86);t.face([h(c,.66),h(l,.66),h(l,.76),h(c,.76)],J("#a39b8b"))}Ss(t,r,0,0,.55,.68,J("#4b463d"),20)},hose(i,t,e,{size:n=1,color:s=null},r){let a=(h,u,f)=>e(h*n,u*n,f*n),o=.016*(n>1?1.4:1),c=s||"#8a8577",l=s||"#6b7880";for(let h=0;h<7;h++){let u=.36+r()*.34,f=(r()-.5)*.25,p=(r()-.5)*.25;t.tube(Array.from({length:19},(m,x)=>{let d=x/18*Dt;return a(f+Math.cos(d)*u,p+Math.sin(d)*u*.72,.03+h*.018+.012*Math.sin(d*3+h))}),()=>o,mt(c,l,r()),5)}t.tube(Array.from({length:12},(h,u)=>a(.6+u*.17,.2+.22*Math.sin(u*.8),.03)),()=>o,J(c),5)},reel(i,t,e){let n=J("#dcdad1"),s=J("#3b3f42");for(let r of[-.17,.17]){for(let a=0;a<16;a++){let o=a/16*Dt,c=(a+1)/16*Dt,l=(h,u)=>e(r,Math.cos(h)*u,.38+Math.sin(h)*u);t.face([l(o,.22),l(c,.22),l(c,.3),l(o,.3)],n)}t.tube([e(r,-.28,.02),e(r,0,.38),e(r,.28,.02)],[.022,.022,.022],n,5)}t.tube([e(-.16,0,.38),e(.16,0,.38)],[.24,.24],s,14)},tap(i,t,e){At(t,e,-.07,.07,-.07,.07,0,.95,J("#e3dfd2")),t.tube([e(0,.06,.82),e(0,.18,.82),e(0,.2,.74)],[.018,.018,.018],J("#b9a25a"),5),At(t,e,-.35,.35,.15,.65,0,.08,J("#a9a397"))},crate(i,t,e,{color:n="#e3961f",n:s=1},r){for(let a=0;a<s;a++){let o=a?(r()-.5)*.05:0;L_(t,(c,l,h)=>e(c+o,l,h+a*.31),a%3===2?mt(n,"#8d7a3a",.25):J(n))}},bin(i,t,e,{color:n="#cfcdbb",size:s=1}){let r=J(n),a=s;t.tube([e(0,0,0),e(0,0,.72*a)],[.24*a,.31*a],r,12),Ss(t,e,0,0,.66*a,.29*a,J("#4d4a43"),12)},compost(i,t,e){let n=J("#5f9f90");t.tube([e(0,0,0),e(0,0,.55),e(0,0,.8)],[.46,.38,.31],n,14),Aa(t,e,0,0,.8,.88,.33,n)},pallet(i,t,e,{color:n="#2f62ad"}){let s=J(n);for(let r=0;r<6;r++)At(t,e,-.55+r*.19,-.55+r*.19+.15,-.55,.55,.1,.14,s);for(let r of[-.52,-.06,.4])At(t,e,-.55,.55,r,r+.12,0,.1,s)},bricks(i,t,e,{long:n=4},s){let r=Math.max(1,Math.round(n/.42));for(let a=0;a<r;a++)for(let o of a%3===2?[0]:[-.16,.16]){let c=-n/2+(a+.5)*n/r,l=2+Math.floor(s()*4);for(let h=0;h<l;h++){let u=(s()-.5)*.05;At(t,e,o-.15+u,o+.15+u,c-.19,c+.19,h*.062,h*.062+.056,mt("#7d7e7c","#a3a39f",s()))}}},canes(i,t,e,{long:n=2.2,color:s="#3f9a72",n:r=12,tall:a=0},o){for(let c=0;c<r;c++){let l=(o()-.5)*.35,h=(o()-.5)*.35;t.tube(a?[e(l-.1,0,0),e(h*2.2+.25,.2,a)]:[e(l,-n/2,.03+o()*.08),e(h,n/2,.03+o()*.08)],[.011,.011],J(s),4)}},logs(i,t,e,{long:n=2.6},s){for(let r=0;r<26;r++){let a=.1+Math.floor(r/7)*.17,o=(r%7-3)*.2+(s()-.5)*.1,c=(s()-.5)*.6;t.tube([e(o*n/1.6,-.55+c*.4,a),e(o*n/1.6+(s()-.5)*.5,.55+c*.4,a+(s()-.5)*.16)],[.07+s()*.05,.05+s()*.05],mt("#4c4238","#7b6c5c",s()),6)}for(let r=0;r<60;r++){let a=e((s()-.5)*n,(s()-.5)*1.1+.5,.35+s()*.35);i.straw.add(Ue(a.x,a.y,a.z,(s()-.5)*2,s()*Dt,(s()-.5)*2,.55+s()*.4),mt("#7b7163","#a39a88",s()))}},heap(i,t,e,{long:n=1.6},s){for(let r=0;r<34;r++){let a=s()*Dt,o=.5+s()*.8,c=(s()-.5)*n,l=(s()-.5)*n*.6,h=.05+s()*.45;t.tube([e(c-Math.cos(a)*o/2,l-Math.sin(a)*o/2,h*.5),e(c,l,h+.05),e(c+Math.cos(a)*o/2,l+Math.sin(a)*o/2,h*.6)],[.018,.014,.006],mt("#6b5442","#957a60",s()),4)}},cover(i,t,e){let n=J("#a9bcc0"),s=J("#80563f");t.face([e(-.85,-.6,.08),e(.85,-.6,.08),e(.72,-.5,.72),e(-.72,-.5,.72)],n),t.face([e(.85,.6,.08),e(-.85,.6,.08),e(-.72,.5,.72),e(.72,.5,.72)],n);for(let r of[-1,1])t.face([e(r*.85,-.6,.08),e(r*.85,.6,.08),e(r*.72,.5,.72),e(r*.72,-.5,.72)],n);At(t,e,-.95,.95,-.68,.68,0,.08,J("#c0c8c6"));for(let r of[-1,1])t.face([e(-1,r*.68,.72),e(1,r*.68,.72),e(1,0,.92),e(-1,0,.92)],s)},trays(i,t,e,{n=12,color:s="#2f3133"}){for(let r=0;r<n;r++)At(t,e,-.31,.31,-.16,.16,r*.055,r*.055+.045,J(s))},seedlings(i,t,e,{long:n=2.4},s){At(t,e,-.35,.35,-n/2,n/2,.02,.08,J("#3a3b3c"));for(let r=0;r<n*70;r++){let a=e((s()-.5)*.62,(s()-.5)*n,.08);i.dot.add(Ue(a.x,a.y+.05,a.z,-1+s()*2,s()*Dt,s(),.07+s()*.04),mt("#4d8a3a","#8dbb5a",s()))}},boards(i,t,e,n,s){for(let r=0;r<5;r++){let a=-.5+r*.16;t.face([e(a,-.75,0),e(a,.75,0),e(a-.45,.75,1.75+s()*.15),e(a-.45,-.75,1.75)],mt("#64584f","#8f8073",s()))}},shelf(i,t,e,{long:n=2},s){let r=J("#cfd0c8");for(let a of[-.4,.4])for(let o of[-n/2,0,n/2])t.tube([e(a,o,0),e(a,o,1.45)],[.022,.022],r,5);for(let a=0;a<5;a++)for(let o of[-.4,.4])t.tube([e(o,-n/2,.2+a*.29),e(o,n/2,.2+a*.29)],[.018,.018],r,4)},bench(i,t,e,{long:n=2.2},s){At(t,e,-.6,.6,-n/2,n/2,.62,.7,J("#36506e"));for(let r of[-.5,.5])for(let a of[-n/2+.1,n/2-.1])At(t,e,r-.04,r+.04,a-.04,a+.04,0,.62,J("#3b3f42"));for(let r=0;r<9;r++){let a=(s()-.5)*.8,o=(s()-.5)*(n-.4),c=.12+s()*.14;At(t,e,a-c,a+c,o-c,o+c,.7,.8+s()*.35,mt("#9a8464","#d8cfb8",s()))}},barrow(i,t,e){let n=J("#4b5a6e");t.face([e(-.3,-.45,.55),e(.3,-.45,.55),e(.24,.3,.35),e(-.24,.3,.35)],n);for(let s of[-1,1])t.face([e(s*.3,-.45,.55),e(s*.24,.3,.35),e(s*.36,.45,.68),e(s*.4,-.5,.75)],n);t.face([e(-.24,.3,.35),e(.24,.3,.35),e(.36,.45,.68),e(-.36,.45,.68)],n);for(let s of[-.25,.25])t.tube([e(s,-1,.62),e(s,-.3,.42),e(s*.4,.55,.2)],[.018,.018,.018],J("#4f6fa0"),5);Ki(t,e,0,.6,.19,.04,J("#2a2b2d"),J("#9a9a94"))},pot(i,t,e,{color:n="#d8577e",size:s=1},r){let a=s;t.tube([e(0,0,.28*a),e(0,0,.62*a)],[.17*a,.23*a],J(n),12),Ss(t,e,0,0,.58*a,.21*a,J("#4a3d33"),12);for(let c=0;c<4;c++){let l=c/4*Dt;t.tube([e(Math.cos(l)*.17*a,Math.sin(l)*.17*a,.34*a),e(Math.cos(l)*.2*a,Math.sin(l)*.2*a,0)],[.008,.008],J("#35383a"),3)}let o=e(0,0,1.05*a);t.tube([e(0,0,.55*a),o],[.018,.012],J("#5d5140"),5),i.crown(t,o.x,o.y,o.z,.32*a,.34*a,.32*a,r,{lo:"#6b8548",hi:"#bfc76e",size:.1,many:70,dark:"#53663c"})},net(i,t,e,{long:n=2,color:s="#2a66b0"},r){for(let a=0;a<10;a++){let o=(r()-.5)*n;t.tube([e(o-.4,(r()-.5)*.6,.05),e(o,(r()-.5)*.5,.14+r()*.12),e(o+.4,(r()-.5)*.6,.05)],[.03,.08,.03],mt(s,"#e8ecec",r()*.5),5)}},sheet(i,t,e,{long:n=1.6,color:s="#eceae4"},r){let c=r()*9,l=(h,u)=>{let f=h/9-.5,p=u/6-.5,m=1-Math.pow(Math.max(Math.abs(f),Math.abs(p))*2,3);return e(f*n*(1+.15*Math.sin(u*2+c)),p*n*.6*(1+.2*Math.sin(h*1.7+c)),.015+m*(.1+.12*Math.abs(Math.sin(h*2.3+c)*Math.cos(u*1.9+c))))};for(let h=0;h<9;h++)for(let u=0;u<6;u++)t.face([l(h,u),l(h+1,u),l(h+1,u+1),l(h,u+1)],mt(s,"#8f9088",r()*.4))},panel(i,t,e,{long:n=1,high:s=1.9,color:r="#3f8088"},a){for(let o=0;o<5;o++){let c=-n/2+o*n/5;t.face([e(c,0,.03),e(c+n/5,0,.03),e(c+n/5,.03*(o%2),s-.05*a()),e(c,.03*((o+1)%2),s-.05*a())],mt(r,"#26494e",a()*.35))}},ladder(i,t,e,{long:n=2.6,tall:s=0}){let r=J("#b9bcb8");for(let o of[-.24,.24]){let c=(l,h=0)=>s?e(o,l*n*.35,.04+l*s+h):e(o,-n/2+l*n,.12+h);t.tube([c(0),c(1)],[.028,.028],r,4)}let a=Math.round(n/.3);for(let o=1;o<a;o++){let c=o/a;t.tube(s?[e(-.24,c*n*.35,.04+c*s),e(.24,c*n*.35,.04+c*s)]:[e(-.24,-n/2+c*n,.12),e(.24,-n/2+c*n,.12)],[.02,.02],r,4)}},carrier(i,t,e){let n=J("#b2434a"),s=J("#2b2c2e"),r=J("#3a3936");for(let a of[-.42,.42])At(t,e,a-.13,a+.13,-1,1,.05,.42,r),Ki(t,e,a,.9,.22,.13,r,J("#77736a")),Ki(t,e,a,-.9,.22,.13,r,J("#77736a"));At(t,e,-.55,.55,-1.15,.35,.5,.6,n);for(let a of[-.55,.53])for(let o of[.62,.86,1.1])At(t,e,a,a+.03,-1.15,.35,o,o+.06,n);At(t,e,-.55,.55,-1.15,-1.12,.6,1.1,n),At(t,e,-.34,.34,.72,1.2,.42,.95,n),t.face([e(-.34,1.2,.95),e(.34,1.2,.95),e(.26,.8,1.12),e(-.26,.8,1.12)],n),At(t,e,-.52,.52,1.12,1.24,.4,.56,n);for(let a of[-.24,.24])At(t,e,a-.07,a+.07,1.2,1.23,.66,.8,J("#efeadb"));At(t,e,-.24,.24,.36,.62,.62,.98,s);for(let a of[-.48,.48])t.tube([e(a,.35,.6),e(a,.35,1.62)],[.028,.028],n,5);for(let a of[1.3,1.62])t.tube([e(-.48,.35,a),e(.48,.35,a)],[.028,.028],n,5);t.tube([e(0,.85,1.1),e(0,.72,1.28)],[.02,.02],s,4),Ss(t,e,0,.72,1.29,.17,s,12)},crawler(i,t,e){let n=J("#b0705a"),s=J("#3a3836");for(let r of[-.38,.38])At(t,e,r-.12,r+.12,-.75,.75,.04,.32,s);At(t,e,-.42,.42,-.7,.7,.34,.62,n),At(t,e,-.4,.02,-.1,.6,.62,1.12,n),At(t,e,.1,.4,-.55,.25,.62,.98,n),At(t,e,.14,.36,.2,.5,.62,1.2,n),At(t,e,.16,.34,.46,.52,1,1.16,J("#ece8da"));for(let r of[-.3,.3])t.tube([e(r,-.6,.6),e(r,-1,1.05)],[.02,.02],s,4)},plow(i,t,e){let n=J("#4c4f52"),s=J("#d8bf3a");At(t,e,-.95,.95,-.06,.06,.72,.86,n);for(let r of[-.8,.8])At(t,e,r-.12,r+.12,-.12,.12,.7,.98,n),t.tube([e(r,0,.7),e(r*1.02,.12,.3)],[.05,.05],s,5),t.face([e(r-.05,.06,.34),e(r+.05,.06,.34),e(r+.03,.24,.03),e(r-.03,.24,.03)],J("#7a4a34"));for(let r of[-.38,.38])t.tube([e(r,0,.8),e(r*.9,-.1,.05)],[.035,.035],Cd(),5),t.tube([e(r*.9,-.35,.04),e(r*.9,.35,.04)],[.03,.03],Cd(),5);for(let r of[-.25,.25])t.tube([e(r,0,.86),e(r*.7,-.15,1.15)],[.04,.04],n,5)},van(i,t,e,{color:n="#24395c"}){Id(i,t,e,{color:n,long:3.7,wide:1.62,floor:.24,wheels:[-1.22,1.2,.31],body:[[-1.8,.26],[-1.85,.5],[-1.83,1.02],[1.18,1.02],[1.62,.9],[1.82,.62],[1.8,.26]],cabin:[[-1.83,1.02],[-1.72,1.6],[-1.55,1.74],[.35,1.76],[.62,1.68],[1.18,1.02]],roof:.64,rear:[.08,.8],side:[[-1.45,1.08],[-1.42,1.54],[.32,1.6],[.86,1.08]],posts:[-.62,.18],lamp:[.8,1.1],band:"#b9241f",glow:"#e23a30"})},wagon(i,t,e,{color:n="#17191c"}){Id(i,t,e,{color:n,long:4.45,wide:1.74,floor:.22,wheels:[-1.28,1.26,.32],body:[[-2.16,.3],[-2.22,.52],[-2.18,.92],[1.05,.92],[1.95,.8],[2.2,.6],[2.18,.24]],cabin:[[-2.18,.92],[-1.78,1.42],[-1.5,1.52],[.1,1.54],[.36,1.48],[1.05,.92]],roof:.62,rear:[.1,.86],side:[[-1.72,.98],[-1.42,1.38],[.12,1.42],[.72,.98]],posts:[-.86,-.06],lamp:[.66,.9],band:"#2a2c30",glow:"#c9302b"})},keitruck(i,t,e,{color:n="#dadad3"}){let s=e(0,0,0),r=i.at(s.x,-s.z).get("steel"),a=J(n),o=J("#26282a"),c=J("#20272b"),l=J("#b52b24");Wh(r,e,[[.18,.42],[.18,1.68],[.32,1.77],[1.02,1.77],[1.2,1.68],[1.56,.98],[1.64,.86],[1.64,.36],[1,.34]],h=>h<1?.735:Mt(.735,.6,(h-1)/.77),a),ui(r,e,[[-.52,.168,1.18],[.52,.168,1.18],[.48,.168,1.56],[-.48,.168,1.56]],c),ui(r,e,[[-.62,1.545,1.02],[.62,1.545,1.02],[.56,1.225,1.64],[-.56,1.225,1.64]],c);for(let h of[-1,1])ui(r,e,[[h*.742,.42,1.02],[h*.742,1.38,1.02],[h*.655,1.12,1.6],[h*.655,.42,1.6]],c);for(let h of[-1,1]){for(let u of[.34,1.3])ui(r,e,[[h*.739,u,.42],[h*.739,u+.012,.42],[h*.739,u+.012,1],[h*.739,u,1]],J("#8f8f88"));ui(r,e,[[h*.744,.4,.88],[h*.744,.52,.88],[h*.744,.52,.91],[h*.744,.4,.91]],o)}At(r,e,-.71,.71,-1.65,.12,.6,.68,a);for(let h of[-1,1])At(r,e,h*.71-.02,h*.71+.02,-1.65,.12,.66,.95,a);At(r,e,-.73,.73,-1.68,-1.64,.62,.95,a),At(r,e,-.7,.7,-1.62,.1,.68,.69,J("#8d8d86"));for(let h of[.7,.8,.9])At(r,e,-.72,.72,-1.7,-1.68,h,h+.012,J("#b5b5ae"));for(let h of[-.55,.55])r.tube([e(h,.1,.68),e(h,.1,1.62)],[.022,.022],a,5);for(let h of[1.15,1.62])r.tube([e(-.55,.1,h),e(.55,.1,h)],[.022,.022],a,5);At(t,e,-.4,.4,-1.55,1.4,.34,.58,o),At(r,e,-.72,.72,-1.66,-1.6,.44,.58,a);for(let h of[-1,1])At(t,e,h*.6-.11,h*.6+.11,-1.7,-1.66,.46,.56,l),At(t,e,h*.4-.05,h*.4+.05,-1.7,-1.66,.46,.56,J("#d98a2b")),At(t,e,h*.63-.1,h*.63+.1,-1.52,-1.49,.1,.4,o);ui(t,e,[[-.165,-1.71,.4],[.165,-1.71,.4],[.165,-1.71,.565],[-.165,-1.71,.565]],J("#d9b52c"));for(let h of[-.62,.62])for(let u of[-1.12,1.02])Ki(t,e,h,u,.27,.07,J("#1d1e20"),J("#8f918f"))},aircon(i,t,e,{high:n=.12}){let s=J("#dcdad0"),r=J("#77797a"),a=n;At(t,e,-.4,.4,-.15,.15,a+.06,a+.62,s);for(let o of[-.3,.3])At(t,e,o-.03,o+.03,-.17,.17,a,a+.06,J("#8d8f8d"));t.face(Array.from({length:18},(o,c)=>e(-.09+Math.cos(c/18*Dt)*.23,.156,a+.34+Math.sin(c/18*Dt)*.23)),r);for(let o=1;o<9;o++){let c=a+.11+o*.051,l=Math.sqrt(Math.max(0,.053-(c-a-.34)**2));l>.02&&t.tube([e(-.09-l,.165,c),e(-.09+l,.165,c)],[.006,.006],s,3)}t.tube([e(.36,0,a+.6),e(.36,-.05,a+1.02),e(.3,-.12,a+1.14),e(.05,-.3,a+1.2)],[.035,.035,.035,.035],J("#e4e2d9"),7)},antenna(i,t,e,{high:n=6}){let s=J("#83878a"),r=n;t.tube([e(0,0,r-.6),e(0,0,r+2)],[.028,.022],s,6);let a=(o,c=0,l=0)=>e(c,-.45+o*1.35,r+1.55+o*1+l);t.tube([a(0),a(1)],[.02,.016],s,5);for(let o=0;o<13;o++){let c=o/12;t.tube([a(c,-.26+c*.1),a(c,.26-c*.1)],[.009,.009],s,3)}for(let o of[-.18,.18])t.tube([a(0,-.24,o),a(0,.24,o)],[.009,.009],s,3);t.face(Array.from({length:16},(o,c)=>e(Math.cos(c/16*Dt)*.24,.16+Math.sin(c/16*Dt)*.05,r+.32+Math.sin(c/16*Dt)*.29)),J("#c9ccca")),t.tube([e(0,0,r+.3),e(0,.12,r+.32)],[.03,.03],s,5),t.tube([e(0,.14,r+.05),e(0,.44,r+.22)],[.012,.012],s,4);for(let[o,c]of[[1.9,.9],[-1.9,.9],[1.6,-1.8],[-1.6,-1.8]])t.tube([e(0,0,r+1.3),e(o,c,r-.25)],[.005,.005],s,3)},mailpost(i,t,e,n,s){let r=J("#3a3f44"),a=J("#b3b6b6"),o=J("#8b8f90");At(t,e,-.42,.42,-.22,.22,0,.2,J("#6d7275"));for(let l of[-.36,.36])for(let h of[-.13,.13])t.tube([e(l,h,.16),e(l,h,1.22)],[.012,.012],r,4);for(let l of[-.36,.36])for(let h=0;h<7;h++)t.tube([e(l,-.12,.34+h*.12),e(l,0,.42+h*.12),e(l,.12,.34+h*.12)],[.008,.012,.008],r,3);for(let l=0;l<6;l++)t.tube([e(-.36,-.12+l*.048,.66),e(.36,-.12+l*.048,.66)],[.006,.006],r,3);At(t,e,-.27,.27,-.15,.15,.92,1.32,a),At(t,e,-.28,.28,.15,.165,1.18,1.33,J("#c7cacb")),At(t,e,-.27,.27,.15,.158,1.155,1.175,o),At(t,e,.02,.2,.158,.162,1.09,1.15,J("#ecebe5")),t.tube([e(-.02,.02,.2),e(-.02,.02,.4)],[.085,.11],J("#c98a5b"),12);let c=e(-.02,.02,.52);i.crown(t,c.x,c.y,c.z,.2,.13,.17,s,{lo:"#3f5a35",hi:"#7d9a55",size:.055,many:240,dark:"#3d5233"});for(let l=0;l<4;l++){let h=e(-.18+l*.12,.06*(l%2),.62+l%3*.05);for(let u=0;u<4;u++)i.dot.add(Ue(h.x,h.y,h.z,u*1.5,u*2.1,u,.055),mt("#d2264a","#ee5f7e",s()))}},tote(i,t,e,{color:n="#d98791"}){let s=J("#7f8284"),r=J(n),a=mt(n,"#ffffff",.12),o=(c,l,h,u)=>[e(-h,-u,l),e(h,-u,l),e(h,u,l),e(-h,u,l)][c];for(let c=0;c<4;c++){let l=(c+1)%4;t.face([o(c,0,.19,.3),o(l,0,.19,.3),o(l,.4,.23,.35),o(c,.4,.23,.35)],s),t.face([o(c,.38,.255,.38),o(l,.38,.255,.38),o(l,.46,.245,.37),o(c,.46,.245,.37)],a),t.face([o(c,.46,.235,.36),o(l,.46,.235,.36),o(l,.56,.18,.3),o(c,.56,.18,.3)],r)}t.face([0,1,2,3].map(c=>o(c,.56,.18,.3)),a),At(t,e,-.11,.12,-.16,.06,.56,.565,J("#ddd6c4"))},boots(i,t,e){let n=J("#1f2123");for(let s of[-.1,.1])t.tube([e(s,-.03,.06),e(s,-.03,.3)],[.05,.062],n,9),Ss(t,e,s,-.03,.3,.055,J("#3b3d3f"),9),t.tube([e(s,-.07,.045),e(s,.14,.045)],[.045,.04],n,8)},carton(i,t,e,{size:n=1}){let s=J("#a5825a"),r=n;At(t,e,-.24*r,.24*r,-.18*r,.18*r,0,.4*r,s);for(let a of[-1,1])t.face([e(-.24*r,a*.18*r,.4*r),e(.24*r,a*.18*r,.4*r),e(.24*r,a*.3*r,.5*r),e(-.24*r,a*.3*r,.5*r)],mt("#a5825a","#d9bd92",.35))},porchlight(i,t,e,{high:n=2.7}){let s=J("#d9d6c8"),r=n;t.tube([e(0,0,r),e(0,.1,r)],[.05,.05],J("#7a3b30"),8),t.tube([e(0,.08,r),e(0,.12,r),e(0,.2,r),e(0,.26,r),e(0,.285,r)],[.06,.1,.115,.08,.01],J("#efeee6"),10);for(let a=0;a<6;a++){let o=a/6*Dt,c=l=>e(Math.cos(o)*.125*Math.sin(l),.2-Math.cos(l)*.1,r+Math.sin(o)*.125*Math.sin(l));t.tube([c(.7),c(1.5),c(2.4),c(3.1)],[.007,.007,.007,.007],s,3)}},shrine(i,t,e,n,s){let r=(o=.5)=>mt("#5e6058","#8f8d82",o),a=(o,c,l,h,u)=>At(t,e,-o,o,-c,c,l,h,r(u),1);a(.62,.55,0,.3,.1),a(.5,.43,.3,.56,.25),a(.36,.32,.56,.66,.6),a(.3,.27,.66,.78,.35),a(.24,.21,.78,1.2,.7),At(t,e,-.12,.12,.205,.215,.84,1.14,J("#35352f")),a(.3,.27,1.2,1.27,.5);for(let o of[-1,1])t.face([e(-.46,o*.4,1.27),e(.46,o*.4,1.27),e(.36,0,1.62),e(-.36,0,1.62)],r(.3));for(let o of[-1,1])t.face([e(o*.46,-.4,1.27),e(o*.46,.4,1.27),e(o*.36,0,1.62)],r(.55));t.face([e(-.46,-.4,1.27),e(.46,-.4,1.27),e(.46,.4,1.27),e(-.46,.4,1.27)],r(0)),At(t,e,-.4,.4,-.06,.06,1.6,1.72,r(.6));for(let o of[-1,1])t.tube([e(o*.3,0,1.7),e(o*.38,0,1.82),e(o*.44,0,1.96)],[.05,.045,.02],r(.75),5),t.tube([e(o*.12,0,1.7),e(o*.12,0,1.84)],[.045,.045],r(.65),6);At(t,e,-.4,.4,.72,1.02,0,.09,r(.5))},statue(i,t,e,n,s){let r=J("#a9a48f"),a=c=>Jc(t,c.x,c.y,c.z,.115,.1,.11,r,()=>.02),o=(c,l,h,u)=>Jc(t,c.x,c.y,c.z,l,h,u,r,()=>.02);t.tube([e(0,0,0),e(0,0,.1),e(0,0,.12)],[.17,.15,.12],J("#7b776a"),10),o(e(0,0,.24),.13,.15,.13);for(let c of[-1,1])o(e(c*.07,.09,.15),.045,.05,.06),t.tube([e(c*.075,-.01,.52),e(c*.1,-.01,.6)],[.045,.008],r,5);o(e(0,.02,.44),.155,.125,.14),a(e(0,.1,.41));for(let c of[-1,1])Ss(t,(l,h,u)=>e(l,.158,u+h),c*.055,0,.475,.016,J("#3d3b34"),8)},stones(i,t,e,{long:n=3,wide:s=2},r){let a=Math.round((n+s)*2/.34);for(let o=0;o<a;o++){let c=o/a*Dt,l=Math.cos(c)*s/2*(.94+r()*.1),h=Math.sin(c)*n/2*(.94+r()*.1),u=e(l,h,.05),f=.12+r()*.1;Jc(t,u.x,u.y,u.z,f,.09+r()*.07,f*(.8+r()*.5),mt("#54524a","#8a877b",r()),r)}for(let o=0;o<n*s*46;o++){let c=r()*Dt,l=Math.sqrt(r())*.46,h=e(Math.cos(c)*l*s,Math.sin(c)*l*n,.012+r()*.05);i.dot.add(Ue(h.x,h.y,h.z,(r()-.5)*.9,r()*Dt,(r()-.5)*.9,.075+r()*.06),mt("#5d4334","#a9805c",r()))}for(let o=0;o<n*s*3;o++){let c=r()*Dt,l=Math.sqrt(r())*.42,h=e(Math.cos(c)*l*s,Math.sin(c)*l*n,0);i.straw.add(Ue(h.x,h.y,h.z,(r()-.5)*2.4,r()*Dt,(r()-.5)*2,.25+r()*.25),mt("#6b5442","#9a8063",r()))}},laundry(i,t,e,{long:n=2.8}){let s=e(0,0,0),r=i.at(s.x,-s.z).get("steel"),a=J("#a9adad"),o=J("#8f8b80"),c=n/2-.45;for(let l of[-c,c]){for(let h=0;h<4;h++){let u=[[-1,-1],[1,-1],[1,1],[-1,1]],[f,p]=u[h],[m,x]=u[(h+1)%4];t.face([e(f*.27,l+p*.2,0),e(m*.27,l+x*.2,0),e(m*.15,l+x*.11,.12),e(f*.15,l+p*.11,.12)],o)}At(t,e,-.15,.15,l-.11,l+.11,.11,.12,o),r.tube([e(-.03,l,.1),e(-.03,l,1.22),e(-.09,l,1.33),e(-.22,l,1.38),e(-.46,l,1.39)],[.022,.022,.022,.022,.022],a,7),r.tube([e(.03,l,.1),e(.03,l,1.48),e(.09,l,1.59),e(.22,l,1.64),e(.5,l,1.65)],[.022,.022,.022,.022,.022],a,7)}for(let[l,h,u,f]of[[-.4,1.425,a,0],[.2,1.685,a,.1],[.44,1.69,J("#8a6b57"),-.15]])r.tube([e(l,-n/2+f,h),e(l,n/2+f,h)],[.017,.017],u,6)},coldroom(i,t,e,{wide:n=2.7,long:s=1.8,high:r=2}){let a=n/2,o=s/2,c=J("#bdb5a0"),l=J("#cfc9b7"),h=J("#9b9382"),u=J("#b9bcbd"),f=J("#4b4e4c");At(t,e,-a,a,-o,o,.04,r,c),At(t,e,-a-.015,a+.015,-o-.015,o+.015,r-.05,r,l),At(t,e,-a-.01,a+.01,-o-.01,o+.01,0,.07,h);for(let d of[-1,1])for(let g=1;g<Math.round(n/.9);g++){let _=-a+g*n/Math.round(n/.9);At(t,e,_-.006,_+.006,d*o-.006,d*o+.006,.07,r-.05,h)}for(let d of[-1,1])for(let g=1;g<Math.round(s/.9);g++){let _=-o+g*s/Math.round(s/.9);At(t,e,d*a-.006,d*a+.006,_-.006,_+.006,.07,r-.05,h)}let p=-.08*n,m=.42;At(t,e,p-m-.05,p+m+.05,o,o+.015,.05,r-.14,h),At(t,e,p-m,p+m,o,o+.055,.1,r-.18,J("#c8c0ab")),At(t,e,p+m-.02,p+m+.05,o+.05,o+.09,r*.47,r*.47+.07,u),At(t,e,p+m-.22,p+m+.02,o+.09,o+.115,r*.47+.015,r*.47+.055,u);for(let d of[.4,r-.5])At(t,e,p-m-.07,p-m+.05,o+.04,o+.075,d,d+.1,u);let x=p+m+.24;At(t,e,x-.07,x+.07,o,o+.05,r*.7,r*.7+.24,f),At(t,e,x-.045,x+.045,o+.05,o+.054,r*.7+.15,r*.7+.2,J("#e0402f")),At(t,e,x-.07,x+.07,o,o+.006,r*.7-.17,r*.7-.05,J("#ece8dc")),At(t,e,a*.35,a*.85,-o*.55,o*.05,r,r+.36,f);for(let d=0;d<6;d++)At(t,e,a*.36,a*.84,o*.05,o*.05+.012,r+.04+d*.05,r+.06+d*.05,J("#8b8f8d"));At(t,e,a*.02,a*.28,-o*.5,-o*.1,r,r+.2,J("#3b3e3d")),t.tube([e(a+.02,o*.2,r-.35),e(a+.1,o*.1,r-.42),e(a+.16,-o*.2,r-.95),e(a+.1,-o*.8,.75)],[.018,.018,.018,.018],J("#8c7a58"),5)},tyres(i,t,e,{long:n=2},s){let r=J("#2a2a29"),a=J("#7b7a74"),o=J("#34373a"),c=J("#a5463c"),l=n/2,h=(u,f,p,m,x)=>Ki(t,(d,g,_)=>e(u+d*Math.cos(p)-g*Math.sin(p),m+d*Math.sin(p)+g*Math.cos(p),_+f),0,0,.29,.09,x,a);for(let u of[-l,0,l])for(let f of[-.22,.22]){t.tube([e(u,f,0),e(u,f,1.32)],[.018,.018],o,6);for(let p of[.12,.8])At(t,e,u-.03,u+.03,f-.03,f+.03,p-.03,p+.03,c)}for(let u of[.12,.8])for(let f of[-.22,.22])t.tube([e(-l,f,u),e(l,f,u)],[.018,.018],o,6);for(let u of[.13,.81])for(let f=0;f<Math.floor(n/.3);f++)(u<.5||f%4!==3)&&h(-l+.18+f*.29,u,(s()-.5)*.16,0,mt("#242423","#3d3b38",s()));for(let u=0;u<4;u++)h(-l-.26-u*.21,0,.1*u,.05,mt("#5e5a56","#8a827b",s()))},icebox(i,t,e){let n=J("#e6e6e0");At(t,e,-.27,.27,-.28,.28,0,1.3,n),At(t,e,-.265,.265,.28,.31,.03,.74,n),At(t,e,-.265,.265,.28,.31,.77,1.28,n);for(let s of[.6,.84])At(t,e,.18,.22,.31,.335,s,s+.12,J("#a8aaa6"));At(t,e,-.24,.22,-.2,.18,1.3,1.56,J("#d4d5cf")),At(t,e,-.22,.06,.18,.185,1.33,1.53,J("#2b2e30"))},worktable(i,t,e,{long:n=1.8},s){let r=J("#b08e63"),a=n/2;At(t,e,-.45,.45,-a,a,.7,.725,J("#8c7259"));for(let o of[-.38,.38])t.face([e(o,-a,.62),e(o,a,.62),e(o,a,.7),e(o,-a,.7)],r);for(let o of[-.38,.38])for(let c of[-a+.08,a-.08])At(t,e,o-.045,o+.045,c-.045,c+.045,0,.7,r);for(let o=0;o<6;o++){let c=(s()-.5)*.6,l=(o/5-.5)*(n-.4),h=.07+s()*.1;At(t,e,c-h,c+h,l-h*1.2,l+h*1.2,.725,.75+s()*.1,J(["#c9a878","#dfe3e0","#2f5f9c","#d8b43a","#e2ddd0","#8fa27b"][o]))}},dried(i,t,e,{high:n=3,n:s=80},r){for(let a=0;a<s;a++){let o=r()*Dt,c=Math.sqrt(r())*.62,l=Math.cos(o)*c*1.4,h=Math.sin(o)*c,u=.45+r()*.75,f=(r()-.5)*.3;t.tube([e(l*.6,h*.6,n),e(l,h,n-u*.5),e(l+f,h+f*.6,n-u)],[.004,.004,.009],mt("#6f6245","#a3956e",r()),3)}},striplight(i,t,e,{high:n=2.6,long:s=1.25}){let r=s/2;At(t,e,-.06,.06,-r,r,n,n+.05,J("#d9dad2")),t.tube([e(0,-r+.04,n-.02),e(0,r-.04,n-.02)],[.016,.016],J("#f4f4ec"),6);for(let a of[-r+.1,r-.1])t.tube([e(0,a,n+.05),e(0,a,n+.45)],[.006,.006],J("#6d6a62"),3)},window(i,t,e,{wide:n=1.4,high:s=.95,tall:r=.95}){let a=e(0,0,0),o=i.at(a.x,-a.z).get("tarp"),c=n/2,l=r||.95,h=J("#a9a294");o.face([e(-c,.012,s),e(c,.012,s),e(c,.012,s+l),e(-c,.012,s+l)],J("#dbe5e8")),o.face([e(c,.012,s),e(-c,.012,s),e(-c,.012,s+l),e(c,.012,s+l)],J("#dbe5e8"));for(let u of[-c,0,c])At(t,e,u-.025,u+.025,0,.05,s-.03,s+l+.03,h);for(let u of[s-.05,s+l])At(t,e,-c-.03,c+.03,0,.06,u,u+.05,h)},deck(i,t,e,{long:n=1.6},s){for(let r=0;r<7;r++){let a=-.36+r*.105;At(t,e,a,a+.09,-n/2,n/2,.4,.44,mt("#6e685e","#938c80",s()))}for(let r of[-n/2+.18,n/2-.18]){At(t,e,-.34,.34,r-.04,r+.04,.32,.4,J("#5d574d"));for(let a of[-.28,.28])At(t,e,a-.05,a+.05,r-.05,r+.05,0,.34,J("#5d574d"))}},niwaki(i,t,e,{high:n=3.6,color:s="dark"},r){let a=s==="gold",o=a?{lo:"#75823f",hi:"#c2b95c",dark:"#565f38"}:{lo:"#3d4d3c",hi:"#6f8258",dark:"#333f33"},c=J("#6b5b4c"),l=u=>e(.22*Math.sin(u*4+n),.16*Math.cos(u*5),u*n*.86);t.tube(Array.from({length:7},(u,f)=>l(f/6)),u=>.13*(1-.6*u),c,7);let h=[[0,0,1,.62],...Array.from({length:6},(u,f)=>{let p=.4+f*.09,m=f*2.4+n;return[Math.cos(m)*(1.25-p*.55),Math.sin(m)*(1.25-p*.55),p,.6-.18*p+r()*.12]})];for(let[u,f,p,m]of h){let x=e(u,f,p*n*.95);if(u||f){let d=l(Se(p-.12,0,1));t.tube([d,q(Mt(d.x,x.x,.5),Mt(d.y,x.y,.35),Mt(d.z,x.z,.5)),x],[.06,.05,.03],c,5)}i.crown(t,x.x,x.y+.08,x.z,m,m*.42,m,r,{...o,needle:!0,size:a?.13:.11,many:75})}},camellia(i,t,e,{high:n=2.8,wide:s=1.1},r){let a=e(0,0,n*.56);t.tube([e(0,0,0),a],[.07,.05],J("#6f6355"),6),i.crown(t,a.x,a.y,a.z,s,n*.46,s,r,{lo:"#36463a",hi:"#667a57",size:.12,many:48}),i.specks(a.x,a.y,a.z,s,n*.46,s,i.month<5||i.month>10?22:0,.09,["#b3202c","#e0485a"],r,-.35)},citrus(i,t,e,{high:n=2.2,wide:s=1},r){let a=e(0,0,n*.54);t.tube([e(0,0,0),a],[.06,.045],J("#6f6355"),6),i.crown(t,a.x,a.y,a.z,s,n*.46,s,r,{lo:"#46603c",hi:"#86a05c",size:.12,many:46}),i.specks(a.x,a.y-.1,a.z,s,n*.42,s,i.month<3||i.month>9?18:0,.1,["#ee8a1c","#f6a93a"],r,-.35)},evergreen(i,t,e,{high:n=5,wide:s=1.8},r){t.tube([e(0,0,0),e(.1,0,n*.5)],[.14,.09],J("#5d5145"),7);for(let[a,o,c,l]of[[0,0,.66,.86],[.5,.3,.48,.8],[-.5,-.2,.52,.78],[.1,-.5,.42,.7]]){let h=e(a*s*.7,o*s*.7,c*n);i.crown(t,h.x,h.y,h.z,s*l*.8,n*.3*l*1.1,s*l*.8,r,{lo:"#33433a",hi:"#617556",size:.17,many:24})}},bush(i,t,e,{high:n=.9,wide:s=.8,long:r=0,color:a="#5e7d3c"},o){let c=e(0,0,n*.42),l=e(1,0,0).sub(e(0,0,0)),h=r?Math.max(1,Math.round(r/s/1.1)):1;for(let u=0;u<h;u++){let f=h>1?(u/(h-1)-.5)*(r-s*1.6):0,p=mt(a,"#34382f",.5),m=mt(a,"#c9c795",.16);i.crown(t,c.x+l.x*f,c.y,c.z+l.z*f,s*(.95+o()*.1),n*.58*(.92+o()*.16),s*.95,o,{lo:"#"+p.getHexString(),hi:"#"+m.getHexString(),size:.078,many:84})}},mahonia(i,t,e,{high:n=1.6},s){for(let r=0;r<7;r++){let a=r*2.4,o=.15+s()*.45,c=e(Math.cos(a)*o,Math.sin(a)*o,n*(.5+s()*.42));if(t.tube([e(Math.cos(a)*o*.3,Math.sin(a)*o*.3,0),c],[.025,.018],J("#7b6a50"),4),i.crown(t,c.x,c.y-.12,c.z,.42,.34,.42,s,{lo:"#415a44",hi:"#86a067",size:.17,many:34}),i.month<4||i.month>10)for(let l=0;l<7;l++){let h=l*.9;for(let u=0;u<7;u++)i.dot.add(Ue(c.x+Math.cos(h)*(.05+u*.03),c.y+.2+u*.035,c.z+Math.sin(h)*(.05+u*.03),s()*3,s()*Dt,s()*3,.055),mt("#e3c21e","#f3e068",s()))}}},bare(i,t,e,{high:n=4,wide:s=1,color:r="#6a5d52"},a){let o=e(0,0,0),c=i.month;i.bare(t,o.x,o.z,n,a,{colour:r,wide:s,depth:n>3?4:3,leaves:c>3&&c<11?["#4c7a34","#93b552"]:c===11?["#c0672a","#dba23c"]:null})},fern(i,t,e,{high:n=1.6},s){for(let r=0;r<26;r++){let a=e((s()-.5)*1.1,(s()-.5)*1.1,-.02);i.straw.add(Ue(a.x,a.y,a.z,(s()-.5)*.3,s()*Dt,(s()-.5)*.3,n*(.7+s()*.4)),mt("#7f9a3a","#d0a83e",s()))}}},Pd={concrete:["#c3bcae",0,()=>"#a9a398"],leaf:["#9c7d62",.1],lawn:["#cdb78c",.25,i=>i>4&&i<11?"#93a066":"#b5a68e"],moss:["#a6a588",.5],gravel:["#ded7c8",0],soil:["#d9c6ae",0],green:["#a3aa90",.8],leafy:["#97a492",1]};function Dd(i,t,e,n){if(!t?.length)return[];Ld(e);let s=new Hh(i,e,n),r=[];if(t.forEach((a,o)=>{if(a.kind==="patch"&&a.tone==="puddle"){let x=sn(a.ring).at(0,0),d=a.ring.length,g=fn(Array.from({length:d*7},(_,v)=>{let M=Math.floor(v/7),S=v%7/7,[b,y,w,R]=[-1,0,1,2].map(L=>a.ring[(M+L+d)%d]),E=L=>.5*(2*y[L]+(w[L]-b[L])*S+(2*b[L]-5*y[L]+4*w[L]-R[L])*S*S+(3*y[L]-b[L]-3*w[L]+R[L])*S*S*S),T=.86+.3*Ra(v*.6+3,d);return[0,1].map(L=>x[L]+(E(L)-x[L])*T)}),-.008,e.mud,1);g.renderOrder=2,i.add(g);return}if(a.kind==="patch"){let[x,d,g]=Pd[a.tone]||Pd.soil,_=fn(a.ring,-.034+o*.0012,e.soil(d,x),.3);g&&_.material.color.set(g(n)),_.material.polygonOffset=!0,_.material.polygonOffsetFactor=_.material.polygonOffsetUnits=-.5,i.add(_);return}if(a.kind==="hedge"){let{high:x=.85,wide:d=.9,color:g="#5c7440"}=a,_=Le(900+o*13),v=mt(g,"#34402f",.5),M=mt(g,"#a3a869",.36);a.line.slice(1).forEach(([S,b],y)=>{let[w,R]=a.line[y],E=Math.hypot(S-w,b-R),T=Se(Math.round(E/Math.max(.8,d*.7)),1,200);for(let L=0;L<T;L++){let P=(L+.5)/T,A=Mt(w,S,P)+(_()-.5)*.16,N=Mt(R,b,P)+(_()-.5)*.16,O=.88+_()*.26;s.crown(s.at(A,N).get("plain"),A,x*.44*O,-N,d*.56*O,x*.54*O,d*.56*O,_,{lo:"#"+v.getHexString(),hi:"#"+M.getHexString(),size:.088,many:Math.min(32,64/(d*d+x*x)),few:5})}});return}if(a.kind==="fence"){let{high:x=1.6,color:d="#cfd2d0"}=a;a.line.slice(1).forEach((g,_)=>{let v=a.line[_],M=Kc(v,g),S=s.at(...v),b=J(d);Xe(S.get("siding"),M,0,M.l,.05,x,0,b,1.6);for(let y=0;y<=M.l+.01;y+=M.l/Se(Math.round(M.l/2),1,300))Ce(S.get("plain"),M,y-.03,y+.03,0,x+.04,-.03,.03,J("#a7aaa8"));Ce(S.get("plain"),M,0,M.l,x-.03,x+.04,-.03,.03,J("#a7aaa8"))});return}if(a.kind==="canopy"){let{high:x=2.4,tall:d=2.9,color:g="#c9ccca",turn:_=0,n:v=1}=a,M=[Math.sin(_*bs),Math.cos(_*bs)],S=a.ring.map(([P,A])=>P*M[0]+A*M[1]),b=Math.min(...S),y=Math.max(...S),w=P=>Mt(d||x,x,(S[P]-b)/(y-b||1)),R=s.at(...a.ring[0]),E=J(v?"#5a4c40":"#8b9092"),T=a.ring.map(([P,A],N)=>q(P,w(N),-A)),L=a.ring.map(([P,A],N)=>q(P,w(N)-.09,-A));R.get("siding").face(T,J(g)),R.get("plain").face(L,E),a.ring.forEach((P,A)=>{let N=(A+1)%a.ring.length;if(R.get("plain").face([L[A],L[N],T[N],T[A]],E),!v||(S[A]+S[N])/2<Mt(b,y,.8))return;let O=a.ring[N],F=Math.hypot(O[0]-P[0],O[1]-P[1]),k=v>1?Math.round(v):Se(Math.round(F/3.4),1,40);for(let D=0;D<=k;D++){let U=Mt(.03,.97,D/k),z=Mt(P[0],O[0],U)-M[0]*.35,G=Mt(P[1],O[1],U)-M[1]*.35;R.get("plain").tube([q(z,0,-G),q(z,x-.05,-G)],[.075,.07],J("#8d857b"),6)}});return}if(a.kind==="wire"){let x=J("#a7a9a6"),d=11,g=a.line.map(([_,v],M)=>{let[S,b]=a.line[M+1]?[a.line[M],a.line[M+1]]:[a.line[M-1]||[_-1,v],a.line[M]],y=Math.hypot(b[0]-S[0],b[1]-S[1])||1,w=[-(b[1]-S[1])/y,(b[0]-S[0])/y],R=s.at(_,v).get("plain"),E=(T,L)=>q(_+w[0]*T,L,-(v+w[1]*T));R.tube([E(0,0),E(0,d)],[.17,.11],x,8);for(let T of[d-.5,d-1.5])R.tube([E(-.9,T),E(.9,T)],[.05,.05],J("#7d8280"),4);return M%2&&R.tube([E(.42,d-3.1),E(.42,d-2.2)],[.24,.24],J("#b9bdbb"),10),[E(-.8,d-.45),E(0,d-.45),E(.8,d-.45),E(-.7,d-1.45),E(.7,d-1.45),E(.1,d-3.6),E(.1,d-4.2)]});g.slice(1).forEach((_,v)=>_.forEach((M,S)=>{let b=g[v][S],y=10,w=b.distanceTo(M)*.022;for(let R=0;R<y;R++)for(let E of[R/y,(R+1)/y])r.push(Mt(b.x,M.x,E),Mt(b.y,M.y,E)-w*4*E*(1-E),Mt(b.z,M.z,E))}));return}let c=D_[a.kind];if(!c)return;let[l,h]=a.at,u=(a.turn||0)*bs,f=Math.sin(u),p=Math.cos(u),m=(x,d,g)=>q(l+d*f+x*p,g,-(h+d*p-x*f));c(s,s.at(l,h).get("plain"),m,a,Le(1e3+o*37+Math.round(l*10)))}),r.length){let a=new Je;a.setAttribute("position",new He(new Float32Array(r),3));let o=new oi(a,e.cable);o.frustumCulled=!1,i.add(o)}return s.done()}var Yn=q(0,1,0),on=(i,t)=>i.clone().multiplyScalar(t),bn=(i,t,e,n,s,r,a=1)=>{let o=[i.clone()],c=i.clone();for(let l=0;l<r;l++){let h=e+(n-e)*Math.pow((l+.5)/r,a);c.add(q(Math.sin(h)*Math.cos(t),Math.cos(h),Math.sin(h)*Math.sin(t)).multiplyScalar(s/r)),o.push(c.clone())}return o},Xh=(i,t,e=.5)=>n=>(i+(1-i)*Ct(.02,t,n))*Math.pow(Math.max(0,1-Math.pow(Math.max(0,(n-t)/(1.0001-t)),2.4)),e);function Qi(i,t,e,n,s,r,{rib:a=null,cup:o=.2,cols:c=1,wave:l=0,seed:h=0,soft:u=.3,ts:f=null}={}){let p=t.length-1,m=q(-Math.sin(e),0,Math.cos(e)),x=i.p.length/3,d=c===2?[-1,0,1]:[-1,1],g=d.length;t.forEach((_,v)=>{let M=f?f[v]:v/p,S=t[Math.min(v+1,p)].clone().sub(t[Math.max(v-1,0)]).normalize(),b=m.clone().cross(S),y=n(M)*(1+l*.45*Math.sin(M*23+h*2)),w=s.clone().lerp(r,Ct(0,.6,M));d.forEach(R=>i.vertex(_.clone().addScaledVector(m,R*y).addScaledVector(b,Math.abs(R)*y*(o+l*Math.sin(M*9+h+R*1.7))),b.clone().addScaledVector(m,-R*(o+.12)).lerp(Yn,u).normalize(),0,0,R||!a?w:w.clone().lerp(a,.42*(1-M*.6))))});for(let _=0;_<p;_++)for(let v=0;v<g-1;v++){let M=x+_*g+v;i.i.push(M,M+1,M+g,M+g,M+1,M+g+1)}}function qh(i,t,e,{n,L:s,W:r,tilt:a,prof:o,colors:c,rib:l,cup:h=.25,wave:u=.1,bend:f=1.3,y:p=0,foot:m=.03,inner:x=.7,fade:d=null}){let g=e?e>1?.45:.75:1,_=Math.max(3,Math.round(n*g)),v=e?e>1?1.55:1.18:1;for(let M=0;M<_;M++){let S=M/Math.max(1,_-1),b=M*2.4+(t()-.5)*.44,y=s*(1-(1-x)*S)*(.92+t()*.14),w=a[0]+(a[1]-a[0])*S+(t()-.5)*.12,R=jn(t,c).lerp(we(c[1]),S*.55);d&&S<d[1]&&R.lerp(we(d[0]),.3+t()*.5);let E=q(Math.cos(b)*m,p,Math.sin(b)*m),T=on(R,Mt(.4,.72,S)),L=e?null:bn(E,b,w*.55,w*f,y,20,1.2),P=L?Nd.map(A=>L[Math.round(A*20)]):bn(E,b,w*.55,w*f,y,e>1?2:3,1.2);Qi(i,P,b,A=>y*r*v*(e>1?[.35,1,.12][Math.round(A*2)]:o(A)),l?T.lerp(we(l),.16):T,R,{rib:l&&!e?we(l):null,cup:h,cols:e?1:2,wave:e?0:u,seed:t()*9,ts:e?null:Nd})}}var Nd=[0,.2,.4,.55,.7,.8,.9,.95,1],we=i=>i.isColor?i.clone():mt(i,i,0);function hr(i,t,e,n,s=q(0,0,0),r=null){let a=i.p.length/3,o=t.length-1;t.forEach(([c,l],h)=>{let[u,f]=t[Math.max(0,h-1)],[p,m]=t[Math.min(o,h+1)],x=Math.hypot(p-u,m-f)||1,d=(m-f)/x,g=-(p-u)/x;for(let _=0;_<=e;_++){let v=_/e*Dt,M=q(Math.cos(v)*c,l,Math.sin(v)*c),S=q(Math.cos(v)*d,g,Math.sin(v)*d);r&&(M.applyAxisAngle(r[0],r[1]),S.applyAxisAngle(r[0],r[1])),i.vertex(M.add(s),S,0,0,n(h/o,v))}});for(let c=0;c<o;c++)for(let l=0;l<e;l++){let h=a+c*(e+1)+l,u=h+e+1;i.i.push(h,u,h+1,h+1,u,u+1)}}var ur=(i,t,e,n,s,r)=>{let a=r?r>1?3:4:6;hr(i,Array.from({length:a+1},(o,c)=>[t*Math.sin(Math.PI*c/a),-t*e*Math.cos(Math.PI*c/a)]),r?r>1?5:7:10,s,n)};function Yh(i,t,e,n,s,r,a,o,{span:c=1.25,low:l=2.5,high:h=.1,off:u=.03}={}){let f=i.p.length/3,p=4;for(let m=0;m<=p;m++)for(let x=0;x<=p;x++){let d=m/p,g=x/p*2-1,_=l+(h-l)*d,v=c*(.5+.5*Ct(0,.4,d))*(1-.3*Ct(.75,1,d))/Math.pow(Math.max(.42,Math.sin(_)),.6),M=Math.max(Math.abs(g),Ct(.55,1,d)),S=e*(1+u+.1*M*M*M),b=r+g*v,y=q(Math.sin(_)*Math.cos(b),Math.cos(_)*n,Math.sin(_)*Math.sin(b));i.vertex(q(y.x*S,s+y.y*S,y.z*S),y.clone().addScaledVector(q(-Math.sin(b),0,Math.cos(b)),-g*.35).normalize(),0,0,a.clone().lerp(o,g===0?.42*(1-d*.5):.22*M).multiplyScalar(Mt(.62,1,Ct(0,.55,d))))}for(let m=0;m<p;m++)for(let x=0;x<p;x++){let d=f+m*(p+1)+x;i.i.push(d,d+1,d+p+1,d+p+1,d+1,d+p+2)}}function lr(i,t,e,n,s,r,a,o,c=.2,l=Yn,h=!1){let u=i.p.length/3,f=t.clone().addScaledVector(e,s*.42),p=n.clone().multiplyScalar(.35);if(h){i.vertex(t,l,0,0,a);for(let m of[1,-1])for(let[x,d]of[[.3,.92],[.68,.8]])i.vertex(t.clone().addScaledVector(e,s*x).addScaledVector(n,r*d*m).addScaledVector(Yn,-c*s*x*x),l.clone().addScaledVector(p,m).normalize(),0,0,o);i.vertex(t.clone().addScaledVector(e,s).addScaledVector(Yn,-c*s),l,0,0,o),i.i.push(u,u+1,u+3,u+1,u+2,u+3,u+3,u+2,u+4,u+2,u+5,u+4);return}i.vertex(t,l,0,0,a),i.vertex(f.clone().addScaledVector(n,r),l.clone().add(p).normalize(),0,0,o),i.vertex(t.clone().addScaledVector(e,s).addScaledVector(Yn,-c*s),l,0,0,o),i.vertex(f.clone().addScaledVector(n,-r),l.clone().sub(p).normalize(),0,0,o),i.i.push(u,u+1,u+2,u,u+2,u+3)}function Zh(i,t,e,{pairs:n,size:s,slim:r=.42,start:a=.3,tip:o=1.4,thick:c=.003,c:l,stalk:h,droop:u=.25,ends:f=.45,tube:p=!0}){let m=e.length-1,x=e.slice(1).reduce((g,_,v)=>g+_.distanceTo(e[v]),0),d=on(l,.62);p&&i.tube(e,g=>c*(1-.65*g),g=>h.clone().lerp(l,g*.5),3);for(let g=0;g<=n;g++){let _=g===n,v=_?.97:a+(1-a)*(g+.3)/n,M=Math.min(m-1,Math.floor(v*m)),S=e[M].clone().lerp(e[M+1],v*m-M),b=e[M+1].clone().sub(e[M]).normalize(),y=b.clone().cross(Yn);y.length()<.05&&y.set(1,0,0),y.normalize();let w=y.clone().cross(b).normalize().lerp(Yn,.35).normalize(),R=x*s*(_?o:f+(1-f)*Math.sin(Math.PI*(.25+.6*g/Math.max(1,n-1))))*(.88+t()*.22);for(let E of _?[0]:[-1,1]){let T=b.clone().multiplyScalar(E?.5:1).addScaledVector(y,E).addScaledVector(Yn,(t()-.4)*.2).normalize();lr(i,S,T,T.clone().cross(w).normalize(),R,R*r,d,l.clone().lerp(we("#9dbd68"),t()*.3),u,w,!0)}}}function Ud(i,t,e,n,s,r,a,o,c,l=.3,h=2){let u=q(Math.cos(e)*Math.cos(n),-Math.sin(n),Math.sin(e)*Math.cos(n)),f=q(-Math.sin(e),0,Math.cos(e)),p=f.clone().cross(u),m=i.p.length/3,x=(d,g,_)=>{let v=-l*Math.max(0,d)*Math.max(0,d)+.12*g*g-.1*Math.max(0,-d),M=p.clone().addScaledVector(u,2*l*Math.max(0,d)*.6).addScaledVector(f,-.3*g).lerp(Yn,.2).normalize();i.vertex(t.clone().addScaledVector(u,d*s).addScaledVector(p,v*s).addScaledVector(f,g*s),M,0,0,_)};x(0,0,c);for(let d=1;d<=h;d++)for(let g=0;g<a;g++){let _=g/a*Dt,v=_<Math.PI?_:_-Dt,M=r(v)*d/h,S=g%2?0:.12;x(Math.cos(v)*M,Math.sin(v)*M,c.clone().lerp(o,Se(.35+d/h*.65-S*2,0,1)))}for(let d=0;d<a;d++)i.i.push(m,m+1+d,m+1+(d+1)%a);for(let d=0;d<h-1;d++)for(let g=0;g<a;g++){let _=m+1+d*a+g,v=m+1+d*a+(g+1)%a;i.i.push(_,_+a,v,v,_+a,v+a)}}function tl(i,t,e,n,s,r,a=5){let o=t()*Dt,c=q((t()-.5)*.8,1,(t()-.5)*.8).normalize(),l=q(1,0,0).addScaledVector(c,-c.x).normalize(),h=c.clone().cross(l);for(let u=0;u<a;u++){let f=o+u/a*Dt,p=l.clone().multiplyScalar(Math.cos(f)).addScaledVector(h,Math.sin(f)),m=l.clone().multiplyScalar(-Math.sin(f)).addScaledVector(h,Math.cos(f)),x=i.p.length/3;i.vertex(e,c,0,0,r),i.vertex(e.clone().addScaledVector(p,n*.7).addScaledVector(m,n*.42),c,0,0,s),i.vertex(e.clone().addScaledVector(p,n),c,0,0,s),i.vertex(e.clone().addScaledVector(p,n*.7).addScaledVector(m,-n*.42),c,0,0,s),i.i.push(x,x+1,x+2,x,x+2,x+3)}}function cr(i,t,{n:e,long:n,wide:s,tall:r,w:a,lean:o,low:c,high:l},h=1){a*=h;for(let u=0;u<e;u++){let f=(t()-.5)*n,p=(t()-.5)*s,m=t()*Dt,x=Math.cos(m),d=Math.sin(m),g=q(x*.3,1,d*.3).normalize(),_=i.p.length/3,v=r*(.72+t()*.3),M=jn(t,l);i.vertex(q(f-d*a,0,p+x*a),g,0,0,c),i.vertex(q(f+d*a,0,p-x*a),g,0,0,c),i.vertex(q(f+x*o,v,p+d*o),g,0,0,M),i.i.push(_,_+1,_+2)}}var Ia=(i,t)=>hr(i,[[t,-.004],[t*.8,.008],[0,.012]],8,()=>mt("#6b5541","#6b5541",0)),jt=(i,t)=>i[t],Bn=(i,t,e)=>n=>e*(1-Ct(i,t,Math.abs(n))),N_=i=>t=>(t=Math.abs(t),i===0?.23*Ct(.075,.21,t)-.055*Ct(.32,.49,t):i===1?.17*Ct(.075,.21,t)-.055*Ct(.32,.49,t):i===2?.03+.025*Ct(.04,.25,t)-.015*Ct(.35,.5,t):i===3?.255*(1-Ct(.075,.43,t)):.36*(1-Ct(.075,.43,t)));function U_(i,t,e,n){let s=jt([.165,.34,.42,.47,.52],e),r=jt([.0026,.005,.0075,.01,.0118],e),a=jt([2,4,5,6,6],e),o=jt([.02,.035,.04,.045,.055],e),c=t()*Dt;n||i.tube([q(0,-.02,0),q(0,o*1.2,0)],()=>r*1.05,l=>mt("#e3e8c4","#9dbb7e",l),5);for(let l=0;l<a;l++){let h=l/Math.max(1,a-1),u=c+(l%2?0:Math.PI)+(t()-.5)*.8,f=(s-o)*(.8+.28*Math.sin(h*2.4))*(.92+t()*.16),p=(.52-.36*h)*(.8+t()*.4),m=mt("#4a8655","#5f9c74",t()),x=on(mt("#a8c088","#4f8c66",.55),n?.52:.66),d=m.clone().lerp(we("#86b070"),n?.15:.4).multiplyScalar(n?.88:1),g=e>1&&t()<.2?.55:0;n?ti(i,u,f*Math.cos(p*.8)+o,f*Math.sin(p)*1.05,r*1.5,0,0,g*.3,x,d,2):i.tube(bn(q(Math.cos(u)*r*.3,o*(.6+.4*h),Math.sin(u)*r*.3),u,p*.35,p*1.25+g,f,4,1.5),[r*.72,r*1.05,r*1.02,r*.72,r*.06],_=>_<.5?x.clone().lerp(m,_*2):m.clone().lerp(d,_*2-1),3)}}function O_(i,t,e,n){let s=jt([.032,.125,.25,.39,.44],e),r=jt([2,3,6,9,10],e);if(!e){for(let o of[0,Math.PI])ti(i,o+.2,.012,s,.003,0,0,0,we("#6da23d"),we("#8fbf58"),1);return}!n&&e>2&&hr(i,[[.018,-.01],[.016,.012],[.006,.022]],6,o=>mt("#e58a3c","#8aa04a",o));let a=n?Math.round(r*1.5):r;for(let o=0;o<a;o++){let c=o/Math.max(1,a-1),l=o*2.4+(t()-.5)*.6,h=.88-.62*c+(t()-.5)*.16,u=s*(.78+.26*Math.sin(c*2.6))*(.9+t()*.18),f=mt("#48852f","#86b651",(n?.12:.18)+.5*c*t()+t()*.2),p=on(f,n?.6:.5),m=bn(q(0,0,0),l,h*.35,h*1.7+.15,u,n?2:4,1.3);if(Qi(i,m,l,x=>n?u*[.015,.075,.01][Math.round(x*2)]:.0022*(1-x*.6),p,f,{cup:.1}),!n)for(let x=0;x<5;x++){let d=.38+x*.145,g=Math.min(3,Math.floor(d*4)),_=m[g].clone().lerp(m[g+1],d*4-g),v=m[g+1].clone().sub(m[g]).normalize(),M=q(-Math.sin(l),0,Math.cos(l)),S=u*.26*Math.pow(Math.sin(Math.PI*(.24+.15*x)),.8);for(let b of[-1,1]){let y=v.clone().multiplyScalar(.6).addScaledVector(M,b*.85).addScaledVector(Yn,(t()-.4)*.3).normalize(),w=f.clone().lerp(we("#93bd5c"),t()*.5);lr(i,_,y,y.clone().cross(Yn).normalize(),S,S*.13,p,w,.12);for(let R of[-.7,.7]){let E=y.clone().addScaledVector(y.clone().cross(Yn).normalize(),R).normalize();lr(i,_.clone().addScaledVector(y,S*.35),E,E.clone().cross(Yn).normalize(),S*.6,S*.1,p,w,.12)}}}}}function F_(i,t,e,n){let s=jt([.17,.23,.46,.66,.6],e),r=jt([.0022,.004,.0075,.0095,.008],e),a=jt([3,4,7,9,8],e),o=jt([0,0,.014,.034,.043],e),c=e===4&&t()<.8,l=t()*Dt,h=e===4?.35+t()*.4:e===3?.04:0;n<2&&Ia(i,Math.max(.034,o*1.15)),o&&n<2&&ur(i,o,.9,q(0,o*.35,0),(f,p)=>mt("#c79a62","#e6d3aa",Ct(.4,1,f)*.6+.2*Math.abs(Math.sin(p*5))),n);let u=o?o*1.15:.01;for(let f=0;f<a;f++){let p=f/Math.max(1,a-1),m=(s-u)*(.7+.34*Math.sin(p*2.7))*(.9+t()*.18),x=mt("#4a8138","#5a9163",t()).lerp(we("#c9b06a"),h*(.5+t()*.6)),d=on(mt("#a9c26c","#5a9163",.6),.7),g=x.clone().lerp(we("#c3b56e"),e>3?.5:e>2?.2:.12);if(c){let M=l+(t()-.5)*.8,S=bn(q(0,u,0),M,.5,1.75,m,4,.5);S.forEach(b=>{b.y=Math.max(b.y,.012+.012*p)}),n?Qi(i,[S[0],S[2],S[4]],M,b=>r*1.5*(1-b*.8),d,g,{cup:.1}):i.tube(S,[r*.8,r*1,r*.9,r*.6,r*.05],b=>x.clone().lerp(g,b),3);continue}let _=l+(f%2?0:Math.PI)+(t()-.5)*1.5,v=(.72-.55*p)*(e===1?1.25:1);n?ti(i,_,m*Math.cos(v*.8)+u,m*Math.sin(v),r*1.5,0,0,.06,d,g,2):i.tube(bn(q(0,u*.8,0),_,v*.4,v*1.35+(t()<.25&&e>1?.8:0),m,4,1.6),[r*.72,r*1.1,r*1,r*.68,r*.05],M=>M<.4?d.clone().lerp(x,M*2.5):x.clone().lerp(g,(M-.4)*1.6),3)}}function B_(i,t,e,n){let s=jt([0,0,0,.066,.097],e),r=jt([.1,.2,.3,.31,.31],e),a=jt([5,9,14,14,13],e);if(qh(i,t,n,{n:a,L:r,W:.45,tilt:jt([[1,.35],[1.25,.3],[1.42,.22],[1.55,1],[1.6,1.25]],e),prof:Xh(.3,.56),colors:["#4f8162","#7da67f"],rib:"#d3dfc2",cup:.24,wave:.13,bend:e<3?1.1:1,y:.015,foot:.01+.005*e,inner:e<3?.62:.74,fade:e===4?["#a8a95e",.12]:null}),!s)return;let o=.016+s*.74;if(ur(i,s*.98,.76,q(0,o,0),c=>mt("#658c66","#8db58a",Ct(.2,.8,c)),n),!n)for(let c=0;c<5;c++)Yh(i,t,s,.76,o,c*2.4+(t()-.5)*.4,mt("#77a57a","#94bb90",t()),we("#c3d8b8"),{off:.02+.014*(5-c),high:-.42+.1*c,low:2.6})}function z_(i,t,e,n){let[s,r]=jt([[0,0],[0,0],[0,0],[1.5,.078],[1.7,.1]],e),a=jt([.11,.23,.34,.36,.37],e),o=jt([5,11,17,16,16],e);if(qh(i,t,n,{n:o,L:a,W:.31,tilt:jt([[.95,.3],[1.1,.25],[1.05,.12],[1.18,.34],[1.3,.4]],e),prof:Xh(.42,.66),colors:["#467f34","#7bad50"],rib:"#f1f2df",cup:.3,wave:.2,bend:1.2,y:.01,foot:.006+.0035*e,inner:.7,fade:e===4?["#b4ad62",.16]:null}),!r)return;let c=.01+r*s*.95;if(ur(i,r*.97,s,q(0,c,0),l=>mt("#a7bd7e","#7fa856",Ct(.2,.9,l)),n),!n)for(let l=0;l<6;l++)Yh(i,t,r,s,c,l*2.4+(t()-.5)*.4,mt("#689a46","#8ab463",t()),we("#d3dcb0"),{span:.95,low:2.75,high:-.3+.12*(l%3),off:.02+.012*(6-l)})}function k_(i,t,e,n){let s=jt([0,0,0,.062,.084],e),r=jt([.085,.145,.195,.205,.21],e),a=jt([5,10,16,14,12],e);if(n<2&&Ia(i,.042),qh(i,t,n,{n:a,L:r,W:.5,tilt:jt([[1,.3],[1.15,.2],[1.25,.15],[1.4,.7],[1.48,.95]],e),prof:Xh(.25,.66,.42),colors:["#5d9340","#8bb95c"],rib:"#e3ebc3",cup:.26,wave:.34,bend:1.15,y:.008,foot:.004+.002*e,inner:.65}),!s)return;let o=.008+s*.74;if(ur(i,s*.97,.75,q(0,o,0),c=>mt("#b4cc84","#9ac468",c),n),!n)for(let c=0;c<6;c++)Yh(i,t,s,.75,o,c*2.4+(t()-.5)*.4,mt("#8bbb54","#b0d27c",t()),we("#d3e1a8"),{off:.03+.014*(6-c),high:-.25+.12*(c%3),low:2.6})}function V_(i,t,e,n){let s=jt([.04,.07,.14,.26,.33],e),r=jt([.12,.26,.44,.53,.55],e),a=jt([0,0,0,.04,.074],e),o=jt([5,9,14,15,15],e),c=n?n>1?6:10:o,l=.009+.0035*e;n<2&&i.tube([q(0,-.01,0),q(0,s*.55,0),q(0,s+.02,0)],()=>l,f=>mt("#8fae7d","#a9c49a",f),n?4:6);let h=f=>f<.3?.12+.08*Math.abs(Math.sin(f*22)):.2+.8*Ct(.3,.55,f)*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(f-.6)/.4001),2.3)))-.19*Ct(.8,1,f);for(let f=0;f<c;f++){let p=f/Math.max(1,c-1),m=f*2.4+(t()-.5)*.4,x=r*(.8+.25*Math.sin(p*2.6))*(1-(e<3?.3:.42)*p),d=1.15-(e<3?.8:e===3?.5:.32)*p+(t()-.5)*.14,g=mt("#46785f","#6f9a80",t()),_=bn(q(Math.cos(m)*.01,s*(.25+.72*p),Math.sin(m)*.01),m,d*.7,d*1.25+.15,x,n?n>1?2:3:6,1.4);Qi(i,_,m,v=>x*.24*(n>1?[.25,1.35,.2][Math.round(v*2)]:h(v)*(n?1.2:1)),on(mt("#a8bd98","#5b866a",.75),Mt(.5,.85,p)),g,{rib:n?null:we("#c3d2ba"),cup:.2,cols:n?1:2,wave:n?0:.18,seed:t()*9})}if(!a)return;let u=s+a*.75;if(n)return ur(i,a,.8,q(0,u,0),f=>mt("#33573a","#557f50",f),n);for(let f=0,p=e===4?15:9;f<p;f++){let m=Math.sqrt((f+.5)/p),x=f*2.4,d=m*1.35,g=q(Math.sin(d)*Math.cos(x),Math.cos(d)*.8,Math.sin(d)*Math.sin(x)),_=a*(e===4?.36:.42);hr(i,Array.from({length:5},(v,M)=>[_*Math.sin(Math.PI*M/4)*(1+.1*(M%2)),-_*Math.cos(Math.PI*M/4)]),6,(v,M)=>mt("#3b6643","#6d9763",v*.6+.25*Math.abs(Math.sin(M*3+f))),g.multiplyScalar(a-_*.55).add(q(0,u,0)))}}function G_(i,t,e,n){let s=jt([.03,.075,.14,.22,.27],e),r=jt([2,4,7,10,12],e);if(!e){for(let c of[0,Math.PI])ti(i,c+t()*.4,.012,s,.0028,0,0,0,we("#79b04c"),we("#9cc76a"),1);return}let a=n?Math.ceil(r*.5):r,o=jt([0,[1,.3],[1,.2],[.95,.12],[.9,.1]],e);for(let c=0;c<a;c++){let l=c/Math.max(1,a-1),h=c*2.4+(t()-.5)*.44,u=s*(1-.25*l)*(.92+t()*.14),f=o[0]+(o[1]-o[0])*l,p=mt("#3b7a3a","#5f9f4c",t()),m=bn(q(0,.003,0),h,f*.55,f*1.35,u,n?2:4,1.2);Qi(i,m,h,x=>u*.25*(n?[.12,1.05,.25][Math.round(x*2)]:[.07,.09,.85,1,.1][Math.round(x*4)]),on(mt("#8fbf62","#4f9440",.3),Mt(.45,.8,l)),p,{cup:.16})}}function H_(i,t,e,n){let s=jt([.035,.15,.28,.38,.41],e),r=jt([2,5,9,14,17],e),a=jt([0,0,.006,.05,.11],e),o=jt([0,.003,.009,.028,.04],e);if(!e){for(let l of[0,Math.PI])lr(i,q(0,.012,0),q(Math.cos(l+.3),.35,Math.sin(l+.3)).normalize(),q(-Math.sin(l+.3),0,Math.cos(l+.3)),s,s*.45,we("#6aa53e"),we("#92c25c"),.2);return}a>.02&&hr(i,[[o,-.03],[o*.99,a*.55],[o*.88,a*.92],[o*.4,a+.004]],n?n>1?5:7:12,l=>mt("#f0efe2","#a9c67c",Ct(.35,.95,l)*.75));let c=n?n>1?6:Math.round(r*.65):r;for(let l=0;l<c;l++){let h=l/Math.max(1,c-1),u=l*2.4+(t()-.5)*.5,f=1-.72*h+(t()-.5)*.16,p=s*(.8+.28*Math.sin(h*2.5))*(.9+t()*.16),m=mt("#41803a","#6ba548",t()),x=bn(q(Math.cos(u)*o*.3,a,Math.sin(u)*o*.3),u,f*.5,f*1.35+.1,p,n?n>1?2:3:6,1.3);n?Qi(i,x,u,d=>p*.17*(n>1?[.2,1,.3][Math.round(d*2)]:[.15,.7,1.05,.35][Math.round(d*3)]),on(m,.5),m,{cup:.12}):Zh(i,t,x,{pairs:e===1?3:6,size:e>1?.18:.22,slim:.3,start:.2,tip:1.7,thick:.0012*(1+e*.55),c:m,stalk:we("#a9c77c"),droop:.12})}}function W_(i,t,e,n){let s=jt([.035,.13,.29,.52,.42],e),r=jt([1,3,4,5,4],e),a=jt([2,5,8,10,9],e),o=e===4?.75:0;for(let c=0;c<(n>1?Math.min(3,r):r);c++){let l=Dt*c/r+(t()-.5)*.8,h=(.12+t()*.28)*(e===4?2.4:1),u=bn(q(Math.cos(l)*.012*(r>1),-.01,Math.sin(l)*.012*(r>1)),l,h*.5,h*1.3,s*(.88+t()*.2)+.01,4,1.4),f=mt("#7ea257","#b9a566",o);n<2&&i.tube(u,m=>(.003+.0012*e)*(1-.5*m),()=>f,3);let p=n?n>1?3:Math.ceil(a*.6):a;for(let m=0;m<p;m++){let x=.22+.76*(m+.5)/p,d=Math.min(3,Math.floor(x*4)),g=u[d].clone().lerp(u[d+1],x*4-d),_=l+m*2.4,v=Math.min(.26,.055+s*.42)*(.75+.4*Math.sin(x*2.6))*(.85+t()*.25),M=1.05-.45*x+o*.8,S=mt("#45803d","#73a955",t()).lerp(we("#ab9a58"),o*(.3+t()*.8)).multiplyScalar(Mt(.72,1,x));if(n){let b=q(Math.sin(M*1.1)*Math.cos(_),Math.cos(M*1.1),Math.sin(M*1.1)*Math.sin(_));lr(i,g,b,q(-Math.sin(_),0,Math.cos(_)),v*(n>1?1.5:1.1),v*(n>1?.62:.42),on(S,.6),S,.3)}else Zh(i,t,bn(g,_,M*.7,M*1.4+.2,v,3,1.2),{pairs:2,size:.34,slim:.36,start:.35,tip:1.2,thick:.0022,c:S,stalk:we("#8fae62"),droop:.2,ends:.7,tube:!1})}if(e===3&&n<2)for(let m=0;m<(n?1:4);m++){let x=u[4].clone().add(q((t()-.5)*.08,.02+t()*.05,(t()-.5)*.08));tl(i,t,x,n?.03:.018,we("#f3eef8"),we("#e8c04a"),n?3:5)}}}function X_(i,t,e,n){let s=jt([.06,.26,.56,1.3,.95],e),r=jt([1,3,5,7,5],e),a=jt([.035,.13,.23,.34,.28],e),o=e===4,c=l=>.62+.3*Math.exp(-((l/.38)**2))+.16*Math.cos(l)**2+.07*Math.exp(-(((Math.abs(l)-2.45)/.4)**2))-.5*Math.exp(-(((Math.abs(l)-Math.PI)/.2)**2));for(let l=0;l<r;l++){let h=l/Math.max(1,r-1),u=l*2.4+(t()-.5),f=(.42-.34*h)*(o?1.5:1),p=s*(.72+.32*Math.sin(.6+h*1.6))*(.92+t()*.14),m=bn(q(Math.cos(u)*.012,-.01,Math.sin(u)*.012),u,f*.3,f*1.5,p,n?2:5,1.3),x=.004+.0032*(e+1),d=o?mt("#7f9650","#bfa964",t()*.95):mt("#4b9144","#80b862",t());i.tube(m,g=>x*(1.35-.95*g),g=>mt("#b7c98a","#7fa65a",Ct(.05,.5,g)).multiplyScalar(Mt(.6,1,g)),n?3:5),Ud(i,m.at(-1),u+(t()-.5)*.5,.55+(t()-.4)*.4+(o?.3:0),a*(.85+t()*.23)*(.8+.3*Math.sin(.5+2.2*h)),c,n?n>1?7:9:16,d,on(d,.92).lerp(we("#cfe0ac"),.35),.32,n?1:2)}}function Od(i,t,e,n,s,r,a,o,c=.012){let l=t()*9,h=Array.from({length:s+1},(u,f)=>q(c*Math.sin(f*1.1+l)*(f?1:0),e*f/s,c*Math.cos(f*1.3+l)*(f?1:0)));return r<2&&i.tube(h,u=>n*(1.1-.6*u),u=>mt(a,o,u),r?3:5),u=>{let f=Math.min(s-1,Math.floor(u*s));return h[f].clone().lerp(h[f+1],u*s-f)}}function q_(i,t,e,n){let s=jt([.22,.55,1,1.5,1.75],e);n<2&&Ia(i,.05);let r=Od(i,t,s,.004+.0022*e,n?5:12,n,"#7e9a55","#8fb560"),a=jt([0,0,0,.12,.24],e),o=Math.max(5,Math.round(s/.078)),c=n?Math.max(4,Math.round(o*(n>1?.6:.8))):o;for(let l=0;l<c;l++){let h=(l+.7)/c;if(h<a)continue;let u=l*2.4+(t()-.5)*.6,f=Math.min(.4,.11+s*.36)*(.6+.5*Math.sin(Math.PI*Math.min(1,.28+.62*(1-h))))*(.88+t()*.22),p=mt("#356b34","#5c8f45",t()*.8+h*.2).multiplyScalar(Mt(.75,1,h)),m=bn(r(h),u,1+(t()-.5)*.3,1.95,f,n?2:5,1.2);n?Qi(i,m,u,x=>f*(n>1?.34:.26)*[.25,1,.3][Math.round(x*2)],on(p,.65),p,{cup:.05}):Zh(i,t,m,{pairs:4,size:.36,slim:.38,start:.2,tip:1.15,thick:.0032,c:p,stalk:we("#7f9f56"),droop:.15,ends:.6})}for(let l=0;l<jt([0,1,3,5,6],e);l++){let h=.34+l*.255;if(h>s-.06)continue;let u=(t()<.5?0:Math.PI)+Math.PI/2+(t()-.5)*1.4,f=r(h/s).add(q(Math.cos(u)*.075,-.035,Math.sin(u)*.075)),p=jt([0,0,1.1-l,3-l,5.2-l],e);for(let m=0;m<(n?2:4);m++){let x=u+(m-1.5)*1.5,d=f.clone().add(q(Math.cos(x)*.035,-.028*m,Math.sin(x)*.035));if(p<=0){n<2&&tl(i,t,d,n?.03:.02,we("#f0d24a"),we("#e0b030"),n?3:5);continue}let g=Math.min(.045,.022+.009*p)*(n?1.25:1),_=e===3?0:p>3.4?2:p>2.6&&m<2?1:0,v=["#a9c670","#dd8c42","#d23a26"][_];(n<2||_)&&ur(i,g,.84,d.add(q(0,-g,0)),M=>mt(v,_?"#a8542c":"#8fae45",Ct(.75,1,M)*.6),n?2:1)}}}function Y_(i,t,e,n){let s=jt([.16,.6,1.1,1.6,1.8],e);n<2&&Ia(i,.05);let r=.21,a=m=>(m.z-=m.y*r,m),o=Od(i,t,.001,.001,1,2),c=26,l=t()*9,h=m=>a(q(.03*Math.sin(m*c*.55+l)*Math.min(1,m*4),m*s,0));n<2&&i.tube(Array.from({length:n?5:11},(m,x)=>h(x/(n?4:10))),m=>.0055*(1.1-.5*m),()=>we("#7ea257"),n?3:4);let u=Math.max(4,Math.round(s/.068)),f=n?Math.max(4,Math.round(u*(n>1?.55:.8))):u,p=m=>.78+.16*Math.cos(m*5)*(Math.abs(m)<2.3?1:.3)+.1*Math.cos(m)-.62*Math.exp(-(((Math.abs(m)-Math.PI)/.28)**2));for(let m=0;m<f;m++){let x=(m+.8)/f;if(e===4&&x<.14)continue;let d=h(Math.min(1,x)),g=Math.PI/2+(m%2?1.15:-1.15)*(.5+t()*.75),_=jt([.075,.1,.122,.122,.122],e)*(.55+.5*Ct(0,.3,1-x))*(.85+t()*.25)*(n>1?1.35:1),v=mt("#4a8a40","#7bb258",t()).multiplyScalar(Mt(.8,1,x)),M=d.clone().add(q(Math.cos(g)*_*.7,_*.1,Math.sin(g)*_*.7));if(Ud(i,M,g,.5+(t()-.4)*.5,_,p,n?n>1?5:8:15,v,on(v,.8).lerp(we("#b3cc85"),.3),.22,1),!(n>1)&&(e>1&&t()<(n?.25:.42)&&tl(i,t,d.clone().add(q((t()-.5)*.06,-.01,.05)),.028,we("#f2cf38"),we("#e09a22"),n?3:5),e>2&&x<(e===3?.5:.85)&&t()<(e===3?.3:.45))){let S=d.clone().add(q((t()-.5)*.07,.01,.1)),b=t()<.3?.6+t()*.4:1.1;i.tube([S,S.clone().add(q(.004,-.07*b,.004)),S.clone().add(q(.01,-.15*b,.01)),S.clone().add(q(.018,-.21*b,.016))],[.007*b,.016*b,.0165*b,.006*b],y=>mt("#2f6934","#6f9f52",Ct(.6,1,y)*.6),n?4:7)}}}function Fd(i,t,e,n,s){let r=s.H[e],a=Math.min(r*.55,s.fork),o=s.trunk*(.6+.4*(e+1));Ia(i,.05),i.tube([q(0,-.01,0),q(.004,a*.5,.003),q(0,a,0)],l=>o*(1.15-.25*l),()=>we(s.bark),n?3:6);let c=(l,h,u,f)=>{let p=jn(t,s.leaf).multiplyScalar(Mt(.72,1,f)),m=.95+(t()-.5)*.5;if(n>1)return lr(i,l,q(Math.sin(1.3)*Math.cos(h),Math.cos(1.3),Math.sin(1.3)*Math.sin(h)),q(-Math.sin(h),0,Math.cos(h)),u*1.25,u*s.W*1.3,on(p,.65),p,.35);let x=bn(l,h,m*.9,m+1,u,n?2:4,1.2);Qi(i,x,h,d=>u*s.W*(n?[.15,1.1,.25][Math.round(d*2)]:[.05,.8,1.02,.66,.05][Math.round(d*4)]),on(p,.62),p,{rib:n?null:we(s.vein),cols:n?1:2,cup:.12,wave:n?0:.14,seed:t()*9})};if(e<2)for(let l=0,h=s.young[e];l<h;l++)c(q(0,a*(.25+.75*l/h),0),l*2.4+(t()-.5)*.6,s.size[e]*(.75+.3*l/h),.6+.4*l/h);for(let[l,h]of e?s.arms:[[t()*Dt,.05]]){let u=l+(t()-.5)*.3,f=bn(q(0,a,0),u,h*.9,h,r-a,6),p=(x,d)=>{let g=x.length-1,_=Math.min(g-1,Math.floor(d*g));return x[_].clone().lerp(x[_+1],d*g-_)},m=[];if(n<2&&i.tube(f,x=>o*.8*(1-.68*x),x=>mt(s.bark,s.shoot,x),n?3:4),e>1)for(let x=0;x<(n>1?2:5);x++){let d=(x+1)/6,g=bn(p(f,d),u+(x%2?1:-1)*(.9+t()*.8),.75,1.05,s.side[e]*(.7+t()*.4)*(1.1-d*.5),3);n<1&&i.tube(g,_=>o*.42*(1-.6*_),()=>we(s.shoot),3),m.push(g)}[f,...m].forEach((x,d)=>{let g=d?s.side[e]:r-a,_=Math.max(n>1?2:3,Math.round(g/(s.gap*(d?1.1:1))*(n?n>1?.45:.7:1)));for(let v=0;v<_;v++){let M=(v+.6)/_,S=p(x,M),b=v*2.4+(t()-.5)*.8+d;c(S,b,s.size[e]*(.75+t()*.35)*(1-.35*M)*(n>1?1.25:1),d?1:.8),n<2&&e&&t()<s.bloom*(e===1?3:1)&&tl(i,t,S.clone().add(q(Math.cos(b+1.6)*.03,-.012,Math.sin(b+1.6)*.03)),s.flower[1],we(s.flower[0]),we(s.flower[2]),n?3:5),e>2&&M<.8&&n<2&&t()<s.fruit[e]&&s.hang(i,t,S.clone().add(q(Math.cos(b+1.9)*s.out,-.02,Math.sin(b+1.9)*s.out)),n)}})}}var Bd={out:.06,trunk:.0042,young:[5,6],H:[.27,.52,.8,1.15,1.45],fork:.26,arms:[[Math.PI,.52],[0,.52],[-Math.PI/2,.16]],side:[0,0,.16,.24,.3],gap:.062,size:[.16,.24,.29,.31,.31],W:.31,bloom:.09,fruit:[0,0,0,.18,.26],bark:"#5a4550",shoot:"#6a4a72",vein:"#8a8e8c",leaf:["#3c6e40","#669653"],flower:["#a582c8",.024,"#eec23a"],hang:(i,t,e,n)=>{let s=.7+t()*.4;i.tube([e,e.clone().add(q(0,-.02*s,0)),e.clone().add(q(.004,-.07*s,.003)),e.clone().add(q(.012,-.13*s,.008)),e.clone().add(q(.02,-.165*s,.012))],[.006,.019*s,.026*s,.031*s,.008*s],r=>mt("#4b3a5c","#2c1a3c",Ct(0,.25,r)),n?5:9)}},Z_={out:.085,trunk:.0032,young:[7,7],H:[.26,.4,.58,.78,1],fork:.19,arms:[[.2,.5],[Math.PI+.2,.5],[Math.PI/2,.42],[-Math.PI/2,.42]],side:[0,0,.12,.2,.25],gap:.042,size:[.11,.14,.17,.18,.18],W:.28,bloom:.12,fruit:[0,0,0,.09,.15],bark:"#6d8a4a",shoot:"#7ea257",vein:"#a5c57e",leaf:["#33743a","#5b9f4b"],flower:["#f6f5ec",.016,"#c9c7a8"],hang:(i,t,e,n)=>{let s=.8+t()*.35,r=mt("#3f8a38","#5da844",t()*.7);hr(i,n?[[.012,.004],[.026*s,-.02],[.004,-.086*s]]:[[.003,.008],[.012,.001],[.0235*s,-.012],[.0235*s,-.032*s],[.017*s,-.068*s],[.004,-.086*s]],n?5:9,(a,o)=>on(r,.82+.18*Math.abs(Math.cos(o*1.5))),e)}},J_=(i,t,e,n)=>Fd(i,t,e,n,Bd),$_=(i,t,e,n)=>Fd(i,t,e,n,Z_),K_=()=>we("#4f8a64"),Ca=(i,t,e,n=.0055)=>i.tube([t,e],()=>n,K_,4),jc={tomato:(i,t)=>Ca(i,q(.016,-.02,0),q(.016,t?1.9:.5,0)),cucumber:i=>Ca(i,q(.1,-.05,.04),q(.1,1.95,-.43)),nasu:(i,t)=>{if(!t)return Ca(i,q(.018,-.02,0),q(.018,.34,0),.005);for(let[e,n]of Bd.arms){let s=q(Math.sin(n)*Math.cos(e),Math.cos(n),Math.sin(n)*Math.sin(e)),r=q(0,.27,0);Ca(i,r.clone().addScaledVector(s,-.27/s.y),r.clone().addScaledVector(s,1.34/s.y),.005)}},piman:(i,t)=>Ca(i,q(.018,-.02,0),q(.018,t?1.05:.34,0),.005)},Dn=(...i)=>i,fr={negi:{shape:U_,pitch:1,rows:Dn(0),step:()=>.05,bed:N_,lod:[2.6,8.5],k:14,far:(i,t,e,n,s)=>cr(i,t,{n:22,long:n,wide:.06,tall:jt([.165,.34,.42,.47,.52],e),w:jt([.006,.01,.014,.017,.019],e),lean:jt([.03,.06,.09,.11,.13],e),low:on(we("#4f8c66"),.5),high:["#477f55","#6b9c6b"]},s)},carrot:{shape:O_,pitch:.6,rows:Dn(-.05,.05),step:i=>jt([.025,.05,.1,.1,.1],i),bed:i=>Bn(.115,.27,jt([.085,.09,.115,.12,.115],i)),lod:[1.9,6],k:i=>jt([24,12,8,7,7],i),cover:3,far:(i,t,e,n,s)=>cr(i,t,{n:jt([16,20,26,32,34],e),long:n,wide:.05+jt([0,.06,.15,.27,.31],e),tall:jt([.02,.11,.21,.32,.36],e),w:jt([.004,.012,.018,.024,.026],e),lean:jt([.015,.05,.09,.13,.15],e),low:on(we("#4a8436"),.7),high:["#5f9448","#86b063"]},s)},onion:{shape:F_,pitch:1.5,rows:Dn(-.36,-.12,.12,.36),step:()=>.15,bed:()=>Bn(.5,.63,.1),film:.56,lod:[2.4,8],k:4,far:(i,t,e,n,s)=>cr(i,t,e===4?{n:26,long:n,wide:.26,tall:.2,w:.011,lean:.3,low:we("#8f8f52"),high:["#9aa85a","#c9bb74"]}:{n:14,long:n,wide:.05,tall:jt([.16,.22,.44,.62,0],e),w:jt([.004,.007,.011,.014,0],e),lean:jt([.05,.08,.13,.16,0],e),low:on(we("#4f8a48"),.55),high:["#548a48","#93ad6c"]},s)},hakusai:{shape:z_,pitch:.6,rows:Dn(0),step:()=>.42,bed:i=>Bn(.125,.275,i?.115:.1),lod:[3.6,10],k:2,cover:3},cabbage:{shape:B_,pitch:.6,rows:Dn(0),step:()=>.36,bed:i=>Bn(.125,.275,i?.115:.1),lod:[3.4,10],k:2,cover:3},broccoli:{shape:V_,pitch:.6,rows:Dn(0),step:()=>.4,bed:i=>Bn(.125,.275,i?.115:.1),lod:[3.4,10],k:2,cover:2},lettuce:{shape:k_,pitch:1.31,rows:Dn(-.3,0,.3),step:()=>.3,bed:()=>Bn(.4,.52,.1),film:.46,lod:[3,9],k:2},spinach:{shape:G_,pitch:1.43,rows:Dn(-.4,-.24,-.08,.08,.24,.4),step:i=>jt([.025,.04,.06,.06,.06],i),bed:()=>Bn(.47,.6,.055),lod:[2,5.5],k:i=>jt([24,16,10,10,10],i),cover:3,far:(i,t,e,n,s)=>cr(i,t,{n:jt([12,12,12,14,14],e),long:n,wide:.04+jt([0,.03,.06,.09,.11],e),tall:jt([.02,.06,.12,.18,.22],e),w:jt([.004,.018,.032,.045,.052],e),lean:jt([.01,.03,.05,.08,.09],e),low:on(we("#3f7d3c"),.7),high:["#4f8d47","#79b362"]},s)},daikon:{shape:H_,pitch:.6,rows:Dn(0),step:i=>jt([.09,.135,.27,.27,.27],i),bed:i=>Bn(.11,.26,jt([.1,.105,.125,.135,.135],i)),lod:[2.5,8],k:i=>i<2?4:2,cover:3},potato:{shape:W_,pitch:.7,rows:Dn(0),step:()=>.3,bed:i=>Bn(.07,.31,jt([.075,.09,.17,.21,.195],i)),lod:[3.4,9],k:2,cover:3},satoimo:{shape:X_,pitch:1,rows:Dn(0),step:()=>.45,bed:i=>Bn(.09,.4,jt([.07,.08,.16,.22,.21],i)),lod:[4.5,12],k:1,cover:3,wall:3,clear:.75},tomato:{shape:q_,clear:.68,pitch:1.75,rows:Dn(-.29,.29),step:()=>.49,bed:()=>Bn(.46,.58,.15),film:.53,lod:[3.2,9],k:1,wall:1,pole:jc.tomato,stay:!0,bar:i=>i?[[-.29,1.84],[.29,1.84]]:[]},cucumber:{shape:Y_,clear:.55,pitch:1.85,rows:Dn(-.43,.43),step:()=>.49,bed:()=>Bn(.5,.62,.15),film:.57,lod:[3.8,11],k:1,wall:0,pole:jc.cucumber,stay:!0,face:!0,bar:()=>[[0,1.92]],net:.4},nasu:{shape:J_,clear:.55,pitch:1.7,rows:Dn(0),step:()=>.6,bed:()=>Bn(.46,.58,.15),film:.53,lod:[3.2,9],k:1,wall:2,pole:jc.nasu,stay:!0,along:!0},piman:{shape:$_,clear:.55,pitch:1.35,rows:Dn(0),step:()=>.49,bed:()=>Bn(.32,.44,.15),film:.39,lod:[2.7,8],k:1,wall:3,pole:jc.piman,stay:!0}};var Jh=i=>[0,0,1,1,2,3,3,3,4,4,4,0][i-1],Q_=[["#d0bf98",.25],["#c6c096",.6],["#b4bd8c",.9],["#a9b886",.9],["#c4b283",.5]],$h=(i,t)=>typeof i=="function"?i(t):i,el=tn(64,51),Kh=tn(32,37),Qh=new WeakMap,kd=new WeakMap;function nl(i,t){let e=t.filter(n=>n!==i&&(n.some(([s,r])=>$e(i,s,r))||i.some(([s,r])=>$e(n,s,r))));e.length&&kd.set(i,e)}function jh(i,t,e=!1,n=Qh.get(i)?.flip){let s=t.join(),r=Qh.get(i);if(r?.key===s&&r.flip===n)return r;let a=sn(i),o=Se(Math.min(a.L,a.W)*.09,.35,1),c=t.length,l=a.W-o*2,h=a.L-(e?1.1:o)*2,u=c===1||l/c>=2,f=c>1?.3:0,p=kd.get(i)||[],m=(_,v)=>!p.some(M=>$e(M,_,v)||Sn(M,_,v)<.7),x=p.length&&u&&c>1?(()=>{let v=Array.from({length:Math.floor(l/.25)},(M,S)=>S).filter(M=>{let S=0;for(let b=-h/2;b<=h/2;b+=.5){let[y,w]=a.at(b,-l/2+(M+.5)*.25);$e(i,y,w)&&m(y,w)&&(S+=.5)}return S>h*.4});return t.map((M,S)=>{let b=v.slice(Math.round(S*v.length/c),Math.round((S+1)*v.length/c)),y=b.reduce((R,E)=>{let T=R.at(-1);return T&&E-T.at(-1)===1?T.push(E):R.push([E]),R},[]),w=y.sort((R,E)=>E.length-R.length)[0];return w?[-l/2+w[0]*.25,w.length*.25]:null})})():null,d=t.map((_,v)=>{let{pitch:M,film:S,rows:b}=fr[_],y=x?.[v]?.[1]??(u?l/c:l),w=u?h:h/c,R=S||Math.max(...b)+.12,E=Math.max(1,Math.floor((y-(u?f:0))/M+.12)),T=-h/2+(u?0:(n?c-1-v:v)*w)+(u?0:f),L=T+w-(u?0:f*2),P=(x?.[v]?.[0]??-l/2+(u?v*y:0))+(y-E*M)/2,A=Array.from({length:E},(N,O)=>{let F=P+(O+.5)*M,k=[],D=z=>[-R,0,R].every(G=>{let[K,V]=a.at(z,F+G);return $e(i,K,V)&&Sn(i,K,V)>o*.85&&m(K,V)}),U=null;for(let z=T;z<=L+.24;z+=.25){let G=z<=L&&D(z);G&&U===null&&(U=z),!G&&U!==null&&(z-.25-U>1.2&&k.push([U,z-.25]),U=null)}return U!==null&&L-U>1.2&&k.push([U,L]),{q:F,spans:k}});return{crop:_,pitch:M,lines:A,band:{p0:T,p1:L,q0:P,q1:P+E*M}}}),g={key:s,box:a,edge:o,beds:d,side:u,flip:n};return Qh.set(i,g),g}var j_=(i,[t,e])=>Ct(t-.12,t+.42,i)*Ct(e+.12,e-.42,i),tM=(i,t)=>(el(i*1.7+20,t*1.7+20)-.5)*.026+(el(i*.45,t*.45+9)-.5)*.02,dr=(i,t,e,n,s)=>Math.max(0,i(n)*j_(t,s)+tM(t,e+n)*Ct(0,.05,i(n)));function eM(i,t,{box:e,lines:n,pitch:s,bed:r,film:a,lift:o,long:c}){let l=Math.max(...[0,.1,.2,.3,.4,.5].map(m=>r(m*s))),h=[-.5,-.42,-.34,-.27,-.2,-.13,-.06,0,.06,.13,.2,.27,.34,.42,.5].map(m=>m*s),u=(m,x,d,g,_,v,M=()=>0)=>{let[S,b]=[g[0]-.15,g[1]+.15],y=Math.max(4,Math.ceil((b-S)/_)),w=[S,S+.2,S+.42,...Array.from({length:y-1},(T,L)=>Mt(S+.42,b-.42,(L+1)/y)),b-.42,b-.2,b],R=m.p.length/3,E=x.length;for(let T of w)for(let L of x){let P=dr(r,T,d,L,g),A=(dr(r,T,d,L+.02,g)-dr(r,T,d,L-.02,g))/.04,N=(dr(r,T+.06,d,L,g)-dr(r,T-.06,d,L,g))/.12,[O,F]=e.at(T,d+L),k=-N*e.u[0]-A*e.v[0],D=N*e.u[1]+A*e.v[1],U=Math.hypot(k,1,D);m.vertex(q(O,P+o+M(Math.abs(L)),-F),q(k/U,1/U,D/U),O*.42,-F*.42,v(P,T,d+L))}for(let T=0;T<w.length-1;T++)for(let L=0;L<E-1;L++){let P=R+T*E+L;m.i.push(P,P+E,P+1,P+1,P+E,P+E+1)}},f=(m,x,d)=>{let g=Mt(.8,1.04,Ct(0,l*.8,m))*(.92+el(x*2.3,d*2.3+30)*.16);return new pt(g,g*.99,g*.97)},p=(m,x,d)=>{let g=.8+el(x*5+7,d*9)*.4;return new pt(g,g,g)};for(let{q:m,spans:x}of n)for(let d of x){if(!a){u(i,c>3?h.filter((_,v)=>v%2===1||v===0||v===14||v===7):h,m,d,c,f);continue}let g=Math.min(c,.8);for(let _ of[-1,1])u(i,[s/2,Mt(a,s/2,.6),Mt(a,s/2,.25),a-.01,a-.05].map(v=>v*_).sort((v,M)=>v-M),m,d,g,f,v=>v<a-.03?-.03:.006);u(t,[-1,-.93,-.8,-.55,-.25,0,.25,.55,.8,.93,1].map(_=>_*a),m,d,g,p,_=>_>a*.97?-.02:.002)}}function nM(i,t,e,n,s){let r=new me,a=new me,o=Le(s);i(r,Le(5),t,2);let c=[],l=[],h=new pt(0,0,0),u=new pt(0,0,0),f=0,p=0;for(let g=0;g<r.p.length;g+=3)c.push(r.p[g+1]),l.push(Math.hypot(r.p[g],r.p[g+2]));let m=(g,_)=>[...g].sort((v,M)=>v-M)[Math.floor((g.length-1)*_)],x=m(c,.93),d=m(l,.88);return c.forEach((g,_)=>{let v=new pt(r.c[_*3],r.c[_*3+1],r.c[_*3+2]);g>x*.45?(u.add(v),f++):(h.add(v),p++)}),u.multiplyScalar(1/Math.max(1,f)),h.multiplyScalar(.7/Math.max(1,p)),cr(a,o,{n,long:e,wide:d*1.25,tall:x,w:Math.max(.02,d*.42),lean:d*.35,low:p?h:u.clone().multiplyScalar(.6),high:[u.clone().multiplyScalar(.9),u.clone().multiplyScalar(1.12)]}),a.done()}function zd(i,t,e,n,s,r){let a=new me,o=Le(r);for(let c=0;c<n;c++){let l=a.p.length;i(a,o,t,e);for(let h=l;h<a.p.length;h+=3)a.p[h]+=(c-(n-1)/2)*s}return a.done()}function iM(i,t,{box:e,edge:n},s,{stage:r,state:a,kit:o,light:c,focus:l,lift:h,group:u,cold:f,seed:p}){let m=fr[s.crop],x=r===5,d=x?0:r,{band:g,pitch:_,lines:v}=s,M=m.bed(d),S=$h(m.step,d),b=Le(p),y=!x||!!a.ready,w=x?a.mulch&&(m.film||_*.36):m.film||a.mulch&&_*.36,R=x&&!a.ready&&!!a.tilled,E=o.earth("#"+(a.dry?mt("#9a8d7e","#e4dac8",.9):a.wet?mt("#9a8d7e","#62564b",.6):new pt("#9a8d7e")).getHexString()),T=D=>u.push(new $i(i,t,e,{band:g,margin:n*.6,...D})),L=new pt,P=(D,U,z,G,K,V=0)=>{let H=.88+fe(D,U,7)*.18+(Kh(G*.21+50,K*.21+50)-.5)*.16;L.setRGB(H*(1+V*.1),H,H*(1-V*.06)),z.c=L},A=v.reduce((D,U)=>D+U.spans.reduce((z,[G,K])=>z+K-G,0),0),N=m.rows.length,O=(D,U,z)=>v[D]?.spans.find(([G,K])=>U>G+z&&U<K-z);if(y){let D=new me,U=new me;eM(D,U,{box:e,lines:v,pitch:_,bed:M,film:w,lift:h,long:Math.max(l?.9:3.2,A*30/9e4)});let z=new de(D.done(),new Re({map:o.soil(0,E).map,color:E,vertexColors:!0,side:be}));if(z.receiveShadow=!0,z.castShadow=!0,i.add(z),w){let G=new de(U.done(),new In({color:"#2b2d30",vertexColors:!0,specular:"#2c3033",shininess:11,side:be}));G.receiveShadow=!0,i.add(G)}}else R&&ar(T,{map:o.soil(0,E).map,color:E,litter:o.grass,lift:h,seed:p,size:.55});let F=(D,U)=>{let z=Math.floor((U-g.q0)/_),G=v[z];return G&&y?dr(M,D,G.q,U-G.q,G.spans.find(([K,V])=>D>K-.2&&D<V+.2)||[1e9,1e9])+h:h},k=(D,U)=>w&&y&&Math.abs(U-g.q0-(Math.floor((U-g.q0)/_)+.5)*_)<w+.03;if(l&&!R){let D=o.soil(0,E).map,U=new Re({map:D,vertexColors:!0,side:be}),z=(K,V)=>(H,nt,at,Y,tt)=>{let[it,et]=e.to(Y,tt);if(fe(H,nt,4)>V||k(it,et))return!1;at.s=K*(.4+fe(H,nt,5)*.9),at.t=at.s*(.55+fe(H,nt,6)*.4);let gt=1+fe(H,nt,7)*.2;L.set(E).multiplyScalar(gt),at.c=L},G=[1,2,3].map(K=>Vh(K*7+1));T({dp:.13,dq:.13,jitter:1,seed:p+31,put:z(.013,.8),y:F,tiers:[{shapes:G,material:U,from:0,to:4.2}]}),T({dp:.36,dq:.36,jitter:1,seed:p+35,put:z(.024,.45),y:F,tiers:[{shapes:G,material:U,from:0,to:11}]}),y||T({dp:.55,dq:.55,jitter:1,seed:p+39,put:(K,V,H,nt,at)=>{if(fe(K,V,4)>.22)return!1;P(K,V,H,nt,at),L.multiplyScalar(.62)},y:F,tiers:[{shapes:[1,2].map(K=>sr(K*5,!1)),material:o.grass,from:0,to:10}]})}if(!x){let D=a.reaped&&!m.stay&&d===4?.55:2,U=(dt,ut,lt,ht,xt)=>{a.sick&&fe(dt,ut,9)<Ct(.36,.54,Kh(ht*.36+20,xt*.36+20))?(L.multiply(new pt(1.45,.78,.4)),lt.t*=.78):a.dry&&(L.multiply(new pt(1.18,1.02,.74)),lt.t*=.84)},z=(dt,ut=.02)=>(lt,ht,xt,Ut,Rt)=>{let Pt=Math.floor(ht/N),Tt=g.p0+(lt+.5)*S*dt;if(!O(Pt,Tt,.32)||dt===1&&fe(lt,ht,4)<ut||(Pt+(Tt-g.p0)/(g.p1-g.p0))/v.length>D)return!1;let qt=dt===1?lt:lt*dt,W=.9+fe(qt,ht,5)*.18;xt.s=dt>4?1:W,xt.t=dt>4?.94+fe(lt,ht,5)*.12:W*(.95+fe(qt,ht,6)*.1),P(lt,ht,xt,Ut,Rt,fe(lt,ht,8)-.5),U(lt,ht,xt,Ut,Rt)},G=m.face?(dt,ut)=>ut%N?Math.PI:0:m.along?(dt,ut)=>fe(dt,ut,p+3)<.5?Math.PI:0:null,[K,V]=m.lod,H=$h(m.k,d),nt={dq:_,rows:m.rows,seed:p,y:F,soft:.36},at=_>1?.03:.02,Y=(dt,ut)=>Array.from({length:ut},(lt,ht)=>zd(m.shape,d,dt,1,S,p*3+ht*17+dt*7));l&&T({...nt,dp:S,jitter:.22,wide:at,put:z(1),tiers:[{shapes:Y(0,d?4:3),material:o.grass,from:m.clear||0,to:K,aim:G,plain:!0},{shapes:Y(1,3),material:o.grass,from:K,to:V,aim:G,plain:!0}]});let tt=()=>0,it=l?m.far?25:21:12,et=(dt,ut)=>[1,2,3].map(lt=>{let ht=new me;return m.far(ht,Le(lt*31),d,S*dt*1.12,ut),ht.done()}),gt=m.far?et(H,1):[1,2,3].map(dt=>zd(m.shape,d,2,H,S,dt*31));if(T({...nt,dp:S*H,jitter:H>1?.05:.22,wide:at,put:z(H),cast:!0,tiers:[{shapes:gt,material:o.grass,from:l?V*.93:0,to:it,aim:H>1?tt:G,plain:!0}]}),m.far)T({...nt,dp:S*H*3,jitter:.05,wide:at,put:z(H*3),tiers:[{shapes:et(H*3,1.7),material:o.grass,from:it,to:1/0,aim:tt,plain:!0}]});else{let dt=Math.max(1,Math.round(1.3/S)),ut=Math.ceil(12*Math.max(1,$h(fr[s.crop].wall!==void 0?1.6:1,d)));T({...nt,dp:S*dt,jitter:.05,wide:at,put:z(dt),tiers:[{shapes:[1,2,3].map(lt=>nM(m.shape,d,S*dt*1.1,ut,lt*41)),material:o.grass,from:it,to:1/0,aim:tt,plain:!0}]})}if(m.pole){let dt=Rt=>{let Pt=new me;if(m.pole(Pt,d),Rt)for(let Tt=0;Tt<Pt.p.length;Tt+=3)for(let Ht of[0,2])Pt.p[Tt+Ht]+=Pt.n[Tt+Ht]*.004;return Pt.done()};T({...nt,dp:S,jitter:.22,wide:at,put:(Rt,Pt,Tt)=>{let Ht=g.p0+(Rt+.5)*S;if(!O(Math.floor(Pt/N),Ht,.32))return!1;Tt.c=ys},cast:!0,tiers:[{shapes:[dt(!1)],material:o.plain,from:l?0:1/0,to:l?9:1/0,aim:G},{shapes:[dt(!0)],material:o.plain,from:l?9:0,to:1/0,aim:G}]});let lt=m.bar?.(d)||[],ht=new me,xt=[],Ut=M(0);for(let{q:Rt,spans:Pt}of v)for(let[Tt,Ht]of Pt){let qt=(W,he,Yt)=>{let[ne,wt]=e.at(W,Rt+he);return q(ne,Yt+Ut+h,-wt)};for(let[W,he]of lt)ht.tube(Array.from({length:Math.ceil((Ht-Tt)/6)+1},(Yt,ne)=>qt(Mt(Tt+.4,Ht-.4,ne/Math.ceil((Ht-Tt)/6)),W,he)),()=>.0075,mt("#4f8a64","#4f8a64",0),5);if(m.net)for(let W of[-1,1]){let he=(ne,wt)=>qt(ne,W*(.43-wt*.44),wt*1.9),Yt=(ne,wt)=>xt.push(ne.x,ne.y,ne.z,wt.x,wt.y,wt.z);for(let ne=1;ne<=8;ne++)Yt(he(Tt+.4,ne/8.2),he(Ht-.4,ne/8.2));for(let ne=Tt+.4;ne<Ht-.4;ne+=.24)Yt(he(ne,.03),he(ne,1))}}if(lt.length){let Rt=new de(ht.done(),o.plain);Rt.castShadow=!0,i.add(Rt)}if(xt.length){let Rt=new Je;Rt.setAttribute("position",new He(new Float32Array(xt),3)),i.add(new oi(Rt,new Kn({color:"#e8efe6",transparent:!0,opacity:.34})))}}}if(a.wet){let D=Sa(o,c,"#7d6a52",1),U=y?.028:.012,z=(G,K,V,H)=>{let at=b()*9,Y=Array.from({length:26},(tt,it)=>{let et=it/26*Dt,gt=1+.16*Math.sin(et*2+at)+.1*Math.sin(et*3+at*2)+.05*Math.sin(et*7+at);return e.at(G+Math.cos(et)*gt*V,K+Math.sin(et)*gt*H)});Y.every(([tt,it])=>$e(t,tt,it))&&i.add(ba(Y,U+h+b()*6e-4,D))};if(y)for(let G=0;G<=v.length;G++){let K=v[Math.min(G,v.length-1)];for(let[V,H]of K.spans)for(let nt=V+b()*3;nt<H;nt+=2.5+b()*6){let at=1+b()*2.2;nt+at<H&&z(nt+at*.5,g.q0+G*_,at,_*.32)}}else for(let G=0;G<(g.p1-g.p0)*(g.q1-g.q0)*.05;G++){let K=.5+b()*b()*2.2;z(Mt(g.p0,g.p1,b()),Mt(g.q0,g.q1,b()),K*1.5,K*.8)}}if(a.weedy){let D=(K,V)=>Ct(.28,.62,Kh(K*.33+10,V*.33+10)),U=f?.2:[.24,.34,.44,.5,.5,.4][r],z=f?["#7f9450","#b9b272"]:["#5a8a3c","#a3c468"],G=(K,V)=>(H,nt,at,Y,tt)=>{let[it,et]=e.to(Y,tt),gt=D(Y,tt);if(fe(H,nt,4)>K*(.45+gt*.85)||k(it,et))return!1;at.s=V*(.6+fe(H,nt,5)*.5),at.t=at.s*(.65+fe(H,nt,6)*.6)*(.8+gt*.4),L.copy(mt(z[0],z[1],fe(H,nt,7))),at.c=L};T({dp:.34,dq:.34,jitter:1,seed:p+61,put:G(.95,U),y:F,tiers:[{shapes:[o.weed],material:o.grass,from:.3,to:6},{shapes:[o.weedFar],material:o.grass,from:6,to:17}]}),T({dp:.75,dq:.75,jitter:1,seed:p+65,put:G(1.1,U*1.5),y:F,tiers:[{shapes:[o.weedFar],material:o.grass,from:17,to:45}]}),l&&T({dp:.15,dq:.15,jitter:1,seed:p+71,put:G(.8,.12),y:F,tiers:[{shapes:[o.tuft],material:o.grass,from:0,to:6}]})}}function Pa(i,t,{parts:e,kit:n,light:s,month:r,focus:a,own:o,house:c=!1}){let l=jh(t,e.map(M=>M.crop),c),{box:h}=l,u=[],f=Le(41+Math.round(h.L*10)),p=r<3||r===12,m=a?0:-.008,x=e[0].state||{},d=x.dry,g=x.wet,_="#"+(d?mt("#9a8d7e","#e4dac8",.9):g?mt("#9a8d7e","#62564b",.6):new pt("#998c7d")).getHexString();if(i.add(fn(t,m-.002,n.soil(c?0:.1,_),.42)),e.forEach((M,S)=>iM(i,t,l,l.beds[S],{stage:M.stage,state:{...M.state},kit:n,light:s,focus:a,lift:m,group:u,cold:p,seed:101+S*400})),c&&o)Qc(i,t,"house",{...o,floor:!1},n);else if(c)Xc(i,t,"house",{...n,film:new Gn({color:"#f1f4f0",side:be,transparent:!0,opacity:.52,depthWrite:!1})});else{let M=new Fe(i,n.tuft,n.grass,{to:8}),S=new Fe(i,n.tuft,n.grass,{from:8,to:a?55:1/0}),[b,y]=p?["#93905e","#bdae80"]:r>9?["#7f8a54","#b2ab72"]:["#648a4a","#9db873"],w=(p?.09:.14)*(x.weedy?2:1),R=(E,T)=>t.forEach(([L,P],A)=>{let[N,O]=t[(A+1)%t.length],F=Math.hypot(N-L,O-P)||1,k=Ln(t)>0?1:-1;for(let D=0;D<F*E;D++){let U=f(),z=-.45+(f()+f())*.42,G=Mt(L,N,U)-(O-P)/F*z*k,K=Mt(P,O,U)+(N-L)/F*z*k;T(G,-K)}});a&&R(30,(E,T)=>M.add(Ue(E,m-.01,T,0,f()*Dt,0,w*(.6+f()*.8),w*(.5+f()*.9)),mt(b,y,f()))),R(a?9:4,(E,T)=>S.add(Ue(E,m-.01,T,0,f()*Dt,0,w*2*(.7+f()*.6),w*(.7+f()*.7)),mt(b,y,f()))),u.push(M,S)}u.forEach(M=>M.ready());let v=Math.max(...e.map((M,S)=>M.stage===5&&!M.state?.ready?0:fr[M.crop].bed(M.stage===5?0:M.stage)(l.beds[S].pitch/2)));return{group:u,low:v}}function sM(i,t,e){let n=i.L/2-.6,s=Math.max(1,Math.round(n*2/5)),r=[...t].sort((p,m)=>p-m).reduce((p,m)=>p.length&&m-p.at(-1)<1.2?p:[...p,m],[]),a=(p,m)=>{p&&m&&(p.links.push(m),m.links.push(p))},o=r.map(p=>Array.from({length:s+1},(m,x)=>{let[d,g]=i.at(Mt(-n,n,x/s),p);return{x:d,z:-g,y:0,within:x>0&&x<s,links:[],off:e(d,g)}}));o.forEach((p,m)=>p.forEach((x,d)=>{a(x,p[d+1]),(d===0||d===s)&&a(x,o[m+1]?.[d])}));let c=o.flatMap(p=>[p[0],p[s]]),l=Math.abs,[h,u]=i.at(0,0),f=p=>({spot:c.map(x=>[x,(x.x-h)*p[0]+(-x.z-u)*p[1],l((x.x-h)*p[1]-(-x.z-u)*p[0])]).filter(x=>x[1]<0).sort((x,d)=>x[2]-d[2])[0][0],yaw:Math.atan2(-p[0],p[1])+.05});return{box:i,spots:o.flat(),start:f}}function Vd({crop:i,parts:t,months:e,field:{house:n=!1}={}}){let s=t||[{crop:i}],r=s.some(o=>fr[o.crop].wall!==void 0),a=(o,c,l,h)=>t?{crop:o.crop,stage:h?o.now:o.steps[c],state:h?{...o.state,...l}:{}}:{crop:i,stage:c,state:l};return{months:e,airs:e.map(Jh),air:Jh,land:e.map(o=>Q_[Jh(o)]),grow:(o,c,{stage:l,state:h,now:u=!1,...f})=>Pa(o,c,{...f,house:n,parts:s.map(p=>a(p,l,h,u))}),stands(o,c){let{box:l,beds:h,side:u}=jh(o,s.map(x=>x.crop),n),f=h.flatMap(x=>x.lines.map((d,g)=>g?d.q-x.pitch/2:null)).filter(x=>x!==null);h.slice(1).forEach((x,d)=>{x.band.q0>=h[d].band.q1-.01&&f.push((x.band.q0+h[d].band.q1)/2)});let p=n?sM(l,f.length?f:[h[0].band.q1+.05],c):Yc(o,c,{lanes:f,across:!r,every:t?4:7});return{...p,start:x=>{let d=p.start(x);return u||jh(o,s.map(g=>g.crop),n,l.to(d.spot.x,-d.spot.z)[0]>0),d},pitch:()=>r?-.12:-.24}}}}var Wd=8,tu=34,Xd=tn(32,37),il=i=>[0,0,1,1,2,3,3,3,4,4,4,0][i-1],rM=[["#d0bf98",.25],["#c6c096",.6],["#b4bd8c",.9],["#a9b886",.9],["#c4b283",.5]],aM=i=>i===5?0:i===6||i===7?1:i===8?2:i===9?3:5,oM=i=>sn(i).at(0,0);function Hd(i){let t=i.filter(o=>o.walk!==!1).map(o=>({...o,line:o.line.map(c=>[...c])})),e=t.map(()=>[]),n=[],s=(o,[c,l])=>{let h={d:1/0};return o.slice(1).forEach(([u,f],p)=>{let[m,x]=o[p],d=u-m,g=f-x,_=Se(((c-m)*d+(l-x)*g)/(d*d+g*g||1),0,1),v=Math.hypot(c-m-d*_,l-x-g*_);v<h.d&&(h={d:v,k:p,t:_,p:[m+d*_,x+g*_]})}),h};t.forEach((o,c)=>{for(let l of[0,o.line.length-1]){let[h,u]=t.map((f,p)=>[p,p===c?{d:1/0}:s(f.line,o.line[l])]).sort((f,p)=>f[1].d-p[1].d)[0]||[0,{d:1/0}];u.d<Math.max(4,(t[h]?.wide||0)/2+2)&&(o.line[l]=u.p,e[h].push(u.p),(l===0||l===o.line.length-1)&&e[c].push(u.p))}}),t.forEach((o,c)=>t.slice(c+1).forEach((l,h)=>{o.line.slice(1).forEach((u,f)=>l.line.slice(1).forEach((p,m)=>{let x=o.line[f],d=l.line[m],g=u[0]-x[0],_=u[1]-x[1],v=p[0]-d[0],M=p[1]-d[1],S=g*M-_*v;if(Math.abs(S)<1e-9)return;let b=((d[0]-x[0])*M-(d[1]-x[1])*v)/S,y=((d[0]-x[0])*_-(d[1]-x[1])*g)/S;if(b>=0&&b<=1&&y>=0&&y<=1){let w=[x[0]+g*b,x[1]+_*b];e[c].push(w),e[c+1+h].push(w)}}))}));let r=([o,c],l)=>{let h=n.find(u=>Math.hypot(u.x-o,u.z+c)<1.3);return h||n.push(h={x:o,z:-c,y:0,within:!1,links:[]}),l==="yard"&&(h.yard=!0),h},a=(o,c)=>{o!==c&&!o.links.includes(c)&&(o.links.push(c),c.links.push(o))};return t.forEach(({line:o,kind:c},l)=>{let h=[0];o.slice(1).forEach((x,d)=>h.push(h[d]+Math.hypot(x[0]-o[d][0],x[1]-o[d][1])));let u=h.at(-1),f=x=>{let d=Math.max(0,Math.min(o.length-2,h.findIndex(_=>_>=x-1e-9)-1)),g=Se((x-h[d])/(h[d+1]-h[d]||1),0,1);return[Mt(o[d][0],o[d+1][0],g),Mt(o[d][1],o[d+1][1],g)]},p=[0,u,...e[l].map(x=>{let d=s(o,x);return h[d.k]+(h[d.k+1]-h[d.k])*d.t})].sort((x,d)=>x-d).filter((x,d,g)=>!d||x-g[d-1]>1.3);u-p.at(-1)>0&&p.length>1&&u-p.at(-1)<=1.3&&(p[p.length-1]=u);let m=r(f(p[0]),c);p.slice(1).forEach((x,d)=>{let g=p[d],_=Math.max(1,Math.round((x-g)/Wd));for(let v=1;v<=_;v++){let M=r(f(Mt(g,x,v/_)),c);a(m,M),m=M}})}),n}function cM(i){let t=[];for(;;){let e=new Set([i[0]]),n=[i[0]];for(;n.length;)for(let u of n.pop().links)e.has(u)||(e.add(u),n.push(u));let s=i.filter(u=>!e.has(u));if(!s.length)return t;let r=null;for(let u of e)for(let f of s){let p=Math.hypot(u.x-f.x,u.z-f.z);(!r||p<r.d)&&(r={d:p,a:u,b:f})}let{a,b:o,d:c}=r,l=Math.max(1,Math.round(c/Wd)),h=a;for(let u=1;u<=l;u++){let f=u===l?o:{x:Mt(a.x,o.x,u/l),z:Mt(a.z,o.z,u/l),y:0,within:!1,links:[]};u<l&&i.push(f),h.links.push(f),f.links.push(h),h=f}t.push({kind:"path",wide:1.6,line:[[a.x,-a.z],[o.x,-o.z]]})}}var lM=i=>i.map(t=>{let e=rr(t,-1.7);return{kind:"path",wide:1.6,line:[...e,e[0]]}}),hM={path:[[-.62,"#a9ad80"],[-.46,"#b3ae87"],[-.36,"#cfc0a0"],[-.18,"#cdbd9c"],[-.08,"#b2ae84"],[.08,"#b2ae84"],[.18,"#cdbd9c"],[.36,"#cfc0a0"],[.46,"#b3ae87"],[.62,"#a9ad80"]],yard:[[-.62,"#b9b08e"],[-.44,"#c9bda2"],[-.2,"#cdc3ab"],[.2,"#cdc3ab"],[.44,"#c9bda2"],[.62,"#b9b08e"]],road:[[-.5,"#8e979e"],[-.2,"#949da3"],[.2,"#949da3"],[.5,"#8e979e"]],side:[[-.5,"#b3b8bb"],[.5,"#b3b8bb"]]},uM={path:-.024,yard:-.021,road:-.017,side:-.012};function fM(i){let t=i.length,e=n=>{let[s,r]=i[n],[a,o]=i[n+1],c=Math.hypot(a-s,o-r)||1;return[-(o-r)/c,(a-s)/c]};return i.map((n,s)=>{let r=e(Math.max(0,s-1)),a=e(Math.min(t-2,s)),o=Math.max(.5,1+r[0]*a[0]+r[1]*a[1]);return[(r[0]+a[0])/o,(r[1]+a[1])/o]})}var dM=i=>i.flatMap((t,e)=>{let n=i[e+1];if(!n)return[t];let s=Math.max(1,Math.ceil(Math.hypot(n[0]-t[0],n[1]-t[1])/3));return Array.from({length:s},(r,a)=>[Mt(t[0],n[0],a/s),Mt(t[1],n[1],a/s)])});function pM(i,t,e,n){let s=new me,r=new me,a=new me,o=q(0,1,0),c=new pt("#eceeea"),l=(f,p,m,x,d,g)=>{let _=f.p.length/3,v=x.length;p.forEach(([M,S],b)=>x.forEach(([y,w])=>{let R=M+m[b][0]*y,E=S+m[b][1]*y,T=.94+(Xd(R*.7+30,E*.7+30)-.5)*.2;f.vertex(q(R,d,-E),o,R*g,-E*g,w.clone().multiplyScalar(T))}));for(let M=0;M<p.length-1;M++)for(let S=0;S<v-1;S++){let b=_+M*v+S;f.i.push(b,b+v,b+1,b+1,b+v,b+v+1)}};t.forEach(({kind:f,wide:p,line:m},x)=>{if(f==="foot")return;if(f==="cross"){let[[S,b],[y,w]]=[m[0],m.at(-1)],R=Math.hypot(y-S,w-b),E=[(y-S)/R,(w-b)/R];for(let T=.6;T<R-.6;T+=.9)l(a,[[S+E[0]*T,b+E[1]*T],[S+E[0]*(T+.45),b+E[1]*(T+.45)]],[[-E[1],E[0]],[-E[1],E[0]]],[[-p/2,c],[p/2,c]],-.006,1);return}let d=dM(m),g=fM(d),_=uM[f]+x*2e-5,v=S=>/^#[ab][39a]/.test("#"+S.getHexString()),M=S=>{let b=f==="path"?S.clone().lerp(n,v(S)?.45:.06):S;return f==="path"||f==="yard"?new pt(e.earth("#"+b.getHexString(),f==="path"&&v(S)?.8:.28)):b};if(l(f==="road"||f==="side"?r:s,d,g,hM[f].map(([S,b])=>[S*p,M(new pt(b))]),_,.42),f==="road"){for(let S of p>5?[-1,1]:[])l(a,d,g,[[S*(p/2-.55)-.07,c],[S*(p/2-.55)+.07,c]].sort((b,y)=>b[0]-y[0]),-.0075,1);if(p>8)for(let S=0;S+1<d.length;S+=2)l(a,d.slice(S,S+2),g.slice(S,S+2),[[-.07,c],[.07,c]],-.0075,1)}});let h=e.soil(0,"#fff").map,u=(f,p,m)=>{if(!f.i.length)return;let x=new de(f.done(),new Re({vertexColors:!0,side:be,polygonOffset:!0,polygonOffsetFactor:-m,polygonOffsetUnits:-m,...p}));x.receiveShadow=!0,x.renderOrder=m,i.add(x)};u(s,{map:h},1),u(r,{map:h},2),u(a,{},3)}function mM(i,t,e,n,s){let r=n<3||n===12,[a,o]=r?["#8d8e6c","#b9b093"]:n>9?["#7f8a54","#b2ab72"]:["#5f8a45","#9db873"],c=r?.13:.2,l=Le(77),h=new Fe(i,e.tuft,e.grass,{to:13}),u=new Fe(i,e.tuft,e.grass,{from:13,to:60}),f=t.flatMap((g,_)=>g.line.slice(1).map((v,M)=>({k:_,a:g.line[M],b:v,half:g.wide/2-.25}))),p=g=>[0,1].flatMap(_=>[Math.min(...g.map(v=>v[_])),Math.max(...g.map(v=>v[_]))]),m=(g,_,v)=>g[0]<_[1]+v&&g[1]>_[0]-v&&g[2]<_[3]+v&&g[3]>_[2]-v,x=s.map(g=>({q:g,s:p(g)}));f.forEach(g=>g.s=p([g.a,g.b]));let d=(g,_,v,M)=>v.every(({a:S,b,half:y})=>{let w=b[0]-S[0],R=b[1]-S[1],E=Se(((g-S[0])*w+(_-S[1])*R)/(w*w+R*R||1),0,1);return Math.hypot(g-S[0]-w*E,_-S[1]-R*E)>y})&&!M.some(({q:S})=>$e(S,g,_));return t.forEach(({kind:g,wide:_,line:v},M)=>{if(g==="foot"||g==="cross"||g==="road"&&_>8)return;let S=g==="path";v.slice(1).forEach((b,y)=>{let w=v[y],R=Math.hypot(b[0]-w[0],b[1]-w[1]),E=[-(b[1]-w[1])/R,(b[0]-w[0])/R],T=p([w,b]),L=f.filter(A=>A.k!==M&&m(A.s,T,_+A.half)),P=x.filter(A=>m(A.s,T,_));for(let A=0;A<R*(S?15:9);A++){let N=l(),O=S&&l()<.22,F=O?(l()-.5)*_*.2:(l()<.5?-1:1)*_*(.44+l()*l()*.34),k=Mt(w[0],b[0],N)+E[0]*F,D=Mt(w[1],b[1],N)+E[1]*F;if(!d(k,D,L,P))continue;let U=c*(O?.42:.55+l()*.9),z=mt(a,o,l());h.add(Ue(k,-.03,-D,0,l()*Dt,0,U*1.1,U),z),A%4===0&&u.add(Ue(k,-.03,-D,0,l()*Dt,0,U*2.6,U*1.1),z)}})}),[h.ready(),u.ready()]}function gM(i,t,{kit:e,month:n,rest:s,focus:r,state:a}){let o=sn(t),c=[],l=n<3||n===12,h=s?["#bdb98d",.75]:["#a8997f",0];i.add(fn(t,-.01,e.soil(h[1],h[0]),.35));let u=p=>c.push(new $i(i,t,o,{margin:.3,...p})),f=new pt;if(!s&&r&&ar(u,{map:e.soil(0,h[0]).map,color:e.earth(h[0]),litter:e.grass,lift:-.01,size:.5}),s||a?.weedy){let p=l?.42:.66,[m,x]=l?["#8f9258","#c6b581"]:n>9?["#7d8a4e","#c2b072"]:["#5c8c40","#a3c06a"],d=(g,_)=>(v,M,S,b,y)=>{let w=Ct(.25,.7,Xd(b*.3+10,y*.3+10));if(fe(v,M,4)>g*(.3+w*.8))return!1;S.s=p*_*(.55+fe(v,M,5)*.5),S.t=S.s*(.45+w*.5)*(.7+fe(v,M,6)*.5),f.copy(mt(m,x,fe(v,M,7))),S.c=f};r&&u({dp:.5,dq:.5,jitter:1,seed:61,put:d(.85,1),tiers:[{shapes:[e.weed],material:e.grass,from:0,to:7},{shapes:[e.weedFar],material:e.grass,from:7,to:20}]}),u({dp:1.1,dq:1.1,jitter:1,seed:65,put:d(1,1.7),tiers:[{shapes:[e.weedFar],material:e.grass,from:r?20:0,to:110}]})}return c.forEach(p=>p.ready()),c}function qd({site:i,houses:t,fields:e}){let n=i.roads.filter(d=>d.line.length>1),s=n.some(d=>d.walk!==!1)?Hd(n):[];if(s.length||(n=lM(i.rings),s=Hd(n)),!s.length)throw Error("\u6B69\u3051\u308B\u9053\u304C\u3042\u308A\u307E\u305B\u3093");n=[...n,...cM(s)];let r=s.map(d=>d.x),a=s.map(d=>-d.z),o=[Math.min(...r),Math.min(...a)],c=[Math.max(...r),Math.max(...a)],l={L:c[0]-o[0],W:c[1]-o[1],at:()=>[(o[0]+c[0])/2,(o[1]+c[1])/2]},h=[4,6,8,10,1],u=t.map(d=>d.ring);i.plots.forEach(d=>nl(d.ring,u));let f=new Map([...t,...i.plots].flatMap(d=>{let g=d.look?.ends?.find(_=>_.gap);return g?[[d.ring,g.to*Math.PI/180]]:[]}));function p(d){let[g,_]=oM(d),v=(P,A,N,O)=>{let F=(k,D,U)=>(D[0]-k[0])*(U[1]-k[1])-(D[1]-k[1])*(U[0]-k[0]);return F(P,A,N)*F(P,A,O)<0&&F(N,O,P)*F(N,O,A)<0},M=P=>u.some(A=>A!==d&&!$e(A,g,_)&&A.some((N,O)=>v([P.x,-P.z],[g,_],N,A[(O+1)%A.length]))),S=s.map(P=>({s:P,gap:$e(d,P.x,-P.z)?0:Sn(d,P.x,-P.z),far:Math.hypot(P.x-g,-P.z-_)})),b=Math.min(...S.map(P=>P.gap)),y=f.get(d),w=P=>{let A=Math.atan2(P.x-g,-P.z-_)-y;return Math.abs(Math.atan2(Math.sin(A),Math.cos(A)))};if(y!==void 0){let P=S.map(A=>({...A,off:w(A.s)})).filter(A=>A.gap<16&&A.off<.6).sort((A,N)=>Math.abs(A.gap-4)+A.off*9-Math.abs(N.gap-4)-N.off*9)[0];if(P)return{spot:P.s,yaw:Math.atan2(-(g-P.s.x),_+P.s.z)}}let R=S.filter(P=>P.gap<b+(u.includes(d)?20:9)).map(P=>({...P,cost:(u.includes(d)?Math.abs(P.gap-7)*1.5+(P.s.yard?0:8)+(-P.s.z>_?5:0):P.gap*1.5+P.far*.6)+(M(P.s)?14:0)})).sort((P,A)=>P.cost-A.cost)[0],E=(P,A)=>Math.atan2(-(P-R.s.x),-(A-R.s.z)),T=E(g,-_),L=R.s.links.map(P=>{let A=E(P.x,P.z)-T;return Math.atan2(Math.sin(A),Math.cos(A))}).sort((P,A)=>Math.abs(P)-Math.abs(A))[0]||0;return{spot:R.s,yaw:T+(u.includes(d)?0:Se(L,-.62,.62))}}function m(d,g,_=1/0){let v=new Map([[d,{d:0,by:null}]]),M=new Set([d]),S=new Set;for(;M.size;){let b=null;for(let y of M)(!b||v.get(y).d<v.get(b).d)&&(b=y);if(M.delete(b),S.add(b),b===g){let y=[];for(let w=b;w;w=v.get(w).by)y.unshift(w);return y}for(let y of b.links){let w=v.get(b).d+Math.hypot(y.x-b.x,y.z-b.z);S.has(y)||w>_||v.has(y)&&v.get(y).d<=w||(v.set(y,{d:w,by:b}),M.add(y))}}return g?null:v}function x(d,g,{kit:_,light:v,month:M,now:S}){let b=new Set(Object.values(_)),y=new ai,w=new Mi,R=new Pe,E=i.plots.map(D=>{let U=sn(D.ring),[z,G]=U.at(0,0);return{p:D,b:U,x:z,y:G,r:Math.hypot(U.L,U.W)/2+1,full:!1,rough:!1,group:[],holder:null,last:null}}),T=(D,U)=>$e(D.p.ring,U.x,-U.z)?0:Sn(D.p.ring,U.x,-U.z),L=(D,U)=>Math.min(...U.map(z=>T(D,z))),P=D=>{D.holder&&(D.holder.traverse(U=>{U.isInstancedMesh&&U.dispose(),U.geometry&&!b.has(U.geometry)&&!Object.values(_).includes(U.geometry)&&U.geometry.dispose()}),d.remove(D.holder))};function A(D,U,z=!1){let{p:G}=D,K=new hn,V=S?G.state||{}:{},H=U?[{x:D.x,z:-D.y,y:0,within:!0}]:null,nt={kit:_,light:v,month:M,focus:H,own:G.look};P(D),z?(K.add(fn(G.ring,-.01,_.soil(G.rest?.75:.15,G.rest?"#bdb98d":"#c4b192"),.35)),D.group=[]):G.crop==="kiwi"?D.group=ya(K,G.ring,{...nt,stage:S?G.now:Ma(M),state:S?V:{pruned:!0}}).group:G.crop==="rice"?D.group=Ta(K,G.ring,{...nt,stage:S?G.now:aM(M),state:V}).group:G.parts?D.group=Pa(K,G.ring,{...nt,house:!!G.house,parts:G.parts.map(at=>S?{crop:at.crop,stage:at.now,state:{...at.state,...V}}:{crop:at.crop,stage:at.year[M-1],state:{}})}).group:D.group=gM(K,G.ring,{...nt,rest:!!G.rest,state:V}),Object.assign(D,{holder:K,full:U,rough:!z,last:null}),d.add(K)}let N=new pt(["#b3a77c","#a5ad74","#8fae62","#86a860","#aaa870"][il(M)]);pM(d,n,_,N);let O=mM(d,n,_,M,[...i.plots.map(D=>D.ring),...u]),F=!1;return{group:[],fill:D=>{for(let U of O)U.fill(D);for(let U of E){let z=L(U,D);if(!(U.last!==null&&U.last>112&&z>112)){U.last=z;for(let G of U.group)G.fill(D)}}},start(D){for(let U of E){let z=L(U,[D]);A(U,z<tu*.5,z>=tu*.5)}F=!0},near(D){let U=0;for(let z of E)!z.full&&L(z,[D])<tu*.5&&(A(z,!0),U++);return U},next(D){let U=F?E.map(K=>({i:K,d:L(K,[D])})).filter(({i:K,d:V})=>!K.full&&(V<110||!K.rough)).sort((K,V)=>K.d-V.d):[];if(!U.length)return!1;let{i:z,d:G}=U[0];A(z,G<110);for(let K of z.group)K.fill([D]);return z.last=L(z,[D]),!0},renew(D,U,z){let G=E[D];if(G){G.p=U,A(G,!0);for(let K of G.group)K.fill([z])}},bare(D,U){for(let z of E)if(L(z,[D])<U){z.last=null;for(let G of z.group)G.cast?G.fill(null):G.back?(G.mesh.castShadow=!0,G.fill([D],[9,1/0])):G.shadow&&G.fill([D],[0,9])}},cull(D,U){w.setFromProjectionMatrix(R.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse));for(let z of E)z.holder.visible=U||w.intersectsSphere(y.set(q(z.x,1,-z.y),z.r))}}}return{months:h,airs:h.map(il),air:il,land:h.map(d=>rM[il(d)]),grow:x,stop:p,route:m,roads:n,stands:()=>({box:l,spots:s,pitch:()=>-.05})}}var ji=Math.PI/180,wS=tn(24,77),eu=Math.sqrt,wn=([i,t,e],[n,s,r],a,o)=>{let c=n-i,l=s-t,h=r-e,u=c*c+l*l+h*h||1,f=(p,m,x)=>{let d=p-i,g=m-t,_=x-e,v=Math.min(1,Math.max(0,(d*c+g*l+_*h)/u)),M=d-c*v,S=g-l*v,b=_-h*v;return f.t=v,eu(M*M+S*S+b*b)-a-(o-a)*v};return f},En=([i,t,e],[n,s,r])=>{let a=(o,c,l)=>{let h=(o-i)/n,u=(c-t)/s,f=(l-e)/r,p=eu(h*h+u*u+f*f),m=h/n,x=u/s,d=f/r,g=eu(m*m+x*x+d*d);return g<1e-6?-Math.min(n,s,r):p*(p-1)/g};return a.t=.5,a},Kd=(i,t,e)=>{let n=e-Math.abs(i-t);return n>0?Math.min(i,t)-n*n/e/4:Math.min(i,t)},nu=(i,t,e,n,s)=>{let r=9;for(let a=0;a<i.length;a++)r=Kd(r,i[a](e,n,s),t[a]);return r};function iu(i,[t,e],n){let s=[0,1,2].map(_=>Math.ceil((e[_]-t[_])/n)+1),[r,a,o]=s,c=new Float32Array(r*a*o),l=(_,v,M)=>_+r*(v+a*M),h=new Int32Array(r*a*o).fill(-1),u=[],f=[],p=4,m=p*n*1.45;for(let _=0;_<o;_+=p)for(let v=0;v<a;v+=p)for(let M=0;M<r;M+=p){let S=i(t[0]+(M+1.5)*n,t[1]+(v+1.5)*n,t[2]+(_+1.5)*n),b=Math.abs(S)>m;for(let y=_;y<Math.min(o,_+p);y++)for(let w=v;w<Math.min(a,v+p);w++)for(let R=M;R<Math.min(r,M+p);R++)c[l(R,w,y)]=b?S:i(t[0]+R*n,t[1]+w*n,t[2]+y*n)}let x=[];for(let _=0;_<8;_++)for(let v of[1,2,4])_&v||x.push([_,_|v]);for(let _=0;_<o-1;_++)for(let v=0;v<a-1;v++)for(let M=0;M<r-1;M++){let S=w=>c[l(M+(w&1),v+(w>>1&1),_+(w>>2&1))],b=[0,0,0],y=0;for(let[w,R]of x){let E=S(w),T=S(R);if(E<0==T<0)continue;let L=E/(E-T);for(let P=0;P<3;P++)b[P]+=Mt(w>>P&1,R>>P&1,L);y++}y&&(h[l(M,v,_)]=u.length/3,u.push(t[0]+(M+b[0]/y)*n,t[1]+(v+b[1]/y)*n,t[2]+(_+b[2]/y)*n))}for(let _=1;_<o-1;_++)for(let v=1;v<a-1;v++)for(let M=1;M<r-1;M++){let S=c[l(M,v,_)]<0,b=(y,w,R,E,T)=>{c[y]<0!==S&&(S?f.push(w,R,E,w,E,T):f.push(w,E,R,w,T,E))};b(l(M+1,v,_),h[l(M,v-1,_-1)],h[l(M,v,_-1)],h[l(M,v,_)],h[l(M,v-1,_)]),b(l(M,v+1,_),h[l(M-1,v,_-1)],h[l(M-1,v,_)],h[l(M,v,_)],h[l(M,v,_-1)]),b(l(M,v,_+1),h[l(M-1,v-1,_)],h[l(M,v-1,_)],h[l(M,v,_)],h[l(M-1,v,_)])}let d=n*.5,g=new Float32Array(u.length);for(let _=0;_<u.length;_+=3){let[v,M,S]=[u[_],u[_+1],u[_+2]],b=[i(v+d,M,S)-i(v-d,M,S),i(v,M+d,S)-i(v,M-d,S),i(v,M,S+d)-i(v,M,S-d)],y=Math.hypot(...b)||1;b.forEach((w,R)=>g[_+R]=w/y)}return{p:new Float32Array(u),n:g,faces:f}}var sl=[20.8,26.2,.6],rl=[.24,.96,.12],Yd=(i,t,e,n)=>n[0]*.18-n[1]*.3+n[2]*.93,bi=(i,t,e,n,s={})=>({coat:(r,a,o)=>{let c=Mt(i,t,r),l=s.inner?s.inner(c,a,o):0;return[n+c*e,(s.dark??.85)*(1-l),l*(s.cream??.8),s.tone??.3]},...s});function _M(){let i=(r,a)=>({len:1.5,comb:[-.7,-.6,0],k:5,coat:(o,c,l)=>{let h=Mt(r,a,o),u=Yd(...c,l),f=Ct(.62,.9,h);return[h*4.6+c[2]*.05,(1-Ct(.42,.92,u)*Ct(18,12.5,c[1]))*(1-f*.6),Ct(.55,.95,u)*Ct(17,11,c[1])*(1-f*.7),Mt(.55,.2,Ct(-.5,.7,u))*(1-f*.35)]}}),t=[.92,-.25,.2],e=(r,a,o)=>Ct(.25,.95,o[0]*t[0]+o[1]*t[1]+o[2]*t[2])*(1-r*.55),n=(r,a,o)=>Ct(-.2,.55,-o[0]*.5+o[1]*.55-o[2]*.1)*.9;return[[En([0,8.2,0],[9.6,8.3,9]),i(0,.1)],[wn([0,8.8,0],[9,14.2,0],8.8,9),i(0,.45)],[wn([9,14.2,0],[18.5,19,-.2],9,7.4),i(.45,.86)],[En([9,9.2,5],[9.4,7.4,6.2]),{len:1.7,comb:[-.3,-.8,.1],k:5,coat:(r,a,o)=>{let c=Yd(...a,o),l=Ct(15.5,11,a[1]);return[a[0]*.24,.75*(1-Ct(.1,.7,c)*l),Ct(0,.55,c)*l,.18]}}],[En([19.2,17.4,1],[7,8,7]),i(.86,.95)],[wn([19.4,20,0],[21.4,28,.8],6.7,5.9),{len:1.3,comb:[-.1,-1,0],k:4,coat:(r,a,o)=>[r*2.2+.2,.42*(1-Ct(.2,.8,o[2])),.14*Ct(0,.7,o[2]),.26]}],[En([17.6,15.2,5.2],[4.5,6,3.9]),bi(0,.2,5,.1,{len:1.1,comb:[.3,-.9,.1],k:3.5})],[wn([18.2,14.6,5.8],[24.2,8.6,8.4],3.7,2.75),bi(.1,.55,5,.1,{len:.8,comb:[.6,-.7,.2],k:2.5})],[wn([24.2,8.6,8.4],[29.2,3.1,10],2.7,2.15),bi(.55,1,5,.1,{len:.55,comb:[.6,-.7,.2],k:1.4,dark:.9})],[En([30.2,2.2,10.3],[2,1.6,1.9]),{len:.35,comb:[.9,-.3,.2],k:1.6,coat:()=>[0,0,.08,.24]}],[En([22,16,-4.4],[4.3,6,3.8]),bi(0,.2,5,.4,{len:1.1,comb:[.3,-.9,0],k:3.5})],[wn([22.4,15,-5],[26.4,8.6,-7.4],3.5,2.7),bi(.1,.55,5,.4,{len:.8,comb:[.5,-.8,-.2],k:2.5})],[wn([26.4,8.6,-7.4],[29.4,3,-8.4],2.6,2.1),bi(.55,1,5,.4,{len:.55,comb:[.5,-.8,-.2],k:1.4,dark:.9})],[En([30.4,2.2,-8.5],[2,1.6,1.9]),{len:.35,comb:[.9,-.3,0],k:1.6,coat:()=>[0,0,.08,.24]}],[wn([.6,9.6,3.6],[.8,9,13],7,4.7),bi(0,.5,6,.15,{len:1.3,comb:[-.1,-.2,.9],k:3.5,dark:1,tone:.24,inner:e})],[wn([.8,9,13],[-1.8,3.7,21.8],4.5,2.5),bi(.5,1,6,.15,{len:.8,comb:[-.1,-.4,.9],k:1.8,dark:.85,tone:.22,inner:e})],[wn([-1.8,3.4,21.6],[-2.7,3.5,25.6],2.3,1.9),{len:.4,comb:[0,0,1],k:1.6,coat:(r,a,o)=>[0,0,.05,.2]}],[wn([9.4,6.4,5],[13,5.4,13],5.8,3.9),bi(0,.5,6,.6,{len:1.3,comb:[.2,-.2,.9],k:3.5,inner:n,tone:.12})],[wn([13,5.4,13],[11.6,3.3,20.2],3.7,2.4),bi(.5,1,6,.6,{len:.8,comb:[0,-.3,.9],k:1.8,dark:.6,inner:n,tone:.12})],[wn([11.6,3.1,20.2],[11.3,4.6,23.2],2.2,1.9),{len:.4,comb:[0,.4,.9],k:1.6,coat:(r,a,o)=>[0,0,.05,.2]}]]}function MM(i,t,e,n,s){let r=q(...t).normalize(),a=q().crossVectors(r,q(...e)).normalize(),o=q().crossVectors(a,r),c=q(),l=[[-1.62,-.35],[-.58,.25],[.58,.25],[1.62,-.35]],h=[[En([0,0,-.4],[2.25,1.6,2.5]),1],...l.map(([S,b])=>[En([S,-.22,1.75+b],[.86,.98,1.15]),.42])],u=h.map(S=>S[0]),f=h.map(S=>S[1]),p=(S,b,y)=>nu(u,f,S,b,y),x=iu((S,b,y)=>(c.set(S-i[0],b-i[1],y-i[2]).divideScalar(n),p(c.dot(a),c.dot(o),c.dot(r))*n),[i.map(S=>S-4.2*n),i.map(S=>S+4.2*n)],.46),d=x.p.length/3,g=new Float32Array(d*4),_=new Float32Array(d*4),v=new Float32Array(d*3),M=new Float32Array(d);for(let S=0;S<d;S++){c.set(x.p[S*3]-i[0],x.p[S*3+1]-i[1],x.p[S*3+2]-i[2]).divideScalar(n);let b=c.dot(a),y=c.dot(o),w=c.dot(r),R=-(x.n[S*3]*o.x+x.n[S*3+1]*o.y+x.n[S*3+2]*o.z),E=Ct(.3,.1,Math.min(...[-1.1,0,1.1].map(L=>Math.abs(b-L))))*Ct(1.2,1.9,w),T=Ct(.35,.6,R)*Math.max(...l.map(([L,P])=>Ct(.82,.55,Math.hypot((b-L)*1.15,(w-1.75-P)*.8))),Ct(1.4,1.1,Math.hypot(b*.95,(w+.75)*1.25)));g.set([0,E*.75,.1*(1-T),Mt(.1,s?.42:.2,Ct(-.1,.6,R))+1.6*T],S*4),_.set([r.x,r.y,r.z,Mt(.38,.05,Math.max(T,E))],S*4),v.set([r.x,r.y,r.z],S*3)}return{...x,coat:g,comb:_,axis:v,sway:M}}var yM=[[[31.2,1.9,10.5],[.96,-.12,.26],[.1,1,0],1.16,0],[[31.4,1.85,-8.6],[.99,-.12,-.05],[.1,1,0],1.14,0],[[-2.9,3.9,27.2],[-.12,.86,.5],[-.02,.5,-.86],1.05,1],[[11.1,5.4,24.4],[0,.9,.42],[.04,.42,-.9],1.02,1]];function vM(i){let t={faces:[]},e=0;for(let n of["p","n","coat","comb","axis","sway"]){let s=new Float32Array(i.reduce((a,o)=>a+o[n].length,0)),r=0;for(let a of i)s.set(a[n],r),r+=a[n].length;t[n]=s}for(let n of i){for(let s of n.faces)t.faces.push(s+e);e+=n.p.length/3}return t}var Qd=null;function SM(){let i=_M(),t=i.map(h=>h[0]),e=i.map(h=>h[1].k),n=Qd=(h,u,f)=>Math.max(nu(t,e,h,u,f),.15-u),s=iu(n,[[-12,-.6,-14],[36,33,31]],.95),r=s.p.length/3,a=new Float32Array(r*4),o=new Float32Array(r*4),c=new Float32Array(r*3),l=new Float32Array(r);for(let h=0;h<r;h++){let u=[s.p[h*3],s.p[h*3+1],s.p[h*3+2]],f=[s.n[h*3],s.n[h*3+1],s.n[h*3+2]],p=[];for(let S=0;S<t.length;S++){let b=t[S](u[0],u[1],u[2]);if(p.length>3&&b>=p[3].d)continue;let y=p.length;for(;y&&p[y-1].d>b;)y--;p.splice(y,0,{d:b,t:t[S].t,o:i[S][1]}),p.length>4&&p.pop()}let m=[0,0,0,0],x=[0,0,0,0],d=0;p.forEach((S,b)=>{let y=Math.exp(-(S.d-p[0].d)*1.5),w=S.o.coat(S.t,u,f);d+=y,b||(m[0]=w[0]*1e3);for(let R=1;R<4;R++)m[R]+=w[R]*y;S.o.comb.forEach((R,E)=>x[E]+=R*y),x[3]+=S.o.len*y}),a.set([m[0]/1e3,m[1]/d*(p[1].o.coat===p[0].o.coat?1:Ct(0,1.1,p[1].d-p[0].d)*.45+.55),m[2]/d,m[3]/d],h*4);let g=(u[0]-sl[0])*rl[0]+(u[1]-sl[1])*rl[1]+(u[2]-sl[2])*rl[2],_=Math.hypot(u[0]-20.6,u[2]-.4)<11?1:0,v=p[0].o.comb,M=Math.hypot(...v)||1;l[h]=Ct(-6.5,1.6,g)*_,c.set(v.map(S=>S/M),h*3),o.set([x[0]/d,x[1]/d,x[2]/d,x[3]/d*(_?Mt(.12,1,Ct(.5,1.5,Math.abs(g+1.4))):1)*Ct(0,1.6,u[1]+.3)],h*4)}return vM([{...s,coat:a,comb:o,axis:c,sway:l},...yM.map(h=>MM(...h))])}var bM=[21.4,31.6,1.6],wi=[2.75,.1,4.05];function wM(){let i=[[En([0,.3,-.4],[6.3,5.5,5.9]),2],[En([3.7,-1.8,1],[3.7,3.3,3.5]),2.4],[En([-3.7,-1.8,1],[3.7,3.3,3.5]),2.4],[En([0,-3.6,-1.6],[5.5,4.6,5]),3],[wn([0,1.6,4.1],[0,-1.1,6.1],2.2,1.1),1.8],[En([1.3,-2.15,5.55],[1.8,1.35,1.6]),.8],[En([-1.3,-2.15,5.55],[1.8,1.35,1.6]),.8],[En([0,-3.5,4.7],[1.7,1.1,1.5]),1.2],[wn([1.6,1.5,4.2],[4.1,1.2,3],1.15,1),1],[wn([-1.6,1.5,4.2],[-4.1,1.2,3],1.15,1),1]],t=i.map(h=>h[0]),e=i.map(h=>h[1]),s=iu((h,u,f)=>{let p=nu(t,e,h,u,f),m=Math.abs(h)-wi[0],x=(1-Math.hypot(m/1.22,(u-wi[1]-m*.24)/.66,(f-wi[2]-.7)/1.5))*.7;return-Kd(-p,-x,.25)},[[-8.4,-9,-8.5],[8.4,7.5,8.5]],.4),r=s.p.length/3,a=new Float32Array(r*4),o=new Float32Array(r*4),c=new Float32Array(r).fill(1),l=new Float32Array(r*3);for(let h=0;h<r;h++)l.set([0,.28,-.96],h*3);for(let h=0;h<r;h++){let[u,f,p]=[s.p[h*3],s.p[h*3+1],s.p[h*3+2]],m=Math.abs(u)-wi[0],x=p>2.5?Math.hypot(m/1.22,(f-wi[1]-m*.24)/.66):9,d=Math.hypot(u,f+1,p-6)||1;o.set([u/d,(f+1)/d,(p-6)/d,Mt(.22,.95,Ct(6,-1,p))*Ct(1.05,2.2,x)*(f<-2.4&&p<3?1.25:1)],h*4)}return{...s,coat:a,comb:o,sway:c,axis:l}}var EM=(i,t)=>{let e=new pt(t);return`const vec3 ${i}=vec3(${[e.r,e.g,e.b].map(n=>n.toFixed(4))});`},TM=[["LIGHT","#9f958a"],["GREY","#716962"],["DARK","#1f1b19"],["CREAM","#c9b698"],["WHITE","#c4baac"],["TAN","#806a58"],["SOLE","#231d1b"],["RIM","#211b19"]].map(i=>EM(...i)).join(`
`),jd=`uniform mat4 uHead; attribute vec4 comb; attribute float sway;
  vec3 bend(vec3 p,float w){return mix(p,(uHead*vec4(p,1.)).xyz,w);} vec3 turn(vec3 n,float w){return normalize(mix(n,mat3(uHead)*n,w));}`;function AM(i,t){let e=qn(new Re({side:be}),{glow:.16,warm:[1,.98,.94]}),n=e.onBeforeCompile;return e.defines={[i]:1},e.alphaToCoverage=!0,e.onBeforeCompile=s=>{n(s),Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
      ${jd} attribute float layer; attribute vec4 coat; attribute vec3 axis; flat varying vec3 vAxis; varying vec3 vRoot; varying float vLayer; varying vec4 vCoat; varying float vLong;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=turn(normal,sway);").replace("#include <begin_vertex>",`float h=layer*comb.w; vec3 lay=turn(comb.xyz+vec3(0.,-.15,0.),sway); lay-=objectNormal*dot(lay,objectNormal)*.8;
        vec3 transformed=bend(position,sway)+objectNormal*h*(1.-.35*layer)+lay*h*layer*.75;
        vRoot=position; vAxis=axis; vLayer=layer; vCoat=coat; vLong=comb.w;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      flat varying vec3 vAxis; varying vec3 vRoot; varying float vLayer; varying vec4 vCoat; varying float vLong; uniform float uCell;
      ${TM}
      float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float cloud(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
      vec3 face(vec3 p){
        float ax=abs(p.x), w=cloud(p*1.1)-.5, bx=ax-${wi[0]}, e=p.z>2.5?length(vec2(bx/1.22,(p.y-${wi[1]}-bx*.24)/.66)):9.;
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
      diffuseColor.rgb=hue;`)},e}function Zd(i,t){let e=new Gn({color:"#0f1012",transparent:!0,opacity:.4,side:be,depthWrite:!1,stencilWrite:!0,stencilRef:0,stencilFunc:hh,stencilZPass:lh});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,i,{sunDir:{value:t}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${jd} uniform vec3 sunDir;`).replace("#include <begin_vertex>","vec3 transformed=bend(position,sway);").replace("#include <project_vertex>","vec4 onLand=modelMatrix*vec4(transformed,1.);onLand.xyz-=sunDir*((onLand.y+.018)/sunDir.y);vec4 mvPosition=viewMatrix*onLand;gl_Position=projectionMatrix*mvPosition;")},e}var Da=16;function RM({p:i,n:t,faces:e,coat:n,comb:s,sway:r,axis:a}){let o=new ea,c=(l,h,u)=>o.setAttribute(l,new He(h,u));return c("position",i,3),c("normal",t,3),c("coat",n,4),c("comb",s,4),c("axis",a,3),c("sway",r,1),o.setIndex(e),o.setAttribute("layer",new ls(new Float32Array(Da).map((l,h)=>h/(Da-1)),1)),o.instanceCount=Da,o}var ts=26,Zn=12;function CM(){let i=(ts+1)*(Zn+1),t={p:new Float32Array(i*3),n:new Float32Array(i*3),coat:new Float32Array(i*4),comb:new Float32Array(i*4),sway:new Float32Array(i),axis:new Float32Array(i*3),faces:[]};for(let e=0;e<i;e++)t.axis[e*3]=1;for(let e=0;e<=ts;e++)for(let n=0;n<=Zn;n++){let s=e*(Zn+1)+n,r=e/ts;t.coat.set([r*6.2+.45,r>.76?0:1,0,r>.76?.8+1.05*Ct(.76,.84,r):.26],s*4),t.comb[s*4+3]=2.3*Ct(1.03,.88,r)+.3,e<ts&&n<Zn&&t.faces.push(s,s+1,s+Zn+1,s+1,s+Zn+2,s+Zn+1)}t.root=new Float32Array(i*3);for(let e=0;e<=ts;e++)for(let n=0;n<=Zn;n++){let s=n/Zn*Math.PI*2;t.root.set([e*1.15,Math.cos(s)*2,Math.sin(s)*2],(e*(Zn+1)+n)*3)}return t}function Jd(i,t,e){let n=q(-7.2,4.6,-2.5),s=30/ts,r=Math.sin(t*2.5)*e,a=Math.sin(t*2.5-1.1)*e,o=Math.max(0,Math.sin(t*1.25+.6))*e,c=q(0,1,0),l=q(),h=q(),u=q();for(let f=0;f<=ts;f++){let p=f/ts,m=(-168+p*62+r*p*30+a*p*p*46)*ji,x=Mt(2,1.6,p)*Ct(1.03,.9,p)*Ct(-.12,.05,p)+.05,d=(-26*Ct(.35,0,p)+(o*78-4)*Ct(.55,1,p))*ji;l.set(Math.cos(d)*Math.cos(m),Math.sin(d),-Math.cos(d)*Math.sin(m)),h.crossVectors(l,c).normalize(),u.crossVectors(h,l);for(let g=0;g<=Zn;g++){let _=g/Zn*Math.PI*2,v=Math.cos(_),M=Math.sin(_),S=f*(Zn+1)+g,b=[u.x*v+h.x*M,u.y*v+h.y*M,u.z*v+h.z*M];i.n.set(b,S*3),i.p.set([n.x+b[0]*x,Math.max(.1,n.y+b[1]*x),n.z+b[2]*x],S*3),i.comb[S*4]=l.x*.9,i.comb[S*4+1]=l.y*.9,i.comb[S*4+2]=l.z*.9}n.addScaledVector(l,s),n.y=Math.max(n.y,2.3)}}var IM=()=>gn("cat-eye",96,96,()=>(i,t)=>{let e=(i-.5)*2,n=(t-.5)*2,s=Math.hypot(e,n),r=Math.abs(e)<.17*Math.sqrt(Math.max(0,1-n*n/.62));if(Math.hypot(e+.22,n-.34)<.12)return[1,1,1];if(r)return[.03,.03,.03];if(s>.9)return[.1,.08,.07];let o=Ct(.2,.9,s);return[Mt(.62,.36,o),Mt(.62,.42,o),Mt(.3,.18,o)]}),PM=()=>gn("cat-collar",256,32,()=>(i,t)=>{let e=i*14%1-.5,n=e*2.6,s=(t-.46)*2.7,r=n*n+s*s-.42;return r*r*r-n*n*s*s*s*1.6<0?[.95,.9,.86]:[.7,.05,.1]});function $d(i,t){let e=J("#77716a"),n=J("#4a4541"),s=J("#a59b91"),r=J("#8d7a70"),a=3.05,o=4.7,c=q(t*3.95,3.7,-.5),l=q(t*.42,.89,-.06).normalize(),h=q(t*.34,-.05,.94).normalize(),u=q().crossVectors(l,h).normalize().multiplyScalar(-t),f=10,p=7,m=(d,g,_)=>{let v=d/f*2-1,M=g/p,S=a*(1-Math.pow(M,1.25))*(1+.1*Math.sin(M*3.1)),b=v*1.45;return c.clone().addScaledVector(u,Math.sin(b)*S).addScaledVector(h,-Math.cos(b)*S*.62+S*.36+_*.16).addScaledVector(l,M*o-(1-M)*Math.abs(v)*.9)};for(let d=0;d<f;d++)for(let g=0;g<p;g++){let _=Math.abs((d+.5)/f*2-1),v=(g+.5)/p;i.face([m(d,g,0),m(d+1,g,0),m(d+1,g+1,0),m(d,g+1,0)],e.clone().lerp(n,Ct(.35,1,v)*.55)),i.face([m(d+1,g,1),m(d,g,1),m(d,g+1,1),m(d+1,g+1,1)],r.clone().lerp(s,Ct(.35,.85,_)).lerp(n,Ct(.55,1,v)*.45))}let x=Le(t>0?3:8);for(let d=0;d<16;d++){let g=(x()-.5)*1.3,_=c.clone().addScaledVector(u,g*a*.8+t*-.4).addScaledVector(h,.5).addScaledVector(l,.3+x()*.8),v=_.clone().addScaledVector(l,1.6+x()*1.6).addScaledVector(u,(x()-.3)*1.4).addScaledVector(h,.35);i.tube([_,_.clone().lerp(v,.6).addScaledVector(h,.12),v],[.09,.06,.015],J("#e2dacd"),3)}}var La=[],su=()=>(La.length<2&&La.push(La.length?wM():SM()),La.length>1);function tp(i,{at:t,turn:e=0,size:n=1},{dir:s}){let r=new hn,a=new hn;r.position.set(t[0],-.03,-t[1]),r.rotation.y=Math.PI-e*ji,r.scale.setScalar(.0112*n),r.add(a),a.position.set(-12,0,-6),i.add(r);let o=new Pe,c={value:new Pe},l={uHead:c},h=lt=>({uCell:{value:lt}}),u=s.clone().normalize();u.y<.12&&(u.y=.12);let f={body:{uHead:{value:o},...h(.19)},head:{uHead:{value:new Pe},...h(.135)},tail:{uHead:c,...h(.21)}};for(;!su(););let[p,m]=La,x=CM(),d=[],g=(lt,ht,xt,Ut)=>{let Rt=RM(lt),Pt=new de(Rt,AM(ht,xt));Pt.frustumCulled=!1,Pt.receiveShadow=!0,Ut.add(Pt);let Tt=new de(Rt,Zd(xt,u));return Tt.frustumCulled=!1,Tt.renderOrder=-.5,Ut.add(Tt),Tt.onBeforeRender=()=>{Rt.instanceCount=1},Tt.onAfterRender=()=>{Rt.instanceCount=Rt.userData.layers},Rt.userData.layers=Da,d.push(Pt),Pt};g(p,"BODY",f.body,a);let _=new hn,v=new hn;_.matrixAutoUpdate=!1,a.add(_),v.position.set(...bM),v.scale.setScalar(1.1),_.add(v),g(m,"FACE",f.head,v),Jd(x,0,1);let M=g({...x,p:x.p},"TAIL",f.tail,a),S=M.geometry;S.setAttribute("root",new He(x.root,3));{let lt=M.material.onBeforeCompile;M.material.onBeforeCompile=ht=>{lt(ht),ht.vertexShader=ht.vertexShader.replace("attribute float layer;","attribute float layer; attribute vec3 root;").replace("vRoot=position;","vRoot=root;")},M.material.customProgramCacheKey=()=>"cat-tail"}let b=new me;$d(b,1),$d(b,-1);let y=(lt,ht,xt)=>{let Ut=b.p.length/3,Rt=10,Pt=7;for(let Tt=0;Tt<=Pt;Tt++)for(let Ht=0;Ht<=Rt;Ht++){let qt=Tt/Pt*Math.PI,W=Ht/Rt*Math.PI*2,he=q(Math.sin(qt)*Math.cos(W),Math.cos(qt),Math.sin(qt)*Math.sin(W));b.vertex(q(lt[0]+he.x*ht[0],lt[1]+he.y*ht[1],lt[2]+he.z*ht[2]),he,0,0,xt)}for(let Tt=0;Tt<Pt;Tt++)for(let Ht=0;Ht<Rt;Ht++){let qt=Ut+Tt*(Rt+1)+Ht,W=qt+Rt+1;b.i.push(qt,qt+1,W,W,qt+1,W+1)}},w=J("#85503f");y([0,-1,7],[.86,.44,.46],w),y([0,-1.32,7.06],[.42,.4,.38],w);let R=J("#3a2b28");b.tube([q(0,-1.55,7.12),q(0,-2.15,7.1)],[.06,.06],R,4);for(let lt of[-1,1])b.tube([q(0,-2.15,7.1),q(lt*.55,-2.55,6.98),q(lt*1.25,-2.62,6.62),q(lt*1.9,-2.35,6.05)],[.07,.07,.06,.03],R,4);let E=new Re({vertexColors:!0,side:be}),T=new de(b.done(),E);T.receiveShadow=!0,v.add(T);let L=new de(T.geometry,Zd(l,u));L.frustumCulled=!1,L.renderOrder=-.5,v.add(L);let P=Le(12),A=[];for(let lt of[-1,1])for(let ht=0;ht<7;ht++){let xt=-1.75-ht%4*.28,Ut=6.5+P()*3,Rt=(ht-3)*.11,Pt=q(lt*(1.5+P()*.8),xt,6.3),Tt=Pt.clone().add(q(lt*Ut*.55,Ut*(Rt*.5+.03),-.6)),Ht=Pt.clone().add(q(lt*Ut,Ut*(Rt-.1),-2.2));A.push(...Pt,...Tt,...Tt,...Ht)}let N=new Je;N.setAttribute("position",new He(new Float32Array(A),3));let O=new oi(N,new Kn({color:"#f4f1ea",transparent:!0,opacity:.75}));v.add(O);let F=[],k=new In({map:IM(),shininess:120,specular:"#8a8a80"}),D=new Re({color:"#6f675f",side:be}),U=new Re({color:"#2a2523",side:be});for(let lt of[-1,1]){let ht=new hn;ht.position.set(lt*wi[0],wi[1],wi[2]),ht.rotation.y=lt*.3,v.add(ht);let xt=new ds(1.12,20,14),Ut=xt.attributes.uv,Rt=xt.attributes.position;for(let qt=0;qt<Ut.count;qt++)Ut.setXY(qt,Rt.getX(qt)/2.1+.5,Rt.getY(qt)/2.1+.5);ht.add(new de(xt,k));let Pt=(qt,W,he)=>new ds(qt,18,8,Math.PI,Math.PI,W,he),Tt=new hn,Ht=new hn;Tt.add(new de(Pt(1.2,0,Math.PI/2),D),new de(Pt(1.225,Math.PI/2-.17,.17),U)),Ht.add(new de(Pt(1.19,Math.PI/2,Math.PI/2),D),new de(Pt(1.215,Math.PI/2,.14),U)),Tt.children.concat(Ht.children).forEach(qt=>qt.scale.z=-1),Tt.rotation.order=Ht.rotation.order="ZXY",Tt.rotation.z=lt*.17,Ht.rotation.z=lt*.12,ht.add(Tt,Ht),F.push({up:Tt,low:Ht})}let z=new hn;z.matrixAutoUpdate=!1,a.add(z);{let lt=new Je,ht=[],xt=[],Ut=[],Rt=[],Pt=new st(...rl).normalize(),Tt=q().crossVectors(Pt,q(0,0,1)).normalize(),Ht=q().crossVectors(Tt,Pt).normalize(),qt=q(20.55,24.8,.45),W=40,he=(wt,ae)=>{let Wt=3;for(;Wt<11&&Qd(wt.x+ae.x*Wt,wt.y+ae.y*Wt,wt.z+ae.z*Wt)<0;)Wt+=.1;return Wt};for(let wt=0;wt<=W;wt++)for(let ae=0;ae<2;ae++){let Wt=wt/W*Math.PI*2,te=Tt.clone().multiplyScalar(Math.cos(Wt)).addScaledVector(Ht,Math.sin(Wt)),B=qt.clone().addScaledVector(te,he(qt,te)+.42).addScaledVector(Pt,(ae-.5)*1.45);if(ht.push(...B),xt.push(...te),Ut.push(wt/W,ae),wt<W&&ae<1){let C=wt*2;Rt.push(C,C+1,C+2,C+2,C+1,C+3)}}lt.setAttribute("position",new He(new Float32Array(ht),3)),lt.setAttribute("normal",new He(new Float32Array(xt),3)),lt.setAttribute("uv",new He(new Float32Array(Ut),2)),lt.setIndex(Rt);let Yt=new de(lt,new In({map:PM(),side:be,shininess:30,specular:"#442222"}));Yt.receiveShadow=!0,z.add(Yt);let ne=new de(new ds(.85,14,10),new In({color:"#b9aa9a",shininess:90,specular:"#ffffff"}));ne.position.copy(qt).addScaledVector(Ht,he(qt,Ht)+.9).addScaledVector(Pt,-1.3),z.add(ne)}let G=new Cn,K=new Cn,V=new Un,H=new st(...sl),nt=new Pe,at=q(),Y={yaw:0,pitch:0,roll:0,x:0,y:0,z:0,lid:.56},tt=null,it=(lt,ht,xt)=>lt.makeTranslation(H.x+Y.x*xt,H.y+Y.y*xt,H.z+Y.z*xt).multiply(nt.makeRotationFromQuaternion(ht)).multiply(nt.makeTranslation(-H.x,-H.y,-H.z));function et(lt,ht,xt){at.copy(ht.position),a.worldToLocal(at).sub(H);let Ut=lt%19,Rt={yaw:Se(Math.atan2(at.x,at.z)/ji,-62,72),pitch:Se(-Math.atan2(at.y-6,Math.hypot(at.x,at.z))/ji*.75,-38,8),roll:4,x:0,y:0,z:0,lid:.56};if(!xt&&Ut>6&&Ut<13.5){let Tt=Math.sin(lt*7.2);Object.assign(Rt,{yaw:-60,pitch:46+Tt*7,roll:-14,x:-3.4,y:-3.2+Tt*.5,z:2.6,lid:.92})}else!xt&&Ut>=13.5&&Ut<16.5&&Object.assign(Rt,{yaw:66,pitch:-4,roll:0,lid:.36});!xt&&lt%4.3<.16&&(Rt.lid=1);let Pt=tt===null||xt?1:1-Math.exp(-Math.min(.1,Math.max(0,lt-tt))*(Rt.lid===1?40:5.5));tt=lt;for(let Tt in Y)Y[Tt]=Mt(Y[Tt],Rt[Tt],Tt==="lid"?Math.min(1,Pt*2.2):Pt);G.setFromEuler(V.set(Y.pitch*ji,Y.yaw*ji,Y.roll*ji,"YXZ")),K.identity().slerp(G,.69),it(o,G,1),_.matrix.copy(o),_.matrixWorldNeedsUpdate=!0,it(z.matrix,K,.69),z.matrixWorldNeedsUpdate=!0,F.forEach(({up:Tt,low:Ht})=>{Tt.rotation.x=Mt(-.95,.42,Y.lid),Ht.rotation.x=Mt(.8,.36,Y.lid)}),Jd(x,xt?1.1:lt,1);for(let Tt of["position","normal","comb"])S.attributes[Tt].needsUpdate=!0;a.scale.set(1,1+(xt?0:.006*Math.sin(lt*2.1)),1)}let gt=q(),dt=.62+.5*Math.min(1.6,Math.hypot(u.x,u.z)/u.y),ut=q(-u.x,0,-u.z).normalize().multiplyScalar(dt-.62);return{move(lt,ht,xt,Ut=1){gt.set(r.position.x,.2,r.position.z);let Rt=gt.distanceTo(ht.position),Pt=Rt/Ut;if(r.visible=Rt<60,!r.visible)return!1;let Tt=Pt<2.4?Da:Pt<4.5?10:Pt<9?6:Pt<18?4:2;d.forEach(qt=>{qt.geometry.instanceCount=qt.geometry.userData.layers=Tt,qt.geometry.attributes.layer.array.forEach((W,he,Yt)=>Yt[he]=he/(Tt-1)),qt.geometry.attributes.layer.needsUpdate=qt.userData.n!==Tt,qt.userData.n=Tt}),O.visible=Pt<4.5,et(lt,ht,xt);let Ht=gt.clone().project(ht);return!xt&&Rt<22&&Ht.z<1&&Math.abs(Ht.x)<1.25&&Math.abs(Ht.y)<1.4},middle:()=>q(r.position.x,.15,r.position.z).add(ut),reach:dt,size:()=>({triangles:d.reduce((lt,ht)=>lt+ht.geometry.index.count/3*ht.geometry.instanceCount,0),vertices:d.map(lt=>lt.geometry.attributes.position.count)})}}var LM={kiwi:va,rice:Zc},ep=(i,t,e)=>Math.min(...i.slice(1).map(([n,s],r)=>{let[a,o]=i[r],c=n-a,l=s-o,h=Se(((t-a)*c+(e-o)*l)/(c*c+l*l||1),0,1);return Math.hypot(t-a-c*h,e-o-l*h)})),DM=(i,t,e)=>{let n=(s,r,a)=>(r[0]-s[0])*(a[1]-s[1])-(r[1]-s[1])*(a[0]-s[0]);return i.some((s,r)=>{let a=i[(r+1)%i.length];return n(t,e,s)*n(t,e,a)<0&&n(s,a,t)*n(s,a,e)<0})},NM=[{top:"#6f9fd2",low:"#dde8ee",sun:"#ffe6c4",power:4.2,fill:2.6,ground:"#cfc4ae",trees:"#8b8f86"},{top:"#7aaadb",low:"#e3eef3",sun:"#fff0d2",power:4.4,fill:2.8,ground:"#c3cba9",trees:"#86a07c"},{top:"#72a8de",low:"#e1edf4",sun:"#fff4dd",power:4.6,fill:2.7,ground:"#bac7a0",trees:"#6f9470"},{top:"#6fa5dc",low:"#deebf2",sun:"#fff5e2",power:4.6,fill:2.6,ground:"#b4c29b",trees:"#648a66"},{top:"#729fd4",low:"#e2eaed",sun:"#ffe6bf",power:4.4,fill:2.6,ground:"#cac3a4",trees:"#87906f"}];function UM(i,t,e={}){let n=new Gc({canvas:i,antialias:!0,stencil:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});n.debug.checkShaderErrors=!1,n.shadowMap.enabled=!0,n.shadowMap.type=ps,n.shadowMap.autoUpdate=!1,n.toneMapping=ia,n.toneMappingExposure=.98;let s=t.site?qd(t):null,r=new Rn(80,1,s?.18:.05,s?1700:900),a=1.5,o=md(),c=new Map,l=s||(LM[t.crop||"kiwi"]??Vd(t)),h={trim:s?new pt("#cfcac0"):null,steel:new In({vertexColors:!0,shininess:60,specular:"#8a9094"}),wire:new Kn({color:"#6f777a",transparent:!0,opacity:.7}),tuft:gd(Le(4)),weed:Fh(Le(12)),weedFar:Fh(Le(12),!0),water:new In({color:"#6d7f8a",specular:"#ffffff",shininess:220,transparent:!0,opacity:.8}),grass:qn(new Re({vertexColors:!0,side:be}),{glow:.6,warm:[1.2,1.2,.6]}),plain:new Re({vertexColors:!0,side:be}),roof:new Re({vertexColors:!0,map:o,side:be}),film:new Re({vertexColors:!0,side:be,transparent:!0,opacity:.72,depthWrite:!1}),soil:(Q,ct)=>{let Et=Math.round(Q*4)/4;return c.has(Et)||c.set(Et,xa(Et)),new Re({map:c.get(Et),color:h.earth(ct,Q)})},earth:(Q,ct=0)=>{if(t.soil!=="dark")return Q;let Et=new pt(Q),Qt=1-Se(ct,0,1)*.62,Zt=Et.r*.3+Et.g*.6+Et.b*.1;return Et.lerp(new pt(Zt,Zt*1.02,Zt*1.18),Qt*.86).multiplyScalar(Mt(1,.31,Qt)),"#"+Et.getHexString()}},u=[],f=[],p=[],m=0,x=0,d=!1,g=[0,0],_=null,v=null,M=null,S=null,b=!0,y=0,w=1,R=[],E=null,T=null,L=0,P=0,A=1,N=0,O=0,F=0,k=0,D=t.stage,U=null,z=0,G=null;[t.field,...t.vegs||[]].forEach(Q=>Q&&nl(Q.ring,t.houses.map(ct=>ct.ring)));let{box:K,grid:V,spots:H,start:nt,pitch:at}=l.stands(t.field?.ring,(Q,ct)=>t.houses.some(Et=>$e(Et.ring,Q,ct)||Sn(Et.ring,Q,ct)<.9));R=H||V.flat().filter(Boolean);let Y=Q=>Q.links;function tt(){_?.traverse(X=>{X.isInstancedMesh&&X.dispose(),X.geometry&&!Object.values(h).includes(X.geometry)&&X.geometry.dispose()});let Q=D===t.stage,ct=Q?t.month:l.months[D],Et=NM[Q&&l.air?l.air(ct):l.airs[D]],Qt=Q?t.state:{pruned:!0};_=new Dr;let Zt=Md(ct),ce=new pt(Et.low);_.fog=new Lr(ce,s?.0038:.0052);let Jt=_d(Et.top,Et.low,Zt,Et.sun);Jt.frustumCulled=!1,Jt.renderOrder=-1,_.add(Jt),_.userData.dome=Jt;let se=new Kr(new pt(Et.top).lerp(new pt("#ffffff"),.55),new pt(Et.ground),Et.fill);_.add(se),M=new ta(Et.sun,Et.power);let xe=s?et:Math.hypot(K.L,K.W)/2+4;M.position.copy(Zt).multiplyScalar(120),M.castShadow=!0,M.shadow.mapSize.set(2048,2048),M.shadow.bias=-6e-4,M.shadow.normalBias=.012,Object.assign(M.shadow.camera,{left:-xe,right:xe,top:xe,bottom:-xe,near:20,far:220}),M.shadow.camera.updateProjectionMatrix(),_.add(M,M.target),M.userData.dir=Zt;let Ie=s?1100:400,I=t.soil==="dark",Z=fn([[-Ie,-Ie],[Ie,-Ie],[Ie,Ie],[-Ie,Ie]],-.05,h.soil(I?.5:l.airs[D]?.6:.25,Et.ground),.12);I&&Z.material.color.set(Et.ground).lerp(new pt("#a9a79c"),.5).multiplyScalar(.62),_.add(Z),t.fields.forEach(X=>{let[St,zt]=X.around&&l.land?.[D]||[X.color,X.grass??0];_.add(fn(X.ring,-.03,h.soil(zt,St),.2))}),t.houses.forEach(X=>{try{if(X.look)return Qc(_,X.ring,X.type,X.look,h)}catch(St){console.warn(St)}Xc(_,X.ring,X.type,h)});try{u=Dd(_,t.things,h,ct)}catch(X){u=[],console.warn(X)}f=[],p=(t.things||[]).filter(X=>X.kind==="cat"),xd(_,"#"+new pt(Et.trees).lerp(ce,.18).getHexString(),q(0,0,0),...s?[430,1.7]:[]);let rt={dir:Zt,air:Et},j={kit:h,month:ct,light:rt};if(t.kiwis?.forEach((X,St)=>ya(_,X,{...j,own:t.kiwiLooks?.[St],stage:l===va?D:Ma(ct),state:{pruned:!0},focus:null})),v=l.grow(_,t.field?.ring,{...j,own:t.field?.look,stage:D,state:Qt,now:Q,focus:R.filter(X=>X.within)}),s){dt=!1,v.start(E),ht(),gt(),lt(),Ft=null,_t>=0&&yt(_t);return}v.low!==void 0&&R.forEach(X=>{X.within&&(X.y=v.low)}),t.vegs?.forEach(X=>v.group.push(...Pa(_,X.ring,{...j,parts:X.parts.map(St=>Q?{crop:St.crop,stage:St.now,state:St.state}:{crop:St.crop,stage:St.year[ct-1],state:{}}),focus:null}).group)),t.rices?.forEach(X=>v.group.push(...Ta(_,X,{...j,stage:D,state:{},focus:null}).group)),n.shadowMap.needsUpdate=!0,Rt(),n.render(_,r),ht(),it()}let it=()=>{let Q=[E,T?.next||T?.to].filter(Boolean);for(let ct of u)ct.fill(Q);if(s)return v.fill(Q);v.group.forEach(ct=>ct.fill(Q))},et=52;function gt(){U=E,M.target.position.set(E.x,0,E.z),M.position.copy(M.userData.dir).multiplyScalar(120).add(M.target.position),v.bare([E],et),Rt(),r.updateMatrixWorld(),v.cull(r,!0),n.shadowMap.needsUpdate=!0,n.render(_,r),it()}let dt=!1,ut=Q=>!U||Math.hypot(E.x-U.x,E.z-U.z)>Q;function lt(){clearTimeout(z),!(!s||!b)&&(z=setTimeout(()=>{if(b){if(T||Nt.size||N||document.hidden)return lt();v.next(E)?(W(),lt()):dt||(dt=!0,gt(),W())}},dt?140:30))}function ht(){let Q=new me,ct=new pt(1,1,1),Et=q(0,1,0),Qt=(ce,Jt,se,xe,Ie)=>{let I=q(se-ce,0,xe-Jt).normalize(),Z=q(-I.z*Ie,0,I.x*Ie),rt=Q.p.length/3;[[ce,Jt,1],[se,xe,1],[se,xe,-1],[ce,Jt,-1]].forEach(([j,X,St])=>Q.vertex(q(j+Z.x*St,0,X+Z.z*St),Et,0,0,ct)),Q.i.push(rt,rt+1,rt+2,rt,rt+2,rt+3)};Qt(-.3,.12,.02,-.12,.055),Qt(.3,.12,-.02,-.12,.055);let Zt=Q.done();S=Array.from({length:6},()=>[[0,"#23312a",.34,1.22],[.002,"#ffffff",.95,1]].map(([Jt,se,xe,Ie])=>{let I=new de(Zt,new Gn({color:se,transparent:!0,opacity:xe,depthTest:!1,side:be,fog:!1,toneMapped:!1}));return I.renderOrder=20+Jt*100,I.scale.setScalar(Ie),I.position.y=Jt,_.add(I),I})),Ut()}let xt=()=>Se(a/Math.tan(Math.max(.2,Math.atan(Math.tan(r.fov*A*Math.PI/360)*(1-2*(t.foot??0)/(i.clientHeight||1)))-.12)),2.3,5.6);function Ut(){let Q=E&&!T?Y(E):[],ct=xt();S.forEach((Et,Qt)=>Et.forEach((Zt,ce)=>{if(Zt.visible=!!Q[Qt],!Q[Qt])return;let Jt=Q[Qt].x-E.x,se=Q[Qt].z-E.z,xe=Math.hypot(Jt,se);Zt.position.set(E.x+Jt/xe*ct,E.y+.05+ce*.002,E.z+se/xe*ct),Zt.rotation.y=Math.atan2(-Jt,-se)}))}function Rt(){let Q=T?T.now:E;r.position.set(Q.x,Q.y+a+(T?T.path?.016*Math.sin(T.s*4.2)*Math.min(1,T.v):.012*Math.sin(T.t*Math.PI*4):0),Q.z),r.rotation.set(P,L,0,"YXZ");let ct=Se(2*Math.atan(Math.tan(31*Math.PI/180)/Math.max(.4,r.aspect))*180/Math.PI,62,88);r.fov=ct/A,r.updateProjectionMatrix(),_.userData.dome.position.copy(r.position)}function Pt(Q){if(y=0,!b)return;let ct=Math.min(.05,(Q-k)/1e3||.016),Et=d&&!T&&!N&&!O;if(k=Q,d=!1,T?.path)ot(ct);else if(T){T.t=Math.min(1,T.t+ct/T.long);let Jt=T.t,se=Jt*Jt*(3-2*Jt);T.now={x:Mt(T.from.x,T.to.x,se),y:Mt(T.from.y,T.to.y,se),z:Mt(T.from.z,T.to.z,se)},Jt===1&&(E=T.to,T=null,it(),Ut(),e.move?.(Yt()))}if(N||O){let Jt=Math.exp(-ct*5),se=(1-Jt)/5;L+=N*se,P=Se(P+O*se,-1.35,1.35),N*=Jt,O*=Jt,Math.hypot(N,O)<.02&&(N=O=0)}Rt(),s&&r.updateMatrixWorld(),!m&&p.some(Tt)&&Ht();let Qt=f.filter(Jt=>Jt.move(Q/1e3,r,t.still,A)),Zt=Et&&Qt.length===1?qt(Qt[0]):null;if(Zt){let[Jt,se,xe,Ie]=Zt,I=i.clientWidth,Z=i.clientHeight;r.setViewOffset(I,Z,Jt,se,xe,Ie),n.setViewport(Jt,Z-se-Ie,xe,Ie),n.setScissor(Jt,Z-se-Ie,xe,Ie),n.setScissorTest(!0)}s&&v.cull(r);let ce=performance.now();n.render(_,r),g[Zt?1:0]++,Zt?(r.clearViewOffset(),n.setViewport(0,0,i.clientWidth,i.clientHeight),n.setScissorTest(!1)):e.turn?.(Yt()),(T||N)&&(F=ct>.045&&performance.now()-ce<400?F+1:Math.max(0,F-1),F>14&&w>.6&&(w-=.2,F=0,he())),T||N||O?W():Qt.length&&(clearTimeout(x),x=setTimeout(()=>{y||!b||(W(),d=!0)},34))}let Tt=Q=>Math.hypot(Q.at[0]-r.position.x,Q.at[1]+r.position.z)<60;function Ht(){m=setTimeout(()=>{if(m=0,!b||!p.some(Tt))return;if(T||Nt.size||N||!su())return Ht();let Q=p.find(Tt);p.splice(p.indexOf(Q),1),f.push(tp(_,Q,{dir:M.userData.dir})),W()},30)}function qt(Q){let ct=i.clientWidth,Et=i.clientHeight,Qt=n.getPixelRatio(),Zt=Q.middle(),ce=Zt.distanceTo(r.position),Jt=Zt.project(r),se=Q.reach/Math.max(.3,Math.sqrt(Math.max(.01,ce*ce-Q.reach*Q.reach)))/Math.tan(r.fov*Math.PI/360)*Et/2*1.25+6,xe=St=>Math.floor(Math.max(0,St)*Qt)/Qt,Ie=(Jt.x+1)/2*ct,I=(1-Jt.y)/2*Et,Z=xe(Ie-se),rt=xe(I-se),j=Math.min(ct,xe(Ie+se)),X=Math.min(Et,xe(I+se));return j-Z>4&&X-rt>4?[Z,rt,j-Z,X-rt]:null}let W=()=>{d=!1,!y&&b&&(!T&&!N&&!O&&(k=performance.now()-16),y=requestAnimationFrame(Pt))};function he(){let Q=i.clientWidth||1,ct=i.clientHeight||1;n.setPixelRatio(Math.min(devicePixelRatio||1,2)*w*(Q*ct>9e5?.8:1)),n.setSize(Q,ct,!1),r.aspect=Q/ct,S&&(Rt(),Ut()),W()}let Yt=()=>({x:T?T.now.x:E.x,y:-(T?T.now.z:E.z),yaw:L,pitch:P,within:(T?.to||E).within,moving:!!T,stuck:!s&&Wt(),sides:s&&!T?[1,-1].map(Q=>!!wt(Q)):[!1,!1]}),ne=()=>Math.atan(Math.tan(r.fov*Math.PI/360)*r.aspect)*.86,wt=Q=>Y(E).map(ct=>({s:ct,a:ae(ct)})).filter(ct=>Math.sign(ct.a||1)===Q&&Math.abs(ct.a)>ne()).sort((ct,Et)=>Math.abs(ct.a)-Math.abs(Et.a))[0]?.s,ae=(Q,ct=L)=>{let Et=Math.atan2(-(Q.x-E.x),-(Q.z-E.z))-ct;return Math.atan2(Math.sin(Et),Math.cos(Et))},Wt=()=>!T&&!E.within&&!Y(E).some(Q=>Math.abs(ae(Q))<1.1);function te(){let[Q,ct]=K.at(0,0),Et={x:Q,z:-ct},Qt=Y(E).sort((ce,Jt)=>Math.abs(ae(ce,ae(Et,0)))-Math.abs(ae(Jt,ae(Et,0))))[0]||Et,Zt=ae(Qt);t.still?L+=Zt:N=Zt*5,O=0,W()}function B(Q){if(T||!Q||Q.length<2)return!1;let ct=Q.at(-1),Et=[0];return Q.slice(1).forEach((Qt,Zt)=>Et.push(Et[Zt]+Math.hypot(Qt.x-Q[Zt].x,Qt.z-Q[Zt].z))),t.still?(L=Math.atan2(-(ct.x-Q.at(-2).x),-(ct.z-Q.at(-2).z)),Lt(ct),!0):(T={path:Q,cum:Et,total:Et.at(-1),s:0,v:0,k:0,top:3.4+Et.at(-1)*.09,to:ct,next:Q[1],now:{x:E.x,y:E.y,z:E.z},turn:!0},N=O=0,it(),Ut(),W(),!0)}let C=Q=>{let{path:ct,cum:Et}=T,Qt=Math.max(0,Math.min(ct.length-2,Et.findIndex(ce=>ce>=Q)-1)),Zt=Se((Q-Et[Qt])/(Et[Qt+1]-Et[Qt]||1),0,1);return{k:Qt,x:Mt(ct[Qt].x,ct[Qt+1].x,Zt),y:0,z:Mt(ct[Qt].z,ct[Qt+1].z,Zt)}};function ot(Q){let ct=T,Et=ct.total-ct.s,Qt=C(Math.min(ct.total,ct.s+2.6)),Zt=Et>.4?Math.atan2(-(Qt.x-ct.now.x),-(Qt.z-ct.now.z))-L:0,ce=Math.atan2(Math.sin(Zt),Math.cos(Zt));ct.turn&&(L+=ce*(1-Math.exp(-Q*3.2))),ct.v=Math.min(ct.top,ct.v+5*Q,Math.sqrt(9*Et)+.2,ct.turn?.3+ct.top*Math.max(0,Math.cos(Math.min(Math.abs(ce),1.57))):ct.top),ct.s=Math.min(ct.total,ct.s+ct.v*Q);let Jt=C(ct.s);if(ct.now=Jt,ct.s>=ct.total)return Lt(ct.to);Jt.k!==ct.k&&(ct.k=Jt.k,E=ct.path[Jt.k],ct.next=ct.path[Jt.k+1],v.near(ct.next),ut(26)?gt():it())}function Lt(Q){if(E=Q,T=null,v.near(E),ut(11)?gt():it(),G!==null){let ct=Math.atan2(Math.sin(G-L),Math.cos(G-L));t.still?L+=ct:N=ct*5,G=null}_t>=0&&yt(_t),Ut(),lt(),W(),e.move?.(Yt())}function bt(Q,ct){let Et=q(Q/i.clientWidth*2-1,1-ct/i.clientHeight*2,.5).unproject(r).sub(r.position),Qt=Math.hypot(Et.x,Et.z)||1,[Zt,ce,Jt]=[Et.x/Qt,-Et.z/Qt,Et.y/Qt],[se,xe,Ie]=[r.position.x,-r.position.z,r.position.y],I=(j,X)=>{let St=[0,X].map(zt=>(zt-Ie)/Jt).filter(zt=>zt>0&&zt<90&&$e(j,se+Zt*zt,xe+ce*zt));return j.forEach(([zt,Ot],$t)=>{let[oe,ye]=j[($t+1)%j.length],Ae=oe-zt,ie=ye-Ot,Ee=Zt*ie-ce*Ae,qe=((zt-se)*ie-(Ot-xe)*Ae)/Ee,Ge=((zt-se)*ce-(Ot-xe)*Zt)/Ee,ke=Ie+Jt*qe;Ee&&qe>0&&qe<90&&Ge>=0&&Ge<=1&&ke>=0&&ke<=X&&St.push(qe)}),Math.min(...St)},Z=t.site.picks.map((j,X)=>({i:X,t:I(j.ring,j.high),own:j.own})).filter(j=>j.t<90).sort((j,X)=>j.t-X.t)[0],rt=Math.min(...t.houses.map(j=>I(j.ring,3)));if(!Z&&Jt<0){let j=-Ie/Jt,X=[se+Zt*j,xe+ce*j],St=j<22&&rt>j?t.site.picks.findIndex(zt=>zt.own&&ep([...zt.ring,zt.ring[0]],...X)<1.3):-1;if(St>=0)return{i:St,x:X[0],y:X[1],h:0}}return Z?.own&&rt>Z.t-.3?{i:Z.i,x:se+Zt*Z.t,y:xe+ce*Z.t,h:Math.max(0,Ie+Jt*Z.t)}:null}function kt(){if(!T?.path)return;let Q=T,ct=C(Q.s).k+1;Q.to=Q.path[ct],Q.total=Q.cum[ct],Q.path=Q.path.slice(0,ct+1),Q.cum=Q.cum.slice(0,ct+1),Q.turn=!1,G=null}let Ft=null,_t=-1;function yt(Q=-1){if(Ft&&(Ft.removeFromParent(),Ft.geometry.dispose(),Ft.material.dispose(),Ft=null),_t=Q,Q<0||!s)return W();let ct=new me,Et=new pt(1,1,1),Qt=q(0,1,0),{ring:Zt}=t.site.picks[Q],ce=.045+.006*Math.min(60,Math.min(...Zt.map(([Jt,se])=>Math.hypot(Jt-E.x,se+E.z))));Zt.forEach(([Jt,se],xe)=>{let[Ie,I]=Zt[(xe+1)%Zt.length],Z=Math.hypot(Ie-Jt,I-se)||1,rt=(Ie-Jt)/Z*ce,j=(I-se)/Z*ce,X=ct.p.length/3;[[Jt-rt,se-j,1],[Ie+rt,I+j,1],[Ie+rt,I+j,-1],[Jt-rt,se-j,-1]].forEach(([St,zt,Ot])=>ct.vertex(q(St-j*Ot,.06,-(zt+rt*Ot)),Qt,0,0,Et)),ct.i.push(X,X+1,X+2,X,X+2,X+3)}),Ft=new de(ct.done(),new Gn({color:"#ffc23d",transparent:!0,opacity:.9,depthTest:!1,side:be,fog:!1,toneMapped:!1})),Ft.renderOrder=19,Ft.frustumCulled=!1,_.add(Ft),W()}function Gt(Q,ct){if(s){let X=e.pick&&(e.held?.()||T)?bt(Q,ct):null;if(e.held?.())return e.pick?.(X),!1;if(T)return X&&(kt(),e.pick(X)),!1}if(T)return!1;let Et=i.clientWidth,Qt=i.clientHeight,Zt=q(Q/Et*2-1,1-ct/Qt*2,.5).unproject(r).sub(r.position).normalize(),ce=Zt.y<-.02?a*Math.hypot(Zt.x,Zt.z)/-Zt.y:1/0,Jt=Math.atan2(-Zt.x,-Zt.z),se={x:E.x-Math.sin(Jt)*ce,z:E.z-Math.cos(Jt)*ce},xe=(X,St)=>Math.hypot(X.x-St.x,X.z-St.z),Ie=Y(E).map((X,St)=>{let zt=S[St]?.[0];if(!zt?.visible)return{miss:9};let Ot=zt.position.clone().project(r);return{s:X,miss:Math.min(Ot.z<1?Math.hypot((Ot.x+1)/2*Et-Q,(1-Ot.y)/2*Qt-ct)/46:9,ce<9?xe(se,zt.position)/.95:9)}}).sort((X,St)=>X.miss-St.miss)[0];if(Ie?.miss<1)return ft(Ie.s);if(!s){let X=ce<9&&Y(E).map(St=>({s:St,miss:xe(se,St)})).sort((St,zt)=>St.miss-zt.miss)[0];return!!X&&X.miss<2.2&&ft(X.s)}let I=()=>{let X=e.pick&&bt(Q,ct);return X&&e.pick(X),!1};if(ce>22||t.houses.some(X=>DM(X.ring,[E.x,-E.z],[se.x,-se.z])))return I();let Z=s.roads.filter(X=>X.walk!==!1).map(X=>({half:X.wide/2,gap:ep(X.line,se.x,-se.z)-X.wide/2})).sort((X,St)=>X.gap-St.gap)[0];if(!Z||Z.gap>.6)return I();let[rt,{d:j}]=[...s.route(E,null,45)].sort((X,St)=>xe(X[0],se)-xe(St[0],se))[0];return rt===E?ce>1.5&&Vt(Jt-L,.5):xe(rt,se)<4.6+Z.half&&j<ce*1.6+8&&B(s.route(E,rt))}function $({ring:Q,at:ct}){let Et=Q?s.stop(Q):(([Qt,Zt])=>{let ce=[...R].sort((se,xe)=>Math.hypot(se.x-Qt,se.z+Zt)-Math.hypot(xe.x-Qt,xe.z+Zt))[0],Jt=ce.links.map(se=>({q:se,d:Math.abs(vt(ce,se))})).sort((se,xe)=>se.d-xe.d)[0]?.q;return{spot:ce,yaw:Jt?Math.atan2(-(Jt.x-ce.x),-(Jt.z-ce.z)):L}})(ct);return T=G=null,N=O=0,L=Et.yaw,P=at(),A=1,Lt(Et.spot),Yt()}let vt=(Q,ct)=>{let Et=Math.atan2(-(ct.x-Q.x),-(ct.z-Q.z))-L;return Math.atan2(Math.sin(Et),Math.cos(Et))};function ft(Q){return T||!Q?!1:s?B([E,Q]):(T={from:E,to:Q,t:0,now:{x:E.x,y:E.y,z:E.z},long:t.still?.001:.55+Math.hypot(Q.x-E.x,Q.z-E.z)*.16},it(),Ut(),W(),!0)}function Vt(Q=0,ct=.95){let Et=L+Q,Qt=ce=>{let Jt=Math.atan2(-(ce.x-E.x),-(ce.z-E.z))-Et;return Math.abs(Math.atan2(Math.sin(Jt),Math.cos(Jt)))},Zt=Y(E).sort((ce,Jt)=>Qt(ce)-Qt(Jt))[0];return!!Zt&&Qt(Zt)<ct&&ft(Zt)}let Nt=new Map,Bt=0,le=0,ge=null,It=[],ue=[0,0],Me=()=>r.fov*Math.PI/180/(i.clientHeight||1),Xt=Q=>{i.setPointerCapture?.(Q.pointerId),Nt.set(Q.pointerId,[Q.clientX,Q.clientY]),Nt.size===1?(Bt=0,le=performance.now(),It=[],ue=[Q.clientX,Q.clientY]):Bt=99,N=O=0,ge=null},Be=Q=>{let ct=Nt.get(Q.pointerId);if(!ct)return;if(Nt.set(Q.pointerId,[Q.clientX,Q.clientY]),Nt.size===2){let[Zt,ce]=[...Nt.values()],Jt=Math.hypot(Zt[0]-ce[0],Zt[1]-ce[1]);ge?A=Se(ge.zoom*Jt/ge.l,.85,3):ge={l:Jt,zoom:A},W();return}let Et=Q.clientX-ct[0],Qt=Q.clientY-ct[1];Bt=Math.max(Bt,Math.hypot(Q.clientX-ue[0],Q.clientY-ue[1])),T?.path&&Bt>14&&(T.turn=!1),L+=Et*Me(),P=Se(P+Qt*Me(),-1.35,1.35),It.push([performance.now(),Et*Me(),Qt*Me()]),It=It.filter(Zt=>performance.now()-Zt[0]<90),W()},je=Q=>{if(Nt.delete(Q.pointerId)&&(ge=null,!(Nt.size||Q.type==="pointercancel"))){if(Bt<14){let ct=i.getBoundingClientRect();performance.now()-le<700&&Gt(Q.clientX-ct.left,Q.clientY-ct.top);return}if(It.length>1){let ct=Math.max(.02,(performance.now()-It[0][0])/1e3);N=Se(It.reduce((Et,Qt)=>Et+Qt[1],0)/ct,-6,6),O=Se(It.reduce((Et,Qt)=>Et+Qt[2],0)/ct,-4,4),t.still&&(N=O=0),W()}}},fi=Q=>{Q.preventDefault(),A=Se(A*Math.exp(-Q.deltaY*.0012),.85,3),W()},Na=Q=>{Q.preventDefault(),e.lost?.()};i.addEventListener("pointerdown",Xt),i.addEventListener("pointermove",Be),i.addEventListener("pointerup",je),i.addEventListener("pointercancel",je),i.addEventListener("wheel",fi,{passive:!1}),i.addEventListener("webglcontextlost",Na);let ws=new ResizeObserver(he);ws.observe(i);let pr=s&&(t.visit?.ring?s.stop(t.visit.ring):null),[Ua,Oa]=t.start||t.visit?.at||[0,0],di=Q=>Math.hypot(Q.x-Ua,Q.z+Oa),es=(Q=>Q.sort((ct,Et)=>di(ct)-di(Et))[0]);if(E=pr?pr.spot:nt||s?es([...R]):es(R.filter(Q=>Q.within))||es([...R]),!E)throw Error("\u7ACB\u3066\u308B\u5834\u6240\u304C\u3042\u308A\u307E\u305B\u3093");let Fa=[K.a,K.a+Math.PI].map(Q=>[Math.cos(Q),Math.sin(Q)]),Ba=(s?[]:t.houses).map(Q=>[Q.ring.reduce((ct,Et)=>ct+Et[0],0)/Q.ring.length,Q.ring.reduce((ct,Et)=>ct+Et[1],0)/Q.ring.length]),Oi=Fa.sort((Q,ct)=>{let Et=Qt=>Ba.reduce((Zt,ce)=>Zt+(ce[0]*Qt[0]+ce[1]*Qt[1])/Math.hypot(...ce,1),0);return Et(ct)-Et(Q)})[0];if(L=t.yaw??pr?.yaw??Math.atan2(-Oi[0],Oi[1])+.12,nt&&!t.start){let Q=nt(Oi);E=Q.spot,L=Q.yaw}return P=t.pitch??(i.clientWidth>i.clientHeight?Math.min(0,at(t.stage)):at(t.stage)),he(),tt(),e.turn?.(Yt()),{step:Vt,where:Yt,back:te,redraw:W,visit:$,aside(Q){return ft(wt(Q))},renew(Q,ct){t.site.plots[Q]=ct,D!==t.stage?(D=t.stage,tt()):(v.renew(Q,ct,E),gt()),W()},reach({ring:Q}){if(T)return!1;let ct=s.stop(Q),Et=s.route(E,ct.spot,75);return Et?(G=ct.yaw,Et.length>1?B(Et):(Lt(E),!0)):!!$({ring:Q})},put(Q,ct){E={x:Q,z:-ct,y:0,within:!1,links:[]},T=null,v.near(E),gt(),W()},mark:yt,face({x:Q,y:ct,h:Et=0},Qt=.5){let Zt=T?.to||E,ce=Math.max(.6,Math.hypot(Q-Zt.x,ct+Zt.z)),Jt=Math.atan2(-(Q-Zt.x),ct+Zt.z)-L,se=Math.atan2(Math.sin(Jt),Math.cos(Jt)),xe=Se(Math.atan2(Et-a,ce)-Math.atan((1-2*Qt)*Math.tan(r.fov*Math.PI/360)),-1.1,.3);return t.still?(L+=se,P=xe,N=O=0):(N=se*5,O=(xe-P)*5),W(),xe},grab(Q){Xt(Q),Bt=99},busy:()=>!!T,roads:s?.roads,box:s?K:null,look(Q,ct,Et=A){L=Q,P=ct,A=Et,N=O=0,W()},point(Q,ct,Et=2){let Qt=q(Q,Et,-ct).project(r);return{x:(Qt.x+1)/2*i.clientWidth,y:(1-Qt.y)/2*i.clientHeight,seen:Qt.z<1&&Math.abs(Qt.x)<1&&Math.abs(Qt.y)<1}},turn(Q){t.still?L+=Q:N+=Q*5,W()},stand(Q,ct){return E=V?.[Q]?.[ct]||R[Q]||E,T=null,it(),Ut(),W(),Yt()},size:()=>({grid:V?V.map(Q=>Q.map(ct=>ct?ct.within?2:1:0)):R.map(Q=>[Q.x,-Q.z,Q.within?2:1,Q.links.map(ct=>R.indexOf(ct))]),here:R.indexOf(E),far:xt(),info:n.info.render,drawn:[...g],pets:f.map(Q=>Q.size()),memory:n.info.memory,quality:w}),stage(Q){Q!==D&&(D=Q,tt(),W())},update(Q){t.state=Q,D=t.stage,tt(),W()},close(){b=!1,clearTimeout(z),clearTimeout(x),clearTimeout(m),cancelAnimationFrame(y),ws.disconnect(),n.dispose(),n.forceContextLoss()}}}return ap(OM);})();
