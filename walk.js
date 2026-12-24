/* three.js (c) 2010-2026 three.js authors, MIT License. 元のコードは walk/walk.mjs。node walk/build.cjs で作る。 */
var HatakeWalk=(()=>{var ml=Object.defineProperty;var vp=Object.getOwnPropertyDescriptor;var Sp=Object.getOwnPropertyNames;var bp=Object.prototype.hasOwnProperty;var gl=(i,t)=>{for(var e in t)ml(i,e,{get:t[e],enumerable:!0})},wp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Sp(t))!bp.call(i,s)&&s!==e&&ml(i,s,{get:()=>t[s],enumerable:!(n=vp(t,s))||n.enumerable});return i};var Ep=i=>wp(ml({},"__esModule",{value:!0}),i);var RM={};gl(RM,{open:()=>AM});var Qu=0,Ql=1,tf=2;var ws=1,ef=2,or=3,rs=0,Bn=1,Ee=2,Es=0,cr=1,th=2,eh=3,nh=4,nf=5;var Ts=100,sf=101,rf=102,af=103,of=104,cf=200,lf=201,hf=202,uf=203,ih=204,sh=205,ff=206,df=207,pf=208,mf=209,gf=210,xf=211,_f=212,Mf=213,yf=214,bo=0,wo=1,Eo=2,Ks=3,To=4,Ao=5,Ro=6,Co=7,ua=0,vf=1,Sf=2,Ti=0,rh=1,ah=2,oh=3,ch=4,lh=5,hh=6,fa=7;var uh=300,As=301,lr=302,cc=303,lc=304,js=1e3,vi=1001,Io=1002,xn=1003,bf=1004;var da=1005;var yn=1006,hc=1007;var mi=1008;var Wn=1009,fh=1010,dh=1011,hr=1012,uc=1013,gi=1014,ri=1015,xi=1016,fc=1017,dc=1018,Rs=1020,ph=35902,mh=35899,gh=1021,xh=1022,Qn=1023,ki=1026,Gi=1027,pc=1028,mc=1029,as=1030,gc=1031;var xc=1033,pa=33776,ma=33777,ga=33778,xa=33779,_c=35840,Mc=35841,yc=35842,vc=35843,Sc=36196,bc=37492,wc=37496,Ec=37488,Tc=37489,_a=37490,Ac=37491,Rc=37808,Cc=37809,Ic=37810,Pc=37811,Lc=37812,Dc=37813,Nc=37814,Uc=37815,Oc=37816,Fc=37817,Bc=37818,zc=37819,kc=37820,Vc=37821,Gc=36492,Hc=36494,Wc=36495,Xc=36283,qc=36284,Ma=36285,Yc=36286;var Ur=2300,Po=2301,vo=2302,Hl=2303,Wl=2400,Xl=2401,ql=2402;var wf=3200;var ya=0,Ef=1,Hi="",Nn="srgb",Or="srgb-linear",Fr="linear",Xe="srgb";var So=7680;var _h=7682;var Mh=514;var Tf=519,Af=512,Rf=513,Cf=514,yh=515,If=516,Pf=517,vh=518,Sh=519,Lf=35044;var bh="300 es",ii=2e3,Qs=2001;function Tp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ap(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Df(){let i=Br("canvas");return i.style.display="block",i}var xu={},tr=null;function wh(...i){let t="THREE."+i.shift();tr?tr("log",t,...i):console.log(t,...i)}function Nf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ge(...i){i=Nf(i);let t="THREE."+i.shift();if(tr)tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ye(...i){i=Nf(i);let t="THREE."+i.shift();if(tr)tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Lr(...i){let t=i.join(" ");t in xu||(xu[t]=!0,ge(...i))}function Uf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Of={[bo]:bo,[Eo]:Ro,[To]:To,[Ks]:Ao,[wo]:wo,[Ro]:Eo,[Co]:Co,[Ao]:Ks},Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xl=Math.PI/180,Lo=180/Math.PI;function ur(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function Oe(i,t,e){return Math.max(t,Math.min(e,i))}function Rp(i,t){return(i%t+t)%t}function _l(i,t,e){return(1-e)*i+e*t}function Ff(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Eh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cp(i,t){if(t.constructor===Float32Array)return i;let e=Eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ip(i,t){if(t.constructor===Float32Array)return i;let e=Eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ph=class Ph{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ph.prototype.isVector2=!0;var ie=Ph,On=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let h=n[s+0],c=n[s+1],l=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||h!==f||c!==d||l!==m){let p=h*f+c*d+l*m+u*x;p<0&&(f=-f,d=-d,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let _=Math.acos(p),y=Math.sin(_);g=Math.sin(g*_)/y,o=Math.sin(o*_)/y,h=h*g+f*o,c=c*g+d*o,l=l*g+m*o,u=u*g+x*o}else{h=h*g+f*o,c=c*g+d*o,l=l*g+m*o,u=u*g+x*o;let _=1/Math.sqrt(h*h+c*c+l*l+u*u);h*=_,c*=_,l*=_,u*=_}}t[e]=h,t[e+1]=c,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],h=n[s+1],c=n[s+2],l=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+l*u+h*d-c*f,t[e+1]=h*m+l*f+c*u-o*d,t[e+2]=c*m+l*d+o*f-h*u,t[e+3]=l*m-o*u-h*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,h=Math.sin,c=o(n/2),l=o(s/2),u=o(r/2),f=h(n/2),d=h(s/2),m=h(r/2);switch(a){case"XYZ":this._x=f*l*u+c*d*m,this._y=c*d*u-f*l*m,this._z=c*l*m+f*d*u,this._w=c*l*u-f*d*m;break;case"YXZ":this._x=f*l*u+c*d*m,this._y=c*d*u-f*l*m,this._z=c*l*m-f*d*u,this._w=c*l*u+f*d*m;break;case"ZXY":this._x=f*l*u-c*d*m,this._y=c*d*u+f*l*m,this._z=c*l*m+f*d*u,this._w=c*l*u-f*d*m;break;case"ZYX":this._x=f*l*u-c*d*m,this._y=c*d*u+f*l*m,this._z=c*l*m-f*d*u,this._w=c*l*u+f*d*m;break;case"YZX":this._x=f*l*u+c*d*m,this._y=c*d*u+f*l*m,this._z=c*l*m-f*d*u,this._w=c*l*u-f*d*m;break;case"XZY":this._x=f*l*u-c*d*m,this._y=c*d*u-f*l*m,this._z=c*l*m+f*d*u,this._w=c*l*u+f*d*m;break;default:ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],h=e[9],c=e[2],l=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-h)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(l-h)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(h+l)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(h+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,h=e._y,c=e._z,l=e._w;return this._x=n*l+a*o+s*c-r*h,this._y=s*l+a*h+r*o-n*c,this._z=r*l+a*c+n*h-s*o,this._w=a*l-n*o-s*h-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let h=1-e;if(o<.9995){let c=Math.acos(o),l=Math.sin(c);h=Math.sin(h*c)/l,e=Math.sin(e*c)/l,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lh=class Lh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,h=t.w,c=2*(a*s-o*n),l=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+h*c+a*u-o*l,this.y=n+h*l+o*c-r*u,this.z=s+h*u+r*l-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this.z=Oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this.z=Oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,h=e.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ml.copy(this).projectOnVector(t),this.sub(Ml)}reflect(t){return this.sub(Ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lh.prototype.isVector3=!0;var rt=Lh,Ml=new rt,_u=new On,Dh=class Dh{constructor(t,e,n,s,r,a,o,h,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,h,c)}set(t,e,n,s,r,a,o,h,c){let l=this.elements;return l[0]=t,l[1]=s,l[2]=o,l[3]=e,l[4]=r,l[5]=h,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],h=n[6],c=n[1],l=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],p=s[3],g=s[6],_=s[1],y=s[4],M=s[7],v=s[2],b=s[5],S=s[8];return r[0]=a*x+o*_+h*v,r[3]=a*p+o*y+h*b,r[6]=a*g+o*M+h*S,r[1]=c*x+l*_+u*v,r[4]=c*p+l*y+u*b,r[7]=c*g+l*M+u*S,r[2]=f*x+d*_+m*v,r[5]=f*p+d*y+m*b,r[8]=f*g+d*M+m*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],l=t[8];return e*a*l-e*o*c-n*r*l+n*o*h+s*r*c-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],l=t[8],u=l*a-o*c,f=o*h-l*r,d=c*r-a*h,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-l*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(l*e-s*h)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*h-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*a+c*o)+a+t,-s*c,s*h,-s*(-c*a+h*o)+o+e,0,0,1),this}scale(t,e){return Lr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yl.makeScale(t,e)),this}rotate(t){return Lr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yl.makeRotation(-t)),this}translate(t,e){return Lr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Dh.prototype.isMatrix3=!0;var be=Dh,yl=new be,Mu=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pp(){let i={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Xe&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Xe&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?Fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Or]:{primaries:t,whitePoint:n,transfer:Fr,toXYZ:Mu,fromXYZ:yu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:n,transfer:Xe,toXYZ:Mu,fromXYZ:yu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),i}var Fe=Pp();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Us,Do=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=Br("canvas")),Us.width=t.width,Us.height=t.height;let s=Us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lp=0,er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vl(s[a].image)):r.push(vl(s[a]))}else r=vl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Do.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ge("Texture: Unable to serialize Texture."),{})}var Dp=0,Sl=new rt,Vn=class i extends Si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,s=vi,r=yn,a=mi,o=Qn,h=Wn,c=i.DEFAULT_ANISOTROPY,l=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=ur(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=h,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sl).x}get height(){return this.source.getSize(Sl).y}get depth(){return this.source.getSize(Sl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ge(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ge(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case js:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case js:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=uh;Vn.DEFAULT_ANISOTROPY=1;var Nh=class Nh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,c=h[0],l=h[4],u=h[8],f=h[1],d=h[5],m=h[9],x=h[2],p=h[6],g=h[10];if(Math.abs(l-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,v=(g+1)/2,b=(l+f)/4,S=(u+x)/4,w=(m+p)/4;return y>M&&y>v?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=S/n):M>v?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=w/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=S/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(f-l)*(f-l));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-x)/_,this.z=(f-l)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this.z=Oe(this.z,t.z,e.z),this.w=Oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this.z=Oe(this.z,t,e),this.w=Oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nh.prototype.isVector4=!0;var je=Nh,No=class extends Si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new je(0,0,t,e),this.scissorTest=!1,this.viewport=new je(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new er(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends No{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zr=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uo=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oc=class oc{constructor(t,e,n,s,r,a,o,h,c,l,u,f,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,h,c,l,u,f,d,m,x,p)}set(t,e,n,s,r,a,o,h,c,l,u,f,d,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=h,g[2]=c,g[6]=l,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),c=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*l,d=a*u,m=o*l,x=o*u;e[0]=h*l,e[4]=-h*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-o*h,e[2]=x-f*c,e[6]=m+d*c,e[10]=a*h}else if(t.order==="YXZ"){let f=h*l,d=h*u,m=c*l,x=c*u;e[0]=f+x*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*l,e[9]=-o,e[2]=d*o-m,e[6]=x+f*o,e[10]=a*h}else if(t.order==="ZXY"){let f=h*l,d=h*u,m=c*l,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*l,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*h}else if(t.order==="ZYX"){let f=a*l,d=a*u,m=o*l,x=o*u;e[0]=h*l,e[4]=m*c-d,e[8]=f*c+x,e[1]=h*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*h,e[10]=a*h}else if(t.order==="YZX"){let f=a*h,d=a*c,m=o*h,x=o*c;e[0]=h*l,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*l,e[9]=-o*l,e[2]=-c*l,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*h,d=a*c,m=o*h,x=o*c;e[0]=h*l,e[4]=-u,e[8]=c*l,e[1]=f*u+x,e[5]=a*l,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*l,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Np,t,Up)}lookAt(t,e,n){let s=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Ji.crossVectors(n,Yn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Ji.crossVectors(n,Yn)),Ji.normalize(),Ja.crossVectors(Yn,Ji),s[0]=Ji.x,s[4]=Ja.x,s[8]=Yn.x,s[1]=Ji.y,s[5]=Ja.y,s[9]=Yn.y,s[2]=Ji.z,s[6]=Ja.z,s[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],h=n[8],c=n[12],l=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],_=n[3],y=n[7],M=n[11],v=n[15],b=s[0],S=s[4],w=s[8],A=s[12],E=s[1],T=s[5],U=s[9],P=s[13],R=s[2],N=s[6],k=s[10],V=s[14],W=s[3],D=s[7],z=s[11],L=s[15];return r[0]=a*b+o*E+h*R+c*W,r[4]=a*S+o*T+h*N+c*D,r[8]=a*w+o*U+h*k+c*z,r[12]=a*A+o*P+h*V+c*L,r[1]=l*b+u*E+f*R+d*W,r[5]=l*S+u*T+f*N+d*D,r[9]=l*w+u*U+f*k+d*z,r[13]=l*A+u*P+f*V+d*L,r[2]=m*b+x*E+p*R+g*W,r[6]=m*S+x*T+p*N+g*D,r[10]=m*w+x*U+p*k+g*z,r[14]=m*A+x*P+p*V+g*L,r[3]=_*b+y*E+M*R+v*W,r[7]=_*S+y*T+M*N+v*D,r[11]=_*w+y*U+M*k+v*z,r[15]=_*A+y*P+M*V+v*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],h=t[9],c=t[13],l=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15],_=h*d-c*f,y=o*d-c*u,M=o*f-h*u,v=a*d-c*l,b=a*f-h*l,S=a*u-o*l;return e*(x*_-p*y+g*M)-n*(m*_-p*v+g*b)+s*(m*y-x*v+g*S)-r*(m*M-x*b+p*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],h=t[2],c=t[6],l=t[10];return e*(a*l-o*c)-n*(r*l-o*h)+s*(r*c-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],l=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],_=e*o-n*a,y=e*h-s*a,M=e*c-r*a,v=n*h-s*o,b=n*c-r*o,S=s*c-r*h,w=l*x-u*m,A=l*p-f*m,E=l*g-d*m,T=u*p-f*x,U=u*g-d*x,P=f*g-d*p,R=_*P-y*U+M*T+v*E-b*A+S*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/R;return t[0]=(o*P-h*U+c*T)*N,t[1]=(s*U-n*P-r*T)*N,t[2]=(x*S-p*b+g*v)*N,t[3]=(f*b-u*S-d*v)*N,t[4]=(h*E-a*P-c*A)*N,t[5]=(e*P-s*E+r*A)*N,t[6]=(p*M-m*S-g*y)*N,t[7]=(l*S-f*M+d*y)*N,t[8]=(a*U-o*E+c*w)*N,t[9]=(n*E-e*U-r*w)*N,t[10]=(m*b-x*M+g*_)*N,t[11]=(u*M-l*b-d*_)*N,t[12]=(o*A-a*T-h*w)*N,t[13]=(e*T-n*A+s*w)*N,t[14]=(x*y-m*v-p*_)*N,t[15]=(l*v-u*y+f*_)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,h=t.z,c=r*a,l=r*o;return this.set(c*a+n,c*o-s*h,c*h+s*o,0,c*o+s*h,l*o+n,l*h-s*a,0,c*h-s*o,l*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,h=e._w,c=r+r,l=a+a,u=o+o,f=r*c,d=r*l,m=r*u,x=a*l,p=a*u,g=o*u,_=h*c,y=h*l,M=h*u,v=n.x,b=n.y,S=n.z;return s[0]=(1-(x+g))*v,s[1]=(d+M)*v,s[2]=(m-y)*v,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(f+g))*b,s[6]=(p+_)*b,s[7]=0,s[8]=(m+y)*S,s[9]=(p-_)*S,s[10]=(1-(f+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),h=Os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),li.copy(this);let c=1/a,l=1/o,u=1/h;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=l,li.elements[5]*=l,li.elements[6]*=l,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,e.setFromRotationMatrix(li),n.x=a,n.y=o,n.z=h,this}makePerspective(t,e,n,s,r,a,o=ii,h=!1){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,x;if(h)m=r/(a-r),x=a*r/(a-r);else if(o===ii)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Qs)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ii,h=!1){let c=this.elements,l=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,x;if(h)m=1/(a-r),x=a/(a-r);else if(o===ii)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Qs)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};oc.prototype.isMatrix4=!0;var De=oc,Os=new rt,li=new De,Np=new rt(0,0,0),Up=new rt(1,1,1),Ji=new rt,Ja=new rt,Yn=new rt,vu=new De,Su=new On,Gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],h=s[1],c=s[5],l=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Oe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Su.setFromEuler(this),this.setFromQuaternion(Su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Op=0,bu=new rt,Fs=new On,Ni=new De,$a=new rt,wr=new rt,Fp=new rt,Bp=new On,wu=new rt(1,0,0),Eu=new rt(0,1,0),Tu=new rt(0,0,1),Au={type:"added"},zp={type:"removed"},Bs={type:"childadded",child:null},bl={type:"childremoved",child:null},vn=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new rt,e=new Gn,n=new On,s=new rt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new be}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(wu,t)}rotateY(t){return this.rotateOnAxis(Eu,t)}rotateZ(t){return this.rotateOnAxis(Tu,t)}translateOnAxis(t,e){return bu.copy(t).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wu,t)}translateY(t){return this.translateOnAxis(Eu,t)}translateZ(t){return this.translateOnAxis(Tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$a.copy(t):$a.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(wr,$a,this.up):Ni.lookAt($a,wr,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(Ni),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Au),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zp),bl.child=t,this.dispatchEvent(bl),bl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Au),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,Fp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Bp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){let u=h[c];r(t.shapes,u)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,c=this.material.length;h<c;h++)o.push(r(t.materials,this.material[h]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];s.animations.push(r(t.animations,h))}}if(e){let o=a(t.geometries),h=a(t.materials),c=a(t.textures),l=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let h=[];for(let c in o){let l=o[c];delete l.metadata,h.push(l)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vn.DEFAULT_UP=new rt(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},kp={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=l.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kp)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Ka={h:0,s:0,l:0};function wl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Fe.workingColorSpace){if(t=Rp(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wl(a,r,t+1/3),this.g=wl(a,r,t),this.b=wl(a,r,t-1/3)}return Fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Nn){function n(r){r!==void 0&&parseFloat(r)<1&&ge("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ge("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ge("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let n=Bf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ge("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return Fe.workingToColorSpace(An.copy(this),t),Math.round(Oe(An.r*255,0,255))*65536+Math.round(Oe(An.g*255,0,255))*256+Math.round(Oe(An.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(An.copy(this),e);let n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r),h,c,l=(o+a)/2;if(o===a)h=0,c=0;else{let u=a-o;switch(c=l<=.5?u/(a+o):u/(2-a-o),a){case n:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-n)/u+2;break;case r:h=(n-s)/u+4;break}h/=6}return t.h=h,t.s=c,t.l=l,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Nn){Fe.workingToColorSpace(An.copy(this),t);let e=An.r,n=An.g,s=An.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(Ka);let n=_l($i.h,Ka.h,e),s=_l($i.s,Ka.s,e),r=_l($i.l,Ka.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new gt;gt.NAMES=Bf;var Vr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new gt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Gr=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new rt,Ui=new rt,El=new rt,Oi=new rt,zs=new rt,ks=new rt,Ru=new rt,Tl=new rt,Al=new rt,Rl=new rt,Cl=new je,Il=new je,Pl=new je,ts=class i{constructor(t=new rt,e=new rt,n=new rt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hi.subVectors(t,e),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hi.subVectors(s,e),Ui.subVectors(n,e),El.subVectors(t,e);let a=hi.dot(hi),o=hi.dot(Ui),h=hi.dot(El),c=Ui.dot(Ui),l=Ui.dot(El),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*h-o*l)*f,m=(a*l-o*h)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,h){return this.getBarycoord(t,e,n,s,Oi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Oi.x),h.addScaledVector(a,Oi.y),h.addScaledVector(o,Oi.z),h)}static getInterpolatedAttribute(t,e,n,s,r,a){return Cl.setScalar(0),Il.setScalar(0),Pl.setScalar(0),Cl.fromBufferAttribute(t,e),Il.fromBufferAttribute(t,n),Pl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Cl,r.x),a.addScaledVector(Il,r.y),a.addScaledVector(Pl,r.z),a}static isFrontFacing(t,e,n,s){return hi.subVectors(n,e),Ui.subVectors(t,e),hi.cross(Ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),hi.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;zs.subVectors(s,n),ks.subVectors(r,n),Tl.subVectors(t,n);let h=zs.dot(Tl),c=ks.dot(Tl);if(h<=0&&c<=0)return e.copy(n);Al.subVectors(t,s);let l=zs.dot(Al),u=ks.dot(Al);if(l>=0&&u<=l)return e.copy(s);let f=h*u-l*c;if(f<=0&&h>=0&&l<=0&&h-l>0)return a=h/(h-l),e.copy(n).addScaledVector(zs,a);Rl.subVectors(t,r);let d=zs.dot(Rl),m=ks.dot(Rl);if(m>=0&&d<=m)return e.copy(r);let x=d*c-h*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(ks,o);let p=l*m-d*u;if(p<=0&&u-l>=0&&d-m>=0)return Ru.subVectors(r,s),o=(u-l)/(u-l+(d-m)),e.copy(s).addScaledVector(Ru,o);let g=1/(p+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(zs,a).addScaledVector(ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bi=class{constructor(t=new rt(1/0,1/0,1/0),e=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Er),Qa.subVectors(this.max,Er),Vs.subVectors(t.a,Er),Gs.subVectors(t.b,Er),Hs.subVectors(t.c,Er),Ki.subVectors(Gs,Vs),ji.subVectors(Hs,Gs),ps.subVectors(Vs,Hs);let e=[0,-Ki.z,Ki.y,0,-ji.z,ji.y,0,-ps.z,ps.y,Ki.z,0,-Ki.x,ji.z,0,-ji.x,ps.z,0,-ps.x,-Ki.y,Ki.x,0,-ji.y,ji.x,0,-ps.y,ps.x,0];return!Ll(e,Vs,Gs,Hs,Qa)||(e=[1,0,0,0,1,0,0,0,1],!Ll(e,Vs,Gs,Hs,Qa))?!1:(to.crossVectors(Ki,ji),e=[to.x,to.y,to.z],Ll(e,Vs,Gs,Hs,Qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],ui=new rt,ja=new bi,Vs=new rt,Gs=new rt,Hs=new rt,Ki=new rt,ji=new rt,ps=new rt,Er=new rt,Qa=new rt,to=new rt,ms=new rt;function Ll(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),h=t.dot(ms),c=e.dot(ms),l=n.dot(ms);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>o)return!1}return!0}var cn=new rt,eo=new ie,Vp=0,Ye=class extends Si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lf,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=t!==void 0?Eh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ip(t,this.array)}};var Hr=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wr=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ln=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},Gp=new bi,Tr=new rt,Dl=new rt,di=class{constructor(t=new rt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(Dl)),this.expandByPoint(Tr.copy(t.center).sub(Dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hp=0,ni=new De,Nl=new vn,Ws=new rt,Zn=new bi,Ar=new bi,mn=new rt,Qe=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tp(t)?Wr:Hr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,n){return ni.makeTranslation(t,e,n),this.applyMatrix4(ni),this}scale(t,e,n){return ni.makeScale(t,e,n),this.applyMatrix4(ni),this}lookAt(t){return Nl.lookAt(t),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ln(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(t){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(mn.addVectors(Zn.min,Ar.min),Zn.expandByPoint(mn),mn.addVectors(Zn.max,Ar.max),Zn.expandByPoint(mn)):(Zn.expandByPoint(Ar.min),Zn.expandByPoint(Ar.max))}Zn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],h=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)mn.fromBufferAttribute(o,c),h&&(Ws.fromBufferAttribute(t,c),mn.add(Ws)),s=Math.max(s,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],h=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new rt,h[A]=new rt;let l=new rt,u=new rt,f=new rt,d=new ie,m=new ie,x=new ie,p=new rt,g=new rt;function _(A,E,T){c[A]=c[E]=c[T]=1,l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,T),d.fromBufferAttribute(r,A),m.fromBufferAttribute(r,E),x.fromBufferAttribute(r,T),u.sub(l),f.sub(l),m.sub(d),x.sub(d);let U=1/(m.x*x.y-x.x*m.y);isFinite(U)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(U),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(U),o[A].add(p),o[E].add(p),o[T].add(p),h[A].add(g),h[E].add(g),h[T].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,E=y.length;A<E;++A){let T=y[A],U=T.start,P=T.count;for(let R=U,N=U+P;R<N;R+=3)_(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let M=new rt,v=new rt,b=new rt,S=new rt;function w(A){b.fromBufferAttribute(s,A),S.copy(b);let E=o[A];M.copy(E),M.sub(b.multiplyScalar(b.dot(E))).normalize(),v.crossVectors(S,E);let U=v.dot(h[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,U)}for(let A=0,E=n.count;A<E;++A)c[A]&&w(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new rt,r=new rt,a=new rt,o=new rt,h=new rt,c=new rt,l=new rt,u=new rt;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),o.fromBufferAttribute(n,m),h.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(l),h.add(l),c.add(l),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,h.x,h.y,h.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(o,h){let c=o.array,l=o.itemSize,u=o.normalized,f=new c.constructor(h.length*l),d=0,m=0;for(let x=0,p=h.length;x<p;x++){o.isInterleavedBufferAttribute?d=h[x]*o.data.stride+o.offset:d=h[x]*l;for(let g=0;g<l;g++)f[m++]=c[d++]}return new Ye(f,l,u)}if(this.index===null)return ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let h=s[o],c=t(h,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let h=[],c=r[o];for(let l=0,u=c.length;l<u;l++){let f=c[l],d=t(f,n);h.push(d)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let c=n[h];t.data.attributes[h]=c.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],l=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];l.push(d.toJSON(t.data))}l.length>0&&(s[h]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let l=s[c];this.setAttribute(c,l.clone(e))}let r=t.morphAttributes;for(let c in r){let l=[],u=r[c];for(let f=0,d=u.length;f<d;f++)l.push(u[f].clone(e));this.morphAttributes[c]=l}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,l=a.length;c<l;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ul=new rt,Wp=new rt,Xp=new be,fi=class{constructor(t=new rt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ul.subVectors(n,e).cross(Wp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ul),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xp.getNormalMatrix(t),s=this.coplanarPoint(Ul).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qp=0,wi=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=cr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ih,this.blendDst=sh,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ge(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ge(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bi=new rt,Ol=new rt,no=new rt,io=new rt,Xr=class{constructor(t=new rt,e=new rt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ol.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),io.copy(this.origin).sub(Ol);let r=t.distanceTo(e)*.5,a=-this.direction.dot(no),o=io.dot(this.direction),h=-io.dot(no),c=io.lengthSq(),l=Math.abs(1-a*a),u,f,d,m;if(l>0)if(u=a*h-o,f=a*o-h,m=r*l,u>=0)if(f>=-m)if(f<=m){let x=1/l;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*h)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*h)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*h)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-h),r),d=-u*u+f*(f+2*h)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-h),r),d=f*(f+2*h)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-h),r),d=-u*u+f*(f+2*h)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ol).addScaledVector(no,f),d}intersectSphere(t,e){if(t.radius<0)return null;Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,h,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),l>=0?(r=(t.min.y-f.y)*l,a=(t.max.y-f.y)*l):(r=(t.max.y-f.y)*l,a=(t.min.y-f.y)*l),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,h=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,h=(t.min.z-f.z)*u),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,h=o.x,c=o.y,l=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=n.x-a.x,_=n.y-a.y,y=n.z-a.z,M=Math.abs(h),v=Math.abs(c),b=Math.abs(l),S,w,A,E,T,U,P,R,N,k,V,W;if(M>=v&&M>=b?(A=h,U=u,N=m,W=g,h>=0?(S=c,w=l,E=f,T=d,P=x,R=p,k=_,V=y):(S=l,w=c,E=d,T=f,P=p,R=x,k=y,V=_)):v>=b?(A=c,U=f,N=x,W=_,c>=0?(S=l,w=h,E=d,T=u,P=p,R=m,k=y,V=g):(S=h,w=l,E=u,T=d,P=m,R=p,k=g,V=y)):(A=l,U=d,N=p,W=y,l>=0?(S=h,w=c,E=u,T=f,P=m,R=x,k=g,V=_):(S=c,w=h,E=f,T=u,P=x,R=m,k=_,V=g)),A===0)return null;let D=S/A,z=w/A,L=1/A,F=E-D*U,q=T-z*U,G=P-D*N,H=R-z*N,et=k-D*W,at=V-z*W,J=et*H-at*G,j=F*at-q*et,st=G*q-H*F;if(s){if(J<0||j<0||st<0)return null}else if((J<0||j<0||st<0)&&(J>0||j>0||st>0))return null;let it=J+j+st;if(it===0)return null;let ft=L*(J*U+j*N+st*W);return(it>0?ft<0:ft>0)?null:this.at(ft/it,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$n=class extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Cu=new De,gs=new Xr,so=new di,Iu=new rt,ro=new rt,ao=new rt,oo=new rt,Fl=new rt,co=new rt,Pu=new rt,lo=new rt,pe=class extends vn{constructor(t=new Qe,e=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){co.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let l=o[h],u=r[h];l!==0&&(Fl.fromBufferAttribute(u,t),a?co.addScaledVector(Fl,l):co.addScaledVector(Fl.sub(e),l))}e.add(co)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(so.containsPoint(gs.origin)===!1&&(gs.intersectSphere(so,Iu)===null||gs.origin.distanceToSquared(Iu)>(t.far-t.near)**2))&&(Cu.copy(r).invert(),gs.copy(t.ray).applyMatrix4(Cu),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,v=y;M<v;M+=3){let b=o.getX(M),S=o.getX(M+1),w=o.getX(M+2);s=ho(this,g,t,n,c,l,u,b,S,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=o.getX(p),y=o.getX(p+1),M=o.getX(p+2);s=ho(this,a,t,n,c,l,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(h.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,v=y;M<v;M+=3){let b=M,S=M+1,w=M+2;s=ho(this,g,t,n,c,l,u,b,S,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(h.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=p,y=p+1,M=p+2;s=ho(this,a,t,n,c,l,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Yp(i,t,e,n,s,r,a,o){let h;if(t.side===Bn?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,t.side===rs,o),h===null)return null;lo.copy(o),lo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(lo);return c<e.near||c>e.far?null:{distance:c,point:lo.clone(),object:i}}function ho(i,t,e,n,s,r,a,o,h,c){i.getVertexPosition(o,ro),i.getVertexPosition(h,ao),i.getVertexPosition(c,oo);let l=Yp(i,t,e,n,ro,ao,oo,Pu);if(l){let u=new rt;ts.getBarycoord(Pu,ro,ao,oo,u),s&&(l.uv=ts.getInterpolatedAttribute(s,o,h,c,u,new ie)),r&&(l.uv1=ts.getInterpolatedAttribute(r,o,h,c,u,new ie)),a&&(l.normal=ts.getInterpolatedAttribute(a,o,h,c,u,new rt),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let f={a:o,b:h,c,normal:new rt,materialIndex:0};ts.getNormal(ro,ao,oo,f.normal),l.face=f,l.barycoord=u}return l}var _s=class extends Vn{constructor(t=null,e=1,n=1,s,r,a,o,h,c=xn,l=xn,u,f){super(null,a,o,h,c,l,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ms=class extends Ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xs=new De,Lu=new De,uo=[],Du=new bi,Zp=new De,Rr=new pe,Cr=new di,ys=class extends pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),Du.copy(t.boundingBox).applyMatrix4(Xs),this.boundingBox.union(Du)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),Cr.copy(t.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),t.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),Lu.multiplyMatrices(n,Xs),Rr.matrixWorld=Lu,Rr.raycast(t,uo);for(let a=0,o=uo.length;a<o;a++){let h=uo[a];h.instanceId=r,h.object=this,e.push(h)}uo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _s(new Float32Array(s*this.count),s,this.count,pc,ri));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,h=s*t;return r[h]=o,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xs=new di,Jp=new ie(.5,.5),fo=new rt,Ei=class{constructor(t=new fi,e=new fi,n=new fi,s=new fi,r=new fi,a=new fi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],h=r[2],c=r[3],l=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],_=r[12],y=r[13],M=r[14],v=r[15];if(s[0].setComponents(c-a,d-l,g-m,v-_).normalize(),s[1].setComponents(c+a,d+l,g+m,v+_).normalize(),s[2].setComponents(c+o,d+u,g+x,v+y).normalize(),s[3].setComponents(c-o,d-u,g-x,v-y).normalize(),n)s[4].setComponents(h,f,p,M).normalize(),s[5].setComponents(c-h,d-f,g-p,v-M).normalize();else if(s[4].setComponents(c-h,d-f,g-p,v-M).normalize(),e===ii)s[5].setComponents(c+h,d+f,g+p,v+M).normalize();else if(e===Qs)s[5].setComponents(h,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=Jp.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fo.x=s.normal.x>0?t.max.x:t.min.x,fo.y=s.normal.y>0?t.max.y:t.min.y,fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nu=new De,Oo=class i{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Nu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(Nu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ei),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var si=class extends wi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fo=new rt,Bo=new rt,Uu=new De,Ir=new Xr,po=new di,Bl=new rt,Ou=new rt,zo=class extends vn{constructor(t=new Qe,e=new si){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Fo.fromBufferAttribute(e,s-1),Bo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Fo.distanceTo(Bo);t.setAttribute("lineDistance",new ln(n,1))}else ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(s),po.radius+=r,t.ray.intersectsSphere(po)===!1)return;Uu.copy(s).invert(),Ir.copy(t.ray).applyMatrix4(Uu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,c=this.isLineSegments?2:1,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let x=d,p=m-1;x<p;x+=c){let g=l.getX(x),_=l.getX(x+1),y=mo(this,t,Ir,h,g,_,x);y&&e.push(y)}if(this.isLineLoop){let x=l.getX(m-1),p=l.getX(d),g=mo(this,t,Ir,h,x,p,m-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=d,p=m-1;x<p;x+=c){let g=mo(this,t,Ir,h,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=mo(this,t,Ir,h,m-1,d,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Fo.fromBufferAttribute(o,s),Bo.fromBufferAttribute(o,r),e.distanceSqToSegment(Fo,Bo,Bl,Ou)>n)return;Bl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Bl);if(!(c<t.near||c>t.far))return{distance:c,point:Ou.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Fu=new rt,Bu=new rt,pi=class extends zo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Fu.fromBufferAttribute(e,s),Bu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Fu.distanceTo(Bu);t.setAttribute("lineDistance",new ln(n,1))}else ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qr=class extends Vn{constructor(t=[],e=As,n,s,r,a,o,h,c,l){super(t,e,n,s,r,a,o,h,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Vi=class extends Vn{constructor(t,e,n=gi,s,r,a,o=xn,h=xn,c,l=ki,u=1){if(l!==ki&&l!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,h,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Yr=class extends Vi{constructor(t,e=gi,n=As,s,r,a=xn,o=xn,h,c=ki){let l={width:t,height:t,depth:1},u=[l,l,l,l,l,l];super(t,t,e,n,s,r,a,o,h,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Zr=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ir=class i extends Qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],c=[],l=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new ln(c,3)),this.setAttribute("normal",new ln(l,3)),this.setAttribute("uv",new ln(u,2));function m(x,p,g,_,y,M,v,b,S,w,A){let E=M/S,T=v/w,U=M/2,P=v/2,R=b/2,N=S+1,k=w+1,V=0,W=0,D=new rt;for(let z=0;z<k;z++){let L=z*T-P;for(let F=0;F<N;F++){let q=F*E-U;D[x]=q*_,D[p]=L*y,D[g]=R,c.push(D.x,D.y,D.z),D[x]=0,D[p]=0,D[g]=b>0?1:-1,l.push(D.x,D.y,D.z),u.push(F/S),u.push(1-z/w),V+=1}}for(let z=0;z<w;z++)for(let L=0;L<S;L++){let F=f+L+N*z,q=f+L+N*(z+1),G=f+(L+1)+N*(z+1),H=f+(L+1)+N*z;h.push(F,q,H),h.push(q,G,H),W+=6}o.addGroup(d,W,A),d+=W,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ge("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,h=r-1,c;for(;o<=h;)if(s=Math.floor(o+(h-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let l=n[s],f=n[s+1]-l,d=(a-l)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),h=e||(a.isVector2?new ie:new rt);return h.copy(o).sub(a).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new rt,s=[],r=[],a=[],o=new rt,h=new De;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new rt)}r[0]=new rt,a[0]=new rt;let c=Number.MAX_VALUE,l=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Oe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Oe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(h.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},sr=class extends Kn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=h}getPoint(t,e=new ie){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=h-this.aX,d=c-this.aY;h=f*l-d*u+this.aX,c=f*u+d*l+this.aY}return n.set(h,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ko=class extends sr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Th(){let i=0,t=0,e=0,n=0;function s(r,a,o,h){i=r,t=o,e=-3*r+3*a-2*o-h,n=2*r-2*a+o+h}return{initCatmullRom:function(r,a,o,h,c){s(a,o,c*(o-r),c*(h-a))},initNonuniformCatmullRom:function(r,a,o,h,c,l,u){let f=(a-r)/c-(o-r)/(c+l)+(o-a)/l,d=(o-a)/l-(h-a)/(l+u)+(h-o)/u;f*=l,d*=l,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var zu=new rt,ku=new rt,zl=new Th,kl=new Th,Vl=new Th,Vo=class extends Kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new rt){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:h===0&&o===r-1&&(o=r-2,h=1);let c,l;this.closed||o>0?c=s[(o-1)%r]:(ku.subVectors(s[0],s[1]).add(s[0]),c=ku);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?l=s[(o+2)%r]:(zu.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=zu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(l),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),zl.initNonuniformCatmullRom(c.x,u.x,f.x,l.x,m,x,p),kl.initNonuniformCatmullRom(c.y,u.y,f.y,l.y,m,x,p),Vl.initNonuniformCatmullRom(c.z,u.z,f.z,l.z,m,x,p)}else this.curveType==="catmullrom"&&(zl.initCatmullRom(c.x,u.x,f.x,l.x,this.tension),kl.initCatmullRom(c.y,u.y,f.y,l.y,this.tension),Vl.initCatmullRom(c.z,u.z,f.z,l.z,this.tension));return n.set(zl.calc(h),kl.calc(h),Vl.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,h=i*o;return(2*e-2*n+r+a)*h+(-3*e+3*n-2*r-a)*o+r*i+e}function $p(i,t){let e=1-i;return e*e*t}function Kp(i,t){return 2*(1-i)*i*t}function jp(i,t){return i*i*t}function Dr(i,t,e,n){return $p(i,t)+Kp(i,e)+jp(i,n)}function Qp(i,t){let e=1-i;return e*e*e*t}function t0(i,t){let e=1-i;return 3*e*e*i*t}function e0(i,t){return 3*(1-i)*i*i*t}function n0(i,t){return i*i*i*t}function Nr(i,t,e,n,s){return Qp(i,t)+t0(i,e)+e0(i,n)+n0(i,s)}var Jr=class extends Kn{constructor(t=new ie,e=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ie){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,s.x,r.x,a.x,o.x),Nr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Go=class extends Kn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,s.x,r.x,a.x,o.x),Nr(t,s.y,r.y,a.y,o.y),Nr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$r=class extends Kn{constructor(t=new ie,e=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ie){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ie){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends Kn{constructor(t=new rt,e=new rt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends Kn{constructor(t=new ie,e=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ie){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends Kn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y),Dr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jr=class extends Kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ie){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,h=s[a===0?a:a-1],c=s[a],l=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Vu(o,h.x,c.x,l.x,u.x),Vu(o,h.y,c.y,l.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ie().fromArray(s))}return this}},Gu=Object.freeze({__proto__:null,ArcCurve:ko,CatmullRomCurve3:Vo,CubicBezierCurve:Jr,CubicBezierCurve3:Go,EllipseCurve:sr,LineCurve:$r,LineCurve3:Ho,QuadraticBezierCurve:Kr,QuadraticBezierCurve3:Wo,SplineCurve:jr}),Xo=class extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],h=o.getLength(),c=h===0?0:1-a/h;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,h=a.getPoints(o);for(let c=0;c<h.length;c++){let l=h[c];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Gu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qr=class extends Xo{constructor(t){super(),this.type="Path",this.currentPoint=new ie,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $r(this.currentPoint.clone(),new ie(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Kr(this.currentPoint.clone(),new ie(t,e),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Jr(this.currentPoint.clone(),new ie(t,e),new ie(n,s),new ie(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new jr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+o,e+h,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,h){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+c,e+l,n,s,r,a,o,h),this}absellipse(t,e,n,s,r,a,o,h){let c=new sr(t,e,n,s,r,a,o,h);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},es=class extends Qr{constructor(t){super(t),this.uuid=ur(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Qr().fromJSON(s))}return this}};function i0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=zf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,h,c;if(n&&(r=c0(i,t,r,e)),i.length>80*e){o=i[0],h=i[1];let l=o,u=h;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<o&&(o=d),m<h&&(h=m),d>l&&(l=d),m>u&&(u=m)}c=Math.max(l-o,u-h),c=c!==0?32767/c:0}return ta(r,a,e,o,h,c,0),a}function zf(i,t,e,n,s){let r;if(s===M0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Hu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Hu(a/n|0,i[a],i[a+1],r);return r&&rr(r,r.next)&&(na(r),r=r.next),r}function vs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(rr(e,e.next)||nn(e.prev,e,e.next)===0)){if(na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ta(i,t,e,n,s,r,a){if(!i)return;!a&&r&&d0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let h=i.prev,c=i.next;if(r?r0(i,n,s,r):s0(i)){t.push(h.i,i.i,c.i),na(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=a0(vs(i),t),ta(i,t,e,n,s,r,2)):a===2&&o0(i,t,e,n,s,r):ta(vs(i),t,e,n,s,r,1);break}}}function s0(i){let t=i.prev,e=i,n=i.next;if(nn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,h=e.y,c=n.y,l=Math.min(s,r,a),u=Math.min(o,h,c),f=Math.max(s,r,a),d=Math.max(o,h,c),m=n.next;for(;m!==t;){if(m.x>=l&&m.x<=f&&m.y>=u&&m.y<=d&&Pr(s,o,r,h,a,c,m.x,m.y)&&nn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function r0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(nn(s,r,a)>=0)return!1;let o=s.x,h=r.x,c=a.x,l=s.y,u=r.y,f=a.y,d=Math.min(o,h,c),m=Math.min(l,u,f),x=Math.max(o,h,c),p=Math.max(l,u,f),g=Yl(d,m,t,e,n),_=Yl(x,p,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=g&&M&&M.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&Pr(o,l,h,u,c,f,y.x,y.y)&&nn(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&Pr(o,l,h,u,c,f,M.x,M.y)&&nn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&Pr(o,l,h,u,c,f,y.x,y.y)&&nn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&Pr(o,l,h,u,c,f,M.x,M.y)&&nn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function a0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!rr(n,s)&&Vf(n,e,e.next,s)&&ea(n,s)&&ea(s,n)&&(t.push(n.i,e.i,s.i),na(e),na(e.next),e=i=s),e=e.next}while(e!==i);return vs(e)}function o0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&g0(a,o)){let h=Gf(a,o);a=vs(a,a.next),h=vs(h,h.next),ta(a,t,e,n,s,r,0),ta(h,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function c0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,h=r<a-1?t[r+1]*n:i.length,c=zf(i,o,h,n,!1);c===c.next&&(c.steiner=!0),s.push(m0(c))}s.sort(l0);for(let r=0;r<s.length;r++)e=h0(s[r],e);return e}function l0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function h0(i,t){let e=u0(i,t);if(!e)return t;let n=Gf(e,i);return vs(n,n.next),vs(e,e.next)}function u0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(rr(i,e))return e;do{if(rr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,h=a.x,c=a.y,l=1/0;e=a;do{if(n>=e.x&&e.x>=h&&n!==e.x&&kf(s<c?n:r,s,h,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ea(e,i)&&(u<l||u===l&&(e.x>a.x||e.x===a.x&&f0(a,e)))&&(a=e,l=u)}e=e.next}while(e!==o);return a}function f0(i,t){return nn(i.prev,i,t.prev)<0&&nn(t.next,i,i.next)<0}function d0(i,t,e,n){let s=i;do s.z===0&&(s.z=Yl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,p0(s)}function p0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let h=e;for(;o>0||h>0&&a;)o!==0&&(h===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Yl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function m0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function kf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Pr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&kf(i,t,e,n,s,r,a,o)}function g0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!x0(i,t)&&(ea(i,t)&&ea(t,i)&&_0(i,t)&&(nn(i.prev,i,t.prev)||nn(i,t.prev,t))||rr(i,t)&&nn(i.prev,i,i.next)>0&&nn(t.prev,t,t.next)>0)}function nn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function rr(i,t){return i.x===t.x&&i.y===t.y}function Vf(i,t,e,n){let s=xo(nn(i,t,e)),r=xo(nn(i,t,n)),a=xo(nn(e,n,i)),o=xo(nn(e,n,t));return!!(s!==r&&a!==o||s===0&&go(i,e,t)||r===0&&go(i,n,t)||a===0&&go(e,i,n)||o===0&&go(e,t,n))}function go(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xo(i){return i>0?1:i<0?-1:0}function x0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Vf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ea(i,t){return nn(i.prev,i,i.next)<0?nn(i,t,i.next)>=0&&nn(i,i.prev,t)>=0:nn(i,t,i.prev)<0||nn(i,i.next,t)<0}function _0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Gf(i,t){let e=Zl(i.i,i.x,i.y),n=Zl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Hu(i,t,e,n){let s=Zl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function M0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Jl=class{static triangulate(t,e,n=2){return i0(t,e,n)}},$s=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Wu(t),Xu(n,t);let a=t.length;e.forEach(Wu);for(let h=0;h<e.length;h++)s.push(a),a+=e[h].length,Xu(n,e[h]);let o=Jl.triangulate(n,s);for(let h=0;h<o.length;h+=3)r.push(o.slice(h,h+3));return r}};function Wu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Xu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ia=class i extends Qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),h=Math.floor(s),c=o+1,l=h+1,u=t/o,f=e/h,d=[],m=[],x=[],p=[];for(let g=0;g<l;g++){let _=g*f-a;for(let y=0;y<c;y++){let M=y*u-r;m.push(M,-_,0),x.push(0,0,1),p.push(y/o),p.push(1-g/h)}}for(let g=0;g<h;g++)for(let _=0;_<o;_++){let y=_+c*g,M=_+c*(g+1),v=_+1+c*(g+1),b=_+1+c*g;d.push(y,M,b),d.push(M,v,b)}this.setIndex(d),this.setAttribute("position",new ln(m,3)),this.setAttribute("normal",new ln(x,3)),this.setAttribute("uv",new ln(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ss=class i extends Qe{constructor(t=new es([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,h=0;if(Array.isArray(t)===!1)c(t);else for(let l=0;l<t.length;l++)c(t[l]),this.addGroup(o,h,l),o+=h,h=0;this.setIndex(n),this.setAttribute("position",new ln(s,3)),this.setAttribute("normal",new ln(r,3)),this.setAttribute("uv",new ln(a,2));function c(l){let u=s.length/3,f=l.extractPoints(e),d=f.shape,m=f.holes;$s.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let _=m[p];$s.isClockWise(_)===!0&&(m[p]=_.reverse())}let x=$s.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let _=m[p];d=d.concat(_)}for(let p=0,g=d.length;p<g;p++){let _=d[p];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let p=0,g=x.length;p<g;p++){let _=x[p],y=_[0]+u,M=_[1]+u,v=_[2]+u;n.push(y,M,v),h+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return y0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function y0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var bs=class i extends Qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(a+o,Math.PI),c=0,l=[],u=new rt,f=new rt,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let _=[],y=g/n,M=a+y*o,v=t*Math.cos(M),b=Math.sqrt(t*t-v*v),S=0;g===0&&a===0?S=.5/e:g===n&&h===Math.PI&&(S=-.5/e);for(let w=0;w<=e;w++){let A=w/e,E=s+A*r;u.x=-b*Math.cos(E),u.y=v,u.z=b*Math.sin(E),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(A+S,1-y),_.push(c++)}l.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let y=l[g][_+1],M=l[g][_],v=l[g+1][_],b=l[g+1][_+1];(g!==0||a>0)&&d.push(y,M,b),(g!==n-1||h<Math.PI)&&d.push(M,v,b)}this.setIndex(d),this.setAttribute("position",new ln(m,3)),this.setAttribute("normal",new ln(x,3)),this.setAttribute("uv",new ln(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(qu(s))s.isRenderTargetTexture?(ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(qu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Rn(i){let t={};for(let e=0;e<i.length;e++){let n=Cs(i[e]);for(let s in n)t[s]=n[s]}return t}function qu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function v0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ah(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}var Hf={clone:Cs,merge:Rn},S0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S0,this.fragmentShader=b0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=v0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new be().fromArray(s.value);break;case"m4":this.uniforms[n].value=new De().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qo=class extends Hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Fn=class extends wi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new gt(16777215),this.specular=new gt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=ua,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ie=class extends wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=ua,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yo=class extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zo=class extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _o(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jo=class extends ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wl,endingEnd:Wl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],h=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xl:r=t,o=2*e-n;break;case ql:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Xl:a=t,h=2*n-e;break;case ql:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let c=(n-e)*.5,l=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(h-n),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,c=h-o,l=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,_=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-d)*p+(1.5+d)*x+.5*m,M=d*p-d*x;for(let v=0;v!==o;++v)r[v]=g*a[l+v]+_*a[c+v]+y*a[h+v]+M*a[u+v];return r}},$o=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,c=h-o,l=(n-e)/(s-e),u=1-l;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[h+f]*l;return r}},Ko=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},jo=class extends ns{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,c=h-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let m=(n-e)/(s-e),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[h+p]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[h+m],g=d*f+m*2,_=u[g],y=u[g+1],M=t*f+m*2,v=l[M],b=l[M+1],S=E0(n,e,_,v,s);r[m]=Wf(S,x,y,b,p)}return r}};function Wf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function w0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function E0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Wf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let h=w0(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-o/h))}return r}var jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qs(e,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qs(t.times,Array),values:qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_o(t.settings)&&(n.settings={inTangents:qs(t.settings.inTangents,Array),outTangents:qs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new jo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case Po:e=this.InterpolantFactoryMethodLinear;break;case vo:e=this.InterpolantFactoryMethodSmooth;break;case Hl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ge("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return vo;case this.InterpolantFactoryMethodBezier:return Hl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_o(this.settings)&&(Yu(this.settings.inTangents,t),Yu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_o(this.settings)&&(Zu(this.settings.inTangents,t),Zu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ye("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ye("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){ye("KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(a!==null&&a>h){ye("KeyframeTrack: Out of order keys.",this,o,h,a),t=!1;break}a=h}if(s!==void 0&&Ap(s))for(let o=0,h=s.length;o!==h;++o){let c=s[o];if(isNaN(c)){ye("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vo,r=t.length-1,a=1;for(let o=1;o<r;++o){let h=!1,c=t[o],l=t[o+1];if(c!==l&&(o!==1||c!==t[0]))if(s)h=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){h=!0;break}}}if(h){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,h=a*n,c=0;c!==n;++c)e[h+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_o(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Zu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Po;var is=class extends jn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Ur;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};Qo.prototype.ValueTypeName="color";var tc=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};tc.prototype.ValueTypeName="number";var ec=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(n-e)/(s-e),c=t*o;for(let l=c+o;c!==l;c+=4)On.slerpFlat(r,0,a,c-o,a,c,h);return r}},sa=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends jn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Ur;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};nc.prototype.ValueTypeName="vector";var ic=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,h,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){let u=c.indexOf(l);return u!==-1&&c.splice(u,2),this},this.getHandler=function(l){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(l))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xf=new ic,sc=class{constructor(t){this.manager=t!==void 0?t:Xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ra=class extends vn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},aa=class extends ra{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gl=new De,Ju=new rt,$u=new rt,rc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ju),$u.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($u),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Gl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,h=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+h,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+h,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Gl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Mo=new rt,yo=new On,yi=new rt,oa=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Mo,yo,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,yo,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Mo,yo,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,yo,yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qi=new rt,Ku=new ie,ju=new ie,Un=class extends oa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,Ku,ju),e.subVectors(ju,Ku)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/c,s*=a.width/h,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ca=class extends oa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=l*this.view.offsetY,h=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$l=class extends rc{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},la=class extends ra{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new $l}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ha=class extends Qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ys=-90,Zs=1,ar=class extends vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(Ys,Zs,t,e);s.layers=this.layers,this.add(s);let r=new Un(Ys,Zs,t,e);r.layers=this.layers,this.add(r);let a=new Un(Ys,Zs,t,e);a.layers=this.layers,this.add(a);let o=new Un(Ys,Zs,t,e);o.layers=this.layers,this.add(o);let h=new Un(Ys,Zs,t,e);h.layers=this.layers,this.add(h);let c=new Un(Ys,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,h]=e;for(let c of e)this.remove(c);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,h,c,l]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ac=class extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Rh="\\[\\]\\.:\\/",T0=new RegExp("["+Rh+"]","g"),Ch="[^"+Rh+"]",A0="[^"+Rh.replace("\\.","")+"]",R0=/((?:WC+[\/:])*)/.source.replace("WC",Ch),C0=/(WCOD+)?/.source.replace("WCOD",A0),I0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),P0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),L0=new RegExp("^"+R0+C0+I0+P0+"$"),D0=["material","materials","bones","map"],Kl=class{constructor(t,e,n){let s=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(T0,"")}static parseTrackName(t){let e=L0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);D0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let h=n(o.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===c){c=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Kl;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IM=new Float32Array(1);var Uh=class Uh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Uh.prototype.isMatrix2=!0;var jl=Uh;function Ih(i,t,e,n){let s=N0(n);switch(e){case gh:return i*t;case pc:return i*t/s.components*s.byteLength;case mc:return i*t/s.components*s.byteLength;case as:return i*t*2/s.components*s.byteLength;case gc:return i*t*2/s.components*s.byteLength;case xh:return i*t*3/s.components*s.byteLength;case Qn:return i*t*4/s.components*s.byteLength;case xc:return i*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:case vc:return Math.max(i,16)*Math.max(t,8)/4;case _c:case yc:return Math.max(i,8)*Math.max(t,8)/2;case Sc:case bc:case Ec:case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wc:case _a:case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gc:case Hc:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xc:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ma:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function N0(i){switch(i){case Wn:case fh:return{byteLength:1,components:1};case hr:case dh:case xi:return{byteLength:2,components:1};case fc:case dc:return{byteLength:2,components:4};case gi:case uc:case ri:return{byteLength:4,components:1};case ph:case mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function dd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function O0(i){let t=new WeakMap;function e(o,h){let c=o.array,l=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,c,l),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,h,c){let l=h.array,u=h.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,l);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(c,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(i.deleteBuffer(h.buffer),t.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=t.get(o);(!l||l.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,h),c.version=o.version}}return{get:s,remove:r,update:a}}var F0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B0=`#ifdef USE_ALPHAHASH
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
#endif`,z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H0=`#ifdef USE_AOMAP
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
#endif`,W0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X0=`#ifdef USE_BATCHING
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
#endif`,q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$0=`#ifdef USE_IRIDESCENCE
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
#endif`,K0=`#ifdef USE_BUMPMAP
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,am=`#define PI 3.141592653589793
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
} // validated`,om=`vec3 transformedNormal = objectNormal;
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
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bm=`#ifdef USE_GRADIENTMAP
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
}`,wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dm=`PhysicalMaterial material;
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
#endif`,Nm=`uniform sampler2D dfgLUT;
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
}`,Um=`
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qm=`#if defined( USE_POINTS_UV )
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
#endif`,Ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$m=`#if defined( USE_MORPHCOLORS )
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
#endif`,Km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r1=`#ifdef USE_NORMALMAP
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
#endif`,a1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v1=`float getShadowMask() {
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
}`,S1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b1=`#ifdef USE_SKINNING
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
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E1=`#ifdef USE_SKINNING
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
#endif`,T1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#ifdef USE_TRANSMISSION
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F1=`uniform sampler2D t2D;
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z1=`uniform float backgroundBlurriness;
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`#include <common>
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
}`,H1=`#if DEPTH_PACKING == 3200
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
}`,W1=`#define DISTANCE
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
}`,X1=`#define DISTANCE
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z1=`uniform float scale;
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
}`,J1=`uniform vec3 diffuse;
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
}`,$1=`#include <common>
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
}`,K1=`uniform vec3 diffuse;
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
}`,j1=`#define LAMBERT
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
}`,Q1=`#define LAMBERT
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
}`,tg=`#define MATCAP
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
}`,eg=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,ig=`#define NORMAL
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
}`,sg=`#define PHONG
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
}`,rg=`#define PHONG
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
}`,ag=`#define STANDARD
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
}`,og=`#define STANDARD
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
}`,cg=`#define TOON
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
}`,lg=`#define TOON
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
}`,hg=`uniform float size;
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,dg=`uniform vec3 color;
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
}`,pg=`uniform float rotation;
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
}`,mg=`uniform vec3 diffuse;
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
}`,Re={alphahash_fragment:F0,alphahash_pars_fragment:B0,alphamap_fragment:z0,alphamap_pars_fragment:k0,alphatest_fragment:V0,alphatest_pars_fragment:G0,aomap_fragment:H0,aomap_pars_fragment:W0,batching_pars_vertex:X0,batching_vertex:q0,begin_vertex:Y0,beginnormal_vertex:Z0,bsdfs:J0,iridescence_fragment:$0,bumpmap_pars_fragment:K0,clipping_planes_fragment:j0,clipping_planes_pars_fragment:Q0,clipping_planes_pars_vertex:tm,clipping_planes_vertex:em,color_fragment:nm,color_pars_fragment:im,color_pars_vertex:sm,color_vertex:rm,common:am,defaultnormal_vertex:om,displacementmap_pars_vertex:cm,displacementmap_vertex:lm,emissivemap_fragment:hm,emissivemap_pars_fragment:um,colorspace_fragment:fm,colorspace_pars_fragment:dm,envmap_fragment:pm,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Rm,envmap_vertex:_m,fog_vertex:Mm,fog_pars_vertex:ym,fog_fragment:vm,fog_pars_fragment:Sm,gradientmap_pars_fragment:bm,lightmap_pars_fragment:wm,lights_lambert_fragment:Em,lights_lambert_pars_fragment:Tm,lights_pars_begin:Am,lights_toon_fragment:Cm,lights_toon_pars_fragment:Im,lights_phong_fragment:Pm,lights_phong_pars_fragment:Lm,lights_physical_fragment:Dm,lights_physical_pars_fragment:Nm,lights_fragment_begin:Um,lights_fragment_maps:Om,lights_fragment_end:Fm,lightprobes_pars_fragment:Bm,logdepthbuf_fragment:zm,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:Vm,logdepthbuf_vertex:Gm,map_fragment:Hm,map_pars_fragment:Wm,map_particle_fragment:Xm,map_particle_pars_fragment:qm,metalnessmap_fragment:Ym,metalnessmap_pars_fragment:Zm,morphinstance_vertex:Jm,morphcolor_vertex:$m,morphnormal_vertex:Km,morphtarget_pars_vertex:jm,morphtarget_vertex:Qm,normal_fragment_begin:t1,normal_fragment_maps:e1,normal_pars_fragment:n1,normal_pars_vertex:i1,normal_vertex:s1,normalmap_pars_fragment:r1,clearcoat_normal_fragment_begin:a1,clearcoat_normal_fragment_maps:o1,clearcoat_pars_fragment:c1,iridescence_pars_fragment:l1,opaque_fragment:h1,packing:u1,premultiplied_alpha_fragment:f1,project_vertex:d1,dithering_fragment:p1,dithering_pars_fragment:m1,roughnessmap_fragment:g1,roughnessmap_pars_fragment:x1,shadowmap_pars_fragment:_1,shadowmap_pars_vertex:M1,shadowmap_vertex:y1,shadowmask_pars_fragment:v1,skinbase_vertex:S1,skinning_pars_vertex:b1,skinning_vertex:w1,skinnormal_vertex:E1,specularmap_fragment:T1,specularmap_pars_fragment:A1,tonemapping_fragment:R1,tonemapping_pars_fragment:C1,transmission_fragment:I1,transmission_pars_fragment:P1,uv_pars_fragment:L1,uv_pars_vertex:D1,uv_vertex:N1,worldpos_vertex:U1,background_vert:O1,background_frag:F1,backgroundCube_vert:B1,backgroundCube_frag:z1,cube_vert:k1,cube_frag:V1,depth_vert:G1,depth_frag:H1,distance_vert:W1,distance_frag:X1,equirect_vert:q1,equirect_frag:Y1,linedashed_vert:Z1,linedashed_frag:J1,meshbasic_vert:$1,meshbasic_frag:K1,meshlambert_vert:j1,meshlambert_frag:Q1,meshmatcap_vert:tg,meshmatcap_frag:eg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:rg,meshphysical_vert:ag,meshphysical_frag:og,meshtoon_vert:cg,meshtoon_frag:lg,points_vert:hg,points_frag:ug,shadow_vert:fg,shadow_frag:dg,sprite_vert:pg,sprite_frag:mg},Qt={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},Ri={basic:{uniforms:Rn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:Rn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:Rn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:Rn([Qt.common,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.roughnessmap,Qt.metalnessmap,Qt.fog,Qt.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:Rn([Qt.common,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.gradientmap,Qt.fog,Qt.lights,{emissive:{value:new gt(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:Rn([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:Rn([Qt.points,Qt.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:Rn([Qt.common,Qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:Rn([Qt.common,Qt.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:Rn([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:Rn([Qt.sprite,Qt.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distance:{uniforms:Rn([Qt.common,Qt.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distance_vert,fragmentShader:Re.distance_frag},shadow:{uniforms:Rn([Qt.lights,Qt.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};Ri.physical={uniforms:Rn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};var Zc={r:0,b:0,g:0},gg=new De,pd=new be;pd.set(-1,0,0,0,1,0,0,0,1);function xg(i,t,e,n,s,r){let a=new gt(0),o=s===!0?0:1,h,c,l=null,u=0,f=null;function d(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let M=_.backgroundBlurriness>0;y=t.get(y,M)}return y}function m(_){let y=!1,M=d(_);M===null?p(a,o):M&&M.isColor&&(p(M,1),y=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,y){let M=d(y);M&&M.isCubeTexture?(c===void 0&&(c=new pe(new ir(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Cs(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,b,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pd),c.material.toneMapped=Fe.getTransfer(M.colorSpace)!==Xe,(l!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,l=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new pe(new ia(2,2),new Hn({name:"BackgroundMaterial",uniforms:Cs(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=Fe.getTransfer(M.colorSpace)!==Xe,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(l!==M||u!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,l=M,u=M.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null))}function p(_,y){_.getRGB(Zc,Ah(i)),e.buffers.color.setClear(Zc.r,Zc.g,Zc.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),o=y,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:m,addToRenderList:x,dispose:g}}function _g(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(T,U,P,R,N){let k=!1,V=u(T,R,P,U);r!==V&&(r=V,c(r.object)),k=d(T,R,P,N),k&&m(T,R,P,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(T,U,P,R),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function h(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function l(T){return i.deleteVertexArray(T)}function u(T,U,P,R){let N=R.wireframe===!0,k=n[U.id];k===void 0&&(k={},n[U.id]=k);let V=T.isInstancedMesh===!0?T.id:0,W=k[V];W===void 0&&(W={},k[V]=W);let D=W[P.id];D===void 0&&(D={},W[P.id]=D);let z=D[N];return z===void 0&&(z=f(h()),D[N]=z),z}function f(T){let U=[],P=[],R=[];for(let N=0;N<e;N++)U[N]=0,P[N]=0,R[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:R,object:T,attributes:{},index:null}}function d(T,U,P,R){let N=r.attributes,k=U.attributes,V=0,W=P.getAttributes();for(let D in W)if(W[D].location>=0){let L=N[D],F=k[D];if(F===void 0&&(D==="instanceMatrix"&&T.instanceMatrix&&(F=T.instanceMatrix),D==="instanceColor"&&T.instanceColor&&(F=T.instanceColor)),L===void 0||L.attribute!==F||F&&L.data!==F.data)return!0;V++}return r.attributesNum!==V||r.index!==R}function m(T,U,P,R){let N={},k=U.attributes,V=0,W=P.getAttributes();for(let D in W)if(W[D].location>=0){let L=k[D];L===void 0&&(D==="instanceMatrix"&&T.instanceMatrix&&(L=T.instanceMatrix),D==="instanceColor"&&T.instanceColor&&(L=T.instanceColor));let F={};F.attribute=L,L&&L.data&&(F.data=L.data),N[D]=F,V++}r.attributes=N,r.attributesNum=V,r.index=R}function x(){let T=r.newAttributes;for(let U=0,P=T.length;U<P;U++)T[U]=0}function p(T){g(T,0)}function g(T,U){let P=r.newAttributes,R=r.enabledAttributes,N=r.attributeDivisors;P[T]=1,R[T]===0&&(i.enableVertexAttribArray(T),R[T]=1),N[T]!==U&&(i.vertexAttribDivisor(T,U),N[T]=U)}function _(){let T=r.newAttributes,U=r.enabledAttributes;for(let P=0,R=U.length;P<R;P++)U[P]!==T[P]&&(i.disableVertexAttribArray(P),U[P]=0)}function y(T,U,P,R,N,k,V){V===!0?i.vertexAttribIPointer(T,U,P,N,k):i.vertexAttribPointer(T,U,P,R,N,k)}function M(T,U,P,R){x();let N=R.attributes,k=P.getAttributes(),V=U.defaultAttributeValues;for(let W in k){let D=k[W];if(D.location>=0){let z=N[W];if(z===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(z=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(z=T.instanceColor)),z!==void 0){let L=z.normalized,F=z.itemSize,q=t.get(z);if(q===void 0)continue;let G=q.buffer,H=q.type,et=q.bytesPerElement,at=H===i.INT||H===i.UNSIGNED_INT||z.gpuType===uc;if(z.isInterleavedBufferAttribute){let J=z.data,j=J.isInterleavedBuffer===!0?J.stride:J.itemSize,st=z.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let it=0;it<D.locationSize;it++)g(D.location+it,J.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let it=0;it<D.locationSize;it++)p(D.location+it);i.bindBuffer(i.ARRAY_BUFFER,G);for(let it=0;it<D.locationSize;it++)y(D.location+it,F/D.locationSize,H,L,j*et,(st+F/D.locationSize*it)*et,at)}else{if(z.isInstancedBufferAttribute){for(let J=0;J<D.locationSize;J++)g(D.location+J,z.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let J=0;J<D.locationSize;J++)p(D.location+J);i.bindBuffer(i.ARRAY_BUFFER,G);for(let J=0;J<D.locationSize;J++)y(D.location+J,F/D.locationSize,H,L,F*et,F/D.locationSize*J*et,at)}}else if(V!==void 0){let L=V[W];if(L!==void 0)switch(L.length){case 2:i.vertexAttrib2fv(D.location,L);break;case 3:i.vertexAttrib3fv(D.location,L);break;case 4:i.vertexAttrib4fv(D.location,L);break;default:i.vertexAttrib1fv(D.location,L)}}}}_()}function v(){A();for(let T in n){let U=n[T];for(let P in U){let R=U[P];for(let N in R){let k=R[N];for(let V in k)l(k[V].object),delete k[V];delete R[N]}}delete n[T]}}function b(T){if(n[T.id]===void 0)return;let U=n[T.id];for(let P in U){let R=U[P];for(let N in R){let k=R[N];for(let V in k)l(k[V].object),delete k[V];delete R[N]}}delete n[T.id]}function S(T){for(let U in n){let P=n[U];for(let R in P){let N=P[R];if(N[T.id]===void 0)continue;let k=N[T.id];for(let V in k)l(k[V].object),delete k[V];delete N[T.id]}}}function w(T){for(let U in n){let P=n[U],R=T.isInstancedMesh===!0?T.id:0,N=P[R];if(N!==void 0){for(let k in N){let V=N[k];for(let W in V)l(V[W].object),delete V[W];delete N[k]}delete P[R],Object.keys(P).length===0&&delete n[U]}}}function A(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:v,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function Mg(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,l){l!==0&&(i.drawArraysInstanced(n,h,c,l),e.update(c,n,l))}function o(h,c,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,l);let f=0;for(let d=0;d<l;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function yg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==Qn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let w=S===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Wn&&S!==ri&&!w&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",l=h(c);l!==c&&(ge("WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:v,samples:b}}function vg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fi,o=new be,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=l(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?l(null):c();else{let _=r?0:n,y=_*4,M=g.clippingState||null;h.value=M,M=l(m,f,y,d);for(let v=0;v!==y;++v)M[v]=e[v];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(u,f,d,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=h.value,m!==!0||p===null){let g=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,M=d;y!==x;++y,M+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}h.value=p,h.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var ba=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ir(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:Es});r.uniforms.tEquirect.value=e;let a=new pe(s,r),o=e.minFilter;return e.minFilter===mi&&(e.minFilter=yn),new ar(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},qf=256,Sg=3,bg=20,md=256,gd=16,wg=3,Eg=new rt,Tg=new gt,$c=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ar(1,10,null),this._boxMesh=new pe(new ir(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Eg}=r,h=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);e>0&&(l.texture.mipmapsAutoUpdate=!1);let u=h.autoClear,f=h.autoClearColor,d=h.autoClearDepth,m=h.autoClearStencil,x=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,x===null&&(t.background=h.getClearColor(Tg));let p=new ar(n,s,l);return p.position.copy(o),p.update(h,t),h.autoClear=u,h.autoClearColor=f,h.autoClearDepth=d,h.autoClearStencil=m,t.background=x,e>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qf,Ff(t))}_fromTexture(t,e){t.mapping===As||t.mapping===lr?this._setSize(t.image.length===0?qf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Yf(t,!1,!1),n=Math.log2(t)-Sg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===As||t.mapping===lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ag(),this._integrationMaterial=Rg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-wg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let h=o>0?Math.log2(e)+.5*Math.log2(6/(md*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=h,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Cg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Yf(i,t,e){return new ba(i,{minFilter:mi,generateMipmaps:t,type:xi,colorSpace:Or,depthBuffer:e})}function wa(i,t,e){return new Hn({name:i,uniforms:t,vertexShader:Re.cube_vert,fragmentShader:e,side:Bn,blending:Es,depthTest:!1,depthWrite:!1})}function Ag(){return wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${md}u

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
	`)}function Rg(){return wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gd}},`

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
	`)}function Cg(){return wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bg}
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
	`)}function Zf(){return wa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jf(){return wa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ig(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===cc||d===lc)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new ba(m.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===cc||d===lc,x=d===As||d===lr;if(m||x){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new $c(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return m&&_&&_.height>0||x&&_&&h(_)?(n===null&&(n=new $c(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",l),p.texture):null}}}return f}function o(f,d){return d===cc?f.mapping=As:d===lc&&(f.mapping=lr),f}function h(f){let d=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function l(f){let d=f.target;d.removeEventListener("dispose",l);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Pg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Lr("WebGLRenderer: "+n+" extension not supported."),s}}}function Lg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){h(m.target)}function h(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function l(m){let x=m.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=x!==null?x.array.length:p.array.length/3-1,y=p.count>=65535?Wr:Hr,M=new y(Math.ceil(_/3)*6,1),v=M.array;if(x!==null){let S=x.array;g=x.version;for(let w=0,A=0;w<_;w+=3){let E=S[w+0],T=S[w+1],U=S[w+2];v[A++]=E,v[A++]=T,v[A++]=T,v[A++]=U,v[A++]=U,v[A++]=E}}else{g=p.version;for(let S=0,w=0;S<_;S+=3){let A=S+0,E=S+1,T=S+2;v[w++]=A,v[w++]=E,v[w++]=E,v[w++]=T,v[w++]=T,v[w++]=A}}M.version=g;let b=r.get(m);b&&t.remove(b),r.set(m,M)}function f(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&h(x)}}return{get:c,update:l,getWireframeAttribute:f,dispose:d}}function Dg(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function h(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function l(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=c,this.renderMultiDraw=l}function Ng(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ug(i,t,e){let n=new WeakMap,s=new je;function r(a,o,h){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l!==void 0?l.length:0,f=n.get(o);if(f===void 0||f.count!==u){let A=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let M=o.attributes.position.count*y,v=1;M>t.maxTextureSize&&(v=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*v*4*u),S=new zr(b,M,v,u);S.type=ri,S.needsUpdate=!0;let w=y*4;for(let E=0;E<u;E++){let T=p[E],U=g[E],P=_[E],R=M*v*4*E;for(let N=0;N<T.count;N++){let k=N*w;d===!0&&(s.fromBufferAttribute(T,N),b[R+k+0]=s.x,b[R+k+1]=s.y,b[R+k+2]=s.z,b[R+k+3]=0),m===!0&&(s.fromBufferAttribute(U,N),b[R+k+4]=s.x,b[R+k+5]=s.y,b[R+k+6]=s.z,b[R+k+7]=0),x===!0&&(s.fromBufferAttribute(P,N),b[R+k+8]=s.x,b[R+k+9]=s.y,b[R+k+10]=s.z,b[R+k+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:S,size:new ie(M,v)},n.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=o.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",m),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Og(i,t,e,n,s){let r=new WeakMap;function a(c){let l=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",h)===!1&&c.addEventListener("dispose",h),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function o(){r=new WeakMap}function h(c){let l=c.target;l.removeEventListener("dispose",h),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:o}}var Fg={[rh]:"LINEAR_TONE_MAPPING",[ah]:"REINHARD_TONE_MAPPING",[oh]:"CINEON_TONE_MAPPING",[ch]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[fa]:"NEUTRAL_TONE_MAPPING",[lh]:"CUSTOM_TONE_MAPPING"};function Bg(i,t,e,n,s,r){let a=new Jn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,h=null,c=null,l=new Qe;l.setAttribute("position",new ln([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ln([0,2,0,0,2,0],2));let u=new qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new pe(l,u),d=new ca(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,_=null,y=[],M=!1;this.setSize=function(v,b){a.setSize(v,b),o!==null&&o.setSize(v,b),h!==null&&h.setSize(v,b);for(let S=0;S<y.length;S++){let w=y[S];w.setSize&&w.setSize(v,b)}},this.setEffects=function(v){y=v,M=y.length>0&&y[0].isRenderPass===!0;let b=a.width,S=a.height;y.length>0&&o===null&&(o=new Jn(b,S,{type:xi,depthBuffer:!1,stencilBuffer:!1}),h=new Jn(b,S,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&y.some(A=>A.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Vi(b,S),r===!0&&(c.format=Gi,c.type=Rs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let A=0;A<y.length;A++){let E=y[A];E.setSize&&E.setSize(b,S),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(v,b){if(p||v.toneMapping===Ti&&y.length===0)return!1;if(_=b,b!==null){let S=b.width,w=b.height;(a.width!==S||a.height!==w)&&this.setSize(S,w)}return M===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=Ti,!0},this.hasRenderPass=function(){return M},this.end=function(v,b){v.toneMapping=g,p=!0;let S=a,w=o;for(let A=0;A<y.length;A++){let E=y[A];E.enabled!==!1&&(E.render(v,w,S,b),E.needsSwap!==!1&&(S=w,w=w===o?h:o))}if(m!==v.outputColorSpace||x!==v.toneMapping){m=v.outputColorSpace,x=v.toneMapping,u.defines={},Fe.getTransfer(m)===Xe&&(u.defines.SRGB_TRANSFER="");let A=Fg[x];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=S.texture,v.setRenderTarget(_),v.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),l.dispose(),u.dispose()}}var xd=new Vn,_d=new Vi(1,1),Md=new Yr(1),yd=new zr,vd=new Uo,Sd=new qr,$f=[],Kf=[],jf=new Float32Array(16),Qf=new Float32Array(9),td=new Float32Array(4);function dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=$f[s];if(r===void 0&&(r=new Float32Array(s),$f[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jc(i,t){let e=Kf[t];e===void 0&&(e=new Int32Array(t),Kf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function Hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;td.set(n),i.uniformMatrix2fv(this.addr,!1,td),fn(e,n)}}function Wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;Qf.set(n),i.uniformMatrix3fv(this.addr,!1,Qf),fn(e,n)}}function Xg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;jf.set(n),i.uniformMatrix4fv(this.addr,!1,jf),fn(e,n)}}function qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function $g(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function Qc(i){return i.version===0&&(i.compareFunction=Sh,i.needsUpdate=!0),i}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qc(_d):r=xd,e.setTexture2D(t||r,s)}function ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vd,s)}function nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qc(Md):r=Sd,e.setTextureCube(t||r,s)}function ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yd,s)}function sx(i){switch(i){case 5126:return zg;case 35664:return kg;case 35665:return Vg;case 35666:return Gg;case 35674:return Hg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return Zg;case 35669:case 35673:return Jg;case 5125:return $g;case 36294:return Kg;case 36295:return jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}function rx(i,t){i.uniform1fv(this.addr,t)}function ax(i,t){let e=dr(t,this.size,2);i.uniform2fv(this.addr,e)}function ox(i,t){let e=dr(t,this.size,3);i.uniform3fv(this.addr,e)}function cx(i,t){let e=dr(t,this.size,4);i.uniform4fv(this.addr,e)}function lx(i,t){let e=dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hx(i,t){let e=dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ux(i,t){let e=dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fx(i,t){i.uniform1iv(this.addr,t)}function dx(i,t){i.uniform2iv(this.addr,t)}function px(i,t){i.uniform3iv(this.addr,t)}function mx(i,t){i.uniform4iv(this.addr,t)}function gx(i,t){i.uniform1uiv(this.addr,t)}function xx(i,t){i.uniform2uiv(this.addr,t)}function _x(i,t){i.uniform3uiv(this.addr,t)}function Mx(i,t){i.uniform4uiv(this.addr,t)}function yx(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Qc(_d):a=xd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function vx(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||vd,r[a])}function Sx(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Qc(Md):a=Sd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function bx(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||yd,r[a])}function wx(i){switch(i){case 5126:return rx;case 35664:return ax;case 35665:return ox;case 35666:return cx;case 35674:return lx;case 35675:return hx;case 35676:return ux;case 5124:case 35670:return fx;case 35667:case 35671:return dx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return xx;case 36295:return _x;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return bx}}var Bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sx(e.type)}},zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wx(e.type)}},kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Oh=/(\w+)(\])?(\[|\.)?/g;function ed(i,t){i.seq.push(t),i.map[t.id]=t}function Ex(i,t,e){let n=i.name,s=n.length;for(Oh.lastIndex=0;;){let r=Oh.exec(n),a=Oh.lastIndex,o=r[1],h=r[2]==="]",c=r[3];if(h&&(o=o|0),c===void 0||c==="["&&a+2===s){ed(e,c===void 0?new Bh(o,i,t):new zh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new kh(o),ed(e,u)),e=u}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),h=t.getUniformLocation(e,o.name);Ex(o,h,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function nd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Tx=37297,Ax=0;function Rx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var id=new be;function Cx(i){Fe._getMatrix(id,Fe.workingColorSpace,i);let t=`mat3( ${id.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(i)){case Fr:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return ge("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function sd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Rx(i.getShaderSource(t),o)}else return r}function Ix(i,t){let e=Cx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Px={[rh]:"Linear",[ah]:"Reinhard",[oh]:"Cineon",[ch]:"ACESFilmic",[hh]:"AgX",[fa]:"Neutral",[lh]:"Custom"};function Lx(i,t){let e=Px[t];return e===void 0?(ge("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jc=new rt;function Dx(){Fe.getLuminanceCoefficients(Jc);let i=Jc.x.toFixed(4),t=Jc.y.toFixed(4),e=Jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function Ux(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ox(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Sa(i){return i!==""}function rd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ad(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(i){return i.replace(Fx,Bx)}function Bx(i,t){let e=Re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vh(e)}var zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function od(i){return i.replace(zx,kx)}function kx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Vx={[ws]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function Gx(i){return Vx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hx={[lr]:"ENVMAP_MODE_REFRACTION"};function Wx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xx={[ua]:"ENVMAP_BLENDING_MULTIPLY",[vf]:"ENVMAP_BLENDING_MIX",[Sf]:"ENVMAP_BLENDING_ADD"};function qx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xx[i.combine]||"ENVMAP_BLENDING_NONE"}function Yx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,h=Gx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=Wx(e),u=qx(e),f=Nx(e),d=Ux(r),m=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Sa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Sa).join(`
`),p.length>0&&(p+=`
`)):(x=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),p=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?Re.tonemapping_pars_fragment:"",e.toneMapping!==Ti?Lx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,Ix("linearToOutputTexel",e.outputColorSpace),Dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sa).join(`
`)),a=Vh(a),a=rd(a,e),a=ad(a,e),o=Vh(o),o=rd(o,e),o=ad(o,e),a=od(a),o=od(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+x+a,y=g+p+o,M=nd(s,s.VERTEX_SHADER,_),v=nd(s,s.FRAGMENT_SHADER,y);s.attachShader(m,M),s.attachShader(m,v),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(E){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(v)||"",R=T.trim(),N=U.trim(),k=P.trim(),V=!0,W=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,v);else{let D=sd(s,M,"vertex"),z=sd(s,v,"fragment");ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+R+`
`+D+`
`+z)}else R!==""?ge("WebGLProgram: Program Info Log:",R):(N===""||k==="")&&(W=!1);W&&(E.diagnostics={runnable:V,programLog:R,vertexShader:{log:N,prefix:x},fragmentShader:{log:k,prefix:p}})}s.deleteShader(M),s.deleteShader(v),S=new fr(s,m),w=Ox(s,m)}let S;this.getUniforms=function(){return S===void 0&&b(this),S};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,Tx)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ax++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=v,this}var Zx=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hh(t),e.set(t,n)),n}},Hh=class{constructor(t){this.id=Zx++,this.code=t,this.usedTimes=0}};function Jx(i){return i===as||i===_a||i===Ma}function $x(i,t,e,n,s,r){let a=new kr,o=new Gh,h=new Set,c=[],l=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(S){return h.add(S),S===0?"uv":`uv${S}`}function m(S,w,A,E,T,U){let P=E.fog,R=T.geometry,N=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?E.environment:null,k=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,V=t.get(S.envMap||N,k),W=f[S.type],D=n.precision;S.precision!==null&&(D=n.getMaxPrecision(S.precision),D!==S.precision&&ge("WebGLProgram.getParameters:",S.precision,"not supported, using",D,"instead."));let z=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,L=z!==void 0?z.length:0,F=0;R.morphAttributes.position!==void 0&&(F=1),R.morphAttributes.normal!==void 0&&(F=2),R.morphAttributes.color!==void 0&&(F=3);let q,G,H,et;if(W){let Zt=Ri[W];q=Zt.vertexShader,G=Zt.fragmentShader}else{q=S.vertexShader,G=S.fragmentShader;let Zt=o.getVertexShaderStage(S),Ge=o.getFragmentShaderStage(S);o.update(S,Zt,Ge),H=Zt.id,et=Ge.id}let at=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),j=T.isInstancedMesh===!0,st=T.isBatchedMesh===!0,it=!!S.map,ft=!!S.matcap,pt=!!V,_t=pt&&V.isPMREMTexture===!0,ht=!!S.aoMap,ut=!!S.lightMap,Mt=!!S.bumpMap&&S.wireframe===!1,Nt=!!S.normalMap,Vt=!!S.displacementMap,Lt=!!S.emissiveMap,Rt=!!S.metalnessMap,Yt=!!S.roughnessMap,Ht=S.anisotropy>0,Y=S.clearcoat>0,de=S.diffuseRoughness>0,te=S.dispersion>0,me=S.retroreflectivity>0,Tt=S.iridescence>0,ne=S.sheen>0,Ot=S.transmission>0,Jt=Ht&&!!S.anisotropyMap,X=Y&&!!S.clearcoatMap,C=Y&&!!S.clearcoatNormalMap,ct=Y&&!!S.clearcoatRoughnessMap,Ut=de&&!!S.diffuseRoughnessMap,wt=Tt&&!!S.iridescenceMap,Wt=Tt&&!!S.iridescenceThicknessMap,zt=ne&&!!S.sheenColorMap,yt=ne&&!!S.sheenRoughnessMap,vt=!!S.specularMap,qt=!!S.specularColorMap,K=!!S.specularIntensityMap,St=Ot&&!!S.transmissionMap,mt=Ot&&!!S.thicknessMap,Xt=!!S.gradientMap,Ft=!!S.alphaMap,kt=S.alphaTest>0,le=!!S.alphaHash,_e=!!S.extensions,Dt=Ti;S.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Dt=i.toneMapping);let he=_t?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,ve={shaderID:W,shaderType:S.type,shaderName:S.name,vertexShader:q,fragmentShader:G,defines:S.defines,customVertexShaderID:H,customFragmentShaderID:et,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:D,batching:st,batchingColor:st&&T._colorsTexture!==null,instancing:j,instancingColor:j&&T.instanceColor!==null,instancingMorph:j&&T.morphTexture!==null,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:it,matcap:ft,envMap:pt,envMapMode:pt&&V.mapping,envMapPMREM:_t,envMapMaxLod:_t?he.length-1:null,envMapSize:_t?he[0].width:null,aoMap:ht,lightMap:ut,bumpMap:Mt,normalMap:Nt,displacementMap:Vt,emissiveMap:Lt,normalMapObjectSpace:Nt&&S.normalMapType===Ef,normalMapTangentSpace:Nt&&S.normalMapType===ya,packedNormalMap:Nt&&S.normalMapType===ya&&Jx(S.normalMap.format),metalnessMap:Rt,roughnessMap:Yt,anisotropy:Ht,anisotropyMap:Jt,clearcoat:Y,clearcoatMap:X,clearcoatNormalMap:C,clearcoatRoughnessMap:ct,diffuseRoughness:de,diffuseRoughnessMap:Ut,dispersion:te,retroreflection:me,iridescence:Tt,iridescenceMap:wt,iridescenceThicknessMap:Wt,sheen:ne,sheenColorMap:zt,sheenRoughnessMap:yt,specularMap:vt,specularColorMap:qt,specularIntensityMap:K,transmission:Ot,transmissionMap:St,thicknessMap:mt,gradientMap:Xt,opaque:S.transparent===!1&&S.blending===cr&&S.alphaToCoverage===!1,alphaMap:Ft,alphaTest:kt,alphaHash:le,combine:S.combine,mapUv:it&&d(S.map.channel),aoMapUv:ht&&d(S.aoMap.channel),lightMapUv:ut&&d(S.lightMap.channel),bumpMapUv:Mt&&d(S.bumpMap.channel),normalMapUv:Nt&&d(S.normalMap.channel),displacementMapUv:Vt&&d(S.displacementMap.channel),emissiveMapUv:Lt&&d(S.emissiveMap.channel),metalnessMapUv:Rt&&d(S.metalnessMap.channel),roughnessMapUv:Yt&&d(S.roughnessMap.channel),anisotropyMapUv:Jt&&d(S.anisotropyMap.channel),clearcoatMapUv:X&&d(S.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&d(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ut&&d(S.diffuseRoughnessMap.channel),iridescenceMapUv:wt&&d(S.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&d(S.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&d(S.sheenColorMap.channel),sheenRoughnessMapUv:yt&&d(S.sheenRoughnessMap.channel),specularMapUv:vt&&d(S.specularMap.channel),specularColorMapUv:qt&&d(S.specularColorMap.channel),specularIntensityMapUv:K&&d(S.specularIntensityMap.channel),transmissionMapUv:St&&d(S.transmissionMap.channel),thicknessMapUv:mt&&d(S.thicknessMap.channel),alphaMapUv:Ft&&d(S.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Nt||Ht),vertexNormals:!!R.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!R.attributes.uv&&(it||Ft),fog:!!P,useFog:S.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||R.attributes.normal===void 0&&Nt===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:J,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:F,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:U.filter(Zt=>Zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,decodeVideoTexture:it&&S.map.isVideoTexture===!0&&Fe.getTransfer(S.map.colorSpace)===Xe,decodeVideoTextureEmissive:Lt&&S.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(S.emissiveMap.colorSpace)===Xe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ee,flipSided:S.side===Bn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:_e&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&S.extensions.multiDraw===!0||st)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ve.vertexUv1s=h.has(1),ve.vertexUv2s=h.has(2),ve.vertexUv3s=h.has(3),h.clear(),ve}function x(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)w.push(A),w.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(p(w,S),g(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function p(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapPMREM),S.push(w.envMapMaxLod),S.push(w.envMapSize),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.diffuseRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.numSunLights),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numSunLightShadows),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.numLightProbeGrids),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function g(S,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),S.push(a.mask)}function _(S){let w=f[S.type],A;if(w){let E=Ri[w];A=Hf.clone(E.uniforms)}else A=S.uniforms;return A}function y(S,w){let A=l.get(w);return A!==void 0?++A.usedTimes:(A=new Yx(i,w,S,s),c.push(A),l.set(w,A)),A}function M(S){if(--S.usedTimes===0){let w=c.indexOf(S);c[w]=c[c.length-1],c.pop(),l.delete(S.cacheKey),S.destroy()}}function v(S){o.remove(S)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:v,programs:c,dispose:b}}function Kx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,h){i.get(a)[o]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ld(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,x,p,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=m,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=p,_.group=g),t++,_}function h(f,d,m,x,p,g,_){_.reversedDepth===!0&&(p=-p);let y=o(f,d,m,x,p,g);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):e.push(y)}function c(f,d,m,x,p,g){let _=o(f,d,m,x,p,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function l(f,d){e.length>1&&e.sort(f||jx),n.length>1&&n.sort(d||ld),s.length>1&&s.sort(d||ld)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:c,finish:u,sort:l}}function Qx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new hd,i.set(n,[a])):s>=r.length?(a=new hd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function t2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new rt,color:new gt};break;case"SpotLight":e={position:new rt,direction:new rt,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new rt,color:new gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new rt,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":e={color:new gt,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return i[t.id]=e,e}}}function e2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var n2=0;function i2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function s2(i){let t=new t2,e=e2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new rt);let s=new rt,r=new De,a=new De;function o(c){let l=0,u=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,m=0,x=0,p=0,g=0,_=0,y=0,M=0,v=0,b=0,S=0,w=0,A=0,E=0;c.sort(i2);for(let U=0,P=c.length;U<P;U++){let R=c[U],N=R.color,k=R.intensity,V=R.distance,W=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===as?W=R.shadow.map.texture:W=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)l+=N.r*k,u+=N.g*k,f+=N.b*k;else if(R.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(R.sh.coefficients[D],k);E++}else if(R.isSunLight){let D=t.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let z=R.shadow,L=e.get(R);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[m]=L,n.sunShadowMap[m]=W;let F=z.getViewportCount();for(let q=0;q<F;q++)n.sunShadowMatrix[x+q]=z.getMatrix(q),n.sunShadowCascade[x+q]=z._cascadeData[q];x+=F,m++}n.sun[d]=D,d++}else if(R.isDirectionalLight){let D=t.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let z=R.shadow,L=e.get(R);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,n.directionalShadow[p]=L,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=R.shadow.matrix,v++}n.directional[p]=D,p++}else if(R.isSpotLight){let D=t.get(R);D.position.setFromMatrixPosition(R.matrixWorld),D.color.copy(N).multiplyScalar(k),D.distance=V,D.coneCos=Math.cos(R.angle),D.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),D.decay=R.decay,n.spot[_]=D;let z=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,z.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[_]=z.matrix,R.castShadow){let L=e.get(R);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,n.spotShadow[_]=L,n.spotShadowMap[_]=W,S++}_++}else if(R.isRectAreaLight){let D=t.get(R);D.color.copy(N).multiplyScalar(k),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),n.rectArea[y]=D,y++}else if(R.isPointLight){let D=t.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),D.distance=R.distance,D.decay=R.decay,R.castShadow){let z=R.shadow,L=e.get(R);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,L.shadowCameraNear=z.camera.near,L.shadowCameraFar=z.camera.far,n.pointShadow[g]=L,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=D,g++}else if(R.isHemisphereLight){let D=t.get(R);D.skyColor.copy(R.color).multiplyScalar(k),D.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[M]=D,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Qt.LTC_FLOAT_1,n.rectAreaLTC2=Qt.LTC_FLOAT_2):(n.rectAreaLTC1=Qt.LTC_HALF_1,n.rectAreaLTC2=Qt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.sunLength!==d||T.directionalLength!==p||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==y||T.hemiLength!==M||T.numSunShadows!==m||T.numDirectionalShadows!==v||T.numPointShadows!==b||T.numSpotShadows!==S||T.numSpotMaps!==w||T.numLightProbes!==E)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,T.sunLength=d,T.directionalLength=p,T.pointLength=g,T.spotLength=_,T.rectAreaLength=y,T.hemiLength=M,T.numSunShadows=m,T.numDirectionalShadows=v,T.numPointShadows=b,T.numSpotShadows=S,T.numSpotMaps=w,T.numLightProbes=E,n.version=n2++)}function h(c,l){let u=0,f=0,d=0,m=0,x=0,p=0,g=l.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let v=n.sun[u];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(M.isSpotLight){let v=n.spot[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let v=n.hemi[p];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),p++}}}return{setup:o,setupView:h,state:n}}function ud(i){let t=new s2(i),e=[],n=[],s=[];function r(u){l.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function h(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:h,setupLightsView:c,pushLight:a,pushShadow:o}}function r2(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ud(i),t.set(s,[o])):r>=a.length?(o=new ud(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var a2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o2=`uniform sampler2D shadow_pass;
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
}`,c2=[new rt(1,0,0),new rt(-1,0,0),new rt(0,1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1)],l2=[new rt(0,-1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1),new rt(0,-1,0),new rt(0,-1,0)],fd=new De,va=new rt,Fh=new rt;function h2(i,t,e){let n=new Ei,s=new ie,r=new ie,a=new je,o=new Yo,h=new Zo,c={},l=e.maxTextureSize,u={[rs]:Bn,[Bn]:rs,[Ee]:Ee},f=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:a2,fragmentShader:o2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Qe;m.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pe(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let g=this.type;this.render=function(b,S,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===ef&&(ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let A=i.getRenderTarget(),E=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Es),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=g!==this.type;P&&S.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(N=>N.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,N=b.length;R<N;R++){let k=b[R],V=k.shadow;if(V===void 0){ge("WebGLShadowMap:",k,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let W=V.getFrameExtents();s.multiply(W),r.copy(V.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/W.x),s.x=r.x*W.x,V.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/W.y),s.y=r.y*W.y,V.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=D,V.map===null||P===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===or){if(k.isPointLight){ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Jn(s.x,s.y,{format:as,type:xi,minFilter:yn,magFilter:yn,generateMipmaps:!1}),V.map.texture.name=k.name+".shadowMap",V.map.depthTexture=new Vi(s.x,s.y,ri),V.map.depthTexture.name=k.name+".shadowMapDepth",V.map.depthTexture.format=ki,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=xn,V.map.depthTexture.magFilter=xn}else k.isPointLight?(V.map=new ba(s.x),V.map.depthTexture=new Yr(s.x,gi)):(V.map=new Jn(s.x,s.y),V.map.depthTexture=new Vi(s.x,s.y,gi)),V.map.depthTexture.name=k.name+".shadowMap",V.map.depthTexture.format=ki,this.type===ws?(V.map.depthTexture.compareFunction=D?vh:yh,V.map.depthTexture.minFilter=yn,V.map.depthTexture.magFilter=yn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=xn,V.map.depthTexture.magFilter=xn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let z=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();k.isPointLight!==!0&&V.updateMatrices(k,w);let L=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let F=0;F<z;F++){let q=V.getCamera(F);if(k.isPointLight){let G=V.camera,H=V.matrix,et=k.distance||G.far;et!==G.far&&(G.far=et,G.updateProjectionMatrix()),va.setFromMatrixPosition(k.matrixWorld),G.position.copy(va),Fh.copy(G.position),Fh.add(c2[F]),G.up.copy(l2[F]),G.lookAt(Fh),G.updateMatrixWorld(),H.makeTranslation(-va.x,-va.y,-va.z),fd.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),V._frustum.setFromProjectionMatrix(fd,G.coordinateSystem,G.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,F),i.clear();else{F===0&&(i.setRenderTarget(V.map),i.clear());let G=V.getViewport(F);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),U.viewport(a)}n=V.getFrustum(F),M(S,w,q,k,L,this.type)}V.isPointLightShadow!==!0&&this.type===or&&_(V,w),V.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(A,E,T)};function _(b,S){let w=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Jn(s.x,s.y,{format:as,type:xi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(S,null,w,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(S,null,w,d,x,null)}function y(b,S,w,A){let E=null,T=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(T!==void 0)E=T;else if(E=w.isPointLight===!0?h:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let U=E.uuid,P=S.uuid,R=c[U];R===void 0&&(R={},c[U]=R);let N=R[P];N===void 0&&(N=E.clone(),R[P]=N,S.addEventListener("dispose",v)),E=N}if(E.visible=S.visible,E.wireframe=S.wireframe,A===or?E.side=S.shadowSide!==null?S.shadowSide:S.side:E.side=S.shadowSide!==null?S.shadowSide:u[S.side],E.alphaMap=S.alphaMap,E.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,E.map=S.map,E.clipShadows=S.clipShadows,E.clippingPlanes=S.clippingPlanes,E.clipIntersection=S.clipIntersection,E.displacementMap=S.displacementMap,E.displacementScale=S.displacementScale,E.displacementBias=S.displacementBias,E.wireframeLinewidth=S.wireframeLinewidth,E.linewidth=S.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=i.properties.get(E);U.light=w}return E}function M(b,S,w,A,E,T){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===or)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let R=t.update(b),N=b.material;if(Array.isArray(N)){let k=R.groups;for(let V=0,W=k.length;V<W;V++){let D=k[V],z=N[D.materialIndex];if(z&&z.visible){let L=y(b,z,A,T);b.onBeforeShadow(i,b,S,w,R,L,D),i.renderBufferDirect(w,null,R,L,b,D),b.onAfterShadow(i,b,S,w,R,L,D)}}}else if(N.visible){let k=y(b,N,A,T);b.onBeforeShadow(i,b,S,w,R,k,null),i.renderBufferDirect(w,null,R,k,b,null),b.onAfterShadow(i,b,S,w,R,k,null)}}let P=b.children;for(let R=0,N=P.length;R<N;R++)M(P[R],S,w,A,E,T)}function v(b){b.target.removeEventListener("dispose",v);for(let w in c){let A=c[w],E=b.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function u2(i,t){function e(){let K=!1,St=new je,mt=null,Xt=new je(0,0,0,0);return{setMask:function(Ft){mt!==Ft&&!K&&(i.colorMask(Ft,Ft,Ft,Ft),mt=Ft)},setLocked:function(Ft){K=Ft},setClear:function(Ft,kt,le,_e,Dt){Dt===!0&&(Ft*=_e,kt*=_e,le*=_e),St.set(Ft,kt,le,_e),Xt.equals(St)===!1&&(i.clearColor(Ft,kt,le,_e),Xt.copy(St))},reset:function(){K=!1,mt=null,Xt.set(-1,0,0,0)}}}function n(){let K=!1,St=!1,mt=null,Xt=null,Ft=null;return{setReversed:function(kt){if(St!==kt){let le=t.get("EXT_clip_control");kt?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),St=kt;let _e=Ft;Ft=null,this.setClear(_e)}},getReversed:function(){return St},setTest:function(kt){kt?J(i.DEPTH_TEST):j(i.DEPTH_TEST)},setMask:function(kt){mt!==kt&&!K&&(i.depthMask(kt),mt=kt)},setFunc:function(kt){if(St&&(kt=Of[kt]),Xt!==kt){switch(kt){case bo:i.depthFunc(i.NEVER);break;case wo:i.depthFunc(i.ALWAYS);break;case Eo:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case To:i.depthFunc(i.EQUAL);break;case Ao:i.depthFunc(i.GEQUAL);break;case Ro:i.depthFunc(i.GREATER);break;case Co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Xt=kt}},setLocked:function(kt){K=kt},setClear:function(kt){Ft!==kt&&(Ft=kt,St&&(kt=1-kt),i.clearDepth(kt))},reset:function(){K=!1,mt=null,Xt=null,Ft=null,St=!1}}}function s(){let K=!1,St=null,mt=null,Xt=null,Ft=null,kt=null,le=null,_e=null,Dt=null;return{setTest:function(he){K||(he?J(i.STENCIL_TEST):j(i.STENCIL_TEST))},setMask:function(he){St!==he&&!K&&(i.stencilMask(he),St=he)},setFunc:function(he,ve,Zt){(mt!==he||Xt!==ve||Ft!==Zt)&&(i.stencilFunc(he,ve,Zt),mt=he,Xt=ve,Ft=Zt)},setOp:function(he,ve,Zt){(kt!==he||le!==ve||_e!==Zt)&&(i.stencilOp(he,ve,Zt),kt=he,le=ve,_e=Zt)},setLocked:function(he){K=he},setClear:function(he){Dt!==he&&(i.clearStencil(he),Dt=he)},reset:function(){K=!1,St=null,mt=null,Xt=null,Ft=null,kt=null,le=null,_e=null,Dt=null}}}let r=new e,a=new n,o=new s,h={},c=new WeakMap,l={},u={},f={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,y=null,M=null,v=null,b=null,S=null,w=new gt(0,0,0),A=0,E=!1,T=null,U=null,P=null,R=null,N=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,W=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(D)[1]),V=W>=1):D.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),V=W>=2);let z=null,L={},F=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),G=new je().fromArray(F),H=new je().fromArray(q);function et(K,St,mt,Xt){let Ft=new Uint8Array(4),kt=i.createTexture();i.bindTexture(K,kt),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let le=0;le<mt;le++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,Xt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(St+le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return kt}let at={};at[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(Ks),Mt(!1),Nt(Ql),J(i.CULL_FACE),ht(Es);function J(K){l[K]!==!0&&(i.enable(K),l[K]=!0)}function j(K){l[K]!==!1&&(i.disable(K),l[K]=!1)}function st(K,St){return f[K]!==St?(i.bindFramebuffer(K,St),f[K]=St,K===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=St),K===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=St),!0):!1}function it(K,St){let mt=m,Xt=!1;if(K){mt=d.get(St),mt===void 0&&(mt=[],d.set(St,mt));let Ft=K.textures;if(mt.length!==Ft.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let kt=0,le=Ft.length;kt<le;kt++)mt[kt]=i.COLOR_ATTACHMENT0+kt;mt.length=Ft.length,Xt=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,Xt=!0);Xt&&i.drawBuffers(mt)}function ft(K){return x!==K?(i.useProgram(K),x=K,!0):!1}let pt={[Ts]:i.FUNC_ADD,[sf]:i.FUNC_SUBTRACT,[rf]:i.FUNC_REVERSE_SUBTRACT};pt[af]=i.MIN,pt[of]=i.MAX;let _t={[cf]:i.ZERO,[lf]:i.ONE,[hf]:i.SRC_COLOR,[ih]:i.SRC_ALPHA,[gf]:i.SRC_ALPHA_SATURATE,[pf]:i.DST_COLOR,[ff]:i.DST_ALPHA,[uf]:i.ONE_MINUS_SRC_COLOR,[sh]:i.ONE_MINUS_SRC_ALPHA,[mf]:i.ONE_MINUS_DST_COLOR,[df]:i.ONE_MINUS_DST_ALPHA,[xf]:i.CONSTANT_COLOR,[_f]:i.ONE_MINUS_CONSTANT_COLOR,[Mf]:i.CONSTANT_ALPHA,[yf]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(K,St,mt,Xt,Ft,kt,le,_e,Dt,he){if(K===Es){p===!0&&(j(i.BLEND),p=!1);return}if(p===!1&&(J(i.BLEND),p=!0),K!==nf){if(K!==g||he!==E){if((_!==Ts||v!==Ts)&&(i.blendEquation(i.FUNC_ADD),_=Ts,v=Ts),he)switch(K){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case th:i.blendFunc(i.ONE,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ye("WebGLState: Invalid blending: ",K);break}else switch(K){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case th:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eh:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",K);break}y=null,M=null,b=null,S=null,w.set(0,0,0),A=0,g=K,E=he}return}Ft=Ft||St,kt=kt||mt,le=le||Xt,(St!==_||Ft!==v)&&(i.blendEquationSeparate(pt[St],pt[Ft]),_=St,v=Ft),(mt!==y||Xt!==M||kt!==b||le!==S)&&(i.blendFuncSeparate(_t[mt],_t[Xt],_t[kt],_t[le]),y=mt,M=Xt,b=kt,S=le),(_e.equals(w)===!1||Dt!==A)&&(i.blendColor(_e.r,_e.g,_e.b,Dt),w.copy(_e),A=Dt),g=K,E=!1}function ut(K,St){K.side===Ee?j(i.CULL_FACE):J(i.CULL_FACE);let mt=K.side===Bn;St&&(mt=!mt),Mt(mt),K.blending===cr&&K.transparent===!1?ht(Es):ht(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),a.setFunc(K.depthFunc),a.setTest(K.depthTest),a.setMask(K.depthWrite),r.setMask(K.colorWrite);let Xt=K.stencilWrite;o.setTest(Xt),Xt&&(o.setMask(K.stencilWriteMask),o.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),o.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Lt(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):j(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(K){T!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),T=K)}function Nt(K){K!==Qu?(J(i.CULL_FACE),K!==U&&(K===Ql?i.cullFace(i.BACK):K===tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):j(i.CULL_FACE),U=K}function Vt(K){K!==P&&(V&&i.lineWidth(K),P=K)}function Lt(K,St,mt){K?(J(i.POLYGON_OFFSET_FILL),(R!==St||N!==mt)&&(R=St,N=mt,a.getReversed()&&(St=-St,mt=-mt),i.polygonOffset(St,mt))):j(i.POLYGON_OFFSET_FILL)}function Rt(K){K?J(i.SCISSOR_TEST):j(i.SCISSOR_TEST)}function Yt(K){K===void 0&&(K=i.TEXTURE0+k-1),z!==K&&(i.activeTexture(K),z=K)}function Ht(K,St,mt){mt===void 0&&(z===null?mt=i.TEXTURE0+k-1:mt=z);let Xt=L[mt];Xt===void 0&&(Xt={type:void 0,texture:void 0},L[mt]=Xt),(Xt.type!==K||Xt.texture!==St)&&(z!==mt&&(i.activeTexture(mt),z=mt),i.bindTexture(K,St||at[K]),Xt.type=K,Xt.texture=St)}function Y(){let K=L[z];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function de(){try{i.compressedTexImage2D(...arguments)}catch(K){ye("WebGLState:",K)}}function te(){try{i.compressedTexImage3D(...arguments)}catch(K){ye("WebGLState:",K)}}function me(){try{i.texSubImage2D(...arguments)}catch(K){ye("WebGLState:",K)}}function Tt(){try{i.texSubImage3D(...arguments)}catch(K){ye("WebGLState:",K)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(K){ye("WebGLState:",K)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(K){ye("WebGLState:",K)}}function Jt(){try{i.texStorage2D(...arguments)}catch(K){ye("WebGLState:",K)}}function X(){try{i.texStorage3D(...arguments)}catch(K){ye("WebGLState:",K)}}function C(){try{i.texImage2D(...arguments)}catch(K){ye("WebGLState:",K)}}function ct(){try{i.texImage3D(...arguments)}catch(K){ye("WebGLState:",K)}}function Ut(K){return u[K]!==void 0?u[K]:i.getParameter(K)}function wt(K,St){u[K]!==St&&(i.pixelStorei(K,St),u[K]=St)}function Wt(K){G.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),G.copy(K))}function zt(K){H.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),H.copy(K))}function yt(K,St){let mt=c.get(St);mt===void 0&&(mt=new WeakMap,c.set(St,mt));let Xt=mt.get(K);Xt===void 0&&(Xt=i.getUniformBlockIndex(St,K.name),i.uniformBlockBinding(St,Xt,Xt),mt.set(K,Xt))}function vt(K,St,mt){let Ft=c.get(St).get(K);h[Ft]!==mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ft,mt),h[Ft]=mt)}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},u={},z=null,L={},f={},h={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,y=null,M=null,v=null,b=null,S=null,w=new gt(0,0,0),A=0,E=!1,T=null,U=null,P=null,R=null,N=null,G.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:j,bindFramebuffer:st,drawBuffers:it,useProgram:ft,setBlending:ht,setMaterial:ut,setFlipSided:Mt,setCullFace:Nt,setLineWidth:Vt,setPolygonOffset:Lt,setScissorTest:Rt,activeTexture:Yt,bindTexture:Ht,unbindTexture:Y,compressedTexImage2D:de,compressedTexImage3D:te,texImage2D:C,texImage3D:ct,pixelStorei:wt,getParameter:Ut,updateUBOMapping:yt,uniformBlockBinding:vt,texStorage2D:Jt,texStorage3D:X,texSubImage2D:me,texSubImage3D:Tt,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ot,scissor:Wt,viewport:zt,reset:qt}}function f2(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,l=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,x=new FinalizationRegistry(X=>m.delete(X)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(X,C){return p?new OffscreenCanvas(X,C):Br("canvas")}function _(X,C,ct){let Ut=1,wt=Jt(X);if((wt.width>ct||wt.height>ct)&&(Ut=ct/Math.max(wt.width,wt.height)),Ut<1)if(typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&X instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&X instanceof ImageBitmap||typeof VideoFrame<"u"&&X instanceof VideoFrame){let Wt=Math.floor(Ut*wt.width),zt=Math.floor(Ut*wt.height);f===void 0&&(f=g(Wt,zt));let yt=C?g(Wt,zt):f;return yt.width=Wt,yt.height=zt,yt.getContext("2d").drawImage(X,0,0,Wt,zt),ge("WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+Wt+"x"+zt+")."),yt}else return"data"in X&&ge("WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),X;return X}function y(X){return X.generateMipmaps}function M(X){i.generateMipmap(X)}function v(X){return X.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:X.isWebGL3DRenderTarget?i.TEXTURE_3D:X.isWebGLArrayRenderTarget||X.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(X,C,ct,Ut,wt,Wt=!1){if(X!==null){if(i[X]!==void 0)return i[X];ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+X+"'")}let zt;Ut&&(zt=t.get("EXT_texture_norm16"),zt||ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let yt=C;if(C===i.RED&&(ct===i.FLOAT&&(yt=i.R32F),ct===i.HALF_FLOAT&&(yt=i.R16F),ct===i.UNSIGNED_BYTE&&(yt=i.R8),ct===i.UNSIGNED_SHORT&&zt&&(yt=zt.R16_EXT),ct===i.SHORT&&zt&&(yt=zt.R16_SNORM_EXT)),C===i.RED_INTEGER&&(ct===i.UNSIGNED_BYTE&&(yt=i.R8UI),ct===i.UNSIGNED_SHORT&&(yt=i.R16UI),ct===i.UNSIGNED_INT&&(yt=i.R32UI),ct===i.BYTE&&(yt=i.R8I),ct===i.SHORT&&(yt=i.R16I),ct===i.INT&&(yt=i.R32I)),C===i.RG&&(ct===i.FLOAT&&(yt=i.RG32F),ct===i.HALF_FLOAT&&(yt=i.RG16F),ct===i.UNSIGNED_BYTE&&(yt=i.RG8),ct===i.UNSIGNED_SHORT&&zt&&(yt=zt.RG16_EXT),ct===i.SHORT&&zt&&(yt=zt.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(ct===i.UNSIGNED_BYTE&&(yt=i.RG8UI),ct===i.UNSIGNED_SHORT&&(yt=i.RG16UI),ct===i.UNSIGNED_INT&&(yt=i.RG32UI),ct===i.BYTE&&(yt=i.RG8I),ct===i.SHORT&&(yt=i.RG16I),ct===i.INT&&(yt=i.RG32I)),C===i.RGB_INTEGER&&(ct===i.UNSIGNED_BYTE&&(yt=i.RGB8UI),ct===i.UNSIGNED_SHORT&&(yt=i.RGB16UI),ct===i.UNSIGNED_INT&&(yt=i.RGB32UI),ct===i.BYTE&&(yt=i.RGB8I),ct===i.SHORT&&(yt=i.RGB16I),ct===i.INT&&(yt=i.RGB32I)),C===i.RGBA_INTEGER&&(ct===i.UNSIGNED_BYTE&&(yt=i.RGBA8UI),ct===i.UNSIGNED_SHORT&&(yt=i.RGBA16UI),ct===i.UNSIGNED_INT&&(yt=i.RGBA32UI),ct===i.BYTE&&(yt=i.RGBA8I),ct===i.SHORT&&(yt=i.RGBA16I),ct===i.INT&&(yt=i.RGBA32I)),C===i.RGB&&(ct===i.UNSIGNED_SHORT&&zt&&(yt=zt.RGB16_EXT),ct===i.SHORT&&zt&&(yt=zt.RGB16_SNORM_EXT),ct===i.UNSIGNED_INT_5_9_9_9_REV&&(yt=i.RGB9_E5),ct===i.UNSIGNED_INT_10F_11F_11F_REV&&(yt=i.R11F_G11F_B10F)),C===i.RGBA){let vt=Wt?Fr:Fe.getTransfer(wt);ct===i.FLOAT&&(yt=i.RGBA32F),ct===i.HALF_FLOAT&&(yt=i.RGBA16F),ct===i.UNSIGNED_BYTE&&(yt=vt===Xe?i.SRGB8_ALPHA8:i.RGBA8),ct===i.UNSIGNED_SHORT&&zt&&(yt=zt.RGBA16_EXT),ct===i.SHORT&&zt&&(yt=zt.RGBA16_SNORM_EXT),ct===i.UNSIGNED_SHORT_4_4_4_4&&(yt=i.RGBA4),ct===i.UNSIGNED_SHORT_5_5_5_1&&(yt=i.RGB5_A1)}return(yt===i.R16F||yt===i.R32F||yt===i.RG16F||yt===i.RG32F||yt===i.RGBA16F||yt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function S(X,C){let ct;return X?C===null||C===gi||C===Rs?ct=i.DEPTH24_STENCIL8:C===ri?ct=i.DEPTH32F_STENCIL8:C===hr&&(ct=i.DEPTH24_STENCIL8,ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===gi||C===Rs?ct=i.DEPTH_COMPONENT24:C===ri?ct=i.DEPTH_COMPONENT32F:C===hr&&(ct=i.DEPTH_COMPONENT16),ct}function w(X,C){return y(X)===!0||X.isFramebufferTexture&&X.minFilter!==xn&&X.minFilter!==yn?Math.log2(Math.max(C.width,C.height))+1:X.mipmaps.length>0?X.mipmaps.length:X.isCompressedTexture&&Array.isArray(X.image)?C.mipmaps.length:1}function A(X){let C=new WeakRef(X);n.get(X).__ref=C,m.add(C),x.register(X,C,C)}function E(X){let C=n.get(X).__ref;C!==void 0&&(m.delete(C),x.unregister(C))}function T(X){P(X.target)}function U(X){R(X.target)}function P(X){X.removeEventListener("dispose",T),E(X),k(X),X.isVideoTexture&&l.delete(X),X.isHTMLTexture&&u.delete(X)}function R(X){X.removeEventListener("dispose",U),E(X),W(X)}function N(){for(let X of m){let C=X.deref();C!==void 0&&(C.isRenderTarget===!0?R(C):P(C))}m.clear(),u.clear()}function k(X){let C=n.get(X);if(C.__webglInit===void 0)return;let ct=X.source,Ut=d.get(ct);if(Ut){let wt=Ut[C.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&V(X),Object.keys(Ut).length===0&&d.delete(ct)}n.remove(X)}function V(X){let C=n.get(X);i.deleteTexture(C.__webglTexture);let ct=X.source,Ut=d.get(ct);delete Ut[C.__cacheKey],a.memory.textures--}function W(X){let C=n.get(X);C.__depthDisposeCallback&&C.__depthDisposeCallback();let ct=X.depthTexture;if(ct&&ct.renderTarget===X&&P(ct),X.isWebGLCubeRenderTarget)for(let wt=0;wt<6;wt++){if(Array.isArray(C.__webglFramebuffer[wt]))for(let Wt=0;Wt<C.__webglFramebuffer[wt].length;Wt++)i.deleteFramebuffer(C.__webglFramebuffer[wt][Wt]);else i.deleteFramebuffer(C.__webglFramebuffer[wt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[wt])}else{if(Array.isArray(C.__webglFramebuffer))for(let wt=0;wt<C.__webglFramebuffer.length;wt++)i.deleteFramebuffer(C.__webglFramebuffer[wt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let wt=0;wt<C.__webglColorRenderbuffer.length;wt++)C.__webglColorRenderbuffer[wt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[wt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Ut=X.textures;for(let wt=0,Wt=Ut.length;wt<Wt;wt++){let zt=n.get(Ut[wt]);zt.__webglTexture&&(i.deleteTexture(zt.__webglTexture),a.memory.textures--),n.remove(Ut[wt])}n.remove(X)}let D=0;function z(){D=0}function L(){return D}function F(X){D=X}function q(){let X=D;return X>=s.maxTextures&&ge("WebGLTextures: Trying to use "+(X+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,X}function G(X){let C=[];return C.push(X.wrapS),C.push(X.wrapT),C.push(X.wrapR||0),C.push(X.magFilter),C.push(X.minFilter),C.push(X.anisotropy),C.push(X.internalFormat),C.push(X.format),C.push(X.type),C.push(X.generateMipmaps),C.push(X.mipmapsAutoUpdate),C.push(X.premultiplyAlpha),C.push(X.flipY),C.push(X.unpackAlignment),C.push(X.colorSpace),C.join()}function H(X,C){let ct=n.get(X);if(X.isVideoTexture&&ne(X),X.isRenderTargetTexture===!1&&X.isExternalTexture!==!0&&X.version>0&&ct.__version!==X.version){let Ut=X.image;if(Ut===null)ge("WebGLRenderer: Texture marked for update but no image data found.");else if(Ut.complete===!1)ge("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(ct,X,C);return}}else X.isExternalTexture&&(ct.__webglTexture=X.sourceTexture?X.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture,i.TEXTURE0+C)}function et(X,C){let ct=n.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&ct.__version!==X.version){ut(ct,X,C);return}else X.isExternalTexture&&(ct.__webglTexture=X.sourceTexture?X.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ct.__webglTexture,i.TEXTURE0+C)}function at(X,C){let ct=n.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&ct.__version!==X.version){ut(ct,X,C);return}e.bindTexture(i.TEXTURE_3D,ct.__webglTexture,i.TEXTURE0+C)}function J(X,C){let ct=n.get(X);if(X.version>0&&ct.__version!==X.version){Mt(ct,X,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture,i.TEXTURE0+C)}let j={[js]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Io]:i.MIRRORED_REPEAT},st={[xn]:i.NEAREST,[bf]:i.NEAREST_MIPMAP_NEAREST,[da]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[hc]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},it={[Af]:i.NEVER,[Sh]:i.ALWAYS,[Rf]:i.LESS,[yh]:i.LEQUAL,[Cf]:i.EQUAL,[vh]:i.GEQUAL,[If]:i.GREATER,[Pf]:i.NOTEQUAL};function ft(X,C){if(C.type===ri&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===yn||C.magFilter===hc||C.magFilter===da||C.magFilter===mi||C.minFilter===yn||C.minFilter===hc||C.minFilter===da||C.minFilter===mi)&&ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(X,i.TEXTURE_WRAP_S,j[C.wrapS]),i.texParameteri(X,i.TEXTURE_WRAP_T,j[C.wrapT]),(X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY)&&i.texParameteri(X,i.TEXTURE_WRAP_R,j[C.wrapR]),i.texParameteri(X,i.TEXTURE_MAG_FILTER,st[C.magFilter]),i.texParameteri(X,i.TEXTURE_MIN_FILTER,st[C.minFilter]),C.compareFunction&&(i.texParameteri(X,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(X,i.TEXTURE_COMPARE_FUNC,it[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===xn||C.minFilter!==da&&C.minFilter!==mi||C.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(X,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function pt(X,C){let ct=!1;X.__webglInit===void 0&&(X.__webglInit=!0,C.addEventListener("dispose",T),A(C));let Ut=C.source,wt=d.get(Ut);wt===void 0&&(wt={},d.set(Ut,wt));let Wt=G(C);if(Wt!==X.__cacheKey){wt[Wt]===void 0&&(wt[Wt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ct=!0),wt[Wt].usedTimes++;let zt=wt[X.__cacheKey];zt!==void 0&&(wt[X.__cacheKey].usedTimes--,zt.usedTimes===0&&V(C)),X.__cacheKey=Wt,X.__webglTexture=wt[Wt].texture}return ct}function _t(X,C,ct){return Math.floor(Math.floor(X/ct)/C)}function ht(X,C,ct,Ut){let Wt=X.updateRanges;if(Wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,ct,Ut,C.data);else{Wt.sort((K,St)=>K.start-St.start);let zt=0;for(let K=1;K<Wt.length;K++){let St=Wt[zt],mt=Wt[K],Xt=St.start+St.count,Ft=_t(mt.start,C.width,4),kt=_t(St.start,C.width,4);mt.start<=Xt+1&&Ft===kt&&_t(mt.start+mt.count-1,C.width,4)===Ft?St.count=Math.max(St.count,mt.start+mt.count-St.start):(++zt,Wt[zt]=mt)}Wt.length=zt+1;let yt=e.getParameter(i.UNPACK_ROW_LENGTH),vt=e.getParameter(i.UNPACK_SKIP_PIXELS),qt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let K=0,St=Wt.length;K<St;K++){let mt=Wt[K],Xt=Math.floor(mt.start/4),Ft=Math.ceil(mt.count/4),kt=Xt%C.width,le=Math.floor(Xt/C.width),_e=Ft,Dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),e.pixelStorei(i.UNPACK_SKIP_ROWS,le),e.texSubImage2D(i.TEXTURE_2D,0,kt,le,_e,Dt,ct,Ut,C.data)}X.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,yt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt)}}function ut(X,C,ct){let Ut=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Ut=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Ut=i.TEXTURE_3D);let wt=pt(X,C),Wt=C.source;e.bindTexture(Ut,X.__webglTexture,i.TEXTURE0+ct);let zt=n.get(Wt);if(Wt.version!==zt.__version||wt===!0){if(e.activeTexture(i.TEXTURE0+ct),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Dt=Fe.getPrimaries(Fe.workingColorSpace),he=C.colorSpace===Hi?null:Fe.getPrimaries(C.colorSpace),ve=C.colorSpace===Hi||Dt===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let vt=_(C.image,!1,s.maxTextureSize);vt=Ot(C,vt);let qt=r.convert(C.format,C.colorSpace),K=r.convert(C.type),St=b(C.internalFormat,qt,K,C.normalized,C.colorSpace,C.isVideoTexture);ft(Ut,C);let mt,Xt=C.mipmaps,Ft=C.isVideoTexture!==!0,kt=zt.__version===void 0||wt===!0,le=Wt.dataReady,_e=w(C,vt);if(C.isDepthTexture)St=S(C.format===Gi,C.type),kt&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,St,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,St,vt.width,vt.height,0,qt,K,null));else if(C.isDataTexture)if(Xt.length>0){Ft&&kt&&e.texStorage2D(i.TEXTURE_2D,_e,St,Xt[0].width,Xt[0].height);for(let Dt=0,he=Xt.length;Dt<he;Dt++)mt=Xt[Dt],Ft?le&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,mt.width,mt.height,qt,K,mt.data):e.texImage2D(i.TEXTURE_2D,Dt,St,mt.width,mt.height,0,qt,K,mt.data);C.generateMipmaps=!1}else Ft?(kt&&e.texStorage2D(i.TEXTURE_2D,_e,St,vt.width,vt.height),le&&ht(C,vt,qt,K)):e.texImage2D(i.TEXTURE_2D,0,St,vt.width,vt.height,0,qt,K,vt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ft&&kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_e,St,Xt[0].width,Xt[0].height,vt.depth);for(let Dt=0,he=Xt.length;Dt<he;Dt++)if(mt=Xt[Dt],C.format!==Qn)if(qt!==null)if(Ft){if(le)if(C.layerUpdates.size>0){let ve=Ih(mt.width,mt.height,C.format,C.type);for(let Zt of C.layerUpdates){let Ge=mt.data.subarray(Zt*ve/mt.data.BYTES_PER_ELEMENT,(Zt+1)*ve/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,Zt,mt.width,mt.height,1,qt,Ge)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,0,mt.width,mt.height,vt.depth,qt,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Dt,St,mt.width,mt.height,vt.depth,0,mt.data,0,0);else ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?le&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,0,mt.width,mt.height,vt.depth,qt,K,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Dt,St,mt.width,mt.height,vt.depth,0,qt,K,mt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Ft&&kt&&e.texStorage2D(i.TEXTURE_2D,_e,St,Xt[0].width,Xt[0].height);for(let Dt=0,he=Xt.length;Dt<he;Dt++)mt=Xt[Dt],C.format!==Qn?qt!==null?Ft?le&&e.compressedTexSubImage2D(i.TEXTURE_2D,Dt,0,0,mt.width,mt.height,qt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,Dt,St,mt.width,mt.height,0,mt.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?le&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,mt.width,mt.height,qt,K,mt.data):e.texImage2D(i.TEXTURE_2D,Dt,St,mt.width,mt.height,0,qt,K,mt.data)}else if(C.isDataArrayTexture)if(Ft){if(kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_e,St,vt.width,vt.height,vt.depth),le)if(C.layerUpdates.size>0){let Dt=Ih(vt.width,vt.height,C.format,C.type);for(let he of C.layerUpdates){let ve=vt.data.subarray(he*Dt/vt.data.BYTES_PER_ELEMENT,(he+1)*Dt/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,vt.width,vt.height,1,qt,K,ve)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,qt,K,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,vt.width,vt.height,vt.depth,0,qt,K,vt.data);else if(C.isData3DTexture)Ft?(kt&&e.texStorage3D(i.TEXTURE_3D,_e,St,vt.width,vt.height,vt.depth),le&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,qt,K,vt.data)):e.texImage3D(i.TEXTURE_3D,0,St,vt.width,vt.height,vt.depth,0,qt,K,vt.data);else if(C.isFramebufferTexture){if(kt)if(Ft)e.texStorage2D(i.TEXTURE_2D,_e,St,vt.width,vt.height);else{let Dt=vt.width,he=vt.height;for(let ve=0;ve<_e;ve++)e.texImage2D(i.TEXTURE_2D,ve,St,Dt,he,0,qt,K,null),Dt>>=1,he>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let Dt=i.canvas;if(Dt.hasAttribute("layoutsubtree")||Dt.setAttribute("layoutsubtree","true"),vt.parentNode!==Dt){Dt.appendChild(vt),u.add(C),Dt.onpaint=he=>{let ve=he.changedElements;for(let Zt of u)ve.includes(Zt.image)&&(Zt.needsUpdate=!0)},Dt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,vt);else{let ve=i.RGBA,Zt=i.RGBA,Ge=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ve,Zt,Ge,vt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Xt.length>0){if(Ft&&kt){let Dt=Jt(Xt[0]);e.texStorage2D(i.TEXTURE_2D,_e,St,Dt.width,Dt.height)}for(let Dt=0,he=Xt.length;Dt<he;Dt++)mt=Xt[Dt],Ft?le&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,qt,K,mt):e.texImage2D(i.TEXTURE_2D,Dt,St,qt,K,mt);C.generateMipmaps=!1}else if(Ft){if(kt){let Dt=Jt(vt);e.texStorage2D(i.TEXTURE_2D,_e,St,Dt.width,Dt.height)}le&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,qt,K,vt)}else e.texImage2D(i.TEXTURE_2D,0,St,qt,K,vt);y(C)&&C.mipmapsAutoUpdate===!0&&M(Ut),zt.__version=Wt.version,C.onUpdate&&C.onUpdate(C)}X.__version=C.version}function Mt(X,C,ct){if(C.image.length!==6)return;let Ut=pt(X,C),wt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+ct);let Wt=n.get(wt);if(wt.version!==Wt.__version||Ut===!0){e.activeTexture(i.TEXTURE0+ct);let zt=Fe.getPrimaries(Fe.workingColorSpace),yt=C.colorSpace===Hi?null:Fe.getPrimaries(C.colorSpace),vt=C.colorSpace===Hi||zt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let qt=C.isCompressedTexture||C.image[0].isCompressedTexture,K=C.image[0]&&C.image[0].isDataTexture,St=[];for(let Zt=0;Zt<6;Zt++)!qt&&!K?St[Zt]=_(C.image[Zt],!0,s.maxCubemapSize):St[Zt]=K?C.image[Zt].image:C.image[Zt],St[Zt]=Ot(C,St[Zt]);let mt=St[0],Xt=r.convert(C.format,C.colorSpace),Ft=r.convert(C.type),kt=b(C.internalFormat,Xt,Ft,C.normalized,C.colorSpace),le=C.isVideoTexture!==!0,_e=Wt.__version===void 0||Ut===!0,Dt=wt.dataReady,he=w(C,mt);ft(i.TEXTURE_CUBE_MAP,C);let ve;if(C.isDepthTexture){if(kt=S(C.format===Gi,C.type),_e)if(le)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,kt,mt.width,mt.height);else for(let Zt=0;Zt<6;Zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,kt,mt.width,mt.height,0,Xt,Ft,null)}else if(qt){le&&_e&&e.texStorage2D(i.TEXTURE_CUBE_MAP,he,kt,mt.width,mt.height);for(let Zt=0;Zt<6;Zt++){ve=St[Zt].mipmaps;for(let Ge=0;Ge<ve.length;Ge++){let an=ve[Ge];C.format!==Qn?Xt!==null?le?Dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ge,0,0,an.width,an.height,Xt,an.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ge,kt,an.width,an.height,0,an.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ge,0,0,an.width,an.height,Xt,Ft,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ge,kt,an.width,an.height,0,Xt,Ft,an.data)}}}else{if(ve=C.mipmaps,le&&_e){ve.length>0&&he++;let Zt=Jt(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,he,kt,Zt.width,Zt.height)}for(let Zt=0;Zt<6;Zt++)if(K){le?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,St[Zt].width,St[Zt].height,Xt,Ft,St[Zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,kt,St[Zt].width,St[Zt].height,0,Xt,Ft,St[Zt].data);for(let Ge=0;Ge<ve.length;Ge++){let _i=ve[Ge].image[Zt].image;le?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ge+1,0,0,_i.width,_i.height,Xt,Ft,_i.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ge+1,kt,_i.width,_i.height,0,Xt,Ft,_i.data)}}else{le?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,Xt,Ft,St[Zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,kt,Xt,Ft,St[Zt]);for(let Ge=0;Ge<ve.length;Ge++){let an=ve[Ge];le?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ge+1,0,0,Xt,Ft,an.image[Zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ge+1,kt,Xt,Ft,an.image[Zt])}}}y(C)&&C.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Wt.__version=wt.version,C.onUpdate&&C.onUpdate(C)}X.__version=C.version}function Nt(X,C,ct,Ut,wt,Wt){let zt=r.convert(ct.format,ct.colorSpace),yt=r.convert(ct.type),vt=b(ct.internalFormat,zt,yt,ct.normalized,ct.colorSpace),qt=n.get(C),K=n.get(ct);if(K.__renderTarget=C,!qt.__hasExternalTextures){let St=Math.max(1,C.width>>Wt),mt=Math.max(1,C.height>>Wt);wt===i.TEXTURE_3D||wt===i.TEXTURE_2D_ARRAY?e.texImage3D(wt,Wt,vt,St,mt,C.depth,0,zt,yt,null):e.texImage2D(wt,Wt,vt,St,mt,0,zt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,X),Tt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ut,wt,K.__webglTexture,0,me(C)):(wt===i.TEXTURE_2D||wt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ut,wt,K.__webglTexture,Wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(X,C,ct){if(i.bindRenderbuffer(i.RENDERBUFFER,X),C.depthBuffer){let Ut=C.depthTexture,wt=Ut&&Ut.isDepthTexture?Ut.type:null,Wt=S(C.stencilBuffer,wt),zt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(C),Wt,C.width,C.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(C),Wt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Wt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,X)}else{let Ut=C.textures;for(let wt=0;wt<Ut.length;wt++){let Wt=Ut[wt],zt=r.convert(Wt.format,Wt.colorSpace),yt=r.convert(Wt.type),vt=b(Wt.internalFormat,zt,yt,Wt.normalized,Wt.colorSpace);Tt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(C),vt,C.width,C.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(C),vt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,vt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(X,C,ct){let Ut=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,X),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let wt=n.get(C.depthTexture);wt.__renderTarget=C;let Wt=Ut?C.depthTexture.image[0]:C.depthTexture.image;(!wt.__webglTexture||Wt.width!==C.width||Wt.height!==C.height)&&(Wt.width=C.width,Wt.height=C.height,C.depthTexture.needsUpdate=!0),Ut?J(C.depthTexture,0):H(C.depthTexture,0);let zt=wt.__webglTexture,yt=me(C),vt=Ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+ct:i.TEXTURE_2D,qt=C.depthTexture.format===Gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===ki)Tt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,qt,vt,zt,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,qt,vt,zt,0);else if(C.depthTexture.format===Gi)Tt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,qt,vt,zt,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,qt,vt,zt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(X){let C=n.get(X),ct=X.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==X.depthTexture){let Ut=X.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Ut){let wt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Ut.removeEventListener("dispose",wt)};Ut.addEventListener("dispose",wt),C.__depthDisposeCallback=wt}C.__boundDepthTexture=Ut}if(X.depthTexture&&!C.__autoAllocateDepthBuffer)if(ct)for(let Ut=0;Ut<6;Ut++)Lt(C.__webglFramebuffer[Ut],X,Ut);else X.texture.mipmaps.length>0?Lt(C.__webglFramebuffer[0],X,0):Lt(C.__webglFramebuffer,X,0);else if(ct){C.__webglDepthbuffer=[];for(let Ut=0;Ut<6;Ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Ut]),C.__webglDepthbuffer[Ut]===void 0)C.__webglDepthbuffer[Ut]=i.createRenderbuffer(),Vt(C.__webglDepthbuffer[Ut],X,!1);else{let wt=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Wt=C.__webglDepthbuffer[Ut];i.bindRenderbuffer(i.RENDERBUFFER,Wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,Wt)}}else if(X.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Vt(C.__webglDepthbuffer,X,!1);else{let wt=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Wt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,Wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(X,C,ct){let Ut=n.get(X);C!==void 0&&Nt(Ut.__webglFramebuffer,X,X.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ct!==void 0&&Rt(X)}function Ht(X){let C=X.texture,ct=n.get(X),Ut=n.get(C);X.addEventListener("dispose",U),A(X);let wt=X.textures,Wt=X.isWebGLCubeRenderTarget===!0,zt=wt.length>1;if(zt||(Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture()),Ut.__version=C.version,a.memory.textures++),Wt){ct.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(C.mipmaps.length>0){ct.__webglFramebuffer[yt]=[];for(let vt=0;vt<C.mipmaps.length;vt++)ct.__webglFramebuffer[yt][vt]=i.createFramebuffer()}else ct.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(C.mipmaps.length>0){ct.__webglFramebuffer=[];for(let yt=0;yt<C.mipmaps.length;yt++)ct.__webglFramebuffer[yt]=i.createFramebuffer()}else ct.__webglFramebuffer=i.createFramebuffer();if(zt)for(let yt=0,vt=wt.length;yt<vt;yt++){let qt=n.get(wt[yt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(X.samples>0&&Tt(X)===!1){ct.__webglMultisampledFramebuffer=i.createFramebuffer(),ct.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer);for(let yt=0;yt<wt.length;yt++){let vt=wt[yt];ct.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ct.__webglColorRenderbuffer[yt]);let qt=r.convert(vt.format,vt.colorSpace),K=r.convert(vt.type),St=b(vt.internalFormat,qt,K,vt.normalized,vt.colorSpace,X.isXRRenderTarget===!0),mt=me(X);i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,St,X.width,X.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,ct.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),X.depthBuffer&&(ct.__webglDepthRenderbuffer=i.createRenderbuffer(),Vt(ct.__webglDepthRenderbuffer,X,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Wt){e.bindTexture(i.TEXTURE_CUBE_MAP,Ut.__webglTexture),ft(i.TEXTURE_CUBE_MAP,C);for(let yt=0;yt<6;yt++)if(C.mipmaps.length>0)for(let vt=0;vt<C.mipmaps.length;vt++)Nt(ct.__webglFramebuffer[yt][vt],X,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,vt);else Nt(ct.__webglFramebuffer[yt],X,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);y(C)?M(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(zt){for(let yt=0,vt=wt.length;yt<vt;yt++){let qt=wt[yt],K=n.get(qt),St=i.TEXTURE_2D;(X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(St=X.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,K.__webglTexture),ft(St,qt),Nt(ct.__webglFramebuffer,X,qt,i.COLOR_ATTACHMENT0+yt,St,0),y(qt)&&M(St)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(yt=X.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,Ut.__webglTexture),ft(yt,C),C.mipmaps.length>0)for(let vt=0;vt<C.mipmaps.length;vt++)Nt(ct.__webglFramebuffer[vt],X,C,i.COLOR_ATTACHMENT0,yt,vt);else Nt(ct.__webglFramebuffer,X,C,i.COLOR_ATTACHMENT0,yt,0);y(C)?M(yt):C.mipmaps.length>0&&i.texParameteri(yt,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}X.depthBuffer&&Rt(X)}function Y(X){let C=X.textures;for(let ct=0,Ut=C.length;ct<Ut;ct++){let wt=C[ct];if(y(wt)&&wt.mipmapsAutoUpdate===!0){let Wt=v(X),zt=n.get(wt).__webglTexture;e.bindTexture(Wt,zt),M(Wt),e.unbindTexture()}}}let de=[];function te(X){if(X.samples>0){if(Tt(X)===!1){let C=X.textures,ct=X.width,Ut=X.height,wt=i.COLOR_BUFFER_BIT,Wt=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(X),yt=C.length>1;if(yt)for(let qt=0;qt<C.length;qt++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),X.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let qt=0;qt<C.length;qt++){if(X.resolveDepthBuffer&&(X.depthBuffer&&(wt|=i.DEPTH_BUFFER_BIT),X.stencilBuffer&&X.resolveStencilBuffer&&(wt|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[qt]);let K=n.get(C[qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,ct,Ut,0,0,ct,Ut,wt,i.NEAREST),h===!0&&(de.length=0,de.push(i.COLOR_ATTACHMENT0+qt),X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&de.push(Wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let qt=0;qt<C.length;qt++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,zt.__webglColorRenderbuffer[qt]);let K=n.get(C[qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,K,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&h){let C=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function me(X){return Math.min(s.maxSamples,X.samples)}function Tt(X){let C=n.get(X);return X.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ne(X){let C=a.render.frame;l.get(X)!==C&&(l.set(X,C),X.update())}function Ot(X,C){let ct=X.colorSpace,Ut=X.format,wt=X.type;return X.isCompressedTexture===!0||X.isVideoTexture===!0||ct!==Or&&ct!==Hi&&(Fe.getTransfer(ct)===Xe?(Ut!==Qn||wt!==Wn)&&ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",ct)),C}function Jt(X){return typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement?(c.width=X.naturalWidth||X.width,c.height=X.naturalHeight||X.height):typeof VideoFrame<"u"&&X instanceof VideoFrame?(c.width=X.displayWidth,c.height=X.displayHeight):(c.width=X.width,c.height=X.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=z,this.getTextureUnits=L,this.setTextureUnits=F,this.setTexture2D=H,this.setTexture2DArray=et,this.setTexture3D=at,this.setTextureCube=J,this.rebindTextures=Yt,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=Tt,this.dispose=N}function d2(i,t){function e(n,s=Hi){let r,a=Fe.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fh)return i.BYTE;if(n===dh)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===uc)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===gh)return i.ALPHA;if(n===xh)return i.RGB;if(n===Qn)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===pc)return i.RED;if(n===mc)return i.RED_INTEGER;if(n===as)return i.RG;if(n===gc)return i.RG_INTEGER;if(n===xc)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===xa)if(a===Xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_c||n===Mc||n===yc||n===vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sc||n===bc||n===wc||n===Ec||n===Tc||n===_a||n===Ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sc||n===bc)return a===Xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ec)return r.COMPRESSED_R11_EAC;if(n===Tc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_a)return r.COMPRESSED_RG11_EAC;if(n===Ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Nc||n===Uc||n===Oc||n===Fc||n===Bc||n===zc||n===kc||n===Vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ic)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gc||n===Hc||n===Wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gc)return a===Xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xc||n===qc||n===Ma||n===Yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var p2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m2=`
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

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Hn({vertexShader:p2,fragmentShader:m2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new ia(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xh=class extends Si{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",h=1,c=null,l=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new Wh,g={},_=e.getContextAttributes(),y=null,M=null,v=[],b=[],S=new ie,w=null,A=null,E=new Un;E.viewport=new je;let T=new Un;T.viewport=new je;let U=[E,T],P=new ac,R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let H=v[G];return H===void 0&&(H=new nr,v[G]=H),H.getTargetRaySpace()},this.getControllerGrip=function(G){let H=v[G];return H===void 0&&(H=new nr,v[G]=H),H.getGripSpace()},this.getHand=function(G){let H=v[G];return H===void 0&&(H=new nr,v[G]=H),H.getHandSpace()};function k(G){let H=b.indexOf(G.inputSource);if(H===-1)return;let et=v[H];et!==void 0&&(et.update(G.inputSource,G.frame,c||a),et.dispatchEvent({type:G.type,data:G.inputSource}))}function V(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",W);for(let G=0;G<v.length;G++){let H=b[G];H!==null&&(b[G]=null,v[G].disconnect(H))}R=null,N=null,p.reset();for(let G in g)delete g[G];if(t.setRenderTarget(y),d=null,f=null,u=null,s=null,M=null,q.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(S.width,S.height,!1),A!==null){let G=A.camera;G.fov=A.fov,G.zoom=A.zoom,G.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",V),s.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,at=null,J=null;_.depth&&(J=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=_.stencil?Gi:ki,at=_.stencil?Rs:gi);let j={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(j),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Jn(f.textureWidth,f.textureHeight,{format:Qn,type:Wn,depthTexture:new Vi(f.textureWidth,f.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let et={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Jn(d.framebufferWidth,d.framebufferHeight,{format:Qn,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await s.requestReferenceSpace(o),q.setContext(s),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function W(G){for(let H=0;H<G.removed.length;H++){let et=G.removed[H],at=b.indexOf(et);at>=0&&(b[at]=null,v[at].disconnect(et))}for(let H=0;H<G.added.length;H++){let et=G.added[H],at=b.indexOf(et);if(at===-1){for(let j=0;j<v.length;j++)if(j>=b.length){b.push(et),at=j;break}else if(b[j]===null){b[j]=et,at=j;break}if(at===-1)break}let J=v[at];J&&J.connect(et)}}function D(G,H){H===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(H.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let H=G.near,et=G.far;p.texture!==null&&(p.depthNear>0&&(H=p.depthNear),p.depthFar>0&&(et=p.depthFar)),P.near=T.near=E.near=H,P.far=T.far=E.far=et,(R!==P.near||N!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),R=P.near,N=P.far),P.layers.mask=G.layers.mask|6,E.layers.mask=P.layers.mask&-5,T.layers.mask=P.layers.mask&-3;let at=G.parent,J=P.cameras;D(P,at);for(let j=0;j<J.length;j++)D(J[j],at);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&G.isPerspectiveCamera&&(A={camera:G,fov:G.fov,zoom:G.zoom}),z(G,P,at)};function z(G,H,et){et===null?G.matrix.copy(H.matrixWorld):(G.matrix.copy(et.matrixWorld),G.matrix.invert(),G.matrix.multiply(H.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(H.projectionMatrix),G.projectionMatrixInverse.copy(H.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Lo*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return h},this.setFoveation=function(G){h=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(G){return g[G]};let L=null;function F(G,H){if(l=H.getViewerPose(c||a),m=H,l!==null){let et=l.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let at=!1;et.length!==P.cameras.length&&(P.cameras.length=0,at=!0);for(let it=0;it<et.length;it++){let ft=et[it],pt=null;if(d!==null)pt=d.getViewport(ft);else{let ht=u.getViewSubImage(f,ft);pt=ht.viewport,it===0&&(t.setRenderTargetTextures(M,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(M))}let _t=U[it];_t===void 0&&(_t=new Un,_t.layers.enable(it),_t.viewport=new je,U[it]=_t),_t.matrix.fromArray(ft.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(ft.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(pt.x,pt.y,pt.width,pt.height),it===0&&(P.matrix.copy(_t.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),at===!0&&P.cameras.push(_t)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let it=u.getDepthInformation(et[0]);it&&it.isValid&&it.texture&&p.init(it,s.renderState)}if(J&&J.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let it=0;it<et.length;it++){let ft=et[it].camera;if(ft){let pt=g[ft];pt||(pt=new Zr,g[ft]=pt);let _t=u.getCameraImage(ft);pt.sourceTexture=_t}}}}for(let et=0;et<v.length;et++){let at=b[et],J=v[et];at!==null&&J!==void 0&&J.update(at,H,c||a)}L&&L(G,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),m=null}let q=new dd;q.setAnimationLoop(F),this.setAnimationLoop=function(G){L=G},this.dispose=function(){}}},g2=new De,bd=new be;bd.set(-1,0,0,0,1,0,0,0,1);function x2(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Ah(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),l(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?h(p,g,_,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Bn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Bn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),y=_.envMap,M=_.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(g2.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(bd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function h(p,g,_,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=y*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _2(i,t,e,n){let s={},r={};function a(_,y){let M=y.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,y){let M=s[_.id];M===void 0&&(m(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",p));let v=y.program;n.updateUBOMapping(_,v);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function h(_){let y=i.createBuffer(),M=_.__size,v=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,v),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],M=_.uniforms,v=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,S=M.length;b<S;b++){let w=M[b];if(Array.isArray(w))for(let A=0,E=w.length;A<E;A++)l(w[A],b,A,v);else l(w,b,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(_,y,M,v){if(f(_,y,M,v)===!0){let b=_.__offset,S=_.value;if(Array.isArray(S)){let w=0;for(let A=0;A<S.length;A++){let E=S[A],T=x(E,!0);u(E,_.__data,w),w+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else u(S,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function u(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function f(_,y,M,v){let b=_.value,S=y+"_"+M;if(Array.isArray(b)){v[S]===void 0&&(v[S]=[]);let w=v[S],A=!1;for(let E=0;E<b.length;E++)d(b[E],w,E)===!0&&(A=!0);return A}return d(b,v,S)}function d(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let v=y[M];if(typeof _=="number"||typeof _=="boolean"){if(v!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(v.equals(_)===!1)return v.copy(_),!0}}return!1}function m(_){let y=_.uniforms,M=0,v=16;for(let S=0,w=y.length;S<w;S++){let A=Array.isArray(y[S])?y[S]:[y[S]];for(let E=0,T=A.length;E<T;E++){let U=A[E],P=Array.isArray(U.value)?U.value:[U.value],R=Array.isArray(y[S])||Array.isArray(U.value),N=M;for(let V=0,W=P.length;V<W;V++){let D=P[V],z=x(D,R),L=M%v,F=L%z.boundary,q=L+F;M+=F,q!==0&&v-q<z.storage&&(M+=v-q),V===0&&(N=M),M+=z.storage}let k=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new k((M-N)/Float32Array.BYTES_PER_ELEMENT),U.__offset=N}}let b=M%v;return b>0&&(M+=v-b),_.__size=M,_.__cache={},this}function x(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):ge("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let y=_.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var M2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function y2(){return Ai===null&&(Ai=new _s(M2,16,16,as,xi),Ai.name="DFG_LUT",Ai.minFilter=yn,Ai.magFilter=yn,Ai.wrapS=vi,Ai.wrapT=vi,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var Kc=class{constructor(t={}){let{canvas:e=Df(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Wn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=d,p=new Set([xc,gc,mc]),g=new Set([Wn,gi,hr,Rs,fc,dc]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},v=null,b=null,S=[],w=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,T=!1,U=null,P=null,R=null,N=null;this._outputColorSpace=Nn;let k=0,V=0,W=null,D=-1,z=null,L=new je,F=new je,q=null,G=new gt(0),H=0,et=e.width,at=e.height,J=1,j=null,st=null,it=new je(0,0,et,at),ft=new je(0,0,et,at),pt=!1,_t=new Ei,ht=new Oo,ut=!1,Mt=!1,Nt=new De,Vt=new rt,Lt=new je,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function Ht(){return W===null?J:1}let Y=n;function de(I,$){return e.getContext(I,$)}let te,me,Tt,ne,Ot,Jt,X,C,ct,Ut,wt,Wt,zt,yt,vt,qt,K,St,mt,Xt,Ft,kt,le;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",ve,!1),e.addEventListener("webglcontextcreationerror",Zt,!1),Y===null){let $="webgl2";if(Y=de($,I),Y===null)throw de($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(I){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),ye("WebGLRenderer: "+I.message),I}function _e(){te=new Pg(Y),te.init(),Ft=new d2(Y,te),me=new yg(Y,te,t,Ft),Tt=new u2(Y,te),me.reversedDepthBuffer&&f&&Tt.buffers.depth.setReversed(!0),P=Y.createFramebuffer(),R=Y.createFramebuffer(),N=Y.createFramebuffer(),ne=new Ng(Y),Ot=new Kx,Jt=new f2(Y,te,Tt,Ot,me,Ft,ne),X=new Ig(E),C=new O0(Y),kt=new _g(Y,C),ct=new Lg(Y,C,ne,kt),Ut=new Og(Y,ct,C,kt,ne),St=new Ug(Y,me,Jt),vt=new vg(Ot),wt=new $x(E,X,te,me,kt,vt),Wt=new x2(E,Ot),zt=new Qx,yt=new r2(te),K=new xg(E,X,Tt,Ut,m,h),qt=new h2(E,Ut,me),le=new _2(Y,ne,me,Tt),mt=new Mg(Y,te,ne),Xt=new Dg(Y,te,ne),ne.programs=wt.programs,E.capabilities=me,E.extensions=te,E.properties=Ot,E.renderLists=zt,E.shadowMap=qt,E.state=Tt,E.info=ne}x!==Wn&&(A=new Bg(x,e.width,e.height,o,s,r));let Dt=new Xh(E,Y);this.xr=Dt,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let I=te.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=te.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(I){I!==void 0&&(J=I,this.setSize(et,at,!1))},this.getSize=function(I){return I.set(et,at)},this.setSize=function(I,$,ot=!0){if(Dt.isPresenting){ge("WebGLRenderer: Can't change size while VR device is presenting.");return}et=I,at=$,e.width=Math.floor(I*J),e.height=Math.floor($*J),ot===!0&&(e.style.width=I+"px",e.style.height=$+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,I,$)},this.getDrawingBufferSize=function(I){return I.set(et*J,at*J).floor()},this.setDrawingBufferSize=function(I,$,ot){et=I,at=$,J=ot,e.width=Math.floor(I*ot),e.height=Math.floor($*ot),this.setViewport(0,0,I,$)},this.setEffects=function(I){if(x===Wn){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let $=0;$<I.length;$++)if(I[$].isOutputPass===!0){ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(L)},this.getViewport=function(I){return I.copy(it)},this.setViewport=function(I,$,ot,tt){I.isVector4?it.set(I.x,I.y,I.z,I.w):it.set(I,$,ot,tt),Tt.viewport(L.copy(it).multiplyScalar(Ht()).round())},this.getScissor=function(I){return I.copy(ft)},this.setScissor=function(I,$,ot,tt){I.isVector4?ft.set(I.x,I.y,I.z,I.w):ft.set(I,$,ot,tt),Tt.scissor(F.copy(ft).multiplyScalar(Ht()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(I){Tt.setScissorTest(pt=I)},this.setOpaqueSort=function(I){j=I},this.setTransparentSort=function(I){st=I},this.getClearColor=function(I){return I.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(I=!0,$=!0,ot=!0){let tt=0;if(I){let Z=!1;if(W!==null){let bt=W.texture.format;Z=p.has(bt)}if(Z){let bt=W.texture.type,Gt=g.has(bt),Bt=K.getClearColor(),jt=K.getClearAlpha(),oe=Bt.r,Se=Bt.g,Ce=Bt.b;Gt?(_[0]=oe,_[1]=Se,_[2]=Ce,_[3]=jt,Y.clearBufferuiv(Y.COLOR,0,_)):(y[0]=oe,y[1]=Se,y[2]=Ce,y[3]=jt,Y.clearBufferiv(Y.COLOR,0,y))}else tt|=Y.COLOR_BUFFER_BIT}$&&(tt|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(tt|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&Y.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),U=I},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),K.dispose(),zt.dispose(),yt.dispose(),Jt.dispose(),Ot.dispose(),X.dispose(),Ut.dispose(),ct.dispose(),kt.dispose(),le.dispose(),wt.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",Wa),Dt.removeEventListener("sessionend",Xa),Mi.stop()};function he(I){I.preventDefault(),wh("WebGLRenderer: Context Lost."),T=!0}function ve(){wh("WebGLRenderer: Context Restored."),T=!1;let I=ne.autoReset,$=qt.enabled,ot=qt.autoUpdate,tt=qt.needsUpdate,Z=qt.type;_e(),ne.autoReset=I,qt.enabled=$,qt.autoUpdate=ot,qt.needsUpdate=tt,qt.type=Z}function Zt(I){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ge(I){let $=I.target;$.removeEventListener("dispose",Ge),an($)}function an(I){_i(I),Ot.remove(I)}function _i(I){let $=Ot.get(I).programs;$!==void 0&&($.forEach(function(ot){wt.releaseProgram(ot)}),I.isShaderMaterial&&wt.releaseShaderCache(I))}this.renderBufferDirect=function(I,$,ot,tt,Z,bt){$===null&&($=Rt);let Gt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Bt=Kt(I,$,ot,tt,Z);Tt.setMaterial(tt,Gt);let jt=ot.index,oe=1;if(tt.wireframe===!0){if(jt=ct.getWireframeAttribute(ot),jt===void 0)return;oe=2}let Se=ot.drawRange,Ce=ot.attributes.position,se=Se.start*oe,Ae=(Se.start+Se.count)*oe;bt!==null&&(se=Math.max(se,bt.start*oe),Ae=Math.min(Ae,(bt.start+bt.count)*oe)),jt!==null?(se=Math.max(se,0),Ae=Math.min(Ae,jt.count)):Ce!=null&&(se=Math.max(se,0),Ae=Math.min(Ae,Ce.count));let $e=Ae-se;if($e<0||$e===1/0)return;kt.setup(Z,tt,Bt,ot,jt);let qe,We=mt;if(jt!==null&&(qe=C.get(jt),We=Xt,We.setIndex(qe)),Z.isMesh)tt.wireframe===!0?(Tt.setLineWidth(tt.wireframeLinewidth*Ht()),We.setMode(Y.LINES)):We.setMode(Y.TRIANGLES);else if(Z.isLine){let wn=tt.linewidth;wn===void 0&&(wn=1),Tt.setLineWidth(wn*Ht()),Z.isLineSegments?We.setMode(Y.LINES):Z.isLineLoop?We.setMode(Y.LINE_LOOP):We.setMode(Y.LINE_STRIP)}else Z.isPoints?We.setMode(Y.POINTS):Z.isSprite&&We.setMode(Y.TRIANGLES);if(Z.isBatchedMesh)if(te.get("WEBGL_multi_draw"))We.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let wn=Z._multiDrawStarts,ae=Z._multiDrawCounts,Dn=Z._multiDrawCount,He=jt?C.get(jt).bytesPerElement:1,fs=Ot.get(tt).currentProgram.getUniforms();for(let En=0;En<Dn;En++)fs.setValue(Y,"_gl_DrawID",En),We.render(wn[En]/He,ae[En])}else if(Z.isInstancedMesh)We.renderInstances(se,$e,Z.count);else if(ot.isInstancedBufferGeometry){let wn=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,ae=Math.min(ot.instanceCount,wn);We.renderInstances(se,$e,ae)}else We.render(se,$e)};function Ha(I,$,ot,tt){U!==null&&I.isNodeMaterial&&U.setObject(tt,I),ut===!0&&vt.setState(I,ot,!1),I.transparent===!0&&I.side===Ee&&I.forceSinglePass===!1?(I.side=Bn,I.needsUpdate=!0,It(I,$,tt),I.side=rs,I.needsUpdate=!0,It(I,$,tt),I.side=Ee):It(I,$,tt)}this.compile=function(I,$,ot=null){ot===null&&(ot=I),U!==null&&U.renderStart(I,$,ot),b=yt.get(ot),b.init($),w.push(b),ot.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),I!==ot&&I.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),Mt=this.localClippingEnabled,ut=vt.init(this.clippingPlanes,Mt),ut===!0&&vt.setGlobalState(this.clippingPlanes,$),U!==null&&qt.render(b.state.shadowsArray,ot,$);let tt=new Set;return I.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let bt=Z.material;if(bt)if(Array.isArray(bt))for(let Gt=0;Gt<bt.length;Gt++){let Bt=bt[Gt];Ha(Bt,ot,$,Z),tt.add(Bt)}else Ha(bt,ot,$,Z),tt.add(bt)}),b=w.pop(),U!==null&&U.renderEnd(),tt},this.compileAsync=function(I,$,ot=null){let tt=this.compile(I,$,ot);return new Promise(Z=>{function bt(){if(tt.forEach(function(Gt){let jt=Ot.get(Gt).currentProgram;(jt===void 0||jt.isReady())&&tt.delete(Gt)}),tt.size===0){Z(I);return}setTimeout(bt,10)}te.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Ns=null;function br(I){Ns&&Ns(I)}function Wa(){Mi.stop()}function Xa(){Mi.start()}let Mi=new dd;Mi.setAnimationLoop(br),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(I){Ns=I,Dt.setAnimationLoop(I),I===null?Mi.stop():Mi.start()},Dt.addEventListener("sessionstart",Wa),Dt.addEventListener("sessionend",Xa),this.render=function(I,$){if($!==void 0&&$.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;U!==null&&U.renderStart(I,$);let ot=Dt.enabled===!0&&Dt.isPresenting===!0,tt=A!==null&&(W===null||ot)&&A.begin(E,W);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera($),$=Dt.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,$,W),b=yt.get(I,w.length),b.init($),b.state.textureUnits=Jt.getTextureUnits(),w.push(b),Nt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?ht.setFromArrayCamera($):_t.setFromProjectionMatrix(Nt,ii,$.reversedDepth),Mt=this.localClippingEnabled,ut=vt.init(this.clippingPlanes,Mt),v=zt.get(I,S.length),v.init(),S.push(v),this.info.render.frame++,Dt.enabled===!0&&Dt.isPresenting===!0){let Gt=E.xr.getDepthSensingMesh();Gt!==null&&us(Gt,$,-1/0,E.sortObjects)}us(I,$,0,E.sortObjects),v.finish(),U!==null&&U.updateLights(b.state.lightsArray),E.sortObjects===!0&&v.sort(j,st),Yt=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,Yt&&K.addToRenderList(v,I),this.info.autoReset===!0&&this.info.reset(),ut===!0&&vt.beginShadows();let Z=b.state.shadowsArray;if(qt.render(Z,I,$),ut===!0&&vt.endShadows(),(tt&&A.hasRenderPass())===!1){let Gt=v.opaque,Bt=v.transmissive;if(b.setupLights(),$.isArrayCamera){let jt=$.cameras;if(Bt.length>0)for(let oe=0,Se=jt.length;oe<Se;oe++){let Ce=jt[oe];Ya(Gt,Bt,I,Ce)}Yt&&K.render(I);for(let oe=0,Se=jt.length;oe<Se;oe++){let Ce=jt[oe];qa(v,I,Ce,Ce.viewport)}}else Bt.length>0&&Ya(Gt,Bt,I,$),Yt&&K.render(I),qa(v,I,$)}W!==null&&V===0&&(Jt.updateMultisampleRenderTarget(W),Jt.updateRenderTargetMipmap(W)),tt&&A.end(E),I.isScene===!0&&I.onAfterRender(E,I,$),kt.resetDefaultState(),D=-1,z=null,w.pop(),w.length>0?(b=w[w.length-1],Jt.setTextureUnits(b.state.textureUnits),ut===!0&&vt.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,S.pop(),S.length>0?v=S[S.length-1]:v=null,U!==null&&U.renderEnd()};function us(I,$,ot,tt){if(I.visible===!1)return;if(I.layers.test($.layers)){if(I.isGroup)ot=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update($);else if(I.isLight)b.pushLight(I),I.castShadow&&b.pushShadow(I);else if(I.isSprite){let Gt=$.isArrayCamera?ht:_t;if(!I.frustumCulled||I.intersectsFrustum(Gt)){tt&&Lt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Nt);let Bt=Ut.update(I),jt=I.material;jt.visible&&v.push(I,Bt,jt,ot,Lt.z,null,$)}}else if(I.isMesh||I.isLine||I.isPoints){let Gt=$.isArrayCamera?ht:_t;if(!I.frustumCulled||I.intersectsFrustum(Gt)){let Bt=Ut.update(I),jt=I.material;if(tt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Lt.copy(I.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Lt.copy(Bt.boundingSphere.center)),Lt.applyMatrix4(I.matrixWorld).applyMatrix4(Nt)),Array.isArray(jt)){let oe=Bt.groups;for(let Se=0,Ce=oe.length;Se<Ce;Se++){let se=oe[Se],Ae=jt[se.materialIndex];Ae&&Ae.visible&&v.push(I,Bt,Ae,ot,Lt.z,se,$)}}else jt.visible&&v.push(I,Bt,jt,ot,Lt.z,null,$)}}}let bt=I.children;for(let Gt=0,Bt=bt.length;Gt<Bt;Gt++)us(bt[Gt],$,ot,tt)}function qa(I,$,ot,tt){let{opaque:Z,transmissive:bt,transparent:Gt}=I;b.setupLightsView(ot),ut===!0&&vt.setGlobalState(E.clippingPlanes,ot),tt&&Tt.viewport(L.copy(tt)),Z.length>0&&Yi(Z,$,ot),bt.length>0&&Yi(bt,$,ot),Gt.length>0&&Yi(Gt,$,ot),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Ya(I,$,ot,tt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[tt.id]===void 0){let se=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[tt.id]=new Jn(1,1,{generateMipmaps:!0,type:se?xi:Wn,minFilter:mi,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}let bt=b.state.transmissionRenderTarget[tt.id],Gt=tt.viewport||L;bt.setSize(Gt.z*E.transmissionResolutionScale,Gt.w*E.transmissionResolutionScale);let Bt=E.getRenderTarget(),jt=E.getActiveCubeFace(),oe=E.getActiveMipmapLevel();E.setRenderTarget(bt),E.getClearColor(G),H=E.getClearAlpha(),H<1&&E.setClearColor(16777215,.5),E.clear(),Yt&&K.render(ot);let Se=E.toneMapping;E.toneMapping=Ti;let Ce=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),b.setupLightsView(tt),ut===!0&&vt.setGlobalState(E.clippingPlanes,tt),Yi(I,ot,tt),Jt.updateMultisampleRenderTarget(bt),Jt.updateRenderTargetMipmap(bt),te.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Ae=0,$e=$.length;Ae<$e;Ae++){let qe=$[Ae],{object:We,geometry:wn,material:ae,group:Dn}=qe;if(ae.side===Ee&&We.layers.test(tt.layers)){let He=ae.side;ae.side=Bn,ae.needsUpdate=!0,Q(We,ot,tt,wn,ae,Dn),ae.side=He,ae.needsUpdate=!0,se=!0}}se===!0&&(Jt.updateMultisampleRenderTarget(bt),Jt.updateRenderTargetMipmap(bt))}E.setRenderTarget(Bt,jt,oe),E.setClearColor(G,H),Ce!==void 0&&(tt.viewport=Ce),E.toneMapping=Se}function Yi(I,$,ot){let tt=$.isScene===!0?$.overrideMaterial:null;for(let Z=0,bt=I.length;Z<bt;Z++){let Gt=I[Z],{object:Bt,geometry:jt,group:oe}=Gt,Se=Gt.material;Se.allowOverride===!0&&tt!==null&&(Se=tt),Bt.layers.test(ot.layers)&&Q(Bt,$,ot,jt,Se,oe)}}function Q(I,$,ot,tt,Z,bt){U!==null&&Z.isNodeMaterial&&U.setObject(I,Z),I.onBeforeRender(E,$,ot,tt,Z,bt),I.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Z.onBeforeRender(E,$,ot,tt,I,bt),Z.transparent===!0&&Z.side===Ee&&Z.forceSinglePass===!1?(Z.side=Bn,Z.needsUpdate=!0,E.renderBufferDirect(ot,$,tt,Z,I,bt),Z.side=rs,Z.needsUpdate=!0,E.renderBufferDirect(ot,$,tt,Z,I,bt),Z.side=Ee):E.renderBufferDirect(ot,$,tt,Z,I,bt),I.onAfterRender(E,$,ot,tt,Z,bt)}function lt(I){let $=0;for(let ot of I)ot.texture!==null&&$++;return $}function It(I,$,ot){$.isScene!==!0&&($=Rt);let tt=Ot.get(I),Z=b.state.lights,bt=b.state.shadowsArray,Gt=Z.state.version,Bt=wt.getParameters(I,Z.state,bt,$,ot,b.state.lightProbeGridArray),jt=wt.getProgramCacheKey(Bt),oe=tt.programs;tt.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?$.environment:null,tt.fog=$.fog;let Se=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;tt.envMap=X.get(I.envMap||tt.environment,Se),tt.envMapRotation=tt.environment!==null&&I.envMap===null?$.environmentRotation:I.envMapRotation,oe===void 0&&(I.addEventListener("dispose",Ge),oe=new Map,tt.programs=oe,tt.programVariants=new Map);let Ce=oe.get(jt);if(Ce!==void 0){if(tt.currentProgram===Ce&&tt.lightsStateVersion===Gt)return ce(I,Bt),Ce}else Bt.uniforms=wt.getUniforms(I),U!==null&&I.isNodeMaterial&&U.build(I,ot,Bt),I.onBeforeCompile(Bt,E),Ce=wt.acquireProgram(Bt,jt),oe.set(jt,Ce),tt.uniforms=Bt.uniforms;let se=tt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(se.clippingPlanes=vt.uniform),ce(I,Bt),tt.needsLights=Me(I),tt.lightsStateVersion=Gt,tt.needsLights&&(se.ambientLightColor.value=Z.state.ambient,se.lightProbe.value=Z.state.probe,se.sunLights.value=Z.state.sun,se.sunLightShadows.value=Z.state.sunShadow,se.directionalLights.value=Z.state.directional,se.directionalLightShadows.value=Z.state.directionalShadow,se.spotLights.value=Z.state.spot,se.spotLightShadows.value=Z.state.spotShadow,se.rectAreaLights.value=Z.state.rectArea,se.ltc_1.value=Z.state.rectAreaLTC1,se.ltc_2.value=Z.state.rectAreaLTC2,se.pointLights.value=Z.state.point,se.pointLightShadows.value=Z.state.pointShadow,se.hemisphereLights.value=Z.state.hemi,se.sunShadowMatrix.value=Z.state.sunShadowMatrix,se.sunShadowCascade.value=Z.state.sunShadowCascade,se.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,se.spotLightMatrix.value=Z.state.spotLightMatrix,se.spotLightMap.value=Z.state.spotLightMap,se.pointShadowMatrix.value=Z.state.pointShadowMatrix),tt.numLightProbeGrids=lt(b.state.lightProbeGridArray),tt.currentProgram=Ce,tt.uniformsList=null,Ce}function ee(I,$,ot,tt,Z){let bt=Ot.get(I),Gt=bt.currentProgram.id+","+tt+","+Z,Bt=bt.programVariants.get(Gt);return Bt===void 0?(Bt=It(I,$,ot),bt.programVariants.set(Gt,Bt)):(bt.currentProgram=Bt,bt.uniformsList=null,bt.outputColorSpace=tt,bt.toneMapping=Z),Bt}function $t(I){if(I.uniformsList===null){let $=I.currentProgram.getUniforms();I.uniformsList=fr.seqWithValue($.seq,I.uniforms)}return I.uniformsList}function ce(I,$){let ot=Ot.get(I);ot.outputColorSpace=$.outputColorSpace,ot.batching=$.batching,ot.batchingColor=$.batchingColor,ot.instancing=$.instancing,ot.instancingColor=$.instancingColor,ot.instancingMorph=$.instancingMorph,ot.skinning=$.skinning,ot.morphTargets=$.morphTargets,ot.morphNormals=$.morphNormals,ot.morphColors=$.morphColors,ot.morphTargetsCount=$.morphTargetsCount,ot.numClippingPlanes=$.numClippingPlanes,ot.numIntersection=$.numClipIntersection,ot.vertexAlphas=$.vertexAlphas,ot.vertexTangents=$.vertexTangents,ot.toneMapping=$.toneMapping}function Kt(I,$,ot,tt,Z){$.isScene!==!0&&($=Rt),Jt.resetTextureUnits();let bt=$.fog,Gt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?$.environment:null,Bt=W===null?E.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Fe.workingColorSpace,jt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,oe=X.get(tt.envMap||Gt,jt),Se=tt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Ce=!!ot.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),se=!!ot.morphAttributes.position,Ae=!!ot.morphAttributes.normal,$e=!!ot.morphAttributes.color,qe=Ti;tt.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(qe=E.toneMapping);let We=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,wn=We!==void 0?We.length:0,ae=Ot.get(tt),Dn=b.state.lights;if(ut===!0&&(Mt===!0||I!==z)){let en=I===z&&tt.id===D;vt.setState(tt,I,en)}let He=!1,fs=!1;tt.version===ae.__version?ae.needsLights&&ae.lightsStateVersion!==Dn.state.version||Z.isBatchedMesh&&ae.batching===!1||!Z.isBatchedMesh&&ae.batching===!0||Z.isBatchedMesh&&ae.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&ae.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&ae.instancing===!1||!Z.isInstancedMesh&&ae.instancing===!0||Z.isSkinnedMesh&&ae.skinning===!1||!Z.isSkinnedMesh&&ae.skinning===!0||Z.isInstancedMesh&&ae.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&ae.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&ae.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&ae.instancingMorph===!1&&Z.morphTexture!==null||ae.envMap!==oe||tt.fog===!0&&ae.fog!==bt||ae.numClippingPlanes!==void 0&&(ae.numClippingPlanes!==vt.numPlanes||ae.numIntersection!==vt.numIntersection)||ae.vertexAlphas!==Se||ae.vertexTangents!==Ce||ae.morphTargets!==se||ae.morphNormals!==Ae||ae.morphColors!==$e||ae.morphTargetsCount!==wn||ae.numLightProbeGrids!==lt(b.state.lightProbeGridArray)?He=!0:(ae.outputColorSpace!==Bt||ae.toneMapping!==qe)&&(fs=!0):(He=!0,ae.__version=tt.version);let En=ae.currentProgram;(He===!0||fs===!0)&&(En=fs===!0?ee(tt,$,Z,Bt,qe):It(tt,$,Z),U&&tt.isNodeMaterial&&U.onUpdateProgram(tt,En,ae));let Za=!1,Zi=!1,ds=!1,ke=En.getUniforms(),Mn=ae.uniforms;if(Tt.useProgram(En.program)&&(Za=!0,Zi=!0,ds=!0),tt.id!==D&&(D=tt.id,Zi=!0),Za||z!==I){Tt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),ke.setValue(Y,"projectionMatrix",I.projectionMatrix),ke.setValue(Y,"viewMatrix",I.matrixWorldInverse);let pn=ke.map.cameraPosition;pn!==void 0&&pn.setValue(Y,Vt.setFromMatrixPosition(I.matrixWorld)),me.logarithmicDepthBuffer&&ke.setValue(Y,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&ke.setValue(Y,"isOrthographic",I.isOrthographicCamera===!0),z!==I&&(z=I,Zi=!0,ds=!0)}if(ae.needsLights&&(Dn.state.sunShadowMap.length>0&&ke.setValue(Y,"sunShadowMap",Dn.state.sunShadowMap,Jt),Dn.state.directionalShadowMap.length>0&&ke.setValue(Y,"directionalShadowMap",Dn.state.directionalShadowMap,Jt),Dn.state.spotShadowMap.length>0&&ke.setValue(Y,"spotShadowMap",Dn.state.spotShadowMap,Jt),Dn.state.pointShadowMap.length>0&&ke.setValue(Y,"pointShadowMap",Dn.state.pointShadowMap,Jt)),Z.isSkinnedMesh){ke.setOptional(Y,Z,"bindMatrix"),ke.setOptional(Y,Z,"bindMatrixInverse");let en=Z.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),ke.setValue(Y,"boneTexture",en.boneTexture,Jt))}Z.isBatchedMesh&&(ke.setOptional(Y,Z,"batchingTexture"),ke.setValue(Y,"batchingTexture",Z._matricesTexture,Jt),ke.setOptional(Y,Z,"batchingIdTexture"),ke.setValue(Y,"batchingIdTexture",Z._indirectTexture,Jt),ke.setOptional(Y,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ke.setValue(Y,"batchingColorTexture",Z._colorsTexture,Jt));let ci=ot.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&St.update(Z,ot,En),(Zi||ae.receiveShadow!==Z.receiveShadow)&&(ae.receiveShadow=Z.receiveShadow,ke.setValue(Y,"receiveShadow",Z.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&$.environment!==null&&(Mn.envMapIntensity.value=$.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=y2()),Zi){if(ke.setValue(Y,"toneMappingExposure",E.toneMappingExposure),ae.needsLights&&re(Mn,ds),bt&&tt.fog===!0&&Wt.refreshFogUniforms(Mn,bt),Wt.refreshMaterialUniforms(Mn,tt,J,at,b.state.transmissionRenderTarget[I.id]),ae.needsLights&&ae.numLightProbeGrids>0){let en=M,pn=0;for(let Di of b.state.lightProbeGridArray)Di.texture!==null&&(en.textures[pn]=Di.texture,en.min[pn]=Di.boundingBox.min,en.max[pn]=Di.boundingBox.max,en.resolution[pn]=Di.resolution,pn++);for(let Di in en)en[Di].length=pn;Mn.probesSH.value=en.textures,Mn.probesMin.value=en.min,Mn.probesMax.value=en.max,Mn.probesResolution.value=en.resolution}fr.upload(Y,$t(ae),Mn,Jt)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(fr.upload(Y,$t(ae),Mn,Jt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&ke.setValue(Y,"center",Z.center),ke.setValue(Y,"modelViewMatrix",Z.modelViewMatrix),ke.setValue(Y,"normalMatrix",Z.normalMatrix),ke.setValue(Y,"modelMatrix",Z.matrixWorld),tt.uniformsGroups!==void 0){let en=tt.uniformsGroups;for(let pn=0,Di=en.length;pn<Di;pn++){let gu=en[pn];le.update(gu,En),le.bind(gu,En)}}return En}function re(I,$){I.ambientLightColor.needsUpdate=$,I.lightProbe.needsUpdate=$,I.sunLights.needsUpdate=$,I.sunLightShadows.needsUpdate=$,I.directionalLights.needsUpdate=$,I.directionalLightShadows.needsUpdate=$,I.pointLights.needsUpdate=$,I.pointLightShadows.needsUpdate=$,I.spotLights.needsUpdate=$,I.spotLightShadows.needsUpdate=$,I.rectAreaLights.needsUpdate=$,I.hemisphereLights.needsUpdate=$}function Me(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(I,$,ot){let tt=Ot.get(I);tt.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Ot.get(I.texture).__webglTexture=$,Ot.get(I.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:ot,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,$){let ot=Ot.get(I);ot.__webglFramebuffer=$,ot.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(I,$=0,ot=0){W=I,k=$,V=ot;let tt=null,Z=!1,bt=!1;if(I){let Bt=Ot.get(I);if(Bt.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(Y.FRAMEBUFFER,Bt.__webglFramebuffer),L.copy(I.viewport),F.copy(I.scissor),q=I.scissorTest,Tt.viewport(L),Tt.scissor(F),Tt.setScissorTest(q),D=-1;return}else if(Bt.__webglFramebuffer===void 0)Jt.setupRenderTarget(I);else if(Bt.__hasExternalTextures)Jt.rebindTextures(I,Ot.get(I.texture).__webglTexture,Ot.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Se=I.depthTexture;if(Bt.__boundDepthTexture!==Se){if(Se!==null&&Ot.has(Se)&&(I.width!==Se.image.width||I.height!==Se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(I)}}let jt=I.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(bt=!0);let oe=Ot.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(oe[$])?tt=oe[$][ot]:tt=oe[$],Z=!0):I.samples>0&&Jt.useMultisampledRTT(I)===!1?tt=Ot.get(I).__webglMultisampledFramebuffer:Array.isArray(oe)?tt=oe[ot]:tt=oe,L.copy(I.viewport),F.copy(I.scissor),q=I.scissorTest}else L.copy(it).multiplyScalar(J).floor(),F.copy(ft).multiplyScalar(J).floor(),q=pt;if(ot!==0&&(tt=P),Tt.bindFramebuffer(Y.FRAMEBUFFER,tt)&&Tt.drawBuffers(I,tt),Tt.viewport(L),Tt.scissor(F),Tt.setScissorTest(q),Z){let Bt=Ot.get(I.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+$,Bt.__webglTexture,ot)}else if(bt){let Bt=$;for(let jt=0;jt<I.textures.length;jt++){let oe=Ot.get(I.textures[jt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+jt,oe.__webglTexture,ot,Bt)}}else if(I!==null&&ot!==0){let Bt=Ot.get(I.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Bt.__webglTexture,ot)}D=-1};function Le(I){let $=Ot.get(I);return($.__readFormat!==I.format||$.__readType!==I.type)&&($.__readFormat=I.format,$.__readType=I.type,$.__formatReadable=me.textureFormatReadable(I.format),$.__typeReadable=me.textureTypeReadable(I.type)),$}this.readRenderTargetPixels=function(I,$,ot,tt,Z,bt,Gt,Bt=0){if(!(I&&I.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=Ot.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Gt!==void 0&&(jt=jt[Gt],Array.isArray(jt)&&(jt=jt[0])),jt){Tt.bindFramebuffer(Y.FRAMEBUFFER,jt);try{let oe=I.textures[Bt],Se=oe.format,Ce=oe.type;I.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Bt);let se=Le(oe);if(se.__formatReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=I.width-tt&&ot>=0&&ot<=I.height-Z&&Y.readPixels($,ot,tt,Z,Ft.convert(Se),Ft.convert(Ce),bt)}finally{let oe=W!==null?Ot.get(W).__webglFramebuffer:null;Tt.bindFramebuffer(Y.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(I,$,ot,tt,Z,bt,Gt,Bt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=Ot.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Gt!==void 0&&(jt=jt[Gt],Array.isArray(jt)&&(jt=jt[0])),jt)if($>=0&&$<=I.width-tt&&ot>=0&&ot<=I.height-Z){Tt.bindFramebuffer(Y.FRAMEBUFFER,jt);let oe=I.textures[Bt],Se=oe.format,Ce=oe.type;I.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Bt);let se=Le(oe);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ae),Y.bufferData(Y.PIXEL_PACK_BUFFER,bt.byteLength,Y.STREAM_READ),Y.readPixels($,ot,tt,Z,Ft.convert(Se),Ft.convert(Ce),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let $e=W!==null?Ot.get(W).__webglFramebuffer:null;Tt.bindFramebuffer(Y.FRAMEBUFFER,$e);let qe=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Uf(Y,qe,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ae),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,bt),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Ae),Y.deleteSync(qe),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,$=null,ot=0){let tt=Math.pow(2,-ot),Z=Math.floor(I.image.width*tt),bt=Math.floor(I.image.height*tt),Gt=$!==null?$.x:0,Bt=$!==null?$.y:0;Jt.setTexture2D(I,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ot,0,0,Gt,Bt,Z,bt),Tt.unbindTexture()},this.copyTextureToTexture=function(I,$,ot=null,tt=null,Z=0,bt=0){let Gt,Bt,jt,oe,Se,Ce,se,Ae,$e,qe=I.isCompressedTexture?I.mipmaps[bt]:I.image;if(ot!==null)Gt=ot.max.x-ot.min.x,Bt=ot.max.y-ot.min.y,jt=ot.isBox3?ot.max.z-ot.min.z:1,oe=ot.min.x,Se=ot.min.y,Ce=ot.isBox3?ot.min.z:0;else{let ke=Math.pow(2,-Z);Gt=Math.floor(qe.width*ke),Bt=Math.floor(qe.height*ke),I.isDataArrayTexture?jt=qe.depth:I.isData3DTexture?jt=Math.floor(qe.depth*ke):jt=1,oe=0,Se=0,Ce=0}tt!==null?(se=tt.x,Ae=tt.y,$e=tt.z):(se=0,Ae=0,$e=0);let We=Ft.convert($.format),wn=Ft.convert($.type),ae;$.isData3DTexture?(Jt.setTexture3D($,0),ae=Y.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Jt.setTexture2DArray($,0),ae=Y.TEXTURE_2D_ARRAY):(Jt.setTexture2D($,0),ae=Y.TEXTURE_2D),Tt.activeTexture(Y.TEXTURE0),Tt.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,$.flipY),Tt.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Tt.pixelStorei(Y.UNPACK_ALIGNMENT,$.unpackAlignment);let Dn=Tt.getParameter(Y.UNPACK_ROW_LENGTH),He=Tt.getParameter(Y.UNPACK_IMAGE_HEIGHT),fs=Tt.getParameter(Y.UNPACK_SKIP_PIXELS),En=Tt.getParameter(Y.UNPACK_SKIP_ROWS),Za=Tt.getParameter(Y.UNPACK_SKIP_IMAGES);Tt.pixelStorei(Y.UNPACK_ROW_LENGTH,qe.width),Tt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,qe.height),Tt.pixelStorei(Y.UNPACK_SKIP_PIXELS,oe),Tt.pixelStorei(Y.UNPACK_SKIP_ROWS,Se),Tt.pixelStorei(Y.UNPACK_SKIP_IMAGES,Ce);let Zi=I.isDataArrayTexture||I.isData3DTexture,ds=$.isDataArrayTexture||$.isData3DTexture;if(I.isDepthTexture){let ke=Ot.get(I),Mn=Ot.get($),ci=Ot.get(ke.__renderTarget),en=Ot.get(Mn.__renderTarget);Tt.bindFramebuffer(Y.READ_FRAMEBUFFER,ci.__webglFramebuffer),Tt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let pn=0;pn<jt;pn++)Zi&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ot.get(I).__webglTexture,Z,Ce+pn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ot.get($).__webglTexture,bt,$e+pn)),Y.blitFramebuffer(oe,Se,oe+Gt,Se+Bt,se,Ae,se+Gt,Ae+Bt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Tt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(Z!==0||I.isRenderTargetTexture||Ot.has(I)){let ke=Ot.get(I),Mn=Ot.get($);Tt.bindFramebuffer(Y.READ_FRAMEBUFFER,R),Tt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,N);for(let ci=0;ci<jt;ci++)Zi?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ke.__webglTexture,Z,Ce+ci):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ke.__webglTexture,Z),ds?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Mn.__webglTexture,bt,$e+ci):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Mn.__webglTexture,bt),Z!==0?Y.blitFramebuffer(oe,Se,oe+Gt,Se+Bt,se,Ae,se+Gt,Ae+Bt,Y.COLOR_BUFFER_BIT,Y.NEAREST):ds?Y.copyTexSubImage3D(ae,bt,se,Ae,$e+ci,oe,Se,Gt,Bt):Y.copyTexSubImage2D(ae,bt,se,Ae,oe,Se,Gt,Bt);Tt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else ds?I.isDataTexture||I.isData3DTexture?Y.texSubImage3D(ae,bt,se,Ae,$e,Gt,Bt,jt,We,wn,qe.data):$.isCompressedArrayTexture?Y.compressedTexSubImage3D(ae,bt,se,Ae,$e,Gt,Bt,jt,We,qe.data):Y.texSubImage3D(ae,bt,se,Ae,$e,Gt,Bt,jt,We,wn,qe):I.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,bt,se,Ae,Gt,Bt,We,wn,qe.data):I.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,bt,se,Ae,qe.width,qe.height,We,qe.data):Y.texSubImage2D(Y.TEXTURE_2D,bt,se,Ae,Gt,Bt,We,wn,qe);Tt.pixelStorei(Y.UNPACK_ROW_LENGTH,Dn),Tt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,He),Tt.pixelStorei(Y.UNPACK_SKIP_PIXELS,fs),Tt.pixelStorei(Y.UNPACK_SKIP_ROWS,En),Tt.pixelStorei(Y.UNPACK_SKIP_IMAGES,Za),bt===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&Y.generateMipmap(ae),Tt.unbindTexture()},this.initRenderTarget=function(I){Ot.get(I).__webglFramebuffer===void 0&&Jt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Jt.setTextureCube(I,0):I.isData3DTexture?Jt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Jt.setTexture2DArray(I,0):Jt.setTexture2D(I,0),Tt.unbindTexture()},this.resetState=function(){k=0,V=0,W=null,Tt.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}};var xt=Math.PI*2,B=(i,t,e)=>new rt(i,t,e),dt=(i,t,e)=>i+(t-i)*e,fe=(i,t,e)=>Math.min(e,Math.max(t,i)),Et=(i,t,e)=>{let n=fe((e-i)/(t-i),0,1);return n*n*(3-2*n)},Ne=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},wd=new Map,O=i=>{let t=wd.get(i);return t||wd.set(i,t=new gt(i)),t},nt=(i,t,e)=>new gt().lerpColors(O(i),O(t),e),tn=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[a,o]=i[s],[h,c]=i[r];o>e!=c>e&&t<(h-a)*(e-o)/(c-o)+a&&(n=!n)}return n},Cn=(i,t,e)=>Math.min(...i.map(([n,s],r)=>{let[a,o]=i[(r+1)%i.length],h=a-n,c=o-s,l=fe(((t-n)*h+(e-s)*c)/(h*h+c*c||1),0,1);return Math.hypot(t-n-h*l,e-s-c*l)}));function hn(i){let t=0,e=0;i.forEach(([l,u],f)=>{let[d,m]=i[(f+1)%i.length],x=Math.hypot(d-l,m-u);x>t&&(t=x,e=Math.atan2(m-u,d-l))});let n=[Math.cos(e),Math.sin(e)],s=[-n[1],n[0]],r=i.map(l=>l[0]*n[0]+l[1]*n[1]),a=i.map(l=>l[0]*s[0]+l[1]*s[1]),o=[Math.min(...r),Math.min(...a)],h=[Math.max(...r),Math.max(...a)],c=[(o[0]+h[0])/2,(o[1]+h[1])/2];return{a:e,u:n,v:s,L:h[0]-o[0],W:h[1]-o[1],at:(l,u)=>[n[0]*(c[0]+l)+s[0]*(c[1]+u),n[1]*(c[0]+l)+s[1]*(c[1]+u)],to:(l,u)=>[l*n[0]+u*n[1]-c[0],l*s[0]+u*s[1]-c[1]]}}var xe=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[]}vertex(t,e,n,s,r){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.uv.push(n,s),this.c.push(r.r,r.g,r.b),this.p.length/3-1}tube(t,e,n,s=6,r=1){let a=this.p.length/3,o=t.length-1,h=B(1,0,0),c=0;t.forEach((l,u)=>{let f=t[Math.min(u+1,o)].clone().sub(t[Math.max(u-1,0)]).normalize();u&&(c+=l.distanceTo(t[u-1])),Math.abs(f.dot(h))>.95&&(h=Math.abs(f.y)<.9?B(0,1,0):B(0,0,1)),h=h.clone().addScaledVector(f,-h.dot(f)).normalize();let d=f.clone().cross(h),m=typeof e=="function"?e(u/o):e[u],x=n.isColor?n:n(u/o);for(let p=0;p<=s;p++){let g=p/s*xt,_=h.clone().multiplyScalar(Math.cos(g)).addScaledVector(d,Math.sin(g));this.vertex(l.clone().addScaledVector(_,m),_,p/s*r,c*r,x)}});for(let l=0;l<o;l++)for(let u=0;u<s;u++){let f=a+l*(s+1)+u,d=f+s+1;this.i.push(f,f+1,d,d,f+1,d+1)}return this}face(t,e,n=1){let s=t[1].clone().sub(t[0]).cross(t[2].clone().sub(t[0])).normalize(),r=this.p.length/3,a=t[1].clone().sub(t[0]).normalize(),o=s.clone().cross(a);t.forEach(h=>{let c=h.clone().sub(t[0]);this.vertex(h,s,c.dot(a)*n,c.dot(o)*n,e)});for(let h=1;h<t.length-1;h++)this.i.push(r,r+h,r+h+1);return this}done(){let t=new Qe;return t.setAttribute("position",new Ye(new Float32Array(this.p),3)),t.setAttribute("normal",new Ye(new Float32Array(this.n),3)),t.setAttribute("uv",new Ye(new Float32Array(this.uv),2)),t.setAttribute("color",new Ye(new Float32Array(this.c),3)),t.setIndex(this.i),t}};function on(i,t){let e=Ne(t),n=i,s=Float32Array.from({length:n*n},e);return(r,a)=>{let o=Math.floor(r),h=Math.floor(a),c=r-o,l=a-h,u=c*c*(3-2*c),f=l*l*(3-2*l),d=(m,x)=>s[(x%n+n)%n*n+(m%n+n)%n];return dt(dt(d(o,h),d(o+1,h),u),dt(d(o,h+1),d(o+1,h+1),u),f)}}var Ed=new Map;function Sn(i,t,e,n,s=!0){let r=Ed.get(i);if(!r){Ed.set(i,r=new Uint8Array(t*e*4));let o=n();for(let h=0;h<e;h++)for(let c=0;c<t;c++){let l=o(c/t,h/e),u=(h*t+c)*4;r[u]=fe(l[0],0,1)*255,r[u+1]=fe(l[1],0,1)*255,r[u+2]=fe(l[2],0,1)*255,r[u+3]=255}}let a=new _s(r,t,e,Qn);return a.colorSpace=Nn,a.generateMipmaps=!0,a.minFilter=mi,a.magFilter=yn,a.anisotropy=4,s&&(a.wrapS=a.wrapT=js),a.needsUpdate=!0,a}var Ta=i=>{let t=on(64,3),e=on(64,8),n=512,s=Ta.base??(Ta.base=(()=>{let r=Ne(17),a=new Float32Array(n*n*3);for(let o=0;o<n;o++)for(let h=0;h<n;h++){let c=h/n,l=o/n,u=t(c*4,l*4),f=t(c*16,l*16),d=t(c*64,l*64),m=e(c*64+.5,l*64+.5),x=(o*n+h)*3;a[x]=.8+(u-.5)*.14+(f-.5)*.16+(d-.5)*.2+(r()-.5)*.22,a[x+1]=u*.4+f*.3+m*.3,a[x+2]=m}return a})());return Sn("soil"+i,n,n,()=>(r,a)=>{let o=(Math.round(a*n)*n+Math.round(r*n))*3,h=s[o],c=s[o+2],l=Et(.55-i*.65,1.1-i*.65,s[o+1])*.85;return[dt(.95*h,.74*h+c*.05,l),dt(.86*h,.82*h+c*.06,l),dt(.75*h,.58*h,l)]})},Td=()=>Sn("roof",64,64,()=>(i,t)=>{let e=t*4%1,n=(i*4+Math.floor(t*4)%2*.5)%1,s=.95-Et(.75,1,e)*.45-Et(.1,0,Math.min(n,1-n))*.18;return[s,s,s]});function ti(i,{glow:t=0,warm:e=[1,1,1]}={}){return i.onBeforeCompile=n=>{n.uniforms.glow={value:t},n.uniforms.warm={value:new gt(...e)},n.fragmentShader=n.fragmentShader.replace("#include <lights_lambert_pars_fragment>",`#include <lights_lambert_pars_fragment>
      uniform float glow; uniform vec3 warm;
      void RE_Through( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
        float d=dot( geometryNormal, directLight.direction );
        reflectedLight.directDiffuse += ( saturate( d ) + glow * saturate( -d ) * warm ) * directLight.color * BRDF_Lambert( material.diffuseColor );
      }
      #undef RE_Direct
      #define RE_Direct RE_Through`)},i.customProgramCacheKey=()=>"lit"+t+e,i}var Ve=class{constructor(t,e,n,{from:s=0,to:r=1/0,shadow:a=!1,receive:o=!0}={}){Object.assign(this,{scene:t,geometry:e,material:n,from:s,to:r,shadow:a,receive:o,n:0,room:256,m:new Float32Array(4096),c:new Float32Array(768),at:new Float32Array(512)})}add({elements:t},e){if(this.n===this.room){let s=(r,a)=>{let o=new Float32Array(this.room*2*a);return o.set(r),o};this.m=s(this.m,16),this.c=s(this.c,3),this.at=s(this.at,2),this.room*=2}let n=this.n++;this.m.set(t,n*16),this.c[n*3]=e.r,this.c[n*3+1]=e.g,this.c[n*3+2]=e.b,this.at[n*2]=t[12],this.at[n*2+1]=t[14]}ready(){let t=this.n;return this.mesh=new ys(this.geometry,this.material,Math.max(1,t)),this.mesh.setColorAt(0,new gt(1,1,1)),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.shadow,this.mesh.receiveShadow=this.receive,this.scene.add(this.mesh),this.fill(this.shadow?null:[]),this}fill(t,[e,n]=[this.from,this.to]){let{m:s,c:r,at:a,mesh:o}=this,h=o.instanceMatrix.array,c=o.instanceColor.array,l=0;for(let u=0;u<this.n;u++){if(t){let f=1/0;for(let d of t)f=Math.min(f,Math.hypot(a[u*2]-d.x,a[u*2+1]-d.z));if(f<e||f>=n)continue}h.set(s.subarray(u*16,u*16+16),l*16),c.set(r.subarray(u*3,u*3+3),l*3),l++}o.count=l,o.visible=l>0;for(let[u,f]of[[o.instanceMatrix,16],[o.instanceColor,3]])u.clearUpdateRanges(),u.addUpdateRange(0,l*f),u.needsUpdate=!0}},Ea={m:new De,p:B(0,0,0),q:new On,e:new Gn(0,0,0,"YXZ"),s:B(1,1,1)},we=(i,t,e,n,s,r,a,o=a)=>Ea.m.compose(Ea.p.set(i,t,e),Ea.q.setFromEuler(Ea.e.set(n,s,r,"YXZ")),Ea.s.set(a,o,a));function qh(i,t=!1){let e=new xe,n=new gt(.4,.42,.34),s=new gt(1,1,1),r=new gt(1.25,1.05,.72),a=(o,h,c,l,u,f,d=s,m=0)=>{let x=Math.cos(o),p=Math.sin(o),g=B(x*.4,1,p*.4).normalize(),_=e.p.length/3;if(t){e.vertex(B(u-p*l,m,f+x*l),g,0,0,n),e.vertex(B(u+p*l,m,f-x*l),g,0,0,n),e.vertex(B(u+x*c*.8,m+h*.95,f+p*c*.8),g,0,0,d),e.i.push(_,_+1,_+2);return}[[0,0,1],[.12,.35,1],[.42,.75,.7],[1,1,0]].forEach(([y,M,v],b)=>{let S=b?b<3?n.clone().lerp(s,.45+b*.25):d:n;e.vertex(B(u+x*c*y-p*l*v,m+h*M*(1-.12*y),f+p*c*y+x*l*v),g,0,0,S),v&&e.vertex(B(u+x*c*y+p*l*v,m+h*M*(1-.12*y),f+p*c*y-x*l*v),g,0,0,S)}),e.i.push(_,_+1,_+2,_+2,_+1,_+3,_+2,_+3,_+4,_+4,_+3,_+5,_+4,_+5,_+6)};if(t){for(let o=0;o<22;o++)a(i()*xt,.45+i()*.55,.15+i()*.4,.026+i()*.016,(i()-.5)*.42,(i()-.5)*.42,o<4?r:s);return e.done()}for(let o=0;o<13;o++)a(i()*xt,.45+i()*.4,.15+i()*.45,.016+i()*.012,(i()-.5)*.35,(i()-.5)*.35);for(let o=0;o<4;o++){let h=i()*xt,c=.85+i()*.35,l=(i()-.5)*.3,u=(i()-.5)*.3,f=.12;a(h,c,f,.006,l,u,r);for(let d=0;d<5;d++)a(h+d*1.3,c*.12,.05,.012,l+Math.cos(h)*f*.9,u+Math.sin(h)*f*.9,r,c*(.72+d*.045))}for(let o=0;o<7;o++)a(i()*xt,.16+i()*.2,.2+i()*.16,.05+i()*.03,(i()-.5)*.3,(i()-.5)*.3);return e.done()}function Ad(i){let t=new xe,e=new gt(.42,.44,.38),n=new gt(1,1,1);for(let s=0;s<7;s++){let r=i()*xt,a=.55+i()*.45,o=.15+i()*.5,h=.035,c=(i()-.5)*.35,l=(i()-.5)*.35,u=Math.cos(r),f=Math.sin(r),d=B(u*.3,1,f*.3).normalize(),m=t.p.length/3;t.vertex(B(c-f*h,0,l+u*h),d,0,0,e),t.vertex(B(c+f*h,0,l-u*h),d,0,0,e),t.vertex(B(c+u*o*.4-f*h*.8,a*.6,l+f*o*.4+u*h*.8),d,0,0,n),t.vertex(B(c+u*o*.4+f*h*.8,a*.6,l+f*o*.4-u*h*.8),d,0,0,n),t.vertex(B(c+u*o,a,l+f*o),d,0,0,n),t.i.push(m,m+1,m+2,m+2,m+1,m+3,m+2,m+3,m+4)}return t.done()}var _n=(i,t,e,n=.25)=>{let s=new es(i.map(([c,l])=>new ie(c,l))),r=new Ss(s);r.rotateX(-Math.PI/2);let a=r.attributes.position,o=r.attributes.uv;for(let c=0;c<a.count;c++)o.setXY(c,a.getX(c)*n,a.getZ(c)*n);let h=new pe(r,e);return h.position.y=t,h.receiveShadow=!0,h};function tl(i,t,e,n){let s=hn(t),r=new xe,a=Ne(Math.round(s.L*100)),o=(A,E,T)=>{let[U,P]=s.at(A,E);return B(U,T,-P)},h=s.L/2,c=s.W/2;if(e==="house"){let E=N=>{let k=N/10*Math.PI;return[-Math.cos(k)*c,1.15+Math.sin(k)*Math.min(1.7,c*.62)]},T=new gt("#ffffff"),U=new xe,P=[[-c,0],...Array.from({length:11},(N,k)=>E(k)),[c,0]];for(let N=0;N<P.length-1;N++)r.face([o(-h,P[N][0],P[N][1]),o(h,P[N][0],P[N][1]),o(h,P[N+1][0],P[N+1][1]),o(-h,P[N+1][0],P[N+1][1])],T);for(let N of[-h,h])for(let k=1;k<P.length-1;k++)r.face([o(N,P[0][0],0),o(N,P[k][0],P[k][1]),o(N,P[k+1][0],P[k+1][1])],T);for(let N=-h;N<=h+.01;N+=h*2/Math.round(h*2/1.5))U.tube(P.map(([k,V])=>o(N,k,V)),()=>.02,new gt("#aab3b6"),4);i.add(new pe(r.done(),n.film));let R=new pe(U.done(),n.steel);i.add(R);return}let l=r,u=e==="home",f=u?3.3:2.7,d=u?2.3:1.2,m=u?.7:.4,x=u?new gt("#e9e2d3"):new gt("#b9ab95"),p=new gt("#4c5257"),g=u?new gt("#59646e"):new gt("#8d9296");for(let A=0;A<t.length;A++){let E=t[A],T=t[(A+1)%t.length],U=Math.hypot(T[0]-E[0],T[1]-E[1]);zn(t)>0||([E,T]=[T,E]);let R=k=>B(dt(E[0],T[0],k),0,-dt(E[1],T[1],k)),N=B(- -(T[1]-E[1]),0,T[0]-E[0]).normalize();r.face([R(0),R(1),R(1).setY(f),R(0).setY(f)],x);for(let k=0;k<Math.floor(U/3);k++){let V=(k+.5)/Math.floor(U/3),W=.85/U,D=k===0&&A%3===0,z=D?.1:.9,L=2.1,F=N.clone().multiplyScalar(.03);if(r.face([R(V-W).setY(z).add(F),R(V+W).setY(z).add(F),R(V+W).setY(L).add(F),R(V-W).setY(L).add(F)],p),n.trim){let q=.05/U,G=F.clone().multiplyScalar(1.8),H=(et,at,J,j)=>l.face([R(V+et).setY(J).add(G),R(V+at).setY(J).add(G),R(V+at).setY(j).add(G),R(V+et).setY(j).add(G)],n.trim);H(-W-q,-W+q,z,L+.05),H(W-q,W+q,z,L+.05),H(-q*.7,q*.7,z,L),H(-W,W,L-.05,L+.05),H(-W-q,W+q,z-.05,z+.05)}}}let _=h+m,y=c+m,M=u?Math.max(.4,h-c):_,v=new xe,b=f-.05,S=f+d,w=(A,E,T)=>o(A,E,T);v.face([w(-_,-y,b),w(_,-y,b),w(M,0,S),w(-M,0,S)],g,.8),v.face([w(_,y,b),w(-_,y,b),w(-M,0,S),w(M,0,S)],g,.8),v.face([w(_,-y,b),w(_,y,b),w(M,0,S)],g,.8),v.face([w(-_,y,b),w(-_,-y,b),w(-M,0,S)],g,.8);for(let[A,E]of[[r,n.plain],[v,n.roof]]){let T=new pe(A.done(),E);T.castShadow=T.receiveShadow=!0,i.add(T)}}var zn=i=>i.reduce((t,[e,n],s)=>{let[r,a]=i[(s+1)%i.length];return t+e*a-r*n},0)/2;function Rd(i,t,e,n=190,s=1){let r=new xe,a=on(64,21),o=720,h=new gt(t),c=h.clone().lerp(new gt("#ffffff"),.12),l=f=>{let d=f*64/o;return(2+5*Math.pow(a(d,1.5),1.6)+2.6*a(d*4,4.5)+1.6*a(d*11.25,7.5))*s},u=(f,d,m)=>B(e.x+Math.cos(f/o*xt)*m,d,e.z+Math.sin(f/o*xt)*m);for(let f=0;f<o;f++){let d=r.p.length/3,m=B(0,1,0);r.vertex(u(f,-1,n),m,0,0,h),r.vertex(u(f+1,-1,n),m,0,0,h),r.vertex(u(f+1,l((f+1)%o),n),m,0,0,c),r.vertex(u(f,l(f),n),m,0,0,c),r.i.push(d,d+1,d+2,d,d+2,d+3)}i.add(new pe(r.done(),new $n({vertexColors:!0,side:Ee,fog:!1})))}var Yh=`uniform vec3 top,low,sun,warm;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    vec3 heaven(vec3 v){float y=max(v.y,0.);vec3 c=mix(low,top,pow(smoothstep(0.,.75,y),.62));
      vec2 p=v.xz/(y+.22)*1.5;float q=n(p)*.5+n(p*2.1+4.)*.27+n(p*4.3+9.)*.15+n(p*9.+2.)*.08;c=mix(c,vec3(1.),smoothstep(.50,.78,q)*.62*smoothstep(.02,.22,y));
      float s=max(dot(v,sun),0.);c+=warm*(pow(s,900.)*6.+pow(s,40.)*.22+pow(s,6.)*.08);
      return c;}`,Cd=(i,t,e,n)=>new pe(new Qe().copy(v2()),new Hn({side:Ee,depthWrite:!1,fog:!1,uniforms:{top:{value:new gt(i)},low:{value:new gt(t)},sun:{value:e},warm:{value:new gt(n)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;
${Yh}
    void main(){vec3 c=heaven(normalize(d));
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));function v2(){let i=new xe,t=new gt(1,1,1);for(let e=0;e<=12;e++)for(let n=0;n<=24;n++){let s=e/12*Math.PI,r=n/24*xt,a=B(Math.sin(s)*Math.cos(r),Math.cos(s),Math.sin(s)*Math.sin(r)).multiplyScalar(400);i.vertex(a,a,0,0,t)}for(let e=0;e<12;e++)for(let n=0;n<24;n++){let s=e*25+n,r=s+25;i.i.push(s,r,s+1,r,r+1,s+1)}return i.done()}function Id(i){let t=23.4*Math.sin((i*30.4-96)/365*xt)*Math.PI/180,e=36.3*Math.PI/180,n=-28*Math.PI/180,s=Math.sin(e)*Math.sin(t)+Math.cos(e)*Math.cos(t)*Math.cos(n),r=-Math.cos(t)*Math.sin(n),a=Math.cos(e)*Math.sin(t)-Math.sin(e)*Math.cos(t)*Math.cos(n);return B(r,s,-a).normalize()}var Ia={};gl(Ia,{airs:()=>I2,grow:()=>Ca,months:()=>C2,stageAt:()=>Ra,stands:()=>L2});var el=()=>Sn("leaf",256,256,()=>(i,t)=>{let e=el.g??(el.g=on(32,5)),n=Math.abs(i-.5)*2,s=t-Math.pow(n,1.25)*.46+.06,r=(s*6.2%1+1)%1,a=Math.min(r,1-r)/6.2,o=Et(.03,.006,n),h=Et(.01,.002,a)*Et(1.05,.5,n)*.75,c=(s*31%1+1)%1,l=Et(.12,.02,Math.min(c,1-c))*.1,u=(e(i*31,t*31)-.5)*.09+(e(i*7,t*7)-.5)*.16,f=.05*Math.cos(r*xt),d=.8+u-f*.8+l*.4+Math.max(o,h)*.17;return[d+Math.max(o,h)*.06,d+.01,d-.03]},!1),S2=()=>{let i=on(32,9);return Sn("bark",128,256,()=>(t,e)=>{let n=i(t*16,e*6)*.5+i(t*32,e*16)*.3+i(t*8,e*32)*.2,s=.55+n*.6-Et(.62,.72,i(t*16+7,e*5))*.28;return[s,s*.97,s*.93]})};function Dd(i,t){let e=new xe,n=new gt(1,1,1),s=B(0,1,0),r=i.length,a=[e.vertex(B(0,-t*.4,-.42),s,.5,.42,n)];i.forEach(([o,h])=>a.push(e.vertex(B(o,t*(o*o*2.2+Math.abs(h+.45)*.25),-h),B(-o*t*3,1,0).normalize(),.5+o*.94,h*.96+.02,n)));for(let o=0;o<r;o++)e.i.push(a[0],a[1+o],a[1+(o+1)%r]);return e.done()}var Zh=i=>Array.from({length:i},(t,e)=>{let n=e/i*xt,s=Math.exp(-Math.pow(Math.min(n,xt-n)/.36,2)),r=.52*(1-.44*s-.03*Math.cos(n*2)+.035*Math.exp(-Math.pow((n-Math.PI)/.3,2)));return[-Math.sin(n)*r,.49-Math.cos(n)*r]}),b2=()=>Dd(Zh(14),.22);function w2(){let i=new xe,t=26,e=new gt(1,1,1),n=Zh(t),s=(o,h,c,l)=>.22*(o*o*2.2+Math.abs(h-.45)*.25)*l+.018*Math.sin(c*7)*l*l-.09*(1-l)*.6,r=[],a=i.vertex(B(0,-.055,-.42),B(0,1,0),.5,.42,e);for(let o of[.55,1])n.forEach(([h,c],l)=>{let u=h*o,f=dt(.42,c,o);r.push(i.vertex(B(u,s(u,f,l/t*xt,o),-f),B(-u*.66,1,(f-.45)*.2).normalize(),.5+u*.94,f*.96+.02,e))});for(let o=0;o<t;o++){let h=(o+1)%t;i.i.push(a,r[o],r[h],r[o],r[t+o],r[t+h],r[o],r[t+h],r[h])}return i.done()}var E2=()=>Dd(Zh(8),.2);function Pd(i,t){let e=new xe,n=[],s=new gt(1,1,1),r=new gt(.62,.6,.56);for(let c=0;c<=t;c++){let l=c/t*Math.PI,u=Math.sin(l)*.5,f=-.64+Math.cos(l)*.64;for(let d=0;d<=i;d++){let m=d/i*xt,x=B(Math.cos(m)*Math.sin(l),Math.cos(l)*.8,Math.sin(m)*Math.sin(l)).normalize();n.push(e.vertex(B(Math.cos(m)*u,f,Math.sin(m)*u),x,d/i,c/t,c===t?r:s))}}for(let c=0;c<t;c++)for(let l=0;l<i;l++){let u=n[c*(i+1)+l],f=n[(c+1)*(i+1)+l];e.i.push(u,u+1,f,f,u+1,f+1)}let a=new gt(.55,.52,.36),o=B(0,1,0),h=e.p.length/3;return[[.035,-.02,0],[-.035,-.02,.03],[0,-.02,-.035],[0,1.25,0]].forEach(([c,l,u])=>e.vertex(B(c,l,u),o,0,0,a)),e.i.push(h,h+3,h+1,h+1,h+3,h+2,h+2,h+3,h),e.done()}function Ld(i=!0){let t=new xe,e=new gt("#fffdf2"),n=new gt("#f0e6bd"),s=new gt("#e2b43a"),r=B(0,-1,0);for(let a=0;a<6;a++){let o=a/6*xt,h=(l,u,f)=>B(Math.cos(o+u)*l,f,Math.sin(o+u)*l),c=t.p.length/3;[[.05,0,0,n],[.34,-.46,-.1,e],[.5,-.26,-.18,e],[.5,.26,-.18,e],[.34,.46,-.1,e]].forEach(([l,u,f,d])=>t.vertex(h(l,u,f),r,0,0,d)),t.i.push(c,c+1,c+2,c,c+2,c+3,c,c+3,c+4)}for(let a=0;i&&a<14;a++){let o=a*2.4,h=.09+.09*(a%3)/2,c=B(Math.cos(o)*h,-.16,Math.sin(o)*h),l=.022,u=t.p.length/3;[[l,0,0],[-l,0,l],[-l,0,-l],[0,-l*2,0]].forEach(([f,d,m])=>t.vertex(B(c.x+f,c.y+d,c.z+m),r,0,0,s)),t.i.push(u,u+1,u+3,u+1,u+2,u+3,u+2,u,u+3)}return t.done()}var Je=1.82,Aa=[{leaf:0,grass:["#8f8a55","#b5a874",9,.1],soil:.12,floor:"#d6c8b2",dim:1},{leaf:34,size:.095,hue:["#97bd5c","#c0d888"],glow:1.15,grass:["#6b8f4a","#98b56c",24,.17],soil:.72,floor:"#cfcdb2",dim:.95},{leaf:86,size:.18,hue:["#5a8f43","#8fb863"],glow:1,grass:["#5c8a44","#88ac60",24,.2],soil:.8,floor:"#c9cbae",dim:.66,flower:9},{leaf:100,size:.2,hue:["#42743a","#6f9c50"],glow:.85,grass:["#517c3f","#7a9c57",22,.18],soil:.75,floor:"#c2c5a8",dim:.55,fruit:11,ripe:0},{leaf:62,size:.2,hue:["#8c9c58","#d6c076"],glow:1,grass:["#6b8238","#a09f56",16,.15],soil:.5,floor:"#d1c8ab",dim:.72,fruit:12,ripe:1}];function T2(i,t,e,n,s,r,a={}){let o=a.age==="old",h=a.age==="young",c=o?1.45:h?.5:1,l=Math.min(1,2200/Math.abs(zn(t)));l<1&&(e={...e,leaf:e.leaf*l,size:e.size/Math.sqrt(l),fruit:e.fruit&&e.fruit*l,flower:e.flower&&e.flower*l,grass:e.grass&&e.grass.map((J,j)=>j===2?J*l:J)});let u=hn(t),f=Ne(71+Math.round(u.L*10)),d=Math.max(1,Math.round(u.W/5)),m=u.W/d,x=Math.max(1,Math.round(u.L/6)),p=u.L/x,g=(J,j,st=0)=>{let[it,ft]=u.at(J,j);return tn(t,it,ft)&&(!st||Cn(t,it,ft)>st)},_=(J,j)=>{let[st,it]=u.at(J,j);return[st,-it]},y=new gt(o?"#80776f":"#8f8276"),M=new gt(o?"#8d827a":"#a39587"),v=-u.a,b=[],S=new gt(e.ripe?"#8a7a52":"#8ea562"),w=(J,j)=>{let st=Ne(J),it=new xe,ft=[],pt=p/2+.15,_t=st()*6;for(let Mt=0;Mt<=9;Mt++)ft.push(B(.05*Math.sin(Mt*.9+_t),-.05+Mt*(Je-.1)/9,.05*Math.cos(Mt*.7+_t)));let ht=Mt=>y.clone().lerp(M,Mt);it.tube(ft,Mt=>c*(.085-.022*Mt+.05*Math.exp(-Mt*9)),ht(.05),j?9:6,2);let ut=[];for(let Mt of[-1,1]){let Nt=[];for(let Lt=0;Lt<=8;Lt++){let Rt=Lt/8;Nt.push(B(Mt*pt*Rt+ft[9].x*(1-Rt),Je-.13+.15*Et(0,.25,Rt)+.015*Math.sin(Lt*2.1+_t),ft[9].z*(1-Rt)+.05*Math.sin(Lt*1.3+Mt+_t)))}it.tube(Nt,Lt=>c*(.052-.026*Lt),ht(.12),j?7:5,2);let Vt=j?9:7;for(let Lt=0;Lt<Vt;Lt++)for(let Rt of[-1,1]){if(n.pruned&&(Lt*2+(Rt>0))%5===4||h&&(Lt+(Rt>0))%2)continue;let Yt=(Lt+.35+st()*.3)/Vt,Ht=Nt[Math.round(Yt*8)].clone(),Y=(n.pruned?.84+st()*.14:.92+st()*.25)*m/2,de=[],te=j?7:4,me=st()*6,Tt=(st()-.5)*(n.pruned?.25:.9);Ht.x=Mt*pt*Yt;for(let ne=0;ne<=te;ne++){let Ot=ne/te;de.push(B(Ht.x+Tt*Ot*Ot+.025*Math.sin(ne*1.4+me),Je+.02+.05*Et(0,.3,Ot)-(n.pruned?0:.16*Ot*Ot*st())+.02*Math.sin(ne*2+me),Ht.z+Rt*Y*Ot))}if(it.tube(de,ne=>.0112-.006*ne,ne=>ht(.45+.55*ne),j?5:3,1),ut.push(de),j&&e.leaf)for(let ne=1;ne<=te;ne++)for(let Ot of[-1,1]){let Jt=de[ne],X=(e.size<.12?.3:.36)*(.6+st()*.6),C=Ot*(.1+st()*.16),ct=(st()-.5)*.3;it.tube([Jt,B(Jt.x+C*.4,Jt.y+X*.6,Jt.z+ct*.4),B(Jt.x+C,Jt.y+X,Jt.z+ct)],[.006,.0045,.002],S,3,1)}if(j&&!e.leaf)for(let ne=1;ne<=te*2;ne++){let Ot=ne/(te*2),Jt=de[Math.floor(Ot*te)].clone().lerp(de[Math.min(te,Math.floor(Ot*te)+1)],Ot*te%1);it.tube([Jt,B(Jt.x+(ne%2?.016:-.016),Jt.y+.018,Jt.z)],[.009,.003],M,4,1)}}if(!n.pruned&&!e.leaf&&(j||o))for(let Lt=0;Lt<(o?j?40:16:h?2:5);Lt++){let Rt=Nt[Math.min(8,1+Lt%6+Math.floor(st()*2))].clone(),Yt=[Rt.clone()],Ht=.5+st()*.6,Y=(st()-.5)*.8,de=(st()-.5)*.9;if(o){Rt.z+=(st()-.5)*m*.8,Yt[0]=Rt.clone();let te=st()*xt,me=.6+st()*1.3,Tt=.06+st()*st()*.62,ne=st()*6,Ot=j?9:5;for(let Jt=1;Jt<=Ot;Jt++){let X=Jt/Ot;Yt.push(B(Rt.x+Math.cos(te+X*(ne-3)*.3)*me*X+.06*Math.sin(X*5+ne),Rt.y+Tt*Math.sin(X*2.7)+.035*Math.sin(X*7+ne),Rt.z+Math.sin(te+X*(ne-3)*.3)*me*X+.06*Math.cos(X*5+ne)))}}else for(let te=1;te<=4;te++)Yt.push(B(Rt.x+Y*te*te/16,Rt.y+Ht*te/4,Rt.z+de*te*te/16));it.tube(Yt,te=>(o?.0125:.01)-(o?.008:.005)*te,ht(.8),4,1)}}return it.done()},A=[1,2,3].map(J=>[...r?[new Ve(i,w(J*13,!0),s.bark,{to:9,shadow:!0})]:[],new Ve(i,w(J*13,!1),s.bark,{from:r?9:0})]),E=[],T=new gt(1,1,1);for(let J=0;J<d;J++)for(let j=0;j<x;j++){let st=-u.L/2+(j+.5)*p,it=-u.W/2+(J+.5)*m;if(!g(st,it,.6))continue;let[ft,pt]=_(st,it),_t=A[Math.floor(f()*3)],ht=we(ft,0,pt,0,-v+(f()<.5?Math.PI:0),0,1);E.push([ft,pt]),_t.forEach(ut=>ut.add(ht,T.clone().multiplyScalar(.86+f()*.22)))}b.push(...A.flat());let U=new xe,P=new gt(a.post||"#c3c9cb"),R=new gt(a.lean?"#8b9195":"#c3c9cb"),N=[],k=(J,j)=>N.push(J.x,J.y,J.z,j.x,j.y,j.z),V=(J,j,st)=>U.tube([B(J,-.1,j),B(J,Je,j)],[st,st],P,6);for(let J=0;J<d;J++)for(let j=0;j<=x;j++){let st=-u.L/2+j*p,it=-u.W/2+(J+.5)*m;if(g(st,it,.5)){let[ft,pt]=_(st,it);V(ft,pt,.021)}}t.forEach(([J,j],st)=>{let[it,ft]=t[(st+1)%t.length],pt=Math.max(1,Math.round(Math.hypot(it-J,ft-j)/3));if(U.tube([B(J,Je,-j),B(it,Je,-ft)],[.024,.024],R,6),!a.lean){for(let Mt=0;Mt<pt;Mt++)V(dt(J,it,Mt/pt),-dt(j,ft,Mt/pt),.024);return}let _t=Math.hypot(it-J,ft-j)||1,ht=zn(t)>0?1:-1,ut=[(ft-j)/_t*ht,-(it-J)/_t*ht];for(let Mt=0;Mt<pt;Mt++){let Nt=dt(J,it,(Mt+.5)/pt),Vt=dt(j,ft,(Mt+.5)/pt);U.tube([B(Nt-ut[0]*1,-.1,-(Vt-ut[1]*1)),B(Nt+ut[0]*.06,Je+.06,-(Vt+ut[1]*.06))],[.036,.036],R,8),k(B(Nt,Je,-Vt),B(Nt+ut[0]*.55,0,-(Vt+ut[1]*.55)))}});let W=(J,j,st,it)=>{let ft=null;for(let pt=J;pt<=j+1e-6;pt+=st){let _t=pt<j&&it(pt);_t&&ft===null&&(ft=pt),!_t&&ft!==null&&(W.out(ft,pt-st),ft=null)}ft!==null&&W.out(ft,j)},D=(J,j)=>{W.out=(st,it)=>{for(let ft=st;ft<it-.01;ft+=3){let pt=Math.min(it,ft+3),[_t,ht]=j?_(ft,J):_(J,ft),[ut,Mt]=j?_(pt,J):_(J,pt);k(B(_t,Je+.015,ht),B(ut,Je+.015,Mt))}},j?W(-u.L/2,u.L/2,.5,st=>g(st,J)):W(-u.W/2,u.W/2,.5,st=>g(J,st))};for(let J=-u.W/2+.3;J<u.W/2;J+=.6)D(J,!0);for(let J=-u.L/2+p/2;J<u.L/2;J+=p/2)D(J,!1);let z=new pe(U.done(),s.steel);z.castShadow=!0,i.add(z);let L=new Qe;L.setAttribute("position",new Ye(new Float32Array(N),3)),i.add(new pi(L,s.wire)),a.net&&A2(i,t,a.net,s,f);let F=u.L*u.W,q=(J,j)=>{for(let st=0;st<J*F;st++){let it=(f()-.5)*u.L,ft=(f()-.5)*u.W;g(it,ft)&&j(..._(it,ft),ft)}},G=new gt(1,1,1),H=Je+.03,et=r?5:0;if(e.leaf){let J=new Ve(i,s.leafClose,s.leaf(e),{to:1.9}),j=new Ve(i,s.leafNear,s.leaf(e),{from:1.9,to:et,shadow:!0}),st=new Ve(i,s.leafFar,s.leaf(e),{from:et,to:r?14:0}),it=new Ve(i,s.leafFar,s.leaf(e),{from:r?14:0,shadow:!r}),ft=()=>n.sick&&f()<.3?nt("#a07a42","#cfae58",f()):nt(e.hue[0],e.hue[1],Math.pow(f(),1.3)).multiplyScalar(.88+f()*.24),pt=e.size<.12,_t=(ut,Mt,Nt,Vt)=>we(ut,H+Vt,Mt,(f()-.5)*(pt?1.6:1)+.12,f()*xt,(f()-.5)*(pt?1.4:.9),Nt);r&&q(e.leaf,(ut,Mt)=>{let Nt=_t(ut,Mt,e.size*(.72+f()*.5),(pt?.02:.04)+Math.pow(f(),1.7)*(pt?.34:.42)),Vt=ft();j.add(Nt,Vt),J.add(Nt,Vt)});let ht=pt?1.7:2.1;r&&q(e.leaf/(ht*ht)*1.05,(ut,Mt)=>st.add(_t(ut,Mt,e.size*ht*(.8+f()*.4),.05+f()*.32),ft())),q(e.leaf/(ht*ht*3)*1.1,(ut,Mt)=>it.add(_t(ut,Mt,e.size*ht*1.73*(.8+f()*.4),.05+f()*.32),ft())),t.forEach(([ut,Mt],Nt)=>{let[Vt,Lt]=t[(Nt+1)%t.length],Rt=Math.hypot(Vt-ut,Lt-Mt);for(let Yt=0;Yt<Rt*e.leaf*.16;Yt++){let Ht=f(),Y=f()*.55,de=dt(ut,Vt,Ht)+(Lt-Mt)/Rt*Y,te=-(dt(Mt,Lt,Ht)-(Vt-ut)/Rt*Y),me=_t(de,te,e.size*(.8+f()*.5),.25-Y*.9+f()*.2),Tt=ft();(r?j:it).add(me,Tt),r&&(J.add(me,Tt),st.add(me,Tt),f()<.4&&it.add(me,Tt))}}),it.back=!0,b.push(J,j,st,it)}let at=(J,j)=>!r||r.every(st=>Math.hypot(st.x-J,st.z-j)>.75);if(e.fruit&&r){let J=new Ve(i,s.fruitNear,s.fruit,{to:5.5,shadow:!0}),j=new Ve(i,s.fruitFar,s.fruit,{from:5.5,to:15}),st=e.ripe?["#87714f","#a68d66"]:["#8a9458","#a59c6e"],it=e.ripe?.058:.04,ft=n.reaped?.3:1;q(e.fruit/2.2*ft,(pt,_t)=>{if(!at(pt,_t))return;let ht=1+Math.floor(f()*3.4);for(let ut=0;ut<ht;ut++){let Mt=it*(.88+f()*.24),Nt=we(pt+(f()-.5)*.13,Je-.02-f()*.13,_t+(f()-.5)*.13,(f()-.5)*.5,f()*xt,(f()-.5)*.5,Mt,Mt*1.02),Vt=nt(...st,f());J.add(Nt,Vt),ut%2===0&&j.add(Nt,Vt)}}),b.push(J,j)}if(e.flower&&r){let J=new Ve(i,s.flowerShape,s.flower,{to:6}),j=new Ve(i,s.flowerFar,s.flower,{from:6,to:18});q(e.flower,(st,it)=>{if(at(st,it)){let ft=we(st,Je-.03-f()*.11,it,(f()-.5)*.8,f()*xt,(f()-.5)*.8,.068+f()*.018);J.add(ft,G),f()<.5&&j.add(ft,G)}}),b.push(J,j)}if(r){let[J,j,st,it]=e.grass,ft=new Ve(i,s.tuft,s.grass,{to:7}),pt=new Ve(i,s.tuft,s.grass,{from:7,to:18});if(q(st,(_t,ht)=>ft.add(we(_t,-.01,ht,0,f()*xt,0,it*(.7+f()*.7),it*(.6+f()*.8)),nt(J,j,f()))),q(st/7,(_t,ht)=>pt.add(we(_t,-.01,ht,0,f()*xt,0,it*1.9*(.7+f()*.6),it*(.7+f()*.6)),nt(J,j,f()))),b.push(ft,pt),n.weedy){let _t=!e.leaf||e.ripe,[ht,ut]=_t?["#8d9a56","#c4b27c"]:["#5f9440","#9cc263"],Mt=_t?.62:.92,Nt=new Ve(i,s.weed,s.grass,{to:8,shadow:!0}),Vt=new Ve(i,s.weedFar,s.grass,{from:8,to:24}),Lt=on(32,33),Rt=(Yt,Ht)=>.55+.7*Et(.3,.7,Lt(Yt*.35+40,Ht*.35+40));q(9,(Yt,Ht)=>{let Y=Rt(Yt,Ht);f()<Y&&r.every(de=>Math.hypot(de.x-Yt,de.z-Ht)>.55)&&Nt.add(we(Yt,-.02,Ht,0,f()*xt,0,Mt*(.55+f()*.35),Mt*(.45+Y*.45)*(.75+f()*.5)),nt(ht,ut,Math.pow(f(),1.2)))}),q(3,(Yt,Ht)=>{let Y=Rt(Yt,Ht);f()<Y&&Vt.add(we(Yt,-.02,Ht,0,f()*xt,0,Mt*(.95+f()*.6),Mt*(.45+Y*.45)*(.75+f()*.5)),nt(ht,ut,Math.pow(f(),1.2)))}),b.push(Nt,Vt)}if(n.wet){let _t=new xe,ht=new gt(1,1,1);for(let Mt=0;Mt<F*.05;Mt++){let Nt=(f()-.5)*u.L,Vt=(f()-.5)*u.W,Lt=.35+f()*f()*1.5;if(!g(Nt,Vt,Lt+.3))continue;let[Rt,Yt]=_(Nt,Vt),Ht=18,Y=_t.vertex(B(Rt,.012,Yt),B(0,1,0),0,0,ht),de=f()*9;for(let te=0;te<Ht;te++){let me=te/Ht*xt,Tt=Lt*(1+.22*Math.sin(me*2+de)+.13*Math.sin(me*3+de*2)+.07*Math.sin(me*7+de));_t.vertex(B(Rt+Math.cos(me)*Tt*1.35,.012,Yt+Math.sin(me)*Tt),B(0,1,0),0,0,ht)}for(let te=0;te<Ht;te++)_t.i.push(Y,Y+1+(te+1)%Ht,Y+1+te)}let ut=new pe(_t.done(),s.water);ut.renderOrder=1,i.add(ut)}if(!e.leaf||e.ripe){let _t=new Ve(i,s.leafFar,s.litter,{to:12});q(e.leaf?3:o?30:h?1.2:7,(ht,ut)=>_t.add(we(ht,.012+f()*.02,ut,(f()-.5)*.5,f()*xt,(f()-.5)*.6,(o?.16:.1)+f()*.08),nt(...o?["#a8947f","#d6c4ad"]:["#94785a","#c2a883"],f()))),b.push(_t)}if(n.cuttings){let _t=new xe;for(let ut=0;ut<F*.55;ut++){let Mt=(f()-.5)*u.L,Nt=(f()-.5)*u.W;if(!g(Mt,Nt,.4))continue;let[Vt,Lt]=_(Mt,Nt),Rt=f()*xt,Yt=.5+f()*1.1,Ht=[];for(let Y=0;Y<=4;Y++){let de=Y/4-.5;Ht.push(B(Vt+Math.cos(Rt)*Yt*de+.05*Math.sin(Y*2+ut),.03+.05*f(),Lt+Math.sin(Rt)*Yt*de+.05*Math.cos(Y*2+ut)))}_t.tube(Ht,Y=>.011-.005*Y,y.clone().lerp(M,f()),4)}let ht=new pe(_t.done(),s.bark);ht.castShadow=ht.receiveShadow=!0,i.add(ht)}e.ripe&&n.reaped&&R2(i,s,r,_,u,f)}return b.forEach(J=>J.ready()),{box:u,group:b,trunks:E,wide:m,long:p,rows:d}}function A2(i,t,{color:e="#2a66b0",rolled:n=[],down:s=[],full:r=[]},a,o){let h=new xe,c=new xe;if(t.forEach(([l,u],f)=>{let[d,m]=t[(f+1)%t.length],x=Math.hypot(d-l,m-u),p=Math.max(2,Math.round(x/.45)),g=(M,v,b=0)=>B(dt(l,d,M)+(m-u)/x*b,v,-(dt(u,m,M)-(d-l)/x*b)),_=o()*9,y=M=>.07*Math.abs(Math.sin(M*x/3*Math.PI))+.03*Math.sin(M*x*1.7+_);if(n.includes(f)){h.tube(Array.from({length:p+1},(M,v)=>g(v/p,Je+.14-y(v/p)*1.4,.05*Math.sin(v*1.3+_))),M=>.09+.05*Math.abs(Math.sin(M*x*1.1+_))+.03*Math.sin(M*x*3.1),M=>nt(e,"#0f3566",.25+.35*Math.sin(M*x*2.3+_)),7);for(let M=0;M<p;M++)if(o()<.45){let v=M/p,b=(M+1)/p,S=.1+o()*.22;c.face([g(v,Je+.1,.02),g(b,Je+.1,.02),g(b,Je-S*.6,.04),g(v,Je-S,.04)],nt(e,"#7fb0e0",o()*.4))}}if(s.includes(f)&&h.tube(Array.from({length:p+1},(M,v)=>{let b=v/p;return g(b,Je-.62+.13*Math.sin(b*x*.9+_)+.05*Math.sin(b*x*2.7),.05)}),M=>.022+.014*Math.sin(M*x*2.1+_),nt(e,"#143a66",.4),5),s.includes(f))for(let M=0;M<p;M++){let v=M/p,b=(M+1)/p,S=w=>Je-.62+.13*Math.sin(w*x*.9+_)+.05*Math.sin(w*x*2.7);for(let[w,A]of[[0,.5],[.5,1]])c.face([g(v,dt(Je+.05-y(v),S(v),A),.04+.03*Math.sin(M)),g(b,dt(Je+.05-y(b),S(b),A),.04+.03*Math.sin(M+1)),g(b,dt(Je+.05-y(b),S(b),w),.03),g(v,dt(Je+.05-y(v),S(v),w),.03)],nt(e,"#6fa3d8",o()*.35))}if(r.includes(f)){for(let M=0;M<p;M++){let v=M/p,b=(M+1)/p,S=w=>.05+.05*Math.sin(w*x*1.3+_);for(let[w,A]of[[0,.34],[.34,.67],[.67,1]])c.face([g(v,dt(Je+.05-y(v),.12,A),S(v)*(1+A)),g(b,dt(Je+.05-y(b),.12,A),S(b)*(1+A)),g(b,dt(Je+.05-y(b),.12,w),S(b)*(1+w)),g(v,dt(Je+.05-y(v),.12,w),S(v)*(1+w))],nt(e,"#6fa3d8",o()*.35))}h.tube(Array.from({length:p+1},(M,v)=>g(v/p,.11,.12)),()=>.02,nt(e,"#143a66",.4),4)}}),h.i.length){let l=new pe(h.done(),a.plain);l.castShadow=!0,i.add(l)}if(c.i.length){let l=new pe(c.done(),new Ie({vertexColors:!0,side:Ee,transparent:!0,opacity:.5,depthWrite:!1}));l.renderOrder=3,i.add(l)}}function R2(i,t,e,n,s,r){let a=new xe,o=new gt("#e0ac1f"),h=new Ve(i,t.fruitNear,t.fruit,{}),c=e.reduce((u,f)=>Math.hypot(f.x,f.z)<Math.hypot(u.x,u.z)?f:u);for(let[u,f,d]of[[1.5,-1.4,.2],[2.15,-1.1,-.15],[1.75,-2,1.3]]){let m=B(c.x+u,0,c.z+f),x=.26,p=.18,g=.3,_=(M,v,b)=>B(m.x+M*Math.cos(d)+b*Math.sin(d),v,m.z-M*Math.sin(d)+b*Math.cos(d)),y=(M,v,b,S,w,A)=>{let E=(T,U,P)=>_(T,U,P);a.face([E(M,b,A),E(v,b,A),E(v,S,A),E(M,S,A)],o),a.face([E(v,b,w),E(M,b,w),E(M,S,w),E(v,S,w)],o),a.face([E(v,b,A),E(v,b,w),E(v,S,w),E(v,S,A)],o),a.face([E(M,b,w),E(M,b,A),E(M,S,A),E(M,S,w)],o),a.face([E(M,S,A),E(v,S,A),E(v,S,w),E(M,S,w)],o)};y(-x,x,.02,.04,-p,p);for(let M=0;M<4;M++){let v=.04+M*g/4+.01,b=v+g/4-.02;y(-x,x,v,b,-p,-p+.015),y(-x,x,v,b,p-.015,p),y(-x,-x+.015,v,b,-p,p),y(x-.015,x,v,b,-p,p)}for(let M of[-x,x-.02])for(let v of[-p,p-.02])y(M,M+.02,.02,g+.05,v,v+.02);for(let M=0;M<70;M++){let v=_((r()-.5)*x*1.75,.2+r()*.12,(r()-.5)*p*1.7);h.add(we(v.x,v.y+.05,v.z,r()*3,r()*xt,r()*3,.056),nt("#87714f","#a68d66",r()))}}let l=new pe(a.done(),t.plain);l.castShadow=l.receiveShadow=!0,i.add(l),h.ready()}var C2=[1,4,5,8,11],I2=[0,1,2,3,4],Ra=i=>i===4?1:i===5?2:i>5&&i<10?3:i===10||i===11?4:0,P2=i=>{if(i.leafNear)return;let t=S2(),e=el(),n=new Map;Object.assign(i,{bark:ti(new Ie({map:t,vertexColors:!0})),leaf:s=>(n.has(s.glow)||n.set(s.glow,ti(new Ie({map:e,vertexColors:!0,side:Ee}),{glow:s.glow,warm:[1.35,1.4,.75]})),n.get(s.glow)),leafClose:w2(),leafNear:b2(),leafFar:E2(),fruitNear:Pd(8,5),fruitFar:Pd(4,2),flowerShape:Ld(),flowerFar:Ld(!1),fruit:ti(new Ie({vertexColors:!0}),{glow:.35}),flower:ti(new Ie({vertexColors:!0,side:Ee}),{glow:.8}),litter:new Ie({vertexColors:!0,side:Ee,map:e})})};function Ca(i,t,{stage:e,state:n,kit:s,focus:r,own:a}){P2(s);let o=a?.age&&(!Aa[e].leaf||Aa[e].ripe)?{...Aa[e],...a.age==="old"?{floor:"#e0b893",soil:0}:{soil:.35}}:Aa[e],h=n.dry?{...o,floor:"#"+nt(o.floor,"#efe2c8",.75).getHexString(),soil:o.soil*.5,grass:[...o.grass.slice(0,2).map(l=>"#"+nt(l,"#c9b67c",.6).getHexString()),o.grass[2]*.6,o.grass[3]*.8]}:n.wet?{...o,floor:"#"+nt(o.floor,"#5a4a3a",.45).getHexString()}:o,c=r?_n(t,0,s.soil(h.soil,h.floor),.5):_n(t,-.01,s.soil(h.soil,h.floor),.32);return o!==Aa[e]&&a.age==="old"&&c.material.color.set(n.wet?"#6a6260":"#918883"),i.add(c),T2(i,t,h,n,s,r,a)}function L2(i,t){let e=hn(i),n=Math.max(1,Math.round(e.W/5)),s=e.W/n,r=Math.max(1,Math.round(e.L/3)),a=[-e.L/2-2.6,...Array.from({length:r},(c,l)=>-e.L/2+(l+.5)*e.L/r),e.L/2+2.6],o=[-e.W/2-2.6,...n>1?Array.from({length:n-1},(c,l)=>-e.W/2+(l+1)*s):[s*.32],e.W/2+2.6],h=a.map(c=>o.map((l,u)=>{let[f,d]=e.at(c,l),m=e.at(c,l+(u&&u<o.length-1?.55:0));return t(f,d)?null:{x:m[0],z:-m[1],y:0,within:tn(i,f,d)}}));return h.forEach((c,l)=>c.forEach((u,f)=>{u&&(u.links=[[1,0],[-1,0],[0,1],[0,-1]].map(([d,m])=>h[l+d]?.[f+m]).filter(Boolean))})),{box:e,grid:h,pitch:c=>c?.12:.04}}var il={};gl(il,{airs:()=>U2,grow:()=>Ua,land:()=>F2,months:()=>N2,stands:()=>k2});var Is=new gt(1,1,1),bn=(i,[t,e],n=1)=>nt(t,e,Math.pow(i(),n));function kn(i,t,e,n,s,r,a,o,h,c,l){let u=Math.cos(t),f=Math.sin(t),d=B(u*.45,1,f*.45).normalize(),m=i.p.length/3;for(let x=0;x<l;x++){let p=x/l,g=n*Math.pow(p,1.7),_=e*(p-o*p*p*p),y=s*(1-p*p*.75),M=h.clone().lerp(c,Et(0,.75,p));i.vertex(B(r+u*g-f*y,_,a+f*g+u*y),d,0,0,M),i.vertex(B(r+u*g+f*y,_,a+f*g-u*y),d,0,0,M)}i.vertex(B(r+u*n,e*(1-o),a+f*n),d,0,0,c);for(let x=0;x<l-1;x++){let p=m+x*2;i.i.push(p,p+1,p+2,p+2,p+1,p+3)}i.i.push(m+l*2-2,m+l*2-1,m+l*2)}function pr(i,t){let e=Ne(i),n=new xe,s=B(0,1,0);for(let r=0;r<(t?7:12);r++){let a=e()*xt,o=.05+e()*.12,h=t?.007:.0028,c=(e()-.5)*.55,l=(e()-.5)*.55,u=.006+e()*.02,f=Math.cos(a),d=Math.sin(a),m=n.p.length/3,x=nt("#cdb67e","#efe0b0",e());for(let[p,g]of[[-1,-1],[-1,1],[1,-1],[1,1]])n.vertex(B(c+f*o*p-d*h*g,u+p*e()*.008,l+d*o*p+f*h*g),s,0,0,x);n.i.push(m,m+1,m+2,m+2,m+1,m+3)}return n.done()}function $h(i){let t=Ne(i),e=new xe,n=7,s=.55+t()*.35,r=B((t()-.5)*.5,s,(t()-.5)*.5),a=[],o=[],h=t()*xt;for(let l=0;l<n;l++){let u=h+(l+t()*.7)/n*xt,f=.7+t()*.6;a.push(B(Math.cos(u)*f*.7,s*(.45+t()*.5),Math.sin(u)*f*.7)),o.push(B(Math.cos(u)*f*1.05,-.08,Math.sin(u)*f*1.05))}let c=(l,u,f,d)=>{let m=u.clone().sub(l).cross(f.clone().sub(l)).normalize();m.dot(l.clone().add(u).add(f))<0&&m.negate();let x=new gt(1,1,1).multiplyScalar((.86+t()*.2)*d),p=e.p.length/3;for(let g of[l,u,f])e.vertex(g,m,g.x*.13+i*.1,(g.z+g.y)*.13,g===o[o.indexOf(g)]?x.clone().multiplyScalar(.62):x);e.i.push(p,p+1,p+2)};for(let l=0;l<n;l++){let u=(l+1)%n;c(r,a[u],a[l],1),c(a[l],a[u],o[l],.88),c(o[l],a[u],o[u],.88)}return e.done()}var ue=(i,t,e)=>{let n=Math.imul(i+4096,73856093)^Math.imul(t+4096,19349663)^Math.imul(e+1,83492791);return n=Math.imul(n^n>>>15,739982445),n=Math.imul(n^n>>>12,695872825),((n^n>>>15)>>>0)/4294967296},Jh=new WeakMap;function D2(i,t){if(!Jh.has(i)){let e=Math.ceil(t.L/2),n=Math.ceil(t.W/2),s=new Uint8Array(e*n);for(let r=0;r<e;r++)for(let a=0;a<n;a++){let[o,h]=t.at(-t.L/2+r*2+1,-t.W/2+a*2+1);s[r*n+a]=Cn(i,o,h)<2.1?2:tn(i,o,h)?1:0}Jh.set(i,{m:n,kind:s,n:e})}return Jh.get(i)}var os=class{constructor(t,e,n,{dp:s,dq:r,rows:a=[0],band:o={p0:-n.L/2,p1:n.L/2,q0:-n.W/2,q1:n.W/2},margin:h=.5,jitter:c=.1,wide:l=c*r,seed:u=1,put:f=()=>{},y:d=0,cast:m=!1,soft:x=0,tiers:p}){let g=a.length;Object.assign(this,{box:n,dp:s,dq:r,rows:a,band:o,jitter:c,wide:l,seed:u,put:f,y:d,cast:m,soft:x,tiers:p,n:Math.ceil((o.p1-o.p0)/s-1e-6),m:Math.ceil((o.q1-o.q0)/r-1e-6)*g}),this.on=new Uint8Array(this.n*this.m);let _=0,y=D2(e,n);for(let M=0;M<this.n;M++)for(let v=0;v<this.m;v++){let[b,S]=this.cell(M,v);if(b>o.p1||S>o.q1)continue;let w=y.kind[Math.min(y.n-1,Math.max(0,Math.floor((b+n.L/2)/2)))*y.m+Math.min(y.m-1,Math.max(0,Math.floor((S+n.W/2)/2)))],A=w===1;if(w===2){let[E,T]=n.at(b,S);A=tn(e,E,T)&&Cn(e,E,T)>h}A&&(this.on[M*this.m+v]=1,_++)}for(let M of p){let v=Math.max(1,Math.ceil(Math.min(_,(M.to===1/0||m&&M===p.at(-1)?_:Math.PI*M.to*M.to/(s*r/g))*2.1)/M.shapes.length*1.25)+16);M.meshes=M.shapes.map(b=>{let S=new ys(b,M.material,v);return S.setColorAt(0,Is),S.frustumCulled=!1,S.count=0,S.visible=!1,S.receiveShadow=!M.plain,S.castShadow=m,t.add(S),S}),M.room=v}this.reach=Math.max(...p.map(M=>M.to))*(1+x/2)}cell(t,e){let n=this.rows.length;return[this.band.p0+(t+.5)*this.dp,this.band.q0+(Math.floor(e/n)+.5)*this.dq+this.rows[e%n]]}ready(){return this.cast&&this.fill(null),this}fill(t){if(!t&&!this.cast)return;let{box:e,band:n,dp:s,dq:r,rows:a,n:o,m:h,on:c,seed:l,reach:u,wide:f}=this,d=a.length,m={s:1,t:1,x:0,z:0,c:Is},x=this.tiers.map(M=>M.meshes.map(()=>0)),p=e.a,g=this.tiers.length-1,_=t?t.map(M=>[M.x,-M.z,...e.to(M.x,-M.z)]):[[0,0,0,0]],y=!t||u===1/0;_.forEach(([,,M,v],b)=>{let S=(A,E,T)=>Math.max(0,Math.floor((A-u-E)/T)),w=(A,E,T,U)=>Math.min(U-1,Math.ceil((A+u-E)/T));for(let A=y?0:S(M,n.p0,s),E=y?o-1:w(M,n.p0,s,o);A<=E;A++)for(let T=y?0:S(v,n.q0,r)*d,U=y?h-1:(w(v,n.q0,r,h/d)+1)*d-1;T<=U;T++){if(!c[A*h+T])continue;let P=n.p0+(A+.5+(ue(A,T,l)-.5)*this.jitter)*s,R=n.q0+(Math.floor(T/d)+.5)*r+a[T%d]+(ue(A,T,l+1)-.5)*f,N=g;if(t){let et=1/0,at=0;if(_.forEach(([,,J,j],st)=>{let it=Math.hypot(P-J,R-j);it<et-1e-9&&(et=it,at=st)}),at!==b||(this.soft&&(et*=1+(ue(A,T,l+6)-.5)*this.soft),N=this.tiers.findIndex(J=>et>=J.from&&et<J.to),N<0))continue}m.s=m.t=1,m.c=Is;let[k,V]=e.at(P,R);if(this.put(A,T,m,k,V)===!1)continue;let W=this.tiers[N],D=Math.floor(ue(A,T,l+2)*W.meshes.length),z=x[N][D];if(z>=W.room)continue;let L=W.aim?p+W.aim(A,T):W.square?p+(ue(A,T,l+3)<.5?Math.PI:0):ue(A,T,l+3)*xt,F=Math.cos(L)*m.s,q=Math.sin(L)*m.s,G=W.meshes[D];G.instanceMatrix.array.set([F,0,-q,0,0,m.t,0,0,q,0,F,0,k,typeof this.y=="function"?this.y(P,R):this.y,-V,1],z*16);let H=G.instanceColor.array;H[z*3]=m.c.r,H[z*3+1]=m.c.g,H[z*3+2]=m.c.b,x[N][D]++}}),this.tiers.forEach((M,v)=>M.meshes.forEach((b,S)=>{b.count=x[v][S],b.visible=b.count>0;for(let[w,A]of[[b.instanceMatrix,16],[b.instanceColor,3]])w.clearUpdateRanges(),w.addUpdateRange(0,b.count*A),w.needsUpdate=!0}))}};function mr(i,t){let e=zn(i)>0?1:-1,n=i.length,s=r=>{let[a,o]=i[r],[h,c]=i[(r+1)%n],l=Math.hypot(h-a,c-o)||1;return[-(c-o)/l*e,(h-a)/l*e]};return i.map(([r,a],o)=>{let h=s((o+n-1)%n),c=s(o),l=Math.max(.35,1+h[0]*c[0]+h[1]*c[1]);return[r+(h[0]+c[0])*t/l,a+(h[1]+c[1])*t/l]})}var Pa=(i,{dir:t,air:e},n,s)=>new Hn({uniforms:{top:{value:new gt(e.top)},low:{value:new gt(e.low)},sun:{value:t},warm:{value:new gt(e.sun)},trees:{value:new gt(e.trees)},bed:{value:new gt(n)},shade:{value:s}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 w;uniform vec3 trees,bed;uniform float shade;
    ${Yh}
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
    }`}),La=(i,t,e)=>{let n=new Ss(new es(i.map(([r,a])=>new ie(r,a))));n.rotateX(-Math.PI/2);let s=new pe(n,e);return s.position.y=t,s},Nd=()=>Sn("crack",512,512,()=>{let i=Ne(23),t=7,e=Array.from({length:t*t},(s,r)=>[(r%t+.15+i()*.7)/t,(Math.floor(r/t)+.15+i()*.7)/t,.9+i()*.14]),n=on(64,4);return(s,r)=>{let a=s+(n(s*16,r*16)-.5)*.022,o=r+(n(s*16+9,r*16)-.5)*.022,h=Math.floor(a*t),c=Math.floor(o*t),l=9,u=9,f=1;for(let m=-1;m<=1;m++)for(let x=-1;x<=1;x++){let p=e[(c+x+t)%t*t+(h+m+t)%t],g=p[0]+Math.floor((h+m)/t)-a,_=p[1]+Math.floor((c+x)/t)-o,y=Math.sqrt(g*g+_*_);y<l?(u=l,l=y,f=p[2]):y<u&&(u=y)}let d=f*(.93+(n(s*64,r*64)-.5)*.16+(n(s*16+3,r*16)-.5)*.14)*dt(.56,1,Et(.001,.011,u-l+(n(s*32,r*32)-.5)*.006));return[d,d*.985,d*.95]}});function nl(i,t,{edge:e=0,low:n=0,lanes:s=null,across:r=!0,every:a=9}={}){let o=hn(i),h=Math.max(1,Math.round(o.W/a)),c=Math.max(1,Math.round(o.L/6)),l=i.length,u=(v,b,S)=>({x:v,z:-b,y:S?n:e,within:S,links:[],off:t(v,b)}),f=(v,b)=>{v&&b&&v!==b&&!v.off&&!b.off&&!v.links.includes(b)&&(v.links.push(b),b.links.push(v))},d=Array.from({length:h},(v,b)=>-o.W/2+(b+.5)*o.W/h),m=s?.length?[...new Set(d.map(v=>s.reduce((b,S)=>Math.abs(S-v)<Math.abs(b-v)?S:b)))]:d,x=Array.from({length:c},(v,b)=>m.map(S=>{let[w,A]=o.at(-o.L/2+(b+.5)*o.L/c,S);return tn(i,w,A)&&Cn(i,w,A)>1.6?u(w,A,!0):null})),p=i.map(([v,b])=>[[0,u(v,b,!1)]]),g=(v,b,S)=>{let w=null;if(i.forEach(([R,N],k)=>{let[V,W]=i[(k+1)%l],D=V-R,z=W-N,L=b*z-S*D;if(Math.abs(L)<1e-6)return;let F=R-v.x,q=N+v.z,G=(F*z-q*D)/L,H=(F*S-q*b)/L;G>0&&G<12&&H>=0&&H<=1&&(!w||G<w.t)&&(w={t:G,k:H,i:k,l:Math.hypot(D,z)})}),!w)return null;let{k:A,i:E,l:T}=w,U=(1-A)*T<1.5?p[(E+1)%l][0]:p[E].find(([R])=>Math.abs(R-A)*T<1.5);if(U)return U[1];let P=u(dt(i[E][0],i[(E+1)%l][0],A),dt(i[E][1],i[(E+1)%l][1],A),!1);return p[E].push([A,P]),P};x.forEach((v,b)=>v.forEach((S,w)=>{if(S)for(let[A,E]of r?[[1,0],[-1,0],[0,1],[0,-1]]:[[1,0],[-1,0]])f(S,x[b+A]?.[w+E]||g(S,o.u[0]*A+o.v[0]*E,o.u[1]*A+o.v[1]*E))}));let _=p.flatMap((v,b)=>{let[S,w]=i[b],[A,E]=i[(b+1)%l],T=Math.hypot(A-S,E-w);return v.sort((U,P)=>U[0]-P[0]),v.flatMap(([U,P],R)=>{let N=v[R+1]?.[0]??1,k=Math.ceil((N-U)*T/7);return[P,...Array.from({length:Math.max(0,k-1)},(V,W)=>{let D=dt(U,N,(W+1)/k);return u(dt(S,A,D),dt(w,E,D),!1)})]})});_.forEach((v,b)=>f(v,_[(b+1)%_.length]));let y=[..._,...x.flat()].filter(v=>v&&!v.off&&v.links.length);return{box:o,spots:y,start:v=>{let b=y.filter(E=>!E.within&&E.links.some(T=>T.within)),S=(b.length?b:y).map(E=>[E,E.x*v[0]-E.z*v[1],Math.abs(-E.x*v[1]-E.z*v[0])]),w=Math.min(...S.map(E=>E[1]));return{spot:S.filter(E=>E[1]<w+o.L*.12).sort((E,T)=>E[2]-T[2])[0][0],yaw:Math.atan2(-v[0],v[1])+.1}},pitch:()=>-.1}}function gr(i,{map:t,color:e,litter:n,lift:s=0,seed:r=0,size:a=1}){let o=new gt,h=u=>(f,d,m)=>{if(ue(f,d,4)<.25)return!1;m.s=u*a*(.5+ue(f,d,5)*.9),m.t=m.s*(.6+ue(f,d,6)*.4);let x=.94+ue(f,d,7)*.26;o.set(e).multiplyScalar(x),m.c=o},c=[1,2,3,4].map(u=>$h(u*7)),l=new Ie({map:t,vertexColors:!0,side:Ee});i({dp:.11,dq:.11,jitter:1,seed:r+1,put:h(.05),y:s,tiers:[{shapes:c,material:l,from:0,to:6}]}),i({dp:.27,dq:.25,jitter:1,seed:r+31,put:h(.095),y:s,tiers:[{shapes:c,material:l,from:0,to:20}]}),i({dp:.62,dq:.55,jitter:1,seed:r+41,put:h(.13),y:s,tiers:[{shapes:c,material:l,from:20,to:55}]}),i({dp:.9,dq:.9,jitter:1,seed:r+51,put:(u,f)=>ue(u,f,4)<.5&&void 0,y:s+.03,tiers:[{shapes:[pr(3,!1)],material:n,from:0,to:9}]})}var N2=[5,6,8,9,10,11],U2=[2,3,3,4,4,0],O2=[{tall:.17,blades:9,leaf:["#6f9a4c","#a9c77a"],water:!0,bed:"#a08e74",bank:["#6f8f52","#9cb573",.13]},{tall:.54,blades:24,leaf:["#446f3a","#86a65c"],water:!0,bed:"#8c7d66",bank:["#5f8449","#8fab66",.2]},{tall:.95,blades:22,leaf:["#456d3c","#86a35e"],ear:["#93a566","#bfc68f",.3],water:!0,bed:"#847661",bank:["#5c7f48","#8ca664",.2]},{tall:.93,blades:20,leaf:["#71854a","#b3ad6b"],ear:["#b3a262","#d8c88e",.75],bed:"#a6967b",bank:["#688449","#98a566",.17]},{tall:.86,blades:18,leaf:["#9a8a54","#cdb87c"],ear:["#b8924e","#dfc48c",1.1],bed:"#ad9c80",bank:["#7e8a54","#aea872",.16]},{bed:"#d9cab0",bank:["#8f8a5c","#b9ab80",.1]}],F2=[["#b9aa8c",.5],["#a3b487",.9],["#9cad80",.9],["#b9b384",.7],["#c4b283",.5],["#d0c2a4",.3]],Da=.3,Na=.18,Ps=.25;function zd(i,t,e,n,s,r,a,o,h,c=0){let l=Math.cos(e),u=Math.sin(e),f=.17+t()*.04,d=.05+t()*.05,m=B(l*.3,1,u*.3).normalize(),x=p=>B(s+l*(d+f*(.25+.75*Math.min(1,a))*p),n+f*(.9*p*(1-Math.min(1,a)*.55)-a*.85*p*p),r+u*(d+f*(.25+.75*Math.min(1,a))*p));for(let p=0;p<h;p++){let g=(p+.4)/h,_=x(g),y=x(g+.06),M=y.clone().sub(_).normalize(),v=B(-u,0,l),b=c?1.9:1,S=(p%3-1)*(.0075-.0045*g)*b+(t()-.5)*.003,w=.0105*b,A=.004*b,E=bn(t,o).multiplyScalar(.9+t()*.2),T=i.p.length/3;_.addScaledVector(v,S),_.y+=(p%2?.003:-.003)*b;let U=M.clone().addScaledVector(v,Math.sign(S)*.35).normalize(),P=v.clone().multiplyScalar(A);P.y+=(p%2?1:-1)*A*.7;for(let R of[_.clone().addScaledVector(U,-w*.7),_.clone().add(P),_.clone().addScaledVector(U,w),_.clone().sub(P)])i.vertex(R,m,0,0,E);i.i.push(T,T+1,T+2,T,T+2,T+3)}}function Ud(i,t,e){let n=Ne(i),s=new xe,{tall:r,blades:a,leaf:o,ear:h}=t,c=new gt(o[0]).multiplyScalar(.42),l=r<.3,u=e?Math.round(a*(l?.6:.42)):a,f=e?1.75:1,d=l?.022:.045;for(let m=0;m<u;m++){let x=n()*xt,p=r*(.68+n()*.36);kn(s,x,p,r*(l?.16+n()*.3:.14+n()*.34),(l?.0032:.0052)*f*(.8+n()*.4),Math.cos(x)*d*n(),Math.sin(x)*d*n(),l?.02:.06+n()*.22,c,bn(n,o),e?2:l?3:4)}if(h)for(let m=0;m<(e?4:7);m++){let x=n()*xt,p=r*(.84+n()*.12);e||kn(s,x,p,.05,.0022,0,0,0,c,bn(n,o),2),zd(s,n,x,p,Math.cos(x)*.02,Math.sin(x)*.02,h[2]*(.8+n()*.4),h,e?8:26,e)}return s.done()}function Od(i,t,e,n,s){let r=Ne(i),a=new xe,{tall:o,leaf:h,ear:c}=t,l=new gt(h[0]).multiplyScalar(.5),u=o<.3,f=(d,m,x,p,g,_,y,M)=>{let v=a.p.length/3,b=Math.cos(x),S=Math.sin(x),w=B(b*.3,1,S*.3).normalize();a.vertex(B(d-S*g,M?p:0,m+b*g),w,0,0,M?y:l),a.vertex(B(d+S*g,M?p:0,m-b*g),w,0,0,M?y:l),a.vertex(B(d+b*_,M?p-M:p,m+S*_),w,0,0,y),a.i.push(v,v+1,v+2)};for(let d=0;d<s;d++){let m=u?(Math.floor(r()*3)-1)*Na+(r()-.5)*.05:(r()-.5)*e,x=u?(r()<.5?-.5:.5)*Da+(r()-.5)*.05:(r()-.5)*n,p=r()*xt;f(m,x,p,o*(.75+r()*.27),u?.01:.02,o*(.12+r()*.25),bn(r,h)),c&&d%2&&f(m,x,p,o*(.9+r()*.1),.014,.13,bn(r,c),.03+c[2]*.07)}return a.done()}function Fd(i,t,e){let n=Ne(i),s=new xe,r=new gt("#4d7030"),a=t?["#7f9c4a","#bccb7e"]:["#83ad4c","#c0da84"],o=["#59483a","#8f7458"];for(let h=0;h<(e?5:9);h++){let c=n()*xt;kn(s,c,.55+n()*.38,.22+n()*.22,e?.02:.0115,Math.cos(c)*.02,Math.sin(c)*.02,.05+n()*.18,r,bn(n,a),e?2:4)}if(t)for(let h=0;h<(e?4:7);h++){let c=n()*xt,l=.8+n()*.16;kn(s,c,l,.08,e?.006:.003,0,0,0,r,bn(n,a),2),zd(s,n,c,l,Math.cos(c)*.02,Math.sin(c)*.02,.35+n()*.35,o,e?9:24,e)}return s.done()}function Bd(i,t,e){let n=Ne(i),s=new xe,r=new gt("#8c7a58");for(let a=0;a<(e?7:17);a++){let o=n()*xt,h=Math.sqrt(n())*.042;kn(s,o,.075+n()*.05,.012+n()*.02,(e?.008:.0034)*(.8+n()*.5),Math.cos(o)*h,Math.sin(o)*h,0,r,nt("#c9b27c","#e8d8a8",n()),e?1:2)}for(let a=0;a<(e?2:6);a++){let o=n()*xt;kn(s,o,.1+n()*.1,.05+n()*.06,e?.006:.0036,0,0,.1,r,t?nt("#86a84a","#b0c464",n()):nt("#b39c66","#cdb984",n()),e?1:3)}return s.done()}function B2(i,t,e,n){let s=new xe,r=[[-.6,-.05],[-.27,Ps],[.22,Ps],[.46,-.02]].map(([h,c])=>mr(t,h).map(([l,u])=>B(l,c+n,-u))),a=zn(t)>0;for(let h=0;h<3;h++)t.forEach((c,l)=>{let u=(l+1)%t.length,f=[r[h][l],r[h][u],r[h+1][u],r[h+1][l]],d=f[1].clone().sub(f[0]).cross(f[3].clone().sub(f[0])).normalize(),m=s.p.length/3;d.y<0&&d.negate(),f.forEach(x=>s.vertex(x,d,x.x*.45,x.z*.45+x.y*.45,Is)),a?s.i.push(m,m+1,m+2,m,m+2,m+3):s.i.push(m,m+2,m+1,m,m+3,m+2)});let o=new pe(s.done(),e);o.castShadow=o.receiveShadow=!0,i.add(o)}function z2(i,t,e){let n=on(64,12),s=t.ear?nt(t.leaf[1],t.ear[1],.45):nt(t.leaf[0],t.leaf[1],.7),r=Sn("canopy",256,256,()=>(h,c)=>{let l=.74+n(h*64,c*64)*.3+n(h*32+5,c*32)*.14+(n(h*8,c*8)-.5)*.1;return[l,l,l*.96]}),a=ti(new Ie({map:r,color:s}),{glow:.3}),o=a.onBeforeCompile;return a.onBeforeCompile=h=>{o(h),h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",`float away=length(vViewPosition);if(away<${e.toFixed(1)}+fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*9.)discard;
#include <map_fragment>`)},a.customProgramCacheKey=()=>"canopy"+e,a}function Ua(i,t,{stage:e,state:n={},month:s,kit:r,light:a,focus:o}){let h=O2[e],c=hn(t),l=[],u=Ne(41+Math.round(c.L*10)),f=mr(t,.4),d=e===5,m=o?0:-.006,x=!n.dry&&(d?!!n.flooded:h.water&&!n.drained||!!n.wet),p=d&&n.tilled&&!x,g=n.dry||n.drained&&!d,_=on(32,37),y="#"+(p?new gt("#b59c80"):n.dry?nt(h.bed,"#e6d9bf",.65):n.wet?nt(h.bed,"#6b5946",.5):g?nt(h.bed,"#c9b99c",.5):new gt(h.bed)).getHexString(),M=g&&!p?new Ie({map:Nd(),color:y}):r.soil(0,y);if(i.add(_n(f,m,M,g?.55:p?.7:.4)),B2(i,t,r.soil(d||n.dry?.35:.8,d?"#c2b795":"#a9ad86"),m),x)i.add(La(f,.045+m,Pa(r,a,d?"#a58c6c":h.bed,d?1:[1,.62,.5][e]||1)));else if(n.wet){let k=Pa(r,a,"#7d6a52",1);for(let V=0;V<c.L*c.W*.05;V++){let W=(u()-.5)*c.L,D=(u()-.5)*c.W,z=.5+u()*u()*2.6,[L,F]=c.at(W,D),q=u()*9;!tn(t,L,F)||Cn(t,L,F)<z*1.3+.5||i.add(La(Array.from({length:26},(G,H)=>{let et=H/26*xt,at=z*(1+.22*Math.sin(et*2+q)+.13*Math.sin(et*3+q*2)+.07*Math.sin(et*7+q)),[J,j]=[Math.cos(et)*at*1.5,Math.sin(et)*at*.8];return[L+c.u[0]*J+c.v[0]*j,F+c.u[1]*J+c.v[1]*j]}),.012+m+V*1e-5,k))}}let v=.62,b=k=>l.push(new os(i,t,c,{margin:v,...k})),S=new gt,w=(k,V,W,D,z,L=0)=>{let F=.86+ue(k,V,7)*.22+(_(D*.13+50,z*.13+50)-.5)*.16;S.setRGB(F*(1+L*.1),F,F*(1-L*.06)),W.c=S};if(d){if(!x)if(p)gr(b,{map:M.map,color:y,litter:r.grass,lift:m});else{let k=s===10||s===11;b({dp:Na,dq:Da,put:(W,D,z,L,F)=>{if(ue(W,D,4)<.03)return!1;z.s=.9+ue(W,D,5)*.25,z.t=.8+ue(W,D,6)*.4,w(W,D,z,L,F)},y:m,tiers:[{shapes:[1,2,3,4].map(W=>Bd(W*11,k,0)),material:r.grass,from:0,to:7},{shapes:[1,2,3].map(W=>Bd(W*13,k,1)),material:r.grass,from:7,to:26}]}),b({dp:.5,dq:.5,jitter:1,seed:31,put:(W,D,z,L,F)=>{if(ue(W,D,4)>(n.reaped||s===10||s===11?.92:.55))return!1;w(W,D,z,L,F),!n.reaped&&s!==10&&s!==11&&S.multiplyScalar(.84)},y:m,tiers:[{shapes:[1,2,3].map(W=>pr(W*5,!1)),material:r.grass,from:0,to:9},{shapes:[1,2].map(W=>pr(W*7,!0)),material:r.grass,from:9,to:32}]})}}else{let k=(F,q,G,H,et)=>{n.sick&&ue(F,q,9)<Et(.42,.62,_(H*.3+20,et*.3+20))?S.multiply(e>2?new gt(.78,.58,.48):new gt(1.4,.88,.58)):n.dry&&S.multiply(new gt(1.22,1.02,.72))},V=(F,q,G,H,et)=>{G.s=.92+ue(F,q,5)*.18,G.t=.88+ue(F,q,6)*.2,w(F,q,G,H,et,ue(F,q,8)-.5),k(F,q,G,H,et)},W=h.tall<.3,D=W?5:3.2,z=W?17:10,L=W?46:34;if(o!==void 0&&b({dp:Na,dq:Da,put:V,y:m,tiers:[{shapes:[1,2,3,4].map(F=>Ud(F*17,h,0)),material:r.grass,from:.36,to:D},{shapes:[1,2,3].map(F=>Ud(F*29,h,1)),material:r.grass,from:D,to:z}]}),b({dp:Na*3,dq:Da*2,jitter:W?.02:.4,seed:11,put:V,y:m,tiers:[{shapes:[1,2,3].map(F=>Od(F*31,h,Na*3.4,Da*2.3,W?18:15)),material:r.grass,from:z,to:L,square:W}]}),!W){b({dp:1.5,dq:1.2,jitter:.9,seed:21,put:V,y:m,tiers:[{shapes:[1,2,3].map(q=>Od(q*37,{...h,tall:h.tall*1.02},1.7,1.4,22)),material:r.grass,from:L,to:1/0}]});let F=_n(mr(t,.75),h.tall*(h.ear?.8:.72)+m,z2(r,h,L*.62),.35);F.receiveShadow=!1,i.add(F)}}if(n.weedy)if(d){let k=(V,W,D,z,L)=>{let F=Et(.25,.65,_(z*.33+10,L*.33+10));if(ue(V,W,4)>.35+F*.65)return!1;D.s=.16+ue(V,W,5)*.12,D.t=(.1+F*.16)*(.7+ue(V,W,6)*.6),S.copy(nt("#6f9440","#a8b868",ue(V,W,7))),D.c=S};b({dp:.17,dq:.17,jitter:1,seed:61,put:k,y:m,tiers:[{shapes:[r.tuft],material:r.grass,from:0,to:8}]}),b({dp:.42,dq:.42,jitter:1,seed:71,put:(V,W,D,z,L)=>{if(k(V,W,D,z,L)===!1)return!1;D.s*=2.1},y:m,tiers:[{shapes:[r.tuft],material:r.grass,from:8,to:40}]})}else{let k=e>1,V=[.36,.86,1.34,1.3,1.22][e],W=(F,q)=>Et(.32,.62,_(F*.28+10,q*.28+10)),D=(F,q,G,H,et)=>{if(ue(F,q,4)>.38+W(H,et)*.55)return!1;G.s=V*(.85+ue(F,q,5)*.3),G.t=V*(.86+ue(F,q,6)*.26),w(F,q,G,H,et)},z=[1,2,3].map(F=>Fd(F*19,k,0)),L=[1,2].map(F=>Fd(F*23,k,1));b({dp:e?.54:.44,dq:e?.5:.42,jitter:1,seed:61,put:D,y:m,tiers:[{shapes:z,material:r.grass,from:.8,to:7},{shapes:L,material:r.grass,from:7,to:20}]}),b({dp:1.05,dq:1.05,jitter:1,seed:65,put:D,y:m,tiers:[{shapes:L,material:r.grass,from:20,to:90}]}),e<2&&b({dp:.15,dq:.15,jitter:1,seed:81,put:(F,q,G,H,et)=>{let at=W(H+30,et);if(ue(F,q,4)>.25+at*.7)return!1;G.s=.1+ue(F,q,5)*.09,G.t=.1+ue(F,q,6)*.1,S.copy(nt("#5f8a3c","#93b45a",ue(F,q,7))),G.c=S},y:m+.02,tiers:[{shapes:[r.tuft],material:r.grass,from:0,to:7.5}]}),e<2&&b({dp:.4,dq:.4,jitter:1,seed:91,put:(F,q,G,H,et)=>{let at=W(H+30,et);if(ue(F,q,4)>.25+at*.7)return!1;G.s=.34,G.t=.16,S.copy(nt("#5f8a3c","#93b45a",ue(F,q,7))),G.c=S},y:m+.02,tiers:[{shapes:[r.tuft],material:r.grass,from:7.5,to:30}]})}let[A,E,T]=h.bank,U=new Ve(i,r.tuft,r.grass,{to:8}),P=new Ve(i,r.tuft,r.grass,{from:8,to:o?60:1/0}),R=n.weedy?2.1:1,N=(k,V)=>t.forEach(([W,D],z)=>{let[L,F]=t[(z+1)%t.length],q=Math.hypot(L-W,F-D),G=zn(t)>0?1:-1;for(let H=0;H<q*k;H++){let et=u(),at=(u()-.5)*1.02-.03,J=dt(W,L,et)-(F-D)/q*at*G,j=dt(D,F,et)+(L-W)/q*at*G,st=Et(.28,.1,Math.abs(at)),it=at<-.27?dt(-.05,Ps,(at+.6)/.33):at>.22?dt(Ps,-.02,(at-.22)/.24):Ps;V(J,-j,fe(it,-.05,Ps)+m,st)}});if(o&&N(46,(k,V,W,D)=>{let z=T*(.6+u()*.8)*(1-D*.55);U.add(we(k,W-.012,V,0,u()*xt,0,T*(.7+u()*.6),z*dt(R,1,D)),nt(A,E,u()))}),N(o?11:5,(k,V,W,D)=>P.add(we(k,W-.012,V,0,u()*xt,0,T*2*(.7+u()*.6),T*(.7+u()*.7)*(1-D*.5)*dt(R,1,D)),nt(A,E,u()))),l.push(U,P),n.weedy&&o){let k=new Ve(i,r.weed,r.grass,{to:9}),V=new Ve(i,r.weedFar,r.grass,{from:9}),W=d?.4:.62;N(4,(D,z,L,F)=>{if(F>.3)return;let q=we(D,L-.02,z,0,u()*xt,0,W*(.5+u()*.3),W*(.6+u()*.6)),G=d?nt("#8d9a56","#c4b27c",u()):nt("#5f9440","#a5c468",u());k.add(q,G),V.add(q,G)}),l.push(k,V)}return l.forEach(k=>k.ready()),{group:l}}var k2=(i,t)=>nl(i,t,{edge:Ps,low:-.03});var kd=({block:i,disc:t,can:e,wheel:n,crate:s,pane:r,core:a})=>{let o=(h,c,l,u,f,d,m=4)=>h.tube([c(...l),c(...u)],[f,f],d,m);return{sink(h,c,l){let u=O("#a9a294"),f=O("#c0b9aa"),d=O("#8b8578"),m=(v,b,S)=>[[-v,-b],[v,-b],[v,b],[-v,b]].map(([w,A])=>l(w,A,S)),x=m(.5,.25,.46),p=m(.6,.33,.74),g=m(.53,.26,.74),_=m(.42,.19,.56);for(let v=0;v<4;v++){let b=(v+1)%4;c.face([x[v],x[b],p[b],p[v]],u),c.face([p[v],p[b],g[b],g[v]],f),c.face([g[v],g[b],_[b],_[v]],d)}c.face(_,O("#6f6a60"));for(let v of[-.42,.1,.42])i(c,l,v-.05,v+.05,-.24,.24,0,.47,u);let y=-.76,M=-.22;i(c,l,y-.05,y+.05,M-.05,M+.05,0,1.12,O("#cfcabd")),c.tube([l(y,M+.05,1),l(y,M+.16,1.02),l(y+.02,M+.36,.98),l(y+.02,M+.38,.88)],[.018,.018,.015,.02],O("#9da3a6"),6),c.tube([l(y-.05,M+.15,1.08),l(y+.05,M+.15,1.08)],[.014,.014],O("#3f6fa3"),5)},bucket(h,c,l,{color:u="#d9a531",size:f=1}){let d=f,m=O(u);c.tube([l(0,0,0),l(0,0,.27*d)],[.115*d,.155*d],m,14),t(c,l,0,0,.22*d,.142*d,nt(u,"#26241f",.62),14),c.tube([l(0,0,.255*d),l(0,0,.28*d)],[.163*d,.163*d],nt(u,"#ffffff",.12),14),c.tube(Array.from({length:7},(x,p)=>{let g=p/6*Math.PI;return l(Math.cos(g)*.16*d,.1*d*Math.sin(g)+.02,(.26-.13*Math.sin(g))*d)}),()=>.007,O("#3a3b3d"),3)},reeds(h,c,l,{high:u=2.1,n:f=2},d){for(let m=0;m<f;m++){let x=(m-(f-1)/2)*.24,p=16,g=(_,y,M)=>l(x+Math.cos(_)*M-y*.05*m,.42*(1-y)+Math.sin(_)*M,.02+y*u*(1-.03*m));for(let _=0;_<p;_++){let y=_/p*xt,M=.1+d()*.015;c.tube([g(y,0,M),g(y+.2,1,M*.92)],[.016,.013],nt("#7f735b","#b3a382",d()),4)}c.tube([g(0,.985,0),g(0,1,0)],[.09,.09],O("#6f5c3b"),8);for(let _ of[.1,.28,.46,.64,.82,.94])c.tube(Array.from({length:9},(y,M)=>g(M/8*xt,_,.122)),()=>.008,O("#2c2822"),3)}},pump(h,c,l){let u=O("#d9dbd6"),f=O("#8f979a"),d=O("#a7a399");for(let[m,x]of[[-.22,-.14],[.22,-.14],[-.22,.14],[.22,.14],[0,0]])i(c,l,m-.19,m+.19,x-.1,x+.1,0,.13,d);c.tube([l(0,0,.13),l(0,0,.17),l(0,0,.36)],[.23,.23,.21],f,16),c.tube([l(0,0,.36),l(0,0,.72),l(0,0,.77)],[.2,.2,.16],u,16),t(c,l,0,0,.77,.16,u,16),i(c,l,-.09,-.01,.19,.225,.46,.56,O("#2c2e30")),c.tube([l(.02,.2,.45),l(.2,.28,.46),l(.3,.28,.42),l(.31,.28,0)],[.035,.045,.05,.05],O("#cfc6b2"),7)},brooms(h,c,l,u,f){let d=O("#4a4d50");for(let m of[-1,1])for(let x of[-.12,.12])c.tube([l(-.3*m,x,0),l(.26*m,x,.62)],[.012,.012],d,4);i(c,l,-.32,.32,-.16,.16,.62,.65,O("#5d6062"));for(let m=0;m<7;m++){let x=-.22+m*.075,p=.7+f()*.18;c.tube([l(x,.05,.04),l(x+.05,-.06,p),l(x+.06,-.07,p+.05)],[.008,.034,.012],nt(["#2f3338","#8a8f92","#3c4a66","#6d5b4a"][m%4],"#d8dada",f()*.35),6)}c.tube([l(.44,.12,.32),l(.52,-.1,1.12)],[.012,.012],O("#6fb0b8"),5),c.tube([l(.43,.14,0),l(.44,.12,.34)],[.12,.03],O("#c29a55"),8),c.face([l(.6,.2,.02),l(.92,.2,.02),l(.86,-.02,.34),l(.66,-.02,.34)],O("#a9aeb0")),o(c,l,[.76,-.02,.3],[.78,-.12,.92],.01,O("#9da2a4"))},foam(h,c,l){let u=O("#e9ecec"),f=O("#cfd5d6"),d=(m,x,p,g,_)=>{let y=(M,v,b)=>l(m+M,v*Math.cos(_)+b*Math.sin(_),b*Math.cos(_)-v*Math.sin(_));i(c,y,-x/2,x/2,0,g,.02,p,u),i(c,y,-x/2+.04,x/2-.04,g,g+.004,.06,p-.04,f)};d(-.18,.34,.66,.2,-.35),d(.24,.36,.62,.05,-.62)},stairs(h,c,l,{long:u=2.2,high:f=3,wide:d=.8}){let m=O("#5f564d"),x=O("#7b7064"),p=d/2,g=Math.round(f/.27),_=(y,M,v=0)=>l(M,-u/2+u*y,f*y+v);for(let y of[-p,p])c.face([_(0,y,-.02),_(1,y,-.02),_(1,y,.2),_(0,y,.2)],m),c.face([_(0,y+.03,-.02),_(1,y+.03,-.02),_(1,y+.03,.2),_(0,y+.03,.2)],m),c.face([_(0,y,.2),_(0,y+.03,.2),_(1,y+.03,.2),_(1,y,.2)],x);for(let y=1;y<g;y++){let M=y/g,v=-u/2+u*M;i(c,l,-p,p,v-.11,v+.13,f*M-.015,f*M+.02,x)}for(let y of[-p]){for(let M=0;M<=5;M++){let v=.04+M*.17;c.tube([_(v,y,.15),_(v,y,.9)],[.014,.014],m,5)}c.tube([_(.02,y,.9),_(.92,y,.9)],[.024,.024],m,6),c.tube([_(.02,y,.52),_(.92,y,.52)],[.03,.03],O("#8b7355"),4)}c.tube([_(0,-p,.25),_(.02,-p,.72),_(.05,-p,.95)],[.045,.055,.045],O("#d8d6cd"),8),i(c,l,-p-.75,p,u/2-.02,u/2+.75,f-.05,f,m),i(c,l,-p-.1,-p+.02,u/2-.1,u/2+.02,0,f,m),c.tube([l(-p-.7,u/2+.3,f-.05),l(-p-.04,u/2,f-.95)],[.045,.045],m,4)},matbox(h,c,l,{n:u=5,color:f="#5c8f70"},d){for(let _ of[-.27,.27])for(let y=0;y<u;y++){let M=(d()-.5)*.03;s(c,(v,b,S)=>l(_+v*.98+M,b*1.25,S+y*.3),nt(f,"#2f5f45",y%2*.25))}let m=u*.3+.03,x=_=>nt("#93886b","#b3a685",_),p=9,g=(_,y)=>{let M=_/p*2-1,v=M*.8,b=Math.max(0,Math.abs(v)-.56);return l(Math.sign(v)*Math.min(Math.abs(v),.56+b*.3),y,m+.018*Math.cos(M*6)-b*1.5)};for(let _=0;_<p;_++){c.face([g(_,-.3),g(_+1,-.3),g(_+1,.34),g(_,.34)],x(.5+.4*Math.sin(_*1.9)));for(let y of[-.3,.34])c.tube([g(_,y),g(_+1,y)],[.014,.014],O("#7d8a52"),4)}},planks(h,c,l,{n:u=4,high:f=1.15},d){for(let m=0;m<u;m++){let x=m*.07,p=f*(1-.05*m)+d()*.05,g=(m-1.5)*.09,_=.26+.03*(m%2),y=(b,S,w)=>l(g+b,.34-x*.9-S*.22+w,.01+S*.975),M=nt("#a8967c","#c0ae94",d()),v=[[-_,0],[_,0],[_,p],[-_,p]];c.face(v.map(([b,S])=>y(b,S,.03)),M),c.face(v.map(([b,S])=>y(b,S,0)),M),v.forEach(([b,S],w)=>{let[A,E]=v[(w+1)%4];c.face([y(b,S,0),y(A,E,0),y(A,E,.03),y(b,S,.03)],O("#8f7e67"))});for(let b of[.22,p-.22])i(c,(S,w,A)=>y(S,A,w),-_-.012,-_+.05,.028,.042,b,b+.09,O("#4f5254"))}},chair(h,c,l){let u=O("#2b2d30"),f=O("#85888a");for(let m=0;m<5;m++){let x=m/5*xt;c.tube([l(0,0,.12),l(Math.cos(x)*.28,Math.sin(x)*.28,.06)],[.026,.018],f,5),e(c,l,Math.cos(x)*.28,Math.sin(x)*.28,0,.055,.026,u)}c.tube([l(0,0,.1),l(0,0,.42)],[.028,.028],f,6),i(c,l,-.24,.24,-.22,.24,.42,.51,u);let d=[[-.24,.55,.19],[-.27,.8,.22],[-.3,1.05,.21],[-.31,1.26,.15]];for(let m=0;m<3;m++){let[x,p,g]=d[m],[_,y,M]=d[m+1];for(let v of[0,-.05])c.face([l(-g,x+v,p),l(g,x+v,p),l(M,_+v,y),l(-M,_+v,y)],u)}c.tube([l(0,-.1,.42),l(0,-.3,.5),l(0,-.31,.72)],[.025,.025,.025],u,5);for(let m of[-.27,.27])c.tube([l(m*.9,-.05,.48),l(m,-.08,.68),l(m,.14,.7)],[.016,.016,.024],u,5)},cupboard(h,c,l,{wide:u=1.7,high:f=1.45},d){let m=u/2,x=.38,p=O("#7f705e"),g=O("#4a3d34"),_=O("#6f6152");i(c,l,-m,m,-x,x,.05,f,p);for(let M of[-1,1])for(let v=1;v<6;v++)i(c,l,M*m-.006,M*m+.006,-x,x,v*f/6,v*f/6+.012,g);for(let[M,v]of[[.08,f*.44],[f*.48,f-.03]]){i(c,l,-m+.01,m-.01,x,x+.012,M,v,_);for(let b of[-m+.03,-.01,m-.05])i(c,l,b-.02,b+.04,x+.01,x+.04,M,v,g);for(let b of[M,v-.05])i(c,l,-m,m,x+.01,x+.045,b,b+.055,g)}i(c,l,-m-.03,m+.03,-x-.02,x+.05,f,f+.04,g);let y=-m+.28;for(let[M,v,b,S]of[[0,.24,.2,"#a5825a"],[1,.28,.3,"#b08a5d"],[2,.2,.16,"#c7b089"]])i(c,l,y-v,y+v,-.24,.22,f+.04,f+.04+b,O(S)),y+=v*2+.05;for(let M=0;M<8;M++)for(let[v,b]of[[.1,.06],[.1,.24]])o(c,l,[-m+.1+M*.1,v+.15,f+.02+b],[-m+.1+M*.1,v-.25,f+.02+b],.005,O("#7f8686"),3)},cooktable(h,c,l,{long:u=1.4}){let f=u/2,d=O("#6a5c4e"),m=O("#6d5a4d"),x=O("#b5babb");i(c,l,-.42,.42,-f,f,.7,.735,d);for(let p of[-.36,.36]){i(c,l,p-.03,p+.03,-f+.02,f-.02,.6,.7,m);for(let g of[-f+.08,f-.08])i(c,l,p-.045,p+.045,g-.045,g+.045,0,.7,m)}i(c,l,-.36,.36,-f+.1,f-.1,.18,.21,d),i(c,l,-.24,.24,-.02,.34,.735,.8,O("#3a3b3c"));for(let[p,g,_,y]of[[0,.16,.8,.2],[-.1,-.26,.735,.17],[.22,-.36,.735,.13]])c.tube([l(p,g,_),l(p,g,_+.03),l(p,g,_+.13)],[y*.6,y*.85,y],x,14),t(c,l,p,g,_+.1,y*.93,O("#5c5a55"),14);c.tube([l(.28,.52,.735),l(.28,.52,.88),l(.28,.52,.94)],[.065,.07,.03],O("#c9bfac"),8),i(c,l,-.38,-.02,-f+.03,-f+.3,.735,.9,O("#dfe2e0")),i(c,l,-.4,0,-f+.01,-f+.32,.9,.93,O("#eceeec")),i(c,l,.1,.34,-f+.05,-f+.28,.735,.86,O("#a9cdb4"))},clock(h,c,l,{high:u=1.75}){let f=O("#4a372c"),d=u;i(c,l,-.13,.13,0,.1,d,d+.5,f),i(c,l,-.16,.16,0,.12,d+.48,d+.53,f),c.face(Array.from({length:16},(m,x)=>l(Math.cos(x/16*xt)*.095,.104,d+.35+Math.sin(x/16*xt)*.095)),O("#d9cfae"));for(let m of[1.2,3.5])o(c,l,[0,.108,d+.35],[Math.cos(m)*.065,.108,d+.35+Math.sin(m)*.065],.005,O("#22201c"),3);i(c,l,-.07,.07,.1,.104,d+.06,d+.21,O("#6d5b46")),c.face(Array.from({length:10},(m,x)=>l(Math.cos(x/10*xt)*.032,.108,d+.12+Math.sin(x/10*xt)*.032)),O("#c2a558"))},hangbar(h,c,l,{high:u=1.75}){let f=O("#2d3033");for(let d of[-.34,.34])c.tube([l(d,-.35,.02),l(d,.35,.02)],[.022,.022],f,5),c.tube([l(d,0,.02),l(d,0,u)],[.024,.024],f,6),c.tube([l(d,0,u),l(d*1.25,.12,u+.02),l(d*1.45,.3,u-.05)],[.02,.02,.02],f,5);for(let d of[.05,u*.55,u])c.tube([l(-.34,0,d),l(.34,0,d)],[.02,.02],f,5)},plywood(h,c,l,{long:u=2.7,high:f=3}){let d=Math.max(1,Math.round(u/.91)),m=u/d,x=f*.36;for(let p=0;p<d;p++){let g=-u/2+p*m;c.face([l(g,0,x),l(g+m-.008,0,x),l(g+m-.008,0,f),l(g,0,f)],nt("#a8927a","#b8a288",p*.37%1)),c.face([l(g,.006,.02),l(g+m-.008,.006,.02),l(g+m-.008,.006,x-.01),l(g,.006,x-.01)],nt("#957d66","#a38b72",p*.61%1))}for(let p=0;p<d*5;p++){let g=-u/2+.12+p*.47%(u-.24),_=x+.15+p*.71%(f-x-.3);c.face(Array.from({length:6},(y,M)=>l(g+Math.cos(M/6*xt)*.022,.004,_+Math.sin(M/6*xt)*.028)),O("#7a6350"))}i(c,l,-u/2-.05,-u/2+.05,-.02,.07,0,f,O("#85694a")),i(c,l,.3,.4,.004,.012,.95,1.1,O("#4f4a42"))},stonewall(h,c,l,{long:u=4.6,high:f=2.5,wide:d=1.8},m){let x=u/2,p=d/2,g=u*.06,_=5,y=f*.56,M=[g-p,g+p],v=O("#5f4d3f");for(let b=0;b<_;b++)for(let S=-x-b%2*.38;S<x;S+=.76){let w=Math.max(S,-x),A=Math.min(S+.75,x);for(let[E,T]of[[w,Math.min(A,M[0])],[Math.max(w,M[1]),A]])T-E>.03&&c.face([l(E,0,b*y/_+.006),l(T,0,b*y/_+.006),l(T,.02*m(),(b+1)*y/_),l(E,.02*m(),(b+1)*y/_)],nt("#77705f","#a89f86",m()))}for(let[b,S]of[[-x,M[0]],[M[1],x]])c.face([l(b,.01,y),l(S,.01,y),l(S,.01,f),l(b,.01,f)],O("#9b8a70"));c.face([l(M[0],.01,2.02),l(M[1],.01,2.02),l(M[1],.01,f),l(M[0],.01,f)],O("#9b8a70"));for(let b=0;b<Math.round(d/.15);b++){let S=Math.round(d/.15),w=dt(...M,b/S),A=dt(...M,(b+1)/S);c.face([l(w+.004,.06,.05),l(A-.004,.06,.05),l(A-.004,.06,1.98),l(w+.004,.06,1.98)],nt("#5c4a3d","#7b6552",m()))}for(let b of M)i(c,l,b-.05,b+.05,0,.09,0,2.08,v);i(c,l,-x,x,0,.1,2,2.12,v);for(let b=-x;b<=x+.01;b+=u/3)i(c,l,b-.05,b+.05,0,.05,2.1,f,v)},tiller(h,c,l,{long:u=1.7,color:f="#9a4a45"},d){let m=O(f),x=O("#3a3b3d"),p=O("#b9b4a8"),g=u/2;i(c,l,-g,g,-.1,.05,.62,.76,m);for(let _=0;_<7;_++){let y=.2+_*.36,M=y+.36,v=(b,S)=>l(b,-.02+Math.cos(S)*.42,.36+Math.sin(S)*.36);c.face([v(-g+.08,y),v(g-.08,y),v(g-.08,M),v(-g+.08,M)],_>4?nt(f,"#3a2624",.4):m)}for(let _ of[-g+.06,g-.06])c.face(Array.from({length:14},(y,M)=>l(_,-.02+Math.cos(M/14*xt)*.4,.36+Math.sin(M/14*xt)*.34)),m);c.tube([l(-g+.1,0,.3),l(g-.1,0,.3)],[.035,.035],x,6);for(let _=0;_<16;_++){let y=-g+.16+_*(u-.32)/15,M=_*2.1;c.tube([l(y,0,.3),l(y+.02,Math.cos(M)*.2,.3+Math.sin(M)*.2),l(y+.08,Math.cos(M+.3)*.25,.3+Math.sin(M+.3)*.25)],[.012,.014,.008],p,3)}for(let _ of[-.32,.32])c.tube([l(_,.05,.72),l(_*.5,.36,1.12)],[.04,.03],m,4);c.tube([l(-.16,.36,1.12),l(.16,.36,1.12)],[.04,.04],m,5),i(c,l,-.14,.14,-.05,.22,.72,.95,x),c.tube([l(0,0,.95),l(.02,-.12,1.3)],[.018,.018],p,5),t(c,(_,y,M)=>l(_+.02,-.12+y*.6,1.3+y*.5+M),0,0,0,.13,x,12),i(c,l,g-.1,g+.02,-.16,.1,.5,.92,x)},spreader(h,c,l){let u=x=>nt("#b9b4a4","#dcd8ca",x),f=O("#a83a34"),d=O("#33353a");for(let x of[-.42,.42])c.tube([l(x,-.62,.17),l(x,.62,.17)],[.035,.035],d,4);for(let x of[-.55,.55])c.tube([l(-.42,x,.17),l(.42,x,.17)],[.035,.035],d,4);for(let x of[-.42,.42])for(let p of[-.55,.55])n(c,l,x,p,.065,.022,d,O("#8d9092"));c.tube([l(0,0,.17),l(0,0,.78)],[.09,.12],d,8),i(c,l,-.3,.3,-.3,.3,.62,.74,f),c.tube([l(0,0,.76),l(0,0,.8)],[.66,.66],O("#8a7f6c"),20);let m=12;for(let x=0;x<m;x++){let p=x/m*xt,g=(x+1)/m*xt,_=(p+g)/2,y=(M,v,b)=>l(Math.cos(M)*v,Math.sin(M)*v,b);c.face([y(p,.66,.8),y(g,.66,.8),y(g,.34,1.14),y(p,.34,1.14)],u(x%2)),c.face([y(p+.04,.34,1.12),y(g-.04,.34,1.12),y(g-.02,.46,1.52),y(p+.02,.46,1.52)],u(x*.37%1)),c.face([y(_,.66,.82),y(_,.74,.86),y(_,.42,1.18),y(_,.34,1.14)],u(.3))}t(c,(x,p,g)=>l(x,p,g),0,0,1.3,.4,O("#5a4a40"),14)},seeder(h,c,l,u,f){let d=O("#cfd1cc"),m=O("#9ea3a4"),x=(M,v,b)=>l(M,v,b);for(let M of[-.24,.24]){i(c,x,M-.03,M+.03,-.85,.85,.52,.6,d);for(let v of[-.72,.72])i(c,x,M-.03,M+.03,v-.04,v+.04,.1,.55,d),n(c,x,M,v,.055,.02,O("#33363a"),m)}for(let M=0;M<9;M++)c.tube([x(-.24,-.8+M*.2,.585),x(.24,-.8+M*.2,.585)],[.018,.018],m,5);let p=10,g=[[0,.34,.27],[.3,.36,.29],[.58,.33,.27],[.8,.36,.3]],_=(M,v)=>{let[b,S,w]=g[M],A=v/p*xt,E=1+.07*Math.sin(v*2.7+M*1.9);return x(Math.sign(Math.cos(A))*Math.pow(Math.abs(Math.cos(A)),.6)*S*E,-.28+Math.sign(Math.sin(A))*Math.pow(Math.abs(Math.sin(A)),.6)*w*E,.5+b)};for(let M=0;M<3;M++)for(let v=0;v<p;v++)c.face([_(M,v),_(M,v+1),_(M+1,v+1),_(M+1,v)],nt("#b4b0a6","#dcdad2",f()));let y=(M,v)=>x((M-.5)*1.05,-.28+(v-.5)*.74,1.31+.03*Math.sin(M*7)*Math.cos(v*5)-Math.pow(Math.max(0,Math.abs(M-.5)*2-.62),2)*.7);for(let M=0;M<6;M++)for(let v=0;v<4;v++)c.face([y(M/6,v/4),y((M+1)/6,v/4),y((M+1)/6,(v+1)/4),y(M/6,(v+1)/4)],nt("#46689a","#5a7fb2",(M*3+v)%4/4));c.tube([x(.24,.35,.6),x(.24,.55,.98)],[.03,.03],d,4),i(c,x,-.1,.26,.42,.66,.94,1.06,d)},poles(h,c,l,{high:u=2.6,n:f=30,color:d="#4f8f63",wide:m=1},x){for(let p=0;p<f;p++){let g=(x()-.5)*1.9*m,_=.5+x()*.45,y=(x()-.5)*.3,M=u*(.9+x()*.16),v=nt(d,"#c5cbc6",x()*.35);c.tube([l(Math.sin(g)*_,Math.cos(g)*_,0),l(Math.sin(g)*.16+y*.5,.12+Math.cos(g)*.1,M)],[.013,.012],v,4)}},yatsude(h,c,l,{high:u=1.1,wide:f=.7},d){for(let m=0;m<5;m++){let x=m*1.3;c.tube([l(0,0,0),l(Math.cos(x)*f*.35,Math.sin(x)*f*.35,u*(.45+.1*(m%3)))],[.022,.014],O("#7a7258"),4)}for(let m=0;m<30;m++){let x=m*2.4,p=.25+.75*Math.sqrt((m+.5)/30),g=Math.cos(x)*f*p,_=Math.sin(x)*f*p,y=u*(.98-.66*p*p)+(d()-.5)*.12,M=.17+d()*.08,v=nt("#3b5a3a","#6d9155",d()),b=.35+p*.5,S=(w,A,E)=>{let T=x+w;return l(g+Math.cos(T)*A*(w*w>4?1:Math.cos(b*.6)),_+Math.sin(T)*A,y+E-Math.max(0,Math.cos(w))*A*Math.sin(b)*.7)};for(let w=-4;w<=4;w++){let A=w*.62;c.face([S(A,0,.012),S(A-.22,M*.62,.01),S(A,M,-.012),S(A+.22,M*.62,.01)],v.clone().multiplyScalar(.9+.12*(w&1)))}}if(h.month<2||h.month>10)for(let m=0;m<4;m++){let x=(m-1.5)*.14,p=m%2*.12,g=u*1.02;c.tube([l(x*.6,p*.6,g-.35),l(x,p,g+.12)],[.01,.007],O("#c9c79a"),4);for(let _=0;_<8;_++){let y=_*2.4,M=g-.1+_*.035,v=.09*(1-_/10),b=l(x+Math.cos(y)*v,p+Math.sin(y)*v,M);a(c,b.x,b.y,b.z,.026,.026,.026,O("#d9d8b6"),()=>.1)}}},oya(h,c,l,{long:u=4,n:f=2},d){let m=Math.round(u/.56);for(let x=0;x<f;x++)for(let p=0;p<m;p++){if(x&&d()<.25*x)continue;let g=-u/2+(p+.5+x%2*.3)*u/m,_=(d()-.5)*.08,y=.24+d()*.04,M=u/m*.47,v=.2,b=x*.205;i(c,l,_-y*.6,_+y*.6,g-M,g+M,b,b+v,nt(x===f-1?"#5f6549":"#5b5a4d","#8b8670",d()))}},hem(h,c,l,{long:u=4,color:f="#dfe3e4"},d){let m=Math.max(4,Math.round(u/.28)),x=d()*9;c.tube(Array.from({length:m+1},(p,g)=>l(.07*Math.sin(g*1.7+x)+.05*Math.sin(g*.6),-u/2+u*g/m,.07+.035*Math.sin(g*2.3+x))),p=>.095+.03*Math.sin(p*m*1.9+x),O(f),6);for(let p=0;p<m/2;p++){let g=-u/2+u*d(),_=(d()-.5)*.3;c.face([l(_-.12,g-.14,.03),l(_+.14,g-.05,.05),l(_+.1,g+.16,.02),l(_-.15,g+.11,.08)],nt(f,"#a9adac",d()*.6))}},twigs(h,c,l,{high:u=1.5,wide:f=.6,n:d=20,color:m="#75594f"},x){for(let p=0;p<d;p++){let g=p*2.4+x(),_=f*(.35+x()*.65),y=u*(.65+x()*.4),M=b=>l(Math.cos(g)*_*Math.pow(b,1.3)+.05*Math.sin(b*6+p),Math.sin(g)*_*Math.pow(b,1.3)+.05*Math.cos(b*5+p),y*b),v=nt(m,"#a58a7a",x()*.6);c.tube([M(0),M(.35),M(.7),M(1)],[.009,.007,.005,.002],v,3);for(let b=0;b<5;b++){let S=.3+b*.14,w=M(S),A=g+(b%2?1:-1)*(.6+x()*.7),E=(.14+x()*.2)*u*.5;c.tube([w,B(w.x+Math.cos(A)*E*.5,w.y+E*.55,w.z+Math.sin(A)*E*.5),B(w.x+Math.cos(A)*E*.8,w.y+E*1.1,w.z+Math.sin(A)*E*.8)],[.004,.003,.001],v,3)}}},redleaf(h,c,l,{high:u=2.1,wide:f=1},d){let m=l(0,0,0);h.bare(c,m.x,m.z,u,d,{colour:"#6f6056",wide:f,depth:3,leaves:h.month>3&&h.month<11?["#4f6f3a","#8fae58"]:["#6d3c34","#a3604a"]})},persimmon(h,c,l,{high:u=5,wide:f=1.4},d){let m=l(0,0,0),x=h.month,p=x>3&&x<11,g=h.bare(c,m.x,m.z,u,d,{colour:"#57504a",wide:f,depth:4,leaves:p?["#4c7a34","#93b552"]:x===11?["#c0672a","#dba23c"]:null});if(x>8||x<3)for(let _ of g)d()<.62&&c.tube([B(_.x,_.y-.034,_.z),B(_.x,_.y-.014,_.z),B(_.x,_.y+.012,_.z),B(_.x,_.y+.022,_.z)],[.01,.034,.032,.008],O(x>8&&x<12?"#d8762b":"#6d4433"),5)},weeds(h,c,l,{high:u=.45},f){for(let d=0;d<13;d++){let m=l((f()-.5)*.62,(f()-.5)*.62,-.02);h.straw.add(we(m.x,m.y,m.z,(f()-.5)*.5,f()*xt,(f()-.5)*.5,u*(.55+f()*.5)),nt("#5a6648","#8a8f68",f()))}for(let d=0;d<16;d++){let m=l((f()-.5)*.6,(f()-.5)*.6,.04+f()*u*.55);h.near.add(we(m.x,m.y,m.z,(f()-.5)*1.2,f()*xt,(f()-.5)*1.2,.07+f()*.05),nt("#4f6d38","#8fa55c",f()))}},litter(h,c,l,{wide:u=1.2,n:f=36},d){for(let m=0;m<f;m++){let x=d()*xt,p=Math.sqrt(d())*u,g=l(Math.cos(x)*p,Math.sin(x)*p,.012+d()*.02);h.near.add(we(g.x,g.y,g.z,-1.57+(d()-.5)*.7,d()*xt,(d()-.5)*.7,.07+d()*.06),nt("#6b4a35","#b08a5e",d()))}},post(h,c,l,{high:u=3,wide:f=.17}){let d=f/2,m=O("#7d6551");i(c,l,-d*1.7,d*1.7,-d*1.7,d*1.7,0,.07,O("#8f897c")),i(c,l,-d,d,-d,d,.05,u,m)},slab(h,c,l){for(let u of[-.13,.13])i(c,l,-.42,.42,u-.12,u+.12,.1,.17,O("#6c5f53"));for(let u of[-.3,.3])i(c,l,u-.08,u+.08,-.24,.24,0,.1,O("#7f7a70"))},traffic(h,c,l){let u=[[0,.15],[.16,.125],[.17,.122],[.34,.085],[.35,.082],[.52,.045],[.62,.025]];i(c,l,-.18,.18,-.18,.18,0,.035,O("#a4523f"));for(let f=0;f<6;f++)c.tube([l(0,0,u[f][0]+.03),l(0,0,u[f+1][0]+.03)],[u[f][1],u[f+1][1]],O(f%4>1?"#d8d4cc":"#b5533d"),12)},bowl(h,c,l,{color:u="#cfc9bb",wide:f=.34},d){let m=O(u);c.tube([l(0,0,0),l(0,0,.05),l(0,0,.19),l(0,0,.21)],[f*.55,f*.7,f,f*1.06],m,18),t(c,l,0,0,.17,f*.95,O("#5a4b3e"),16);for(let x=0;x<22;x++){let p=d()*xt,g=Math.sqrt(d())*f*.8,_=l(Math.cos(p)*g,Math.sin(p)*g,.16);h.straw.add(we(_.x,_.y,_.z,(d()-.5)*.8,d()*xt,(d()-.5)*.8,.16+d()*.14),nt("#8a8a4c","#b39a66",d()))}}}};var Ba=on(32,91),Ls=Math.PI/180,V2=()=>Sn("ribs",128,16,()=>i=>{let t=i*8%1,e=.8+.2*Et(.08,.3,t)*Et(1,.8,t);return[e,e,e]}),G2=()=>Sn("slats",16,128,()=>(i,t)=>{let e=t*11%1,n=.72+.28*Et(0,.25,e)-.1*Et(.6,1,e);return[n,n,n]}),H2=()=>Sn("tiles",128,128,()=>(i,t)=>{let e=t*12,n=e%1,s=(i*3+Math.floor(e)*.37%1)%1,r=.8+.16*Ba(i*24+Math.floor(e)*7,t*60)-.22*Et(.8,1,n)-.1*Et(.95,1,s);return[r,r,r]}),W2=()=>Sn("kawara",128,128,()=>(i,t)=>{let e=i*4%1,n=t*4%1,s=Math.pow(Math.abs(Math.cos(e*Math.PI)),.8),r=.5+.42*s-.26*Et(.8,1,n)+.1*Et(.25,.05,n)+(Ba(i*8,t*8)-.5)*.12;return[r*.98,r,r*1.03]});function Wd(i){if(i.siding)return i;let t={vertexColors:!0,side:Ee};return Object.assign(i,{siding:new Ie({...t,map:V2()}),slats:new Ie({...t,map:G2()}),tiles:new Ie({...t,map:H2()}),kawara:new Fn({...t,map:W2(),shininess:34,specular:"#59616b"}),tarp:ti(new Ie(t),{glow:.28}),clear:new Ie({...t,transparent:!0,opacity:.26,depthWrite:!1}),haze:new Ie({...t,transparent:!0,opacity:.62,depthWrite:!1}),net:new Ie({...t,transparent:!0,opacity:.62,depthWrite:!1}),mud:new Fn({color:"#665e57",specular:"#4c565c",shininess:60,transparent:!0,opacity:.82}),cable:new si({color:"#3d454b"})})}var sl=class{constructor(){this.of=new Map}get(t){let e=this.of.get(t);return e||this.of.set(t,e=new xe),e}put(t,e,n=0){for(let[s,r]of this.of){if(!r.i.length)continue;let a=new pe(r.done(),e[s]),o=e[s].transparent;a.castShadow=!o||s==="haze",a.receiveShadow=!0,o&&(a.renderOrder=4+n),t.add(a)}}};function rl(i,t,e=!0){e||([i,t]=[t,i]);let n=Math.hypot(t[0]-i[0],t[1]-i[1])||1,s=[(t[0]-i[0])/n,(t[1]-i[1])/n];return Object.assign((r,a,o=0)=>B(i[0]+s[0]*r+s[1]*o,a,-(i[1]+s[1]*r-s[0]*o)),{l:n,to:(Math.atan2(s[1],-s[0])/Ls+360)%360})}var Ze=(i,t,e,n,s,r,a,o,h=1)=>i.face([t(e,s,a),t(n,s,a),t(n,r,a),t(e,r,a)],o,h);function Te(i,t,e,n,s,r,a,o,h){Ze(i,t,e,n,s,r,o,h),i.face([t(e,s,a),t(e,s,o),t(e,r,o),t(e,r,a)],h),i.face([t(n,s,o),t(n,s,a),t(n,r,a),t(n,r,o)],h),i.face([t(e,r,o),t(n,r,o),t(n,r,a),t(e,r,a)],h),i.face([t(e,s,a),t(n,s,a),t(n,s,o),t(e,s,o)],h)}var xr=(i,t)=>Math.abs(((i-t)%360+540)%360-180);function X2(i,t,e){let{high:n=3.1,rise:s=2.4,over:r=.9,wall:a="#e8e4d8",base:o="#8d7550",box:h="#7b7f80",sash:c="#8a7350",roof:l="#7a828c",tile:u=!0,floors:f=1,wood:d=u,story:m=2.75,clad:x=!1}=e,p=zn(t)>0,g=i.get("plain"),_=i.get("slats"),y=O(a),M=O("#40372f"),v=O("#a5a198"),b=O("#2f3539"),S=O("#6a645b");t.forEach((T,U)=>{let P=rl(T,t[(U+1)%t.length],p),R=Math.max(1,Math.round(P.l/3.6)),N=P.l<1.4?[["w",1]]:Array.from({length:R},()=>d?[["b",1],["k",.9],["b",1]]:[["w",1],["k",1],["w",1]]).flat(),k=x?i.get("tiles"):g;for(let V=0;V<f;V++){let W=e.fronts?.find(j=>j.edge===U&&(j.floor===void 0||j.floor===V)),D=W?.parts?W.parts.split(" ").map(j=>[j[0],+j.slice(1)]):N,z=O(W?.sash||c),L=O(W?.base||o),F=O(W?.box||h),q=D.some(j=>j[0]==="o"||j[0]==="n"),G=P.l/D.reduce((j,st)=>j+st[1],0),H=V*m,et=V===f-1?n:H+m,at=Math.min(H+2.62,et-.12),J=0;if(!V)if(!q)Te(g,P,-.02,P.l+.02,0,W?.base?.12:.36,0,.05,v);else{let j=0;for(let[st,it]of D)st!=="o"&&st!=="d"&&st!=="n"&&Te(g,P,j*G,(j+it)*G,0,.36,0,.05,v),j+=it}Ze(k,P,0,P.l,at,et,0,y),d&&Te(g,P,0,P.l,at-.05,at+.07,0,.05,M),D.forEach(([j,st],it)=>{let ft=J+st*G,pt=ft-J,_t=H+.36;if(d&&(it||pt>.5)&&Te(g,P,J-.06,J+.06,_t,et,0,.055,M),(j==="w"||j==="k"||j==="t")&&(Ze(k,P,J,ft,_t,at,0,y),d&&e.low&&j!=="t"&&Ze(_,P,J,ft,_t,H+.95,.012,O(o))),j==="b"&&Ze(W?.base?g:i.get("siding"),P,J,ft,W?.base?H+.12:_t,at,W?.base?.012:0,L),j==="b"&&W?.base)for(let ht=J+.45;ht<ft-.1;ht+=.45)Ze(g,P,ht-.008,ht+.008,H+.12,at,.016,nt(W.base,"#2b241d",.55));if(j==="o"&&(q2(i,P,J,ft,H,W,M),Ze(g,P,J,ft,at-.02,et,.03,M)),j==="t"&&Te(_,P,J+.05,ft-.05,_t,H+2.26,0,.13,F),j==="s"||j==="k"){let ht=j==="s"?H+.42:H+1,ut=H+(j==="s"?2.12:2),Mt=J+(j==="k"?pt*.12:.05),Nt=ft-(j==="k"?pt*.12:.05),Vt=Math.max(2,Math.round((Nt-Mt)/.92));Ze(g,P,Mt,Nt,ht,ut,.03,b);for(let Lt=0;Lt<Vt;Lt++){let Rt=Mt+(Nt-Mt)*Lt/Vt,Yt=(Nt-Mt)/Vt;j==="s"&&Lt%3!==1&&Ze(g,P,Rt+.04,Rt+Yt*(Lt%3?.62:.96),ht,ut,.035,S),Te(g,P,Rt-.022,Rt+.022,ht,ut,.03,.075,z)}for(let Lt of j==="k"&&!d?[ht,ut]:[ht,dt(ht,ut,.42),ut])Te(g,P,Mt-.05,Nt+.05,Lt-(Lt===ht?.07:.02),Lt+.03,.03,.085,z);if(Te(g,P,Nt-.03,Nt+.03,ht,ut,.03,.085,z),j==="s"){Ze(g,P,Mt,Nt,ut+.08,at-.07,.03,b);for(let Lt=0;Lt<=Vt;Lt+=2)Te(g,P,Mt+(Nt-Mt)*Math.min(Lt,Vt)/Vt-.03,Mt+(Nt-Mt)*Math.min(Lt,Vt)/Vt+.03,ut,at,.03,.07,z)}}if(j==="d"){Ze(g,P,J,ft,H+.1,at,.01,O("#2e3134"));let ht=O("#6b7074");for(let ut=J+.08;ut<ft-.05;ut+=.115)Te(g,P,ut,ut+.035,H+.12,H+2.05,.01,.05,ht);for(let ut of[.12,1,2.05])Te(g,P,J+.03,ft-.03,H+ut,H+ut+.07,.01,.06,ht);if(Te(g,P,(J+ft)/2-.05,(J+ft)/2+.05,H+.12,H+2.1,.01,.065,ht),!q){let ut=O(l);i.get(u?"kawara":"siding").face([P(J-.5,H+2.5,1.25),P(ft+.5,H+2.5,1.25),P(ft+.5,H+2.95,.02),P(J-.5,H+2.95,.02)],ut),Te(g,P,J-.5,ft+.5,H+2.4,H+2.49,.02,1.25,M)}}J=ft})}});let w=i.get(u?"kawara":"siding"),A=O(l),E=O(u?"#5b626b":l).clone();for(let T of e.parts||[t]){let U=hn(T),P=U.L/2+r,R=U.W/2+r,N=(z,L,F)=>{let[q,G]=U.at(z,L);return B(q,F,-G)},k=n-.1,V=[[-P,-R],[P,-R],[P,R],[-P,R]];if(e.flat){g.face(V.map(([z,L])=>N(z,L,n+.25)),A),V.forEach(([z,L],F)=>{let[q,G]=V[(F+1)%4];g.face([N(z,L,n-.1),N(q,G,n-.1),N(q,G,n+.25),N(z,L,n+.25)],y)});continue}let W=Math.max(.3,P-R),D=k+s;if(w.face([N(-P,-R,k),N(P,-R,k),N(W,0,D),N(-W,0,D)],A),w.face([N(P,R,k),N(-P,R,k),N(-W,0,D),N(W,0,D)],A),w.face([N(P,-R,k),N(P,R,k),N(W,0,D)],A),w.face([N(-P,R,k),N(-P,-R,k),N(-W,0,D)],A),g.face(V.map(([z,L])=>N(z,L,k-.1)),M),V.forEach(([z,L],F)=>{let[q,G]=V[(F+1)%4];g.face([N(z,L,k-.12),N(q,G,k-.12),N(q,G,k+.03),N(z,L,k+.03)],u?E:M)}),!!u){g.tube([N(-W-.15,0,D+.1),N(W+.15,0,D+.1)],[.17,.17],E,6);for(let z of[-1,1]){for(let q of[-1,1])g.tube([N(z*W,0,D+.05),N(z*P,q*R,k+.07)],[.12,.12],E,6);let[L,F]=U.at(z*(W+.2),0);g.tube([B(L,D-.05,-F),B(L,D+.4,-F)],[.17,.11],E,6)}}}}function q2(i,t,e,n,s,{deep:r=3.4,inside:a="#3b342d",nook:o=null,walls:h=null,gap:c=0},l){if(n-e>3)return Z2(i,t,e,n,s,r,a,l,c);if(o)return Y2(i,t,e,n,s,r,a,l,o,h||[a,a]);let u=i.get("plain"),f=s+2.6,d=O(a),m=nt(a,"#2a241e",.45),x=nt(a,"#201b17",.62),p=.46;for(let[M,v]of[[e+.02,.02],[n-.02,-.02]]){u.face([t(M,s,0),t(M,s,-r*.45),t(M,f,-r*.45),t(M,f,0)],d),u.face([t(M,s,-r*.45),t(M,s,-r),t(M,f,-r),t(M,f,-r*.45)],m);for(let b=p;b<r;b+=p)u.face([t(M+v*.3,s,-b),t(M+v*.3,s,-b-.03),t(M+v*.3,f,-b-.03),t(M+v*.3,f,-b)],x)}Ze(u,t,e,n,s,f,-r,m),u.face([t(e,f,0),t(n,f,0),t(n,f,-r),t(e,f,-r)],O("#241e19")),u.face([t(e,s+.05,.35),t(n,s+.05,.35),t(n,s+.05,-r),t(e,s+.05,-r)],O("#8b8172"));for(let M=.25;M<r;M+=.45)Te(u,t,e,n,f-.1,f-.01,-M-.06,-M,l);let g=Math.min(1.9,(n-e)*.62),_=n-g-.05,y=O("#8a6f45");Ze(u,t,_,_+g,s+1.05,s+1.95,-r+.03,O("#59605f"));for(let M of[_,_+g/2,_+g])Te(u,t,M-.025,M+.025,s+1.02,s+1.98,-r+.03,-r+.07,y);for(let M of[1.02,1.95])Te(u,t,_,_+g,s+M,s+M+.05,-r+.03,-r+.07,y);for(let M of[e,n])Te(u,t,M-.06,M+.06,s,f+.1,-.02,.07,l);n-e<3&&u.tube([t(e-.13,s+.05,.12),t(e-.13,f-.25,.12),t(e-.2,f+.05,.3)],[.04,.04,.04],O("#6f8a7d"),7)}function Y2(i,t,e,n,s,r,a,o,[h,c],[l,u]){let f=i.get("plain"),d=i.get("tarp"),m=s+2.62,x=n+c,p=O("#5a4f46"),g=nt(a,"#4b4138",.55),_=O("#cfc9ba"),y=O("#8d7a60"),M=O("#33373a"),v=O("#8f9a9d"),b=(L,F,q=0)=>t(e+.02+q,F,-L),S=(L,F,q=0)=>t(n-.02-q,F,-L),w=(L,F,q=0)=>t(x-.02-q,F,-L),A=(L,F,q=0)=>t(e+L,F,-r+q),E=(L,F,q=0)=>t(n+L,F,-h-q),T=x-e,U=(L,F,q,G,H,et,at)=>{d.face([L(F,G),L(q,G),L(q,H),L(F,H)],O(et));for(let J=F+at;J<q-.05;J+=at)f.face([L(J-.008,G,.006),L(J+.008,G,.006),L(J+.008,H,.006),L(J-.008,H,.006)],nt(et,"#3b332b",.55))},P=(L,F,q)=>{d.face([L(F,s+2.16),L(q,s+2.16),L(q,m),L(F,m)],_),f.face([L(F,s+2.1,.02),L(q,s+2.1,.02),L(q,s+2.17,.02),L(F,s+2.17,.02)],p);for(let G=F+.1;G<=q;G+=1.35)f.face([L(G-.05,s+2.1,.015),L(G+.05,s+2.1,.015),L(G+.05,m,.015),L(G-.05,m,.015)],p)};d.face([b(0,s),b(r,s),b(r,m),b(0,m)],O(l));for(let L=.05;L<=r;L+=.92)f.face([b(L-.055,s,.02),b(L+.055,s,.02),b(L+.055,m,.02),b(L-.055,m,.02)],p);U(S,0,h,s,s+2.12,u,.46),P(S,0,h),U(E,0,c,s,s+2.12,a,.46),P(E,0,c),U(w,h,r,s,s+2.12,a,.42),P(w,h,r),U(A,0,T,s,s+2.12,a,.42),P(A,0,T);let R=(L,F,q,G,H,et)=>{d.face([L(F,G,.03),L(q,G,.03),L(q,H,.03),L(F,H,.03)],et);for(let at of[F,(F+q)/2,q])f.face([L(at-.025,G-.03,.05),L(at+.025,G-.03,.05),L(at+.025,H+.03,.05),L(at-.025,H+.03,.05)],y);for(let at of[G-.05,H])f.face([L(F-.04,at,.055),L(q+.04,at,.055),L(q+.04,at+.05,.055),L(F-.04,at+.05,.055)],y)};R(A,T-1.95,T-.18,s+.98,s+1.98,v),R(w,r-.98,r-.1,s+1.25,s+1.98,nt("#8f9a9d","#5f93b5",.5));let N=h+.18,k=h+1.78;R(w,N,k,s+.1,s+1.66,M),R(w,N,k,s+1.74,s+2.1,M),f.face([w(N,s+.8,.05),w(k,s+.8,.05),w(k,s+.86,.05),w(N,s+.86,.05)],y),d.face([w(r-1.05,s,.02),w(r,s,.02),w(r,s+1,.02),w(r-1.05,s+1,.02)],O("#97958f"));for(let[L,F,q]of[[r-1.15,s+.42,.1],[r-1.2,s+2.02,.15]]){f.face([w(L-q,F-q,.03),w(L+q,F-q,.03),w(L+q,F+q,.03),w(L-q,F+q,.03)],O("#b3b1a6"));for(let G=-2;G<=2;G++)f.face([w(L-q*.8,F+G*q*.32,.034),w(L+q*.8,F+G*q*.32,.034),w(L+q*.8,F+G*q*.32+.02,.034),w(L-q*.8,F+G*q*.32+.02,.034)],O("#6d6b63"))}let V=O("#b4b9bb"),W=r-1.2,D=s+2.02;f.tube([w(W,D,.03),w(W,D+.03,c*.72),w(W,D+.02,c*.98),w(W,D-.12,c*1.04)],[.062,.062,.066,.066],V,9),f.tube([w(W,D-.1,c*1.02),w(W,D+.3,c*1.1),w(W,m,c*1.16)],[.066,.066,.066],V,9),f.face([t(e,m,0),t(x,m,0),t(x,m,-r),t(e,m,-r)],O("#4a4038"));let z=(e+n)/2+.12;i.get("tarp").face([t(z-.05,m-.005,-.9),t(z+.05,m-.005,-.9),t(z+.05,m-.005,-r+.2),t(z-.05,m-.005,-r+.2)],O("#eef3f8"));for(let L=.2;L<r;L+=.36)for(let[F,q,G]of[[e,z-.07,x],[z+.07,L>h?x:n,x]])Te(f,t,F,q,m-.1,m-.012,-L-.05,-L,O("#6d5f51"));f.tube([t(z+.1,m-.16,.15),t(z+.1,m-.2,-r+.4)],[.055,.055],O("#4d4a46"),7),f.tube([A(T-2.12,m-.15,.1),A(T-2.12,s+.02,.1)],[.04,.04],O("#5b615c"),7),f.face([t(e,s+.05,.35),t(n,s+.05,.35),t(n,s+.05,-h),t(e,s+.05,-h)],O("#9b9486")),f.face([t(e,s+.05,-h),t(x,s+.05,-h),t(x,s+.05,-r),t(e,s+.05,-r)],O("#8f897d")),f.face(Array.from({length:16},(L,F)=>{let q=F/16*xt,G=1+.12*Math.sin(q*3+1);return t(e+T*.56+Math.cos(q)*T*.34*G,s+.054,-h-(r-h)*.46+Math.sin(q)*(r-h)*.34*G)}),O("#67635b"));for(let L of[e,n])Te(f,t,L-.06,L+.06,s,m+.1,-.02,.07,o);f.tube([t(e-.13,s+.05,.12),t(e-.13,m-.25,.12),t(e-.2,m+.05,.3)],[.04,.04,.04],O("#6f8a7d"),7)}function Z2(i,t,e,n,s,r,a,o,h=0){let c=i.get("plain"),l=s+3.1,u=O(a),f=O("#4a392c"),d=nt(a,"#5d5246",.35),m=(x,p)=>{c.face([x(0,s),x(p,s),x(p,s+.45),x(0,s+.45)],d),c.face([x(0,s+.45),x(p,s+.45),x(p,l),x(0,l)],u);let g=Math.max(1,Math.round(p/1.85));for(let _=0;_<=g;_++){let y=fe(_/g*p,.07,p-.07);c.face([x(y-.07,s,.03),x(y+.07,s,.03),x(y+.07,l,.03),x(y-.07,l,.03)],f)}c.face([x(0,s+.42,.025),x(p,s+.42,.025),x(p,s+.53,.025),x(0,s+.53,.025)],f)};m((x,p,g=0)=>t(e+x,p,-r+g),n-e),m((x,p,g=0)=>t(e+.02+g,p,-h-x),r-h),m((x,p,g=0)=>t(n-.02-g,p,-x),r),c.face([t(e,l,0),t(n,l,0),t(n,l,-r),t(e,l,-r)],O("#3d2e22")),c.face([t(e,s+.012,.1),t(n,s+.012,.1),t(n,s+.012,-r),t(e,s+.012,-r)],O("#6a6157"));for(let x=.3;x<r;x+=.5)Te(c,t,e,n,l-.12,l-.01,-x-.06,-x,f);for(let x=1;x<=3;x++){let p=dt(e,n,x/4);c.face([t(p-.09,l-.36,0),t(p-.09,l-.36,-r),t(p-.09,l-.1,-r),t(p-.09,l-.1,0)],f),c.face([t(p+.09,l-.36,0),t(p+.09,l-.36,-r),t(p+.09,l-.1,-r),t(p+.09,l-.1,0)],f),c.face([t(p-.09,l-.36,0),t(p+.09,l-.36,0),t(p+.09,l-.36,-r),t(p-.09,l-.36,-r)],o)}for(let x of[e,n])Te(c,t,x-.06,x+.06,s,l,-.02,.07,o)}function J2(i,t,e){let{high:n=2.8,rise:s=1.1,over:r=.4,wall:a="#b7aa92",roof:o="#878c8f",band:h=null,trim:c="#6e4a38",face:l=null,shutters:u=null,panel:f=.8,across:d=!1,monitor:m=null,holes:x=null}=e,p=i.get("plain"),g=i.get("siding"),_=hn(t),y=(d?_.W:_.L)/2,M=(d?_.L:_.W)/2,v=O(a),b=(H,et)=>d?_.at(et,-H):_.at(H,et),S=(H,et,at)=>{let[J,j]=b(H,et);return B(J,at,-j)},w=[[-y,-M],[y,-M],[y,M],[-y,M]].map(([H,et])=>b(H,et)),A=w.map((H,et)=>rl(H,w[(et+1)%4],zn(w)>0)),E=H=>[...A].sort((et,at)=>xr(et.to,H)-xr(at.to,H))[0],T=l===null?null:E(l),U=n-(h?n*.24:0),P=new Map(A.map(H=>[H,[]]));for(let H of x||[]){let et=E(H.to),at=fe(H.at,.05,et.l-.1),J=fe(at+H.wide,at+.05,et.l-.05);P.get(et).push({kind:"glass",...H,a:at,e:J,low:Math.min(H.low||0,n-.2),high:Math.min(H.high,A.indexOf(et)%2===1&&H.kind==="glass"?n+s*.62:n)})}let R=(H,et,at,J)=>{let j=0;for(let st of P.get(H).filter(it=>it.kind==="open"&&it.high>et&&it.low<at).sort((it,ft)=>it.a-ft.a))st.a>j&&J(j,st.a,et,at),st.low>et&&J(st.a,st.e,et,st.low),st.high<at&&J(st.a,st.e,st.high,at),j=Math.max(j,st.e);j<H.l&&J(j,H.l,et,at)};if(A.forEach((H,et)=>{let at=et%2===1,J=H===T&&u,j=O("#4a433c");if(R(H,.25,U,(st,it,ft,pt)=>Ze(g,H,st,it,ft,pt,0,v)),R(H,0,.28,(st,it)=>Te(p,H,st,it,0,e.base?.52:.28,0,.05,O(e.base||"#aaa69c"))),h&&Ze(g,H,0,H.l,U,n,.02,O(h)),at&&g.face([H(0,n),H(H.l,n),H(H.l/2,n+s)],O(h||a)),x?.some(st=>st.kind==="open")&&R(H,.02,n-.03,(st,it,ft,pt)=>Ze(p,H,st,it,ft,pt,-.07,j)),J){let[st,it,ft,pt]=u,_t=it/ft,ht=O("#c6c4bb"),ut=O("#5e4a40");Ze(g,H,st-.1,st+it+.1,pt,n,.03,v);for(let Mt=0;Mt<ft;Mt++)Ze(i.get("slats"),H,st+Mt*_t,st+(Mt+1)*_t,.05,pt,.04,ht);for(let Mt=0;Mt<=ft;Mt++)Te(p,H,st+Mt*_t-.06,st+Mt*_t+.06,0,pt,.03,.13,ut);Te(p,H,st-.1,st+it+.1,pt-.06,pt+.1,.03,.15,ut),Te(p,H,st-.3,st+it+.3,-.03,.05,0,1.5,O("#b8b1a2"))}for(let{kind:st,a:it,e:ft,low:pt,high:_t}of P.get(H)){let ht=O(st==="open"?"#6d6558":st==="door"?"#aeb0ab":"#8d8f8c");if(st==="glass"){Ze(p,H,it,ft,pt,_t,.03,O("#5b6466"));for(let ut=1;ut<Math.round((ft-it)/.9);ut++){let Mt=dt(it,ft,ut/Math.round((ft-it)/.9));Te(p,H,Mt-.025,Mt+.025,pt,_t,.03,.07,ht)}}if(st==="slide"){let ut=dt(pt,_t,.36);Ze(p,H,it,ft,pt,ut,.03,O("#8b8f90")),Ze(i.get("tarp"),H,it,ft,ut,_t,.03,O("#b9af93")),Te(p,H,(it+ft)/2-.035,(it+ft)/2+.035,pt,_t,.03,.08,ht),Te(p,H,it,ft,ut-.04,ut+.04,.03,.08,ht)}st==="door"&&(Ze(p,H,it,ft,pt,_t,.03,O("#c4c2b8")),Te(p,H,it,ft,dt(pt,_t,.5)-.03,dt(pt,_t,.5)+.03,.03,.07,ht));for(let ut of[it,ft])Te(p,H,ut-.04,ut+.04,pt,_t,0,.08,ht);Te(p,H,it-.04,ft+.04,_t-.03,_t+.05,0,.08,ht)}if(!u&&!x&&H.l>2.5)for(let st=0;st<Math.floor(H.l/3.2);st++){let it=(st+.5)*H.l/Math.floor(H.l/3.2),ft=!st&&et%2===0,pt=ft?.1:1;Ze(p,H,it-f,it+f,pt,2.05,.03,O("#444c50"));for(let _t of[-f,0,f])Te(p,H,it+_t-.03,it+_t+.03,pt,2.05,.03,.07,O("#b9b8b0"));for(let _t of[pt,2.05])Te(p,H,it-f,it+f,_t-.04,_t+.04,.03,.07,O("#b9b8b0"))}if(!at){let st=O(c);Te(p,H,-r,H.l+r,n-.16,n-.03,r-.02,r+.12,st);for(let it of[.06,H.l-.06])p.tube([H(it,n-.1,r),H(it,n-.35,.12),H(it,.1,.12)],[.05,.05,.05],st,6)}}),x?.some(H=>H.kind==="open"))for(let[H,et]of[[n-.04,"#3b342d"],[.03,"#6f665b"]])p.face([[-y,-M],[y,-M],[y,M],[-y,M]].map(([at,J])=>S(at*.99,J*.99,H)),O(et));let N=y+r,k=M+r,V=n+s*(1+r/M)-r*s/M,W=n-r*s/M,D=O(o),z=O(c);g.face([S(-N,-k,W),S(N,-k,W),S(N,0,V),S(-N,0,V)],D),g.face([S(N,k,W),S(-N,k,W),S(-N,0,V),S(N,0,V)],D);for(let H of[-1,1])for(let et of[-1,1])p.face([S(H*N,et*k,W-.1),S(H*N,0,V-.1),S(H*N,0,V+.02),S(H*N,et*k,W+.02)],z);if(!m)return p.tube([S(-N,0,V+.02),S(N,0,V+.02)],[.12,.12],D,6);let L=Math.min(m[0],M*.8),F=m[1],q=H=>V-s*H/M,G=.35;for(let H of[-1,1]){g.face([S(-N,H*(L+G),q(L+G)+F),S(N,H*(L+G),q(L+G)+F),S(N,0,V+F),S(-N,0,V+F)],D),p.face([S(-y,H*L,q(L)),S(y,H*L,q(L)),S(y,H*L,q(L)+F),S(-y,H*L,q(L)+F)],O("#5d574d"));for(let et of[-1,1])g.face([S(et*y,H*L,q(L)-.05),S(et*y,0,V-.05),S(et*y,0,V+F),S(et*y,H*L,q(L)+F)],O(h||a)),p.face([S(et*N,H*(L+G),q(L+G)+F-.1),S(et*N,0,V+F-.1),S(et*N,0,V+F+.02),S(et*N,H*(L+G),q(L+G)+F+.02)],z)}}function $2(i,t,{high:e=2.5,rise:n=1.4,over:s=.5,glaze:r="#4b2f28",face:a=90,wall:o="#d9d8d0",roof:h="#c9c6bd",trim:c="#5b4438"}){let l=hn(t),u=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([U,P])=>l.at(U*l.L/2,P*l.W/2)),f=u.map((U,P)=>rl(U,u[(P+1)%4],zn(u)>0)),d=[...f].sort((U,P)=>xr(U.to,a)-xr(P.to,a))[0],m=i.get("plain"),x=i.get("haze"),p=O("#33241e"),g=f.indexOf(d),_=Ne(77),y=f[(g+1)%4].l,M=e+n,v=U=>M-n*fe(U/y,-.3,1.3),b=i.get("siding");f.forEach((U,P)=>{let R=(P-g+4)%4,N=G=>R===0?M:R===2?e:v(R===1?G*1:U.l-G),k=R===0?[U.l*.17,U.l-.95]:null,V=Math.max(2,Math.round(U.l/.62)),W=U.l/V,D=G=>((R===1||R===3)&&xr(U.to,a)>80,N(G));for(let G=0;G<V;G++)for(let H=0;H<Math.max(D(G*W),D((G+1)*W));H+=.72){let et=G*W,at=et+W,J=(et+at)/2;if(k&&J>k[0]&&J<k[1]&&H<2||k&&J>k[1])continue;let j=st=>Math.min(H+.72,D(st));x.face([U(et,Math.min(H,D(et))),U(at,Math.min(H,D(at))),U(at,j(at)),U(et,j(et))],nt(r,"#77605c",_()*.5))}for(let G=0;G<=V;G++)Te(m,U,G*W-.02,G*W+.02,0,D(fe(G*W,0,U.l)),-.04,0,p);for(let G=.72;G<e;G+=.72)(!k||G>2)&&Te(m,U,0,U.l,G-.02,G+.02,-.04,0,p);if(Te(m,U,0,U.l,0,.1,0,.05,O("#a9a59a")),R===1||R===3){let G=R===1?U.l*.3:U.l*.42;Ze(m,U,G,G+1.1,.95,2.05,.02,O("#4d565b"));for(let H of[G,G+.55,G+1.1])Te(m,U,H-.025,H+.025,.92,2.08,.02,.06,p)}if(!k)return;let[z,L]=k,F=(L-z)/4,q=O("#3a2c26");Ze(m,U,z,L,.1,2.04,-.03,O("#262322"));for(let G=0;G<4;G++)Ze(x,U,z+G*F,z+(G+1)*F,.98,1.98,0,O("#5b5f5f")),Ze(m,U,z+G*F,z+(G+1)*F,.12,.94,.005,nt("#77776f","#5c5c56",_())),Te(m,U,z+G*F-.03,z+G*F+.03,.08,2.04,0,.05,q);Te(m,U,L-.03,L+.03,.08,2.04,0,.05,q);for(let G of[.08,.93,2.02])Te(m,U,z,L,G,G+.06,0,.05,q);Ze(b,U,L+.05,U.l,.1,M-.05,.01,O(o))});let S=U=>[Math.sin(d.to*Ls)*U,Math.cos(d.to*Ls)*U],w=(U,P,R)=>{let N=d(U,R),[k,V]=S(P);return B(N.x+k,N.y,N.z-V)},A=d.l,E=[[-.25,s],[A+.25,s],[A+.25,-y-.2],[-.25,-y-.2]],T=U=>v(-U);b.face(E.map(([U,P])=>w(U,P,T(P)+.12)),O(h)),m.face(E.map(([U,P])=>w(U,P,T(P)+.02)),O("#8d8a86")),E.forEach(([U,P],R)=>{let[N,k]=E[(R+1)%4];m.face([w(U,P,T(P)-.1),w(N,k,T(k)-.1),w(N,k,T(k)+.15),w(U,P,T(P)+.15)],O(c))}),m.face([[.05,-.05],[A-.05,-.05],[A-.05,-y+.05],[.05,-y+.05]].map(([U,P])=>w(U,P,.04)),O("#5a5048"));for(let[U,P,R,N,k]of[[A*.35,-y*.6,.5,1.25,"#8d8a84"],[A*.52,-y*.75,.35,1.6,"#9b3f36"],[A*.66,-y*.7,.45,1.1,"#b8b5ac"],[A*.2,-y*.5,.4,.8,"#6f6558"]])Ct(m,(W,D,z)=>w(U+W,P+D,z),-R,R,-.25,.25,.04,N,O(k))}function K2(i,t,e,n,s){let r=hn(e),a=n.across?{L:r.W,W:r.L,at:(R,N)=>r.at(N,-R)}:r,o=a.L/2,h=a.W/2,{film:c="clear",high:l=Math.min(3.5,1.5+h*.58),side:u=1.5,ends:f=[],lining:d=null,posts:m=!1,skirt:x=0,tape:p=null}=n,g=(R,N,k)=>{let[V,W]=a.at(R,N);return B(V,k,-W)},_=R=>{let N=fe(1-Math.abs(R)/h,0,1);return u+(l-u)*(.66*Math.pow(Math.sin(N*Math.PI/2),.62)+.34*N)},y=16,M=Array.from({length:y+1},(R,N)=>-h*Math.cos(N/y*Math.PI)),v=t.get("steel"),b=O("#aab0b1"),S=Math.max(2,Math.round(a.L/.9)),w=a.L/S,A=Ne(Math.round(a.L*31+a.W*7)),E=(R,N)=>{let k=Et(.42,.78,Ba(R*.5+9,N*1.4+3))*.75;return c==="white"?nt("#e8e9e8","#8b8c84",k):c==="shade"?nt("#33363b","#24272b",k):nt("#ffffff","#d5d6c8",k)},T=(R,N,k)=>{let V=R.c.length;R.face(N,k[0]),k.forEach((W,D)=>{R.c[V+D*3]=W.r,R.c[V+D*3+1]=W.g,R.c[V+D*3+2]=W.b})},U=t.get(c==="white"?"tarp":c==="shade"?"plain":"clear"),P=t.get(c==="white"?"tarp":"haze");for(let R=0;R<S;R++){let N=-o+R*w,k=N+w;for(let V=0;V<y;V++){let W=M[V],D=M[V+1];T(U,[g(N,W,_(W)),g(k,W,_(W)),g(k,D,_(D)),g(N,D,_(D))],[[N,W],[k,W],[k,D],[N,D]].map(([z,L])=>E(z+L*.3,_(L))))}for(let V of[-1,1])P.face([g(N,V*h,x),g(k,V*h,x),g(k,V*h,u),g(N,V*h,u)],c==="white"?nt("#e8e9e8","#bfc0b8",Et(.4,.8,Ba(N*.4+20,V*2+7))*.6):nt("#f3f3ea","#cfcdba",A()*.8)),c==="shade"&&U.face([g(N,V*(h+.02),u-.35),g(k,V*(h+.02),u-.35),g(k,V*h,u),g(N,V*h,u)],E(N,u)),d&&t.get("plain").face([g(N,V*(h-.07),0),g(k,V*(h-.07),0),g(k,V*(h-.07),u),g(N,V*(h-.07),u)],O(d))}for(let R=0;R<=S;R++){let N=-o+R*w;v.tube([g(N,-h+.03,0),...M.filter((k,V)=>V%2===0).map(k=>g(N,k*.99,_(k)-.03)),g(N,h-.03,0)],()=>.019,b,4)}for(let R of[-.98,-.6,0,.6,.98])v.tube([g(-o,R*h,_(R*h)-.05),g(o,R*h,_(R*h)-.05)],[.017,.017],b,4);if(m)for(let R=-o+.25;R<o;R+=Math.max(2.6,a.L/6))t.get("plain").tube([g(R,.05,0),g(R,.05,l-.05)],[.065,.055],O("#796d64"),5);for(let R of[-1,1]){let[N,k]=a.at(R*o,0),[V,W]=a.at(0,0),D=(Math.atan2(N-V,k-W)/Ls+360)%360,z=f.find(j=>xr(j.to,D)<60),L=R>0?1:-1,F=z?.gap&&z.gap.map(j=>j*h*L).sort((j,st)=>j-st),q=z?.high??2.3,G=F&&F[0]<=-h&&F[1]>=h&&q>l,H=(j,st,it=0)=>g(R*(o+it),j,st);if(G)continue;let et=[...M,...F||[]].filter(j=>Math.abs(j)<=h).sort((j,st)=>j-st),at=t.get((z?.film??c)==="white"?"tarp":"haze"),J=()=>c==="white"?nt("#ebecea","#c9cac4",A()*.6):nt("#f1f2ea","#c9cabb",A());et.slice(1).forEach((j,st)=>{let it=et[st];if(j-it<1e-4)return;let ft=F&&(it+j)/2>F[0]&&(it+j)/2<F[1],pt=ft?q:0;(_(it)>pt||_(j)>pt)&&at.face([H(it,Math.min(pt,_(it))),H(j,Math.min(pt,_(j))),H(j,_(j)),H(it,_(it))],J())});for(let j of[.75,1.5,2.25])if(j<l-.2){let st=j<u?h:h*Math.sqrt(fe(1-(j-u)/(l-u),0,1))*.98;for(let[it,ft]of F&&j<q?[[-st,F[0]],[F[1],st]]:[[-st,st]])ft-it>.1&&v.tube([H(it,j,.02),H(ft,j,.02)],[.015,.015],b,4)}for(let j of F||[-h*.45,0,h*.45])Math.abs(j)<h*.98&&v.tube([H(j,0,.02),H(j,_(j)-.03,.02)],[.022,.022],b,5);if(F&&v.tube([H(F[0],q,.02),H(F[1],q,.02)],[.022,.022],b,5),p&&t.get("plain").tube(M.map(j=>H(j,_(j)+.01,.02)),()=>.017,O(p),4),z?.door){let j=z.door>0?F[L>0?1:0]:F[L>0?0:1],st=Math.min(1.7,F[1]-F[0]),it=(z.door>0?1:-1)*L,ft=j+it*st*.35,pt=(_t,ht)=>{let ut=_t*st*.93;return H(dt(j,ft,_t),ht,.05+ut)};at.face([pt(0,.05),pt(1,.05),pt(1,q),pt(0,q)],J());for(let[_t,ht]of[[[0,.05],[1,.05]],[[0,q],[1,q]],[[0,.05],[0,q]],[[1,.05],[1,q]],[[.5,.05],[.5,q]],[[0,q/2],[1,q/2]]])v.tube([pt(..._t),pt(...ht)],[.02,.02],b,4)}}n.floor!==!1&&i.add(_n(e,-.012,s.soil(0,"#dcc8ae"),.4))}function al(i,t,e,n,s){Wd(s);let r=new sl;e==="house"?K2(i,r,t,n,s):n.glaze?$2(r,t,n):e==="shed"?J2(r,t,n):X2(r,t,n),r.put(i,s,e==="house"?1:0)}function Kh(i=1){let t=new xe,e=Ne(5);for(let n=0;n<i;n++){let s=i>1?n*2.4+e()*.5:Math.PI/2,r=i>1?.1+e()*.42:.02,a=i>1?.52+e()*.34:1,o=i>1?(e()-.5)*1.15:0,h=i>1?(e()-.5)*1.15:0,c=new gt(1,1,1).multiplyScalar(i>1?.78+e()*.34:1),l=Math.cos(s),u=Math.sin(s),f=[[0,0],[.21,.45],[0,1],[-.21,.45]].map(([d,m],x)=>t.vertex(B(o+(l*m-u*d)*a,(x===2?r*.7:x?r*.75:0)*a,h+(u*m+l*d)*a),B(l*.35-u*d*.8,1,u*.35+l*d*.8).normalize(),0,0,x?c:c.clone().multiplyScalar(.7)));t.i.push(f[0],f[1],f[2],f[0],f[2],f[3])}return t.done()}var Fa=(i,t,e,n,s,r,a,o,h)=>{let c=i.p.length/3,l=9,u=6,f=h()*9;for(let d=0;d<=u;d++)for(let m=0;m<=l;m++){let x=d/u*Math.PI,p=m/l*xt,g=.86+.16*Math.sin(p*3+f)*Math.sin(x*2)+.08*Math.sin(p*5+f*2),_=B(Math.sin(x)*Math.cos(p),Math.cos(x),Math.sin(x)*Math.sin(p));i.vertex(B(t+_.x*s*g,e+_.y*r*g,n+_.z*a*g),_,0,0,o.clone().multiplyScalar(.72+.36*Math.max(0,_.y)))}for(let d=0;d<u;d++)for(let m=0;m<l;m++){let x=c+d*(l+1)+m,p=x+l+1;i.i.push(x,x+1,p,p,x+1,p+1)}},jh=class{constructor(t,e,n){let s=Kh(),r=Kh(8),a=Kh(4),o=(h,c)=>new Ve(t,h,e.grass,c);Object.assign(this,{kit:e,month:n,pile:new Map,scene:t,near:o(r,{to:10}),far:o(a,{from:10,to:110}),needle:o(e.tuft,{to:9}),brush:o(e.tuft,{from:9,to:110}),dot:o(s,{to:30}),straw:o(e.weedFar,{to:45})})}at(t,e){let n=Math.round(t/40)+","+Math.round(e/40),s=this.pile.get(n);return s||this.pile.set(n,s=new sl),s}crown(t,e,n,s,r,a,o,h,{lo:c,hi:l,size:u=.11,many:f=46,needle:d=!1,dark:m,few:x=3}){Fa(t,e,n,s,r*.8,a*.8,o*.8,O(m||c).clone().multiplyScalar(.6),h);let p=1.35*4*Math.PI*Math.pow((Math.pow(r*a,1.6)+Math.pow(r*o,1.6)+Math.pow(a*o,1.6))/3,1/1.6),g=Math.round(p*f);for(let _=0;_<g;_++){let y=1-2*h(),M=h()*xt,v=Math.sqrt(1-y*y),b=.76+h()*h()*.3,S=[e+v*Math.cos(M)*r*b,n+y*a*b,s+v*Math.sin(M)*o*b];if(S[1]<.02)continue;let w=nt(c,l,fe(.4+y*.35+(h()-.5)*.8,0,1)),A=Math.acos(y),E=u*(.7+h()*.6);if(d){let T=we(...S,(1-y)*.8*Math.sin(M),0,-(1-y)*.8*Math.cos(M),E,E);this.needle.add(T,w),_%4===0&&this.brush.add(we(...S,(1-y)*.6*Math.sin(M),0,-(1-y)*.6*Math.cos(M),E*2.4,E*1.7),w)}else{let T=we(...S,A*.85+(h()-.5)*.8,Math.PI/2-M+(h()-.5)*.8,(h()-.5)*.8,E*1.05);this.near.add(T,w),_%x===0&&this.far.add(we(...S,A*.85+(h()-.5)*.6,Math.PI/2-M,(h()-.5)*.6,E*(x>3?3.2:2.3)),w)}}}specks(t,e,n,s,r,a,o,h,c,l,u=-1){for(let f=0;f<o;f++){let d=dt(u,1,l()),m=l()*xt,x=Math.sqrt(1-d*d),p=nt(...c,l());for(let g=0;g<3;g++)this.dot.add(we(t+x*Math.cos(m)*s*1.02,e+d*r*1.02,n+x*Math.sin(m)*a*1.02,g*2.1,l()*xt,g,h),p)}}bare(t,e,n,s,r,{colour:a="#6a5d52",depth:o=4,wide:h=1,leaves:c=null}){let l=O(a),u=[],f=(d,m,x,p,g)=>{let _=[d],y=g>2?4:3,M=d,v=m.clone();for(let S=0;S<y;S++)v=v.clone().add(B((r()-.5)*.55,(r()-.25)*.3,(r()-.5)*.55)).normalize(),M=M.clone().addScaledVector(v,x/y),_.push(M);if(t.tube(_,S=>p*(1-.42*S),l.clone().multiplyScalar(.85+r()*.35),g>2?6:g>1?4:3),!g){for(let S=0;S<3;S++){let w=v.clone().multiplyScalar(.7).add(B((r()-.5)*1.5,(r()-.15)*.8,(r()-.5)*1.5)).normalize(),A=x*(.7+r()*.8),E=_[1+S%y].clone();t.tube([E,E.clone().addScaledVector(w,A*.55).add(B((r()-.5)*A*.15,0,(r()-.5)*A*.15)),E.clone().addScaledVector(w,A)],[p*.55,p*.4,p*.2],l,3)}u.push(M);return}let b=g===o?3+Math.floor(r()*2):2+Math.floor(r()*2.4);for(let S=0;S<b;S++){let w=(S+r()*.6)/b*xt,A=g===o?.95*h:.75,E=v.clone().multiplyScalar(1-A*.45).add(B(Math.cos(w)*A,.18,Math.sin(w)*A)).normalize();f(_[S%2&&g<o?y-1:y],E,x*(.62+r()*.22),p*.56,g-1)}};if(f(B(e,-.05,n),B((r()-.5)*.3,1,(r()-.5)*.3),s*.34,s*.032,o),c)for(let d of u)for(let m=0;m<9;m++){let x=[d.x+(r()-.5)*.5,d.y+(r()-.5)*.4,d.z+(r()-.5)*.5],p=nt(...c,r());this.near.add(we(...x,r()*2-1,r()*xt,r()-.5,.13+r()*.06),p),m%3===0&&this.far.add(we(...x,r()*2-1,r()*xt,r()-.5,.3),p)}return u}done(){for(let t of this.pile.values())t.put(this.scene,this.kit);return[this.near,this.far,this.needle,this.brush,this.dot,this.straw].map(t=>t.ready())}},Ct=(i,t,e,n,s,r,a,o,h,c=1)=>{let l=(u,f,d)=>t(u,f,d);i.face([l(e,s,a),l(n,s,a),l(n,s,o),l(e,s,o)],h,c),i.face([l(n,r,a),l(e,r,a),l(e,r,o),l(n,r,o)],h,c),i.face([l(n,s,a),l(n,r,a),l(n,r,o),l(n,s,o)],h,c),i.face([l(e,r,a),l(e,s,a),l(e,s,o),l(e,r,o)],h,c),i.face([l(e,s,o),l(n,s,o),l(n,r,o),l(e,r,o)],h,c)},cs=(i,t,e,n,s,r,a,o=14)=>i.face(Array.from({length:o},(h,c)=>t(e+Math.cos(c/o*xt)*r,n+Math.sin(c/o*xt)*r,s)),a),Oa=(i,t,e,n,s,r,a,o,h=o,c=a)=>{i.tube([t(e,n,s),t(e,n,r)],[a,c],o,14),cs(i,t,e,n,r,c,h)},Wi=(i,t,e,n,s,r,a,o)=>{let h=(l,u,f)=>t(e+u,n+Math.cos(l)*f,s+Math.sin(l)*f);for(let l=0;l<16;l++){let u=l/16*xt,f=(l+1)/16*xt;i.face([h(u,-r,s),h(f,-r,s),h(f,r,s),h(u,r,s)],a);for(let d of[-r,r])i.face([h(u,d,s*.55),h(f,d,s*.55),h(f,d,s),h(u,d,s)],a),i.face([t(e+d,n,s),h(u,d,s*.55),h(f,d,s*.55)],o)}};function Xd(i,t,e,n=.31){for(let s=0;s<4;s++){let r=.03+s*n/4;for(let[a,o,h,c]of[[-.26,.26,-.18,-.165],[-.26,.26,.165,.18],[-.26,-.245,-.18,.18],[.245,.26,-.18,.18]])Ct(i,t,a,o,h,c,r,r+n/4-.022,e)}for(let s of[-.26,-.02,.24])for(let r of[-.18,.16])Ct(i,t,s,s+.02,r,r+.02,0,n,e);Ct(i,t,-.26,.26,-.18,.18,0,.03,e.clone().multiplyScalar(.62))}var Vd=()=>O("#3a3c3f"),Qh=(i,t,e,n,s)=>{let r=(a,[o,h])=>t(a*n(h),o,h);for(let a of[-1,1])ai(i,(o,h,c)=>r(o,[h,c]),e.map(([o,h])=>[a,o,h]),s);e.forEach((a,o)=>{let h=e[(o+1)%e.length];i.face([r(-1,a),r(1,a),r(1,h),r(-1,h)],s)})},ai=(i,t,e,n)=>{let s=e.map(r=>t(...r));i.face(s,n),i.face(s.reverse(),n)};function Gd(i,t,e,{color:n,long:s,wide:r,floor:a,wheels:o,body:h,cabin:c,roof:l,rear:u,side:f,posts:d,lamp:m,band:x,glow:p}){let g=e(0,0,0),_=i.at(g.x,-g.z).get("steel"),y=O(n),M=O("#1a2025"),v=O("#1b1c1e"),b=r/2,S=c[0][1],w=Math.max(...c.map(W=>W[1])),A=W=>W>S?dt(b*.965,l,(W-S)/(w-S)):W<.55?b*dt(.93,1,(W-a)/(.55-a)):b*dt(1,.965,(W-.55)/(S-.55));Qh(_,e,h,A,y),Qh(_,e,c,A,y),Ct(t,e,-b*.8,b*.8,-s/2+.25,s/2-.3,a-.06,a+.1,v);let[E,T]=c,U=(W,D)=>{let z=dt(E[0],T[0],W),L=dt(E[1],T[1],W);return[D*A(L)*.86,z-.012,L+.004]};ai(_,e,[U(u[0],-1),U(u[0],1),U(u[1],1),U(u[1],-1)],M);for(let W of[-1,1]){ai(_,e,f.map(([D,z])=>[W*(A(z)+.008),D,z]),M);for(let D of d)ai(_,e,[[W*(A(S+.06)+.013),D-.035,S+.06],[W*(A(S+.06)+.013),D+.035,S+.06],[W*(A(w-.18)+.013),D+.035,w-.18],[W*(A(w-.18)+.013),D-.035,w-.18]],y)}let P=c.at(-1),R=c.at(-2),N=(W,D)=>{let z=dt(P[0],R[0],W),L=dt(P[1],R[1],W);return[D*A(L)*.88,z+.012,L+.004]};ai(_,e,[N(.08,-1),N(.08,1),N(.9,1),N(.9,-1)],M);let k=Math.min(...h.map(W=>W[0])),V=k+.03;Ct(t,e,-b*.6,b*.6,k-.012,V,dt(...m,.35),dt(...m,.72),O(x));for(let W of[-1,1])Ct(t,e,W*b*.8-.12,W*b*.8+.12,k-.03,V+.1,m[0],m[1],O(p)),Ct(t,e,W*b*.8-.05,W*b*.8+.05,k-.036,V,m[0]+.02,m[0]+.1,O("#e9e4da"));Ct(t,e,-b*.6,b*.6,k-.016,V,dt(...m,.72),dt(...m,.72)+.02,O("#b9bcbd")),Ct(t,e,-.165,.165,k-.022,V,m[0]-.17,m[0]-.01,O("#e6e6e0")),Ct(_,e,-b*.92,b*.92,k-.05,k+.1,.3,.5,y),Ct(t,e,-b*.6,b*.6,k-.03,k+.05,.24,.31,v);for(let W of[-1,1])Ct(_,e,W*(b+.1)-.07,W*(b+.1)+.07,P[0]-.42,P[0]-.26,S+.02,S+.16,y);for(let W of[-1,1])for(let D of o.slice(0,2)){let z=o[2];Wi(t,e,W*(b-.1),D,z,.105,v,O("#85888a")),t.face(Array.from({length:14},(L,F)=>e(W*(b+.002),D+Math.cos(F/13*Math.PI)*(z+.05),z+Math.sin(F/13*Math.PI)*(z+.05))),v)}}var qd={lamp(i,t,e){let n=O("#6f463b"),s=O("#4d4540");Oa(t,e,0,0,0,.12,.24,O("#9c988e")),t.tube([e(0,0,0),e(0,0,2.6),e(.02,.02,4.3)],[.078,.072,.066],s,8),t.tube([e(.02,.02,4.2),e(.03,.02,5.5),e(.03,.1,6.05),e(.03,.38,6.42),e(.03,.85,6.6),e(.03,1.34,6.58)],[.052,.048,.046,.044,.042,.042],n,8),Ct(t,e,-.05,.09,-.1,.02,4.25,4.55,O("#5a5654")),t.tube([e(.03,1.27,6.63),e(.03,1.3,6.51),e(.03,1.31,6.43)],[.05,.1,.06],O("#8f8a80"),9),t.tube([e(.03,1.31,6.45),e(.03,1.31,6.35),e(.03,1.31,6.21),e(.03,1.31,6.15)],[.035,.065,.055,.01],O("#efeee6"),9)},tower(i,t,e,{size:n=1}){let s=O("#c4463a"),r=O("#e9e6e2"),a=60*n;for(let o=0;o<10;o++){let h=o*a/10,c=h+a/10,l=dt(5,1.7,o/10)*n,u=dt(5,1.7,(o+1)/10)*n,f=o%2?r:s;for(let d=0;d<4;d++){let[m,x]=[[1,1],[1,-1],[-1,-1],[-1,1]][d],[p,g]=[[1,-1],[-1,-1],[-1,1],[1,1]][d];t.tube([e(m*l,x*l,h),e(m*u,x*u,c)],[.24,.24],f,4),t.tube([e(m*l,x*l,h),e(p*u,g*u,c)],[.13,.13],f,3),t.tube([e(m*u,x*u,c),e(p*u,g*u,c)],[.14,.14],f,3)}}for(let[o,h]of[[.7,s],[.78,r],[.86,s]])Oa(t,e,0,0,a*o,a*o+.5,4.6*n,h),t.tube([e(0,0,a*o+.5),e(0,0,a*o+2)],[4.6*n,4.6*n],h,12);t.tube([e(0,0,a),e(0,0,a*1.12)],[.3,.12],s,5)},tractor(i,t,e){let n=O("#b32a24"),s=O("#2a2b2d"),r=O("#c8bfae"),a=O("#6f6b63");for(let o of[-1,1])Wi(t,e,o*.72,-.95,.66,.17,s,r),Wi(t,e,o*.62,1.05,.42,.13,s,r),Ct(t,e,o*.72-.2,o*.72+.2,-1.5,-.35,1.32,1.42,n);Ct(t,e,-.33,.33,.1,1.75,.62,1.28,n),Ct(t,e,-.3,.3,1.75,1.8,.7,1.2,s);for(let o of[-.2,.2])Ct(t,e,o-.09,o+.09,1.8,1.83,.98,1.12,O("#f3f0dd"));Ct(t,e,-.4,.4,-1.35,.1,.55,.95,s),Ct(t,e,-.25,.25,-1,-.45,.95,1.1,s),Ct(t,e,-.25,.25,-1.1,-1,1.05,1.55,s);for(let o of[-.55,.55])for(let h of[-1.35,-.15])t.tube([e(o,h,1.35),e(o,h,2.25)],[.035,.035],s,5);Ct(t,e,-.68,.68,-1.6,.15,2.25,2.33,O("#34373a"));for(let o of[-.52,.52])t.tube([e(o,-.1,1.25),e(o,1.5,1.45),e(o,2.2,.55),e(o,2.5,.35)],[.07,.07,.07,.06],n,5);t.face([e(-.9,2.45,.08),e(.9,2.45,.08),e(.9,2.55,.72),e(-.9,2.55,.72)],a),t.face([e(-.9,2.45,.08),e(.9,2.45,.08),e(.9,3.05,.04),e(-.9,3.05,.04)],a);for(let o of[-.9,.9])t.face([e(o,2.45,.08),e(o,3.05,.04),e(o,2.55,.72)],a)},tank(i,t,e,{color:n="#d9c04c"}){let s=O(n),r=12,a=(h,c)=>Array.from({length:r},(l,u)=>{let f=u/r*xt,d=m=>Math.sign(m)*Math.pow(Math.abs(m),.55);return e(d(Math.cos(f))*.42*c,h,.46+d(Math.sin(f))*.44*c)}),o=[[-.62,.82],[-.56,1],[-.22,1],[-.18,.93],[-.12,1],[.12,1],[.18,.93],[.22,1],[.56,1],[.62,.82]].map(h=>a(...h));o.slice(1).forEach((h,c)=>h.forEach((l,u)=>t.face([o[c][u],o[c][(u+1)%r],h[(u+1)%r],l],s))),t.face(o[0],s),t.face(o.at(-1),s),Oa(t,e,0,.1,.88,.97,.14,O("#2b2c2e"))},tub(i,t,e,{color:n="#b9d6da"}){let s=O(n),r=O("#7c4a33"),a=O("#dfeeee");Ct(t,e,-.52,.52,-.36,-.34,.06,.6,s),Ct(t,e,-.52,.52,.34,.36,.06,.6,s),Ct(t,e,-.52,-.5,-.36,.36,.06,.6,s),Ct(t,e,.5,.52,-.36,.36,.06,.6,s),Ct(t,e,-.5,.5,-.34,.34,.05,.16,a);for(let[o,h,c,l]of[[-.56,.56,-.4,-.32],[-.56,.56,.32,.4],[-.56,-.48,-.4,.4],[.48,.56,-.4,.4]])Ct(t,e,o,h,c,l,.6,.65,a);for(let o of[-.365,.365])t.face([e(-.1,o,.08),e(.5,o,.08),e(.5,o,.52),e(.12,o,.4),e(-.05,o,.22)],r)},well(i,t,e,{size:n=1,high:s=.86}){let r=(o,h,c)=>e(o*n,h*n,c/.86*s),a=O("#8d8576");t.tube([r(0,0,0),r(0,0,.86)],[.76*n,.76*n],a,20),t.tube([r(0,0,.86),r(0,0,.5)],[.66*n,.66*n],O("#6d675c"),20);for(let o=0;o<20;o++){let h=o/20*xt,c=(o+1)/20*xt,l=(u,f)=>r(Math.cos(u)*f,Math.sin(u)*f,.86);t.face([l(h,.66),l(c,.66),l(c,.76),l(h,.76)],O("#a39b8b"))}cs(t,r,0,0,.55,.68,O("#4b463d"),20)},hose(i,t,e,{size:n=1,color:s=null},r){let a=(l,u,f)=>e(l*n,u*n,f*n),o=.016*(n>1?1.4:1),h=s||"#8a8577",c=s||"#6b7880";for(let l=0;l<7;l++){let u=.36+r()*.34,f=(r()-.5)*.25,d=(r()-.5)*.25;t.tube(Array.from({length:19},(m,x)=>{let p=x/18*xt;return a(f+Math.cos(p)*u,d+Math.sin(p)*u*.72,.03+l*.018+.012*Math.sin(p*3+l))}),()=>o,nt(h,c,r()),5)}t.tube(Array.from({length:12},(l,u)=>a(.6+u*.17,.2+.22*Math.sin(u*.8),.03)),()=>o,O(h),5)},reel(i,t,e){let n=O("#dcdad1"),s=O("#3b3f42");for(let r of[-.17,.17]){for(let a=0;a<16;a++){let o=a/16*xt,h=(a+1)/16*xt,c=(l,u)=>e(r,Math.cos(l)*u,.38+Math.sin(l)*u);t.face([c(o,.22),c(h,.22),c(h,.3),c(o,.3)],n)}t.tube([e(r,-.28,.02),e(r,0,.38),e(r,.28,.02)],[.022,.022,.022],n,5)}t.tube([e(-.16,0,.38),e(.16,0,.38)],[.24,.24],s,14)},tap(i,t,e){Ct(t,e,-.07,.07,-.07,.07,0,.95,O("#e3dfd2")),t.tube([e(0,.06,.82),e(0,.18,.82),e(0,.2,.74)],[.018,.018,.018],O("#b9a25a"),5),Ct(t,e,-.35,.35,.15,.65,0,.08,O("#a9a397"))},crate(i,t,e,{color:n="#e3961f",n:s=1},r){for(let a=0;a<s;a++){let o=a?(r()-.5)*.05:0;Xd(t,(h,c,l)=>e(h+o,c,l+a*.31),a%3===2?nt(n,"#8d7a3a",.25):O(n))}},bin(i,t,e,{color:n="#cfcdbb",size:s=1}){let r=O(n),a=s;t.tube([e(0,0,0),e(0,0,.72*a)],[.24*a,.31*a],r,12),cs(t,e,0,0,.66*a,.29*a,O("#4d4a43"),12)},compost(i,t,e){let n=O("#5f9f90");t.tube([e(0,0,0),e(0,0,.55),e(0,0,.8)],[.46,.38,.31],n,14),Oa(t,e,0,0,.8,.88,.33,n)},pallet(i,t,e,{color:n="#2f62ad"}){let s=O(n);for(let r=0;r<6;r++)Ct(t,e,-.55+r*.19,-.55+r*.19+.15,-.55,.55,.1,.14,s);for(let r of[-.52,-.06,.4])Ct(t,e,-.55,.55,r,r+.12,0,.1,s)},bricks(i,t,e,{long:n=4},s){let r=Math.max(1,Math.round(n/.42));for(let a=0;a<r;a++)for(let o of a%3===2?[0]:[-.16,.16]){let h=-n/2+(a+.5)*n/r,c=2+Math.floor(s()*4);for(let l=0;l<c;l++){let u=(s()-.5)*.05;Ct(t,e,o-.15+u,o+.15+u,h-.19,h+.19,l*.062,l*.062+.056,nt("#7d7e7c","#a3a39f",s()))}}},canes(i,t,e,{long:n=2.2,color:s="#3f9a72",n:r=12,tall:a=0},o){for(let h=0;h<r;h++){let c=(o()-.5)*.35,l=(o()-.5)*.35;t.tube(a?[e(c-.1,0,0),e(l*2.2+.25,.2,a)]:[e(c,-n/2,.03+o()*.08),e(l,n/2,.03+o()*.08)],[.011,.011],O(s),4)}},logs(i,t,e,{long:n=2.6},s){for(let r=0;r<26;r++){let a=.1+Math.floor(r/7)*.17,o=(r%7-3)*.2+(s()-.5)*.1,h=(s()-.5)*.6;t.tube([e(o*n/1.6,-.55+h*.4,a),e(o*n/1.6+(s()-.5)*.5,.55+h*.4,a+(s()-.5)*.16)],[.07+s()*.05,.05+s()*.05],nt("#4c4238","#7b6c5c",s()),6)}for(let r=0;r<60;r++){let a=e((s()-.5)*n,(s()-.5)*1.1+.5,.35+s()*.35);i.straw.add(we(a.x,a.y,a.z,(s()-.5)*2,s()*xt,(s()-.5)*2,.55+s()*.4),nt("#7b7163","#a39a88",s()))}},heap(i,t,e,{long:n=1.6},s){for(let r=0;r<34;r++){let a=s()*xt,o=.5+s()*.8,h=(s()-.5)*n,c=(s()-.5)*n*.6,l=.05+s()*.45;t.tube([e(h-Math.cos(a)*o/2,c-Math.sin(a)*o/2,l*.5),e(h,c,l+.05),e(h+Math.cos(a)*o/2,c+Math.sin(a)*o/2,l*.6)],[.018,.014,.006],nt("#6b5442","#957a60",s()),4)}},cover(i,t,e){let n=O("#a9bcc0"),s=O("#80563f");t.face([e(-.85,-.6,.08),e(.85,-.6,.08),e(.72,-.5,.72),e(-.72,-.5,.72)],n),t.face([e(.85,.6,.08),e(-.85,.6,.08),e(-.72,.5,.72),e(.72,.5,.72)],n);for(let r of[-1,1])t.face([e(r*.85,-.6,.08),e(r*.85,.6,.08),e(r*.72,.5,.72),e(r*.72,-.5,.72)],n);Ct(t,e,-.95,.95,-.68,.68,0,.08,O("#c0c8c6"));for(let r of[-1,1])t.face([e(-1,r*.68,.72),e(1,r*.68,.72),e(1,0,.92),e(-1,0,.92)],s)},trays(i,t,e,{n=12,color:s="#2f3133"}){for(let r=0;r<n;r++)Ct(t,e,-.31,.31,-.16,.16,r*.055,r*.055+.045,O(s))},seedlings(i,t,e,{long:n=2.4},s){Ct(t,e,-.35,.35,-n/2,n/2,.02,.08,O("#3a3b3c"));for(let r=0;r<n*70;r++){let a=e((s()-.5)*.62,(s()-.5)*n,.08);i.dot.add(we(a.x,a.y+.05,a.z,-1+s()*2,s()*xt,s(),.07+s()*.04),nt("#4d8a3a","#8dbb5a",s()))}},boards(i,t,e,n,s){for(let r=0;r<5;r++){let a=-.5+r*.16;t.face([e(a,-.75,0),e(a,.75,0),e(a-.45,.75,1.75+s()*.15),e(a-.45,-.75,1.75)],nt("#64584f","#8f8073",s()))}},shelf(i,t,e,{long:n=2},s){let r=O("#cfd0c8");for(let a of[-.4,.4])for(let o of[-n/2,0,n/2])t.tube([e(a,o,0),e(a,o,1.45)],[.022,.022],r,5);for(let a=0;a<5;a++)for(let o of[-.4,.4])t.tube([e(o,-n/2,.2+a*.29),e(o,n/2,.2+a*.29)],[.018,.018],r,4)},bench(i,t,e,{long:n=2.2},s){Ct(t,e,-.6,.6,-n/2,n/2,.62,.7,O("#36506e"));for(let r of[-.5,.5])for(let a of[-n/2+.1,n/2-.1])Ct(t,e,r-.04,r+.04,a-.04,a+.04,0,.62,O("#3b3f42"));for(let r=0;r<9;r++){let a=(s()-.5)*.8,o=(s()-.5)*(n-.4),h=.12+s()*.14;Ct(t,e,a-h,a+h,o-h,o+h,.7,.8+s()*.35,nt("#9a8464","#d8cfb8",s()))}},barrow(i,t,e){let n=O("#4b5a6e");t.face([e(-.3,-.45,.55),e(.3,-.45,.55),e(.24,.3,.35),e(-.24,.3,.35)],n);for(let s of[-1,1])t.face([e(s*.3,-.45,.55),e(s*.24,.3,.35),e(s*.36,.45,.68),e(s*.4,-.5,.75)],n);t.face([e(-.24,.3,.35),e(.24,.3,.35),e(.36,.45,.68),e(-.36,.45,.68)],n);for(let s of[-.25,.25])t.tube([e(s,-1,.62),e(s,-.3,.42),e(s*.4,.55,.2)],[.018,.018,.018],O("#4f6fa0"),5);Wi(t,e,0,.6,.19,.04,O("#2a2b2d"),O("#9a9a94"))},pot(i,t,e,{color:n="#d8577e",size:s=1,tall:r=0},a){let o=s;t.tube([e(0,0,.28*o),e(0,0,.62*o)],[.17*o,.23*o],O(n),12),cs(t,e,0,0,.58*o,.21*o,O("#4a3d33"),12);for(let c=0;c<4;c++){let l=c/4*xt;t.tube([e(Math.cos(l)*.17*o,Math.sin(l)*.17*o,.34*o),e(Math.cos(l)*.2*o,Math.sin(l)*.2*o,0)],[.008,.008],O("#35383a"),3)}if(r){for(let c=0;c<7;c++){let l=c*2.4,u=(.12+.3*a())*r,f=[0,.35,.7,1].map(d=>e(Math.cos(l)*u*Math.pow(d,1.2),Math.sin(l)*u*Math.pow(d,1.2),.56*o+r*d*(.62+.38*(c*.37%1))));t.tube(f,[.012,.01,.007,.004],O("#5f6048"),4);for(let d=0;d<13;d++){let m=.25+.75*a(),x=f[0].clone().lerp(f[3],m),p=[x.x+(a()-.5)*.17,x.y+(a()-.5)*.12,x.z+(a()-.5)*.17],g=nt("#4a5f3c","#8f9c62",a());i.near.add(we(...p,a()*2-1,a()*xt,a()-.5,.075+a()*.04),g),d%3===0&&i.far.add(we(...p,a()*2-1,a()*xt,a()-.5,.17),g)}}return}let h=e(0,0,1.05*o);t.tube([e(0,0,.55*o),h],[.018,.012],O("#5d5140"),5),i.crown(t,h.x,h.y,h.z,.32*o,.34*o,.32*o,a,{lo:"#566b42",hi:"#98a566",size:.1,many:60,dark:"#455637"})},net(i,t,e,{long:n=2,color:s="#2a66b0"},r){for(let a=0;a<10;a++){let o=(r()-.5)*n;t.tube([e(o-.4,(r()-.5)*.6,.05),e(o,(r()-.5)*.5,.14+r()*.12),e(o+.4,(r()-.5)*.6,.05)],[.03,.08,.03],nt(s,"#e8ecec",r()*.5),5)}},sheet(i,t,e,{long:n=1.6,color:s="#eceae4"},r){let h=r()*9,c=(l,u)=>{let f=l/9-.5,d=u/6-.5,m=1-Math.pow(Math.max(Math.abs(f),Math.abs(d))*2,3);return e(f*n*(1+.15*Math.sin(u*2+h)),d*n*.6*(1+.2*Math.sin(l*1.7+h)),.015+m*(.1+.12*Math.abs(Math.sin(l*2.3+h)*Math.cos(u*1.9+h))))};for(let l=0;l<9;l++)for(let u=0;u<6;u++)t.face([c(l,u),c(l+1,u),c(l+1,u+1),c(l,u+1)],nt(s,"#8f9088",r()*.4))},panel(i,t,e,{long:n=1,high:s=1.9,color:r="#3f8088"},a){for(let o=0;o<5;o++){let h=-n/2+o*n/5;t.face([e(h,0,.03),e(h+n/5,0,.03),e(h+n/5,.03*(o%2),s-.05*a()),e(h,.03*((o+1)%2),s-.05*a())],nt(r,"#26494e",a()*.35))}},ladder(i,t,e,{long:n=2.6,tall:s=0}){let r=O("#b9bcb8");for(let o of[-.24,.24]){let h=(c,l=0)=>s?e(o,c*n*.35,.04+c*s+l):e(o,-n/2+c*n,.12+l);t.tube([h(0),h(1)],[.028,.028],r,4)}let a=Math.round(n/.3);for(let o=1;o<a;o++){let h=o/a;t.tube(s?[e(-.24,h*n*.35,.04+h*s),e(.24,h*n*.35,.04+h*s)]:[e(-.24,-n/2+h*n,.12),e(.24,-n/2+h*n,.12)],[.02,.02],r,4)}},carrier(i,t,e){let n=O("#b2434a"),s=O("#2b2c2e"),r=O("#3a3936");for(let a of[-.42,.42])Ct(t,e,a-.13,a+.13,-1,1,.05,.42,r),Wi(t,e,a,.9,.22,.13,r,O("#77736a")),Wi(t,e,a,-.9,.22,.13,r,O("#77736a"));Ct(t,e,-.55,.55,-1.15,.35,.5,.6,n);for(let a of[-.55,.53])for(let o of[.62,.86,1.1])Ct(t,e,a,a+.03,-1.15,.35,o,o+.06,n);Ct(t,e,-.55,.55,-1.15,-1.12,.6,1.1,n),Ct(t,e,-.34,.34,.72,1.2,.42,.95,n),t.face([e(-.34,1.2,.95),e(.34,1.2,.95),e(.26,.8,1.12),e(-.26,.8,1.12)],n),Ct(t,e,-.52,.52,1.12,1.24,.4,.56,n);for(let a of[-.24,.24])Ct(t,e,a-.07,a+.07,1.2,1.23,.66,.8,O("#efeadb"));Ct(t,e,-.24,.24,.36,.62,.62,.98,s);for(let a of[-.48,.48])t.tube([e(a,.35,.6),e(a,.35,1.62)],[.028,.028],n,5);for(let a of[1.3,1.62])t.tube([e(-.48,.35,a),e(.48,.35,a)],[.028,.028],n,5);t.tube([e(0,.85,1.1),e(0,.72,1.28)],[.02,.02],s,4),cs(t,e,0,.72,1.29,.17,s,12)},crawler(i,t,e){let n=O("#b0705a"),s=O("#3a3836");for(let r of[-.38,.38])Ct(t,e,r-.12,r+.12,-.75,.75,.04,.32,s);Ct(t,e,-.42,.42,-.7,.7,.34,.62,n),Ct(t,e,-.4,.02,-.1,.6,.62,1.12,n),Ct(t,e,.1,.4,-.55,.25,.62,.98,n),Ct(t,e,.14,.36,.2,.5,.62,1.2,n),Ct(t,e,.16,.34,.46,.52,1,1.16,O("#ece8da"));for(let r of[-.3,.3])t.tube([e(r,-.6,.6),e(r,-1,1.05)],[.02,.02],s,4)},plow(i,t,e){let n=O("#4c4f52"),s=O("#d8bf3a");Ct(t,e,-.95,.95,-.06,.06,.72,.86,n);for(let r of[-.8,.8])Ct(t,e,r-.12,r+.12,-.12,.12,.7,.98,n),t.tube([e(r,0,.7),e(r*1.02,.12,.3)],[.05,.05],s,5),t.face([e(r-.05,.06,.34),e(r+.05,.06,.34),e(r+.03,.24,.03),e(r-.03,.24,.03)],O("#7a4a34"));for(let r of[-.38,.38])t.tube([e(r,0,.8),e(r*.9,-.1,.05)],[.035,.035],Vd(),5),t.tube([e(r*.9,-.35,.04),e(r*.9,.35,.04)],[.03,.03],Vd(),5);for(let r of[-.25,.25])t.tube([e(r,0,.86),e(r*.7,-.15,1.15)],[.04,.04],n,5)},van(i,t,e,{color:n="#24395c"}){Gd(i,t,e,{color:n,long:3.7,wide:1.62,floor:.24,wheels:[-1.22,1.2,.31],body:[[-1.8,.26],[-1.85,.5],[-1.83,1.02],[1.18,1.02],[1.62,.9],[1.82,.62],[1.8,.26]],cabin:[[-1.83,1.02],[-1.72,1.6],[-1.55,1.74],[.35,1.76],[.62,1.68],[1.18,1.02]],roof:.64,rear:[.08,.8],side:[[-1.45,1.08],[-1.42,1.54],[.32,1.6],[.86,1.08]],posts:[-.62,.18],lamp:[.8,1.1],band:"#b9241f",glow:"#e23a30"})},wagon(i,t,e,{color:n="#17191c"}){Gd(i,t,e,{color:n,long:4.45,wide:1.74,floor:.22,wheels:[-1.28,1.26,.32],body:[[-2.16,.3],[-2.22,.52],[-2.18,.92],[1.05,.92],[1.95,.8],[2.2,.6],[2.18,.24]],cabin:[[-2.18,.92],[-1.78,1.42],[-1.5,1.52],[.1,1.54],[.36,1.48],[1.05,.92]],roof:.62,rear:[.1,.86],side:[[-1.72,.98],[-1.42,1.38],[.12,1.42],[.72,.98]],posts:[-.86,-.06],lamp:[.66,.9],band:"#2a2c30",glow:"#c9302b"})},keitruck(i,t,e,{color:n="#dadad3"}){let s=e(0,0,0),r=i.at(s.x,-s.z).get("steel"),a=O(n),o=O("#26282a"),h=O("#20272b"),c=O("#b52b24");Qh(r,e,[[.18,.42],[.18,1.68],[.32,1.77],[1.02,1.77],[1.2,1.68],[1.56,.98],[1.64,.86],[1.64,.36],[1,.34]],l=>l<1?.735:dt(.735,.6,(l-1)/.77),a),ai(r,e,[[-.52,.168,1.18],[.52,.168,1.18],[.48,.168,1.56],[-.48,.168,1.56]],h),ai(r,e,[[-.62,1.545,1.02],[.62,1.545,1.02],[.56,1.225,1.64],[-.56,1.225,1.64]],h);for(let l of[-1,1])ai(r,e,[[l*.742,.42,1.02],[l*.742,1.38,1.02],[l*.655,1.12,1.6],[l*.655,.42,1.6]],h);for(let l of[-1,1]){for(let u of[.34,1.3])ai(r,e,[[l*.739,u,.42],[l*.739,u+.012,.42],[l*.739,u+.012,1],[l*.739,u,1]],O("#8f8f88"));ai(r,e,[[l*.744,.4,.88],[l*.744,.52,.88],[l*.744,.52,.91],[l*.744,.4,.91]],o)}Ct(r,e,-.71,.71,-1.65,.12,.6,.68,a);for(let l of[-1,1])Ct(r,e,l*.71-.02,l*.71+.02,-1.65,.12,.66,.95,a);Ct(r,e,-.73,.73,-1.68,-1.64,.62,.95,a),Ct(r,e,-.7,.7,-1.62,.1,.68,.69,O("#8d8d86"));for(let l of[.7,.8,.9])Ct(r,e,-.72,.72,-1.7,-1.68,l,l+.012,O("#b5b5ae"));for(let l of[-.55,.55])r.tube([e(l,.1,.68),e(l,.1,1.62)],[.022,.022],a,5);for(let l of[1.15,1.62])r.tube([e(-.55,.1,l),e(.55,.1,l)],[.022,.022],a,5);Ct(t,e,-.4,.4,-1.55,1.4,.34,.58,o),Ct(r,e,-.72,.72,-1.66,-1.6,.44,.58,a);for(let l of[-1,1])Ct(t,e,l*.6-.11,l*.6+.11,-1.7,-1.66,.46,.56,c),Ct(t,e,l*.4-.05,l*.4+.05,-1.7,-1.66,.46,.56,O("#d98a2b")),Ct(t,e,l*.63-.1,l*.63+.1,-1.52,-1.49,.1,.4,o);ai(t,e,[[-.165,-1.71,.4],[.165,-1.71,.4],[.165,-1.71,.565],[-.165,-1.71,.565]],O("#d9b52c"));for(let l of[-.62,.62])for(let u of[-1.12,1.02])Wi(t,e,l,u,.27,.07,O("#1d1e20"),O("#8f918f"))},aircon(i,t,e,{high:n=.12}){let s=O("#dcdad0"),r=O("#77797a"),a=n;Ct(t,e,-.4,.4,-.15,.15,a+.06,a+.62,s);for(let o of[-.3,.3])Ct(t,e,o-.03,o+.03,-.17,.17,a,a+.06,O("#8d8f8d"));t.face(Array.from({length:18},(o,h)=>e(-.09+Math.cos(h/18*xt)*.23,.156,a+.34+Math.sin(h/18*xt)*.23)),r);for(let o=1;o<9;o++){let h=a+.11+o*.051,c=Math.sqrt(Math.max(0,.053-(h-a-.34)**2));c>.02&&t.tube([e(-.09-c,.165,h),e(-.09+c,.165,h)],[.006,.006],s,3)}t.tube([e(.36,0,a+.6),e(.36,-.05,a+1.02),e(.3,-.12,a+1.14),e(.05,-.3,a+1.2)],[.035,.035,.035,.035],O("#e4e2d9"),7)},antenna(i,t,e,{high:n=6}){let s=O("#83878a"),r=n;t.tube([e(0,0,r-.6),e(0,0,r+2)],[.028,.022],s,6);let a=(o,h=0,c=0)=>e(h,-.45+o*1.35,r+1.55+o*1+c);t.tube([a(0),a(1)],[.02,.016],s,5);for(let o=0;o<13;o++){let h=o/12;t.tube([a(h,-.26+h*.1),a(h,.26-h*.1)],[.009,.009],s,3)}for(let o of[-.18,.18])t.tube([a(0,-.24,o),a(0,.24,o)],[.009,.009],s,3);t.face(Array.from({length:16},(o,h)=>e(Math.cos(h/16*xt)*.24,.16+Math.sin(h/16*xt)*.05,r+.32+Math.sin(h/16*xt)*.29)),O("#c9ccca")),t.tube([e(0,0,r+.3),e(0,.12,r+.32)],[.03,.03],s,5),t.tube([e(0,.14,r+.05),e(0,.44,r+.22)],[.012,.012],s,4);for(let[o,h]of[[1.9,.9],[-1.9,.9],[1.6,-1.8],[-1.6,-1.8]])t.tube([e(0,0,r+1.3),e(o,h,r-.25)],[.005,.005],s,3)},mailpost(i,t,e,n,s){let r=O("#3a3f44"),a=O("#b3b6b6"),o=O("#8b8f90");Ct(t,e,-.42,.42,-.22,.22,0,.2,O("#6d7275"));for(let c of[-.36,.36])for(let l of[-.13,.13])t.tube([e(c,l,.16),e(c,l,1.22)],[.012,.012],r,4);for(let c of[-.36,.36])for(let l=0;l<7;l++)t.tube([e(c,-.12,.34+l*.12),e(c,0,.42+l*.12),e(c,.12,.34+l*.12)],[.008,.012,.008],r,3);for(let c=0;c<6;c++)t.tube([e(-.36,-.12+c*.048,.66),e(.36,-.12+c*.048,.66)],[.006,.006],r,3);Ct(t,e,-.27,.27,-.15,.15,.92,1.32,a),Ct(t,e,-.28,.28,.15,.165,1.18,1.33,O("#c7cacb")),Ct(t,e,-.27,.27,.15,.158,1.155,1.175,o),Ct(t,e,.02,.2,.158,.162,1.09,1.15,O("#ecebe5")),t.tube([e(-.02,.02,.2),e(-.02,.02,.4)],[.085,.11],O("#c98a5b"),12);let h=e(-.02,.02,.52);i.crown(t,h.x,h.y,h.z,.2,.13,.17,s,{lo:"#3f5a35",hi:"#7d9a55",size:.055,many:240,dark:"#3d5233"});for(let c=0;c<4;c++){let l=e(-.18+c*.12,.06*(c%2),.62+c%3*.05);for(let u=0;u<4;u++)i.dot.add(we(l.x,l.y,l.z,u*1.5,u*2.1,u,.055),nt("#d2264a","#ee5f7e",s()))}},tote(i,t,e,{color:n="#d98791"}){let s=O("#7f8284"),r=O(n),a=nt(n,"#ffffff",.12),o=(h,c,l,u)=>[e(-l,-u,c),e(l,-u,c),e(l,u,c),e(-l,u,c)][h];for(let h=0;h<4;h++){let c=(h+1)%4;t.face([o(h,0,.19,.3),o(c,0,.19,.3),o(c,.4,.23,.35),o(h,.4,.23,.35)],s),t.face([o(h,.38,.255,.38),o(c,.38,.255,.38),o(c,.46,.245,.37),o(h,.46,.245,.37)],a),t.face([o(h,.46,.235,.36),o(c,.46,.235,.36),o(c,.56,.18,.3),o(h,.56,.18,.3)],r)}t.face([0,1,2,3].map(h=>o(h,.56,.18,.3)),a),Ct(t,e,-.11,.12,-.16,.06,.56,.565,O("#ddd6c4"))},boots(i,t,e){let n=O("#1f2123");for(let s of[-.1,.1])t.tube([e(s,-.03,.06),e(s,-.03,.3)],[.05,.062],n,9),cs(t,e,s,-.03,.3,.055,O("#3b3d3f"),9),t.tube([e(s,-.07,.045),e(s,.14,.045)],[.045,.04],n,8)},carton(i,t,e,{size:n=1}){let s=O("#9d8a72"),r=n;Ct(t,e,-.24*r,.24*r,-.18*r,.18*r,0,.4*r,s);for(let a of[-1,1])t.face([e(-.24*r,a*.18*r,.4*r),e(.24*r,a*.18*r,.4*r),e(.24*r,a*.3*r,.5*r),e(-.24*r,a*.3*r,.5*r)],nt("#9d8a72","#cdbb9f",.35))},porchlight(i,t,e,{high:n=2.7}){let s=O("#d9d6c8"),r=n;t.tube([e(0,0,r),e(0,.1,r)],[.05,.05],O("#7a3b30"),8),t.tube([e(0,.08,r),e(0,.12,r),e(0,.2,r),e(0,.26,r),e(0,.285,r)],[.06,.1,.115,.08,.01],O("#efeee6"),10);for(let a=0;a<6;a++){let o=a/6*xt,h=c=>e(Math.cos(o)*.125*Math.sin(c),.2-Math.cos(c)*.1,r+Math.sin(o)*.125*Math.sin(c));t.tube([h(.7),h(1.5),h(2.4),h(3.1)],[.007,.007,.007,.007],s,3)}},shrine(i,t,e,n,s){let r=(o=.5)=>nt("#5e6058","#8f8d82",o),a=(o,h,c,l,u)=>Ct(t,e,-o,o,-h,h,c,l,r(u),1);a(.62,.55,0,.3,.1),a(.5,.43,.3,.56,.25),a(.36,.32,.56,.66,.6),a(.3,.27,.66,.78,.35),a(.24,.21,.78,1.2,.7),Ct(t,e,-.12,.12,.205,.215,.84,1.14,O("#35352f")),a(.3,.27,1.2,1.27,.5);for(let o of[-1,1])t.face([e(-.46,o*.4,1.27),e(.46,o*.4,1.27),e(.36,0,1.62),e(-.36,0,1.62)],r(.3));for(let o of[-1,1])t.face([e(o*.46,-.4,1.27),e(o*.46,.4,1.27),e(o*.36,0,1.62)],r(.55));t.face([e(-.46,-.4,1.27),e(.46,-.4,1.27),e(.46,.4,1.27),e(-.46,.4,1.27)],r(0)),Ct(t,e,-.4,.4,-.06,.06,1.6,1.72,r(.6));for(let o of[-1,1])t.tube([e(o*.3,0,1.7),e(o*.38,0,1.82),e(o*.44,0,1.96)],[.05,.045,.02],r(.75),5),t.tube([e(o*.12,0,1.7),e(o*.12,0,1.84)],[.045,.045],r(.65),6);Ct(t,e,-.4,.4,.72,1.02,0,.09,r(.5))},statue(i,t,e,n,s){let r=O("#a9a48f"),a=h=>Fa(t,h.x,h.y,h.z,.115,.1,.11,r,()=>.02),o=(h,c,l,u)=>Fa(t,h.x,h.y,h.z,c,l,u,r,()=>.02);t.tube([e(0,0,0),e(0,0,.1),e(0,0,.12)],[.17,.15,.12],O("#7b776a"),10),o(e(0,0,.24),.13,.15,.13);for(let h of[-1,1])o(e(h*.07,.09,.15),.045,.05,.06),t.tube([e(h*.075,-.01,.52),e(h*.1,-.01,.6)],[.045,.008],r,5);o(e(0,.02,.44),.155,.125,.14),a(e(0,.1,.41));for(let h of[-1,1])cs(t,(c,l,u)=>e(c,.158,u+l),h*.055,0,.475,.016,O("#3d3b34"),8)},stones(i,t,e,{long:n=3,wide:s=2},r){let a=Math.round((n+s)*2/.34);for(let o=0;o<a;o++){let h=o/a*xt,c=Math.cos(h)*s/2*(.94+r()*.1),l=Math.sin(h)*n/2*(.94+r()*.1),u=e(c,l,.05),f=.12+r()*.1;Fa(t,u.x,u.y,u.z,f,.09+r()*.07,f*(.8+r()*.5),nt("#54524a","#8a877b",r()),r)}for(let o=0;o<n*s*46;o++){let h=r()*xt,c=Math.sqrt(r())*.46,l=e(Math.cos(h)*c*s,Math.sin(h)*c*n,.012+r()*.05);i.dot.add(we(l.x,l.y,l.z,(r()-.5)*.9,r()*xt,(r()-.5)*.9,.075+r()*.06),nt("#5d4334","#a9805c",r()))}for(let o=0;o<n*s*3;o++){let h=r()*xt,c=Math.sqrt(r())*.42,l=e(Math.cos(h)*c*s,Math.sin(h)*c*n,0);i.straw.add(we(l.x,l.y,l.z,(r()-.5)*2.4,r()*xt,(r()-.5)*2,.25+r()*.25),nt("#6b5442","#9a8063",r()))}},laundry(i,t,e,{long:n=2.8}){let s=e(0,0,0),r=i.at(s.x,-s.z).get("steel"),a=O("#a9adad"),o=O("#8f8b80"),h=n/2-.45;for(let c of[-h,h]){for(let l=0;l<4;l++){let u=[[-1,-1],[1,-1],[1,1],[-1,1]],[f,d]=u[l],[m,x]=u[(l+1)%4];t.face([e(f*.27,c+d*.2,0),e(m*.27,c+x*.2,0),e(m*.15,c+x*.11,.12),e(f*.15,c+d*.11,.12)],o)}Ct(t,e,-.15,.15,c-.11,c+.11,.11,.12,o),r.tube([e(-.03,c,.1),e(-.03,c,1.22),e(-.09,c,1.33),e(-.22,c,1.38),e(-.46,c,1.39)],[.022,.022,.022,.022,.022],a,7),r.tube([e(.03,c,.1),e(.03,c,1.48),e(.09,c,1.59),e(.22,c,1.64),e(.5,c,1.65)],[.022,.022,.022,.022,.022],a,7)}for(let[c,l,u,f]of[[-.4,1.425,a,0],[.2,1.685,a,.1],[.44,1.69,O("#8a6b57"),-.15]])r.tube([e(c,-n/2+f,l),e(c,n/2+f,l)],[.017,.017],u,6)},coldroom(i,t,e,{wide:n=2.7,long:s=1.8,high:r=2}){let a=n/2,o=s/2,h=O("#bdb5a0"),c=O("#cfc9b7"),l=O("#9b9382"),u=O("#b9bcbd"),f=O("#4b4e4c");Ct(t,e,-a,a,-o,o,.04,r,h),Ct(t,e,-a-.015,a+.015,-o-.015,o+.015,r-.05,r,c),Ct(t,e,-a-.01,a+.01,-o-.01,o+.01,0,.07,l);for(let p of[-1,1])for(let g=1;g<Math.round(n/.9);g++){let _=-a+g*n/Math.round(n/.9);Ct(t,e,_-.006,_+.006,p*o-.006,p*o+.006,.07,r-.05,l)}for(let p of[-1,1])for(let g=1;g<Math.round(s/.9);g++){let _=-o+g*s/Math.round(s/.9);Ct(t,e,p*a-.006,p*a+.006,_-.006,_+.006,.07,r-.05,l)}let d=-.08*n,m=.42;Ct(t,e,d-m-.05,d+m+.05,o,o+.015,.05,r-.14,l),Ct(t,e,d-m,d+m,o,o+.055,.1,r-.18,O("#c8c0ab")),Ct(t,e,d+m-.02,d+m+.05,o+.05,o+.09,r*.47,r*.47+.07,u),Ct(t,e,d+m-.22,d+m+.02,o+.09,o+.115,r*.47+.015,r*.47+.055,u);for(let p of[.4,r-.5])Ct(t,e,d-m-.07,d-m+.05,o+.04,o+.075,p,p+.1,u);let x=d+m+.24;Ct(t,e,x-.07,x+.07,o,o+.05,r*.7,r*.7+.24,f),Ct(t,e,x-.045,x+.045,o+.05,o+.054,r*.7+.15,r*.7+.2,O("#e0402f")),Ct(t,e,x-.07,x+.07,o,o+.006,r*.7-.17,r*.7-.05,O("#ece8dc")),Ct(t,e,a*.35,a*.85,-o*.55,o*.05,r,r+.36,f);for(let p=0;p<6;p++)Ct(t,e,a*.36,a*.84,o*.05,o*.05+.012,r+.04+p*.05,r+.06+p*.05,O("#8b8f8d"));Ct(t,e,a*.02,a*.28,-o*.5,-o*.1,r,r+.2,O("#3b3e3d")),t.tube([e(a+.02,o*.2,r-.35),e(a+.1,o*.1,r-.42),e(a+.16,-o*.2,r-.95),e(a+.1,-o*.8,.75)],[.018,.018,.018,.018],O("#8c7a58"),5)},tyres(i,t,e,{long:n=2},s){let r=O("#2a2a29"),a=O("#7b7a74"),o=O("#34373a"),h=O("#a5463c"),c=n/2,l=(u,f,d,m,x)=>Wi(t,(p,g,_)=>e(u+p*Math.cos(d)-g*Math.sin(d),m+p*Math.sin(d)+g*Math.cos(d),_+f),0,0,.29,.09,x,a);for(let u of[-c,0,c])for(let f of[-.22,.22]){t.tube([e(u,f,0),e(u,f,1.32)],[.018,.018],o,6);for(let d of[.12,.8])Ct(t,e,u-.03,u+.03,f-.03,f+.03,d-.03,d+.03,h)}for(let u of[.12,.8])for(let f of[-.22,.22])t.tube([e(-c,f,u),e(c,f,u)],[.018,.018],o,6);for(let u of[.13,.81])for(let f=0;f<Math.floor(n/.3);f++)(u<.5||f%4!==3)&&l(-c+.18+f*.29,u,(s()-.5)*.16,0,nt("#242423","#3d3b38",s()));for(let u=0;u<4;u++)l(-c-.26-u*.21,0,.1*u,.05,nt("#5e5a56","#8a827b",s()))},icebox(i,t,e){let n=O("#e6e6e0");Ct(t,e,-.27,.27,-.28,.28,0,1.3,n),Ct(t,e,-.265,.265,.28,.31,.03,.74,n),Ct(t,e,-.265,.265,.28,.31,.77,1.28,n);for(let s of[.6,.84])Ct(t,e,.18,.22,.31,.335,s,s+.12,O("#a8aaa6"));Ct(t,e,-.24,.22,-.2,.18,1.3,1.56,O("#d4d5cf")),Ct(t,e,-.22,.06,.18,.185,1.33,1.53,O("#2b2e30"))},worktable(i,t,e,{long:n=1.8},s){let r=O("#b08e63"),a=n/2;Ct(t,e,-.45,.45,-a,a,.7,.725,O("#8c7259"));for(let o of[-.38,.38])t.face([e(o,-a,.62),e(o,a,.62),e(o,a,.7),e(o,-a,.7)],r);for(let o of[-.38,.38])for(let h of[-a+.08,a-.08])Ct(t,e,o-.045,o+.045,h-.045,h+.045,0,.7,r);for(let o=0;o<6;o++){let h=(s()-.5)*.6,c=(o/5-.5)*(n-.4),l=.07+s()*.1;Ct(t,e,h-l,h+l,c-l*1.2,c+l*1.2,.725,.75+s()*.1,O(["#c9a878","#dfe3e0","#2f5f9c","#d8b43a","#e2ddd0","#8fa27b"][o]))}},dried(i,t,e,{high:n=3,n:s=80},r){for(let a=0;a<s;a++){let o=r()*xt,h=Math.sqrt(r())*.62,c=Math.cos(o)*h*1.4,l=Math.sin(o)*h,u=.45+r()*.75,f=(r()-.5)*.3;t.tube([e(c*.6,l*.6,n),e(c,l,n-u*.5),e(c+f,l+f*.6,n-u)],[.004,.004,.009],nt("#6f6245","#a3956e",r()),3)}},striplight(i,t,e,{high:n=2.6,long:s=1.25}){let r=s/2;Ct(t,e,-.06,.06,-r,r,n,n+.05,O("#d9dad2")),t.tube([e(0,-r+.04,n-.02),e(0,r-.04,n-.02)],[.016,.016],O("#f4f4ec"),6);for(let a of[-r+.1,r-.1])t.tube([e(0,a,n+.05),e(0,a,n+.45)],[.006,.006],O("#6d6a62"),3)},window(i,t,e,{wide:n=1.4,high:s=.95,tall:r=.95}){let a=e(0,0,0),o=i.at(a.x,-a.z).get("tarp"),h=n/2,c=r||.95,l=O("#a9a294");o.face([e(-h,.012,s),e(h,.012,s),e(h,.012,s+c),e(-h,.012,s+c)],O("#dbe5e8")),o.face([e(h,.012,s),e(-h,.012,s),e(-h,.012,s+c),e(h,.012,s+c)],O("#dbe5e8"));for(let u of[-h,0,h])Ct(t,e,u-.025,u+.025,0,.05,s-.03,s+c+.03,l);for(let u of[s-.05,s+c])Ct(t,e,-h-.03,h+.03,0,.06,u,u+.05,l)},deck(i,t,e,{long:n=1.6},s){for(let r=0;r<7;r++){let a=-.36+r*.105;Ct(t,e,a,a+.09,-n/2,n/2,.4,.44,nt("#6e685e","#938c80",s()))}for(let r of[-n/2+.18,n/2-.18]){Ct(t,e,-.34,.34,r-.04,r+.04,.32,.4,O("#5d574d"));for(let a of[-.28,.28])Ct(t,e,a-.05,a+.05,r-.05,r+.05,0,.34,O("#5d574d"))}},niwaki(i,t,e,{high:n=3.6,color:s="dark"},r){let a=s==="gold",o=a?{lo:"#75823f",hi:"#c2b95c",dark:"#565f38"}:{lo:"#3d4d3c",hi:"#6f8258",dark:"#333f33"},h=O("#6b5b4c"),c=u=>e(.22*Math.sin(u*4+n),.16*Math.cos(u*5),u*n*.86);t.tube(Array.from({length:7},(u,f)=>c(f/6)),u=>.13*(1-.6*u),h,7);let l=[[0,0,1,.62],...Array.from({length:6},(u,f)=>{let d=.4+f*.09,m=f*2.4+n;return[Math.cos(m)*(1.25-d*.55),Math.sin(m)*(1.25-d*.55),d,.6-.18*d+r()*.12]})];for(let[u,f,d,m]of l){let x=e(u,f,d*n*.95);if(u||f){let p=c(fe(d-.12,0,1));t.tube([p,B(dt(p.x,x.x,.5),dt(p.y,x.y,.35),dt(p.z,x.z,.5)),x],[.06,.05,.03],h,5)}i.crown(t,x.x,x.y+.08,x.z,m,m*.42,m,r,{...o,needle:!0,size:a?.13:.11,many:75})}},camellia(i,t,e,{high:n=2.8,wide:s=1.1,color:r=null},a){let o=e(0,0,n*.56);if(t.tube([e(0,0,0),o],[.07,.05],O("#6f6355"),6),i.crown(t,o.x,o.y,o.z,s,n*.46,s,a,{lo:"#36463a",hi:"#667a57",size:.12,many:48}),i.specks(o.x,o.y,o.z,s,n*.46,s,!r&&(i.month<5||i.month>10)?22:0,.09,["#b3202c","#e0485a"],a,-.35),r&&(i.month<5||i.month>10))for(let h=0;h<52;h++){let c=dt(-.8,.95,a()),l=a()*xt,u=Math.sqrt(1-c*c),f=nt(r,"#f3c4c8",a()*.55),d=o.x+u*Math.cos(l)*s*1.02,m=o.y+c*n*.47,x=o.z+u*Math.sin(l)*s*1.02;t.tube([B(d,m-.034,x),B(d,m-.012,x),B(d,m+.02,x),B(d,m+.036,x)],[.012,.04,.034,.006],f,5);for(let p=0;p<3;p++)i.dot.add(we(d,m,x,p*2.1,a()*xt,p,.062),f)}},citrus(i,t,e,{high:n=2.2,wide:s=1},r){if(s>n*.6){for(let[o,h,c,l]of[[-.52,.05,.46,.62],[.05,.12,.56,.66],[.58,-.02,.44,.58]]){let u=e(o*s,h*s,c*n);t.tube([e(o*.2,0,0),u],[.05,.03],O("#6f6355"),5),i.crown(t,u.x,u.y,u.z,s*l,n*.42,s*l*.8,r,{lo:"#46603c",hi:"#93a85e",size:.11,many:46}),i.specks(u.x,u.y,u.z,s*l,n*.4,s*l*.8,i.month<3||i.month>9?3:0,.1,["#ee8a1c","#f6a93a"],r,-.6)}return}let a=e(0,0,n*.54);t.tube([e(0,0,0),a],[.06,.045],O("#6f6355"),6),i.crown(t,a.x,a.y,a.z,s,n*.46,s,r,{lo:"#46603c",hi:"#86a05c",size:.12,many:46}),i.specks(a.x,a.y-.1,a.z,s,n*.42,s,i.month<3||i.month>9?18:0,.1,["#ee8a1c","#f6a93a"],r,-.35)},evergreen(i,t,e,{high:n=5,wide:s=1.8},r){t.tube([e(0,0,0),e(.1,0,n*.5)],[.14,.09],O("#5d5145"),7);for(let[a,o,h,c]of[[0,0,.66,.86],[.5,.3,.48,.8],[-.5,-.2,.52,.78],[.1,-.5,.42,.7]]){let l=e(a*s*.7,o*s*.7,h*n);i.crown(t,l.x,l.y,l.z,s*c*.8,n*.3*c*1.1,s*c*.8,r,{lo:"#33433a",hi:"#617556",size:.17,many:24})}},bush(i,t,e,{high:n=.9,wide:s=.8,long:r=0,color:a="#5e7d3c"},o){let h=e(0,0,n*.42),c=e(1,0,0).sub(e(0,0,0)),l=r?Math.max(1,Math.round(r/s/1.1)):1;for(let u=0;u<l;u++){let f=l>1?(u/(l-1)-.5)*(r-s*1.6):0,d=nt(a,"#34382f",.5),m=nt(a,"#c9c795",.16);i.crown(t,h.x+c.x*f,h.y,h.z+c.z*f,s*(.95+o()*.1),n*.58*(.92+o()*.16),s*.95,o,{lo:"#"+d.getHexString(),hi:"#"+m.getHexString(),size:.078,many:84})}},mahonia(i,t,e,{high:n=1.6},s){for(let r=0;r<7;r++){let a=r*2.4,o=.15+s()*.45,h=e(Math.cos(a)*o,Math.sin(a)*o,n*(.5+s()*.42));if(t.tube([e(Math.cos(a)*o*.3,Math.sin(a)*o*.3,0),h],[.025,.018],O("#7b6a50"),4),i.crown(t,h.x,h.y-.12,h.z,.42,.34,.42,s,{lo:"#415a44",hi:"#86a067",size:.17,many:34}),i.month<4||i.month>10)for(let c=0;c<7;c++){let l=c*.9;for(let u=0;u<7;u++)i.dot.add(we(h.x+Math.cos(l)*(.05+u*.03),h.y+.2+u*.035,h.z+Math.sin(l)*(.05+u*.03),s()*3,s()*xt,s()*3,.055),nt("#e3c21e","#f3e068",s()))}}},bare(i,t,e,{high:n=4,wide:s=1,color:r="#6a5d52"},a){let o=e(0,0,0),h=i.month;i.bare(t,o.x,o.z,n,a,{colour:r,wide:s,depth:n>3?4:3,leaves:h>3&&h<11?["#4c7a34","#93b552"]:h===11?["#c0672a","#dba23c"]:null})},fern(i,t,e,{high:n=1.6},s){for(let r=0;r<26;r++){let a=e((s()-.5)*1.1,(s()-.5)*1.1,-.02);i.straw.add(we(a.x,a.y,a.z,(s()-.5)*.3,s()*xt,(s()-.5)*.3,n*(.7+s()*.4)),nt("#7f9a3a","#d0a83e",s()))}}};Object.assign(qd,kd({block:Ct,disc:cs,can:Oa,wheel:Wi,crate:Xd,pane:ai,core:Fa}));var Hd={concrete:["#c3bcae",0,()=>"#a9a398"],leaf:["#9c7d62",.1],lawn:["#cdb78c",.25,i=>i>4&&i<11?"#93a066":"#b5a68e"],moss:["#a6a588",.5],gravel:["#ded7c8",0],soil:["#d9c6ae",0],green:["#a3aa90",.8],leafy:["#97a492",1]};function Yd(i,t,e,n){if(!t?.length)return[];Wd(e);let s=new jh(i,e,n),r=[],a=0;if(t.forEach((o,h)=>{if(o.kind==="patch"&&o.tone==="puddle"){let p=hn(o.ring).at(0,0),g=o.ring.length,_=_n(Array.from({length:g*7},(y,M)=>{let v=Math.floor(M/7),b=M%7/7,[S,w,A,E]=[-1,0,1,2].map(P=>o.ring[(v+P+g)%g]),T=P=>.5*(2*w[P]+(A[P]-S[P])*b+(2*S[P]-5*w[P]+4*A[P]-E[P])*b*b+(3*w[P]-S[P]-3*A[P]+E[P])*b*b*b),U=.86+.3*Ba(M*.6+3,g);return[0,1].map(P=>p[P]+(T(P)-p[P])*U)}),-.008,e.mud,1);_.renderOrder=2,i.add(_);return}if(o.kind==="patch"){let[p,g,_]=Hd[o.tone]||Hd.soil,y=_n(o.ring,-.034+Math.min(a++,24)*.0011,e.soil(g,p),.3);_&&y.material.color.set(_(n)),y.material.polygonOffset=!0,y.material.polygonOffsetFactor=y.material.polygonOffsetUnits=-.5,i.add(y);return}if(o.kind==="hedge"){let{high:p=.85,wide:g=.9,color:_="#5c7440"}=o,y=Ne(900+h*13),M=nt(_,"#34402f",.5),v=nt(_,"#a3a869",.36);o.line.slice(1).forEach(([b,S],w)=>{let[A,E]=o.line[w],T=Math.hypot(b-A,S-E),U=fe(Math.round(T/Math.max(.8,g*.7)),1,200);for(let P=0;P<U;P++){let R=(P+.5)/U,N=dt(A,b,R)+(y()-.5)*.16,k=dt(E,S,R)+(y()-.5)*.16,V=.88+y()*.26;s.crown(s.at(N,k).get("plain"),N,p*.44*V,-k,g*.56*V,p*.54*V,g*.56*V,y,{lo:"#"+M.getHexString(),hi:"#"+v.getHexString(),size:.088,many:Math.min(32,64/(g*g+p*p)),few:5})}});return}if(o.kind==="fence"){let{high:p=1.6,color:g="#cfd2d0"}=o;o.line.slice(1).forEach((_,y)=>{let M=o.line[y],v=rl(M,_),b=s.at(...M),S=O(g);Ze(b.get("siding"),v,0,v.l,.05,p,0,S,1.6);for(let w=0;w<=v.l+.01;w+=v.l/fe(Math.round(v.l/2),1,300))Te(b.get("plain"),v,w-.03,w+.03,0,p+.04,-.03,.03,O("#a7aaa8"));Te(b.get("plain"),v,0,v.l,p-.03,p+.04,-.03,.03,O("#a7aaa8"))});return}if(o.kind==="canopy"){let{high:p=2.4,tall:g=2.9,color:_="#c9ccca",turn:y=0,n:M=1}=o,v=[Math.sin(y*Ls),Math.cos(y*Ls)],b=o.ring.map(([R,N])=>R*v[0]+N*v[1]),S=Math.min(...b),w=Math.max(...b),A=R=>dt(g||p,p,(b[R]-S)/(w-S||1)),E=s.at(...o.ring[0]),T=O(M?"#5a4c40":"#8b9092"),U=o.ring.map(([R,N],k)=>B(R,A(k),-N)),P=o.ring.map(([R,N],k)=>B(R,A(k)-.09,-N));E.get("siding").face(U,O(_)),E.get("plain").face(P,O("#5e5650"));{let R=[v[1],-v[0]],N=o.ring.map(([F,q])=>F*R[0]+q*R[1]),k=Math.min(...N),V=Math.max(...N),W=(F,q,G)=>{let H=F.flatMap((et,at)=>{let J=(at+1)%F.length;return(et-G)*(F[J]-G)<0?[dt(q[at],q[J],(G-et)/(F[J]-et))]:[]});return H.length?[Math.min(...H),Math.max(...H)]:null},D=(F,q,G)=>B(R[0]*F+v[0]*q,dt(g||p,p,(q-S)/(w-S||1))-G,-(R[1]*F+v[1]*q)),z=O("#7a6c5e"),L=.035;if(w-S>1.2)for(let F=k+.3;F<V;F+=.62){let q=W(N,b,F);q&&q[1]-q[0]>.3&&E.get("plain").tube([D(F,q[0]+.05,.13),D(F,q[1]-.05,.13)],[L,L],z,4)}for(let F of[.28,.72]){let q=W(b,N,dt(S,w,F));q&&w-S>1.2&&E.get("plain").tube([D(q[0]+.05,dt(S,w,F),.24),D(q[1]-.05,dt(S,w,F),.24)],[.075,.07],O("#85776a"),6)}}o.ring.forEach((R,N)=>{let k=(N+1)%o.ring.length;if(E.get("plain").face([P[N],P[k],U[k],U[N]],T),!M||(b[N]+b[k])/2<dt(S,w,.8))return;let V=o.ring[k],W=Math.hypot(V[0]-R[0],V[1]-R[1]),D=M>1?Math.round(M):fe(Math.round(W/3.4),1,40);for(let z=0;z<=D;z++){let L=dt(.03,.97,z/D),F=dt(R[0],V[0],L)-v[0]*.35,q=dt(R[1],V[1],L)-v[1]*.35;E.get("plain").tube([B(F,0,-q),B(F,p-.05,-q)],[.075,.07],O("#8d857b"),6)}});return}if(o.kind==="wire"){let p=O("#a7a9a6"),g=11,_=o.line.map(([y,M],v)=>{let[b,S]=o.line[v+1]?[o.line[v],o.line[v+1]]:[o.line[v-1]||[y-1,M],o.line[v]],w=Math.hypot(S[0]-b[0],S[1]-b[1])||1,A=[-(S[1]-b[1])/w,(S[0]-b[0])/w],E=s.at(y,M).get("plain"),T=(U,P)=>B(y+A[0]*U,P,-(M+A[1]*U));E.tube([T(0,0),T(0,g)],[.17,.11],p,8);for(let U of[g-.5,g-1.5])E.tube([T(-.9,U),T(.9,U)],[.05,.05],O("#7d8280"),4);return v%2&&E.tube([T(.42,g-3.1),T(.42,g-2.2)],[.24,.24],O("#b9bdbb"),10),[T(-.8,g-.45),T(0,g-.45),T(.8,g-.45),T(-.7,g-1.45),T(.7,g-1.45),T(.1,g-3.6),T(.1,g-4.2)]});_.slice(1).forEach((y,M)=>y.forEach((v,b)=>{let S=_[M][b],w=10,A=S.distanceTo(v)*.022;for(let E=0;E<w;E++)for(let T of[E/w,(E+1)/w])r.push(dt(S.x,v.x,T),dt(S.y,v.y,T)-A*4*T*(1-T),dt(S.z,v.z,T))}));return}let c=qd[o.kind];if(!c)return;let[l,u]=o.at,f=(o.turn||0)*Ls,d=Math.sin(f),m=Math.cos(f),x=(p,g,_)=>B(l+g*d+p*m,_,-(u+g*m-p*d));c(s,s.at(l,u).get("plain"),x,o,Ne(1e3+h*37+Math.round(l*10)))}),r.length){let o=new Qe;o.setAttribute("position",new Ye(new Float32Array(r),3));let h=new pi(o,e.cable);h.frustumCulled=!1,i.add(h)}return s.done()}var sn=B(0,1,0),Pe=(i,t)=>i.clone().multiplyScalar(t),Ue=(i,t,e,n,s,r,a=1)=>{let o=[i.clone()],h=i.clone();for(let c=0;c<r;c++){let l=e+(n-e)*Math.pow((c+.5)/r,a);h.add(B(Math.sin(l)*Math.cos(t),Math.cos(l),Math.sin(l)*Math.sin(t)).multiplyScalar(s/r)),o.push(h.clone())}return o},Mr=(i,t,e=.5)=>n=>(i+(1-i)*Et(.02,t,n))*Math.pow(Math.max(0,1-Math.pow(Math.max(0,(n-t)/(1.0001-t)),2.4)),e);function In(i,t,e,n,s,r,{rib:a=null,cup:o=.2,cols:h=1,wave:c=0,seed:l=0,soft:u=.3,ts:f=null}={}){let d=t.length-1,m=B(-Math.sin(e),0,Math.cos(e)),x=i.p.length/3,p=h===2?[-1,0,1]:[-1,1],g=p.length;t.forEach((_,y)=>{let M=f?f[y]:y/d,v=t[Math.min(y+1,d)].clone().sub(t[Math.max(y-1,0)]).normalize(),b=m.clone().cross(v),S=n(M)*(1+c*.45*Math.sin(M*23+l*2)),w=s.clone().lerp(r,Et(0,.6,M));p.forEach(A=>i.vertex(_.clone().addScaledVector(m,A*S).addScaledVector(b,Math.abs(A)*S*(o+c*Math.sin(M*9+l+A*1.7))),b.clone().addScaledVector(m,-A*(o+.12)).lerp(sn,u).normalize(),0,0,A||!a?w:w.clone().lerp(a,.42*(1-M*.6))))});for(let _=0;_<d;_++)for(let y=0;y<g-1;y++){let M=x+_*g+y;i.i.push(M,M+1,M+g,M+g,M+1,M+g+1)}}function yr(i,t,e,{n,L:s,W:r,tilt:a,prof:o,colors:h,rib:c,cup:l=.25,wave:u=.1,bend:f=1.3,y:d=0,foot:m=.03,inner:x=.7,fade:p=null}){let g=e?e>1?.45:.75:1,_=Math.max(3,Math.round(n*g)),y=e?e>1?1.55:1.18:1;for(let M=0;M<_;M++){let v=M/Math.max(1,_-1),b=M*2.4+(t()-.5)*.44,S=s*(1-(1-x)*v)*(.92+t()*.14),w=a[0]+(a[1]-a[0])*v+(t()-.5)*.12,A=bn(t,h).lerp(At(h[1]),v*.55);p&&v<p[1]&&A.lerp(At(p[0]),.3+t()*.5);let E=B(Math.cos(b)*m,d,Math.sin(b)*m),T=Pe(A,dt(.4,.72,v)),U=e?null:Ue(E,b,w*.55,w*f,S,20,1.2),P=U?Zd.map(R=>U[Math.round(R*20)]):Ue(E,b,w*.55,w*f,S,e>1?2:3,1.2);In(i,P,b,R=>S*r*y*(e>1?[.35,1,.12][Math.round(R*2)]:o(R)),c?T.lerp(At(c),.16):T,A,{rib:c&&!e?At(c):null,cup:l,cols:e?1:2,wave:e?0:u,seed:t()*9,ts:e?null:Zd})}}var Zd=[0,.2,.4,.55,.7,.8,.9,.95,1],At=i=>i.isColor?i.clone():nt(i,i,0);function Xn(i,t,e,n,s=B(0,0,0),r=null){let a=i.p.length/3,o=t.length-1;t.forEach(([h,c],l)=>{let[u,f]=t[Math.max(0,l-1)],[d,m]=t[Math.min(o,l+1)],x=Math.hypot(d-u,m-f)||1,p=(m-f)/x,g=-(d-u)/x;for(let _=0;_<=e;_++){let y=_/e*xt,M=B(Math.cos(y)*h,c,Math.sin(y)*h),v=B(Math.cos(y)*p,g,Math.sin(y)*p);r&&(M.applyAxisAngle(r[0],r[1]),v.applyAxisAngle(r[0],r[1])),i.vertex(M.add(s),v,0,0,n(l/o,y))}});for(let h=0;h<o;h++)for(let c=0;c<e;c++){let l=a+h*(e+1)+c,u=l+e+1;i.i.push(l,u,l+1,l+1,u,u+1)}}var qi=(i,t,e,n,s,r)=>{let a=r?r>1?3:4:6;Xn(i,Array.from({length:a+1},(o,h)=>[t*Math.sin(Math.PI*h/a),-t*e*Math.cos(Math.PI*h/a)]),r?r>1?5:7:10,s,n)};function tu(i,t,e,n,s,r,a,o,{span:h=1.25,low:c=2.5,high:l=.1,off:u=.03}={}){let f=i.p.length/3,d=4;for(let m=0;m<=d;m++)for(let x=0;x<=d;x++){let p=m/d,g=x/d*2-1,_=c+(l-c)*p,y=h*(.5+.5*Et(0,.4,p))*(1-.3*Et(.75,1,p))/Math.pow(Math.max(.42,Math.sin(_)),.6),M=Math.max(Math.abs(g),Et(.55,1,p)),v=e*(1+u+.1*M*M*M),b=r+g*y,S=B(Math.sin(_)*Math.cos(b),Math.cos(_)*n,Math.sin(_)*Math.sin(b));i.vertex(B(S.x*v,s+S.y*v,S.z*v),S.clone().addScaledVector(B(-Math.sin(b),0,Math.cos(b)),-g*.35).normalize(),0,0,a.clone().lerp(o,g===0?.42*(1-p*.5):.22*M).multiplyScalar(dt(.62,1,Et(0,.55,p))))}for(let m=0;m<d;m++)for(let x=0;x<d;x++){let p=f+m*(d+1)+x;i.i.push(p,p+1,p+d+1,p+d+1,p+1,p+d+2)}}function rn(i,t,e,n,s,r,a,o,h=.2,c=sn,l=!1){let u=i.p.length/3,f=t.clone().addScaledVector(e,s*.42),d=n.clone().multiplyScalar(.35);if(l){i.vertex(t,c,0,0,a);for(let m of[1,-1])for(let[x,p]of[[.3,.92],[.68,.8]])i.vertex(t.clone().addScaledVector(e,s*x).addScaledVector(n,r*p*m).addScaledVector(sn,-h*s*x*x),c.clone().addScaledVector(d,m).normalize(),0,0,o);i.vertex(t.clone().addScaledVector(e,s).addScaledVector(sn,-h*s),c,0,0,o),i.i.push(u,u+1,u+3,u+1,u+2,u+3,u+3,u+2,u+4,u+2,u+5,u+4);return}i.vertex(t,c,0,0,a),i.vertex(f.clone().addScaledVector(n,r),c.clone().add(d).normalize(),0,0,o),i.vertex(t.clone().addScaledVector(e,s).addScaledVector(sn,-h*s),c,0,0,o),i.vertex(f.clone().addScaledVector(n,-r),c.clone().sub(d).normalize(),0,0,o),i.i.push(u,u+1,u+2,u,u+2,u+3)}function vr(i,t,e,{pairs:n,size:s,slim:r=.42,start:a=.3,tip:o=1.4,thick:h=.003,c,stalk:l,droop:u=.25,ends:f=.45,tube:d=!0}){let m=e.length-1,x=e.slice(1).reduce((g,_,y)=>g+_.distanceTo(e[y]),0),p=Pe(c,.62);d&&i.tube(e,g=>h*(1-.65*g),g=>l.clone().lerp(c,g*.5),3);for(let g=0;g<=n;g++){let _=g===n,y=_?.97:a+(1-a)*(g+.3)/n,M=Math.min(m-1,Math.floor(y*m)),v=e[M].clone().lerp(e[M+1],y*m-M),b=e[M+1].clone().sub(e[M]).normalize(),S=b.clone().cross(sn);S.length()<.05&&S.set(1,0,0),S.normalize();let w=S.clone().cross(b).normalize().lerp(sn,.35).normalize(),A=x*s*(_?o:f+(1-f)*Math.sin(Math.PI*(.25+.6*g/Math.max(1,n-1))))*(.88+t()*.22);for(let E of _?[0]:[-1,1]){let T=b.clone().multiplyScalar(E?.5:1).addScaledVector(S,E).addScaledVector(sn,(t()-.4)*.2).normalize();rn(i,v,T,T.clone().cross(w).normalize(),A,A*r,p,c.clone().lerp(At("#9dbd68"),t()*.3),u,w,!0)}}}function Ds(i,t,e,n,s,r,a,o,h,c=.3,l=2){let u=B(Math.cos(e)*Math.cos(n),-Math.sin(n),Math.sin(e)*Math.cos(n)),f=B(-Math.sin(e),0,Math.cos(e)),d=f.clone().cross(u),m=i.p.length/3,x=(p,g,_)=>{let y=-c*Math.max(0,p)*Math.max(0,p)+.12*g*g-.1*Math.max(0,-p),M=d.clone().addScaledVector(u,2*c*Math.max(0,p)*.6).addScaledVector(f,-.3*g).lerp(sn,.2).normalize();i.vertex(t.clone().addScaledVector(u,p*s).addScaledVector(d,y*s).addScaledVector(f,g*s),M,0,0,_)};x(0,0,h);for(let p=1;p<=l;p++)for(let g=0;g<a;g++){let _=g/a*xt,y=_<Math.PI?_:_-xt,M=r(y)*p/l,v=g%2?0:.12;x(Math.cos(y)*M,Math.sin(y)*M,h.clone().lerp(o,fe(.35+p/l*.65-v*2,0,1)))}for(let p=0;p<a;p++)i.i.push(m,m+1+p,m+1+(p+1)%a);for(let p=0;p<l-1;p++)for(let g=0;g<a;g++){let _=m+1+p*a+g,y=m+1+p*a+(g+1)%a;i.i.push(_,_+a,y,y,_+a,y+a)}}function oi(i,t,e,n,s,r,a=5){let o=t()*xt,h=B((t()-.5)*.8,1,(t()-.5)*.8).normalize(),c=B(1,0,0).addScaledVector(h,-h.x).normalize(),l=h.clone().cross(c);for(let u=0;u<a;u++){let f=o+u/a*xt,d=c.clone().multiplyScalar(Math.cos(f)).addScaledVector(l,Math.sin(f)),m=c.clone().multiplyScalar(-Math.sin(f)).addScaledVector(l,Math.cos(f)),x=i.p.length/3;i.vertex(e,h,0,0,r),i.vertex(e.clone().addScaledVector(d,n*.7).addScaledVector(m,n*.42),h,0,0,s),i.vertex(e.clone().addScaledVector(d,n),h,0,0,s),i.vertex(e.clone().addScaledVector(d,n*.7).addScaledVector(m,-n*.42),h,0,0,s),i.i.push(x,x+1,x+2,x,x+2,x+3)}}function _r(i,t,{n:e,long:n,wide:s,tall:r,w:a,lean:o,low:h,high:c},l=1){a*=l;for(let u=0;u<e;u++){let f=(t()-.5)*n,d=(t()-.5)*s,m=t()*xt,x=Math.cos(m),p=Math.sin(m),g=B(x*.3,1,p*.3).normalize(),_=i.p.length/3,y=r*(.72+t()*.3),M=bn(t,c);i.vertex(B(f-p*a,0,d+x*a),g,0,0,h),i.vertex(B(f+p*a,0,d-x*a),g,0,0,h),i.vertex(B(f+x*o,y,d+p*o),g,0,0,M),i.i.push(_,_+1,_+2)}}var qn=(i,t)=>Xn(i,[[t,-.004],[t*.8,.008],[0,.012]],8,()=>nt("#6b5541","#6b5541",0)),Pt=(i,t)=>i[t],ze=(i,t,e)=>n=>e*(1-Et(i,t,Math.abs(n))),j2=i=>t=>(t=Math.abs(t),i===0?.23*Et(.075,.21,t)-.055*Et(.32,.49,t):i===1?.17*Et(.075,.21,t)-.055*Et(.32,.49,t):i===2?.03+.025*Et(.04,.25,t)-.015*Et(.35,.5,t):i===3?.255*(1-Et(.075,.43,t)):.36*(1-Et(.075,.43,t)));function Q2(i,t,e,n){let s=Pt([.165,.34,.42,.47,.52],e),r=Pt([.0026,.005,.0075,.01,.0118],e),a=Pt([2,4,5,6,6],e),o=Pt([.02,.035,.04,.045,.055],e),h=t()*xt;n||i.tube([B(0,-.02,0),B(0,o*1.2,0)],()=>r*1.05,c=>nt("#e3e8c4","#9dbb7e",c),5);for(let c=0;c<a;c++){let l=c/Math.max(1,a-1),u=h+(c%2?0:Math.PI)+(t()-.5)*.8,f=(s-o)*(.8+.28*Math.sin(l*2.4))*(.92+t()*.16),d=(.52-.36*l)*(.8+t()*.4),m=nt("#4a8655","#5f9c74",t()),x=Pe(nt("#a8c088","#4f8c66",.55),n?.52:.66),p=m.clone().lerp(At("#86b070"),n?.15:.4).multiplyScalar(n?.88:1),g=e>1&&t()<.2?.55:0;n?kn(i,u,f*Math.cos(d*.8)+o,f*Math.sin(d)*1.05,r*1.5,0,0,g*.3,x,p,2):i.tube(Ue(B(Math.cos(u)*r*.3,o*(.6+.4*l),Math.sin(u)*r*.3),u,d*.35,d*1.25+g,f,4,1.5),[r*.72,r*1.05,r*1.02,r*.72,r*.06],_=>_<.5?x.clone().lerp(m,_*2):m.clone().lerp(p,_*2-1),3)}}function t_(i,t,e,n){let s=Pt([.032,.125,.25,.39,.44],e),r=Pt([2,3,6,9,10],e);if(!e){for(let o of[0,Math.PI])kn(i,o+.2,.012,s,.003,0,0,0,At("#6da23d"),At("#8fbf58"),1);return}!n&&e>2&&Xn(i,[[.018,-.01],[.016,.012],[.006,.022]],6,o=>nt("#e58a3c","#8aa04a",o));let a=n?Math.round(r*1.5):r;for(let o=0;o<a;o++){let h=o/Math.max(1,a-1),c=o*2.4+(t()-.5)*.6,l=.88-.62*h+(t()-.5)*.16,u=s*(.78+.26*Math.sin(h*2.6))*(.9+t()*.18),f=nt("#48852f","#86b651",(n?.12:.18)+.5*h*t()+t()*.2),d=Pe(f,n?.6:.5),m=Ue(B(0,0,0),c,l*.35,l*1.7+.15,u,n?2:4,1.3);if(In(i,m,c,x=>n?u*[.015,.075,.01][Math.round(x*2)]:.0022*(1-x*.6),d,f,{cup:.1}),!n)for(let x=0;x<5;x++){let p=.38+x*.145,g=Math.min(3,Math.floor(p*4)),_=m[g].clone().lerp(m[g+1],p*4-g),y=m[g+1].clone().sub(m[g]).normalize(),M=B(-Math.sin(c),0,Math.cos(c)),v=u*.26*Math.pow(Math.sin(Math.PI*(.24+.15*x)),.8);for(let b of[-1,1]){let S=y.clone().multiplyScalar(.6).addScaledVector(M,b*.85).addScaledVector(sn,(t()-.4)*.3).normalize(),w=f.clone().lerp(At("#93bd5c"),t()*.5);rn(i,_,S,S.clone().cross(sn).normalize(),v,v*.13,d,w,.12);for(let A of[-.7,.7]){let E=S.clone().addScaledVector(S.clone().cross(sn).normalize(),A).normalize();rn(i,_.clone().addScaledVector(S,v*.35),E,E.clone().cross(sn).normalize(),v*.6,v*.1,d,w,.12)}}}}}function e_(i,t,e,n){let s=Pt([.17,.23,.46,.66,.6],e),r=Pt([.0022,.004,.0075,.0095,.008],e),a=Pt([3,4,7,9,8],e),o=Pt([0,0,.014,.034,.043],e),h=e===4&&t()<.8,c=t()*xt,l=e===4?.35+t()*.4:e===3?.04:0;n<2&&qn(i,Math.max(.034,o*1.15)),o&&n<2&&qi(i,o,.9,B(0,o*.35,0),(f,d)=>nt("#c79a62","#e6d3aa",Et(.4,1,f)*.6+.2*Math.abs(Math.sin(d*5))),n);let u=o?o*1.15:.01;for(let f=0;f<a;f++){let d=f/Math.max(1,a-1),m=(s-u)*(.7+.34*Math.sin(d*2.7))*(.9+t()*.18),x=nt("#4a8138","#5a9163",t()).lerp(At("#c9b06a"),l*(.5+t()*.6)),p=Pe(nt("#a9c26c","#5a9163",.6),.7),g=x.clone().lerp(At("#c3b56e"),e>3?.5:e>2?.2:.12);if(h){let M=c+(t()-.5)*.8,v=Ue(B(0,u,0),M,.5,1.75,m,4,.5);v.forEach(b=>{b.y=Math.max(b.y,.012+.012*d)}),n?In(i,[v[0],v[2],v[4]],M,b=>r*1.5*(1-b*.8),p,g,{cup:.1}):i.tube(v,[r*.8,r*1,r*.9,r*.6,r*.05],b=>x.clone().lerp(g,b),3);continue}let _=c+(f%2?0:Math.PI)+(t()-.5)*1.5,y=(.72-.55*d)*(e===1?1.25:1);n?kn(i,_,m*Math.cos(y*.8)+u,m*Math.sin(y),r*1.5,0,0,.06,p,g,2):i.tube(Ue(B(0,u*.8,0),_,y*.4,y*1.35+(t()<.25&&e>1?.8:0),m,4,1.6),[r*.72,r*1.1,r*1,r*.68,r*.05],M=>M<.4?p.clone().lerp(x,M*2.5):x.clone().lerp(g,(M-.4)*1.6),3)}}function n_(i,t,e,n){let s=Pt([0,0,0,.066,.097],e),r=Pt([.1,.2,.3,.31,.31],e),a=Pt([5,9,14,14,13],e);if(yr(i,t,n,{n:a,L:r,W:.45,tilt:Pt([[1,.35],[1.25,.3],[1.42,.22],[1.55,1],[1.6,1.25]],e),prof:Mr(.3,.56),colors:["#4f8162","#7da67f"],rib:"#d3dfc2",cup:.24,wave:.13,bend:e<3?1.1:1,y:.015,foot:.01+.005*e,inner:e<3?.62:.74,fade:e===4?["#a8a95e",.12]:null}),!s)return;let o=.016+s*.74;if(qi(i,s*.98,.76,B(0,o,0),h=>nt("#658c66","#8db58a",Et(.2,.8,h)),n),!n)for(let h=0;h<5;h++)tu(i,t,s,.76,o,h*2.4+(t()-.5)*.4,nt("#77a57a","#94bb90",t()),At("#c3d8b8"),{off:.02+.014*(5-h),high:-.42+.1*h,low:2.6})}function i_(i,t,e,n){let[s,r]=Pt([[0,0],[0,0],[0,0],[1.5,.078],[1.7,.1]],e),a=Pt([.11,.23,.34,.36,.37],e),o=Pt([5,11,17,16,16],e);if(yr(i,t,n,{n:o,L:a,W:.31,tilt:Pt([[.95,.3],[1.1,.25],[1.05,.12],[1.18,.34],[1.3,.4]],e),prof:Mr(.42,.66),colors:["#467f34","#7bad50"],rib:"#f1f2df",cup:.3,wave:.2,bend:1.2,y:.01,foot:.006+.0035*e,inner:.7,fade:e===4?["#b4ad62",.16]:null}),!r)return;let h=.01+r*s*.95;if(qi(i,r*.97,s,B(0,h,0),c=>nt("#a7bd7e","#7fa856",Et(.2,.9,c)),n),!n)for(let c=0;c<6;c++)tu(i,t,r,s,h,c*2.4+(t()-.5)*.4,nt("#689a46","#8ab463",t()),At("#d3dcb0"),{span:.95,low:2.75,high:-.3+.12*(c%3),off:.02+.012*(6-c)})}function s_(i,t,e,n){let s=Pt([0,0,0,.062,.084],e),r=Pt([.085,.145,.195,.205,.21],e),a=Pt([5,10,16,14,12],e);if(n<2&&qn(i,.042),yr(i,t,n,{n:a,L:r,W:.5,tilt:Pt([[1,.3],[1.15,.2],[1.25,.15],[1.4,.7],[1.48,.95]],e),prof:Mr(.25,.66,.42),colors:["#5d9340","#8bb95c"],rib:"#e3ebc3",cup:.26,wave:.34,bend:1.15,y:.008,foot:.004+.002*e,inner:.65}),!s)return;let o=.008+s*.74;if(qi(i,s*.97,.75,B(0,o,0),h=>nt("#b4cc84","#9ac468",h),n),!n)for(let h=0;h<6;h++)tu(i,t,s,.75,o,h*2.4+(t()-.5)*.4,nt("#8bbb54","#b0d27c",t()),At("#d3e1a8"),{off:.03+.014*(6-h),high:-.25+.12*(h%3),low:2.6})}function r_(i,t,e,n){let s=Pt([.04,.07,.14,.26,.33],e),r=Pt([.12,.26,.44,.53,.55],e),a=Pt([0,0,0,.04,.074],e),o=Pt([5,9,14,15,15],e),h=n?n>1?6:10:o,c=.009+.0035*e;n<2&&i.tube([B(0,-.01,0),B(0,s*.55,0),B(0,s+.02,0)],()=>c,f=>nt("#8fae7d","#a9c49a",f),n?4:6);let l=f=>f<.3?.12+.08*Math.abs(Math.sin(f*22)):.2+.8*Et(.3,.55,f)*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(f-.6)/.4001),2.3)))-.19*Et(.8,1,f);for(let f=0;f<h;f++){let d=f/Math.max(1,h-1),m=f*2.4+(t()-.5)*.4,x=r*(.8+.25*Math.sin(d*2.6))*(1-(e<3?.3:.42)*d),p=1.15-(e<3?.8:e===3?.5:.32)*d+(t()-.5)*.14,g=nt("#46785f","#6f9a80",t()),_=Ue(B(Math.cos(m)*.01,s*(.25+.72*d),Math.sin(m)*.01),m,p*.7,p*1.25+.15,x,n?n>1?2:3:6,1.4);In(i,_,m,y=>x*.24*(n>1?[.25,1.35,.2][Math.round(y*2)]:l(y)*(n?1.2:1)),Pe(nt("#a8bd98","#5b866a",.75),dt(.5,.85,d)),g,{rib:n?null:At("#c3d2ba"),cup:.2,cols:n?1:2,wave:n?0:.18,seed:t()*9})}if(!a)return;let u=s+a*.75;if(n)return qi(i,a,.8,B(0,u,0),f=>nt("#33573a","#557f50",f),n);for(let f=0,d=e===4?15:9;f<d;f++){let m=Math.sqrt((f+.5)/d),x=f*2.4,p=m*1.35,g=B(Math.sin(p)*Math.cos(x),Math.cos(p)*.8,Math.sin(p)*Math.sin(x)),_=a*(e===4?.36:.42);Xn(i,Array.from({length:5},(y,M)=>[_*Math.sin(Math.PI*M/4)*(1+.1*(M%2)),-_*Math.cos(Math.PI*M/4)]),6,(y,M)=>nt("#3b6643","#6d9763",y*.6+.25*Math.abs(Math.sin(M*3+f))),g.multiplyScalar(a-_*.55).add(B(0,u,0)))}}function a_(i,t,e,n){let s=Pt([.03,.075,.14,.22,.27],e),r=Pt([2,4,7,10,12],e);if(!e){for(let h of[0,Math.PI])kn(i,h+t()*.4,.012,s,.0028,0,0,0,At("#79b04c"),At("#9cc76a"),1);return}let a=n?Math.ceil(r*.5):r,o=Pt([0,[1,.3],[1,.2],[.95,.12],[.9,.1]],e);for(let h=0;h<a;h++){let c=h/Math.max(1,a-1),l=h*2.4+(t()-.5)*.44,u=s*(1-.25*c)*(.92+t()*.14),f=o[0]+(o[1]-o[0])*c,d=nt("#3b7a3a","#5f9f4c",t()),m=Ue(B(0,.003,0),l,f*.55,f*1.35,u,n?2:4,1.2);In(i,m,l,x=>u*.25*(n?[.12,1.05,.25][Math.round(x*2)]:[.07,.09,.85,1,.1][Math.round(x*4)]),Pe(nt("#8fbf62","#4f9440",.3),dt(.45,.8,c)),d,{cup:.16})}}function o_(i,t,e,n){let s=Pt([.035,.15,.28,.38,.41],e),r=Pt([2,5,9,14,17],e),a=Pt([0,0,.006,.05,.11],e),o=Pt([0,.003,.009,.028,.04],e);if(!e){for(let c of[0,Math.PI])rn(i,B(0,.012,0),B(Math.cos(c+.3),.35,Math.sin(c+.3)).normalize(),B(-Math.sin(c+.3),0,Math.cos(c+.3)),s,s*.45,At("#6aa53e"),At("#92c25c"),.2);return}a>.02&&Xn(i,[[o,-.03],[o*.99,a*.55],[o*.88,a*.92],[o*.4,a+.004]],n?n>1?5:7:12,c=>nt("#f0efe2","#a9c67c",Et(.35,.95,c)*.75));let h=n?n>1?6:Math.round(r*.65):r;for(let c=0;c<h;c++){let l=c/Math.max(1,h-1),u=c*2.4+(t()-.5)*.5,f=1-.72*l+(t()-.5)*.16,d=s*(.8+.28*Math.sin(l*2.5))*(.9+t()*.16),m=nt("#41803a","#6ba548",t()),x=Ue(B(Math.cos(u)*o*.3,a,Math.sin(u)*o*.3),u,f*.5,f*1.35+.1,d,n?n>1?2:3:6,1.3);n?In(i,x,u,p=>d*.17*(n>1?[.2,1,.3][Math.round(p*2)]:[.15,.7,1.05,.35][Math.round(p*3)]),Pe(m,.5),m,{cup:.12}):vr(i,t,x,{pairs:e===1?3:6,size:e>1?.18:.22,slim:.3,start:.2,tip:1.7,thick:.0012*(1+e*.55),c:m,stalk:At("#a9c77c"),droop:.12})}}function c_(i,t,e,n){let s=Pt([.035,.13,.29,.52,.42],e),r=Pt([1,3,4,5,4],e),a=Pt([2,5,8,10,9],e),o=e===4?.75:0;for(let h=0;h<(n>1?Math.min(3,r):r);h++){let c=xt*h/r+(t()-.5)*.8,l=(.12+t()*.28)*(e===4?2.4:1),u=Ue(B(Math.cos(c)*.012*(r>1),-.01,Math.sin(c)*.012*(r>1)),c,l*.5,l*1.3,s*(.88+t()*.2)+.01,4,1.4),f=nt("#7ea257","#b9a566",o);n<2&&i.tube(u,m=>(.003+.0012*e)*(1-.5*m),()=>f,3);let d=n?n>1?3:Math.ceil(a*.6):a;for(let m=0;m<d;m++){let x=.22+.76*(m+.5)/d,p=Math.min(3,Math.floor(x*4)),g=u[p].clone().lerp(u[p+1],x*4-p),_=c+m*2.4,y=Math.min(.26,.055+s*.42)*(.75+.4*Math.sin(x*2.6))*(.85+t()*.25),M=1.05-.45*x+o*.8,v=nt("#45803d","#73a955",t()).lerp(At("#ab9a58"),o*(.3+t()*.8)).multiplyScalar(dt(.72,1,x));if(n){let b=B(Math.sin(M*1.1)*Math.cos(_),Math.cos(M*1.1),Math.sin(M*1.1)*Math.sin(_));rn(i,g,b,B(-Math.sin(_),0,Math.cos(_)),y*(n>1?1.5:1.1),y*(n>1?.62:.42),Pe(v,.6),v,.3)}else vr(i,t,Ue(g,_,M*.7,M*1.4+.2,y,3,1.2),{pairs:2,size:.34,slim:.36,start:.35,tip:1.2,thick:.0022,c:v,stalk:At("#8fae62"),droop:.2,ends:.7,tube:!1})}if(e===3&&n<2)for(let m=0;m<(n?1:4);m++){let x=u[4].clone().add(B((t()-.5)*.08,.02+t()*.05,(t()-.5)*.08));oi(i,t,x,n?.03:.018,At("#f3eef8"),At("#e8c04a"),n?3:5)}}}function l_(i,t,e,n){let s=Pt([.06,.26,.56,1.3,.95],e),r=Pt([1,3,5,7,5],e),a=Pt([.035,.13,.23,.34,.28],e),o=e===4,h=c=>.62+.3*Math.exp(-((c/.38)**2))+.16*Math.cos(c)**2+.07*Math.exp(-(((Math.abs(c)-2.45)/.4)**2))-.5*Math.exp(-(((Math.abs(c)-Math.PI)/.2)**2));for(let c=0;c<r;c++){let l=c/Math.max(1,r-1),u=c*2.4+(t()-.5),f=(.42-.34*l)*(o?1.5:1),d=s*(.72+.32*Math.sin(.6+l*1.6))*(.92+t()*.14),m=Ue(B(Math.cos(u)*.012,-.01,Math.sin(u)*.012),u,f*.3,f*1.5,d,n?2:5,1.3),x=.004+.0032*(e+1),p=o?nt("#7f9650","#bfa964",t()*.95):nt("#4b9144","#80b862",t());i.tube(m,g=>x*(1.35-.95*g),g=>nt("#b7c98a","#7fa65a",Et(.05,.5,g)).multiplyScalar(dt(.6,1,g)),n?3:5),Ds(i,m.at(-1),u+(t()-.5)*.5,.55+(t()-.4)*.4+(o?.3:0),a*(.85+t()*.23)*(.8+.3*Math.sin(.5+2.2*l)),h,n?n>1?7:9:16,p,Pe(p,.92).lerp(At("#cfe0ac"),.35),.32,n?1:2)}}function cl(i,t,e,n,s,r,a,o,h=.012){let c=t()*9,l=Array.from({length:s+1},(u,f)=>B(h*Math.sin(f*1.1+c)*(f?1:0),e*f/s,h*Math.cos(f*1.3+c)*(f?1:0)));return r<2&&i.tube(l,u=>n*(1.1-.6*u),u=>nt(a,o,u),r?3:5),u=>{let f=Math.min(s-1,Math.floor(u*s));return l[f].clone().lerp(l[f+1],u*s-f)}}function h_(i,t,e,n){let s=Pt([.22,.55,1,1.5,1.75],e);n<2&&qn(i,.05);let r=cl(i,t,s,.004+.0022*e,n?5:12,n,"#7e9a55","#8fb560"),a=Pt([0,0,0,.12,.24],e),o=Math.max(5,Math.round(s/.078)),h=n?Math.max(4,Math.round(o*(n>1?.6:.8))):o;for(let c=0;c<h;c++){let l=(c+.7)/h;if(l<a)continue;let u=c*2.4+(t()-.5)*.6,f=Math.min(.4,.11+s*.36)*(.6+.5*Math.sin(Math.PI*Math.min(1,.28+.62*(1-l))))*(.88+t()*.22),d=nt("#356b34","#5c8f45",t()*.8+l*.2).multiplyScalar(dt(.75,1,l)),m=Ue(r(l),u,1+(t()-.5)*.3,1.95,f,n?2:5,1.2);n?In(i,m,u,x=>f*(n>1?.34:.26)*[.25,1,.3][Math.round(x*2)],Pe(d,.65),d,{cup:.05}):vr(i,t,m,{pairs:4,size:.36,slim:.38,start:.2,tip:1.15,thick:.0032,c:d,stalk:At("#7f9f56"),droop:.15,ends:.6})}for(let c=0;c<Pt([0,1,3,5,6],e);c++){let l=.34+c*.255;if(l>s-.06)continue;let u=(t()<.5?0:Math.PI)+Math.PI/2+(t()-.5)*1.4,f=r(l/s).add(B(Math.cos(u)*.075,-.035,Math.sin(u)*.075)),d=Pt([0,0,1.1-c,3-c,5.2-c],e);for(let m=0;m<(n?2:4);m++){let x=u+(m-1.5)*1.5,p=f.clone().add(B(Math.cos(x)*.035,-.028*m,Math.sin(x)*.035));if(d<=0){n<2&&oi(i,t,p,n?.03:.02,At("#f0d24a"),At("#e0b030"),n?3:5);continue}let g=Math.min(.045,.022+.009*d)*(n?1.25:1),_=e===3?0:d>3.4?2:d>2.6&&m<2?1:0,y=["#a9c670","#dd8c42","#d23a26"][_];(n<2||_)&&qi(i,g,.84,p.add(B(0,-g,0)),M=>nt(y,_?"#a8542c":"#8fae45",Et(.75,1,M)*.6),n?2:1)}}}function u_(i,t,e,n){let s=Pt([.16,.6,1.1,1.6,1.8],e);n<2&&qn(i,.05);let r=.21,a=m=>(m.z-=m.y*r,m),o=cl(i,t,.001,.001,1,2),h=26,c=t()*9,l=m=>a(B(.03*Math.sin(m*h*.55+c)*Math.min(1,m*4),m*s,0));n<2&&i.tube(Array.from({length:n?5:11},(m,x)=>l(x/(n?4:10))),m=>.0055*(1.1-.5*m),()=>At("#7ea257"),n?3:4);let u=Math.max(4,Math.round(s/.068)),f=n?Math.max(4,Math.round(u*(n>1?.55:.8))):u,d=m=>.78+.16*Math.cos(m*5)*(Math.abs(m)<2.3?1:.3)+.1*Math.cos(m)-.62*Math.exp(-(((Math.abs(m)-Math.PI)/.28)**2));for(let m=0;m<f;m++){let x=(m+.8)/f;if(e===4&&x<.14)continue;let p=l(Math.min(1,x)),g=Math.PI/2+(m%2?1.15:-1.15)*(.5+t()*.75),_=Pt([.075,.1,.122,.122,.122],e)*(.55+.5*Et(0,.3,1-x))*(.85+t()*.25)*(n>1?1.35:1),y=nt("#4a8a40","#7bb258",t()).multiplyScalar(dt(.8,1,x)),M=p.clone().add(B(Math.cos(g)*_*.7,_*.1,Math.sin(g)*_*.7));if(Ds(i,M,g,.5+(t()-.4)*.5,_,d,n?n>1?5:8:15,y,Pe(y,.8).lerp(At("#b3cc85"),.3),.22,1),!(n>1)&&(e>1&&t()<(n?.25:.42)&&oi(i,t,p.clone().add(B((t()-.5)*.06,-.01,.05)),.028,At("#f2cf38"),At("#e09a22"),n?3:5),e>2&&x<(e===3?.5:.85)&&t()<(e===3?.3:.45))){let v=p.clone().add(B((t()-.5)*.07,.01,.1)),b=t()<.3?.6+t()*.4:1.1;i.tube([v,v.clone().add(B(.004,-.07*b,.004)),v.clone().add(B(.01,-.15*b,.01)),v.clone().add(B(.018,-.21*b,.016))],[.007*b,.016*b,.0165*b,.006*b],S=>nt("#2f6934","#6f9f52",Et(.6,1,S)*.6),n?4:7)}}}function Jd(i,t,e,n,s){let r=s.H[e],a=Math.min(r*.55,s.fork),o=s.trunk*(.6+.4*(e+1));qn(i,.05),i.tube([B(0,-.01,0),B(.004,a*.5,.003),B(0,a,0)],c=>o*(1.15-.25*c),()=>At(s.bark),n?3:6);let h=(c,l,u,f)=>{let d=bn(t,s.leaf).multiplyScalar(dt(.72,1,f)),m=.95+(t()-.5)*.5;if(n>1)return rn(i,c,B(Math.sin(1.3)*Math.cos(l),Math.cos(1.3),Math.sin(1.3)*Math.sin(l)),B(-Math.sin(l),0,Math.cos(l)),u*1.25,u*s.W*1.3,Pe(d,.65),d,.35);let x=Ue(c,l,m*.9,m+1,u,n?2:4,1.2);In(i,x,l,p=>u*s.W*(n?[.15,1.1,.25][Math.round(p*2)]:[.05,.8,1.02,.66,.05][Math.round(p*4)]),Pe(d,.62),d,{rib:n?null:At(s.vein),cols:n?1:2,cup:.12,wave:n?0:.14,seed:t()*9})};if(e<2)for(let c=0,l=s.young[e];c<l;c++)h(B(0,a*(.25+.75*c/l),0),c*2.4+(t()-.5)*.6,s.size[e]*(.75+.3*c/l),.6+.4*c/l);for(let[c,l]of e?s.arms:[[t()*xt,.05]]){let u=c+(t()-.5)*.3,f=Ue(B(0,a,0),u,l*.9,l,r-a,6),d=(x,p)=>{let g=x.length-1,_=Math.min(g-1,Math.floor(p*g));return x[_].clone().lerp(x[_+1],p*g-_)},m=[];if(n<2&&i.tube(f,x=>o*.8*(1-.68*x),x=>nt(s.bark,s.shoot,x),n?3:4),e>1)for(let x=0;x<(n>1?2:5);x++){let p=(x+1)/6,g=Ue(d(f,p),u+(x%2?1:-1)*(.9+t()*.8),.75,1.05,s.side[e]*(.7+t()*.4)*(1.1-p*.5),3);n<1&&i.tube(g,_=>o*.42*(1-.6*_),()=>At(s.shoot),3),m.push(g)}[f,...m].forEach((x,p)=>{let g=p?s.side[e]:r-a,_=Math.max(n>1?2:3,Math.round(g/(s.gap*(p?1.1:1))*(n?n>1?.45:.7:1)));for(let y=0;y<_;y++){let M=(y+.6)/_,v=d(x,M),b=y*2.4+(t()-.5)*.8+p;h(v,b,s.size[e]*(.75+t()*.35)*(1-.35*M)*(n>1?1.25:1),p?1:.8),n<2&&e&&t()<s.bloom*(e===1?3:1)&&oi(i,t,v.clone().add(B(Math.cos(b+1.6)*.03,-.012,Math.sin(b+1.6)*.03)),s.flower[1],At(s.flower[0]),At(s.flower[2]),n?3:5),e>2&&M<.8&&n<2&&t()<s.fruit[e]&&s.hang(i,t,v.clone().add(B(Math.cos(b+1.9)*s.out,-.02,Math.sin(b+1.9)*s.out)),n)}})}}var $d={out:.06,trunk:.0042,young:[5,6],H:[.27,.52,.8,1.15,1.45],fork:.26,arms:[[Math.PI,.52],[0,.52],[-Math.PI/2,.16]],side:[0,0,.16,.24,.3],gap:.062,size:[.16,.24,.29,.31,.31],W:.31,bloom:.09,fruit:[0,0,0,.18,.26],bark:"#5a4550",shoot:"#6a4a72",vein:"#8a8e8c",leaf:["#3c6e40","#669653"],flower:["#a582c8",.024,"#eec23a"],hang:(i,t,e,n)=>{let s=.7+t()*.4;i.tube([e,e.clone().add(B(0,-.02*s,0)),e.clone().add(B(.004,-.07*s,.003)),e.clone().add(B(.012,-.13*s,.008)),e.clone().add(B(.02,-.165*s,.012))],[.006,.019*s,.026*s,.031*s,.008*s],r=>nt("#4b3a5c","#2c1a3c",Et(0,.25,r)),n?5:9)}},f_={out:.085,trunk:.0032,young:[7,7],H:[.26,.4,.58,.78,1],fork:.19,arms:[[.2,.5],[Math.PI+.2,.5],[Math.PI/2,.42],[-Math.PI/2,.42]],side:[0,0,.12,.2,.25],gap:.042,size:[.11,.14,.17,.18,.18],W:.28,bloom:.12,fruit:[0,0,0,.09,.15],bark:"#6d8a4a",shoot:"#7ea257",vein:"#a5c57e",leaf:["#33743a","#5b9f4b"],flower:["#f6f5ec",.016,"#c9c7a8"],hang:(i,t,e,n)=>{let s=.8+t()*.35,r=nt("#3f8a38","#5da844",t()*.7);Xn(i,n?[[.012,.004],[.026*s,-.02],[.004,-.086*s]]:[[.003,.008],[.012,.001],[.0235*s,-.012],[.0235*s,-.032*s],[.017*s,-.068*s],[.004,-.086*s]],n?5:9,(a,o)=>Pe(r,.82+.18*Math.abs(Math.cos(o*1.5))),e)}},d_=(i,t,e,n)=>Jd(i,t,e,n,$d),p_=(i,t,e,n)=>Jd(i,t,e,n,f_),m_=()=>At("#4f8a64"),Xi=(i,t,e,n=.0055)=>i.tube([t,e],()=>n,m_,4),ol={tomato:(i,t)=>Xi(i,B(.016,-.02,0),B(.016,t?1.9:.5,0)),cucumber:i=>Xi(i,B(.1,-.05,.04),B(.1,1.95,-.43)),nasu:(i,t)=>{if(!t)return Xi(i,B(.018,-.02,0),B(.018,.34,0),.005);for(let[e,n]of $d.arms){let s=B(Math.sin(n)*Math.cos(e),Math.cos(n),Math.sin(n)*Math.sin(e)),r=B(0,.27,0);Xi(i,r.clone().addScaledVector(s,-.27/s.y),r.clone().addScaledVector(s,1.34/s.y),.005)}},piman:(i,t)=>Xi(i,B(.018,-.02,0),B(.018,t?1.05:.34,0),.005)},Be=(...i)=>i;var Kd={negi:{shape:Q2,pitch:1,rows:Be(0),step:()=>.05,bed:j2,lod:[2.6,8.5],k:14,far:(i,t,e,n,s)=>_r(i,t,{n:22,long:n,wide:.06,tall:Pt([.165,.34,.42,.47,.52],e),w:Pt([.006,.01,.014,.017,.019],e),lean:Pt([.03,.06,.09,.11,.13],e),low:Pe(At("#4f8c66"),.5),high:["#477f55","#6b9c6b"]},s)},carrot:{shape:t_,pitch:.6,rows:Be(-.05,.05),step:i=>Pt([.025,.05,.1,.1,.1],i),bed:i=>ze(.115,.27,Pt([.085,.09,.115,.12,.115],i)),lod:[1.9,6],k:i=>Pt([24,12,8,7,7],i),cover:3,far:(i,t,e,n,s)=>_r(i,t,{n:Pt([16,20,26,32,34],e),long:n,wide:.05+Pt([0,.06,.15,.27,.31],e),tall:Pt([.02,.11,.21,.32,.36],e),w:Pt([.004,.012,.018,.024,.026],e),lean:Pt([.015,.05,.09,.13,.15],e),low:Pe(At("#4a8436"),.7),high:["#5f9448","#86b063"]},s)},onion:{shape:e_,pitch:1.5,rows:Be(-.36,-.12,.12,.36),step:()=>.15,bed:()=>ze(.5,.63,.1),film:.56,lod:[2.4,8],k:4,far:(i,t,e,n,s)=>_r(i,t,e===4?{n:26,long:n,wide:.26,tall:.2,w:.011,lean:.3,low:At("#8f8f52"),high:["#9aa85a","#c9bb74"]}:{n:14,long:n,wide:.05,tall:Pt([.16,.22,.44,.62,0],e),w:Pt([.004,.007,.011,.014,0],e),lean:Pt([.05,.08,.13,.16,0],e),low:Pe(At("#4f8a48"),.55),high:["#548a48","#93ad6c"]},s)},hakusai:{shape:i_,pitch:.6,rows:Be(0),step:()=>.42,bed:i=>ze(.125,.275,i?.115:.1),lod:[3.6,10],k:2,cover:3},cabbage:{shape:n_,pitch:.6,rows:Be(0),step:()=>.36,bed:i=>ze(.125,.275,i?.115:.1),lod:[3.4,10],k:2,cover:3},broccoli:{shape:r_,pitch:.6,rows:Be(0),step:()=>.4,bed:i=>ze(.125,.275,i?.115:.1),lod:[3.4,10],k:2,cover:2},lettuce:{shape:s_,pitch:1.31,rows:Be(-.3,0,.3),step:()=>.3,bed:()=>ze(.4,.52,.1),film:.46,lod:[3,9],k:2},spinach:{shape:a_,pitch:1.43,rows:Be(-.4,-.24,-.08,.08,.24,.4),step:i=>Pt([.025,.04,.06,.06,.06],i),bed:()=>ze(.47,.6,.055),lod:[2,5.5],k:i=>Pt([24,16,10,10,10],i),cover:3,far:(i,t,e,n,s)=>_r(i,t,{n:Pt([12,12,12,14,14],e),long:n,wide:.04+Pt([0,.03,.06,.09,.11],e),tall:Pt([.02,.06,.12,.18,.22],e),w:Pt([.004,.018,.032,.045,.052],e),lean:Pt([.01,.03,.05,.08,.09],e),low:Pe(At("#3f7d3c"),.7),high:["#4f8d47","#79b362"]},s)},daikon:{shape:o_,pitch:.6,rows:Be(0),step:i=>Pt([.09,.135,.27,.27,.27],i),bed:i=>ze(.11,.26,Pt([.1,.105,.125,.135,.135],i)),lod:[2.5,8],k:i=>i<2?4:2,cover:3},potato:{shape:c_,pitch:.7,rows:Be(0),step:()=>.3,bed:i=>ze(.07,.31,Pt([.075,.09,.17,.21,.195],i)),lod:[3.4,9],k:2,cover:3},satoimo:{shape:l_,pitch:1,rows:Be(0),step:()=>.45,bed:i=>ze(.09,.4,Pt([.07,.08,.16,.22,.21],i)),lod:[4.5,12],k:1,cover:3,wall:3,clear:.75},tomato:{shape:h_,clear:.68,pitch:1.75,rows:Be(-.29,.29),step:()=>.49,bed:()=>ze(.46,.58,.15),film:.53,lod:[3.2,9],k:1,wall:1,pole:ol.tomato,stay:!0,bar:i=>i?[[-.29,1.84],[.29,1.84]]:[]},cucumber:{shape:u_,clear:.55,pitch:1.85,rows:Be(-.43,.43),step:()=>.49,bed:()=>ze(.5,.62,.15),film:.57,lod:[3.8,11],k:1,wall:0,pole:ol.cucumber,stay:!0,face:!0,bar:()=>[[0,1.92]],net:.4},nasu:{shape:d_,clear:.55,pitch:1.7,rows:Be(0),step:()=>.6,bed:()=>ze(.46,.58,.15),film:.53,lod:[3.2,9],k:1,wall:2,pole:ol.nasu,stay:!0,along:!0},piman:{shape:p_,clear:.55,pitch:1.35,rows:Be(0),step:()=>.49,bed:()=>ze(.32,.44,.15),film:.39,lod:[2.7,8],k:1,wall:3,pole:ol.piman,stay:!0}};var Ci=(i,t)=>{let e=i.length-1,n=Math.min(e-1,Math.max(0,Math.floor(t*e)));return i[n].clone().lerp(i[n+1],t*e-n)},dn=(i,t)=>B(Math.sin(t)*Math.cos(i),Math.cos(t),Math.sin(t)*Math.sin(i));var eu=(i,t,e,n,s,r,a,o,h,c,l)=>i.tube(Ue(t,e,n,s,r,l?2:c?c*2:5),u=>Math.max(8e-4,a*Math.pow(Math.sin(Math.PI*fe(.06+.9*u,0,1)),.45)*(c&&!l?.8+.2*Math.abs(Math.sin(Math.PI*c*u)):1)),u=>nt(o,h,u),l?4:5),Ii=!1,nu=i=>{Ii=i},ll=i=>i.filter((t,e)=>e%2===0||e===i.length-1);function Qd(i,t,e,n,s,r,a,{n:o=3,W:h=.32,low:c,high:l,rib:u,wave:f=0,cup:d=.14,prof:m=Mr(.25,.42,.8)}){if(a>1)return rn(i,e,dn(n,s),B(-Math.sin(n),0,Math.cos(n)),r*1.7,r*h*2.4,c,l,.3);for(let[x,p,g]of o===4?[[.42,1,.3],[-.42,1,.3],[1.5,.92,0],[-1.5,.92,0]]:[[0,1.08,.28],[1.35,.95,0],[-1.35,.95,0]]){let _=n+x+(t()-.5)*.2,y=e.clone().addScaledVector(dn(n,s),r*g),M=r*p*(.92+t()*.14),v=l.clone().multiplyScalar(.93+t()*.12);if(a){rn(i,y,dn(_,s+.1),B(-Math.sin(_),0,Math.cos(_)),M,M*h*1.15,c,v,.25,sn,!0);continue}In(i,Ue(y,_,s*.9,s+.55,M,Ii?2:4),_,b=>M*h*m(b),c,v,{rib:u,cup:d,cols:2,wave:f,seed:t()*9,soft:.4})}}function iu(i,t,e,n,s){let r=s.H[e],a=e===4&&s.dry||0,o=f=>nt(s.leaf[0],s.leaf[1],f).lerp(At("#b9a950"),a*(.4+t()*.9)),h=nt(s.stem[0],s.stem[1],a);if(s.hole&&n<2&&qn(i,.045),!e){i.tube([B(0,-.01,0),B(.002,r*.7,0)],()=>.0022,()=>h,4);for(let f of[.3,.3+Math.PI])rn(i,B(0,r*.62,0),dn(f,1.25),B(-Math.sin(f),0,Math.cos(f)),r*.42,r*.17,At("#86a94c"),At("#a7c766"),.1,sn,!0);for(let f of[1.9,1.9+Math.PI])rn(i,B(0,r*.72,0),dn(f,1),B(-Math.sin(f),0,Math.cos(f)),r*.62,r*.26,At(s.leaf[0]),At(s.leaf[1]),.25,sn,!0);return}let c=Ue(B(0,-.01,0),t()*xt,.02,.12,r*.96,6),l=[[c,1,0]],u=s.arms[e];for(let f=0;f<u;f++){let d=f*2.4+t()*.7,m=(s.fork||.08)+.42*f/u,x=r*(s.flat?1:(1-m)*(.78+t()*.2))/Math.cos(Math.min(1.1,s.open*.8));l.push([Ue(Ci(c,m),d,s.open*.75,s.open*(s.flat?1.45:.8),x,5),.62,d])}l.forEach(([f,d,m],x)=>{n<2&&i.tube(n||Ii?ll(f):f,_=>s.rad*(.45+.14*e)*d*(1.1-.65*_),()=>h,n||Ii?3:5);let p=Math.max(2,Math.round(s.nodes[e]*(x?.62:1)*(n?n>1?.55:.52:1))),g=n===1?1.2:1;for(let _=0;_<p;_++){let y=.12+.88*(_+.7)/p,M=Ci(f,Math.min(1,y)),v=m+(_%2?Math.PI:0)+(t()-.5)*1.7+(x?Math.PI/2:0),b=s.size[e]*g*(.72+.42*Math.sin(Math.PI*(.12+.62*y)))*(.86+t()*.26),S=(s.flat?.55:.95)-.35*y+t()*.3,w=M.clone().addScaledVector(dn(v,S),b*s.stalk),A=e===4&&s.bare&&y<s.bare&&t()<.7;n<1&&!A&&i.tube([M,w],()=>.0013,()=>h,3);let E=o(.2+.6*y*t()+t()*.25).multiplyScalar(dt(.74,1,y));if(A||Qd(i,t,w,v,(s.flat?.95:1.15)+(t()-.4)*.5,b,n,{...s,low:Pe(E,.66),high:E,rib:At(s.rib)}),n<2&&(e===3||s.long&&e===4)&&t()<s.bloom&&oi(i,t,M.clone().add(B(Math.cos(v)*.012,.008,Math.sin(v)*.012)),s.flower[1]*(n?1.5:1),At(s.flower[0]),At(s.flower[2]),n?3:5),n<2&&e===4&&s.hang&&y>.1&&t()<s.fruit)for(let T=0;T<(n?1:s.bunch);T++)s.hang(i,t,M.clone(),v+1.6+T*.7+(t()-.5)*.5,n)}})}var g_=(i,t,e,n)=>iu(i,t,e,n,{hole:!0,H:[.05,.17,.42,.58,.7],arms:[0,0,3,5,5],nodes:[2,4,8,11,12],open:.52,size:[.03,.06,.088,.1,.1],stalk:.95,W:.33,rad:.0062,leaf:["#4b8a3a","#86b75a"],rib:"#b4cf8a",stem:["#86a85a","#a8a45c"],dry:.12,bloom:.3,flower:["#e6dcf0",.011,"#b58cc4"],fruit:.75,bunch:2,bare:.62,hang:(s,r,a,o,h)=>eu(s,a,o,1.5,2.75,.052*(.85+r()*.25),.0074,"#a3c765","#bcd97f",3,h)}),x_=(i,t,e,n)=>iu(i,t,e,n,{hole:!0,H:[.05,.13,.28,.4,.44],arms:[0,0,3,5,5],nodes:[2,3,6,8,9],open:.6,size:[.035,.075,.105,.118,.118],stalk:.85,W:.42,rad:.0055,leaf:["#4a8c3c","#82b856"],rib:"#b2d08a",stem:["#8bb062","#9db068"],dry:.05,bloom:.34,flower:["#f7f4ee",.014,"#e9dfb8"],fruit:.72,bunch:2,bare:.5,hang:(s,r,a,o,h)=>eu(s,a,o,1.6,3,.135*(.8+r()*.3),.0046,"#6fa548","#8cbf5c",0,h)}),__=(i,t,e,n)=>iu(i,t,e,n,{n:4,flat:!0,H:[.035,.1,.21,.29,.29],arms:[0,2,6,9,9],nodes:[2,4,8,10,10],open:.92,fork:.02,size:[.02,.032,.041,.045,.045],stalk:1,W:.33,rad:.005,leaf:["#4a8a3e","#86b75c"],rib:"#a9c987",stem:["#8fae60","#a59c5c"],dry:.42,bloom:.42,flower:["#f0b428",.012,"#e07f1e"]});function M_(i,t,e,n){let s=Pt([.1,.15,.52,.95,1.02],e),r=Pt([1,3,6,7,7],e),a=Pt([3,4,8,12,12],e),o=Pt([.035,.042,.062,.072,.072],e);for(let h=0;h<r;h++){let c=h*2.4+t()*.5,l=Ue(B(Math.cos(c)*.02*(r>1),-.01,Math.sin(c)*.02*(r>1)),c,e===1?.5:.13,e===1?.95:.18+t()*.1,s*(.86+t()*.16),5),u=nt("#8fa672","#a6b57e",t());n<2&&i.tube(n?ll(l):l,m=>(.0022+.0011*e)*(1.1-.4*m),()=>u,n?3:4);let f=n?Math.max(3,Math.round(a*(n>1?.45:.55))):a,d=e>2?.1:0;for(let m=0;m<f;m++){let x=d+(1-d)*(m+.8)/f,p=Ci(l,Math.min(1,x)),g=c+m*2.6+(t()-.5)*.7,_=nt("#5d8f68","#93b98a",t()*.7+.25*x),y=o*(.78+.4*Math.sin(Math.PI*(.15+.6*x)))*2.1*(n?1.2:1);if(n>1?rn(i,p,dn(g,1.05),B(-Math.sin(g),0,Math.cos(g)),y,y*.42,Pe(_,.68),_,.2):vr(i,t,Ue(p,g,.75,1.35,y,3),{pairs:n?1:2,size:.48,slim:.36,start:.18,tip:.95,thick:.0016,c:_,stalk:u,droop:.12,ends:.85,tube:!n}),e===3&&x>.25&&x<.85&&n<2)for(let M=0;M<(n?1:3);M++){let v=g+Math.PI+(M-1)*.6;oi(i,t,p.clone().add(B(Math.cos(v)*.018,.012,Math.sin(v)*.018)),.017,At("#f1ecee"),At("#3a2b40"),n?3:4)}if(e===4&&x>.2&&x<.72&&n<2&&t()<.5)for(let M=0;M<(n?1:2);M++)eu(i,p,g+Math.PI*.8+M*.5,.7,.28,.125*(.8+t()*.35),.0118,"#6fa04a","#8fbd62",4,n)}}}function tp(i,t,e,n,s){let r=s.H[e];s.hole&&n<2&&qn(i,.05);for(let a=0,o=s.stems[e];a<o;a++){let h=t()*9,c=(a-(o-1)/2)*s.spread,l=d=>B(c*Et(0,.35,d)*1+s.sway*Math.sin(d*8+h)*Math.min(1,d*3),d*r*(1-.12*(a%2)),.022*Math.sin(d*17+h)*Math.min(1,d*5));n<2&&i.tube(Array.from({length:n?6:Ii?9:13},(d,m)=>l(m/(n?5:Ii?8:12))),d=>s.rad*(1.1-.5*d),()=>At(s.stem),n?3:4);let u=Math.max(3,Math.round(r/s.gap)),f=n?Math.max(3,Math.round(u*(n>1?.55:.6))):u;for(let d=0;d<f;d++){let m=(d+.8)/f,x=l(Math.min(1,m)),p=(d+a)%2?1:-1,g=p*Math.PI/2+(t()-.5)*1.7,_=s.size[e]*(.62+.5*Et(0,.3,1-m))*(.84+t()*.28)*(n?n>1?1.35:1.22:1),y=bn(t,s.leaf).multiplyScalar(dt(.8,1.02,m));if(s.put(i,t,x,g,_,y,n),n>1)continue;let M=x.clone().add(B((t()-.5)*.05,0,p*.05));e>=s.from&&m>.25&&t()<s.bloom*(n?.7:1)*(e===4?.6:1)&&s.flower(i,t,M,n),e>2&&s.hang&&m>.12&&m<(e===3?.55:.9)&&t()<s.fruit[e]&&s.hang(i,t,M,p*Math.PI/2+(t()-.5),n,e===3?.45:.75+t()*.35)}}}var y_=(i,t,e,n)=>tp(i,t,e,n,{H:[.05,.13,.75,1.45,1.55],stems:[1,3,3,3,3],spread:.09,sway:.03,rad:.0026,gap:.062,size:[.022,.03,.05,.056,.056],stem:"#93b777",leaf:["#6a9d5c","#9cc288"],from:3,bloom:.55,fruit:[0,0,0,0,.62],put(s,r,a,o,h,c,l){if(l>1)return rn(s,a,dn(o,1.1),B(-Math.sin(o),0,Math.cos(o)),h*1.9,h*.95,Pe(c,.7),c,.2);for(let f of[.7,-.7])rn(s,a,dn(o+f,1),B(-Math.sin(o+f),0,Math.cos(o+f)),h*.85,h*.36,Pe(c,.72),c,.1,sn,!0);let u=Ue(a,o,.8,1.3,h*2,3);l||s.tube(u,()=>.001,()=>Pe(c,.95),3);for(let f of l?[.75]:[.5,.9])for(let d of[1.15,-1.15])rn(s,Ci(u,f),dn(o+d,1.2),B(-Math.sin(o+d),0,Math.cos(o+d)),h*.8,h*.3,Pe(c,.72),c,.1,sn,!0);l||s.tube(Array.from({length:7},(f,d)=>u[3].clone().add(B(Math.cos(o)*.008*d+Math.cos(d*1.5)*.004*(d>2),.006*d,Math.sin(o)*.008*d+Math.sin(d*1.5)*.004*(d>2)))),()=>6e-4,()=>At("#b4cf98"),3)},flower:(s,r,a,o)=>{for(let h of[0,1.2,-1.2]){let c=h+r()*.4;rn(s,a,dn(Math.PI/2*(a.z>0?1:-1)+c,.5),B(1,0,0),.019,.0105,At("#eef0e2"),At("#fdfcf6"),-.1,sn,!0)}},hang:(s,r,a,o,h,c)=>{let l=.064*c*1.1,u=o+(r()-.5)*.6,f=Ue(a,u,2.5,2.95,l,h?2:6);In(s,f,u,d=>.0072*Math.pow(Math.sin(Math.PI*fe(.05+.92*d,0,1)),.5),At("#7fb052"),At("#a3cb74"),{cup:.35,cols:2})}}),v_=i=>.5+.46*Math.pow(Math.abs(Math.cos(i*2.5)),.8)*(Math.abs(i)<2.4?1:.35)-.4*Math.exp(-(((Math.abs(i)-Math.PI)/.26)**2)),S_=(i,t,e,n)=>tp(i,t,e,n,{hole:!0,H:[.13,.55,1.25,1.72,1.75],stems:[1,2,4,5,5],spread:.22,sway:.05,rad:.0036,gap:.066,size:[.045,.068,.094,.1,.1],stem:"#86ad5e",leaf:["#4f963f","#8cc65c"],from:2,bloom:.3,fruit:[0,0,0,.13,.17],put:(s,r,a,o,h,c,l)=>Ds(s,a.clone().add(B(Math.cos(o)*h*.75,h*.15,Math.sin(o)*h*.75)),o,.55+(r()-.4)*.6,h,v_,l?l>1?6:10:20,c,Pe(c,.78).lerp(At("#bcd98c"),.25),.25,1),flower:(s,r,a,o)=>oi(s,r,a,.021,At("#f3cf35"),At("#e8a41f"),o?3:5),hang:(s,r,a,o,h,c)=>{let l=.2*c,u=a.clone().add(B(0,-.05*c,0));s.tube([a,u],()=>.0016,()=>At("#8fb35f"),3),Xn(s,Array.from({length:h?5:15},(f,d)=>{let m=d/(h?4:14);return[.026*Math.pow(c,.5)*Math.pow(Math.sin(Math.PI*fe(.05+.92*(1-m),0,1)),.62)*(h?1:1+.13*(d%2)),-l*(1-m)]}),h?6:12,(f,d)=>nt("#5f9c3c","#7db652",.35+.5*Math.abs(Math.sin(d*4+f*22))),u)}});function su(i,t,e,n,s){let r=s.L[e],a=s.arms[e],o=l=>s.bed(Math.min(s.half,Math.abs(l)))-s.bed(0),h=e===4&&s.dry||0;n<2&&qn(i,.05);let c=(l,u,f,d)=>{let m=bn(t,s.leaf).lerp(At("#b5a552"),h*t()*.8),x=l.clone().add(B(Math.cos(u)*f*.35,f,Math.sin(u)*f*.35));n<2&&i.tube(n?[l,x]:[l,l.clone().lerp(x,.55).add(B(-Math.cos(u)*f*.06,f*.08,-Math.sin(u)*f*.06)),x],()=>s.rad*.62,()=>At(s.stem),n?3:4),Ds(i,x,u,.28+(t()-.4)*.45,d*(n?n>1?1.35:1.15:1),s.rim,n?n>1?6:s.fine?10:8:Ii?Math.min(14,s.fine||12):s.fine||16,m,Pe(m,.8).lerp(At(s.vein),.3),.22,n?1:2)};for(let l=0,u=s.young[e];l<u;l++)c(B((t()-.5)*.03,0,(t()-.5)*.03),l*2.4+t()*.6,s.stalk[e]*(.7+t()*.4),s.size[e]*(.8+t()*.25));for(let l=0;l<a;l++){let u=(l%2?-1:1)*Math.PI/2+((l>>1)-(a>2?.5:0))*1*(l%2?1:-1)+(t()-.5)*.6,f=B(0,.01,0),d=[f.clone()],m=Math.max(4,Math.round(r/.09)),x=r/m*(.85+t()*.2);for(let g=0;g<m;g++)u+=(t()-.5)*.35,Math.abs(f.z)>s.half*.86&&Math.sign(Math.sin(u))===Math.sign(f.z)&&(u+=(Math.cos(u)>0?-1:1)*Math.sign(f.z)*.7),f.x+=Math.cos(u)*x,f.z+=Math.sin(u)*x,d.push(B(f.x,o(f.z)+.012+.008*Math.sin(g*1.3+l),f.z));n<2&&i.tube(n||Ii?ll(d):d,g=>s.rad*(1.15-.6*g),()=>At(s.stem),n||Ii?3:5);let p=Math.max(2,Math.round(r/s.gap*(n?n>1?.5:.6:1)));for(let g=0;g<p;g++){let _=(g+.6)/p,y=Ci(d,_),M=.62+.5*Et(0,.35,1-_),v=t()*xt;c(y,v,s.stalk[e]*M*(.75+t()*.5),s.size[e]*M*(.85+t()*.25)),n<2&&s.flower&&e>1&&e<4&&t()<s.bloom*(e===2?1:.4)&&oi(i,t,y.clone().add(B((t()-.5)*.06,s.stalk[e]*.55,(t()-.5)*.06)),s.flower[1]*(n?1.3:1),At(s.flower[0]),At(s.flower[2]),n?3:5)}s.fruit&&e>2&&l<s.fruit&&n<2?s.hang(i,t,Ci(d,.45+.12*l).add(B(.06,0,.02)),n,e===3?.55:1):s.fruit&&e===4&&l<s.fruit&&s.hang(i,t,Ci(d,.45+.12*l),2,1)}}var ru=(i,t,e)=>ze(t,e,i),b_=i=>.86+.1*Math.cos(i*5)*(Math.abs(i)<2.3?1:.3)-.62*Math.exp(-(((Math.abs(i)-Math.PI)/.26)**2)),w_=i=>{let t=Math.abs(i);return(.34+.66*Math.pow(Math.abs(Math.cos(t*1.5+0)),1.3)*(t<2.6?1:.5))*(1+.13*Math.cos(t*11))-.18*Math.exp(-(((t-Math.PI)/.3)**2))},E_=i=>{let t=Math.abs(i);return .66+.34*Math.exp(-((t/.42)**2))+.12*Math.exp(-(((t-2.3)/.5)**2))-.55*Math.exp(-(((t-Math.PI)/.24)**2))},T_=(i,t,e,n)=>su(i,t,e,n,{bed:ru(.12,.38,.55),half:1.15,L:[0,.45,1.5,2.1,2.1],arms:[0,2,3,3,3],young:[3,5,5,4,3],stalk:[.06,.12,.2,.24,.22],size:[.045,.085,.125,.14,.135],gap:.105,rad:.0048,stem:"#9bb86c",leaf:["#477f3b","#7aa957"],vein:"#cfdcae",rim:b_,bloom:.3,flower:["#f2b62c",.055,"#dd8a1c"],fruit:3,dry:.35,hang(s,r,a,o,h){let c=.095*h,l=.72,u=o?8:20,f=h<1?["#86b063","#5f9350"]:["#35643b","#55835a"];Xn(s,Array.from({length:o?5:9},(d,m)=>{let x=m/(o?4:8);return[c*Math.pow(Math.sin(Math.PI*fe(.03+.94*x,0,1)),.72),c*l*(1-Math.cos(Math.PI*x))]}),u,(d,m)=>nt(f[0],f[1],.25+.7*Math.abs(Math.sin(m*5))).lerp(At("#c9cfa0"),.1*Math.abs(Math.sin(m*13+d*9))),a.clone().add(B(0,-.012,0))),s.tube([a.clone().add(B(0,c*l*1.9,0)),a.clone().add(B(.012*h,c*l*1.9+.03*h,.004))],d=>.01*h*(1.2-.5*d),()=>At("#b6a87a"),5)}}),A_=(i,t,e,n)=>su(i,t,e,n,{bed:ru(.1,.38,.55),half:1.15,L:[0,.45,1.5,2.1,2.1],arms:[0,2,4,4,4],young:[3,5,4,3,3],stalk:[.04,.07,.11,.12,.11],size:[.045,.08,.115,.12,.115],gap:.088,rad:.0034,stem:"#a3bd80",leaf:["#54875a","#87b083"],vein:"#cfe0be",rim:w_,fine:20,bloom:.24,flower:["#f1d04c",.018,"#dba22a"],fruit:2,dry:.3,hang(s,r,a,o,h){let c=.108*h,l=o?10:40;Xn(s,Array.from({length:o?6:13},(u,f)=>{let d=f/(o?5:12);return[c*Math.sin(Math.PI*fe(.02+.96*d,0,1)),c*(1-Math.cos(Math.PI*d))]}),l,(u,f)=>{let d=Math.sin(f*6+.55*Math.sin(u*26+f*2));return nt("#6fa552","#1f3a26",Et(.35,.75,d))},a.clone().add(B(0,-.01,0)))}}),R_=(i,t,e,n)=>su(i,t,e,n,{bed:ru(.22,.13,.42),half:.46,L:[0,.4,.85,1.15,1.15],arms:[0,2,4,5,5],young:[4,4,4,4,4],stalk:[.05,.09,.14,.17,.16],size:[.04,.055,.068,.074,.072],gap:.075,rad:.003,stem:"#9a8a6c",leaf:["#4a8a42","#86b660"],vein:"#b99a9a",rim:E_,dry:.22});function ep(i,t,e,n,s){let r=n>1?Math.ceil(s.n[e]*.7):s.n[e],a=e===4&&s.dry||0;s.hole&&n<2&&qn(i,.06);for(let o=0;o<r;o++){let h=o/Math.max(1,r-1),c=o*2.4+(t()-.5)*.5,l=s.tilt[0]+(s.tilt[1]-s.tilt[0])*h,u=s.H[e]*(.78+.26*Math.sin(.6+h*1.7))*(.92+t()*.14),f=Ue(B(Math.cos(c)*s.foot,s.y?.02*e:-.01,Math.sin(c)*s.foot),c,l*.5,l*1.3,u,n?2:5,1.2),d=bn(t,s.leaf).lerp(At("#c0a955"),a*(.2+t()*.9)),m=s.rad*(.4+.15*e);i.tube(f,p=>m*(1.3-.7*p),p=>nt(s.stem[0],s.stem[1],Et(.05,.6,p)).multiplyScalar(dt(.68,1,p)),n?3:5);let x=d.clone();Ds(i,f.at(-1),c+(t()-.5)*.4,s.pitch+(t()-.4)*.4+a*.3,s.size[e]*(.82+t()*.22)*(.8+.28*Math.sin(.6+2.1*h)),s.rim,n?n>1?7:11:s.fine,x,Pe(d,.86).lerp(At(s.vein),s.pale),s.sag,n?1:3)}s.more?.(i,t,e,n)}var C_=i=>{let t=Math.abs(i);return(.62+.36*Math.pow(Math.abs(Math.cos(t*2.45)),.75)*(t<2.5?1:.4))*(1+.06*Math.cos(t*17))-.42*Math.exp(-(((t-Math.PI)/.28)**2))},I_=i=>{let t=Math.abs(i);return(.7+.3*Math.exp(-((t/.5)**2))+.1*Math.exp(-(((t-2.3)/.5)**2)))*(1+.03*Math.cos(t*21))-.5*Math.exp(-(((t-Math.PI)/.24)**2))},P_=(i,t,e,n)=>ep(i,t,e,n,{hole:!0,H:[.09,.21,.4,.54,.56],n:[3,7,11,13,12],size:[.05,.12,.18,.2,.2],tilt:[.98,.14],foot:.018,rad:.011,pitch:.3,sag:.24,rim:C_,fine:34,leaf:["#4b8544","#7bab5e"],vein:"#d3dfc6",pale:.34,stem:["#c7d6a0","#8fb566"],more(s,r,a,o){if(!(a<2||o>1)){for(let h=0;h<(a===2?4:3);h++){let c=h*2.1+r(),l=B(Math.cos(c)*.07,.06+.04*r(),Math.sin(c)*.07);s.tube([B(Math.cos(c)*.03,.02,Math.sin(c)*.03),l],()=>.004,()=>At("#9fbc72"),4),oi(s,r,l,.05,At("#f2ae24"),At("#e08a1a"),o?4:5)}for(let h=0;h<Pt([0,0,0,3,4],a);h++){let c=.9+h*1.7+r()*.4,l=a===3?.55:1.1-.12*h,u=Ue(B(Math.cos(c)*.04,.05,Math.sin(c)*.04),c,1.05,1.65,.22*l,o?3:7);s.tube(u,f=>.021*Math.sqrt(l)*(f<.12?.55+3.2*f:f>.93?.86:1),f=>nt("#7aa352","#2f5f33",Et(.02,.16,f)).lerp(At("#7fa86a"),.22*Math.abs(Math.sin(f*37))),o?5:9),qi(s,.017*Math.sqrt(l),.5,u.at(-1),()=>At("#5c7f3f"),1)}}}}),L_=(i,t,e,n)=>ep(i,t,e,n,{H:[.03,.11,.24,.46,.4],n:[2,3,4,6,5],size:[.018,.07,.125,.2,.17],tilt:[.62,.1],foot:.006,rad:.0062,pitch:.55,sag:.3,rim:I_,fine:30,leaf:["#4c7f45","#86ac66"],vein:"#cdddb4",pale:.3,stem:["#a98a86","#9fb878"],dry:.7});function D_(i,t,e,n){let s=Pt([1,2,6,10,9],e),r=Pt([.05,.2,.42,.62,.6],e),a=e===4?.35:0;for(let o=0;o<s;o++){let h=o*2.4+t(),c=.018*Math.sqrt(o),l=Ue(B(Math.cos(h)*c*1.5+(t()-.5)*.03,-.01,Math.sin(h)*c),h,.06,.12+t()*.22,r*(o?.72+t()*.3:1),4),u=t()*xt,f=nt("#8fb565","#a9c47a",t());n<2&&i.tube(n?ll(l):l,m=>(.0024+8e-4*e)*(1.15-.6*m),m=>m<.12?nt("#d9a9a0","#a9c47a",m*8):f,n?3:4);let d=Math.max(1,Math.round(Pt([1,5,9,12,12],e)*(n?n>1?.45:.55:1)));for(let m=0;m<d;m++){let x=.22+.78*(m+.7)/d,p=Ci(l,Math.min(1,x)),g=u+(m%2?Math.PI:0)+(t()-.5)*.35,_=Pt([.03,.12,.17,.2,.2],e)*(.75+.35*Math.sin(Math.PI*x*.8))*(.88+t()*.2),y=nt("#4f9a3e","#8cc45c",.2+.5*t()+.2*x).lerp(At("#c9b75c"),a*t()*1.4);if(n>1){rn(i,p,dn(g,1.05),B(-Math.sin(g),0,Math.cos(g)),_*1.2,_*.13,Pe(y,.7),y,.25);continue}In(i,Ue(p,g,.7-.3*x,1.45,_,n?2:Ii?3:5,1.2),g,M=>_*(n?[.05,.115,.01][Math.round(M*2)]:.108*Math.pow(Math.sin(Math.PI*fe(.1+.86*M,0,1)),.8)),Pe(y,.7),y,{rib:n?null:At("#c2dc95"),cup:.18,cols:n?1:2})}}}function N_(i,t,e,n){let s=Pt([.05,.22,.72,1.52,1.55],e),r=Pt([2,5,8,11,11],e),a=Pt([.06,.26,.56,.78,.78],e),o=e===4?.18:0,h=Math.PI/2+(t()-.5)*1.3;n<2&&qn(i,.05);let c=Ue(B(0,-.01,0),t()*xt,.01,.05,s,6);i.tube(c,f=>(.0028+.0034*e)*(1.15-.62*f),f=>nt("#a3bd6c","#83ab56",f),n?n>1?3:4:7);for(let f=0;f<r;f++){let d=e?.06+.9*(f+.5)/r:.3+.4*f,m=h+(f%2?Math.PI:0)+(t()-.5)*.55,x=a*(.55+.55*Math.sin(Math.PI*(.18+.6*d)))*(.9+t()*.16),p=nt("#4f8f3a","#86b650",t()*.6+.3*d).lerp(At("#c0b164"),o*(1-d)*(1+t())),g=(.012+.0075*e)*(.7+.4*Math.sin(Math.PI*(.2+.6*d)))*(e?1:.45);In(i,Ue(Ci(c,Math.min(1,d)),m,.22+.15*t(),1.75+.65*(1-d)+t()*.3,x,n?n>1?3:4:9,1.15),m,_=>g*(n>1?1.5:1.1)*Math.pow(Math.sin(Math.PI*fe(.2+.78*_,0,1)),.7),Pe(p,.68),p,{rib:n?null:At("#d2dfa0"),cup:.32,cols:n?1:2,wave:n?0:.22,seed:t()*9})}if(e<3)return;let l=c.at(-1),u=o?["#b9985a","#cdb27a"]:["#c6b765","#dccf8e"];for(let f=0,d=n?n>1?3:5:9;f<d;f++){let m=f*2.4,x=(f?.17:.26)*(.85+t()*.3),p=Ue(l.clone().add(B(0,f?.05+.012*f:0,0)),m,f?.35:.02,f?.95:.06,x,3);n?kn(i,m,x*.8+(f?.05:0),x*(f?.55:.05),.006,l.x,l.z,.1,At(u[0]),At(u[1]),1):i.tube(p,g=>.0042*(1-.55*g),g=>nt(u[0],u[1],g),4)}if(n)for(let f=0;f<(n>1?3:5);f++)rn(i,l,dn(f*2.4,f?.5:.05),B(-Math.sin(f*2.4),0,Math.cos(f*2.4)),f?.19:.27,.007,At(u[0]),At(u[1]),.1);for(let f=0;f<(e===4?2:1);f++){let d=h+(f?Math.PI:0)+1.1,m=Ci(c,.44-.1*f),x=(e===3?.62:1)*(f?.72:1),p=[B(Math.sin(d),0,-Math.cos(d)),.42],g=m.clone().add(B(Math.cos(d)*.012,0,Math.sin(d)*.012)),_=n?4:8;Xn(i,Array.from({length:_+1},(v,b)=>{let S=b/_;return[.031*x**.6*Math.pow(Math.sin(Math.PI*fe(.16+.8*S,0,1)),.62),.215*x*S]}),n?5:10,(v,b)=>nt("#a9c86a","#d8e4a4",.5+.4*Math.sin(b*6)).lerp(At("#c9c98a"),o*1.5*v),g,p);let y=g.clone().add(B(0,.21*x,0).applyAxisAngle(p[0],p[1])),M=e===4?["#8a5a34","#5f3a22"]:["#e2d79a","#c98f7a"];for(let v=0;v<(n?3:11);v++){let b=v*2.4;n?rn(i,y,dn(b,.9),B(-Math.sin(b),0,Math.cos(b)),.05,.012,At(M[0]),At(M[1]),.6):i.tube(Ue(y,b,.25,2.5,.075*(.7+t()*.5),4),()=>.0011,S=>nt(M[0],M[1],S),3)}}}function U_(i,t,e,n){let s=Pt([.03,.11,.2,.31,.34],e),r=Pt([2,4,6,9,10],e),a=Pt([0,0,.007,.02,.031],e),o=a*.95;if(!e){for(let h of[.3,.3+Math.PI])rn(i,B(0,.01,0),dn(h,1.15),B(-Math.sin(h),0,Math.cos(h)),s,s*.42,At("#6aa53e"),At("#97c662"),.15,sn,!0);return}a>.01&&qi(i,a,.86,B(0,a*.42,0),h=>nt("#f4f3ea","#e9efd6",Et(.75,1,h)),n),yr(i,t,n,{n:r,L:s,W:.17,tilt:Pt([0,[.95,.3],[.85,.2],[.8,.12],[.85,.12]],e),prof:h=>h<.34?.11+.1*Math.abs(Math.sin(h*26))*(h>.18):.2+.8*Et(.34,.66,h)*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(h-.7)/.3001),2.3))),colors:["#4c8f3d","#86ba55"],rib:"#d8e5b0",cup:.22,wave:.22,bend:1.35,y:o,foot:.003,inner:.72})}var O_=(i,t,e,n)=>{let s=Pt([.028,.055,.11,.2,.265],e),r=Pt([2,3,5,8,9],e);if(!e){for(let a of[.2,.2+Math.PI])rn(i,B(0,.012,0),dn(a,1.1),B(-Math.sin(a),0,Math.cos(a)),s,s*.44,At("#71ab45"),At("#9ccb68"),.15,sn,!0);return}yr(i,t,n,{n:r,L:s,W:.24,tilt:Pt([0,[1,.4],[.85,.25],[.62,.1],[.58,.06]],e),prof:a=>a<.4?.13+.03*a:.15+.85*Et(.38,.66,a)*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(a-.7)/.3001),2.3))),colors:["#2f7440","#5f9f55"],rib:"#cfe2ae",cup:.26,wave:.1,bend:1.5,y:.004,foot:.004+.001*e,inner:.72})};function F_(i,t,e,n){let s=Pt([.02,.055,.105,.16,.175],e),r=Pt([2,4,7,11,14],e),a=Pt([0,0,.01,.05,.085],e);if(!e){for(let h of[.2,.2+Math.PI])rn(i,B(0,.008,0),dn(h,1.1),B(-Math.sin(h),0,Math.cos(h)),s,s*.34,At("#7ab04c"),At("#a2cb6c"),.1,sn,!0);return}a&&n<2&&i.tube([B(0,-.01,0),B(0,a,0)],()=>.0036,()=>At("#9bbf72"),4);let o=n?Math.ceil(r*(n>1?.55:.75)):r;for(let h=0;h<o;h++){let c=h/Math.max(1,o-1),l=h*2.4+(t()-.5)*.5,u=.95-.68*c,f=s*(1-.22*c)*(.9+t()*.16),d=nt("#4a8f47","#83bb62",t()*.7+.3*c),m=Ue(B(0,a*c,0),l,u*.6,u*1.4,f,n?2:4,1.2);n?In(i,m,l,x=>f*(n>1?.24:.2)*[.2,1,.5][Math.round(x*2)],Pe(d,.58),d,{cup:.12}):(In(i,m,l,x=>f*(.03+.035*Math.sin(Math.PI*x)),Pe(d,.7),d,{cup:.1}),vr(i,t,m,{pairs:5,size:.27,slim:.3,start:.16,tip:1.25,thick:.0014,c:d,stalk:At("#a7c980"),droop:.06,ends:.5,tube:!1}))}}function np(i,t,e,n,s){let r=n>1?Math.ceil(s.n[e]*.6):n?Math.ceil(s.n[e]*.8):s.n[e],a=s.L[e],o=s.neck[e],h=t()*xt,c=e===4&&s.dry||0;s.hole&&n<2&&qn(i,.032),o&&n<2&&i.tube([B(0,-.02,0),B(0,o,0)],l=>s.R[e]*(1.1-.25*l),l=>nt("#e9e6cf","#a9c48c",Et(.1,.8,l)),n?4:6);for(let l=0;l<r;l++){let u=l/Math.max(1,r-1),f=s.fan?h+(l%2?0:Math.PI)+(t()-.5)*.5:l*2.4+(t()-.5),d=s.fan?0:s.clump[e]*Math.sqrt(t()),m=a*(.78+.28*Math.sin(u*2.6))*(.88+t()*.2),x=s.fan?.75-.55*u:.12+.55*t(),p=bn(t,s.leaf).lerp(At("#c9b866"),c*(u<.4?.9:.35)*(.4+t()*.8)),g=s.W[e],_=B(Math.cos(f)*d,o*(.45+.55*u),Math.sin(f)*d);if(n>1){kn(i,f,_.y+m*Math.cos(x)*.86,m*Math.sin(x)*1.2,g*1.7,_.x,_.z,.12,Pe(p,.62),p,1);continue}In(i,Ue(_,f,x*.4,x*1.5+(t()<.3?.7:.2),m,n?3:6,1.6),f,y=>g*(1-.15*y)*Math.pow(Math.max(0,1-Math.pow(y,3)),.8)+4e-4,Pe(p,.62),p,{rib:n?null:Pe(p,.86),cup:s.cup,cols:n?1:2})}if(s.stalk&&e===3&&n<2){let l=Ue(B(0,o,0),t()*xt,.02,.1,a*.95,5);i.tube(l,()=>.0032,()=>At("#8fb96a"),4),Xn(i,[[.002,0],[.0075,.012],[.005,.03],[8e-4,.075]],6,u=>nt("#a9c98a","#d5dcae",u),l.at(-1))}}var B_=(i,t,e,n)=>np(i,t,e,n,{fan:!0,hole:!0,stalk:!0,n:[1,3,5,9,8],L:[.03,.15,.24,.5,.5],neck:[0,.03,.06,.13,.12],R:[.003,.004,.006,.0095,.0095],W:[.003,.006,.009,.0135,.0135],leaf:["#5f9468","#93b886"],cup:.35,dry:.75}),z_=(i,t,e,n)=>np(i,t,e,n,{clump:[.006,.014,.028,.02,.045],n:[4,12,26,14,38],L:[.1,.2,.3,.13,.31],neck:[0,0,0,0,0],R:[0,0,0,0,0],W:[.0014,.0026,.0034,.0028,.0042],leaf:["#3f8038","#6fae4c"],cup:.12}),k_=i=>{let t=Math.abs(i);return .3+.7*Math.pow(Math.abs(Math.cos(t*2.5)),1.4)*(t<2.35?1:.45)-.24*Math.exp(-(((t-Math.PI)/.25)**2))};function V_(i,t,e,n){let s=Pt([.045,.13,.42,.85,1.35],e),r=Pt([.018,.055,.115,.15,.15],e),a=Pt([0,0,0,.1,.36],e),o=Pt([2,4,7,11,16],e);n<2&&qn(i,.05);let h=cl(i,t,s,.0026+.0017*e,n?4:9,n,"#8f9a62","#8db565",.006),c=n?Math.max(3,Math.round(o*(n>1?.6:.8))):o;for(let l=0;l<c;l++){let u=(l+.8)/c;if(u<a)continue;let f=h(Math.min(1,u)),d=l*2.4+(t()-.5)*.5,m=.55+.5*Math.sin(Math.PI*Math.min(1,.22+.75*(1-u))),x=r*m*(.88+t()*.2),p=x*1.25,g=f.clone().addScaledVector(dn(d,.95),p),_=nt("#4a8a42","#83b75a",t()*.7+.3*u);if(n<2&&i.tube([f,f.clone().lerp(g,.5).add(B(0,p*.05,0)),g],()=>.0021,()=>At("#9bb870"),3),Ds(i,g,d,.42+(t()-.4)*.4,x*(n>1?1.25:1),e?k_:()=>.8,n?n>1?6:10:25,_,Pe(_,.8).lerp(At("#c5dba0"),.25),.22,n?1:2),n>1)continue;let y=f.clone().add(B(Math.cos(d+.7)*.02,.015,Math.sin(d+.7)*.02));e>2&&u>.62&&t()<.42?oi(i,t,y.clone().add(B(Math.cos(d+.7)*.02,.02,Math.sin(d+.7)*.02)),.04,At("#f3e79c"),At("#6a2436"),n?4:5):e===4&&u>.42&&u<.94&&t()<.75&&Xn(i,[[.004,0],[.0095,.008],[.0088,.035],[.006,.068],[6e-4,.092]].map(([M,v])=>[M,v*(.8+t()*.05)*1.05]),5,(M,v)=>nt("#6fa84a","#93c564",.4+.4*Math.cos(v*5)),y,[B(Math.sin(d+.7),0,-Math.cos(d+.7)),.38])}}function G_(i,t,e,n){let s=Pt([4,5,9,12,12],e),r=Pt([.08,.05,.12,.17,.18],e),a=Pt([.038,.034,.052,.062,.064],e),o=e===1;e!==0&&!o&&n<2&&qn(i,.05);for(let h=0,c=n>1?Math.ceil(s*.65):s;h<c;h++){let l=h/Math.max(1,c-1),u=h*2.4+(t()-.5)*.5,f=(o?1.35:1.05)-(o?.45:.8)*l,d=r*(.8+.3*t()),m=Ue(B(Math.cos(u)*.008,.004,Math.sin(u)*.008),u,f*.7,f*1.25,d,3),x=nt("#3f8038","#74ad4e",.15+.5*t()+.25*l).lerp(At("#a4553c"),o?.25+t()*.4:0);n<2&&i.tube(m,()=>.0016,()=>At("#a5b978"),3),Qd(i,t,m.at(-1),u,o?1.35:1.15,a*(.85+t()*.25),n,{W:.4,low:Pe(x,.66),high:x,rib:At("#a9cb84"),wave:.16,cup:.18,prof:Mr(.18,.55,.45)})}if(!(e<3))for(let h=0,c=n?n>1?2:4:e===3?6:8;h<c;h++){let l=h*xt/c+t()*.7,u=.075+t()*.06;if(!(e===4&&h%4!==3)){if(n<2){let x=B(Math.cos(l)*u*.8,.1+t()*.05,Math.sin(l)*u*.8);i.tube(Ue(B(0,.01,0),l,.3,1,x.length(),3),()=>.0013,()=>At("#a5b978"),3),oi(i,t,x,.017,At("#fbfaf4"),At("#eec23f"),5)}continue}let d=B(Math.cos(l)*(u+.05),.03,Math.sin(l)*(u+.05)),m=h%4===2?["#e4e6bd","#cfd8a0"]:["#d4322a","#b81f1c"];if(n<2&&i.tube([B(0,.02,0),B(Math.cos(l)*u*.7,.085,Math.sin(l)*u*.7),d.clone().add(B(0,.012,0))],()=>.0013,()=>At("#a5b978"),3),Xn(i,n?[[6e-4,-.038],[.017,-.008],[.01,.008]]:[[6e-4,-.04],[.0088,-.03],[.0156,-.015],[.0185,-.001],[.015,.009],[.005,.012]],n?5:9,(x,p)=>nt(m[1],m[0],.5+.5*Math.sin(p*5+x*19)),d,[B(Math.sin(l),0,-Math.cos(l)),-1-t()*.4]),!n)for(let x=0;x<5;x++){let p=x/5*xt;rn(i,d.clone().add(B(-Math.cos(l)*.007,.008,-Math.sin(l)*.007)),dn(p,1.3),B(-Math.sin(p),0,Math.cos(p)),.013,.004,At("#5f9a42"),At("#7fb85a"),.2)}}}var jd=i=>(t,e)=>{for(let n of[0])Xi(t,B(0,-.05,n),B(0,i,n),.007)},H_=(i,t)=>Xi(i,B(.03,-.05,0),B(.03,.34,0),.005),ip={corn:{shape:N_,clear:.6,pitch:1.3,rows:Be(-.23,.23),step:()=>.3,bed:()=>ze(.38,.5,.1),film:.45,lod:[3.2,9],mid:14,k:1,wall:2,cover:9},edamame:{shape:g_,pitch:.75,rows:Be(0),step:()=>.25,bed:()=>ze(.22,.34,.09),film:.29,lod:[1.7,5.5],k:2},soramame:{shape:M_,clear:.45,pitch:1.2,rows:Be(0),step:()=>.4,bed:()=>ze(.3,.44,.12),film:.37,lod:[2,6.5],k:1,wall:3,pole:(i,t)=>{if(t>1)for(let e of[-.27,.27])Xi(i,B(.2,-.12,e),B(.2,.9,e),.006)},span:4,bar:i=>i>1?[[-.27,.55],[.27,.55]]:[]},peanut:{shape:__,pitch:1.1,rows:Be(-.23,.23),step:()=>.3,bed:()=>ze(.38,.5,.1),lod:[1.6,5],k:2,cover:3},ingen:{shape:x_,pitch:1,rows:Be(-.22,.22),step:()=>.3,bed:()=>ze(.34,.46,.1),film:.42,lod:[1.7,5.5],k:2},endo:{shape:y_,clear:.5,pitch:1.2,rows:Be(0),step:()=>.3,bed:()=>ze(.3,.45,.15),lod:[1.9,6],k:1,wall:2,pole:(i,t)=>{t>1&&jd(1.75)(i,t)},span:5,stay:!0,bar:i=>i>1?[[0,1.72]]:[],net:i=>i>1?1.7:0},kabocha:{shape:T_,clear:.5,pitch:2.5,rows:Be(0),step:()=>.9,bed:()=>ze(.38,.55,.12),film:.46,lod:[3.8,12],k:1,cover:3},suika:{shape:A_,clear:.4,pitch:2.5,rows:Be(0),step:()=>.85,bed:()=>ze(.38,.55,.1),film:.46,lod:[3,9],k:1,cover:3},zucchini:{shape:P_,clear:.5,pitch:1.2,rows:Be(0),step:()=>.8,bed:()=>ze(.34,.47,.12),film:.42,lod:[4,11],k:1,wall:3,pole:H_,stay:!0},goya:{shape:S_,clear:.5,pitch:1.5,rows:Be(0),step:()=>1,bed:()=>ze(.36,.5,.13),film:.44,lod:[2.8,8.5],k:1,wall:1,pole:jd(1.85),span:2,stay:!0,bar:()=>[[0,1.8]],net:()=>1.78},kansho:{shape:R_,pitch:.95,rows:Be(0),step:()=>.33,bed:()=>ze(.13,.42,.22),film:.32,lod:[1.9,6],mid:10,k:2,cover:2},shoga:{shape:D_,pitch:1,rows:Be(-.2,.2),step:()=>.3,bed:i=>ze(.3,.46,Pt([.08,.08,.12,.14,.14],i)),lod:[1.9,6],mid:12,k:2,cover:3},gobo:{shape:L_,pitch:.65,rows:Be(0),step:()=>.1,bed:()=>ze(.12,.29,.1),lod:[2,6],mid:9,k:4,cover:3},kabu:{shape:U_,pitch:1.1,rows:Be(-.27,-.09,.09,.27),step:i=>Pt([.03,.05,.11,.11,.11],i),bed:()=>ze(.37,.49,.08),lod:[1.6,5],mid:8,k:i=>Pt([16,10,6,6,6],i),cover:3},ninniku:{shape:B_,pitch:1.1,rows:Be(-.3,-.15,0,.15,.3),step:()=>.15,bed:()=>ze(.4,.52,.1),film:.46,lod:[2.3,7],k:4},okra:{shape:V_,clear:.45,pitch:1.4,rows:Be(-.22,.22),step:()=>.3,bed:()=>ze(.36,.48,.1),film:.43,lod:[2.8,8],k:1,wall:3,stay:!0},ichigo:{shape:G_,pitch:1.1,rows:Be(-.22,.22),step:()=>.3,bed:()=>ze(.34,.48,.2),film:.42,lod:[2,6],k:2,stay:!0},komatsuna:{shape:O_,pitch:1,rows:Be(-.225,-.075,.075,.225),step:i=>Pt([.02,.03,.05,.05,.05],i),bed:()=>ze(.31,.44,.09),lod:[1.5,4.5],mid:7.5,k:i=>Pt([20,14,10,10,10],i),cover:3},shungiku:{shape:F_,pitch:1.15,rows:Be(-.3,-.1,.1,.3),step:i=>Pt([.02,.04,.12,.12,.12],i),bed:()=>ze(.38,.52,.05),lod:[1.6,5],k:i=>Pt([20,12,6,6,6],i),cover:3},nira:{shape:z_,pitch:.65,rows:Be(0),step:()=>.22,bed:i=>ze(.1,.28,Pt([.02,.05,.09,.1,.1],i)),lod:[2.6,8],k:3,stay:!0}};var za={...Kd,...ip};var au=i=>[0,0,1,1,2,3,3,3,4,4,4,0][i-1],W_=[["#d0bf98",.25],["#c6c096",.6],["#b4bd8c",.9],["#a9b886",.9],["#c4b283",.5]],ou=(i,t)=>typeof i=="function"?i(t):i,hl=on(64,51),cu=on(32,37),lu=new WeakMap,rp=new WeakMap;function ul(i,t){let e=t.filter(n=>n!==i&&(n.some(([s,r])=>tn(i,s,r))||i.some(([s,r])=>tn(n,s,r))));e.length&&rp.set(i,e)}function hu(i,t,e=!1,n=lu.get(i)?.flip){let s=t.join(),r=lu.get(i);if(r?.key===s&&r.flip===n)return r;let a=hn(i),o=fe(Math.min(a.L,a.W)*.09,.35,1),h=t.length,c=a.W-o*2,l=a.L-(e?1.1:o)*2,u=h===1||c/h>=2,f=h>1?.3:0,d=rp.get(i)||[],m=(_,y)=>!d.some(M=>tn(M,_,y)||Cn(M,_,y)<.7),x=d.length&&u&&h>1?(()=>{let y=Array.from({length:Math.floor(c/.25)},(M,v)=>v).filter(M=>{let v=0;for(let b=-l/2;b<=l/2;b+=.5){let[S,w]=a.at(b,-c/2+(M+.5)*.25);tn(i,S,w)&&m(S,w)&&(v+=.5)}return v>l*.4});return t.map((M,v)=>{let b=y.slice(Math.round(v*y.length/h),Math.round((v+1)*y.length/h)),S=b.reduce((A,E)=>{let T=A.at(-1);return T&&E-T.at(-1)===1?T.push(E):A.push([E]),A},[]),w=S.sort((A,E)=>E.length-A.length)[0];return w?[-c/2+w[0]*.25,w.length*.25]:null})})():null,p=t.map((_,y)=>{let{pitch:M,film:v,rows:b}=za[_],S=x?.[y]?.[1]??(u?c/h:c),w=u?l:l/h,A=v||Math.max(...b)+.12,E=Math.max(1,Math.floor((S-(u?f:0))/M+.12)),T=-l/2+(u?0:(n?h-1-y:y)*w)+(u?0:f),U=T+w-(u?0:f*2),P=(x?.[y]?.[0]??-c/2+(u?y*S:0))+(S-E*M)/2,R=Array.from({length:E},(N,k)=>{let V=P+(k+.5)*M,W=[],D=L=>[-A,0,A].every(F=>{let[q,G]=a.at(L,V+F);return tn(i,q,G)&&Cn(i,q,G)>o*.85&&m(q,G)}),z=null;for(let L=T;L<=U+.24;L+=.25){let F=L<=U&&D(L);F&&z===null&&(z=L),!F&&z!==null&&(L-.25-z>1.2&&W.push([z,L-.25]),z=null)}return z!==null&&U-z>1.2&&W.push([z,U]),{q:V,spans:W}});return{crop:_,pitch:M,lines:R,band:{p0:T,p1:U,q0:P,q1:P+E*M}}}),g={key:s,box:a,edge:o,beds:p,side:u,flip:n};return lu.set(i,g),g}var X_=(i,[t,e])=>Et(t-.12,t+.42,i)*Et(e+.12,e-.42,i),q_=(i,t)=>(hl(i*1.7+20,t*1.7+20)-.5)*.026+(hl(i*.45,t*.45+9)-.5)*.02,Sr=(i,t,e,n,s)=>Math.max(0,i(n)*X_(t,s)+q_(t,e+n)*Et(0,.05,i(n)));function Y_(i,t,{box:e,lines:n,pitch:s,bed:r,film:a,lift:o,long:h}){let c=Math.max(...[0,.1,.2,.3,.4,.5].map(m=>r(m*s))),l=[-.5,-.42,-.34,-.27,-.2,-.13,-.06,0,.06,.13,.2,.27,.34,.42,.5].map(m=>m*s),u=(m,x,p,g,_,y,M=()=>0)=>{let[v,b]=[g[0]-.15,g[1]+.15],S=Math.max(4,Math.ceil((b-v)/_)),w=[v,v+.2,v+.42,...Array.from({length:S-1},(T,U)=>dt(v+.42,b-.42,(U+1)/S)),b-.42,b-.2,b],A=m.p.length/3,E=x.length;for(let T of w)for(let U of x){let P=Sr(r,T,p,U,g),R=(Sr(r,T,p,U+.02,g)-Sr(r,T,p,U-.02,g))/.04,N=(Sr(r,T+.06,p,U,g)-Sr(r,T-.06,p,U,g))/.12,[k,V]=e.at(T,p+U),W=-N*e.u[0]-R*e.v[0],D=N*e.u[1]+R*e.v[1],z=Math.hypot(W,1,D);m.vertex(B(k,P+o+M(Math.abs(U)),-V),B(W/z,1/z,D/z),k*.42,-V*.42,y(P,T,p+U))}for(let T=0;T<w.length-1;T++)for(let U=0;U<E-1;U++){let P=A+T*E+U;m.i.push(P,P+E,P+1,P+1,P+E,P+E+1)}},f=(m,x,p)=>{let g=dt(.8,1.04,Et(0,c*.8,m))*(.92+hl(x*2.3,p*2.3+30)*.16);return new gt(g,g*.99,g*.97)},d=(m,x,p)=>{let g=.8+hl(x*5+7,p*9)*.4;return new gt(g,g,g)};for(let{q:m,spans:x}of n)for(let p of x){if(!a){u(i,h>3?l.filter((_,y)=>y%2===1||y===0||y===14||y===7):l,m,p,h,f);continue}let g=Math.min(h,.8);for(let _ of[-1,1])u(i,[s/2,dt(a,s/2,.6),dt(a,s/2,.25),a-.01,a-.05].map(y=>y*_).sort((y,M)=>y-M),m,p,g,f,y=>y<a-.03?-.03:.006);u(t,[-1,-.93,-.8,-.55,-.25,0,.25,.55,.8,.93,1].map(_=>_*a),m,p,g,d,_=>_>a*.97?-.02:.002)}}function Z_(i,t,e,n,s){let r=new xe,a=new xe,o=Ne(s);i(r,Ne(5),t,2);let h=[],c=[],l=new gt(0,0,0),u=new gt(0,0,0),f=0,d=0;for(let g=0;g<r.p.length;g+=3)h.push(r.p[g+1]),c.push(Math.hypot(r.p[g],r.p[g+2]));let m=(g,_)=>[...g].sort((y,M)=>y-M)[Math.floor((g.length-1)*_)],x=m(h,.93),p=m(c,.88);return h.forEach((g,_)=>{let y=new gt(r.c[_*3],r.c[_*3+1],r.c[_*3+2]);g>x*.45?(u.add(y),f++):(l.add(y),d++)}),u.multiplyScalar(1/Math.max(1,f)),l.multiplyScalar(.7/Math.max(1,d)),_r(a,o,{n,long:e,wide:p*1.25,tall:x,w:Math.max(.02,p*.42),lean:p*.35,low:d?l:u.clone().multiplyScalar(.6),high:[u.clone().multiplyScalar(.9),u.clone().multiplyScalar(1.12)]}),a.done()}function sp(i,t,e,n,s,r){let a=new xe,o=Ne(r);for(let h=0;h<n;h++){let c=a.p.length;i(a,o,t,e);for(let l=c;l<a.p.length;l+=3)a.p[l]+=(h-(n-1)/2)*s}return a.done()}function J_(i,t,{box:e,edge:n},s,{stage:r,state:a,kit:o,light:h,focus:c,lift:l,group:u,cold:f,seed:d}){let m=za[s.crop],x=r===5,p=x?0:r,{band:g,pitch:_,lines:y}=s,M=m.bed(p),v=ou(m.step,p),b=Ne(d),S=!x||!!a.ready,w=x?a.mulch&&(m.film||_*.36):m.film||a.mulch&&_*.36,A=x&&!a.ready&&!!a.tilled,E=o.earth("#"+(a.dry?nt("#9a8d7e","#e4dac8",.9):a.wet?nt("#9a8d7e","#62564b",.6):new gt("#9a8d7e")).getHexString()),T=D=>u.push(new os(i,t,e,{band:g,margin:n*.6,...D})),U=new gt,P=(D,z,L,F,q,G=0)=>{let H=.88+ue(D,z,7)*.18+(cu(F*.21+50,q*.21+50)-.5)*.16;U.setRGB(H*(1+G*.1),H,H*(1-G*.06)),L.c=U},R=y.reduce((D,z)=>D+z.spans.reduce((L,[F,q])=>L+q-F,0),0),N=m.rows.length,k=(D,z,L)=>y[D]?.spans.find(([F,q])=>z>F+L&&z<q-L);if(S){let D=new xe,z=new xe;Y_(D,z,{box:e,lines:y,pitch:_,bed:M,film:w,lift:l,long:Math.max(c?.9:3.2,R*30/9e4)});let L=new pe(D.done(),new Ie({map:o.soil(0,E).map,color:E,vertexColors:!0,side:Ee}));if(L.receiveShadow=!0,L.castShadow=!0,i.add(L),w){let F=new pe(z.done(),new Fn({color:"#2b2d30",vertexColors:!0,specular:"#2c3033",shininess:11,side:Ee}));F.receiveShadow=!0,i.add(F)}}else A&&gr(T,{map:o.soil(0,E).map,color:E,litter:o.grass,lift:l,seed:d,size:.55});let V=(D,z)=>{let L=Math.floor((z-g.q0)/_),F=y[L];return F&&S?Sr(M,D,F.q,z-F.q,F.spans.find(([q,G])=>D>q-.2&&D<G+.2)||[1e9,1e9])+l:l},W=(D,z)=>w&&S&&Math.abs(z-g.q0-(Math.floor((z-g.q0)/_)+.5)*_)<w+.03;if(c&&!A){let D=o.soil(0,E).map,z=new Ie({map:D,vertexColors:!0,side:Ee}),L=(q,G)=>(H,et,at,J,j)=>{let[st,it]=e.to(J,j);if(ue(H,et,4)>G||W(st,it))return!1;at.s=q*(.4+ue(H,et,5)*.9),at.t=at.s*(.55+ue(H,et,6)*.4);let ft=1+ue(H,et,7)*.2;U.set(E).multiplyScalar(ft),at.c=U},F=[1,2,3].map(q=>$h(q*7+1));T({dp:.13,dq:.13,jitter:1,seed:d+31,put:L(.013,.8),y:V,tiers:[{shapes:F,material:z,from:0,to:4.2}]}),T({dp:.36,dq:.36,jitter:1,seed:d+35,put:L(.024,.45),y:V,tiers:[{shapes:F,material:z,from:0,to:11}]}),S||T({dp:.55,dq:.55,jitter:1,seed:d+39,put:(q,G,H,et,at)=>{if(ue(q,G,4)>.22)return!1;P(q,G,H,et,at),U.multiplyScalar(.62)},y:V,tiers:[{shapes:[1,2].map(q=>pr(q*5,!1)),material:o.grass,from:0,to:10}]})}if(!x){let D=a.reaped&&!m.stay&&p===4?.55:2,z=(pt,_t,ht,ut,Mt)=>{a.sick&&ue(pt,_t,9)<Et(.36,.54,cu(ut*.36+20,Mt*.36+20))?(U.multiply(new gt(1.45,.78,.4)),ht.t*=.78):a.dry&&(U.multiply(new gt(1.18,1.02,.74)),ht.t*=.84)},L=(pt,_t=.02)=>(ht,ut,Mt,Nt,Vt)=>{let Lt=Math.floor(ut/N),Rt=g.p0+(ht+.5)*v*pt;if(!k(Lt,Rt,.32)||pt===1&&ue(ht,ut,4)<_t||(Lt+(Rt-g.p0)/(g.p1-g.p0))/y.length>D)return!1;let Ht=pt===1?ht:ht*pt,Y=.9+ue(Ht,ut,5)*.18;Mt.s=pt>4?1:Y,Mt.t=pt>4?.94+ue(ht,ut,5)*.12:Y*(.95+ue(Ht,ut,6)*.1),P(ht,ut,Mt,Nt,Vt,ue(ht,ut,8)-.5),z(ht,ut,Mt,Nt,Vt)},F=m.face?(pt,_t)=>_t%N?Math.PI:0:m.along?(pt,_t)=>ue(pt,_t,d+3)<.5?Math.PI:0:null,[q,G]=m.lod,H=ou(m.k,p),et={dq:_,rows:m.rows,seed:d,y:V,soft:.36},at=_>1?.03:.02,J=(pt,_t)=>{nu(!0);try{return Array.from({length:_t},(ht,ut)=>sp(m.shape,p,pt,1,v,d*3+ut*17+pt*7))}finally{nu(!1)}};c&&T({...et,dp:v,jitter:.22,wide:at,put:L(1),tiers:[{shapes:J(0,p?4:3),material:o.grass,from:m.clear||0,to:q,aim:F,plain:!0},{shapes:J(1,3),material:o.grass,from:q,to:G,aim:F,plain:!0}]});let j=()=>0,st=c?m.far?25:m.mid||21:12,it=(pt,_t)=>[1,2,3].map(ht=>{let ut=new xe;return m.far(ut,Ne(ht*31),p,v*pt*1.12,_t),ut.done()}),ft=m.far?it(H,1):[1,2,3].map(pt=>sp(m.shape,p,2,H,v,pt*31));if(T({...et,dp:v*H,jitter:H>1?.05:.22,wide:at,put:L(H),cast:!0,tiers:[{shapes:ft,material:o.grass,from:c?G*.93:0,to:st,aim:H>1?j:F,plain:!0}]}),m.far)T({...et,dp:v*H*3,jitter:.05,wide:at,put:L(H*3),tiers:[{shapes:it(H*3,1.7),material:o.grass,from:st,to:1/0,aim:j,plain:!0}]});else{let pt=Math.max(1,Math.round(1.3/v)),_t=Math.ceil(12*Math.max(1,ou(za[s.crop].wall!==void 0?1.6:1,p)));T({...et,dp:v*pt,jitter:.05,wide:at,put:L(pt),tiers:[{shapes:[1,2,3].map(ht=>Z_(m.shape,p,v*pt*1.1,_t,ht*41)),material:o.grass,from:st,to:1/0,aim:j,plain:!0}]})}if(m.pole){let pt=Rt=>{let Yt=new xe;if(m.pole(Yt,p),Rt)for(let Ht=0;Ht<Yt.p.length;Ht+=3)for(let Y of[0,2])Yt.p[Ht+Y]+=Yt.n[Ht+Y]*.004;return Yt.done()},_t=v*(m.span||1),ht=m.span?j:F,ut=(Rt,Yt,Ht)=>{let Y=g.p0+(Rt+.5)*_t;if(!k(Math.floor(Yt/N),Y,.32))return!1;Ht.c=Is};T({...et,dp:_t,jitter:m.span?.02:.22,wide:at,put:ut,cast:!0,tiers:[{shapes:[pt(!1)],material:o.plain,from:c?0:1/0,to:c?9:1/0,aim:ht},{shapes:[pt(!0)],material:o.plain,from:c?9:0,to:1/0,aim:ht}]});let Mt=m.bar?.(p)||[],Nt=new xe,Vt=[],Lt=M(0);for(let{q:Rt,spans:Yt}of y)for(let[Ht,Y]of Yt){let de=(me,Tt,ne)=>{let[Ot,Jt]=e.at(me,Rt+Tt);return B(Ot,ne+Lt+l,-Jt)};for(let[me,Tt]of Mt)Nt.tube(Array.from({length:Math.ceil((Y-Ht)/6)+1},(ne,Ot)=>de(dt(Ht+.4,Y-.4,Ot/Math.ceil((Y-Ht)/6)),me,Tt)),()=>.0075,nt("#4f8a64","#4f8a64",0),5);let te=typeof m.net=="function"?m.net(p):1.9;if(m.net&&te)for(let me of typeof m.net=="function"?[0]:[-1,1]){let Tt=(Ot,Jt)=>de(Ot,me*(.43-Jt*.44),Jt*te),ne=(Ot,Jt)=>Vt.push(Ot.x,Ot.y,Ot.z,Jt.x,Jt.y,Jt.z);for(let Ot=1;Ot<=8;Ot++)ne(Tt(Ht+.4,Ot/8.2),Tt(Y-.4,Ot/8.2));for(let Ot=Ht+.4;Ot<Y-.4;Ot+=.24)ne(Tt(Ot,.03),Tt(Ot,1))}}if(Mt.length){let Rt=new pe(Nt.done(),o.plain);Rt.castShadow=!0,i.add(Rt)}if(Vt.length){let Rt=new Qe;Rt.setAttribute("position",new Ye(new Float32Array(Vt),3)),i.add(new pi(Rt,new si({color:"#e8efe6",transparent:!0,opacity:.34})))}}}if(a.wet){let D=Pa(o,h,"#7d6a52",1),z=S?.028:.012,L=(F,q,G,H)=>{let at=b()*9,J=Array.from({length:26},(j,st)=>{let it=st/26*xt,ft=1+.16*Math.sin(it*2+at)+.1*Math.sin(it*3+at*2)+.05*Math.sin(it*7+at);return e.at(F+Math.cos(it)*ft*G,q+Math.sin(it)*ft*H)});J.every(([j,st])=>tn(t,j,st))&&i.add(La(J,z+l+b()*6e-4,D))};if(S)for(let F=0;F<=y.length;F++){let q=y[Math.min(F,y.length-1)];for(let[G,H]of q.spans)for(let et=G+b()*3;et<H;et+=2.5+b()*6){let at=1+b()*2.2;et+at<H&&L(et+at*.5,g.q0+F*_,at,_*.32)}}else for(let F=0;F<(g.p1-g.p0)*(g.q1-g.q0)*.05;F++){let q=.5+b()*b()*2.2;L(dt(g.p0,g.p1,b()),dt(g.q0,g.q1,b()),q*1.5,q*.8)}}if(a.weedy){let D=(q,G)=>Et(.28,.62,cu(q*.33+10,G*.33+10)),z=f?.2:[.24,.34,.44,.5,.5,.4][r],L=f?["#7f9450","#b9b272"]:["#5a8a3c","#a3c468"],F=(q,G)=>(H,et,at,J,j)=>{let[st,it]=e.to(J,j),ft=D(J,j);if(ue(H,et,4)>q*(.45+ft*.85)||W(st,it))return!1;at.s=G*(.6+ue(H,et,5)*.5),at.t=at.s*(.65+ue(H,et,6)*.6)*(.8+ft*.4),U.copy(nt(L[0],L[1],ue(H,et,7))),at.c=U};T({dp:.34,dq:.34,jitter:1,seed:d+61,put:F(.95,z),y:V,tiers:[{shapes:[o.weed],material:o.grass,from:.3,to:6},{shapes:[o.weedFar],material:o.grass,from:6,to:17}]}),T({dp:.75,dq:.75,jitter:1,seed:d+65,put:F(1.1,z*1.5),y:V,tiers:[{shapes:[o.weedFar],material:o.grass,from:17,to:45}]}),c&&T({dp:.15,dq:.15,jitter:1,seed:d+71,put:F(.8,.12),y:V,tiers:[{shapes:[o.tuft],material:o.grass,from:0,to:6}]})}}function ka(i,t,{parts:e,kit:n,light:s,month:r,focus:a,own:o,house:h=!1}){let c=hu(t,e.map(M=>M.crop),h),{box:l}=c,u=[],f=Ne(41+Math.round(l.L*10)),d=r<3||r===12,m=a?0:-.008,x=e[0].state||{},p=x.dry,g=x.wet,_="#"+(p?nt("#9a8d7e","#e4dac8",.9):g?nt("#9a8d7e","#62564b",.6):new gt("#998c7d")).getHexString();if(i.add(_n(t,m-.002,n.soil(h?0:.1,_),.42)),e.forEach((M,v)=>J_(i,t,c,c.beds[v],{stage:M.stage,state:{...M.state},kit:n,light:s,focus:a,lift:m,group:u,cold:d,seed:101+v*400})),h&&o)al(i,t,"house",{...o,floor:!1},n);else if(h)tl(i,t,"house",{...n,film:new $n({color:"#f1f4f0",side:Ee,transparent:!0,opacity:.52,depthWrite:!1})});else{let M=new Ve(i,n.tuft,n.grass,{to:8}),v=new Ve(i,n.tuft,n.grass,{from:8,to:a?55:1/0}),[b,S]=d?["#93905e","#bdae80"]:r>9?["#7f8a54","#b2ab72"]:["#648a4a","#9db873"],w=(d?.09:.14)*(x.weedy?2:1),A=(E,T)=>t.forEach(([U,P],R)=>{let[N,k]=t[(R+1)%t.length],V=Math.hypot(N-U,k-P)||1,W=zn(t)>0?1:-1;for(let D=0;D<V*E;D++){let z=f(),L=-.45+(f()+f())*.42,F=dt(U,N,z)-(k-P)/V*L*W,q=dt(P,k,z)+(N-U)/V*L*W;T(F,-q)}});a&&A(30,(E,T)=>M.add(we(E,m-.01,T,0,f()*xt,0,w*(.6+f()*.8),w*(.5+f()*.9)),nt(b,S,f()))),A(a?9:4,(E,T)=>v.add(we(E,m-.01,T,0,f()*xt,0,w*2*(.7+f()*.6),w*(.7+f()*.7)),nt(b,S,f()))),u.push(M,v)}u.forEach(M=>M.ready());let y=Math.max(...e.map((M,v)=>M.stage===5&&!M.state?.ready?0:za[M.crop].bed(M.stage===5?0:M.stage)(c.beds[v].pitch/2)));return{group:u,low:y}}function $_(i,t,e){let n=i.L/2-.6,s=Math.max(1,Math.round(n*2/5)),r=[...t].sort((d,m)=>d-m).reduce((d,m)=>d.length&&m-d.at(-1)<1.2?d:[...d,m],[]),a=(d,m)=>{d&&m&&(d.links.push(m),m.links.push(d))},o=r.map(d=>Array.from({length:s+1},(m,x)=>{let[p,g]=i.at(dt(-n,n,x/s),d);return{x:p,z:-g,y:0,within:x>0&&x<s,links:[],off:e(p,g)}}));o.forEach((d,m)=>d.forEach((x,p)=>{a(x,d[p+1]),(p===0||p===s)&&a(x,o[m+1]?.[p])}));let h=o.flatMap(d=>[d[0],d[s]]),c=Math.abs,[l,u]=i.at(0,0),f=d=>({spot:h.map(x=>[x,(x.x-l)*d[0]+(-x.z-u)*d[1],c((x.x-l)*d[1]-(-x.z-u)*d[0])]).filter(x=>x[1]<0).sort((x,p)=>x[2]-p[2])[0][0],yaw:Math.atan2(-d[0],d[1])+.05});return{box:i,spots:o.flat(),start:f}}function ap({crop:i,parts:t,months:e,field:{house:n=!1}={}}){let s=t||[{crop:i}],r=s.some(o=>za[o.crop].wall!==void 0),a=(o,h,c,l)=>t?{crop:o.crop,stage:l?o.now:o.steps[h],state:l?{...o.state,...c}:{}}:{crop:i,stage:h,state:c};return{months:e,airs:e.map(au),air:au,land:e.map(o=>W_[au(o)]),grow:(o,h,{stage:c,state:l,now:u=!1,...f})=>ka(o,h,{...f,house:n,parts:s.map(d=>a(d,c,l,u))}),stands(o,h){let{box:c,beds:l,side:u}=hu(o,s.map(x=>x.crop),n),f=l.flatMap(x=>x.lines.map((p,g)=>g?p.q-x.pitch/2:null)).filter(x=>x!==null);l.slice(1).forEach((x,p)=>{x.band.q0>=l[p].band.q1-.01&&f.push((x.band.q0+l[p].band.q1)/2)});let d=n?$_(c,f.length?f:[l[0].band.q1+.05],h):nl(o,h,{lanes:f,across:!r,every:t?4:7});return{...d,start:x=>{let p=d.start(x);return u||hu(o,s.map(g=>g.crop),n,c.to(p.spot.x,-p.spot.z)[0]>0),p},pitch:()=>r?-.12:-.24}}}}var lp=8,uu=34,hp=on(32,37),fl=i=>[0,0,1,1,2,3,3,3,4,4,4,0][i-1],K_=[["#d0bf98",.25],["#c6c096",.6],["#b4bd8c",.9],["#a9b886",.9],["#c4b283",.5]],j_=i=>i===5?0:i===6||i===7?1:i===8?2:i===9?3:5,Q_=i=>hn(i).at(0,0);function cp(i){let t=i.filter(o=>o.walk!==!1).map(o=>({...o,line:o.line.map(h=>[...h])})),e=t.map(()=>[]),n=[],s=(o,[h,c])=>{let l={d:1/0};return o.slice(1).forEach(([u,f],d)=>{let[m,x]=o[d],p=u-m,g=f-x,_=fe(((h-m)*p+(c-x)*g)/(p*p+g*g||1),0,1),y=Math.hypot(h-m-p*_,c-x-g*_);y<l.d&&(l={d:y,k:d,t:_,p:[m+p*_,x+g*_]})}),l};t.forEach((o,h)=>{for(let c of[0,o.line.length-1]){let[l,u]=t.map((f,d)=>[d,d===h?{d:1/0}:s(f.line,o.line[c])]).sort((f,d)=>f[1].d-d[1].d)[0]||[0,{d:1/0}];u.d<Math.max(4,(t[l]?.wide||0)/2+2)&&(o.line[c]=u.p,e[l].push(u.p),(c===0||c===o.line.length-1)&&e[h].push(u.p))}}),t.forEach((o,h)=>t.slice(h+1).forEach((c,l)=>{o.line.slice(1).forEach((u,f)=>c.line.slice(1).forEach((d,m)=>{let x=o.line[f],p=c.line[m],g=u[0]-x[0],_=u[1]-x[1],y=d[0]-p[0],M=d[1]-p[1],v=g*M-_*y;if(Math.abs(v)<1e-9)return;let b=((p[0]-x[0])*M-(p[1]-x[1])*y)/v,S=((p[0]-x[0])*_-(p[1]-x[1])*g)/v;if(b>=0&&b<=1&&S>=0&&S<=1){let w=[x[0]+g*b,x[1]+_*b];e[h].push(w),e[h+1+l].push(w)}}))}));let r=([o,h],c)=>{let l=n.find(u=>Math.hypot(u.x-o,u.z+h)<1.3);return l||n.push(l={x:o,z:-h,y:0,within:!1,links:[]}),c==="yard"&&(l.yard=!0),l},a=(o,h)=>{o!==h&&!o.links.includes(h)&&(o.links.push(h),h.links.push(o))};return t.forEach(({line:o,kind:h},c)=>{let l=[0];o.slice(1).forEach((x,p)=>l.push(l[p]+Math.hypot(x[0]-o[p][0],x[1]-o[p][1])));let u=l.at(-1),f=x=>{let p=Math.max(0,Math.min(o.length-2,l.findIndex(_=>_>=x-1e-9)-1)),g=fe((x-l[p])/(l[p+1]-l[p]||1),0,1);return[dt(o[p][0],o[p+1][0],g),dt(o[p][1],o[p+1][1],g)]},d=[0,u,...e[c].map(x=>{let p=s(o,x);return l[p.k]+(l[p.k+1]-l[p.k])*p.t})].sort((x,p)=>x-p).filter((x,p,g)=>!p||x-g[p-1]>1.3);u-d.at(-1)>0&&d.length>1&&u-d.at(-1)<=1.3&&(d[d.length-1]=u);let m=r(f(d[0]),h);d.slice(1).forEach((x,p)=>{let g=d[p],_=Math.max(1,Math.round((x-g)/lp));for(let y=1;y<=_;y++){let M=r(f(dt(g,x,y/_)),h);a(m,M),m=M}})}),n}function tM(i){let t=[];for(;;){let e=new Set([i[0]]),n=[i[0]];for(;n.length;)for(let u of n.pop().links)e.has(u)||(e.add(u),n.push(u));let s=i.filter(u=>!e.has(u));if(!s.length)return t;let r=null;for(let u of e)for(let f of s){let d=Math.hypot(u.x-f.x,u.z-f.z);(!r||d<r.d)&&(r={d,a:u,b:f})}let{a,b:o,d:h}=r,c=Math.max(1,Math.round(h/lp)),l=a;for(let u=1;u<=c;u++){let f=u===c?o:{x:dt(a.x,o.x,u/c),z:dt(a.z,o.z,u/c),y:0,within:!1,links:[]};u<c&&i.push(f),l.links.push(f),f.links.push(l),l=f}t.push({kind:"path",wide:1.6,line:[[a.x,-a.z],[o.x,-o.z]]})}}var eM=i=>i.map(t=>{let e=mr(t,-1.7);return{kind:"path",wide:1.6,line:[...e,e[0]]}}),nM={path:[[-.62,"#a9ad80"],[-.46,"#b3ae87"],[-.36,"#cfc0a0"],[-.18,"#cdbd9c"],[-.08,"#b2ae84"],[.08,"#b2ae84"],[.18,"#cdbd9c"],[.36,"#cfc0a0"],[.46,"#b3ae87"],[.62,"#a9ad80"]],yard:[[-.62,"#b9b08e"],[-.44,"#c9bda2"],[-.2,"#cdc3ab"],[.2,"#cdc3ab"],[.44,"#c9bda2"],[.62,"#b9b08e"]],road:[[-.5,"#8e979e"],[-.2,"#949da3"],[.2,"#949da3"],[.5,"#8e979e"]],side:[[-.5,"#b3b8bb"],[.5,"#b3b8bb"]]},iM={path:-.024,yard:-.021,road:-.017,side:-.012};function sM(i){let t=i.length,e=n=>{let[s,r]=i[n],[a,o]=i[n+1],h=Math.hypot(a-s,o-r)||1;return[-(o-r)/h,(a-s)/h]};return i.map((n,s)=>{let r=e(Math.max(0,s-1)),a=e(Math.min(t-2,s)),o=Math.max(.5,1+r[0]*a[0]+r[1]*a[1]);return[(r[0]+a[0])/o,(r[1]+a[1])/o]})}var rM=i=>i.flatMap((t,e)=>{let n=i[e+1];if(!n)return[t];let s=Math.max(1,Math.ceil(Math.hypot(n[0]-t[0],n[1]-t[1])/3));return Array.from({length:s},(r,a)=>[dt(t[0],n[0],a/s),dt(t[1],n[1],a/s)])});function aM(i,t,e,n){let s=new xe,r=new xe,a=new xe,o=B(0,1,0),h=new gt("#eceeea"),c=(f,d,m,x,p,g)=>{let _=f.p.length/3,y=x.length;d.forEach(([M,v],b)=>x.forEach(([S,w])=>{let A=M+m[b][0]*S,E=v+m[b][1]*S,T=.94+(hp(A*.7+30,E*.7+30)-.5)*.2;f.vertex(B(A,p,-E),o,A*g,-E*g,w.clone().multiplyScalar(T))}));for(let M=0;M<d.length-1;M++)for(let v=0;v<y-1;v++){let b=_+M*y+v;f.i.push(b,b+y,b+1,b+1,b+y,b+y+1)}};t.forEach(({kind:f,wide:d,line:m},x)=>{if(f==="foot")return;if(f==="cross"){let[[v,b],[S,w]]=[m[0],m.at(-1)],A=Math.hypot(S-v,w-b),E=[(S-v)/A,(w-b)/A];for(let T=.6;T<A-.6;T+=.9)c(a,[[v+E[0]*T,b+E[1]*T],[v+E[0]*(T+.45),b+E[1]*(T+.45)]],[[-E[1],E[0]],[-E[1],E[0]]],[[-d/2,h],[d/2,h]],-.006,1);return}let p=rM(m),g=sM(p),_=iM[f]+x*2e-5,y=v=>/^#[ab][39a]/.test("#"+v.getHexString()),M=v=>{let b=f==="path"?v.clone().lerp(n,y(v)?.45:.06):v;return f==="path"||f==="yard"?new gt(e.earth("#"+b.getHexString(),f==="path"&&y(v)?.8:.28)):b};if(c(f==="road"||f==="side"?r:s,p,g,nM[f].map(([v,b])=>[v*d,M(new gt(b))]),_,.42),f==="road"){for(let v of d>5?[-1,1]:[])c(a,p,g,[[v*(d/2-.55)-.07,h],[v*(d/2-.55)+.07,h]].sort((b,S)=>b[0]-S[0]),-.0075,1);if(d>8)for(let v=0;v+1<p.length;v+=2)c(a,p.slice(v,v+2),g.slice(v,v+2),[[-.07,h],[.07,h]],-.0075,1)}});let l=e.soil(0,"#fff").map,u=(f,d,m)=>{if(!f.i.length)return;let x=new pe(f.done(),new Ie({vertexColors:!0,side:Ee,polygonOffset:!0,polygonOffsetFactor:-m,polygonOffsetUnits:-m,...d}));x.receiveShadow=!0,x.renderOrder=m,i.add(x)};u(s,{map:l},1),u(r,{map:l},2),u(a,{},3)}function oM(i,t,e,n,s){let r=n<3||n===12,[a,o]=r?["#8d8e6c","#b9b093"]:n>9?["#7f8a54","#b2ab72"]:["#5f8a45","#9db873"],h=r?.13:.2,c=Ne(77),l=new Ve(i,e.tuft,e.grass,{to:13}),u=new Ve(i,e.tuft,e.grass,{from:13,to:60}),f=t.flatMap((g,_)=>g.line.slice(1).map((y,M)=>({k:_,a:g.line[M],b:y,half:g.wide/2-.25}))),d=g=>[0,1].flatMap(_=>[Math.min(...g.map(y=>y[_])),Math.max(...g.map(y=>y[_]))]),m=(g,_,y)=>g[0]<_[1]+y&&g[1]>_[0]-y&&g[2]<_[3]+y&&g[3]>_[2]-y,x=s.map(g=>({q:g,s:d(g)}));f.forEach(g=>g.s=d([g.a,g.b]));let p=(g,_,y,M)=>y.every(({a:v,b,half:S})=>{let w=b[0]-v[0],A=b[1]-v[1],E=fe(((g-v[0])*w+(_-v[1])*A)/(w*w+A*A||1),0,1);return Math.hypot(g-v[0]-w*E,_-v[1]-A*E)>S})&&!M.some(({q:v})=>tn(v,g,_));return t.forEach(({kind:g,wide:_,line:y},M)=>{if(g==="foot"||g==="cross"||g==="road"&&_>8)return;let v=g==="path";y.slice(1).forEach((b,S)=>{let w=y[S],A=Math.hypot(b[0]-w[0],b[1]-w[1]),E=[-(b[1]-w[1])/A,(b[0]-w[0])/A],T=d([w,b]),U=f.filter(R=>R.k!==M&&m(R.s,T,_+R.half)),P=x.filter(R=>m(R.s,T,_));for(let R=0;R<A*(v?15:9);R++){let N=c(),k=v&&c()<.22,V=k?(c()-.5)*_*.2:(c()<.5?-1:1)*_*(.44+c()*c()*.34),W=dt(w[0],b[0],N)+E[0]*V,D=dt(w[1],b[1],N)+E[1]*V;if(!p(W,D,U,P))continue;let z=h*(k?.42:.55+c()*.9),L=nt(a,o,c());l.add(we(W,-.03,-D,0,c()*xt,0,z*1.1,z),L),R%4===0&&u.add(we(W,-.03,-D,0,c()*xt,0,z*2.6,z*1.1),L)}})}),[l.ready(),u.ready()]}function cM(i,t,{kit:e,month:n,rest:s,focus:r,state:a}){let o=hn(t),h=[],c=n<3||n===12,l=s?["#bdb98d",.75]:["#a8997f",0];i.add(_n(t,-.01,e.soil(l[1],l[0]),.35));let u=d=>h.push(new os(i,t,o,{margin:.3,...d})),f=new gt;if(!s&&r&&gr(u,{map:e.soil(0,l[0]).map,color:e.earth(l[0]),litter:e.grass,lift:-.01,size:.5}),s||a?.weedy){let d=c?.42:.66,[m,x]=c?["#8f9258","#c6b581"]:n>9?["#7d8a4e","#c2b072"]:["#5c8c40","#a3c06a"],p=(g,_)=>(y,M,v,b,S)=>{let w=Et(.25,.7,hp(b*.3+10,S*.3+10));if(ue(y,M,4)>g*(.3+w*.8))return!1;v.s=d*_*(.55+ue(y,M,5)*.5),v.t=v.s*(.45+w*.5)*(.7+ue(y,M,6)*.5),f.copy(nt(m,x,ue(y,M,7))),v.c=f};r&&u({dp:.5,dq:.5,jitter:1,seed:61,put:p(.85,1),tiers:[{shapes:[e.weed],material:e.grass,from:0,to:7},{shapes:[e.weedFar],material:e.grass,from:7,to:20}]}),u({dp:1.1,dq:1.1,jitter:1,seed:65,put:p(1,1.7),tiers:[{shapes:[e.weedFar],material:e.grass,from:r?20:0,to:110}]})}return h.forEach(d=>d.ready()),h}function up({site:i,houses:t,fields:e}){let n=i.roads.filter(p=>p.line.length>1),s=n.some(p=>p.walk!==!1)?cp(n):[];if(s.length||(n=eM(i.rings),s=cp(n)),!s.length)throw Error("\u6B69\u3051\u308B\u9053\u304C\u3042\u308A\u307E\u305B\u3093");n=[...n,...tM(s)];let r=s.map(p=>p.x),a=s.map(p=>-p.z),o=[Math.min(...r),Math.min(...a)],h=[Math.max(...r),Math.max(...a)],c={L:h[0]-o[0],W:h[1]-o[1],at:()=>[(o[0]+h[0])/2,(o[1]+h[1])/2]},l=[4,6,8,10,1],u=t.map(p=>p.ring);i.plots.forEach(p=>ul(p.ring,u));let f=new Map([...t,...i.plots].flatMap(p=>{let g=p.look?.ends?.find(_=>_.gap);return g?[[p.ring,g.to*Math.PI/180]]:[]}));function d(p){let[g,_]=Q_(p),y=(P,R,N,k)=>{let V=(W,D,z)=>(D[0]-W[0])*(z[1]-W[1])-(D[1]-W[1])*(z[0]-W[0]);return V(P,R,N)*V(P,R,k)<0&&V(N,k,P)*V(N,k,R)<0},M=P=>u.some(R=>R!==p&&!tn(R,g,_)&&R.some((N,k)=>y([P.x,-P.z],[g,_],N,R[(k+1)%R.length]))),v=s.map(P=>({s:P,gap:tn(p,P.x,-P.z)?0:Cn(p,P.x,-P.z),far:Math.hypot(P.x-g,-P.z-_)})),b=Math.min(...v.map(P=>P.gap)),S=f.get(p),w=P=>{let R=Math.atan2(P.x-g,-P.z-_)-S;return Math.abs(Math.atan2(Math.sin(R),Math.cos(R)))};if(S!==void 0){let P=v.map(R=>({...R,off:w(R.s)})).filter(R=>R.gap<16&&R.off<.6).sort((R,N)=>Math.abs(R.gap-4)+R.off*9-Math.abs(N.gap-4)-N.off*9)[0];if(P)return{spot:P.s,yaw:Math.atan2(-(g-P.s.x),_+P.s.z)}}let A=v.filter(P=>P.gap<b+(u.includes(p)?20:9)).map(P=>({...P,cost:(u.includes(p)?Math.abs(P.gap-7)*1.5+(P.s.yard?0:8)+(-P.s.z>_?5:0):P.gap*1.5+P.far*.6)+(M(P.s)?14:0)})).sort((P,R)=>P.cost-R.cost)[0],E=(P,R)=>Math.atan2(-(P-A.s.x),-(R-A.s.z)),T=E(g,-_),U=A.s.links.map(P=>{let R=E(P.x,P.z)-T;return Math.atan2(Math.sin(R),Math.cos(R))}).sort((P,R)=>Math.abs(P)-Math.abs(R))[0]||0;return{spot:A.s,yaw:T+(u.includes(p)?0:fe(U,-.62,.62))}}function m(p,g,_=1/0){let y=new Map([[p,{d:0,by:null}]]),M=new Set([p]),v=new Set;for(;M.size;){let b=null;for(let S of M)(!b||y.get(S).d<y.get(b).d)&&(b=S);if(M.delete(b),v.add(b),b===g){let S=[];for(let w=b;w;w=y.get(w).by)S.unshift(w);return S}for(let S of b.links){let w=y.get(b).d+Math.hypot(S.x-b.x,S.z-b.z);v.has(S)||w>_||y.has(S)&&y.get(S).d<=w||(y.set(S,{d:w,by:b}),M.add(S))}}return g?null:y}function x(p,g,{kit:_,light:y,month:M,now:v}){let b=new Set(Object.values(_)),S=new di,w=new Ei,A=new De,E=i.plots.map(D=>{let z=hn(D.ring),[L,F]=z.at(0,0);return{p:D,b:z,x:L,y:F,r:Math.hypot(z.L,z.W)/2+1,full:!1,rough:!1,group:[],holder:null,last:null}}),T=(D,z)=>tn(D.p.ring,z.x,-z.z)?0:Cn(D.p.ring,z.x,-z.z),U=(D,z)=>Math.min(...z.map(L=>T(D,L))),P=D=>{D.holder&&(D.holder.traverse(z=>{z.isInstancedMesh&&z.dispose(),z.geometry&&!b.has(z.geometry)&&!Object.values(_).includes(z.geometry)&&z.geometry.dispose()}),p.remove(D.holder))};function R(D,z,L=!1){let{p:F}=D,q=new gn,G=v?F.state||{}:{},H=z?[{x:D.x,z:-D.y,y:0,within:!0}]:null,et={kit:_,light:y,month:M,focus:H,own:F.look};P(D),L?(q.add(_n(F.ring,-.01,_.soil(F.rest?.75:.15,F.rest?"#bdb98d":"#c4b192"),.35)),D.group=[]):F.crop==="kiwi"?D.group=Ca(q,F.ring,{...et,stage:v?F.now:Ra(M),state:v?G:{pruned:!0}}).group:F.crop==="rice"?D.group=Ua(q,F.ring,{...et,stage:v?F.now:j_(M),state:G}).group:F.parts?D.group=ka(q,F.ring,{...et,house:!!F.house,parts:F.parts.map(at=>v?{crop:at.crop,stage:at.now,state:{...at.state,...G}}:{crop:at.crop,stage:at.year[M-1],state:{}})}).group:D.group=cM(q,F.ring,{...et,rest:!!F.rest,state:G}),Object.assign(D,{holder:q,full:z,rough:!L,last:null}),p.add(q)}let N=new gt(["#b3a77c","#a5ad74","#8fae62","#86a860","#aaa870"][fl(M)]);aM(p,n,_,N);let k=oM(p,n,_,M,[...i.plots.map(D=>D.ring),...u]),V=!1;return{group:[],fill:D=>{for(let z of k)z.fill(D);for(let z of E){let L=U(z,D);if(!(z.last!==null&&z.last>112&&L>112)){z.last=L;for(let F of z.group)F.fill(D)}}},start(D){for(let z of E){let L=U(z,[D]);R(z,L<uu*.5,L>=uu*.5)}V=!0},near(D){let z=0;for(let L of E)!L.full&&U(L,[D])<uu*.5&&(R(L,!0),z++);return z},next(D){let z=V?E.map(q=>({i:q,d:U(q,[D])})).filter(({i:q,d:G})=>!q.full&&(G<110||!q.rough)).sort((q,G)=>q.d-G.d):[];if(!z.length)return!1;let{i:L,d:F}=z[0];R(L,F<110);for(let q of L.group)q.fill([D]);return L.last=U(L,[D]),!0},renew(D,z,L){let F=E[D];if(F){F.p=z,R(F,!0);for(let q of F.group)q.fill([L])}},bare(D,z){for(let L of E)if(U(L,[D])<z){L.last=null;for(let F of L.group)F.cast?F.fill(null):F.back?(F.mesh.castShadow=!0,F.fill([D],[9,1/0])):F.shadow&&F.fill([D],[0,9])}},cull(D,z){w.setFromProjectionMatrix(A.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse));for(let L of E)L.holder.visible=z||w.intersectsSphere(S.set(B(L.x,1,-L.y),L.r))}}}return{months:l,airs:l.map(fl),air:fl,land:l.map(p=>K_[fl(p)]),grow:x,stop:d,route:m,roads:n,stands:()=>({box:c,spots:s,pitch:()=>-.05})}}var ls=Math.PI/180,TS=on(24,77),fu=Math.sqrt,Pn=([i,t,e],[n,s,r],a,o)=>{let h=n-i,c=s-t,l=r-e,u=h*h+c*c+l*l||1,f=(d,m,x)=>{let p=d-i,g=m-t,_=x-e,y=Math.min(1,Math.max(0,(p*h+g*c+_*l)/u)),M=p-h*y,v=g-c*y,b=_-l*y;return f.t=y,fu(M*M+v*v+b*b)-a-(o-a)*y};return f},Ln=([i,t,e],[n,s,r])=>{let a=(o,h,c)=>{let l=(o-i)/n,u=(h-t)/s,f=(c-e)/r,d=fu(l*l+u*u+f*f),m=l/n,x=u/s,p=f/r,g=fu(m*m+x*x+p*p);return g<1e-6?-Math.min(n,s,r):d*(d-1)/g};return a.t=.5,a},gp=(i,t,e)=>{let n=e-Math.abs(i-t);return n>0?Math.min(i,t)-n*n/e/4:Math.min(i,t)},du=(i,t,e,n,s)=>{let r=9;for(let a=0;a<i.length;a++)r=gp(r,i[a](e,n,s),t[a]);return r};function pu(i,[t,e],n){let s=[0,1,2].map(_=>Math.ceil((e[_]-t[_])/n)+1),[r,a,o]=s,h=new Float32Array(r*a*o),c=(_,y,M)=>_+r*(y+a*M),l=new Int32Array(r*a*o).fill(-1),u=[],f=[],d=4,m=d*n*1.45;for(let _=0;_<o;_+=d)for(let y=0;y<a;y+=d)for(let M=0;M<r;M+=d){let v=i(t[0]+(M+1.5)*n,t[1]+(y+1.5)*n,t[2]+(_+1.5)*n),b=Math.abs(v)>m;for(let S=_;S<Math.min(o,_+d);S++)for(let w=y;w<Math.min(a,y+d);w++)for(let A=M;A<Math.min(r,M+d);A++)h[c(A,w,S)]=b?v:i(t[0]+A*n,t[1]+w*n,t[2]+S*n)}let x=[];for(let _=0;_<8;_++)for(let y of[1,2,4])_&y||x.push([_,_|y]);for(let _=0;_<o-1;_++)for(let y=0;y<a-1;y++)for(let M=0;M<r-1;M++){let v=w=>h[c(M+(w&1),y+(w>>1&1),_+(w>>2&1))],b=[0,0,0],S=0;for(let[w,A]of x){let E=v(w),T=v(A);if(E<0==T<0)continue;let U=E/(E-T);for(let P=0;P<3;P++)b[P]+=dt(w>>P&1,A>>P&1,U);S++}S&&(l[c(M,y,_)]=u.length/3,u.push(t[0]+(M+b[0]/S)*n,t[1]+(y+b[1]/S)*n,t[2]+(_+b[2]/S)*n))}for(let _=1;_<o-1;_++)for(let y=1;y<a-1;y++)for(let M=1;M<r-1;M++){let v=h[c(M,y,_)]<0,b=(S,w,A,E,T)=>{h[S]<0!==v&&(v?f.push(w,A,E,w,E,T):f.push(w,E,A,w,T,E))};b(c(M+1,y,_),l[c(M,y-1,_-1)],l[c(M,y,_-1)],l[c(M,y,_)],l[c(M,y-1,_)]),b(c(M,y+1,_),l[c(M-1,y,_-1)],l[c(M-1,y,_)],l[c(M,y,_)],l[c(M,y,_-1)]),b(c(M,y,_+1),l[c(M-1,y-1,_)],l[c(M,y-1,_)],l[c(M,y,_)],l[c(M-1,y,_)])}let p=n*.5,g=new Float32Array(u.length);for(let _=0;_<u.length;_+=3){let[y,M,v]=[u[_],u[_+1],u[_+2]],b=[i(y+p,M,v)-i(y-p,M,v),i(y,M+p,v)-i(y,M-p,v),i(y,M,v+p)-i(y,M,v-p)],S=Math.hypot(...b)||1;b.forEach((w,A)=>g[_+A]=w/S)}return{p:new Float32Array(u),n:g,faces:f}}var dl=[20.8,26.2,.6],pl=[.24,.96,.12],fp=(i,t,e,n)=>n[0]*.18-n[1]*.3+n[2]*.93,Pi=(i,t,e,n,s={})=>({coat:(r,a,o)=>{let h=dt(i,t,r),c=s.inner?s.inner(h,a,o):0;return[n+h*e,(s.dark??.85)*(1-c),c*(s.cream??.8),s.tone??.3]},...s});function hM(){let i=(r,a)=>({len:1.5,comb:[-.7,-.6,0],k:5,coat:(o,h,c)=>{let l=dt(r,a,o),u=fp(...h,c),f=Et(.62,.9,l);return[l*4.6+h[2]*.05,(1-Et(.42,.92,u)*Et(18,12.5,h[1]))*(1-f*.6),Et(.55,.95,u)*Et(17,11,h[1])*(1-f*.7),dt(.55,.2,Et(-.5,.7,u))*(1-f*.35)]}}),t=[.92,-.25,.2],e=(r,a,o)=>Et(.25,.95,o[0]*t[0]+o[1]*t[1]+o[2]*t[2])*(1-r*.55),n=(r,a,o)=>Et(-.2,.55,-o[0]*.5+o[1]*.55-o[2]*.1)*.9;return[[Ln([0,8.2,0],[9.6,8.3,9]),i(0,.1)],[Pn([0,8.8,0],[9,14.2,0],8.8,9),i(0,.45)],[Pn([9,14.2,0],[18.5,19,-.2],9,7.4),i(.45,.86)],[Ln([9,9.2,5],[9.4,7.4,6.2]),{len:1.7,comb:[-.3,-.8,.1],k:5,coat:(r,a,o)=>{let h=fp(...a,o),c=Et(15.5,11,a[1]);return[a[0]*.24,.75*(1-Et(.1,.7,h)*c),Et(0,.55,h)*c,.18]}}],[Ln([19.2,17.4,1],[7,8,7]),i(.86,.95)],[Pn([19.4,20,0],[21.4,28,.8],6.7,5.9),{len:1.3,comb:[-.1,-1,0],k:4,coat:(r,a,o)=>[r*2.2+.2,.42*(1-Et(.2,.8,o[2])),.14*Et(0,.7,o[2]),.26]}],[Ln([17.6,15.2,5.2],[4.5,6,3.9]),Pi(0,.2,5,.1,{len:1.1,comb:[.3,-.9,.1],k:3.5})],[Pn([18.2,14.6,5.8],[24.2,8.6,8.4],3.7,2.75),Pi(.1,.55,5,.1,{len:.8,comb:[.6,-.7,.2],k:2.5})],[Pn([24.2,8.6,8.4],[29.2,3.1,10],2.7,2.15),Pi(.55,1,5,.1,{len:.55,comb:[.6,-.7,.2],k:1.4,dark:.9})],[Ln([30.2,2.2,10.3],[2,1.6,1.9]),{len:.35,comb:[.9,-.3,.2],k:1.6,coat:()=>[0,0,.08,.24]}],[Ln([22,16,-4.4],[4.3,6,3.8]),Pi(0,.2,5,.4,{len:1.1,comb:[.3,-.9,0],k:3.5})],[Pn([22.4,15,-5],[26.4,8.6,-7.4],3.5,2.7),Pi(.1,.55,5,.4,{len:.8,comb:[.5,-.8,-.2],k:2.5})],[Pn([26.4,8.6,-7.4],[29.4,3,-8.4],2.6,2.1),Pi(.55,1,5,.4,{len:.55,comb:[.5,-.8,-.2],k:1.4,dark:.9})],[Ln([30.4,2.2,-8.5],[2,1.6,1.9]),{len:.35,comb:[.9,-.3,0],k:1.6,coat:()=>[0,0,.08,.24]}],[Pn([.6,9.6,3.6],[.8,9,13],7,4.7),Pi(0,.5,6,.15,{len:1.3,comb:[-.1,-.2,.9],k:3.5,dark:1,tone:.24,inner:e})],[Pn([.8,9,13],[-1.8,3.7,21.8],4.5,2.5),Pi(.5,1,6,.15,{len:.8,comb:[-.1,-.4,.9],k:1.8,dark:.85,tone:.22,inner:e})],[Pn([-1.8,3.4,21.6],[-2.7,3.5,25.6],2.3,1.9),{len:.4,comb:[0,0,1],k:1.6,coat:(r,a,o)=>[0,0,.05,.2]}],[Pn([9.4,6.4,5],[13,5.4,13],5.8,3.9),Pi(0,.5,6,.6,{len:1.3,comb:[.2,-.2,.9],k:3.5,inner:n,tone:.12})],[Pn([13,5.4,13],[11.6,3.3,20.2],3.7,2.4),Pi(.5,1,6,.6,{len:.8,comb:[0,-.3,.9],k:1.8,dark:.6,inner:n,tone:.12})],[Pn([11.6,3.1,20.2],[11.3,4.6,23.2],2.2,1.9),{len:.4,comb:[0,.4,.9],k:1.6,coat:(r,a,o)=>[0,0,.05,.2]}]]}function uM(i,t,e,n,s){let r=B(...t).normalize(),a=B().crossVectors(r,B(...e)).normalize(),o=B().crossVectors(a,r),h=B(),c=[[-1.62,-.35],[-.58,.25],[.58,.25],[1.62,-.35]],l=[[Ln([0,0,-.4],[2.25,1.6,2.5]),1],...c.map(([v,b])=>[Ln([v,-.22,1.75+b],[.86,.98,1.15]),.42])],u=l.map(v=>v[0]),f=l.map(v=>v[1]),d=(v,b,S)=>du(u,f,v,b,S),x=pu((v,b,S)=>(h.set(v-i[0],b-i[1],S-i[2]).divideScalar(n),d(h.dot(a),h.dot(o),h.dot(r))*n),[i.map(v=>v-4.2*n),i.map(v=>v+4.2*n)],.46),p=x.p.length/3,g=new Float32Array(p*4),_=new Float32Array(p*4),y=new Float32Array(p*3),M=new Float32Array(p);for(let v=0;v<p;v++){h.set(x.p[v*3]-i[0],x.p[v*3+1]-i[1],x.p[v*3+2]-i[2]).divideScalar(n);let b=h.dot(a),S=h.dot(o),w=h.dot(r),A=-(x.n[v*3]*o.x+x.n[v*3+1]*o.y+x.n[v*3+2]*o.z),E=Et(.3,.1,Math.min(...[-1.1,0,1.1].map(U=>Math.abs(b-U))))*Et(1.2,1.9,w),T=Et(.35,.6,A)*Math.max(...c.map(([U,P])=>Et(.82,.55,Math.hypot((b-U)*1.15,(w-1.75-P)*.8))),Et(1.4,1.1,Math.hypot(b*.95,(w+.75)*1.25)));g.set([0,E*.75,.1*(1-T),dt(.1,s?.42:.2,Et(-.1,.6,A))+1.6*T],v*4),_.set([r.x,r.y,r.z,dt(.38,.05,Math.max(T,E))],v*4),y.set([r.x,r.y,r.z],v*3)}return{...x,coat:g,comb:_,axis:y,sway:M}}var fM=[[[31.2,1.9,10.5],[.96,-.12,.26],[.1,1,0],1.16,0],[[31.4,1.85,-8.6],[.99,-.12,-.05],[.1,1,0],1.14,0],[[-2.9,3.9,27.2],[-.12,.86,.5],[-.02,.5,-.86],1.05,1],[[11.1,5.4,24.4],[0,.9,.42],[.04,.42,-.9],1.02,1]];function dM(i){let t={faces:[]},e=0;for(let n of["p","n","coat","comb","axis","sway"]){let s=new Float32Array(i.reduce((a,o)=>a+o[n].length,0)),r=0;for(let a of i)s.set(a[n],r),r+=a[n].length;t[n]=s}for(let n of i){for(let s of n.faces)t.faces.push(s+e);e+=n.p.length/3}return t}var xp=null;function pM(){let i=hM(),t=i.map(l=>l[0]),e=i.map(l=>l[1].k),n=xp=(l,u,f)=>Math.max(du(t,e,l,u,f),.15-u),s=pu(n,[[-12,-.6,-14],[36,33,31]],.95),r=s.p.length/3,a=new Float32Array(r*4),o=new Float32Array(r*4),h=new Float32Array(r*3),c=new Float32Array(r);for(let l=0;l<r;l++){let u=[s.p[l*3],s.p[l*3+1],s.p[l*3+2]],f=[s.n[l*3],s.n[l*3+1],s.n[l*3+2]],d=[];for(let v=0;v<t.length;v++){let b=t[v](u[0],u[1],u[2]);if(d.length>3&&b>=d[3].d)continue;let S=d.length;for(;S&&d[S-1].d>b;)S--;d.splice(S,0,{d:b,t:t[v].t,o:i[v][1]}),d.length>4&&d.pop()}let m=[0,0,0,0],x=[0,0,0,0],p=0;d.forEach((v,b)=>{let S=Math.exp(-(v.d-d[0].d)*1.5),w=v.o.coat(v.t,u,f);p+=S,b||(m[0]=w[0]*1e3);for(let A=1;A<4;A++)m[A]+=w[A]*S;v.o.comb.forEach((A,E)=>x[E]+=A*S),x[3]+=v.o.len*S}),a.set([m[0]/1e3,m[1]/p*(d[1].o.coat===d[0].o.coat?1:Et(0,1.1,d[1].d-d[0].d)*.45+.55),m[2]/p,m[3]/p],l*4);let g=(u[0]-dl[0])*pl[0]+(u[1]-dl[1])*pl[1]+(u[2]-dl[2])*pl[2],_=Math.hypot(u[0]-20.6,u[2]-.4)<11?1:0,y=d[0].o.comb,M=Math.hypot(...y)||1;c[l]=Et(-6.5,1.6,g)*_,h.set(y.map(v=>v/M),l*3),o.set([x[0]/p,x[1]/p,x[2]/p,x[3]/p*(_?dt(.12,1,Et(.5,1.5,Math.abs(g+1.4))):1)*Et(0,1.6,u[1]+.3)],l*4)}return dM([{...s,coat:a,comb:o,axis:h,sway:c},...fM.map(l=>uM(...l))])}var mM=[21.4,31.6,1.6],Li=[2.75,.1,4.05];function gM(){let i=[[Ln([0,.3,-.4],[6.3,5.5,5.9]),2],[Ln([3.7,-1.8,1],[3.7,3.3,3.5]),2.4],[Ln([-3.7,-1.8,1],[3.7,3.3,3.5]),2.4],[Ln([0,-3.6,-1.6],[5.5,4.6,5]),3],[Pn([0,1.6,4.1],[0,-1.1,6.1],2.2,1.1),1.8],[Ln([1.3,-2.15,5.55],[1.8,1.35,1.6]),.8],[Ln([-1.3,-2.15,5.55],[1.8,1.35,1.6]),.8],[Ln([0,-3.5,4.7],[1.7,1.1,1.5]),1.2],[Pn([1.6,1.5,4.2],[4.1,1.2,3],1.15,1),1],[Pn([-1.6,1.5,4.2],[-4.1,1.2,3],1.15,1),1]],t=i.map(l=>l[0]),e=i.map(l=>l[1]),s=pu((l,u,f)=>{let d=du(t,e,l,u,f),m=Math.abs(l)-Li[0],x=(1-Math.hypot(m/1.22,(u-Li[1]-m*.24)/.66,(f-Li[2]-.7)/1.5))*.7;return-gp(-d,-x,.25)},[[-8.4,-9,-8.5],[8.4,7.5,8.5]],.4),r=s.p.length/3,a=new Float32Array(r*4),o=new Float32Array(r*4),h=new Float32Array(r).fill(1),c=new Float32Array(r*3);for(let l=0;l<r;l++)c.set([0,.28,-.96],l*3);for(let l=0;l<r;l++){let[u,f,d]=[s.p[l*3],s.p[l*3+1],s.p[l*3+2]],m=Math.abs(u)-Li[0],x=d>2.5?Math.hypot(m/1.22,(f-Li[1]-m*.24)/.66):9,p=Math.hypot(u,f+1,d-6)||1;o.set([u/p,(f+1)/p,(d-6)/p,dt(.22,.95,Et(6,-1,d))*Et(1.05,2.2,x)*(f<-2.4&&d<3?1.25:1)],l*4)}return{...s,coat:a,comb:o,sway:h,axis:c}}var xM=(i,t)=>{let e=new gt(t);return`const vec3 ${i}=vec3(${[e.r,e.g,e.b].map(n=>n.toFixed(4))});`},_M=[["LIGHT","#9f958a"],["GREY","#716962"],["DARK","#1f1b19"],["CREAM","#c9b698"],["WHITE","#c4baac"],["TAN","#806a58"],["SOLE","#231d1b"],["RIM","#211b19"]].map(i=>xM(...i)).join(`
`),_p=`uniform mat4 uHead; attribute vec4 comb; attribute float sway;
  vec3 bend(vec3 p,float w){return mix(p,(uHead*vec4(p,1.)).xyz,w);} vec3 turn(vec3 n,float w){return normalize(mix(n,mat3(uHead)*n,w));}`;function MM(i,t){let e=ti(new Ie({side:Ee}),{glow:.16,warm:[1,.98,.94]}),n=e.onBeforeCompile;return e.defines={[i]:1},e.alphaToCoverage=!0,e.onBeforeCompile=s=>{n(s),Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
      ${_p} attribute float layer; attribute vec4 coat; attribute vec3 axis; flat varying vec3 vAxis; varying vec3 vRoot; varying float vLayer; varying vec4 vCoat; varying float vLong;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=turn(normal,sway);").replace("#include <begin_vertex>",`float h=layer*comb.w; vec3 lay=turn(comb.xyz+vec3(0.,-.15,0.),sway); lay-=objectNormal*dot(lay,objectNormal)*.8;
        vec3 transformed=bend(position,sway)+objectNormal*h*(1.-.35*layer)+lay*h*layer*.75;
        vRoot=position; vAxis=axis; vLayer=layer; vCoat=coat; vLong=comb.w;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      flat varying vec3 vAxis; varying vec3 vRoot; varying float vLayer; varying vec4 vCoat; varying float vLong; uniform float uCell;
      ${_M}
      float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float cloud(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
      vec3 face(vec3 p){
        float ax=abs(p.x), w=cloud(p*1.1)-.5, bx=ax-${Li[0]}, e=p.z>2.5?length(vec2(bx/1.22,(p.y-${Li[1]}-bx*.24)/.66)):9.;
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
      diffuseColor.rgb=hue;`)},e}function dp(i,t){let e=new $n({color:"#0f1012",transparent:!0,opacity:.4,side:Ee,depthWrite:!1,stencilWrite:!0,stencilRef:0,stencilFunc:Mh,stencilZPass:_h});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,i,{sunDir:{value:t}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${_p} uniform vec3 sunDir;`).replace("#include <begin_vertex>","vec3 transformed=bend(position,sway);").replace("#include <project_vertex>","vec4 onLand=modelMatrix*vec4(transformed,1.);onLand.xyz-=sunDir*((onLand.y+.018)/sunDir.y);vec4 mvPosition=viewMatrix*onLand;gl_Position=projectionMatrix*mvPosition;")},e}var Ga=16;function yM({p:i,n:t,faces:e,coat:n,comb:s,sway:r,axis:a}){let o=new ha,h=(c,l,u)=>o.setAttribute(c,new Ye(l,u));return h("position",i,3),h("normal",t,3),h("coat",n,4),h("comb",s,4),h("axis",a,3),h("sway",r,1),o.setIndex(e),o.setAttribute("layer",new Ms(new Float32Array(Ga).map((c,l)=>l/(Ga-1)),1)),o.instanceCount=Ga,o}var hs=26,ei=12;function vM(){let i=(hs+1)*(ei+1),t={p:new Float32Array(i*3),n:new Float32Array(i*3),coat:new Float32Array(i*4),comb:new Float32Array(i*4),sway:new Float32Array(i),axis:new Float32Array(i*3),faces:[]};for(let e=0;e<i;e++)t.axis[e*3]=1;for(let e=0;e<=hs;e++)for(let n=0;n<=ei;n++){let s=e*(ei+1)+n,r=e/hs;t.coat.set([r*6.2+.45,r>.76?0:1,0,r>.76?.8+1.05*Et(.76,.84,r):.26],s*4),t.comb[s*4+3]=2.3*Et(1.03,.88,r)+.3,e<hs&&n<ei&&t.faces.push(s,s+1,s+ei+1,s+1,s+ei+2,s+ei+1)}t.root=new Float32Array(i*3);for(let e=0;e<=hs;e++)for(let n=0;n<=ei;n++){let s=n/ei*Math.PI*2;t.root.set([e*1.15,Math.cos(s)*2,Math.sin(s)*2],(e*(ei+1)+n)*3)}return t}function pp(i,t,e){let n=B(-7.2,4.6,-2.5),s=30/hs,r=Math.sin(t*2.5)*e,a=Math.sin(t*2.5-1.1)*e,o=Math.max(0,Math.sin(t*1.25+.6))*e,h=B(0,1,0),c=B(),l=B(),u=B();for(let f=0;f<=hs;f++){let d=f/hs,m=(-168+d*62+r*d*30+a*d*d*46)*ls,x=dt(2,1.6,d)*Et(1.03,.9,d)*Et(-.12,.05,d)+.05,p=(-26*Et(.35,0,d)+(o*78-4)*Et(.55,1,d))*ls;c.set(Math.cos(p)*Math.cos(m),Math.sin(p),-Math.cos(p)*Math.sin(m)),l.crossVectors(c,h).normalize(),u.crossVectors(l,c);for(let g=0;g<=ei;g++){let _=g/ei*Math.PI*2,y=Math.cos(_),M=Math.sin(_),v=f*(ei+1)+g,b=[u.x*y+l.x*M,u.y*y+l.y*M,u.z*y+l.z*M];i.n.set(b,v*3),i.p.set([n.x+b[0]*x,Math.max(.1,n.y+b[1]*x),n.z+b[2]*x],v*3),i.comb[v*4]=c.x*.9,i.comb[v*4+1]=c.y*.9,i.comb[v*4+2]=c.z*.9}n.addScaledVector(c,s),n.y=Math.max(n.y,2.3)}}var SM=()=>Sn("cat-eye",96,96,()=>(i,t)=>{let e=(i-.5)*2,n=(t-.5)*2,s=Math.hypot(e,n),r=Math.abs(e)<.17*Math.sqrt(Math.max(0,1-n*n/.62));if(Math.hypot(e+.22,n-.34)<.12)return[1,1,1];if(r)return[.03,.03,.03];if(s>.9)return[.1,.08,.07];let o=Et(.2,.9,s);return[dt(.62,.36,o),dt(.62,.42,o),dt(.3,.18,o)]}),bM=()=>Sn("cat-collar",256,32,()=>(i,t)=>{let e=i*14%1-.5,n=e*2.6,s=(t-.46)*2.7,r=n*n+s*s-.42;return r*r*r-n*n*s*s*s*1.6<0?[.95,.9,.86]:[.7,.05,.1]});function mp(i,t){let e=O("#77716a"),n=O("#4a4541"),s=O("#a59b91"),r=O("#8d7a70"),a=3.05,o=4.7,h=B(t*3.95,3.7,-.5),c=B(t*.42,.89,-.06).normalize(),l=B(t*.34,-.05,.94).normalize(),u=B().crossVectors(c,l).normalize().multiplyScalar(-t),f=10,d=7,m=(p,g,_)=>{let y=p/f*2-1,M=g/d,v=a*(1-Math.pow(M,1.25))*(1+.1*Math.sin(M*3.1)),b=y*1.45;return h.clone().addScaledVector(u,Math.sin(b)*v).addScaledVector(l,-Math.cos(b)*v*.62+v*.36+_*.16).addScaledVector(c,M*o-(1-M)*Math.abs(y)*.9)};for(let p=0;p<f;p++)for(let g=0;g<d;g++){let _=Math.abs((p+.5)/f*2-1),y=(g+.5)/d;i.face([m(p,g,0),m(p+1,g,0),m(p+1,g+1,0),m(p,g+1,0)],e.clone().lerp(n,Et(.35,1,y)*.55)),i.face([m(p+1,g,1),m(p,g,1),m(p,g+1,1),m(p+1,g+1,1)],r.clone().lerp(s,Et(.35,.85,_)).lerp(n,Et(.55,1,y)*.45))}let x=Ne(t>0?3:8);for(let p=0;p<16;p++){let g=(x()-.5)*1.3,_=h.clone().addScaledVector(u,g*a*.8+t*-.4).addScaledVector(l,.5).addScaledVector(c,.3+x()*.8),y=_.clone().addScaledVector(c,1.6+x()*1.6).addScaledVector(u,(x()-.3)*1.4).addScaledVector(l,.35);i.tube([_,_.clone().lerp(y,.6).addScaledVector(l,.12),y],[.09,.06,.015],O("#e2dacd"),3)}}var Va=[],mu=()=>(Va.length<2&&Va.push(Va.length?gM():pM()),Va.length>1);function Mp(i,{at:t,turn:e=0,size:n=1},{dir:s}){let r=new gn,a=new gn;r.position.set(t[0],-.03,-t[1]),r.rotation.y=Math.PI-e*ls,r.scale.setScalar(.0112*n),r.add(a),a.position.set(-12,0,-6),i.add(r);let o=new De,h={value:new De},c={uHead:h},l=ht=>({uCell:{value:ht}}),u=s.clone().normalize();u.y<.12&&(u.y=.12);let f={body:{uHead:{value:o},...l(.19)},head:{uHead:{value:new De},...l(.135)},tail:{uHead:h,...l(.21)}};for(;!mu(););let[d,m]=Va,x=vM(),p=[],g=(ht,ut,Mt,Nt)=>{let Vt=yM(ht),Lt=new pe(Vt,MM(ut,Mt));Lt.frustumCulled=!1,Lt.receiveShadow=!0,Nt.add(Lt);let Rt=new pe(Vt,dp(Mt,u));return Rt.frustumCulled=!1,Rt.renderOrder=-.5,Nt.add(Rt),Rt.onBeforeRender=()=>{Vt.instanceCount=1},Rt.onAfterRender=()=>{Vt.instanceCount=Vt.userData.layers},Vt.userData.layers=Ga,p.push(Lt),Lt};g(d,"BODY",f.body,a);let _=new gn,y=new gn;_.matrixAutoUpdate=!1,a.add(_),y.position.set(...mM),y.scale.setScalar(1.1),_.add(y),g(m,"FACE",f.head,y),pp(x,0,1);let M=g({...x,p:x.p},"TAIL",f.tail,a),v=M.geometry;v.setAttribute("root",new Ye(x.root,3));{let ht=M.material.onBeforeCompile;M.material.onBeforeCompile=ut=>{ht(ut),ut.vertexShader=ut.vertexShader.replace("attribute float layer;","attribute float layer; attribute vec3 root;").replace("vRoot=position;","vRoot=root;")},M.material.customProgramCacheKey=()=>"cat-tail"}let b=new xe;mp(b,1),mp(b,-1);let S=(ht,ut,Mt)=>{let Nt=b.p.length/3,Vt=10,Lt=7;for(let Rt=0;Rt<=Lt;Rt++)for(let Yt=0;Yt<=Vt;Yt++){let Ht=Rt/Lt*Math.PI,Y=Yt/Vt*Math.PI*2,de=B(Math.sin(Ht)*Math.cos(Y),Math.cos(Ht),Math.sin(Ht)*Math.sin(Y));b.vertex(B(ht[0]+de.x*ut[0],ht[1]+de.y*ut[1],ht[2]+de.z*ut[2]),de,0,0,Mt)}for(let Rt=0;Rt<Lt;Rt++)for(let Yt=0;Yt<Vt;Yt++){let Ht=Nt+Rt*(Vt+1)+Yt,Y=Ht+Vt+1;b.i.push(Ht,Ht+1,Y,Y,Ht+1,Y+1)}},w=O("#85503f");S([0,-1,7],[.86,.44,.46],w),S([0,-1.32,7.06],[.42,.4,.38],w);let A=O("#3a2b28");b.tube([B(0,-1.55,7.12),B(0,-2.15,7.1)],[.06,.06],A,4);for(let ht of[-1,1])b.tube([B(0,-2.15,7.1),B(ht*.55,-2.55,6.98),B(ht*1.25,-2.62,6.62),B(ht*1.9,-2.35,6.05)],[.07,.07,.06,.03],A,4);let E=new Ie({vertexColors:!0,side:Ee}),T=new pe(b.done(),E);T.receiveShadow=!0,y.add(T);let U=new pe(T.geometry,dp(c,u));U.frustumCulled=!1,U.renderOrder=-.5,y.add(U);let P=Ne(12),R=[];for(let ht of[-1,1])for(let ut=0;ut<7;ut++){let Mt=-1.75-ut%4*.28,Nt=6.5+P()*3,Vt=(ut-3)*.11,Lt=B(ht*(1.5+P()*.8),Mt,6.3),Rt=Lt.clone().add(B(ht*Nt*.55,Nt*(Vt*.5+.03),-.6)),Yt=Lt.clone().add(B(ht*Nt,Nt*(Vt-.1),-2.2));R.push(...Lt,...Rt,...Rt,...Yt)}let N=new Qe;N.setAttribute("position",new Ye(new Float32Array(R),3));let k=new pi(N,new si({color:"#f4f1ea",transparent:!0,opacity:.75}));y.add(k);let V=[],W=new Fn({map:SM(),shininess:120,specular:"#8a8a80"}),D=new Ie({color:"#6f675f",side:Ee}),z=new Ie({color:"#2a2523",side:Ee});for(let ht of[-1,1]){let ut=new gn;ut.position.set(ht*Li[0],Li[1],Li[2]),ut.rotation.y=ht*.3,y.add(ut);let Mt=new bs(1.12,20,14),Nt=Mt.attributes.uv,Vt=Mt.attributes.position;for(let Ht=0;Ht<Nt.count;Ht++)Nt.setXY(Ht,Vt.getX(Ht)/2.1+.5,Vt.getY(Ht)/2.1+.5);ut.add(new pe(Mt,W));let Lt=(Ht,Y,de)=>new bs(Ht,18,8,Math.PI,Math.PI,Y,de),Rt=new gn,Yt=new gn;Rt.add(new pe(Lt(1.2,0,Math.PI/2),D),new pe(Lt(1.225,Math.PI/2-.17,.17),z)),Yt.add(new pe(Lt(1.19,Math.PI/2,Math.PI/2),D),new pe(Lt(1.215,Math.PI/2,.14),z)),Rt.children.concat(Yt.children).forEach(Ht=>Ht.scale.z=-1),Rt.rotation.order=Yt.rotation.order="ZXY",Rt.rotation.z=ht*.17,Yt.rotation.z=ht*.12,ut.add(Rt,Yt),V.push({up:Rt,low:Yt})}let L=new gn;L.matrixAutoUpdate=!1,a.add(L);{let ht=new Qe,ut=[],Mt=[],Nt=[],Vt=[],Lt=new rt(...pl).normalize(),Rt=B().crossVectors(Lt,B(0,0,1)).normalize(),Yt=B().crossVectors(Rt,Lt).normalize(),Ht=B(20.55,24.8,.45),Y=40,de=(Tt,ne)=>{let Ot=3;for(;Ot<11&&xp(Tt.x+ne.x*Ot,Tt.y+ne.y*Ot,Tt.z+ne.z*Ot)<0;)Ot+=.1;return Ot};for(let Tt=0;Tt<=Y;Tt++)for(let ne=0;ne<2;ne++){let Ot=Tt/Y*Math.PI*2,Jt=Rt.clone().multiplyScalar(Math.cos(Ot)).addScaledVector(Yt,Math.sin(Ot)),X=Ht.clone().addScaledVector(Jt,de(Ht,Jt)+.42).addScaledVector(Lt,(ne-.5)*1.45);if(ut.push(...X),Mt.push(...Jt),Nt.push(Tt/Y,ne),Tt<Y&&ne<1){let C=Tt*2;Vt.push(C,C+1,C+2,C+2,C+1,C+3)}}ht.setAttribute("position",new Ye(new Float32Array(ut),3)),ht.setAttribute("normal",new Ye(new Float32Array(Mt),3)),ht.setAttribute("uv",new Ye(new Float32Array(Nt),2)),ht.setIndex(Vt);let te=new pe(ht,new Fn({map:bM(),side:Ee,shininess:30,specular:"#442222"}));te.receiveShadow=!0,L.add(te);let me=new pe(new bs(.85,14,10),new Fn({color:"#b9aa9a",shininess:90,specular:"#ffffff"}));me.position.copy(Ht).addScaledVector(Yt,de(Ht,Yt)+.9).addScaledVector(Lt,-1.3),L.add(me)}let F=new On,q=new On,G=new Gn,H=new rt(...dl),et=new De,at=B(),J={yaw:0,pitch:0,roll:0,x:0,y:0,z:0,lid:.56},j=null,st=(ht,ut,Mt)=>ht.makeTranslation(H.x+J.x*Mt,H.y+J.y*Mt,H.z+J.z*Mt).multiply(et.makeRotationFromQuaternion(ut)).multiply(et.makeTranslation(-H.x,-H.y,-H.z));function it(ht,ut,Mt){at.copy(ut.position),a.worldToLocal(at).sub(H);let Nt=ht%19,Vt={yaw:fe(Math.atan2(at.x,at.z)/ls,-62,72),pitch:fe(-Math.atan2(at.y-6,Math.hypot(at.x,at.z))/ls*.75,-38,8),roll:4,x:0,y:0,z:0,lid:.56};if(!Mt&&Nt>6&&Nt<13.5){let Rt=Math.sin(ht*7.2);Object.assign(Vt,{yaw:-60,pitch:46+Rt*7,roll:-14,x:-3.4,y:-3.2+Rt*.5,z:2.6,lid:.92})}else!Mt&&Nt>=13.5&&Nt<16.5&&Object.assign(Vt,{yaw:66,pitch:-4,roll:0,lid:.36});!Mt&&ht%4.3<.16&&(Vt.lid=1);let Lt=j===null||Mt?1:1-Math.exp(-Math.min(.1,Math.max(0,ht-j))*(Vt.lid===1?40:5.5));j=ht;for(let Rt in J)J[Rt]=dt(J[Rt],Vt[Rt],Rt==="lid"?Math.min(1,Lt*2.2):Lt);F.setFromEuler(G.set(J.pitch*ls,J.yaw*ls,J.roll*ls,"YXZ")),q.identity().slerp(F,.69),st(o,F,1),_.matrix.copy(o),_.matrixWorldNeedsUpdate=!0,st(L.matrix,q,.69),L.matrixWorldNeedsUpdate=!0,V.forEach(({up:Rt,low:Yt})=>{Rt.rotation.x=dt(-.95,.42,J.lid),Yt.rotation.x=dt(.8,.36,J.lid)}),pp(x,Mt?1.1:ht,1);for(let Rt of["position","normal","comb"])v.attributes[Rt].needsUpdate=!0;a.scale.set(1,1+(Mt?0:.006*Math.sin(ht*2.1)),1)}let ft=B(),pt=.62+.5*Math.min(1.6,Math.hypot(u.x,u.z)/u.y),_t=B(-u.x,0,-u.z).normalize().multiplyScalar(pt-.62);return{move(ht,ut,Mt,Nt=1){ft.set(r.position.x,.2,r.position.z);let Vt=ft.distanceTo(ut.position),Lt=Vt/Nt;if(r.visible=Vt<60,!r.visible)return!1;let Rt=Lt<2.4?Ga:Lt<4.5?10:Lt<9?6:Lt<18?4:2;p.forEach(Ht=>{Ht.geometry.instanceCount=Ht.geometry.userData.layers=Rt,Ht.geometry.attributes.layer.array.forEach((Y,de,te)=>te[de]=de/(Rt-1)),Ht.geometry.attributes.layer.needsUpdate=Ht.userData.n!==Rt,Ht.userData.n=Rt}),k.visible=Lt<4.5,it(ht,ut,Mt);let Yt=ft.clone().project(ut);return!Mt&&Vt<22&&Yt.z<1&&Math.abs(Yt.x)<1.25&&Math.abs(Yt.y)<1.4},middle:()=>B(r.position.x,.15,r.position.z).add(_t),reach:pt,size:()=>({triangles:p.reduce((ht,ut)=>ht+ut.geometry.index.count/3*ut.geometry.instanceCount,0),vertices:p.map(ht=>ht.geometry.attributes.position.count)})}}var wM={kiwi:Ia,rice:il},yp=(i,t,e)=>Math.min(...i.slice(1).map(([n,s],r)=>{let[a,o]=i[r],h=n-a,c=s-o,l=fe(((t-a)*h+(e-o)*c)/(h*h+c*c||1),0,1);return Math.hypot(t-a-h*l,e-o-c*l)})),EM=(i,t,e)=>{let n=(s,r,a)=>(r[0]-s[0])*(a[1]-s[1])-(r[1]-s[1])*(a[0]-s[0]);return i.some((s,r)=>{let a=i[(r+1)%i.length];return n(t,e,s)*n(t,e,a)<0&&n(s,a,t)*n(s,a,e)<0})},TM=[{top:"#6f9fd2",low:"#dde8ee",sun:"#ffe6c4",power:4.2,fill:2.6,ground:"#cfc4ae",trees:"#8b8f86"},{top:"#7aaadb",low:"#e3eef3",sun:"#fff0d2",power:4.4,fill:2.8,ground:"#c3cba9",trees:"#86a07c"},{top:"#72a8de",low:"#e1edf4",sun:"#fff4dd",power:4.6,fill:2.7,ground:"#bac7a0",trees:"#6f9470"},{top:"#6fa5dc",low:"#deebf2",sun:"#fff5e2",power:4.6,fill:2.6,ground:"#b4c29b",trees:"#648a66"},{top:"#729fd4",low:"#e2eaed",sun:"#ffe6bf",power:4.4,fill:2.6,ground:"#cac3a4",trees:"#87906f"}];function AM(i,t,e={}){let n=new Kc({canvas:i,antialias:!0,stencil:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});n.debug.checkShaderErrors=!1,n.shadowMap.enabled=!0,n.shadowMap.type=ws,n.shadowMap.autoUpdate=!1,n.toneMapping=fa,n.toneMappingExposure=.98;let s=t.site?up(t):null,r=new Un(80,1,s?.18:.05,s?1700:900),a=1.5,o=Td(),h=new Map,c=s||(wM[t.crop||"kiwi"]??ap(t)),l={trim:s?new gt("#cfcac0"):null,steel:new Fn({vertexColors:!0,shininess:60,specular:"#8a9094"}),wire:new si({color:"#6f777a",transparent:!0,opacity:.7}),tuft:Ad(Ne(4)),weed:qh(Ne(12)),weedFar:qh(Ne(12),!0),water:new Fn({color:"#6d7f8a",specular:"#ffffff",shininess:220,transparent:!0,opacity:.8}),grass:ti(new Ie({vertexColors:!0,side:Ee}),{glow:.6,warm:[1.2,1.2,.6]}),plain:new Ie({vertexColors:!0,side:Ee}),roof:new Ie({vertexColors:!0,map:o,side:Ee}),film:new Ie({vertexColors:!0,side:Ee,transparent:!0,opacity:.72,depthWrite:!1}),soil:(Q,lt)=>{let It=Math.round(Q*4)/4;return h.has(It)||h.set(It,Ta(It)),new Ie({map:h.get(It),color:l.earth(lt,Q)})},earth:(Q,lt=0)=>{if(t.soil!=="dark")return Q;let It=new gt(Q),ee=1-fe(lt,0,1)*.62,$t=It.r*.3+It.g*.6+It.b*.1;return It.lerp(new gt($t,$t*1.02,$t*1.18),ee*.86).multiplyScalar(dt(1,.31,ee)),"#"+It.getHexString()}},u=[],f=[],d=[],m=0,x=0,p=!1,g=[0,0],_=null,y=null,M=null,v=null,b=!0,S=0,w=1,A=[],E=null,T=null,U=0,P=0,R=1,N=0,k=0,V=0,W=0,D=t.stage,z=null,L=0,F=null;[t.field,...t.vegs||[]].forEach(Q=>Q&&ul(Q.ring,t.houses.map(lt=>lt.ring)));let{box:q,grid:G,spots:H,start:et,pitch:at}=c.stands(t.field?.ring,(Q,lt)=>t.houses.some(It=>tn(It.ring,Q,lt)||Cn(It.ring,Q,lt)<.9));A=H||G.flat().filter(Boolean);let J=Q=>Q.links;function j(){_?.traverse(Z=>{Z.isInstancedMesh&&Z.dispose(),Z.geometry&&!Object.values(l).includes(Z.geometry)&&Z.geometry.dispose()});let Q=D===t.stage,lt=Q?t.month:c.months[D],It=TM[Q&&c.air?c.air(lt):c.airs[D]],ee=Q?t.state:{pruned:!0};_=new Gr;let $t=Id(lt),ce=new gt(It.low);_.fog=new Vr(ce,s?.0038:.0052);let Kt=Cd(It.top,It.low,$t,It.sun);Kt.frustumCulled=!1,Kt.renderOrder=-1,_.add(Kt),_.userData.dome=Kt;let re=new aa(new gt(It.top).lerp(new gt("#ffffff"),.55),new gt(It.ground),It.fill);_.add(re),M=new la(It.sun,It.power);let Me=s?it:Math.hypot(q.L,q.W)/2+4;M.position.copy($t).multiplyScalar(120),M.castShadow=!0,M.shadow.mapSize.set(2048,2048),M.shadow.bias=-6e-4,M.shadow.normalBias=.012,Object.assign(M.shadow.camera,{left:-Me,right:Me,top:Me,bottom:-Me,near:20,far:220}),M.shadow.camera.updateProjectionMatrix(),_.add(M,M.target),M.userData.dir=$t;let Le=s?1100:400,I=t.soil==="dark",$=_n([[-Le,-Le],[Le,-Le],[Le,Le],[-Le,Le]],-.05,l.soil(I?.5:c.airs[D]?.6:.25,It.ground),.12);I&&$.material.color.set(It.ground).lerp(new gt("#a9a79c"),.5).multiplyScalar(.62),_.add($),t.fields.forEach(Z=>{let[bt,Gt]=Z.around&&c.land?.[D]||[Z.color,Z.grass??0];_.add(_n(Z.ring,-.03,l.soil(Gt,bt),.2))}),t.houses.forEach(Z=>{try{if(Z.look)return al(_,Z.ring,Z.type,Z.look,l)}catch(bt){console.warn(bt)}tl(_,Z.ring,Z.type,l)});try{u=Yd(_,t.things,l,lt)}catch(Z){u=[],console.warn(Z)}f=[],d=(t.things||[]).filter(Z=>Z.kind==="cat"),Rd(_,"#"+new gt(It.trees).lerp(ce,.18).getHexString(),B(0,0,0),...s?[430,1.7]:[]);let ot={dir:$t,air:It},tt={kit:l,month:lt,light:ot};if(t.kiwis?.forEach((Z,bt)=>Ca(_,Z,{...tt,own:t.kiwiLooks?.[bt],stage:c===Ia?D:Ra(lt),state:{pruned:!0},focus:null})),y=c.grow(_,t.field?.ring,{...tt,own:t.field?.look,stage:D,state:ee,now:Q,focus:A.filter(Z=>Z.within)}),s){pt=!1,y.start(E),ut(),ft(),ht(),zt=null,yt>=0&&vt(yt);return}y.low!==void 0&&A.forEach(Z=>{Z.within&&(Z.y=y.low)}),t.vegs?.forEach(Z=>y.group.push(...ka(_,Z.ring,{...tt,parts:Z.parts.map(bt=>Q?{crop:bt.crop,stage:bt.now,state:bt.state}:{crop:bt.crop,stage:bt.year[lt-1],state:{}}),focus:null}).group)),t.rices?.forEach(Z=>y.group.push(...Ua(_,Z,{...tt,stage:D,state:{},focus:null}).group)),n.shadowMap.needsUpdate=!0,Vt(),n.render(_,r),ut(),st()}let st=()=>{let Q=[E,T?.next||T?.to].filter(Boolean);for(let lt of u)lt.fill(Q);if(s)return y.fill(Q);y.group.forEach(lt=>lt.fill(Q))},it=52;function ft(){z=E,M.target.position.set(E.x,0,E.z),M.position.copy(M.userData.dir).multiplyScalar(120).add(M.target.position),y.bare([E],it),Vt(),r.updateMatrixWorld(),y.cull(r,!0),n.shadowMap.needsUpdate=!0,n.render(_,r),st()}let pt=!1,_t=Q=>!z||Math.hypot(E.x-z.x,E.z-z.z)>Q;function ht(){clearTimeout(L),!(!s||!b)&&(L=setTimeout(()=>{if(b){if(T||Ft.size||N||document.hidden)return ht();y.next(E)?(Y(),ht()):pt||(pt=!0,ft(),Y())}},pt?140:30))}function ut(){let Q=new xe,lt=new gt(1,1,1),It=B(0,1,0),ee=(ce,Kt,re,Me,Le)=>{let I=B(re-ce,0,Me-Kt).normalize(),$=B(-I.z*Le,0,I.x*Le),ot=Q.p.length/3;[[ce,Kt,1],[re,Me,1],[re,Me,-1],[ce,Kt,-1]].forEach(([tt,Z,bt])=>Q.vertex(B(tt+$.x*bt,0,Z+$.z*bt),It,0,0,lt)),Q.i.push(ot,ot+1,ot+2,ot,ot+2,ot+3)};ee(-.3,.12,.02,-.12,.055),ee(.3,.12,-.02,-.12,.055);let $t=Q.done();v=Array.from({length:6},()=>[[0,"#23312a",.34,1.22],[.002,"#ffffff",.95,1]].map(([Kt,re,Me,Le])=>{let I=new pe($t,new $n({color:re,transparent:!0,opacity:Me,depthTest:!1,side:Ee,fog:!1,toneMapped:!1}));return I.renderOrder=20+Kt*100,I.scale.setScalar(Le),I.position.y=Kt,_.add(I),I})),Nt()}let Mt=()=>fe(a/Math.tan(Math.max(.2,Math.atan(Math.tan(r.fov*R*Math.PI/360)*(1-2*(t.foot??0)/(i.clientHeight||1)))-.12)),2.3,5.6);function Nt(){let Q=E&&!T?J(E):[],lt=Mt();v.forEach((It,ee)=>It.forEach(($t,ce)=>{if($t.visible=!!Q[ee],!Q[ee])return;let Kt=Q[ee].x-E.x,re=Q[ee].z-E.z,Me=Math.hypot(Kt,re);$t.position.set(E.x+Kt/Me*lt,E.y+.05+ce*.002,E.z+re/Me*lt),$t.rotation.y=Math.atan2(-Kt,-re)}))}function Vt(){let Q=T?T.now:E;r.position.set(Q.x,Q.y+a+(T?T.path?.016*Math.sin(T.s*4.2)*Math.min(1,T.v):.012*Math.sin(T.t*Math.PI*4):0),Q.z),r.rotation.set(P,U,0,"YXZ");let lt=fe(2*Math.atan(Math.tan(31*Math.PI/180)/Math.max(.4,r.aspect))*180/Math.PI,62,88);r.fov=lt/R,r.updateProjectionMatrix(),_.userData.dome.position.copy(r.position)}function Lt(Q){if(S=0,!b)return;let lt=Math.min(.05,(Q-W)/1e3||.016),It=p&&!T&&!N&&!k;if(W=Q,p=!1,T?.path)ct(lt);else if(T){T.t=Math.min(1,T.t+lt/T.long);let Kt=T.t,re=Kt*Kt*(3-2*Kt);T.now={x:dt(T.from.x,T.to.x,re),y:dt(T.from.y,T.to.y,re),z:dt(T.from.z,T.to.z,re)},Kt===1&&(E=T.to,T=null,st(),Nt(),e.move?.(te()))}if(N||k){let Kt=Math.exp(-lt*5),re=(1-Kt)/5;U+=N*re,P=fe(P+k*re,-1.35,1.35),N*=Kt,k*=Kt,Math.hypot(N,k)<.02&&(N=k=0)}Vt(),s&&r.updateMatrixWorld(),!m&&d.some(Rt)&&Yt();let ee=f.filter(Kt=>Kt.move(Q/1e3,r,t.still,R)),$t=It&&ee.length===1?Ht(ee[0]):null;if($t){let[Kt,re,Me,Le]=$t,I=i.clientWidth,$=i.clientHeight;r.setViewOffset(I,$,Kt,re,Me,Le),n.setViewport(Kt,$-re-Le,Me,Le),n.setScissor(Kt,$-re-Le,Me,Le),n.setScissorTest(!0)}s&&y.cull(r);let ce=performance.now();n.render(_,r),g[$t?1:0]++,$t?(r.clearViewOffset(),n.setViewport(0,0,i.clientWidth,i.clientHeight),n.setScissorTest(!1)):e.turn?.(te()),(T||N)&&(V=lt>.045&&performance.now()-ce<400?V+1:Math.max(0,V-1),V>14&&w>.6&&(w-=.2,V=0,de())),T||N||k?Y():ee.length&&(clearTimeout(x),x=setTimeout(()=>{S||!b||(Y(),p=!0)},34))}let Rt=Q=>Math.hypot(Q.at[0]-r.position.x,Q.at[1]+r.position.z)<60;function Yt(){m=setTimeout(()=>{if(m=0,!b||!d.some(Rt))return;if(T||Ft.size||N||!mu())return Yt();let Q=d.find(Rt);d.splice(d.indexOf(Q),1),f.push(Mp(_,Q,{dir:M.userData.dir})),Y()},30)}function Ht(Q){let lt=i.clientWidth,It=i.clientHeight,ee=n.getPixelRatio(),$t=Q.middle(),ce=$t.distanceTo(r.position),Kt=$t.project(r),re=Q.reach/Math.max(.3,Math.sqrt(Math.max(.01,ce*ce-Q.reach*Q.reach)))/Math.tan(r.fov*Math.PI/360)*It/2*1.25+6,Me=bt=>Math.floor(Math.max(0,bt)*ee)/ee,Le=(Kt.x+1)/2*lt,I=(1-Kt.y)/2*It,$=Me(Le-re),ot=Me(I-re),tt=Math.min(lt,Me(Le+re)),Z=Math.min(It,Me(I+re));return tt-$>4&&Z-ot>4?[$,ot,tt-$,Z-ot]:null}let Y=()=>{p=!1,!S&&b&&(!T&&!N&&!k&&(W=performance.now()-16),S=requestAnimationFrame(Lt))};function de(){let Q=i.clientWidth||1,lt=i.clientHeight||1;n.setPixelRatio(Math.min(devicePixelRatio||1,2)*w*(Q*lt>9e5?.8:1)),n.setSize(Q,lt,!1),r.aspect=Q/lt,v&&(Vt(),Nt()),Y()}let te=()=>({x:T?T.now.x:E.x,y:-(T?T.now.z:E.z),yaw:U,pitch:P,within:(T?.to||E).within,moving:!!T,stuck:!s&&Ot(),sides:s&&!T?[1,-1].map(Q=>!!Tt(Q)):[!1,!1]}),me=()=>Math.atan(Math.tan(r.fov*Math.PI/360)*r.aspect)*.86,Tt=Q=>J(E).map(lt=>({s:lt,a:ne(lt)})).filter(lt=>Math.sign(lt.a||1)===Q&&Math.abs(lt.a)>me()).sort((lt,It)=>Math.abs(lt.a)-Math.abs(It.a))[0]?.s,ne=(Q,lt=U)=>{let It=Math.atan2(-(Q.x-E.x),-(Q.z-E.z))-lt;return Math.atan2(Math.sin(It),Math.cos(It))},Ot=()=>!T&&!E.within&&!J(E).some(Q=>Math.abs(ne(Q))<1.1);function Jt(){let[Q,lt]=q.at(0,0),It={x:Q,z:-lt},ee=J(E).sort((ce,Kt)=>Math.abs(ne(ce,ne(It,0)))-Math.abs(ne(Kt,ne(It,0))))[0]||It,$t=ne(ee);t.still?U+=$t:N=$t*5,k=0,Y()}function X(Q){if(T||!Q||Q.length<2)return!1;let lt=Q.at(-1),It=[0];return Q.slice(1).forEach((ee,$t)=>It.push(It[$t]+Math.hypot(ee.x-Q[$t].x,ee.z-Q[$t].z))),t.still?(U=Math.atan2(-(lt.x-Q.at(-2).x),-(lt.z-Q.at(-2).z)),Ut(lt),!0):(T={path:Q,cum:It,total:It.at(-1),s:0,v:0,k:0,top:3.4+It.at(-1)*.09,to:lt,next:Q[1],now:{x:E.x,y:E.y,z:E.z},turn:!0},N=k=0,st(),Nt(),Y(),!0)}let C=Q=>{let{path:lt,cum:It}=T,ee=Math.max(0,Math.min(lt.length-2,It.findIndex(ce=>ce>=Q)-1)),$t=fe((Q-It[ee])/(It[ee+1]-It[ee]||1),0,1);return{k:ee,x:dt(lt[ee].x,lt[ee+1].x,$t),y:0,z:dt(lt[ee].z,lt[ee+1].z,$t)}};function ct(Q){let lt=T,It=lt.total-lt.s,ee=C(Math.min(lt.total,lt.s+2.6)),$t=It>.4?Math.atan2(-(ee.x-lt.now.x),-(ee.z-lt.now.z))-U:0,ce=Math.atan2(Math.sin($t),Math.cos($t));lt.turn&&(U+=ce*(1-Math.exp(-Q*3.2))),lt.v=Math.min(lt.top,lt.v+5*Q,Math.sqrt(9*It)+.2,lt.turn?.3+lt.top*Math.max(0,Math.cos(Math.min(Math.abs(ce),1.57))):lt.top),lt.s=Math.min(lt.total,lt.s+lt.v*Q);let Kt=C(lt.s);if(lt.now=Kt,lt.s>=lt.total)return Ut(lt.to);Kt.k!==lt.k&&(lt.k=Kt.k,E=lt.path[Kt.k],lt.next=lt.path[Kt.k+1],y.near(lt.next),_t(26)?ft():st())}function Ut(Q){if(E=Q,T=null,y.near(E),_t(11)?ft():st(),F!==null){let lt=Math.atan2(Math.sin(F-U),Math.cos(F-U));t.still?U+=lt:N=lt*5,F=null}yt>=0&&vt(yt),Nt(),ht(),Y(),e.move?.(te())}function wt(Q,lt){let It=B(Q/i.clientWidth*2-1,1-lt/i.clientHeight*2,.5).unproject(r).sub(r.position),ee=Math.hypot(It.x,It.z)||1,[$t,ce,Kt]=[It.x/ee,-It.z/ee,It.y/ee],[re,Me,Le]=[r.position.x,-r.position.z,r.position.y],I=(tt,Z)=>{let bt=[0,Z].map(Gt=>(Gt-Le)/Kt).filter(Gt=>Gt>0&&Gt<90&&tn(tt,re+$t*Gt,Me+ce*Gt));return tt.forEach(([Gt,Bt],jt)=>{let[oe,Se]=tt[(jt+1)%tt.length],Ce=oe-Gt,se=Se-Bt,Ae=$t*se-ce*Ce,$e=((Gt-re)*se-(Bt-Me)*Ce)/Ae,qe=((Gt-re)*ce-(Bt-Me)*$t)/Ae,We=Le+Kt*$e;Ae&&$e>0&&$e<90&&qe>=0&&qe<=1&&We>=0&&We<=Z&&bt.push($e)}),Math.min(...bt)},$=t.site.picks.map((tt,Z)=>({i:Z,t:I(tt.ring,tt.high),own:tt.own})).filter(tt=>tt.t<90).sort((tt,Z)=>tt.t-Z.t)[0],ot=Math.min(...t.houses.map(tt=>I(tt.ring,3)));if(!$&&Kt<0){let tt=-Le/Kt,Z=[re+$t*tt,Me+ce*tt],bt=tt<22&&ot>tt?t.site.picks.findIndex(Gt=>Gt.own&&yp([...Gt.ring,Gt.ring[0]],...Z)<1.3):-1;if(bt>=0)return{i:bt,x:Z[0],y:Z[1],h:0}}return $?.own&&ot>$.t-.3?{i:$.i,x:re+$t*$.t,y:Me+ce*$.t,h:Math.max(0,Le+Kt*$.t)}:null}function Wt(){if(!T?.path)return;let Q=T,lt=C(Q.s).k+1;Q.to=Q.path[lt],Q.total=Q.cum[lt],Q.path=Q.path.slice(0,lt+1),Q.cum=Q.cum.slice(0,lt+1),Q.turn=!1,F=null}let zt=null,yt=-1;function vt(Q=-1){if(zt&&(zt.removeFromParent(),zt.geometry.dispose(),zt.material.dispose(),zt=null),yt=Q,Q<0||!s)return Y();let lt=new xe,It=new gt(1,1,1),ee=B(0,1,0),{ring:$t}=t.site.picks[Q],ce=.045+.006*Math.min(60,Math.min(...$t.map(([Kt,re])=>Math.hypot(Kt-E.x,re+E.z))));$t.forEach(([Kt,re],Me)=>{let[Le,I]=$t[(Me+1)%$t.length],$=Math.hypot(Le-Kt,I-re)||1,ot=(Le-Kt)/$*ce,tt=(I-re)/$*ce,Z=lt.p.length/3;[[Kt-ot,re-tt,1],[Le+ot,I+tt,1],[Le+ot,I+tt,-1],[Kt-ot,re-tt,-1]].forEach(([bt,Gt,Bt])=>lt.vertex(B(bt-tt*Bt,.06,-(Gt+ot*Bt)),ee,0,0,It)),lt.i.push(Z,Z+1,Z+2,Z,Z+2,Z+3)}),zt=new pe(lt.done(),new $n({color:"#ffc23d",transparent:!0,opacity:.9,depthTest:!1,side:Ee,fog:!1,toneMapped:!1})),zt.renderOrder=19,zt.frustumCulled=!1,_.add(zt),Y()}function qt(Q,lt){if(s){let Z=e.pick&&(e.held?.()||T)?wt(Q,lt):null;if(e.held?.())return e.pick?.(Z),!1;if(T)return Z&&(Wt(),e.pick(Z)),!1}if(T)return!1;let It=i.clientWidth,ee=i.clientHeight,$t=B(Q/It*2-1,1-lt/ee*2,.5).unproject(r).sub(r.position).normalize(),ce=$t.y<-.02?a*Math.hypot($t.x,$t.z)/-$t.y:1/0,Kt=Math.atan2(-$t.x,-$t.z),re={x:E.x-Math.sin(Kt)*ce,z:E.z-Math.cos(Kt)*ce},Me=(Z,bt)=>Math.hypot(Z.x-bt.x,Z.z-bt.z),Le=J(E).map((Z,bt)=>{let Gt=v[bt]?.[0];if(!Gt?.visible)return{miss:9};let Bt=Gt.position.clone().project(r);return{s:Z,miss:Math.min(Bt.z<1?Math.hypot((Bt.x+1)/2*It-Q,(1-Bt.y)/2*ee-lt)/46:9,ce<9?Me(re,Gt.position)/.95:9)}}).sort((Z,bt)=>Z.miss-bt.miss)[0];if(Le?.miss<1)return mt(Le.s);if(!s){let Z=ce<9&&J(E).map(bt=>({s:bt,miss:Me(re,bt)})).sort((bt,Gt)=>bt.miss-Gt.miss)[0];return!!Z&&Z.miss<2.2&&mt(Z.s)}let I=()=>{let Z=e.pick&&wt(Q,lt);return Z&&e.pick(Z),!1};if(ce>22||t.houses.some(Z=>EM(Z.ring,[E.x,-E.z],[re.x,-re.z])))return I();let $=s.roads.filter(Z=>Z.walk!==!1).map(Z=>({half:Z.wide/2,gap:yp(Z.line,re.x,-re.z)-Z.wide/2})).sort((Z,bt)=>Z.gap-bt.gap)[0];if(!$||$.gap>.6)return I();let[ot,{d:tt}]=[...s.route(E,null,45)].sort((Z,bt)=>Me(Z[0],re)-Me(bt[0],re))[0];return ot===E?ce>1.5&&Xt(Kt-U,.5):Me(ot,re)<4.6+$.half&&tt<ce*1.6+8&&X(s.route(E,ot))}function K({ring:Q,at:lt}){let It=Q?s.stop(Q):(([ee,$t])=>{let ce=[...A].sort((re,Me)=>Math.hypot(re.x-ee,re.z+$t)-Math.hypot(Me.x-ee,Me.z+$t))[0],Kt=ce.links.map(re=>({q:re,d:Math.abs(St(ce,re))})).sort((re,Me)=>re.d-Me.d)[0]?.q;return{spot:ce,yaw:Kt?Math.atan2(-(Kt.x-ce.x),-(Kt.z-ce.z)):U}})(lt);return T=F=null,N=k=0,U=It.yaw,P=at(),R=1,Ut(It.spot),te()}let St=(Q,lt)=>{let It=Math.atan2(-(lt.x-Q.x),-(lt.z-Q.z))-U;return Math.atan2(Math.sin(It),Math.cos(It))};function mt(Q){return T||!Q?!1:s?X([E,Q]):(T={from:E,to:Q,t:0,now:{x:E.x,y:E.y,z:E.z},long:t.still?.001:.55+Math.hypot(Q.x-E.x,Q.z-E.z)*.16},st(),Nt(),Y(),!0)}function Xt(Q=0,lt=.95){let It=U+Q,ee=ce=>{let Kt=Math.atan2(-(ce.x-E.x),-(ce.z-E.z))-It;return Math.abs(Math.atan2(Math.sin(Kt),Math.cos(Kt)))},$t=J(E).sort((ce,Kt)=>ee(ce)-ee(Kt))[0];return!!$t&&ee($t)<lt&&mt($t)}let Ft=new Map,kt=0,le=0,_e=null,Dt=[],he=[0,0],ve=()=>r.fov*Math.PI/180/(i.clientHeight||1),Zt=Q=>{i.setPointerCapture?.(Q.pointerId),Ft.set(Q.pointerId,[Q.clientX,Q.clientY]),Ft.size===1?(kt=0,le=performance.now(),Dt=[],he=[Q.clientX,Q.clientY]):kt=99,N=k=0,_e=null},Ge=Q=>{let lt=Ft.get(Q.pointerId);if(!lt)return;if(Ft.set(Q.pointerId,[Q.clientX,Q.clientY]),Ft.size===2){let[$t,ce]=[...Ft.values()],Kt=Math.hypot($t[0]-ce[0],$t[1]-ce[1]);_e?R=fe(_e.zoom*Kt/_e.l,.85,3):_e={l:Kt,zoom:R},Y();return}let It=Q.clientX-lt[0],ee=Q.clientY-lt[1];kt=Math.max(kt,Math.hypot(Q.clientX-he[0],Q.clientY-he[1])),T?.path&&kt>14&&(T.turn=!1),U+=It*ve(),P=fe(P+ee*ve(),-1.35,1.35),Dt.push([performance.now(),It*ve(),ee*ve()]),Dt=Dt.filter($t=>performance.now()-$t[0]<90),Y()},an=Q=>{if(Ft.delete(Q.pointerId)&&(_e=null,!(Ft.size||Q.type==="pointercancel"))){if(kt<14){let lt=i.getBoundingClientRect();performance.now()-le<700&&qt(Q.clientX-lt.left,Q.clientY-lt.top);return}if(Dt.length>1){let lt=Math.max(.02,(performance.now()-Dt[0][0])/1e3);N=fe(Dt.reduce((It,ee)=>It+ee[1],0)/lt,-6,6),k=fe(Dt.reduce((It,ee)=>It+ee[2],0)/lt,-4,4),t.still&&(N=k=0),Y()}}},_i=Q=>{Q.preventDefault(),R=fe(R*Math.exp(-Q.deltaY*.0012),.85,3),Y()},Ha=Q=>{Q.preventDefault(),e.lost?.()};i.addEventListener("pointerdown",Zt),i.addEventListener("pointermove",Ge),i.addEventListener("pointerup",an),i.addEventListener("pointercancel",an),i.addEventListener("wheel",_i,{passive:!1}),i.addEventListener("webglcontextlost",Ha);let Ns=new ResizeObserver(de);Ns.observe(i);let br=s&&(t.visit?.ring?s.stop(t.visit.ring):null),[Wa,Xa]=t.start||t.visit?.at||[0,0],Mi=Q=>Math.hypot(Q.x-Wa,Q.z+Xa),us=(Q=>Q.sort((lt,It)=>Mi(lt)-Mi(It))[0]);if(E=br?br.spot:et||s?us([...A]):us(A.filter(Q=>Q.within))||us([...A]),!E)throw Error("\u7ACB\u3066\u308B\u5834\u6240\u304C\u3042\u308A\u307E\u305B\u3093");let qa=[q.a,q.a+Math.PI].map(Q=>[Math.cos(Q),Math.sin(Q)]),Ya=(s?[]:t.houses).map(Q=>[Q.ring.reduce((lt,It)=>lt+It[0],0)/Q.ring.length,Q.ring.reduce((lt,It)=>lt+It[1],0)/Q.ring.length]),Yi=qa.sort((Q,lt)=>{let It=ee=>Ya.reduce(($t,ce)=>$t+(ce[0]*ee[0]+ce[1]*ee[1])/Math.hypot(...ce,1),0);return It(lt)-It(Q)})[0];if(U=t.yaw??br?.yaw??Math.atan2(-Yi[0],Yi[1])+.12,et&&!t.start){let Q=et(Yi);E=Q.spot,U=Q.yaw}return P=t.pitch??(i.clientWidth>i.clientHeight?Math.min(0,at(t.stage)):at(t.stage)),de(),j(),e.turn?.(te()),{step:Xt,where:te,back:Jt,redraw:Y,visit:K,aside(Q){return mt(Tt(Q))},renew(Q,lt){t.site.plots[Q]=lt,D!==t.stage?(D=t.stage,j()):(y.renew(Q,lt,E),ft()),Y()},reach({ring:Q}){if(T)return!1;let lt=s.stop(Q),It=s.route(E,lt.spot,75);return It?(F=lt.yaw,It.length>1?X(It):(Ut(E),!0)):!!K({ring:Q})},put(Q,lt){E={x:Q,z:-lt,y:0,within:!1,links:[]},T=null,y.near(E),ft(),Y()},mark:vt,face({x:Q,y:lt,h:It=0},ee=.5){let $t=T?.to||E,ce=Math.max(.6,Math.hypot(Q-$t.x,lt+$t.z)),Kt=Math.atan2(-(Q-$t.x),lt+$t.z)-U,re=Math.atan2(Math.sin(Kt),Math.cos(Kt)),Me=fe(Math.atan2(It-a,ce)-Math.atan((1-2*ee)*Math.tan(r.fov*Math.PI/360)),-1.1,.3);return t.still?(U+=re,P=Me,N=k=0):(N=re*5,k=(Me-P)*5),Y(),Me},grab(Q){Zt(Q),kt=99},busy:()=>!!T,roads:s?.roads,box:s?q:null,look(Q,lt,It=R){U=Q,P=lt,R=It,N=k=0,Y()},point(Q,lt,It=2){let ee=B(Q,It,-lt).project(r);return{x:(ee.x+1)/2*i.clientWidth,y:(1-ee.y)/2*i.clientHeight,seen:ee.z<1&&Math.abs(ee.x)<1&&Math.abs(ee.y)<1}},turn(Q){t.still?U+=Q:N+=Q*5,Y()},stand(Q,lt){return E=G?.[Q]?.[lt]||A[Q]||E,T=null,st(),Nt(),Y(),te()},size:()=>({grid:G?G.map(Q=>Q.map(lt=>lt?lt.within?2:1:0)):A.map(Q=>[Q.x,-Q.z,Q.within?2:1,Q.links.map(lt=>A.indexOf(lt))]),here:A.indexOf(E),far:Mt(),info:n.info.render,drawn:[...g],pets:f.map(Q=>Q.size()),memory:n.info.memory,quality:w}),stage(Q){Q!==D&&(D=Q,j(),Y())},update(Q){t.state=Q,D=t.stage,j(),Y()},close(){b=!1,clearTimeout(L),clearTimeout(x),clearTimeout(m),cancelAnimationFrame(S),Ns.disconnect(),n.dispose(),n.forceContextLoss()}}}return Ep(RM);})();
