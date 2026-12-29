(()=>{var B0=Object.defineProperty;var V0=(i,e)=>{for(var t in e)B0(i,t,{get:e[t],enumerable:!0})};var pd=0,Yc=1,fd=2;var Zc=1,md=2,Mn=3,_a=0,Hi=1,$t=2,yr=0,Ss=1,Kc=2,Jc=3,Qc=4,ll=5,xr=100,gd=101,vd=102,yd=103,xd=104,_d=200,cl=201,bd=202,wd=203,Md=204,ul=205,Sd=206,Td=207,Ad=208,Ed=209,Cd=210,Rd=211,Pd=212,kd=213,Ld=214,hl=0,dl=1,pl=2,Ts=3,fl=4,ml=5,gl=6,vl=7,Id=0,zd=1,Dd=2,qn=0,Ud=1,Nd=2,Fd=3,Od=4,Bd=5,Vd=6,Hd=7;var $c=300,ba=301,Fr=302,yl=303,xl=304,As=306,pr=1e3,ha=1001,bo=1002,bn=1003,Wd=1004;var Es=1005;var ei=1006,_l=1007;var Xn=1008,Cs=1008,jn=1009,Gc=1010,eu=1011,wa=1012,bl=1013,Ci=1014,un=1015,Ma=1016,wl=1017,Ml=1018,Sa=1020,tu=35902,iu=35899,qd=1021,Xd=1022,Wi=1023,Rs=1026,Ps=1027,Sl=1028,Tl=1029,jd=1030,nu=1031;var ru=1033,Al=33776,El=33777,Cl=33778,Rl=33779,au=35840,su=35841,ou=35842,lu=35843,cu=36196,uu=37492,hu=37496,du=37808,pu=37809,fu=37810,mu=37811,gu=37812,vu=37813,yu=37814,xu=37815,_u=37816,bu=37817,wu=37818,Mu=37819,Su=37820,Tu=37821,Au=36492,Eu=36494,Cu=36495,Ru=36283,Pu=36284,ku=36285,Lu=36286;var es=2300,wo=2301,xo=2302,Oc=2400,Bc=2401,Vc=2402;var Yd=3201;var Zd=0,Kd=1,Or="",Fi="srgb",Ir="srgb-linear",ts="linear",Zt="srgb";var Lr=7680;var Jd=512,Qd=513,$d=514,Yn=515,Gd=516,ep=517,tp=518,ip=519,Hc=35044,ks=35048;var zi="300 es",On=2e3,is=2001;var Bn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},Si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _o=Math.PI/180,Mo=180/Math.PI;function Ta(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Si[255&i]+Si[i>>8&255]+Si[i>>16&255]+Si[i>>24&255]+"-"+Si[255&e]+Si[e>>8&255]+"-"+Si[e>>16&15|64]+Si[e>>24&255]+"-"+Si[63&t|128]+Si[t>>8&255]+"-"+Si[t>>16&255]+Si[t>>24&255]+Si[255&n]+Si[n>>8&255]+Si[n>>16&255]+Si[n>>24&255]).toLowerCase()}function It(i,e,t){return Math.max(e,Math.min(t,i))}function H0(i,e){return(i%e+e)%e}function dc(i,e,t){return(1-t)*i+t*e}function qa(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Li(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var Je=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],d=a[s+0],p=a[s+1],y=a[s+2],m=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=u,void(e[t+3]=h);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=y,void(e[t+3]=m);if(h!==m||l!==d||c!==p||u!==y){let f=1-o,g=l*d+c*p+u*y+h*m,x=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let P=Math.sqrt(_),E=Math.atan2(P,g*x);f=Math.sin(f*E)/P,o=Math.sin(o*E)/P}let b=o*x;if(l=l*f+d*b,c=c*f+p*b,u=u*f+y*b,h=h*f+m*b,f===1-o){let P=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=P,c*=P,u*=P,h*=P}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,a,s){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=a[s],d=a[s+1],p=a[s+2],y=a[s+3];return e[t]=o*y+u*h+l*p-c*d,e[t+1]=l*y+u*d+c*h-o*p,e[t+2]=c*y+u*p+o*d-l*h,e[t+3]=u*y-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(a/2),d=l(n/2),p=l(r/2),y=l(a/2);switch(s){case"XYZ":this._x=d*u*h+c*p*y,this._y=c*p*h-d*u*y,this._z=c*u*y+d*p*h,this._w=c*u*h-d*p*y;break;case"YXZ":this._x=d*u*h+c*p*y,this._y=c*p*h-d*u*y,this._z=c*u*y-d*p*h,this._w=c*u*h+d*p*y;break;case"ZXY":this._x=d*u*h-c*p*y,this._y=c*p*h+d*u*y,this._z=c*u*y+d*p*h,this._w=c*u*h-d*p*y;break;case"ZYX":this._x=d*u*h-c*p*y,this._y=c*p*h+d*u*y,this._z=c*u*y-d*p*h,this._w=c*u*h+d*p*y;break;case"YZX":this._x=d*u*h+c*p*y,this._y=c*p*h+d*u*y,this._z=c*u*y-d*p*h,this._w=c*u*h-d*p*y;break;case"XZY":this._x=d*u*h-c*p*y,this._y=c*p*h-d*u*y,this._z=c*u*y+d*p*h,this._w=c*u*h+d*p*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+s*o+r*c-a*l,this._y=r*u+s*l+a*o-n*c,this._z=a*u+s*c+n*l-r*o,this._w=s*u-n*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+n*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=s*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=a*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},le=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*n),u=2*(o*t-a*r),h=2*(a*n-s*t);return this.x=t+l*c+s*h-o*u,this.y=n+l*u+o*c-a*h,this.z=r+l*h+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-n*l,this.z=n*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pc.copy(this).projectOnVector(e),this.sub(pc)}reflect(e){return this.sub(pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pc=new le,Hh=new ft,Et=class i{constructor(e,t,n,r,a,s,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c)}set(e,t,n,r,a,s,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=n,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],y=n[8],m=r[0],f=r[3],g=r[6],x=r[1],_=r[4],b=r[7],P=r[2],E=r[5],S=r[8];return a[0]=s*m+o*x+l*P,a[3]=s*f+o*_+l*E,a[6]=s*g+o*b+l*S,a[1]=c*m+u*x+h*P,a[4]=c*f+u*_+h*E,a[7]=c*g+u*b+h*S,a[2]=d*m+p*x+y*P,a[5]=d*f+p*_+y*E,a[8]=d*g+p*b+y*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-n*a*u+n*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*s-o*c,d=o*l-u*a,p=c*a-s*l,y=t*h+n*d+r*p;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/y;return e[0]=h*m,e[1]=(r*c-u*n)*m,e[2]=(o*n-r*s)*m,e[3]=d*m,e[4]=(u*t-r*l)*m,e[5]=(r*a-o*t)*m,e[6]=p*m,e[7]=(n*l-c*t)*m,e[8]=(s*t-n*a)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(fc.makeScale(e,t)),this}rotate(e){return this.premultiply(fc.makeRotation(-e)),this}translate(e,t){return this.premultiply(fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fc=new Et;function Iu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function np(){let i=ns("canvas");return i.style.display="block",i}var Wh={};function da(i){i in Wh||(Wh[i]=!0,console.warn(i))}function rp(i,e,t){return new Promise(function(n,r){setTimeout(function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}},t)})}var qh=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xh=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function W0(){let i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===Zt&&(r.r=Fn(r.r),r.g=Fn(r.g),r.b=Fn(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Zt&&(r.r=ua(r.r),r.g=ua(r.g),r.b=ua(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?ts:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return da("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return da("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ir]:{primaries:e,whitePoint:n,transfer:ts,toXYZ:qh,fromXYZ:Xh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Fi},outputColorSpaceConfig:{drawingBufferColorSpace:Fi}},[Fi]:{primaries:e,whitePoint:n,transfer:Zt,toXYZ:qh,fromXYZ:Xh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Fi}}}),i}var Ot=W0();function Fn(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function ua(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var $r,So=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$r===void 0&&($r=ns("canvas")),$r.width=e.width,$r.height=e.height;let r=$r.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=$r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ns("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Fn(a[s]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Fn(t[n]/255)):t[n]=Fn(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},q0=0,pa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Ta(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(mc(r[s].image)):a.push(mc(r[s]))}else a=mc(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?So.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var X0=0,gc=new le,Ii=class i extends Bn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Ta(),this.name="",this.source=new pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gc).x}get height(){return this.source.getSize(gc).y}get depth(){return this.source.getSize(gc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pr:e.x=e.x-Math.floor(e.x);break;case ha:e.x=e.x<0?0:1;break;case bo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case pr:e.y=e.y-Math.floor(e.y);break;case ha:e.y=e.y<0?0:1;break;case bo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ii.DEFAULT_IMAGE=null,Ii.DEFAULT_MAPPING=$c,Ii.DEFAULT_ANISOTROPY=1;var Wt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],y=l[9],m=l[2],f=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-m)<.01&&Math.abs(y-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+m)<.1&&Math.abs(y+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,b=(p+1)/2,P=(g+1)/2,E=(u+d)/4,S=(h+m)/4,T=(y+f)/4;return _>b&&_>P?_<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(_),r=E/n,a=S/n):b>P?b<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(b),n=E/r,a=T/r):P<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(P),n=S/a,r=T/a),this.set(n,r,a,t),this}let x=Math.sqrt((f-y)*(f-y)+(h-m)*(h-m)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(f-y)/x,this.y=(h-m)/x,this.z=(d-u)/x,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},To=class extends Bn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);let r={width:e,height:t,depth:n.depth},a=new Ii(r);this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new pa(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends To{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fr=class extends Ii{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=ha,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fa=class extends Ii{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=ha,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=class{constructor(e=new le(1/0,1/0,1/0),t=new le(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,rn):rn.fromBufferAttribute(a,s),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ys.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(e.matrixWorld),this.union(Ys)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xa),Zs.subVectors(this.max,Xa),Gr.subVectors(e.a,Xa),ea.subVectors(e.b,Xa),ta.subVectors(e.c,Xa),ar.subVectors(ea,Gr),sr.subVectors(ta,ea),Cr.subVectors(Gr,ta);let t=[0,-ar.z,ar.y,0,-sr.z,sr.y,0,-Cr.z,Cr.y,ar.z,0,-ar.x,sr.z,0,-sr.x,Cr.z,0,-Cr.x,-ar.y,ar.x,0,-sr.y,sr.x,0,-Cr.y,Cr.x,0];return!!vc(t,Gr,ea,ta,Zs)&&(t=[1,0,0,0,1,0,0,0,1],!!vc(t,Gr,ea,ta,Zs)&&(Ks.crossVectors(ar,sr),t=[Ks.x,Ks.y,Ks.z],vc(t,Gr,ea,ta,Zs)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(rn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ln=[new le,new le,new le,new le,new le,new le,new le,new le],rn=new le,Ys=new vi,Gr=new le,ea=new le,ta=new le,ar=new le,sr=new le,Cr=new le,Xa=new le,Zs=new le,Ks=new le,Rr=new le;function vc(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){Rr.fromArray(i,a);let o=r.x*Math.abs(Rr.x)+r.y*Math.abs(Rr.y)+r.z*Math.abs(Rr.z),l=e.dot(Rr),c=t.dot(Rr),u=n.dot(Rr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var j0=new vi,ja=new le,yc=new le,Ei=class{constructor(e=new le,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):j0.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ja.subVectors(e,this.center);let t=ja.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(ja,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ja.copy(e.center).add(yc)),this.expandByPoint(ja.copy(e.center).sub(yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},In=new le,xc=new le,Js=new le,or=new le,_c=new le,Qs=new le,bc=new le,Vn=class{constructor(e=new le,t=new le(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xc.copy(e).add(t).multiplyScalar(.5),Js.copy(t).sub(e).normalize(),or.copy(this.origin).sub(xc);let a=.5*e.distanceTo(t),s=-this.direction.dot(Js),o=or.dot(this.direction),l=-or.dot(Js),c=or.lengthSq(),u=Math.abs(1-s*s),h,d,p,y;if(u>0)if(h=s*l-o,d=s*o-l,y=a*u,h>=0)if(d>=-y)if(d<=y){let m=1/u;h*=m,d*=m,p=h*(h+s*d+2*o)+d*(s*h+d+2*l)+c}else d=a,h=Math.max(0,-(s*d+o)),p=-h*h+d*(d+2*l)+c;else d=-a,h=Math.max(0,-(s*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-y?(h=Math.max(0,-(-s*a+o)),d=h>0?-a:Math.min(Math.max(-a,-l),a),p=-h*h+d*(d+2*l)+c):d<=y?(h=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(h=Math.max(0,-(s*a+o)),d=h>0?a:Math.min(Math.max(-a,-l),a),p=-h*h+d*(d+2*l)+c);else d=s>0?-a:a,h=Math.max(0,-(s*d+o)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(xc).addScaledVector(Js,d),p}intersectSphere(e,t){In.subVectors(e.center,this.origin);let n=In.dot(this.direction),r=In.dot(In)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(a=(e.min.y-d.y)*u,s=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,s=(e.min.y-d.y)*u),n>s||a>r?null:((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,r,a){_c.subVectors(t,e),Qs.subVectors(n,e),bc.crossVectors(_c,Qs);let s,o=this.direction.dot(bc);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}or.subVectors(this.origin,e);let l=s*this.direction.dot(Qs.crossVectors(or,Qs));if(l<0)return null;let c=s*this.direction.dot(_c.cross(or));if(c<0||l+c>o)return null;let u=-s*or.dot(bc);return u<0?null:this.at(u/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class i{constructor(e,t,n,r,a,s,o,l,c,u,h,d,p,y,m,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c,u,h,d,p,y,m,f)}set(e,t,n,r,a,s,o,l,c,u,h,d,p,y,m,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=p,g[7]=y,g[11]=m,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ia.setFromMatrixColumn(e,0).length(),a=1/ia.setFromMatrixColumn(e,1).length(),s=1/ia.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let d=s*u,p=s*h,y=o*u,m=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+y*c,t[5]=d-m*c,t[9]=-o*l,t[2]=m-d*c,t[6]=y+p*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*u,p=l*h,y=c*u,m=c*h;t[0]=d+m*o,t[4]=y*o-p,t[8]=s*c,t[1]=s*h,t[5]=s*u,t[9]=-o,t[2]=p*o-y,t[6]=m+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*u,p=l*h,y=c*u,m=c*h;t[0]=d-m*o,t[4]=-s*h,t[8]=y+p*o,t[1]=p+y*o,t[5]=s*u,t[9]=m-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*u,p=s*h,y=o*u,m=o*h;t[0]=l*u,t[4]=y*c-p,t[8]=d*c+m,t[1]=l*h,t[5]=m*c+d,t[9]=p*c-y,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*c,y=o*l,m=o*c;t[0]=l*u,t[4]=m-d*h,t[8]=y*h+p,t[1]=h,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+y,t[10]=d-m*h}else if(e.order==="XZY"){let d=s*l,p=s*c,y=o*l,m=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+m,t[5]=s*u,t[9]=p*h-y,t[2]=y*h-p,t[6]=o*u,t[10]=m*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Y0,e,Z0)}lookAt(e,t,n){let r=this.elements;return Ui.subVectors(e,t),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),lr.crossVectors(n,Ui),lr.lengthSq()===0&&(Math.abs(n.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),lr.crossVectors(n,Ui)),lr.normalize(),$s.crossVectors(Ui,lr),r[0]=lr.x,r[4]=$s.x,r[8]=Ui.x,r[1]=lr.y,r[5]=$s.y,r[9]=Ui.y,r[2]=lr.z,r[6]=$s.z,r[10]=Ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],y=n[2],m=n[6],f=n[10],g=n[14],x=n[3],_=n[7],b=n[11],P=n[15],E=r[0],S=r[4],T=r[8],v=r[12],A=r[1],k=r[5],w=r[9],I=r[13],N=r[2],U=r[6],V=r[10],Y=r[14],q=r[3],X=r[7],$=r[11],ee=r[15];return a[0]=s*E+o*A+l*N+c*q,a[4]=s*S+o*k+l*U+c*X,a[8]=s*T+o*w+l*V+c*$,a[12]=s*v+o*I+l*Y+c*ee,a[1]=u*E+h*A+d*N+p*q,a[5]=u*S+h*k+d*U+p*X,a[9]=u*T+h*w+d*V+p*$,a[13]=u*v+h*I+d*Y+p*ee,a[2]=y*E+m*A+f*N+g*q,a[6]=y*S+m*k+f*U+g*X,a[10]=y*T+m*w+f*V+g*$,a[14]=y*v+m*I+f*Y+g*ee,a[3]=x*E+_*A+b*N+P*q,a[7]=x*S+_*k+b*U+P*X,a[11]=x*T+_*w+b*V+P*$,a[15]=x*v+_*I+b*Y+P*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14];return e[3]*(+a*l*h-r*c*h-a*o*d+n*c*d+r*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+a*s*d-r*s*p+r*c*u-a*l*u)+e[11]*(+t*c*h-t*o*p-a*s*h+n*s*p+a*o*u-n*c*u)+e[15]*(-r*o*u-t*l*h+t*o*d+r*s*h-n*s*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],y=e[12],m=e[13],f=e[14],g=e[15],x=h*f*c-m*d*c+m*l*p-o*f*p-h*l*g+o*d*g,_=y*d*c-u*f*c-y*l*p+s*f*p+u*l*g-s*d*g,b=u*m*c-y*h*c+y*o*p-s*m*p-u*o*g+s*h*g,P=y*h*l-u*m*l-y*o*d+s*m*d+u*o*f-s*h*f,E=t*x+n*_+r*b+a*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/E;return e[0]=x*S,e[1]=(m*d*a-h*f*a-m*r*p+n*f*p+h*r*g-n*d*g)*S,e[2]=(o*f*a-m*l*a+m*r*c-n*f*c-o*r*g+n*l*g)*S,e[3]=(h*l*a-o*d*a-h*r*c+n*d*c+o*r*p-n*l*p)*S,e[4]=_*S,e[5]=(u*f*a-y*d*a+y*r*p-t*f*p-u*r*g+t*d*g)*S,e[6]=(y*l*a-s*f*a-y*r*c+t*f*c+s*r*g-t*l*g)*S,e[7]=(s*d*a-u*l*a+u*r*c-t*d*c-s*r*p+t*l*p)*S,e[8]=b*S,e[9]=(y*h*a-u*m*a-y*n*p+t*m*p+u*n*g-t*h*g)*S,e[10]=(s*m*a-y*o*a+y*n*c-t*m*c-s*n*g+t*o*g)*S,e[11]=(u*o*a-s*h*a-u*n*c+t*h*c+s*n*p-t*o*p)*S,e[12]=P*S,e[13]=(u*m*r-y*h*r+y*n*d-t*m*d-u*n*f+t*h*f)*S,e[14]=(y*o*r-s*m*r-y*n*l+t*m*l+s*n*f-t*o*f)*S,e[15]=(s*h*r-u*o*r+u*n*l-t*h*l-s*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,c=a*s,u=a*o;return this.set(c*s+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*s,0,c*l-r*o,u*l+r*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,u=s+s,h=o+o,d=a*c,p=a*u,y=a*h,m=s*u,f=s*h,g=o*h,x=l*c,_=l*u,b=l*h,P=n.x,E=n.y,S=n.z;return r[0]=(1-(m+g))*P,r[1]=(p+b)*P,r[2]=(y-_)*P,r[3]=0,r[4]=(p-b)*E,r[5]=(1-(d+g))*E,r[6]=(f+x)*E,r[7]=0,r[8]=(y+_)*S,r[9]=(f-x)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,a=ia.set(r[0],r[1],r[2]).length(),s=ia.set(r[4],r[5],r[6]).length(),o=ia.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],an.copy(this);let l=1/a,c=1/s,u=1/o;return an.elements[0]*=l,an.elements[1]*=l,an.elements[2]*=l,an.elements[4]*=c,an.elements[5]*=c,an.elements[6]*=c,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,t.setFromRotationMatrix(an),n.x=a,n.y=s,n.z=o,this}makePerspective(e,t,n,r,a,s,o=2e3,l=!1){let c=this.elements,u=2*a/(t-e),h=2*a/(n-r),d=(t+e)/(t-e),p=(n+r)/(n-r),y,m;if(l)y=a/(s-a),m=s*a/(s-a);else if(o===On)y=-(s+a)/(s-a),m=-2*s*a/(s-a);else{if(o!==is)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);y=-s/(s-a),m=-s*a/(s-a)}return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=2e3,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),d=-(t+e)/(t-e),p=-(n+r)/(n-r),y,m;if(l)y=1/(s-a),m=s/(s-a);else if(o===On)y=-2/(s-a),m=-(s+a)/(s-a);else{if(o!==is)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);y=-1/(s-a),m=-a/(s-a)}return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=y,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ia=new le,an=new ht,Y0=new le(0,0,0),Z0=new le(1,1,1),lr=new le,$s=new le,Ui=new le,jh=new ht,Yh=new ft,qt=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(It(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-It(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yh.setFromEuler(this),this.setFromQuaternion(Yh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qt.DEFAULT_ORDER="XYZ";var rs=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},K0=0,Zh=new le,na=new ft,zn=new ht,Gs=new le,Ya=new le,J0=new le,Q0=new ft,Kh=new le(1,0,0),Jh=new le(0,1,0),Qh=new le(0,0,1),$h={type:"added"},$0={type:"removed"},ra={type:"childadded",child:null},wc={type:"childremoved",child:null},gi=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new le,t=new qt,n=new ft,r=new le(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ht},normalMatrix:{value:new Et}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return na.setFromAxisAngle(e,t),this.quaternion.multiply(na),this}rotateOnWorldAxis(e,t){return na.setFromAxisAngle(e,t),this.quaternion.premultiply(na),this}rotateX(e){return this.rotateOnAxis(Kh,e)}rotateY(e){return this.rotateOnAxis(Jh,e)}rotateZ(e){return this.rotateOnAxis(Qh,e)}translateOnAxis(e,t){return Zh.copy(e).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kh,e)}translateY(e){return this.translateOnAxis(Jh,e)}translateZ(e){return this.translateOnAxis(Qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gs.copy(e):Gs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Ya,Gs,this.up):zn.lookAt(Gs,Ya,this.up),this.quaternion.setFromRotationMatrix(zn),r&&(zn.extractRotation(r.matrixWorld),na.setFromRotationMatrix(zn),this.quaternion.premultiply(na.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($h),ra.child=e,this.dispatchEvent(ra),ra.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($0),wc.child=e,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($h),ra.child=e,this.dispatchEvent(ra),ra.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,e,J0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,Q0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),h=s(e.shapes),d=s(e.skeletons),p=s(e.animations),y=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),y.length>0&&(n.nodes=y)}return n.object=r,n;function s(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};gi.DEFAULT_UP=new le(0,1,0),gi.DEFAULT_MATRIX_AUTO_UPDATE=!0,gi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sn=new le,Dn=new le,Mc=new le,Un=new le,aa=new le,sa=new le,Gh=new le,Sc=new le,Tc=new le,Ac=new le,Ec=new Wt,Cc=new Wt,Rc=new Wt,Nn=class i{constructor(e=new le,t=new le,n=new le){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),sn.subVectors(e,t),r.cross(sn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){sn.subVectors(r,t),Dn.subVectors(n,t),Mc.subVectors(e,t);let s=sn.dot(sn),o=sn.dot(Dn),l=sn.dot(Mc),c=Dn.dot(Dn),u=Dn.dot(Mc),h=s*c-o*o;if(h===0)return a.set(0,0,0),null;let d=1/h,p=(c*l-o*u)*d,y=(s*u-o*l)*d;return a.set(1-p-y,y,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Un)!==null&&Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,r,a,s,o,l){return this.getBarycoord(e,t,n,r,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Un.x),l.addScaledVector(s,Un.y),l.addScaledVector(o,Un.z),l)}static getInterpolatedAttribute(e,t,n,r,a,s){return Ec.setScalar(0),Cc.setScalar(0),Rc.setScalar(0),Ec.fromBufferAttribute(e,t),Cc.fromBufferAttribute(e,n),Rc.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Ec,a.x),s.addScaledVector(Cc,a.y),s.addScaledVector(Rc,a.z),s}static isFrontFacing(e,t,n,r){return sn.subVectors(n,t),Dn.subVectors(e,t),sn.cross(Dn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),.5*sn.cross(Dn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,o;aa.subVectors(r,n),sa.subVectors(a,n),Sc.subVectors(e,n);let l=aa.dot(Sc),c=sa.dot(Sc);if(l<=0&&c<=0)return t.copy(n);Tc.subVectors(e,r);let u=aa.dot(Tc),h=sa.dot(Tc);if(u>=0&&h<=u)return t.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return s=l/(l-u),t.copy(n).addScaledVector(aa,s);Ac.subVectors(e,a);let p=aa.dot(Ac),y=sa.dot(Ac);if(y>=0&&p<=y)return t.copy(a);let m=p*c-l*y;if(m<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(n).addScaledVector(sa,o);let f=u*y-p*h;if(f<=0&&h-u>=0&&p-y>=0)return Gh.subVectors(a,r),o=(h-u)/(h-u+(p-y)),t.copy(r).addScaledVector(Gh,o);let g=1/(f+m+d);return s=m*g,o=d*g,t.copy(n).addScaledVector(aa,s).addScaledVector(sa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cr={h:0,s:0,l:0},eo={h:0,s:0,l:0};function Pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Ct=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ot.workingColorSpace){if(e=H0(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Pc(s,a,e+1/3),this.g=Pc(s,a,e),this.b=Pc(s,a,e-1/3)}return Ot.colorSpaceToWorking(this,r),this}setStyle(e,t=Fi){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fi){let n=ap[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=ua(e.r),this.g=ua(e.g),this.b=ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fi){return Ot.workingToColorSpace(Ti.copy(this),e),65536*Math.round(It(255*Ti.r,0,255))+256*Math.round(It(255*Ti.g,0,255))+Math.round(It(255*Ti.b,0,255))}getHexString(e=Fi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(Ti.copy(this),t);let n=Ti.r,r=Ti.g,a=Ti.b,s=Math.max(n,r,a),o=Math.min(n,r,a),l,c,u=(o+s)/2;if(o===s)l=0,c=0;else{let h=s-o;switch(c=u<=.5?h/(s+o):h/(2-s-o),s){case n:l=(r-a)/h+(r<a?6:0);break;case r:l=(a-n)/h+2;break;case a:l=(n-r)/h+4}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(Ti.copy(this),t),e.r=Ti.r,e.g=Ti.g,e.b=Ti.b,e}getStyle(e=Fi){Ot.workingToColorSpace(Ti.copy(this),e);let t=Ti.r,n=Ti.g,r=Ti.b;return e!==Fi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(cr),this.setHSL(cr.h+e,cr.s+t,cr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cr),e.getHSL(eo);let n=dc(cr.h,eo.h,t),r=dc(cr.s,eo.s,t),a=dc(cr.l,eo.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ti=new Ct;Ct.NAMES=ap;var G0=0,zr=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Ta(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lr,this.stencilZFail=Lr,this.stencilZPass=Lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Lr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Lr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Lr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},as=class extends zr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_2=em();function em(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;!(8388608&c);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,a[l]=c|u}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var ci=new le,to=new Je,tm=0,si=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hc,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix3(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix4(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyNormalMatrix(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.transformDirection(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qa(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Li(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qa(t,this.array)),t}setX(e,t){return this.normalized&&(t=Li(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qa(t,this.array)),t}setY(e,t){return this.normalized&&(t=Li(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Li(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qa(t,this.array)),t}setW(e,t){return this.normalized&&(t=Li(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Li(t,this.array),n=Li(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Li(t,this.array),n=Li(n,this.array),r=Li(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=Li(t,this.array),n=Li(n,this.array),r=Li(r,this.array),a=Li(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hc&&(e.usage=this.usage),e}};var ss=class extends si{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var os=class extends si{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends si{constructor(e,t,n){super(new Float32Array(e),t,n)}},im=0,Ki=new ht,kc=new gi,oa=new le,Ni=new vi,Za=new vi,mi=new le,Nt=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Iu(e)?os:ss)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Et().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ki.makeRotationFromQuaternion(e),this.applyMatrix4(Ki),this}rotateX(e){return Ki.makeRotationX(e),this.applyMatrix4(Ki),this}rotateY(e){return Ki.makeRotationY(e),this.applyMatrix4(Ki),this}rotateZ(e){return Ki.makeRotationZ(e),this.applyMatrix4(Ki),this}translate(e,t,n){return Ki.makeTranslation(e,t,n),this.applyMatrix4(Ki),this}scale(e,t,n){return Ki.makeScale(e,t,n),this.applyMatrix4(Ki),this}lookAt(e){return kc.lookAt(e),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oa).negate(),this.translate(oa.x,oa.y,oa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new le(-1/0,-1/0,-1/0),new le(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];Ni.setFromBufferAttribute(a),this.morphTargetsRelative?(mi.addVectors(this.boundingBox.min,Ni.min),this.boundingBox.expandByPoint(mi),mi.addVectors(this.boundingBox.max,Ni.max),this.boundingBox.expandByPoint(mi)):(this.boundingBox.expandByPoint(Ni.min),this.boundingBox.expandByPoint(Ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new le,1/0);if(e){let n=this.boundingSphere.center;if(Ni.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Za.setFromBufferAttribute(o),this.morphTargetsRelative?(mi.addVectors(Ni.min,Za.min),Ni.expandByPoint(mi),mi.addVectors(Ni.max,Za.max),Ni.expandByPoint(mi)):(Ni.expandByPoint(Za.min),Ni.expandByPoint(Za.max))}Ni.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)mi.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(mi));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)mi.fromBufferAttribute(o,c),l&&(oa.fromBufferAttribute(e,c),mi.add(oa)),r=Math.max(r,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new si(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new le,l[T]=new le;let c=new le,u=new le,h=new le,d=new Je,p=new Je,y=new Je,m=new le,f=new le;function g(T,v,A){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,A),d.fromBufferAttribute(a,T),p.fromBufferAttribute(a,v),y.fromBufferAttribute(a,A),u.sub(c),h.sub(c),p.sub(d),y.sub(d);let k=1/(p.x*y.y-y.x*p.y);isFinite(k)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(h,-p.y).multiplyScalar(k),f.copy(h).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(k),o[T].add(m),o[v].add(m),o[A].add(m),l[T].add(f),l[v].add(f),l[A].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let T=0,v=x.length;T<v;++T){let A=x[T],k=A.start;for(let w=k,I=k+A.count;w<I;w+=3)g(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let _=new le,b=new le,P=new le,E=new le;function S(T){P.fromBufferAttribute(r,T),E.copy(P);let v=o[T];_.copy(v),_.sub(P.multiplyScalar(P.dot(v))).normalize(),b.crossVectors(E,v);let A=b.dot(l[T])<0?-1:1;s.setXYZW(T,_.x,_.y,_.z,A)}for(let T=0,v=x.length;T<v;++T){let A=x[T],k=A.start;for(let w=k,I=k+A.count;w<I;w+=3)S(e.getX(w+0)),S(e.getX(w+1)),S(e.getX(w+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new si(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new le,a=new le,s=new le,o=new le,l=new le,c=new le,u=new le,h=new le;if(e)for(let d=0,p=e.count;d<p;d+=3){let y=e.getX(d+0),m=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),s.fromBufferAttribute(t,f),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mi.fromBufferAttribute(e,t),mi.normalize(),e.setXYZ(t,mi.x,mi.y,mi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),p=0,y=0;for(let m=0,f=l.length;m<f;m++){p=o.isInterleavedBufferAttribute?l[m]*o.data.stride+o.offset:l[m]*u;for(let g=0;g<u;g++)d[y++]=c[p++]}return new si(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,h=c.length;u<h;u++){let d=e(c[u],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],h=a[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ed=new ht,Pr=new Vn,io=new Ei,td=new le,no=new le,ro=new le,ao=new le,Lc=new le,so=new le,id=new le,oo=new le,Bt=class extends gi{constructor(e=new Nt,t=new as){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){so.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=o[l],h=a[l];u!==0&&(Lc.fromBufferAttribute(h,e),s?so.addScaledVector(Lc,u):so.addScaledVector(Lc.sub(t),u))}t.add(so)}return t}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(a),Pr.copy(e.ray).recast(e.near),io.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(io,td)===null||Pr.origin.distanceToSquared(td)>(e.far-e.near)**2))return;ed.copy(a).invert(),Pr.copy(e.ray).applyMatrix4(ed),n.boundingBox!==null&&Pr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Pr)}}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let y=0,m=d.length;y<m;y++){let f=d[y],g=s[f.materialIndex];for(let x=Math.max(f.start,p.start),_=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));x<_;x+=3)r=lo(this,g,e,n,c,u,h,o.getX(x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let y=Math.max(0,p.start),m=Math.min(o.count,p.start+p.count);y<m;y+=3)r=lo(this,s,e,n,c,u,h,o.getX(y),o.getX(y+1),o.getX(y+2)),r&&(r.faceIndex=Math.floor(y/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let y=0,m=d.length;y<m;y++){let f=d[y],g=s[f.materialIndex];for(let x=Math.max(f.start,p.start),_=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));x<_;x+=3)r=lo(this,g,e,n,c,u,h,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let y=Math.max(0,p.start),m=Math.min(l.count,p.start+p.count);y<m;y+=3)r=lo(this,s,e,n,c,u,h,y,y+1,y+2),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}};function lo(i,e,t,n,r,a,s,o,l,c){i.getVertexPosition(o,no),i.getVertexPosition(l,ro),i.getVertexPosition(c,ao);let u=(function(h,d,p,y,m,f,g,x){let _;if(_=d.side===1?y.intersectTriangle(g,f,m,!0,x):y.intersectTriangle(m,f,g,d.side===0,x),_===null)return null;oo.copy(x),oo.applyMatrix4(h.matrixWorld);let b=p.ray.origin.distanceTo(oo);return b<p.near||b>p.far?null:{distance:b,point:oo.clone(),object:h}})(i,e,t,n,no,ro,ao,id);if(u){let h=new le;Nn.getBarycoord(id,no,ro,ao,h),r&&(u.uv=Nn.getInterpolatedAttribute(r,o,l,c,h,new Je)),a&&(u.uv1=Nn.getInterpolatedAttribute(a,o,l,c,h,new Je)),s&&(u.normal=Nn.getInterpolatedAttribute(s,o,l,c,h,new le),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new le,materialIndex:0};Nn.getNormal(no,ro,ao,d.normal),u.face=d,u.barycoord=h}return u}var Dr=class i extends Nt{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=0,p=0;function y(m,f,g,x,_,b,P,E,S,T,v){let A=b/S,k=P/T,w=b/2,I=P/2,N=E/2,U=S+1,V=T+1,Y=0,q=0,X=new le;for(let $=0;$<V;$++){let ee=$*k-I;for(let he=0;he<U;he++){let F=he*A-w;X[m]=F*x,X[f]=ee*_,X[g]=N,c.push(X.x,X.y,X.z),X[m]=0,X[f]=0,X[g]=E>0?1:-1,u.push(X.x,X.y,X.z),h.push(he/S),h.push(1-$/T),Y+=1}}for(let $=0;$<T;$++)for(let ee=0;ee<S;ee++){let he=d+ee+U*$,F=d+ee+U*($+1),D=d+(ee+1)+U*($+1),W=d+(ee+1)+U*$;l.push(he,F,W),l.push(F,D,W),q+=6}o.addGroup(p,q,v),p+=q,d+=Y}y("z","y","x",-1,-1,n,t,e,s,a,0),y("z","y","x",1,-1,n,t,-e,s,a,1),y("x","z","y",1,1,e,n,t,r,s,2),y("x","z","y",1,-1,e,n,-t,r,s,3),y("x","y","z",1,-1,e,t,n,r,a,4),y("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Br(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ai(i){let e={};for(let t=0;t<i.length;t++){let n=Br(i[t]);for(let r in n)e[r]=n[r]}return e}function zu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var sp={clone:Br,merge:Ai},Jt=class extends zr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Br(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ma=class extends gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ur=new le,nd=new Je,rd=new Je,ti=class extends ma{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Mo*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*_o*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Mo*Math.atan(Math.tan(.5*_o*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ur.x,ur.y).multiplyScalar(-e/ur.z),ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ur.x,ur.y).multiplyScalar(-e/ur.z)}getViewSize(e,t){return this.getViewBounds(e,nd,rd),t.subVectors(rd,nd)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*_o*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*n/c,r*=s.width/l,n*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},la=-90,Ao=class extends gi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ti(la,1,e,t);r.layers=this.layers,this.add(r);let a=new ti(la,1,e,t);a.layers=this.layers,this.add(a);let s=new ti(la,1,e,t);s.layers=this.layers,this.add(s);let o=new ti(la,1,e,t);o.layers=this.layers,this.add(o);let l=new ti(la,1,e,t);l.layers=this.layers,this.add(l);let c=new ti(la,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==is)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,a),e.setRenderTarget(n,1,r),e.render(t,s),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},ls=class extends Ii{constructor(e=[],t=301,n,r,a,s,o,l,c,u){super(e,t,n,r,a,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Eo=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ls(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Dr(5,5,5),a=new Jt({name:"CubemapFromEquirect",uniforms:Br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new Bt(r,a),o=t.minFilter;return t.minFilter===Xn&&(t.minFilter=ei),new Ao(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}},ui=class extends gi{constructor(){super(),this.isGroup=!0,this.type="Group"}},nm={type:"move"},ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new le,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new le),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new le,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new le),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let m of e.hand.values()){let f=t.getJointPose(m,n),g=this._getHandJoint(c,m);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,y=.005;c.inputState.pinching&&d>p+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nm)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Hn=class extends gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qt,this.environmentIntensity=1,this.environmentRotation=new qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var b2=new le;var w2=new le,M2=new le,S2=new le,T2=new Je,A2=new Je,E2=new ht,C2=new le,R2=new le,P2=new le,k2=new Je,L2=new Je,I2=new Je;var z2=new le,D2=new le;var U2=new le,N2=new Wt,F2=new Wt,O2=new le,B2=new ht,V2=new le,H2=new Ei,W2=new ht,q2=new Vn;var va=class extends Ii{constructor(e=null,t=1,n=1,r,a,s,o,l,c=1003,u=1003,h,d){super(null,s,o,l,c,u,r,a,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},X2=new ht,j2=new ht;var Wn=class extends si{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ca=new ht,ad=new ht,co=[],sd=new vi,rm=new ht,Ka=new Bt,Ja=new Ei,cs=class extends Bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wn(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,rm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ca),sd.copy(e.boundingBox).applyMatrix4(ca),this.boundingBox.union(sd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ca),Ja.copy(e.boundingSphere).applyMatrix4(ca),this.boundingSphere.union(Ja)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(n.length+1)+1;for(let s=0;s<n.length;s++)n[s]=r[a+s]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ka.geometry=this.geometry,Ka.material=this.material,Ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ja.copy(this.boundingSphere),Ja.applyMatrix4(n),e.ray.intersectsSphere(Ja)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ca),ad.multiplyMatrices(n,ca),Ka.matrixWorld=ad,Ka.raycast(e,co);for(let s=0,o=co.length;s<o;s++){let l=co[s];l.instanceId=a,l.object=this,t.push(l)}co.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wn(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new va(new Float32Array(r*this.count),r,this.count,Sl,un));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<n.length;c++)s+=n[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ic=new le,am=new le,sm=new Et,_n=class{constructor(e=new le(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ic.subVectors(n,t).cross(am.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ic),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sm.getNormalMatrix(e),r=this.coplanarPoint(Ic).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},kr=new Ei,om=new Je(.5,.5),uo=new le,ln=class{constructor(e=new _n,t=new _n,n=new _n,r=new _n,a=new _n,s=new _n){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],u=a[4],h=a[5],d=a[6],p=a[7],y=a[8],m=a[9],f=a[10],g=a[11],x=a[12],_=a[13],b=a[14],P=a[15];if(r[0].setComponents(c-s,p-u,g-y,P-x).normalize(),r[1].setComponents(c+s,p+u,g+y,P+x).normalize(),r[2].setComponents(c+o,p+h,g+m,P+_).normalize(),r[3].setComponents(c-o,p-h,g-m,P-_).normalize(),n)r[4].setComponents(l,d,f,b).normalize(),r[5].setComponents(c-l,p-d,g-f,P-b).normalize();else if(r[4].setComponents(c-l,p-d,g-f,P-b).normalize(),t===On)r[5].setComponents(c+l,p+d,g+f,P+b).normalize();else{if(t!==is)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(l,d,f,b).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(e){kr.center.set(0,0,0);let t=om.distanceTo(e.center);return kr.radius=.7071067811865476+t,kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(uo.x=r.normal.x>0?e.max.x:e.min.x,uo.y=r.normal.y>0?e.max.y:e.min.y,uo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yn=new ht,xn=new ln,Co=class i{constructor(){this.coordinateSystem=On}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(yn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),xn.setFromProjectionMatrix(yn,r.coordinateSystem,r.reversedDepth),xn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(yn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),xn.setFromProjectionMatrix(yn,r.coordinateSystem,r.reversedDepth),xn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(yn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),xn.setFromProjectionMatrix(yn,r.coordinateSystem,r.reversedDepth),xn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(yn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),xn.setFromProjectionMatrix(yn,r.coordinateSystem,r.reversedDepth),xn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(yn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),xn.setFromProjectionMatrix(yn,r.coordinateSystem,r.reversedDepth),xn.containsPoint(e))return!0}return!1}clone(){return new i}};var Wc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},Y2=new ht,Z2=new Ct(1,1,1),K2=new ln,J2=new Co,Q2=new vi,$2=new Ei,G2=new le,ey=new le,ty=new le,iy=new Wc,ny=new Bt;var ry=new le,ay=new le,sy=new ht,oy=new Vn,ly=new Ei,cy=new le,uy=new le;var hy=new le,dy=new le;var py=new ht,fy=new Vn,my=new Ei,gy=new le;var Bi=class extends Ii{constructor(e,t,n=1014,r,a,s,o=1003,l=1003,c,u=1026,h=1){if(u!==Rs&&u!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:h},r,a,s,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},us=class extends Ii{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ro=class i extends Nt{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,p=2*h+d,y=2*n+a,m=r+1,f=new le,g=new le;for(let x=0;x<=y;x++){let _=0,b=0,P=0,E=0;if(x<=n){let v=x/n,A=v*Math.PI/2;b=-u-e*Math.cos(A),P=e*Math.sin(A),E=-e*Math.cos(A),_=v*h}else if(x<=n+a){let v=(x-n)/a;b=v*t-u,P=e,E=0,_=h+v*d}else{let v=(x-n-a)/n,A=v*Math.PI/2;b=u+e*Math.sin(A),P=e*Math.cos(A),E=e*Math.sin(A),_=h+d+v*h}let S=Math.max(0,Math.min(1,_/p)),T=0;x===0?T=.5/r:x===y&&(T=-.5/r);for(let v=0;v<=r;v++){let A=v/r,k=A*Math.PI*2,w=Math.sin(k),I=Math.cos(k);g.x=-P*I,g.y=b,g.z=P*w,o.push(g.x,g.y,g.z),f.set(-P*I,E,P*w),f.normalize(),l.push(f.x,f.y,f.z),c.push(A+T,S)}if(x>0){let v=(x-1)*m;for(let A=0;A<r;A++){let k=v+A,w=v+A+1,I=x*m+A,N=x*m+A+1;s.push(k,w,I),s.push(w,N,I)}}}this.setIndex(s),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Po=class i extends Nt{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new le,u=new Je;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let p=n+h/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(s[d]/e+1)/2,u.y=(s[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(o,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},hs=class i extends Nt{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let u=[],h=[],d=[],p=[],y=0,m=[],f=n/2,g=0;function x(_){let b=y,P=new Je,E=new le,S=0,T=_===!0?e:t,v=_===!0?1:-1;for(let k=1;k<=r;k++)h.push(0,f*v,0),d.push(0,v,0),p.push(.5,.5),y++;let A=y;for(let k=0;k<=r;k++){let w=k/r*l+o,I=Math.cos(w),N=Math.sin(w);E.x=T*N,E.y=f*v,E.z=T*I,h.push(E.x,E.y,E.z),d.push(0,v,0),P.x=.5*I+.5,P.y=.5*N*v+.5,p.push(P.x,P.y),y++}for(let k=0;k<r;k++){let w=b+k,I=A+k;_===!0?u.push(I,I+1,w):u.push(I+1,I,w),S+=3}c.addGroup(g,S,_===!0?1:2),g+=S}(function(){let _=new le,b=new le,P=0,E=(t-e)/n;for(let S=0;S<=a;S++){let T=[],v=S/a,A=v*(t-e)+e;for(let k=0;k<=r;k++){let w=k/r,I=w*l+o,N=Math.sin(I),U=Math.cos(I);b.x=A*N,b.y=-v*n+f,b.z=A*U,h.push(b.x,b.y,b.z),_.set(N,E,U).normalize(),d.push(_.x,_.y,_.z),p.push(w,1-v),T.push(y++)}m.push(T)}for(let S=0;S<r;S++)for(let T=0;T<a;T++){let v=m[T][S],A=m[T+1][S],k=m[T+1][S+1],w=m[T][S+1];(e>0||T!==0)&&(u.push(v,A,w),P+=3),(t>0||T!==a-1)&&(u.push(A,k,w),P+=3)}c.addGroup(g,P,0),g+=P})(),s===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ko=class i extends hs{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,n,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mr=class i extends Nt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let a=[],s=[];function o(p,y,m,f){let g=f+1,x=[];for(let _=0;_<=g;_++){x[_]=[];let b=p.clone().lerp(m,_/g),P=y.clone().lerp(m,_/g),E=g-_;for(let S=0;S<=E;S++)x[_][S]=S===0&&_===g?b:b.clone().lerp(P,S/E)}for(let _=0;_<g;_++)for(let b=0;b<2*(g-_)-1;b++){let P=Math.floor(b/2);b%2==0?(l(x[_][P+1]),l(x[_+1][P]),l(x[_][P])):(l(x[_][P+1]),l(x[_+1][P+1]),l(x[_+1][P]))}}function l(p){a.push(p.x,p.y,p.z)}function c(p,y){let m=3*p;y.x=e[m+0],y.y=e[m+1],y.z=e[m+2]}function u(p,y,m,f){f<0&&p.x===1&&(s[y]=p.x-1),m.x===0&&m.z===0&&(s[y]=f/2/Math.PI+.5)}function h(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let y=new le,m=new le,f=new le;for(let g=0;g<t.length;g+=3)c(t[g+0],y),c(t[g+1],m),c(t[g+2],f),o(y,m,f,p)})(r),(function(p){let y=new le;for(let m=0;m<a.length;m+=3)y.x=a[m+0],y.y=a[m+1],y.z=a[m+2],y.normalize().multiplyScalar(p),a[m+0]=y.x,a[m+1]=y.y,a[m+2]=y.z})(n),(function(){let p=new le;for(let y=0;y<a.length;y+=3){p.x=a[y+0],p.y=a[y+1],p.z=a[y+2];let m=h(p)/2/Math.PI+.5,f=d(p)/Math.PI+.5;s.push(m,1-f)}(function(){let y=new le,m=new le,f=new le,g=new le,x=new Je,_=new Je,b=new Je;for(let P=0,E=0;P<a.length;P+=9,E+=6){y.set(a[P+0],a[P+1],a[P+2]),m.set(a[P+3],a[P+4],a[P+5]),f.set(a[P+6],a[P+7],a[P+8]),x.set(s[E+0],s[E+1]),_.set(s[E+2],s[E+3]),b.set(s[E+4],s[E+5]),g.copy(y).add(m).add(f).divideScalar(3);let S=h(g);u(x,E+0,y,S),u(_,E+2,m,S),u(b,E+4,f,S)}})(),(function(){for(let y=0;y<s.length;y+=6){let m=s[y+0],f=s[y+2],g=s[y+4],x=Math.max(m,f,g),_=Math.min(m,f,g);x>.9&&_<.1&&(m<.2&&(s[y+0]+=1),f<.2&&(s[y+2]+=1),g<.2&&(s[y+4]+=1))}})()})(),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(a.slice(),3)),this.setAttribute("uv",new pt(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Lo=class i extends mr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ho=new le,po=new le,zc=new le,fo=new Nn,Io=class extends Nt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(_o*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d={},p=[];for(let y=0;y<l;y+=3){s?(c[0]=s.getX(y),c[1]=s.getX(y+1),c[2]=s.getX(y+2)):(c[0]=y,c[1]=y+1,c[2]=y+2);let{a:m,b:f,c:g}=fo;if(m.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),fo.getNormal(zc),h[0]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,h[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let x=0;x<3;x++){let _=(x+1)%3,b=h[x],P=h[_],E=fo[u[x]],S=fo[u[_]],T=`${b}_${P}`,v=`${P}_${b}`;v in d&&d[v]?(zc.dot(d[v].normal)<=a&&(p.push(E.x,E.y,E.z),p.push(S.x,S.y,S.z)),d[v]=null):T in d||(d[T]={index0:c[x],index1:c[_],normal:zc.clone()})}}for(let y in d)if(d[y]){let{index0:m,index1:f}=d[y];ho.fromBufferAttribute(o,m),po.fromBufferAttribute(o,f),p.push(ho.x,ho.y,ho.z),p.push(po.x,po.y,po.z)}this.setAttribute("position",new pt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,s;s=t||e*n[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===s)return r/(a-1);let u=n[r];return(r+(s-u)/(n[r+1]-u))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new Je:new le);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new le,r=[],a=[],s=[],o=new le,l=new ht;for(let p=0;p<=e;p++){let y=p/e;r[p]=this.getTangentAt(y,new le)}a[0]=new le,s[0]=new le;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(It(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,y))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(It(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let y=1;y<=e;y++)a[y].applyMatrix4(l.makeRotationAxis(r[y],p*y)),s[y].crossVectors(r[y],a[y])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ya=class extends Vi{constructor(e=0,t=0,n=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Je){let n=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*h+this.aX,c=d*h+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zo=class extends ya{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Du(){let i=0,e=0,t=0,n=0;function r(a,s,o,l){i=a,e=o,t=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,u,h){let d=(s-a)/c-(o-a)/(c+u)+(o-s)/u,p=(o-s)/u-(l-s)/(u+h)+(l-o)/h;d*=u,p*=u,r(s,o,d,p)},calc:function(a){let s=a*a;return i+e*a+t*s+n*(s*a)}}}var mo=new le,Dc=new Du,Uc=new Du,Nc=new Du,gr=class extends Vi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new le){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),u=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:u===0&&c===a-1&&(c=a-2,u=1),this.closed||c>0?o=r[(c-1)%a]:(mo.subVectors(r[0],r[1]).add(r[0]),o=mo);let h=r[c%a],d=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(mo.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=mo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,y=Math.pow(o.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);m<1e-4&&(m=1),y<1e-4&&(y=m),f<1e-4&&(f=m),Dc.initNonuniformCatmullRom(o.x,h.x,d.x,l.x,y,m,f),Uc.initNonuniformCatmullRom(o.y,h.y,d.y,l.y,y,m,f),Nc.initNonuniformCatmullRom(o.z,h.z,d.z,l.z,y,m,f)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(o.x,h.x,d.x,l.x,this.tension),Uc.initCatmullRom(o.y,h.y,d.y,l.y,this.tension),Nc.initCatmullRom(o.z,h.z,d.z,l.z,this.tension));return n.set(Dc.calc(u),Uc.calc(u),Nc.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new le().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function od(i,e,t,n,r){let a=.5*(n-e),s=.5*(r-t),o=i*i;return(2*t-2*n+a+s)*(i*o)+(-3*t+3*n-2*a-s)*o+a*i+t}function $a(i,e,t,n){return(function(r,a){let s=1-r;return s*s*a})(i,e)+(function(r,a){return 2*(1-r)*r*a})(i,t)+(function(r,a){return r*r*a})(i,n)}function Ga(i,e,t,n,r){return(function(a,s){let o=1-a;return o*o*o*s})(i,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(i,t)+(function(a,s){return 3*(1-a)*a*a*s})(i,n)+(function(a,s){return a*a*a*s})(i,r)}var ds=class extends Vi{constructor(e=new Je,t=new Je,n=new Je,r=new Je){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Je){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Ga(e,r.x,a.x,s.x,o.x),Ga(e,r.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Do=class extends Vi{constructor(e=new le,t=new le,n=new le,r=new le){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new le){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Ga(e,r.x,a.x,s.x,o.x),Ga(e,r.y,a.y,s.y,o.y),Ga(e,r.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ps=class extends Vi{constructor(e=new Je,t=new Je){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Je){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Je){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends Vi{constructor(e=new le,t=new le){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fs=class extends Vi{constructor(e=new Je,t=new Je,n=new Je){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Je){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set($a(e,r.x,a.x,s.x),$a(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ms=class extends Vi{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set($a(e,r.x,a.x,s.x),$a(e,r.y,a.y,s.y),$a(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gs=class extends Vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Je){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],u=r[s>r.length-2?r.length-1:s+1],h=r[s>r.length-3?r.length-1:s+2];return n.set(od(o,l.x,c.x,u.x,h.x),od(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Je().fromArray(r))}return this}},No=Object.freeze({__proto__:null,ArcCurve:zo,CatmullRomCurve3:gr,CubicBezierCurve:ds,CubicBezierCurve3:Do,EllipseCurve:ya,LineCurve:ps,LineCurve3:Uo,QuadraticBezierCurve:fs,QuadraticBezierCurve3:ms,SplineCurve:gs}),Fo=class extends Vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new No[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new No[r.type]().fromJSON(r))}return this}},vs=class extends Fo{constructor(e){super(),this.type="Path",this.currentPoint=new Je,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ps(this.currentPoint.clone(),new Je(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new fs(this.currentPoint.clone(),new Je(e,t),new Je(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let o=new ds(this.currentPoint.clone(),new Je(e,t),new Je(n,r),new Je(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new gs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,a,s,o,l),this}absellipse(e,t,n,r,a,s,o,l){let c=new ya(e,t,n,r,a,s,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ys=class extends vs{constructor(e){super(e),this.uuid=Ta(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new vs().fromJSON(r))}return this}};function lm(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=ld(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(n&&(a=(function(u,h,d,p){let y=[];for(let m=0,f=h.length;m<f;m++){let g=ld(u,h[m]*p,m<f-1?h[m+1]*p:u.length,p,!1);g===g.next&&(g.steiner=!0),y.push(gm(g))}y.sort(pm);for(let m=0;m<y.length;m++)d=fm(y[m],d);return d})(i,e,a,t)),i.length>80*t){o=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=t;d<r;d+=t){let p=i[d],y=i[d+1];p<o&&(o=p),y<l&&(l=y),p>u&&(u=p),y>h&&(h=y)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return xs(a,s,t,o,l,c,0),s}function ld(i,e,t,n,r){let a;if(r===(function(s,o,l,c){let u=0;for(let h=o,d=l-c;h<l;h+=c)u+=(s[d]-s[h])*(s[h+1]+s[d+1]),d=h;return u})(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=cd(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=cd(s/n|0,i[s],i[s+1],a);return a&&xa(a,a.next)&&(bs(a),a=a.next),a}function Ur(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!xa(n,n.next)&&ni(n.prev,n,n.next)!==0)n=n.next;else{if(bs(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function xs(i,e,t,n,r,a,s){if(!i)return;!s&&a&&(function(l,c,u,h){let d=l;do d.z===0&&(d.z=qc(d.x,d.y,c,u,h)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==l);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let y,m=1;do{let f,g=p;p=null;let x=null;for(y=0;g;){y++;let _=g,b=0;for(let E=0;E<m&&(b++,_=_.nextZ,_);E++);let P=m;for(;b>0||P>0&&_;)b!==0&&(P===0||!_||g.z<=_.z)?(f=g,g=g.nextZ,b--):(f=_,_=_.nextZ,P--),x?x.nextZ=f:p=f,f.prevZ=x,x=f;g=_}x.nextZ=null,m*=2}while(y>1)})(d)})(i,n,r,a);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(a?um(i,n,r,a):cm(i))e.push(l.i,i.i,c.i),bs(i),i=c.next,o=c.next;else if((i=c)===o){s?s===1?xs(i=hm(Ur(i),e),e,t,n,r,a,2):s===2&&dm(i,e,t,n,r,a):xs(Ur(i),e,t,n,r,a,1);break}}}function cm(i){let e=i.prev,t=i,n=i.next;if(ni(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(r,a,s),h=Math.min(o,l,c),d=Math.max(r,a,s),p=Math.max(o,l,c),y=n.next;for(;y!==e;){if(y.x>=u&&y.x<=d&&y.y>=h&&y.y<=p&&Qa(r,o,a,l,s,c,y.x,y.y)&&ni(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function um(i,e,t,n){let r=i.prev,a=i,s=i.next;if(ni(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,u=r.y,h=a.y,d=s.y,p=Math.min(o,l,c),y=Math.min(u,h,d),m=Math.max(o,l,c),f=Math.max(u,h,d),g=qc(p,y,e,t,n),x=qc(m,f,e,t,n),_=i.prevZ,b=i.nextZ;for(;_&&_.z>=g&&b&&b.z<=x;){if(_.x>=p&&_.x<=m&&_.y>=y&&_.y<=f&&_!==r&&_!==s&&Qa(o,u,l,h,c,d,_.x,_.y)&&ni(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=p&&b.x<=m&&b.y>=y&&b.y<=f&&b!==r&&b!==s&&Qa(o,u,l,h,c,d,b.x,b.y)&&ni(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=g;){if(_.x>=p&&_.x<=m&&_.y>=y&&_.y<=f&&_!==r&&_!==s&&Qa(o,u,l,h,c,d,_.x,_.y)&&ni(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=x;){if(b.x>=p&&b.x<=m&&b.y>=y&&b.y<=f&&b!==r&&b!==s&&Qa(o,u,l,h,c,d,b.x,b.y)&&ni(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function hm(i,e){let t=i;do{let n=t.prev,r=t.next.next;!xa(n,r)&&lp(n,t,t.next,r)&&_s(n,r)&&_s(r,n)&&(e.push(n.i,t.i,r.i),bs(t),bs(t.next),t=i=r),t=t.next}while(t!==i);return Ur(t)}function dm(i,e,t,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&vm(s,o)){let l=cp(s,o);return s=Ur(s,s.next),l=Ur(l,l.next),xs(s,e,t,n,r,a,0),void xs(l,e,t,n,r,a,0)}o=o.next}s=s.next}while(s!==i)}function pm(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function fm(i,e){let t=(function(r,a){let s=a,o=r.x,l=r.y,c,u=-1/0;if(xa(r,s))return s;do{if(xa(r,s.next))return s.next;if(l<=s.y&&l>=s.next.y&&s.next.y!==s.y){let m=s.x+(l-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(m<=o&&m>u&&(u=m,c=s.x<s.next.x?s:s.next,m===o))return c}s=s.next}while(s!==a);if(!c)return null;let h=c,d=c.x,p=c.y,y=1/0;s=c;do{if(o>=s.x&&s.x>=d&&o!==s.x&&op(l<p?o:u,l,d,p,l<p?u:o,l,s.x,s.y)){let m=Math.abs(l-s.y)/(o-s.x);_s(s,r)&&(m<y||m===y&&(s.x>c.x||s.x===c.x&&mm(c,s)))&&(c=s,y=m)}s=s.next}while(s!==h);return c})(i,e);if(!t)return e;let n=cp(t,i);return Ur(n,n.next),Ur(t,t.next)}function mm(i,e){return ni(i.prev,i,e.prev)<0&&ni(e.next,i,i.next)<0}function qc(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function gm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function op(i,e,t,n,r,a,s,o){return(r-s)*(e-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(n-o)}function Qa(i,e,t,n,r,a,s,o){return!(i===s&&e===o)&&op(i,e,t,n,r,a,s,o)}function vm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&lp(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1})(i,e)&&(_s(i,e)&&_s(e,i)&&(function(t,n){let r=t,a=!1,s=(t.x+n.x)/2,o=(t.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(i,e)&&(ni(i.prev,i,e.prev)||ni(i,e.prev,e))||xa(i,e)&&ni(i.prev,i,i.next)>0&&ni(e.prev,e,e.next)>0)}function ni(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function xa(i,e){return i.x===e.x&&i.y===e.y}function lp(i,e,t,n){let r=vo(ni(i,e,t)),a=vo(ni(i,e,n)),s=vo(ni(t,n,i)),o=vo(ni(t,n,e));return r!==a&&s!==o||!(r!==0||!go(i,t,e))||!(a!==0||!go(i,n,e))||!(s!==0||!go(t,i,n))||!(o!==0||!go(t,e,n))}function go(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function vo(i){return i>0?1:i<0?-1:0}function _s(i,e){return ni(i.prev,i,i.next)<0?ni(i,e,i.next)>=0&&ni(i,i.prev,e)>=0:ni(i,e,i.prev)<0||ni(i,i.next,e)<0}function cp(i,e){let t=Xc(i.i,i.x,i.y),n=Xc(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function cd(i,e,t,n){let r=Xc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function bs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var jc=class{static triangulate(e,t,n=2){return lm(e,t,n)}},on=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];ud(e),hd(n,e);let s=e.length;t.forEach(ud);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,hd(n,t[l]);let o=jc.triangulate(n,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function ud(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function hd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Oo=class i extends Nt{constructor(e=new ys([new Je(.5,.5),new Je(-.5,.5),new Je(-.5,-.5),new Je(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,y=t.bevelSize!==void 0?t.bevelSize:p-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:ym,_,b,P,E,S,T=!1;g&&(_=g.getSpacedPoints(u),T=!0,d=!1,b=g.computeFrenetFrames(u,!1),P=new le,E=new le,S=new le),d||(f=0,p=0,y=0,m=0);let v=o.extractPoints(c),A=v.shape,k=v.holes;if(!on.isClockWise(A)){A=A.reverse();for(let H=0,M=k.length;H<M;H++){let z=k[H];on.isClockWise(z)&&(k[H]=z.reverse())}}function w(H){let M=10000000000000001e-36,z=H[0];for(let Q=1;Q<=H.length;Q++){let O=Q%H.length,de=H[O],te=de.x-z.x,pe=de.y-z.y,we=te*te+pe*pe,se=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(z.x),Math.abs(z.y));we<=M*se*se?(H.splice(O,1),Q--):z=de}}w(A),k.forEach(w);let I=k.length,N=A;for(let H=0;H<I;H++){let M=k[H];A=A.concat(M)}function U(H,M,z){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(M,z)}let V=A.length;function Y(H,M,z){let Q,O,de,te=H.x-M.x,pe=H.y-M.y,we=z.x-H.x,se=z.y-H.y,oe=te*te+pe*pe,ce=te*se-pe*we;if(Math.abs(ce)>Number.EPSILON){let Te=Math.sqrt(oe),_e=Math.sqrt(we*we+se*se),ge=M.x-pe/Te,K=M.y+te/Te,me=((z.x-se/_e-ge)*se-(z.y+we/_e-K)*we)/(te*se-pe*we);Q=ge+te*me-H.x,O=K+pe*me-H.y;let G=Q*Q+O*O;if(G<=2)return new Je(Q,O);de=Math.sqrt(G/2)}else{let Te=!1;te>Number.EPSILON?we>Number.EPSILON&&(Te=!0):te<-Number.EPSILON?we<-Number.EPSILON&&(Te=!0):Math.sign(pe)===Math.sign(se)&&(Te=!0),Te?(Q=-pe,O=te,de=Math.sqrt(oe)):(Q=te,O=pe,de=Math.sqrt(oe/2))}return new Je(Q/de,O/de)}let q=[];for(let H=0,M=N.length,z=M-1,Q=H+1;H<M;H++,z++,Q++)z===M&&(z=0),Q===M&&(Q=0),q[H]=Y(N[H],N[z],N[Q]);let X=[],$,ee,he=q.concat();for(let H=0,M=I;H<M;H++){let z=k[H];$=[];for(let Q=0,O=z.length,de=O-1,te=Q+1;Q<O;Q++,de++,te++)de===O&&(de=0),te===O&&(te=0),$[Q]=Y(z[Q],z[de],z[te]);X.push($),he=he.concat($)}if(f===0)ee=on.triangulateShape(N,k);else{let H=[],M=[];for(let z=0;z<f;z++){let Q=z/f,O=p*Math.cos(Q*Math.PI/2),de=y*Math.sin(Q*Math.PI/2)+m;for(let te=0,pe=N.length;te<pe;te++){let we=U(N[te],q[te],de);ie(we.x,we.y,-O),Q===0&&H.push(we)}for(let te=0,pe=I;te<pe;te++){let we=k[te];$=X[te];let se=[];for(let oe=0,ce=we.length;oe<ce;oe++){let Te=U(we[oe],$[oe],de);ie(Te.x,Te.y,-O),Q===0&&se.push(Te)}Q===0&&M.push(se)}}ee=on.triangulateShape(H,M)}let F=ee.length,D=y+m;for(let H=0;H<V;H++){let M=d?U(A[H],he[H],D):A[H];T?(E.copy(b.normals[0]).multiplyScalar(M.x),P.copy(b.binormals[0]).multiplyScalar(M.y),S.copy(_[0]).add(E).add(P),ie(S.x,S.y,S.z)):ie(M.x,M.y,0)}for(let H=1;H<=u;H++)for(let M=0;M<V;M++){let z=d?U(A[M],he[M],D):A[M];T?(E.copy(b.normals[H]).multiplyScalar(z.x),P.copy(b.binormals[H]).multiplyScalar(z.y),S.copy(_[H]).add(E).add(P),ie(S.x,S.y,S.z)):ie(z.x,z.y,h/u*H)}for(let H=f-1;H>=0;H--){let M=H/f,z=p*Math.cos(M*Math.PI/2),Q=y*Math.sin(M*Math.PI/2)+m;for(let O=0,de=N.length;O<de;O++){let te=U(N[O],q[O],Q);ie(te.x,te.y,h+z)}for(let O=0,de=k.length;O<de;O++){let te=k[O];$=X[O];for(let pe=0,we=te.length;pe<we;pe++){let se=U(te[pe],$[pe],Q);T?ie(se.x,se.y+_[u-1].y,_[u-1].x+z):ie(se.x,se.y,h+z)}}}function W(H,M){let z=H.length;for(;--z>=0;){let Q=z,O=z-1;O<0&&(O=H.length-1);for(let de=0,te=u+2*f;de<te;de++){let pe=V*de,we=V*(de+1);R(M+Q+pe,M+O+pe,M+O+we,M+Q+we)}}}function ie(H,M,z){l.push(H),l.push(M),l.push(z)}function fe(H,M,z){C(H),C(M),C(z);let Q=r.length/3,O=x.generateTopUV(n,r,Q-3,Q-2,Q-1);L(O[0]),L(O[1]),L(O[2])}function R(H,M,z,Q){C(H),C(M),C(Q),C(M),C(z),C(Q);let O=r.length/3,de=x.generateSideWallUV(n,r,O-6,O-3,O-2,O-1);L(de[0]),L(de[1]),L(de[3]),L(de[1]),L(de[2]),L(de[3])}function C(H){r.push(l[3*H+0]),r.push(l[3*H+1]),r.push(l[3*H+2])}function L(H){a.push(H.x),a.push(H.y)}(function(){let H=r.length/3;if(d){let M=0,z=V*M;for(let Q=0;Q<F;Q++){let O=ee[Q];fe(O[2]+z,O[1]+z,O[0]+z)}M=u+2*f,z=V*M;for(let Q=0;Q<F;Q++){let O=ee[Q];fe(O[0]+z,O[1]+z,O[2]+z)}}else{for(let M=0;M<F;M++){let z=ee[M];fe(z[2],z[1],z[0])}for(let M=0;M<F;M++){let z=ee[M];fe(z[0]+V*u,z[1]+V*u,z[2]+V*u)}}n.addGroup(H,r.length/3-H,0)})(),(function(){let H=r.length/3,M=0;W(N,M),M+=N.length;for(let z=0,Q=k.length;z<Q;z++){let O=k[z];W(O,M),M+=O.length}n.addGroup(H,r.length/3-H,1)})()}this.setAttribute("position",new pt(r,3)),this.setAttribute("uv",new pt(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new No[r.type]().fromJSON(r)),new i(n,e.options)}},ym={generateTopUV:function(i,e,t,n,r){let a=e[3*t],s=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],u=e[3*r+1];return[new Je(a,s),new Je(o,l),new Je(c,u)]},generateSideWallUV:function(i,e,t,n,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],u=e[3*n+1],h=e[3*n+2],d=e[3*r],p=e[3*r+1],y=e[3*r+2],m=e[3*a],f=e[3*a+1],g=e[3*a+2];return Math.abs(o-u)<Math.abs(s-c)?[new Je(s,1-l),new Je(c,1-h),new Je(d,1-y),new Je(m,1-g)]:[new Je(o,1-l),new Je(u,1-h),new Je(p,1-y),new Je(f,1-g)]}},Bo=class i extends mr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Vo=class i extends Nt{constructor(e=[new Je(0,-.5),new Je(.5,0),new Je(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=It(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],u=1/t,h=new le,d=new Je,p=new le,y=new le,m=new le,f=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:f=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-f,p.z=0*g,m.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(m.x,m.y,m.z);break;default:f=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-f,p.z=0*g,y.copy(p),p.x+=m.x,p.y+=m.y,p.z+=m.z,p.normalize(),l.push(p.x,p.y,p.z),m.copy(y)}for(let x=0;x<=t;x++){let _=n+x*u*r,b=Math.sin(_),P=Math.cos(_);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*b,h.y=e[E].y,h.z=e[E].x*P,s.push(h.x,h.y,h.z),d.x=x/t,d.y=E/(e.length-1),o.push(d.x,d.y);let S=l[3*E+0]*b,T=l[3*E+1],v=l[3*E+0]*P;c.push(S,T,v)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let b=_+x*e.length,P=b,E=b+e.length,S=b+e.length+1,T=b+1;a.push(P,E,T),a.push(S,T,E)}this.setIndex(a),this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(o,2)),this.setAttribute("normal",new pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ho=class i extends mr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},cn=class i extends Nt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,d=t/l,p=[],y=[],m=[],f=[];for(let g=0;g<u;g++){let x=g*d-s;for(let _=0;_<c;_++){let b=_*h-a;y.push(b,-x,0),m.push(0,0,1),f.push(_/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let _=x+c*g,b=x+c*(g+1),P=x+1+c*(g+1),E=x+1+c*g;p.push(_,b,E),p.push(b,P,E)}this.setIndex(p),this.setAttribute("position",new pt(y,3)),this.setAttribute("normal",new pt(m,3)),this.setAttribute("uv",new pt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Wo=class i extends Nt{constructor(e=.5,t=1,n=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n);let o=[],l=[],c=[],u=[],h=e,d=(t-e)/(r=Math.max(1,r)),p=new le,y=new Je;for(let m=0;m<=r;m++){for(let f=0;f<=n;f++){let g=a+f/n*s;p.x=h*Math.cos(g),p.y=h*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),y.x=(p.x/t+1)/2,y.y=(p.y/t+1)/2,u.push(y.x,y.y)}h+=d}for(let m=0;m<r;m++){let f=m*(n+1);for(let g=0;g<n;g++){let x=g+f,_=x,b=x+n+1,P=x+n+2,E=x+1;o.push(_,b,E),o.push(b,P,E)}}this.setIndex(o),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},qo=class i extends Nt{constructor(e=new ys([new Je(0,.5),new Je(-.5,-.5),new Je(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;function c(u){let h=r.length/3,d=u.extractPoints(t),p=d.shape,y=d.holes;on.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=y.length;f<g;f++){let x=y[f];on.isClockWise(x)===!0&&(y[f]=x.reverse())}let m=on.triangulateShape(p,y);for(let f=0,g=y.length;f<g;f++){let x=y[f];p=p.concat(x)}for(let f=0,g=p.length;f<g;f++){let x=p[f];r.push(x.x,x.y,0),a.push(0,0,1),s.push(x.x,x.y)}for(let f=0,g=m.length;f<g;f++){let x=m[f],_=x[0]+h,b=x[1]+h,P=x[2]+h;n.push(_,b,P),l+=3}}this.setIndex(n),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}},Xo=class i extends Nt{constructor(e=1,t=32,n=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),c=0,u=[],h=new le,d=new le,p=[],y=[],m=[],f=[];for(let g=0;g<=n;g++){let x=[],_=g/n,b=0;g===0&&s===0?b=.5/t:g===n&&l===Math.PI&&(b=-.5/t);for(let P=0;P<=t;P++){let E=P/t;h.x=-e*Math.cos(r+E*a)*Math.sin(s+_*o),h.y=e*Math.cos(s+_*o),h.z=e*Math.sin(r+E*a)*Math.sin(s+_*o),y.push(h.x,h.y,h.z),d.copy(h).normalize(),m.push(d.x,d.y,d.z),f.push(E+b,1-_),x.push(c++)}u.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let _=u[g][x+1],b=u[g][x],P=u[g+1][x],E=u[g+1][x+1];(g!==0||s>0)&&p.push(_,b,E),(g!==n-1||l<Math.PI)&&p.push(b,P,E)}this.setIndex(p),this.setAttribute("position",new pt(y,3)),this.setAttribute("normal",new pt(m,3)),this.setAttribute("uv",new pt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},jo=class i extends mr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Yo=class i extends Nt{constructor(e=1,t=.4,n=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a},n=Math.floor(n),r=Math.floor(r);let s=[],o=[],l=[],c=[],u=new le,h=new le,d=new le;for(let p=0;p<=n;p++)for(let y=0;y<=r;y++){let m=y/r*a,f=p/n*Math.PI*2;h.x=(e+t*Math.cos(f))*Math.cos(m),h.y=(e+t*Math.cos(f))*Math.sin(m),h.z=t*Math.sin(f),o.push(h.x,h.y,h.z),u.x=e*Math.cos(m),u.y=e*Math.sin(m),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(y/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let y=1;y<=r;y++){let m=(r+1)*p+y-1,f=(r+1)*(p-1)+y-1,g=(r+1)*(p-1)+y,x=(r+1)*p+y;s.push(m,f,x),s.push(f,g,x)}this.setIndex(s),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Zo=class i extends Nt{constructor(e=1,t=.4,n=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:a,q:s},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],u=[],h=new le,d=new le,p=new le,y=new le,m=new le,f=new le,g=new le;for(let _=0;_<=n;++_){let b=_/n*a*Math.PI*2;x(b,a,s,e,p),x(b+.01,a,s,e,y),f.subVectors(y,p),g.addVectors(y,p),m.crossVectors(f,g),g.crossVectors(m,f),m.normalize(),g.normalize();for(let P=0;P<=r;++P){let E=P/r*Math.PI*2,S=-t*Math.cos(E),T=t*Math.sin(E);h.x=p.x+(S*g.x+T*m.x),h.y=p.y+(S*g.y+T*m.y),h.z=p.z+(S*g.z+T*m.z),l.push(h.x,h.y,h.z),d.subVectors(h,p).normalize(),c.push(d.x,d.y,d.z),u.push(_/n),u.push(P/r)}}for(let _=1;_<=n;_++)for(let b=1;b<=r;b++){let P=(r+1)*(_-1)+(b-1),E=(r+1)*_+(b-1),S=(r+1)*_+b,T=(r+1)*(_-1)+b;o.push(P,E,T),o.push(E,S,T)}function x(_,b,P,E,S){let T=Math.cos(_),v=Math.sin(_),A=P/b*_,k=Math.cos(A);S.x=E*(2+k)*.5*T,S.y=E*(2+k)*v*.5,S.z=E*Math.sin(A)*.5}this.setIndex(o),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Ko=class i extends Nt{constructor(e=new ms(new le(-1,-1,0),new le(-1,1,0),new le(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new le,l=new le,c=new Je,u=new le,h=[],d=[],p=[],y=[];function m(f){u=e.getPointAt(f/t,u);let g=s.normals[f],x=s.binormals[f];for(let _=0;_<=r;_++){let b=_/r*Math.PI*2,P=Math.sin(b),E=-Math.cos(b);l.x=E*g.x+P*x.x,l.y=E*g.y+P*x.y,l.z=E*g.z+P*x.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)m(f);m(a===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let g=0;g<=r;g++)c.x=f/t,c.y=g/r,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let g=1;g<=r;g++){let x=(r+1)*(f-1)+(g-1),_=(r+1)*f+(g-1),b=(r+1)*f+g,P=(r+1)*(f-1)+g;y.push(x,_,P),y.push(_,b,P)}})()})(),this.setIndex(y),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new No[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Jo=class extends Nt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new le,a=new le;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let h=l[c],d=h.start;for(let p=d,y=d+h.count;p<y;p+=3)for(let m=0;m<3;m++){let f=o.getX(p+m),g=o.getX(p+(m+1)%3);r.fromBufferAttribute(s,f),a.fromBufferAttribute(s,g),dd(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,h=3*o+(c+1)%3;r.fromBufferAttribute(s,u),a.fromBufferAttribute(s,h),dd(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new pt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function dd(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var vy=Object.freeze({__proto__:null,BoxGeometry:Dr,CapsuleGeometry:Ro,CircleGeometry:Po,ConeGeometry:ko,CylinderGeometry:hs,DodecahedronGeometry:Lo,EdgesGeometry:Io,ExtrudeGeometry:Oo,IcosahedronGeometry:Bo,LatheGeometry:Vo,OctahedronGeometry:Ho,PlaneGeometry:cn,PolyhedronGeometry:mr,RingGeometry:Wo,ShapeGeometry:qo,SphereGeometry:Xo,TetrahedronGeometry:jo,TorusGeometry:Yo,TorusKnotGeometry:Zo,TubeGeometry:Ko,WireframeGeometry:Jo});var wn=class extends zr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qo=class extends zr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yo(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function xm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Nr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];i:{e:{let s;t:{n:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<a)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=r,r=t[++n],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=a,a=t[--n-1],e>=a)break e}s=n,n=0;break t}break i}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$o=class extends Nr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Bc:a=e,o=2*t-n;break;case Vc:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bc:s=e,l=2*n-t;break;case Vc:s=1,l=n+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(n-t),u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,y=(n-t)/(r-t),m=y*y,f=m*y,g=-d*f+2*d*m-d*y,x=(1+d)*f+(-1.5-2*d)*m+(-.5+d)*y+1,_=(-1-p)*f+(1.5+p)*m+.5*y,b=p*f-p*m;for(let P=0;P!==o;++P)a[P]=g*s[u+P]+x*s[c+P]+_*s[l+P]+b*s[h+P];return a}},Go=class extends Nr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),h=1-u;for(let d=0;d!==o;++d)a[d]=s[c+d]*h+s[l+d]*u;return a}},el=class extends Nr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Oi=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yo(t,this.TimeBufferType),this.values=yo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yo(e.times,Array),values:yo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $o(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case es:t=this.InterpolantFactoryMethodDiscrete;break;case wo:t=this.InterpolantFactoryMethodLinear;break;case xo:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return es;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return xo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&xm(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===xo,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*n,h=u-n,d=u+n;for(let p=0;p!==n;++p){let y=t[u+p];if(y!==t[h+p]||y!==t[d+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let u=o*n,h=s*n;for(let d=0;d!==n;++d)t[h+d]=t[u+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Oi.prototype.ValueTypeName="",Oi.prototype.TimeBufferType=Float32Array,Oi.prototype.ValueBufferType=Float32Array,Oi.prototype.DefaultInterpolation=wo;var hr=class extends Oi{constructor(e,t,n){super(e,t,n)}};hr.prototype.ValueTypeName="bool",hr.prototype.ValueBufferType=Array,hr.prototype.DefaultInterpolation=es,hr.prototype.InterpolantFactoryMethodLinear=void 0,hr.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}};tl.prototype.ValueTypeName="color";var il=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}};il.prototype.ValueTypeName="number";var nl=class extends Nr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)ft.slerpFlat(a,0,s,c-o,s,c,l);return a}},ws=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}};ws.prototype.ValueTypeName="quaternion",ws.prototype.InterpolantFactoryMethodSmooth=void 0;var dr=class extends Oi{constructor(e,t,n){super(e,t,n)}};dr.prototype.ValueTypeName="string",dr.prototype.ValueBufferType=Array,dr.prototype.DefaultInterpolation=es,dr.prototype.InterpolantFactoryMethodLinear=void 0,dr.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}};rl.prototype.ValueTypeName="vector";var al=class{constructor(e,t,n){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){l++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,l),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],y=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},up=new al,sl=class{constructor(e){this.manager=e!==void 0?e:up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var yy=new ht,xy=new le,_y=new le;var by=new ht,wy=new le,My=new le;var vr=class extends ma{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ms=class extends Nt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Sy=new ht,Ty=new ht,Ay=new ht;var ol=class extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ey=new le,Cy=new ft,Ry=new le,Py=new le,ky=new le;var Ly=new le,Iy=new ft,zy=new le,Dy=new le;var Uu="\\[\\]\\.:\\/",_m=new RegExp("["+Uu+"]","g"),Fc="[^"+Uu+"]",bm="[^"+Uu.replace("\\.","")+"]",wm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Fc)+/(WCOD+)?/.source.replace("WCOD",bm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fc)+"$"),Mm=["material","materials","bones","map"],Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_m,"")}static parseTrackName(e){let t=wm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);Mm.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=class{constructor(i,e,t){let n=t||Gt.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray],Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uy=new Float32Array(1);var Ny=new ht;var Fy=new Je;var Oy=new le,By=new le,Vy=new le,Hy=new le,Wy=new le,qy=new le,Xy=new le;var jy=new le;var Yy=new le,Zy=new ht,Ky=new ht;var Jy=new le,Qy=new Ct,$y=new Ct;var Gy=new le,ex=new le,tx=new le;var ix=new le,nx=new ma;var rx=new vi;var ax=new le;function Nu(i,e,t,n){let r=(function(a){switch(a){case jn:case Gc:return{byteLength:1,components:1};case wa:case eu:case Ma:return{byteLength:2,components:1};case wl:case Ml:return{byteLength:2,components:4};case Ci:case bl:case un:return{byteLength:4,components:1};case tu:case iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(n);switch(t){case 1021:return i*e;case Sl:case Tl:return i*e/r.components*r.byteLength;case 1030:case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case Wi:case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function zp(){let i=null,e=!1,t=null,n=null;function r(a,s){t(a,s),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Tm(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,u=i.createBuffer(),h;if(i.bindBuffer(s,u),i.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)h=i.HALF_FLOAT;else if(o instanceof Uint16Array)h=a.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)h=i.SHORT;else if(o instanceof Uint32Array)h=i.UNSIGNED_INT;else if(o instanceof Int32Array)h=i.INT;else if(o instanceof Int8Array)h=i.BYTE;else if(o instanceof Uint8Array)h=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);h=i.UNSIGNED_BYTE}return{buffer:u,type:h,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(i.bindBuffer(o,a),c.length===0)i.bufferSubData(o,0,l);else{c.sort((h,d)=>h.start-d.start);let u=0;for(let h=1;h<c.length;h++){let d=c[u],p=c[h];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++u,c[u]=p)}c.length=u+1;for(let h=0,d=c.length;h<d;h++){let p=c[h];i.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var kt={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},at={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},Sn={basic:{uniforms:Ai([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Ai([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Ct(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Ai([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Ai([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Ai([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Ct(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Ai([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Ai([at.points,at.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Ai([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Ai([at.common,at.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Ai([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Ai([at.sprite,at.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:Ai([at.common,at.displacementmap,{referencePosition:{value:new le},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:Ai([at.lights,at.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Sn.physical={uniforms:Ai([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var Pl={r:0,b:0,g:0},Vr=new qt,Am=new ht;function Em(i,e,t,n,r,a,s){let o=new Ct(0),l,c,u=a===!0?0:1,h=null,d=0,p=null;function y(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function m(f,g){f.getRGB(Pl,zu(i)),n.buffers.color.setClear(Pl.r,Pl.g,Pl.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),u=g,m(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(f){u=f,m(o,u)},render:function(f){let g=!1,x=y(f);x===null?m(o,u):x&&x.isColor&&(m(x,1),g=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(f,g){let x=y(g);x&&(x.isCubeTexture||x.mapping===As)?(c===void 0&&(c=new Bt(new Dr(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:Br(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,b,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Vr.copy(g.backgroundRotation),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Am.makeRotationFromEuler(Vr)),c.material.toneMapped=Ot.getTransfer(x.colorSpace)!==Zt,h===x&&d===x.version&&p===i.toneMapping||(c.material.needsUpdate=!0,h=x,d=x.version,p=i.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Bt(new cn(2,2),new Jt({name:"BackgroundMaterial",uniforms:Br(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:_a,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Ot.getTransfer(x.colorSpace)!==Zt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),h===x&&d===x.version&&p===i.toneMapping||(l.material.needsUpdate=!0,h=x,d=x.version,p=i.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function Cm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),a=r,s=!1;function o(g){return i.bindVertexArray(g)}function l(g){return i.deleteVertexArray(g)}function c(g){let x=[],_=[],b=[];for(let P=0;P<t;P++)x[P]=0,_[P]=0,b[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:_,attributeDivisors:b,object:g,attributes:{},index:null}}function u(){let g=a.newAttributes;for(let x=0,_=g.length;x<_;x++)g[x]=0}function h(g){d(g,0)}function d(g,x){let _=a.newAttributes,b=a.enabledAttributes,P=a.attributeDivisors;_[g]=1,b[g]===0&&(i.enableVertexAttribArray(g),b[g]=1),P[g]!==x&&(i.vertexAttribDivisor(g,x),P[g]=x)}function p(){let g=a.newAttributes,x=a.enabledAttributes;for(let _=0,b=x.length;_<b;_++)x[_]!==g[_]&&(i.disableVertexAttribArray(_),x[_]=0)}function y(g,x,_,b,P,E,S){S===!0?i.vertexAttribIPointer(g,x,_,P,E):i.vertexAttribPointer(g,x,_,b,P,E)}function m(){f(),s=!0,a!==r&&(a=r,o(a.object))}function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,x,_,b,P){let E=!1,S=(function(T,v,A){let k=A.wireframe===!0,w=n[T.id];w===void 0&&(w={},n[T.id]=w);let I=w[v.id];I===void 0&&(I={},w[v.id]=I);let N=I[k];return N===void 0&&(N=c(i.createVertexArray()),I[k]=N),N})(b,_,x);a!==S&&(a=S,o(a.object)),E=(function(T,v,A,k){let w=a.attributes,I=v.attributes,N=0,U=A.getAttributes();for(let V in U)if(U[V].location>=0){let Y=w[V],q=I[V];if(q===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(q=T.instanceColor)),Y===void 0||Y.attribute!==q||q&&Y.data!==q.data)return!0;N++}return a.attributesNum!==N||a.index!==k})(g,b,_,P),E&&(function(T,v,A,k){let w={},I=v.attributes,N=0,U=A.getAttributes();for(let V in U)if(U[V].location>=0){let Y=I[V];Y===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor));let q={};q.attribute=Y,Y&&Y.data&&(q.data=Y.data),w[V]=q,N++}a.attributes=w,a.attributesNum=N,a.index=k})(g,b,_,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(E||s)&&(s=!1,(function(T,v,A,k){u();let w=k.attributes,I=A.getAttributes(),N=v.defaultAttributeValues;for(let U in I){let V=I[U];if(V.location>=0){let Y=w[U];if(Y===void 0&&(U==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),U==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor)),Y!==void 0){let q=Y.normalized,X=Y.itemSize,$=e.get(Y);if($===void 0)continue;let ee=$.buffer,he=$.type,F=$.bytesPerElement,D=he===i.INT||he===i.UNSIGNED_INT||Y.gpuType===bl;if(Y.isInterleavedBufferAttribute){let W=Y.data,ie=W.stride,fe=Y.offset;if(W.isInstancedInterleavedBuffer){for(let R=0;R<V.locationSize;R++)d(V.location+R,W.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let R=0;R<V.locationSize;R++)h(V.location+R);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let R=0;R<V.locationSize;R++)y(V.location+R,X/V.locationSize,he,q,ie*F,(fe+X/V.locationSize*R)*F,D)}else{if(Y.isInstancedBufferAttribute){for(let W=0;W<V.locationSize;W++)d(V.location+W,Y.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let W=0;W<V.locationSize;W++)h(V.location+W);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let W=0;W<V.locationSize;W++)y(V.location+W,X/V.locationSize,he,q,X*F,X/V.locationSize*W*F,D)}}else if(N!==void 0){let q=N[U];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(V.location,q);break;case 3:i.vertexAttrib3fv(V.location,q);break;case 4:i.vertexAttrib4fv(V.location,q);break;default:i.vertexAttrib1fv(V.location,q)}}}}p()})(g,x,_,b),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))},reset:m,resetDefaultState:f,dispose:function(){m();for(let g in n){let x=n[g];for(let _ in x){let b=x[_];for(let P in b)l(b[P].object),delete b[P];delete x[_]}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let x=n[g.id];for(let _ in x){let b=x[_];for(let P in b)l(b[P].object),delete b[P];delete x[_]}delete n[g.id]},releaseStatesOfProgram:function(g){for(let x in n){let _=n[x];if(_[g.id]===void 0)continue;let b=_[g.id];for(let P in b)l(b[P].object),delete b[P];delete _[g.id]}},initAttributes:u,enableAttribute:h,disableUnusedAttributes:p}}function Rm(i,e,t){let n;function r(a,s,o){o!==0&&(i.drawArraysInstanced(n,a,s,o),t.update(s,n,o))}this.setMode=function(a){n=a},this.render=function(a,s){i.drawArrays(n,a,s),t.update(s,n,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let u=0;u<a.length;u++)r(a[u],s[u],l[u]);else{c.multiDrawArraysInstancedWEBGL(n,a,0,s,0,l,0,o);let u=0;for(let h=0;h<o;h++)u+=s[h]*l[h];t.update(u,n,1)}}}function Pm(i,e,t,n){let r;function a(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(d){return d===Wi||n.convert(d)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Ma&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==jn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==un&&!p)},precision:s,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:h,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:h>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function km(i){let e=this,t=null,n=0,r=!1,a=!1,s=new _n,o=new Et,l={value:null,needsUpdate:!1};function c(u,h,d,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let f=d+4*y,g=h.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,_=d;x!==y;++x,_+=4)s.copy(u[x]).applyMatrix4(g,o),s.normal.toArray(m,_),m[_+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||r;return r=h,n=u.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,d){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!r||p===null||p.length===0||a&&!m)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=a?0:n,x=4*g,_=f.clippingState||null;l.value=_,_=c(p,h,x,d);for(let b=0;b!==x;++b)_[b]=t[b];f.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=g}}}function Lm(i){let e=new WeakMap;function t(r,a){return a===yl?r.mapping=ba:a===xl&&(r.mapping=Fr),r}function n(r){let a=r.target;a.removeEventListener("dispose",n);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===yl||a===xl){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new Eo(s.height);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var hp=[.125,.215,.35,.446,.526,.582],Ls=20,Fu=new vr,dp=new Ct,Ou=null,Bu=0,Vu=0,Hu=!1,Wr=(1+Math.sqrt(5))/2,Aa=1/Wr,pp=[new le(-Wr,Aa,0),new le(Wr,Aa,0),new le(-Aa,0,Wr),new le(Aa,0,Wr),new le(0,Wr,-Aa),new le(0,Wr,Aa),new le(-1,1,-1),new le(1,1,-1),new le(-1,1,1),new le(1,1,1)],Im=new le,Il=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,a={}){let{size:s=256,position:o=Im}=a;Ou=this._renderer.getRenderTarget(),Bu=this._renderer.getActiveCubeFace(),Vu=this._renderer.getActiveMipmapLevel(),Hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ou,Bu,Vu),this._renderer.xr.enabled=Hu,e.scissorTest=!1,kl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ba||e.mapping===Fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ou=this._renderer.getRenderTarget(),Bu=this._renderer.getActiveCubeFace(),Vu=this._renderer.getActiveMipmapLevel(),Hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:Ma,format:Wi,colorSpace:Ir,depthBuffer:!1},r=fp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fp(e,t,n);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],u=s,h=s-4+1+hp.length;for(let d=0;d<h;d++){let p=Math.pow(2,u);l.push(p);let y=1/p;d>s-4?y=hp[d-s+4-1]:d===0&&(y=0),c.push(y);let m=1/(p-2),f=-m,g=1+m,x=[f,f,g,f,g,g,f,f,g,g,f,g],_=6,b=6,P=3,E=2,S=1,T=new Float32Array(P*b*_),v=new Float32Array(E*b*_),A=new Float32Array(S*b*_);for(let w=0;w<_;w++){let I=w%3*2/3-1,N=w>2?0:-1,U=[I,N,0,I+2/3,N,0,I+2/3,N+1,0,I,N,0,I+2/3,N+1,0,I,N+1,0];T.set(U,P*b*w),v.set(x,E*b*w);let V=[w,w,w,w,w,w];A.set(V,S*b*w)}let k=new Nt;k.setAttribute("position",new si(T,P)),k.setAttribute("uv",new si(v,E)),k.setAttribute("faceIndex",new si(A,S)),o.push(k),u>4&&u--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(Ls),u=new le(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:$u(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:yr,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new Bt(this._lodPlanes[0],e);this._renderer.compile(t,Fu)}_sceneToCubeUV(e,t,n,r,a){let s=new ti(90,1,t,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,h=c.toneMapping;c.getClearColor(dp),c.toneMapping=qn,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new as({name:"PMREM.Background",side:Hi,depthWrite:!1,depthTest:!1}),p=new Bt(new Dr,d),y=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,y=!0):(d.color.copy(dp),y=!0);for(let f=0;f<6;f++){let g=f%3;g===0?(s.up.set(0,o[f],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x+l[f],a.y,a.z)):g===1?(s.up.set(0,0,o[f]),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y+l[f],a.z)):(s.up.set(0,o[f],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y,a.z+l[f]));let x=this._cubeSize;kl(r,g*x,f>2?x:0,x,x),c.setRenderTarget(r),y&&c.render(p,s),c.render(e,s)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=h,c.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ba||e.mapping===Fr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mp());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new Bt(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;kl(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(s,Fu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=pp[(r-a-1)%pp.length];this._blur(e,a-1,a,s,o)}t.autoClear=n}_blur(e,t,n,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,r,"latitudinal",a),this._halfBlur(s,e,n,n,r,"longitudinal",a)}_halfBlur(e,t,n,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=new Bt(this._lodPlanes[r],c),h=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,y=a/p,m=isFinite(a)?1+Math.floor(3*y):Ls;m>Ls&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to 20`);let f=[],g=0;for(let b=0;b<Ls;++b){let P=b/y,E=Math.exp(-P*P/2);f.push(E),b===0?g+=E:b<m&&(g+=2*E)}for(let b=0;b<f.length;b++)f[b]=f[b]/g;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=s==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:x}=this;h.dTheta.value=p,h.mipInt.value=x-n;let _=this._sizeLods[r];kl(t,3*_*(r>x-4?r-x+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(u,Fu)}};function fp(i,e,t){let n=new ii(i,e,t);return n.texture.mapping=As,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function kl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function mp(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$u(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:yr,depthTest:!1,depthWrite:!1})}function gp(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$u(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yr,depthTest:!1,depthWrite:!1})}function $u(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function zm(i){let e=new WeakMap,t=null;function n(r){let a=r.target;a.removeEventListener("dispose",n);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===yl||a===xl,o=a===ba||a===Fr;if(s||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new Il(i)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let u=r.image;return s&&u&&u.height>0||o&&u&&(function(h){let d=0,p=6;for(let y=0;y<p;y++)h[y]!==void 0&&d++;return d===p})(u)?(t===null&&(t=new Il(i)),l=s?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",n),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Dm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&da("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Um(i,e,t,n){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let h in c.attributes)e.remove(c.attributes[h]);c.removeEventListener("dispose",s),delete r[c.id];let u=a.get(c);u&&(e.remove(u),a.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],u=l.index,h=l.attributes.position,d=0;if(u!==null){let m=u.array;d=u.version;for(let f=0,g=m.length;f<g;f+=3){let x=m[f+0],_=m[f+1],b=m[f+2];c.push(x,_,_,b,b,x)}}else{if(h===void 0)return;{let m=h.array;d=h.version;for(let f=0,g=m.length/3-1;f<g;f+=3){let x=f+0,_=f+1,b=f+2;c.push(x,_,_,b,b,x)}}}let p=new(Iu(c)?os:ss)(c,1);p.version=d;let y=a.get(l);y&&e.remove(y),a.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],i.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=a.get(l);if(c){let u=l.index;u!==null&&c.version<u.version&&o(l)}else o(l);return a.get(l)}}}function Nm(i,e,t){let n,r,a;function s(o,l,c){c!==0&&(i.drawElementsInstanced(n,l,r,o*a,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,l){i.drawElements(n,l,r,o*a),t.update(l,n,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,o,0,c);let u=0;for(let h=0;h<c;h++)u+=l[h];t.update(u,n,1)},this.renderMultiDrawInstances=function(o,l,c,u){if(c===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let d=0;d<o.length;d++)s(o[d]/a,l[d],u[d]);else{h.multiDrawElementsInstancedWEBGL(n,l,0,r,o,0,u,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*u[p];t.update(d,n,1)}}}function Fm(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Om(i,e,t){let n=new WeakMap,r=new Wt;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=c!==void 0?c.length:0,h=n.get(s);if(h===void 0||h.count!==u){let T=function(){E.dispose(),n.delete(s),s.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let d=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,y=s.morphAttributes.color!==void 0,m=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),y===!0&&(x=3);let _=s.attributes.position.count*x,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let P=new Float32Array(_*b*4*u),E=new fr(P,_,b,u);E.type=un,E.needsUpdate=!0;let S=4*x;for(let v=0;v<u;v++){let A=m[v],k=f[v],w=g[v],I=_*b*4*v;for(let N=0;N<A.count;N++){let U=N*S;d===!0&&(r.fromBufferAttribute(A,N),P[I+U+0]=r.x,P[I+U+1]=r.y,P[I+U+2]=r.z,P[I+U+3]=0),p===!0&&(r.fromBufferAttribute(k,N),P[I+U+4]=r.x,P[I+U+5]=r.y,P[I+U+6]=r.z,P[I+U+7]=0),y===!0&&(r.fromBufferAttribute(w,N),P[I+U+8]=r.x,P[I+U+9]=r.y,P[I+U+10]=r.z,P[I+U+11]=w.itemSize===4?r.w:1)}}h={count:u,texture:E,size:new Je(_,b)},n.set(s,h),s.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let p=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}}}function Bm(i,e,t,n){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=n.render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,i.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,i.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let u=s.skeleton;r.get(u)!==o&&(u.update(),r.set(u,o))}return c},dispose:function(){r=new WeakMap}}}var Dp=new Ii,vp=new Bi(1,1),Up=new fr,Np=new fa,Fp=new ls,yp=[],xp=[],_p=new Float32Array(16),bp=new Float32Array(9),wp=new Float32Array(4);function Ca(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=yp[r];if(a===void 0&&(a=new Float32Array(r),yp[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function pi(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fi(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Dl(i,e){let t=xp[e];t===void 0&&(t=new Int32Array(e),xp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pi(t,e))return;i.uniform2fv(this.addr,e),fi(t,e)}}function Wm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pi(t,e))return;i.uniform3fv(this.addr,e),fi(t,e)}}function qm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pi(t,e))return;i.uniform4fv(this.addr,e),fi(t,e)}}function Xm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pi(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fi(t,e)}else{if(pi(t,n))return;wp.set(n),i.uniformMatrix2fv(this.addr,!1,wp),fi(t,n)}}function jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pi(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fi(t,e)}else{if(pi(t,n))return;bp.set(n),i.uniformMatrix3fv(this.addr,!1,bp),fi(t,n)}}function Ym(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pi(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fi(t,e)}else{if(pi(t,n))return;_p.set(n),i.uniformMatrix4fv(this.addr,!1,_p),fi(t,n)}}function Zm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Km(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pi(t,e))return;i.uniform2iv(this.addr,e),fi(t,e)}}function Jm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pi(t,e))return;i.uniform3iv(this.addr,e),fi(t,e)}}function Qm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pi(t,e))return;i.uniform4iv(this.addr,e),fi(t,e)}}function $m(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pi(t,e))return;i.uniform2uiv(this.addr,e),fi(t,e)}}function e1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pi(t,e))return;i.uniform3uiv(this.addr,e),fi(t,e)}}function t1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pi(t,e))return;i.uniform4uiv(this.addr,e),fi(t,e)}}function i1(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(vp.compareFunction=Yn,a=vp):a=Dp,t.setTexture2D(e||a,r)}function n1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Np,r)}function r1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Fp,r)}function a1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Up,r)}function s1(i,e){i.uniform1fv(this.addr,e)}function o1(i,e){let t=Ca(e,this.size,2);i.uniform2fv(this.addr,t)}function l1(i,e){let t=Ca(e,this.size,3);i.uniform3fv(this.addr,t)}function c1(i,e){let t=Ca(e,this.size,4);i.uniform4fv(this.addr,t)}function u1(i,e){let t=Ca(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function h1(i,e){let t=Ca(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function d1(i,e){let t=Ca(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function p1(i,e){i.uniform1iv(this.addr,e)}function f1(i,e){i.uniform2iv(this.addr,e)}function m1(i,e){i.uniform3iv(this.addr,e)}function g1(i,e){i.uniform4iv(this.addr,e)}function v1(i,e){i.uniform1uiv(this.addr,e)}function y1(i,e){i.uniform2uiv(this.addr,e)}function x1(i,e){i.uniform3uiv(this.addr,e)}function _1(i,e){i.uniform4uiv(this.addr,e)}function b1(i,e,t){let n=this.cache,r=e.length,a=Dl(t,r);pi(n,a)||(i.uniform1iv(this.addr,a),fi(n,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Dp,a[s])}function w1(i,e,t){let n=this.cache,r=e.length,a=Dl(t,r);pi(n,a)||(i.uniform1iv(this.addr,a),fi(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Np,a[s])}function M1(i,e,t){let n=this.cache,r=e.length,a=Dl(t,r);pi(n,a)||(i.uniform1iv(this.addr,a),fi(n,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Fp,a[s])}function S1(i,e,t){let n=this.cache,r=e.length,a=Dl(t,r);pi(n,a)||(i.uniform1iv(this.addr,a),fi(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Up,a[s])}var qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Vm;case 35664:return Hm;case 35665:return Wm;case 35666:return qm;case 35674:return Xm;case 35675:return jm;case 35676:return Ym;case 5124:case 35670:return Zm;case 35667:case 35671:return Km;case 35668:case 35672:return Jm;case 35669:case 35673:return Qm;case 5125:return $m;case 36294:return Gm;case 36295:return e1;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return n1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return a1}})(t.type)}},Xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return s1;case 35664:return o1;case 35665:return l1;case 35666:return c1;case 35674:return u1;case 35675:return h1;case 35676:return d1;case 5124:case 35670:return p1;case 35667:case 35671:return f1;case 35668:case 35672:return m1;case 35669:case 35673:return g1;case 5125:return v1;case 36294:return y1;case 36295:return x1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return b1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return S1}})(t.type)}},ju=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],n)}}},Wu=/(\w+)(\])?(\[|\.)?/g;function Mp(i,e){i.seq.push(e),i.map[e.id]=e}function T1(i,e,t){let n=i.name,r=n.length;for(Wu.lastIndex=0;;){let a=Wu.exec(n),s=Wu.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){Mp(t,c===void 0?new qu(o,i,e):new Xu(o,i,e));break}{let u=t.map[o];u===void 0&&(u=new ju(o),Mp(t,u)),t=u}}}var Ea=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r);T1(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function Sp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var A1=0,Tp=new Et;function Ap(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),u=[],h=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=h;p<d;p++){let y=p+1;u.push(`${y===l?">":" "} ${y}: ${c[p]}`)}return u.join(`
`)})(i.getShaderSource(e),s)}return r}function E1(i,e){let t=(function(n){Ot._getMatrix(Tp,Ot.workingColorSpace,n);let r=`mat3( ${Tp.elements.map(a=>a.toFixed(4))} )`;switch(Ot.getTransfer(n)){case ts:return[r,"LinearTransferOETF"];case Zt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function C1(i,e){let t;switch(e){case Ud:t="Linear";break;case Nd:t="Reinhard";break;case Fd:t="Cineon";break;case Od:t="ACESFilmic";break;case Vd:t="AgX";break;case Hd:t="Neutral";break;case Bd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ll=new le;function R1(){return Ot.getLuminanceCoefficients(Ll),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Ll.x.toFixed(4)}, ${Ll.y.toFixed(4)}, ${Ll.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Is(i){return i!==""}function Ep(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var P1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(i){return i.replace(P1,L1)}var k1=new Map;function L1(i,e){let t=kt[e];if(t===void 0){let n=k1.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Yu(t)}var I1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rp(i){return i.replace(I1,z1)}function z1(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Pp(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function D1(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(k){let w="SHADOWMAP_TYPE_BASIC";return k.shadowMapType===Zc?w="SHADOWMAP_TYPE_PCF":k.shadowMapType===md?w="SHADOWMAP_TYPE_PCF_SOFT":k.shadowMapType===Mn&&(w="SHADOWMAP_TYPE_VSM"),w})(t),c=(function(k){let w="ENVMAP_TYPE_CUBE";if(k.envMap)switch(k.envMapMode){case ba:case Fr:w="ENVMAP_TYPE_CUBE";break;case As:w="ENVMAP_TYPE_CUBE_UV"}return w})(t),u=(function(k){let w="ENVMAP_MODE_REFLECTION";return k.envMap&&k.envMapMode===Fr&&(w="ENVMAP_MODE_REFRACTION"),w})(t),h=(function(k){let w="ENVMAP_BLENDING_NONE";if(k.envMap)switch(k.combine){case Id:w="ENVMAP_BLENDING_MULTIPLY";break;case zd:w="ENVMAP_BLENDING_MIX";break;case Dd:w="ENVMAP_BLENDING_ADD"}return w})(t),d=(function(k){let w=k.envMapCubeUVHeight;if(w===null)return null;let I=Math.log2(w)-2,N=1/w;return{texelWidth:1/(3*Math.max(Math.pow(2,I),112)),texelHeight:N,maxMip:I}})(t),p=(function(k){return[k.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",k.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)})(t),y=(function(k){let w=[];for(let I in k){let N=k[I];N!==!1&&w.push("#define "+I+" "+N)}return w.join(`
`)})(a),m=r.createProgram(),f,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Is).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Is).join(`
`),g.length>0&&(g+=`
`)):(f=[Pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),g=[Pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?kt.tonemapping_pars_fragment:"",t.toneMapping!==qn?C1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,E1("linearToOutputTexel",t.outputColorSpace),R1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Is).join(`
`)),s=Yu(s),s=Ep(s,t),s=Cp(s,t),o=Yu(o),o=Ep(o,t),o=Cp(o,t),s=Rp(s),o=Rp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===zi?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+f+s,b=x+g+o,P=Sp(r,r.VERTEX_SHADER,_),E=Sp(r,r.FRAGMENT_SHADER,b);function S(k){if(i.debug.checkShaderErrors){let w=r.getProgramInfoLog(m)||"",I=r.getShaderInfoLog(P)||"",N=r.getShaderInfoLog(E)||"",U=w.trim(),V=I.trim(),Y=N.trim(),q=!0,X=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,P,E);else{let $=Ap(r,P,"vertex"),ee=Ap(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+U+`
`+$+`
`+ee)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):V!==""&&Y!==""||(X=!1);X&&(k.diagnostics={runnable:q,programLog:U,vertexShader:{log:V,prefix:f},fragmentShader:{log:Y,prefix:g}})}r.deleteShader(P),r.deleteShader(E),T=new Ea(r,m),v=(function(w,I){let N={},U=w.getProgramParameter(I,w.ACTIVE_ATTRIBUTES);for(let V=0;V<U;V++){let Y=w.getActiveAttrib(I,V),q=Y.name,X=1;Y.type===w.FLOAT_MAT2&&(X=2),Y.type===w.FLOAT_MAT3&&(X=3),Y.type===w.FLOAT_MAT4&&(X=4),N[q]={type:Y.type,location:w.getAttribLocation(I,q),locationSize:X}}return N})(r,m)}let T,v;r.attachShader(m,P),r.attachShader(m,E),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m),this.getUniforms=function(){return T===void 0&&S(this),T},this.getAttributes=function(){return v===void 0&&S(this),v};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(m,37297)),A},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=P,this.fragmentShader=E,this}var U1=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ku(e),t.set(e,n)),n}},Ku=class{constructor(e){this.id=U1++,this.code=e,this.usedTimes=0}};function N1(i,e,t,n,r,a,s){let o=new rs,l=new Zu,c=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return c.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,x,_,b){let P=_.fog,E=b.geometry,S=f.isMeshStandardMaterial?_.environment:null,T=(f.isMeshStandardMaterial?t:e).get(f.envMap||S),v=T&&T.mapping===As?T.image.height:null,A=y[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let k=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,w=k!==void 0?k.length:0,I,N,U,V,Y=0;if(E.morphAttributes.position!==void 0&&(Y=1),E.morphAttributes.normal!==void 0&&(Y=2),E.morphAttributes.color!==void 0&&(Y=3),A){let ue=Sn[A];I=ue.vertexShader,N=ue.fragmentShader}else I=f.vertexShader,N=f.fragmentShader,l.update(f),U=l.getVertexShaderID(f),V=l.getFragmentShaderID(f);let q=i.getRenderTarget(),X=i.state.buffers.depth.getReversed(),$=b.isInstancedMesh===!0,ee=b.isBatchedMesh===!0,he=!!f.map,F=!!f.matcap,D=!!T,W=!!f.aoMap,ie=!!f.lightMap,fe=!!f.bumpMap,R=!!f.normalMap,C=!!f.displacementMap,L=!!f.emissiveMap,H=!!f.metalnessMap,M=!!f.roughnessMap,z=f.anisotropy>0,Q=f.clearcoat>0,O=f.dispersion>0,de=f.iridescence>0,te=f.sheen>0,pe=f.transmission>0,we=z&&!!f.anisotropyMap,se=Q&&!!f.clearcoatMap,oe=Q&&!!f.clearcoatNormalMap,ce=Q&&!!f.clearcoatRoughnessMap,Te=de&&!!f.iridescenceMap,_e=de&&!!f.iridescenceThicknessMap,ge=te&&!!f.sheenColorMap,K=te&&!!f.sheenRoughnessMap,me=!!f.specularMap,G=!!f.specularColorMap,Me=!!f.specularIntensityMap,Se=pe&&!!f.transmissionMap,xe=pe&&!!f.thicknessMap,Ce=!!f.gradientMap,Xe=!!f.alphaMap,Ne=f.alphaTest>0,et=!!f.alphaHash,We=!!f.extensions,re=qn;f.toneMapped&&(q!==null&&q.isXRRenderTarget!==!0||(re=i.toneMapping));let ne={shaderID:A,shaderType:f.type,shaderName:f.name,vertexShader:I,fragmentShader:N,defines:f.defines,customVertexShaderID:U,customFragmentShaderID:V,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:ee,batchingColor:ee&&b._colorsTexture!==null,instancing:$,instancingColor:$&&b.instanceColor!==null,instancingMorph:$&&b.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ir,alphaToCoverage:!!f.alphaToCoverage,map:he,matcap:F,envMap:D,envMapMode:D&&T.mapping,envMapCubeUVHeight:v,aoMap:W,lightMap:ie,bumpMap:fe,normalMap:R,displacementMap:d&&C,emissiveMap:L,normalMapObjectSpace:R&&f.normalMapType===Kd,normalMapTangentSpace:R&&f.normalMapType===Zd,metalnessMap:H,roughnessMap:M,anisotropy:z,anisotropyMap:we,clearcoat:Q,clearcoatMap:se,clearcoatNormalMap:oe,clearcoatRoughnessMap:ce,dispersion:O,iridescence:de,iridescenceMap:Te,iridescenceThicknessMap:_e,sheen:te,sheenColorMap:ge,sheenRoughnessMap:K,specularMap:me,specularColorMap:G,specularIntensityMap:Me,transmission:pe,transmissionMap:Se,thicknessMap:xe,gradientMap:Ce,opaque:f.transparent===!1&&f.blending===Ss&&f.alphaToCoverage===!1,alphaMap:Xe,alphaTest:Ne,alphaHash:et,combine:f.combine,mapUv:he&&m(f.map.channel),aoMapUv:W&&m(f.aoMap.channel),lightMapUv:ie&&m(f.lightMap.channel),bumpMapUv:fe&&m(f.bumpMap.channel),normalMapUv:R&&m(f.normalMap.channel),displacementMapUv:C&&m(f.displacementMap.channel),emissiveMapUv:L&&m(f.emissiveMap.channel),metalnessMapUv:H&&m(f.metalnessMap.channel),roughnessMapUv:M&&m(f.roughnessMap.channel),anisotropyMapUv:we&&m(f.anisotropyMap.channel),clearcoatMapUv:se&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:oe&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&m(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:K&&m(f.sheenRoughnessMap.channel),specularMapUv:me&&m(f.specularMap.channel),specularColorMapUv:G&&m(f.specularColorMap.channel),specularIntensityMapUv:Me&&m(f.specularIntensityMap.channel),transmissionMapUv:Se&&m(f.transmissionMap.channel),thicknessMapUv:xe&&m(f.thicknessMap.channel),alphaMapUv:Xe&&m(f.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(R||z),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!E.attributes.uv&&(he||Xe),fog:!!P,useFog:f.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:X,skinning:b.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:Y,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&x.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:he&&f.map.isVideoTexture===!0&&Ot.getTransfer(f.map.colorSpace)===Zt,decodeVideoTextureEmissive:L&&f.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(f.emissiveMap.colorSpace)===Zt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===$t,flipSided:f.side===Hi,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:We&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&f.extensions.multiDraw===!0||ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return ne.vertexUv1s=c.has(1),ne.vertexUv2s=c.has(2),ne.vertexUv3s=c.has(3),c.clear(),ne},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let x in f.defines)g.push(x),g.push(f.defines[x]);return f.isRawShaderMaterial===!1&&((function(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)})(g,f),(function(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)})(g,f),g.push(i.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=y[f.type],x;if(g){let _=Sn[g];x=sp.clone(_.uniforms)}else x=f.uniforms;return x},acquireProgram:function(f,g){let x;for(let _=0,b=u.length;_<b;_++){let P=u[_];if(P.cacheKey===g){x=P,++x.usedTimes;break}}return x===void 0&&(x=new D1(i,g,f,a),u.push(x)),x},releaseProgram:function(f){if(--f.usedTimes===0){let g=u.indexOf(f);u[g]=u[u.length-1],u.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:u,dispose:function(){l.dispose()}}}function F1(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function O1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function kp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lp(){let i=[],e=0,t=[],n=[],r=[];function a(s,o,l,c,u,h){let d=i[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:u,group:h},i[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=u,d.group=h),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(s,o,l,c,u,h){let d=a(s,o,l,c,u,h);l.transmission>0?n.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(s,o,l,c,u,h){let d=a(s,o,l,c,u,h);l.transmission>0?n.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=i.length;s<o;s++){let l=i[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||O1),n.length>1&&n.sort(o||kp),r.length>1&&r.sort(o||kp)}}}function B1(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new Lp,i.set(e,[r])):t>=n.length?(r=new Lp,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function V1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new le,color:new Ct};break;case"SpotLight":t={position:new le,direction:new le,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new le,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new le,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":t={color:new Ct,position:new le,halfWidth:new le,halfHeight:new le}}return i[e.id]=t,t}}}var H1=0;function W1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function q1(i){let e=new V1,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new le);let r=new le,a=new ht,s=new ht;return{setup:function(o){let l=0,c=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let h=0,d=0,p=0,y=0,m=0,f=0,g=0,x=0,_=0,b=0,P=0;o.sort(W1);for(let S=0,T=o.length;S<T;S++){let v=o[S],A=v.color,k=v.intensity,w=v.distance,I=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)l+=A.r*k,c+=A.g*k,u+=A.b*k;else if(v.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(v.sh.coefficients[N],k);P++}else if(v.isDirectionalLight){let N=e.get(v);if(N.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let U=v.shadow,V=t.get(v);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,n.directionalShadow[h]=V,n.directionalShadowMap[h]=I,n.directionalShadowMatrix[h]=v.shadow.matrix,f++}n.directional[h]=N,h++}else if(v.isSpotLight){let N=e.get(v);N.position.setFromMatrixPosition(v.matrixWorld),N.color.copy(A).multiplyScalar(k),N.distance=w,N.coneCos=Math.cos(v.angle),N.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),N.decay=v.decay,n.spot[p]=N;let U=v.shadow;if(v.map&&(n.spotLightMap[_]=v.map,_++,U.updateMatrices(v),v.castShadow&&b++),n.spotLightMatrix[p]=U.matrix,v.castShadow){let V=t.get(v);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,n.spotShadow[p]=V,n.spotShadowMap[p]=I,x++}p++}else if(v.isRectAreaLight){let N=e.get(v);N.color.copy(A).multiplyScalar(k),N.halfWidth.set(.5*v.width,0,0),N.halfHeight.set(0,.5*v.height,0),n.rectArea[y]=N,y++}else if(v.isPointLight){let N=e.get(v);if(N.color.copy(v.color).multiplyScalar(v.intensity),N.distance=v.distance,N.decay=v.decay,v.castShadow){let U=v.shadow,V=t.get(v);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,V.shadowCameraNear=U.camera.near,V.shadowCameraFar=U.camera.far,n.pointShadow[d]=V,n.pointShadowMap[d]=I,n.pointShadowMatrix[d]=v.shadow.matrix,g++}n.point[d]=N,d++}else if(v.isHemisphereLight){let N=e.get(v);N.skyColor.copy(v.color).multiplyScalar(k),N.groundColor.copy(v.groundColor).multiplyScalar(k),n.hemi[m]=N,m++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=u;let E=n.hash;E.directionalLength===h&&E.pointLength===d&&E.spotLength===p&&E.rectAreaLength===y&&E.hemiLength===m&&E.numDirectionalShadows===f&&E.numPointShadows===g&&E.numSpotShadows===x&&E.numSpotMaps===_&&E.numLightProbes===P||(n.directional.length=h,n.spot.length=p,n.rectArea.length=y,n.point.length=d,n.hemi.length=m,n.directionalShadow.length=f,n.directionalShadowMap.length=f,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=f,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=x+_-b,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=P,E.directionalLength=h,E.pointLength=d,E.spotLength=p,E.rectAreaLength=y,E.hemiLength=m,E.numDirectionalShadows=f,E.numPointShadows=g,E.numSpotShadows=x,E.numSpotMaps=_,E.numLightProbes=P,n.version=H1++)},setupView:function(o,l){let c=0,u=0,h=0,d=0,p=0,y=l.matrixWorldInverse;for(let m=0,f=o.length;m<f;m++){let g=o[m];if(g.isDirectionalLight){let x=n.directional[c];x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(y),c++}else if(g.isSpotLight){let x=n.spot[h];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(y),x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(y),h++}else if(g.isRectAreaLight){let x=n.rectArea[d];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(y),s.identity(),a.copy(g.matrixWorld),a.premultiply(y),s.extractRotation(a),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(s),x.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(y),u++}else if(g.isHemisphereLight){let x=n.hemi[p];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(y),p++}}},state:n}}function Ip(i){let e=new q1(i),t=[],n=[],r={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,n.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){n.push(a)}}}function X1(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),a;return r===void 0?(a=new Ip(i),e.set(t,[a])):n>=r.length?(a=new Ip(i),r.push(a)):a=r[n],a},dispose:function(){e=new WeakMap}}}function j1(i,e,t){let n=new ln,r=new Je,a=new Je,s=new Wt,o=new wn({depthPacking:Yd}),l=new Qo,c={},u=t.maxTextureSize,h={[_a]:Hi,[Hi]:_a,[$t]:$t},d=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let y=new Nt;y.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Bt(y,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zc;let g=this.type;function x(E,S){let T=e.update(m);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ii(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(S,null,T,d,m,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(S,null,T,p,m,null)}function _(E,S,T,v){let A=null,k=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(k!==void 0)A=k;else if(A=T.isPointLight===!0?l:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let w=A.uuid,I=S.uuid,N=c[w];N===void 0&&(N={},c[w]=N);let U=N[I];U===void 0&&(U=A.clone(),N[I]=U,S.addEventListener("dispose",P)),A=U}return A.visible=S.visible,A.wireframe=S.wireframe,A.side=v===Mn?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:h[S.side],A.alphaMap=S.alphaMap,A.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,A.map=S.map,A.clipShadows=S.clipShadows,A.clippingPlanes=S.clippingPlanes,A.clipIntersection=S.clipIntersection,A.displacementMap=S.displacementMap,A.displacementScale=S.displacementScale,A.displacementBias=S.displacementBias,A.wireframeLinewidth=S.wireframeLinewidth,A.linewidth=S.linewidth,T.isPointLight===!0&&A.isMeshDistanceMaterial===!0&&(i.properties.get(A).light=T),A}function b(E,S,T,v,A){if(E.visible===!1)return;if(E.layers.test(S.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===Mn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let w=e.update(E),I=E.material;if(Array.isArray(I)){let N=w.groups;for(let U=0,V=N.length;U<V;U++){let Y=N[U],q=I[Y.materialIndex];if(q&&q.visible){let X=_(E,q,v,A);E.onBeforeShadow(i,E,S,T,w,X,Y),i.renderBufferDirect(T,null,w,X,E,Y),E.onAfterShadow(i,E,S,T,w,X,Y)}}}else if(I.visible){let N=_(E,I,v,A);E.onBeforeShadow(i,E,S,T,w,N,null),i.renderBufferDirect(T,null,w,N,E,null),E.onAfterShadow(i,E,S,T,w,N,null)}}let k=E.children;for(let w=0,I=k.length;w<I;w++)b(k[w],S,T,v,A)}function P(E){E.target.removeEventListener("dispose",P);for(let S in c){let T=c[S],v=E.target.uuid;v in T&&(T[v].dispose(),delete T[v])}}this.render=function(E,S,T){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;let v=i.getRenderTarget(),A=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),w=i.state;w.setBlending(yr),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let I=g!==Mn&&this.type===Mn,N=g===Mn&&this.type!==Mn;for(let U=0,V=E.length;U<V;U++){let Y=E[U],q=Y.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let X=q.getFrameExtents();if(r.multiply(X),a.copy(q.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/X.x),r.x=a.x*X.x,q.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/X.y),r.y=a.y*X.y,q.mapSize.y=a.y)),q.map===null||I===!0||N===!0){let ee=this.type!==Mn?{minFilter:bn,magFilter:bn}:{};q.map!==null&&q.map.dispose(),q.map=new ii(r.x,r.y,ee),q.map.texture.name=Y.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let $=q.getViewportCount();for(let ee=0;ee<$;ee++){let he=q.getViewport(ee);s.set(a.x*he.x,a.y*he.y,a.x*he.z,a.y*he.w),w.viewport(s),q.updateMatrices(Y,ee),n=q.getFrustum(),b(S,T,q.camera,Y,this.type)}q.isPointLightShadow!==!0&&this.type===Mn&&x(q,T),q.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(v,A,k)}}var Y1={[hl]:dl,[pl]:gl,[fl]:vl,[Ts]:ml,[dl]:hl,[gl]:pl,[vl]:fl,[ml]:Ts};function Z1(i,e){let t=new function(){let M=!1,z=new Wt,Q=null,O=new Wt(0,0,0,0);return{setMask:function(de){Q===de||M||(i.colorMask(de,de,de,de),Q=de)},setLocked:function(de){M=de},setClear:function(de,te,pe,we,se){se===!0&&(de*=we,te*=we,pe*=we),z.set(de,te,pe,we),O.equals(z)===!1&&(i.clearColor(de,te,pe,we),O.copy(z))},reset:function(){M=!1,Q=null,O.set(-1,0,0,0)}}},n=new function(){let M=!1,z=!1,Q=null,O=null,de=null;return{setReversed:function(te){if(z!==te){let pe=e.get("EXT_clip_control");te?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),z=te;let we=de;de=null,this.setClear(we)}},getReversed:function(){return z},setTest:function(te){te?D(i.DEPTH_TEST):W(i.DEPTH_TEST)},setMask:function(te){Q===te||M||(i.depthMask(te),Q=te)},setFunc:function(te){if(z&&(te=Y1[te]),O!==te){switch(te){case hl:i.depthFunc(i.NEVER);break;case dl:i.depthFunc(i.ALWAYS);break;case pl:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case fl:i.depthFunc(i.EQUAL);break;case ml:i.depthFunc(i.GEQUAL);break;case gl:i.depthFunc(i.GREATER);break;case vl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}O=te}},setLocked:function(te){M=te},setClear:function(te){de!==te&&(z&&(te=1-te),i.clearDepth(te),de=te)},reset:function(){M=!1,Q=null,O=null,de=null,z=!1}}},r=new function(){let M=!1,z=null,Q=null,O=null,de=null,te=null,pe=null,we=null,se=null;return{setTest:function(oe){M||(oe?D(i.STENCIL_TEST):W(i.STENCIL_TEST))},setMask:function(oe){z===oe||M||(i.stencilMask(oe),z=oe)},setFunc:function(oe,ce,Te){Q===oe&&O===ce&&de===Te||(i.stencilFunc(oe,ce,Te),Q=oe,O=ce,de=Te)},setOp:function(oe,ce,Te){te===oe&&pe===ce&&we===Te||(i.stencilOp(oe,ce,Te),te=oe,pe=ce,we=Te)},setLocked:function(oe){M=oe},setClear:function(oe){se!==oe&&(i.clearStencil(oe),se=oe)},reset:function(){M=!1,z=null,Q=null,O=null,de=null,te=null,pe=null,we=null,se=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,u=[],h=null,d=!1,p=null,y=null,m=null,f=null,g=null,x=null,_=null,b=new Ct(0,0,0),P=0,E=!1,S=null,T=null,v=null,A=null,k=null,w=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,N=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(U)[1]),I=N>=1):U.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),I=N>=2);let V=null,Y={},q=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),$=new Wt().fromArray(q),ee=new Wt().fromArray(X);function he(M,z,Q,O){let de=new Uint8Array(4),te=i.createTexture();i.bindTexture(M,te),i.texParameteri(M,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(M,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pe=0;pe<Q;pe++)M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?i.texImage3D(z,0,i.RGBA,1,1,O,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(z+pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return te}let F={};function D(M){o[M]!==!0&&(i.enable(M),o[M]=!0)}function W(M){o[M]!==!1&&(i.disable(M),o[M]=!1)}F[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),F[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),F[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),D(i.DEPTH_TEST),n.setFunc(Ts),C(!1),L(Yc),D(i.CULL_FACE),R(yr);let ie={[xr]:i.FUNC_ADD,[gd]:i.FUNC_SUBTRACT,[vd]:i.FUNC_REVERSE_SUBTRACT};ie[yd]=i.MIN,ie[xd]=i.MAX;let fe={[_d]:i.ZERO,[cl]:i.ONE,[bd]:i.SRC_COLOR,[Md]:i.SRC_ALPHA,[Cd]:i.SRC_ALPHA_SATURATE,[Ad]:i.DST_COLOR,[Sd]:i.DST_ALPHA,[wd]:i.ONE_MINUS_SRC_COLOR,[ul]:i.ONE_MINUS_SRC_ALPHA,[Ed]:i.ONE_MINUS_DST_COLOR,[Td]:i.ONE_MINUS_DST_ALPHA,[Rd]:i.CONSTANT_COLOR,[Pd]:i.ONE_MINUS_CONSTANT_COLOR,[kd]:i.CONSTANT_ALPHA,[Ld]:i.ONE_MINUS_CONSTANT_ALPHA};function R(M,z,Q,O,de,te,pe,we,se,oe){if(M!==yr){if(d===!1&&(D(i.BLEND),d=!0),M===ll)de=de||z,te=te||Q,pe=pe||O,z===y&&de===g||(i.blendEquationSeparate(ie[z],ie[de]),y=z,g=de),Q===m&&O===f&&te===x&&pe===_||(i.blendFuncSeparate(fe[Q],fe[O],fe[te],fe[pe]),m=Q,f=O,x=te,_=pe),we.equals(b)!==!1&&se===P||(i.blendColor(we.r,we.g,we.b,se),b.copy(we),P=se),p=M,E=!1;else if(M!==p||oe!==E){if(y===xr&&g===xr||(i.blendEquation(i.FUNC_ADD),y=xr,g=xr),oe)switch(M){case Ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}m=null,f=null,x=null,_=null,b.set(0,0,0),P=0,p=M,E=oe}}else d===!0&&(W(i.BLEND),d=!1)}function C(M){S!==M&&(M?i.frontFace(i.CW):i.frontFace(i.CCW),S=M)}function L(M){M!==pd?(D(i.CULL_FACE),M!==T&&(M===Yc?i.cullFace(i.BACK):M===fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):W(i.CULL_FACE),T=M}function H(M,z,Q){M?(D(i.POLYGON_OFFSET_FILL),A===z&&k===Q||(i.polygonOffset(z,Q),A=z,k=Q)):W(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:D,disable:W,bindFramebuffer:function(M,z){return l[M]!==z&&(i.bindFramebuffer(M,z),l[M]=z,M===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=z),M===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=z),!0)},drawBuffers:function(M,z){let Q=u,O=!1;if(M){Q=c.get(z),Q===void 0&&(Q=[],c.set(z,Q));let de=M.textures;if(Q.length!==de.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let te=0,pe=de.length;te<pe;te++)Q[te]=i.COLOR_ATTACHMENT0+te;Q.length=de.length,O=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,O=!0);O&&i.drawBuffers(Q)},useProgram:function(M){return h!==M&&(i.useProgram(M),h=M,!0)},setBlending:R,setMaterial:function(M,z){M.side===$t?W(i.CULL_FACE):D(i.CULL_FACE);let Q=M.side===Hi;z&&(Q=!Q),C(Q),M.blending===Ss&&M.transparent===!1?R(yr):R(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),n.setFunc(M.depthFunc),n.setTest(M.depthTest),n.setMask(M.depthWrite),t.setMask(M.colorWrite);let O=M.stencilWrite;r.setTest(O),O&&(r.setMask(M.stencilWriteMask),r.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),r.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),H(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):W(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:C,setCullFace:L,setLineWidth:function(M){M!==v&&(I&&i.lineWidth(M),v=M)},setPolygonOffset:H,setScissorTest:function(M){M?D(i.SCISSOR_TEST):W(i.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=i.TEXTURE0+w-1),V!==M&&(i.activeTexture(M),V=M)},bindTexture:function(M,z,Q){Q===void 0&&(Q=V===null?i.TEXTURE0+w-1:V);let O=Y[Q];O===void 0&&(O={type:void 0,texture:void 0},Y[Q]=O),O.type===M&&O.texture===z||(V!==Q&&(i.activeTexture(Q),V=Q),i.bindTexture(M,z||F[M]),O.type=M,O.texture=z)},unbindTexture:function(){let M=Y[V];M!==void 0&&M.type!==void 0&&(i.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,z){let Q=s.get(z);Q===void 0&&(Q=new WeakMap,s.set(z,Q));let O=Q.get(M);O===void 0&&(O=i.getUniformBlockIndex(z,M.name),Q.set(M,O))},uniformBlockBinding:function(M,z){let Q=s.get(z).get(M);a.get(z)!==Q&&(i.uniformBlockBinding(z,Q,M.__bindingPointIndex),a.set(z,Q))},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){$.equals(M)===!1&&(i.scissor(M.x,M.y,M.z,M.w),$.copy(M))},viewport:function(M){ee.equals(M)===!1&&(i.viewport(M.x,M.y,M.z,M.w),ee.copy(M))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},V=null,Y={},l={},c=new WeakMap,u=[],h=null,d=!1,p=null,y=null,m=null,f=null,g=null,x=null,_=null,b=new Ct(0,0,0),P=0,E=!1,S=null,T=null,v=null,A=null,k=null,$.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function K1(i,e,t,n,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new Je,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(R,C){return p?new OffscreenCanvas(R,C):ns("canvas")}function m(R,C,L){let H=1,M=fe(R);if((M.width>L||M.height>L)&&(H=L/Math.max(M.width,M.height)),H<1){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let z=Math.floor(H*M.width),Q=Math.floor(H*M.height);h===void 0&&(h=y(z,Q));let O=C?y(z,Q):h;return O.width=z,O.height=Q,O.getContext("2d").drawImage(R,0,0,z,Q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+z+"x"+Q+")."),O}return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),R}return R}function f(R){return R.generateMipmaps}function g(R){i.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,C,L,H,M=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let z=C;if(C===i.RED&&(L===i.FLOAT&&(z=i.R32F),L===i.HALF_FLOAT&&(z=i.R16F),L===i.UNSIGNED_BYTE&&(z=i.R8)),C===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(z=i.R8UI),L===i.UNSIGNED_SHORT&&(z=i.R16UI),L===i.UNSIGNED_INT&&(z=i.R32UI),L===i.BYTE&&(z=i.R8I),L===i.SHORT&&(z=i.R16I),L===i.INT&&(z=i.R32I)),C===i.RG&&(L===i.FLOAT&&(z=i.RG32F),L===i.HALF_FLOAT&&(z=i.RG16F),L===i.UNSIGNED_BYTE&&(z=i.RG8)),C===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(z=i.RG8UI),L===i.UNSIGNED_SHORT&&(z=i.RG16UI),L===i.UNSIGNED_INT&&(z=i.RG32UI),L===i.BYTE&&(z=i.RG8I),L===i.SHORT&&(z=i.RG16I),L===i.INT&&(z=i.RG32I)),C===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(z=i.RGB8UI),L===i.UNSIGNED_SHORT&&(z=i.RGB16UI),L===i.UNSIGNED_INT&&(z=i.RGB32UI),L===i.BYTE&&(z=i.RGB8I),L===i.SHORT&&(z=i.RGB16I),L===i.INT&&(z=i.RGB32I)),C===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(z=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(z=i.RGBA16UI),L===i.UNSIGNED_INT&&(z=i.RGBA32UI),L===i.BYTE&&(z=i.RGBA8I),L===i.SHORT&&(z=i.RGBA16I),L===i.INT&&(z=i.RGBA32I)),C===i.RGB&&(L===i.UNSIGNED_INT_5_9_9_9_REV&&(z=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(z=i.R11F_G11F_B10F)),C===i.RGBA){let Q=M?ts:Ot.getTransfer(H);L===i.FLOAT&&(z=i.RGBA32F),L===i.HALF_FLOAT&&(z=i.RGBA16F),L===i.UNSIGNED_BYTE&&(z=Q===Zt?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT_4_4_4_4&&(z=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(z=i.RGB5_A1)}return z!==i.R16F&&z!==i.R32F&&z!==i.RG16F&&z!==i.RG32F&&z!==i.RGBA16F&&z!==i.RGBA32F||e.get("EXT_color_buffer_float"),z}function b(R,C){let L;return R?C===null||C===Ci||C===Sa?L=i.DEPTH24_STENCIL8:C===un?L=i.DEPTH32F_STENCIL8:C===wa&&(L=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ci||C===Sa?L=i.DEPTH_COMPONENT24:C===un?L=i.DEPTH_COMPONENT32F:C===wa&&(L=i.DEPTH_COMPONENT16),L}function P(R,C){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==bn&&R.minFilter!==ei?Math.log2(Math.max(C.width,C.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?C.mipmaps.length:1}function E(R){let C=R.target;C.removeEventListener("dispose",E),(function(L){let H=n.get(L);if(H.__webglInit===void 0)return;let M=L.source,z=d.get(M);if(z){let Q=z[H.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&T(L),Object.keys(z).length===0&&d.delete(M)}n.remove(L)})(C),C.isVideoTexture&&u.delete(C)}function S(R){let C=R.target;C.removeEventListener("dispose",S),(function(L){let H=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(H.__webglFramebuffer[z]))for(let Q=0;Q<H.__webglFramebuffer[z].length;Q++)i.deleteFramebuffer(H.__webglFramebuffer[z][Q]);else i.deleteFramebuffer(H.__webglFramebuffer[z]);H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer[z])}else{if(Array.isArray(H.__webglFramebuffer))for(let z=0;z<H.__webglFramebuffer.length;z++)i.deleteFramebuffer(H.__webglFramebuffer[z]);else i.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&i.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let z=0;z<H.__webglColorRenderbuffer.length;z++)H.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(H.__webglColorRenderbuffer[z]);H.__webglDepthRenderbuffer&&i.deleteRenderbuffer(H.__webglDepthRenderbuffer)}let M=L.textures;for(let z=0,Q=M.length;z<Q;z++){let O=n.get(M[z]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),s.memory.textures--),n.remove(M[z])}n.remove(L)})(C)}function T(R){let C=n.get(R);i.deleteTexture(C.__webglTexture);let L=R.source;delete d.get(L)[C.__cacheKey],s.memory.textures--}let v=0;function A(R,C){let L=n.get(R);if(R.isVideoTexture&&(function(H){let M=s.render.frame;u.get(H)!==M&&(u.set(H,M),H.update())})(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&L.__version!==R.version){let H=R.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(H.complete!==!1)return void Y(L,R,C);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else R.isExternalTexture&&(L.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+C)}let k={[pr]:i.REPEAT,[ha]:i.CLAMP_TO_EDGE,[bo]:i.MIRRORED_REPEAT},w={[bn]:i.NEAREST,[Wd]:i.NEAREST_MIPMAP_NEAREST,[Es]:i.NEAREST_MIPMAP_LINEAR,[ei]:i.LINEAR,[_l]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},I={[Jd]:i.NEVER,[ip]:i.ALWAYS,[Qd]:i.LESS,[Yn]:i.LEQUAL,[$d]:i.EQUAL,[tp]:i.GEQUAL,[Gd]:i.GREATER,[ep]:i.NOTEQUAL};function N(R,C){if(C.type!==un||e.has("OES_texture_float_linear")!==!1||C.magFilter!==ei&&C.magFilter!==_l&&C.magFilter!==Es&&C.magFilter!==Xn&&C.minFilter!==ei&&C.minFilter!==_l&&C.minFilter!==Es&&C.minFilter!==Xn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,k[C.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,k[C.wrapT]),R!==i.TEXTURE_3D&&R!==i.TEXTURE_2D_ARRAY||i.texParameteri(R,i.TEXTURE_WRAP_R,k[C.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,w[C.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,w[C.minFilter]),C.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,I[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===bn||C.minFilter!==Es&&C.minFilter!==Xn||C.type===un&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function U(R,C){let L=!1;R.__webglInit===void 0&&(R.__webglInit=!0,C.addEventListener("dispose",E));let H=C.source,M=d.get(H);M===void 0&&(M={},d.set(H,M));let z=(function(Q){let O=[];return O.push(Q.wrapS),O.push(Q.wrapT),O.push(Q.wrapR||0),O.push(Q.magFilter),O.push(Q.minFilter),O.push(Q.anisotropy),O.push(Q.internalFormat),O.push(Q.format),O.push(Q.type),O.push(Q.generateMipmaps),O.push(Q.premultiplyAlpha),O.push(Q.flipY),O.push(Q.unpackAlignment),O.push(Q.colorSpace),O.join()})(C);if(z!==R.__cacheKey){M[z]===void 0&&(M[z]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,L=!0),M[z].usedTimes++;let Q=M[R.__cacheKey];Q!==void 0&&(M[R.__cacheKey].usedTimes--,Q.usedTimes===0&&T(C)),R.__cacheKey=z,R.__webglTexture=M[z].texture}return L}function V(R,C,L){return Math.floor(Math.floor(R/L)/C)}function Y(R,C,L){let H=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(H=i.TEXTURE_3D);let M=U(R,C),z=C.source;t.bindTexture(H,R.__webglTexture,i.TEXTURE0+L);let Q=n.get(z);if(z.version!==Q.__version||M===!0){t.activeTexture(i.TEXTURE0+L);let O=Ot.getPrimaries(Ot.workingColorSpace),de=C.colorSpace===Or?null:Ot.getPrimaries(C.colorSpace),te=C.colorSpace===Or||O===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let pe=m(C.image,!1,r.maxTextureSize);pe=ie(C,pe);let we=a.convert(C.format,C.colorSpace),se=a.convert(C.type),oe,ce=_(C.internalFormat,we,se,C.colorSpace,C.isVideoTexture);N(H,C);let Te=C.mipmaps,_e=C.isVideoTexture!==!0,ge=Q.__version===void 0||M===!0,K=z.dataReady,me=P(C,pe);if(C.isDepthTexture)ce=b(C.format===Ps,C.type),ge&&(_e?t.texStorage2D(i.TEXTURE_2D,1,ce,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,ce,pe.width,pe.height,0,we,se,null));else if(C.isDataTexture)if(Te.length>0){_e&&ge&&t.texStorage2D(i.TEXTURE_2D,me,ce,Te[0].width,Te[0].height);for(let G=0,Me=Te.length;G<Me;G++)oe=Te[G],_e?K&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,oe.width,oe.height,we,se,oe.data):t.texImage2D(i.TEXTURE_2D,G,ce,oe.width,oe.height,0,we,se,oe.data);C.generateMipmaps=!1}else _e?(ge&&t.texStorage2D(i.TEXTURE_2D,me,ce,pe.width,pe.height),K&&(function(G,Me,Se,xe){let Ce=G.updateRanges;if(Ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me.width,Me.height,Se,xe,Me.data);else{Ce.sort((re,ne)=>re.start-ne.start);let Xe=0;for(let re=1;re<Ce.length;re++){let ne=Ce[Xe],ue=Ce[re],ae=ne.start+ne.count,Ae=V(ue.start,Me.width,4),Ve=V(ne.start,Me.width,4);ue.start<=ae+1&&Ae===Ve&&V(ue.start+ue.count-1,Me.width,4)===Ae?ne.count=Math.max(ne.count,ue.start+ue.count-ne.start):(++Xe,Ce[Xe]=ue)}Ce.length=Xe+1;let Ne=i.getParameter(i.UNPACK_ROW_LENGTH),et=i.getParameter(i.UNPACK_SKIP_PIXELS),We=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,Me.width);for(let re=0,ne=Ce.length;re<ne;re++){let ue=Ce[re],ae=Math.floor(ue.start/4),Ae=Math.ceil(ue.count/4),Ve=ae%Me.width,qe=Math.floor(ae/Me.width),Ge=Ae;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,qe),t.texSubImage2D(i.TEXTURE_2D,0,Ve,qe,Ge,1,Se,xe,Me.data)}G.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ne),i.pixelStorei(i.UNPACK_SKIP_PIXELS,et),i.pixelStorei(i.UNPACK_SKIP_ROWS,We)}})(C,pe,we,se)):t.texImage2D(i.TEXTURE_2D,0,ce,pe.width,pe.height,0,we,se,pe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){_e&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,ce,Te[0].width,Te[0].height,pe.depth);for(let G=0,Me=Te.length;G<Me;G++)if(oe=Te[G],C.format!==Wi)if(we!==null)if(_e){if(K)if(C.layerUpdates.size>0){let Se=Nu(oe.width,oe.height,C.format,C.type);for(let xe of C.layerUpdates){let Ce=oe.data.subarray(xe*Se/oe.data.BYTES_PER_ELEMENT,(xe+1)*Se/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,xe,oe.width,oe.height,1,we,Ce)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,oe.width,oe.height,pe.depth,we,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,ce,oe.width,oe.height,pe.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?K&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,oe.width,oe.height,pe.depth,we,se,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,G,ce,oe.width,oe.height,pe.depth,0,we,se,oe.data)}else{_e&&ge&&t.texStorage2D(i.TEXTURE_2D,me,ce,Te[0].width,Te[0].height);for(let G=0,Me=Te.length;G<Me;G++)oe=Te[G],C.format!==Wi?we!==null?_e?K&&t.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,oe.width,oe.height,we,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,G,ce,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?K&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,oe.width,oe.height,we,se,oe.data):t.texImage2D(i.TEXTURE_2D,G,ce,oe.width,oe.height,0,we,se,oe.data)}else if(C.isDataArrayTexture)if(_e){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,ce,pe.width,pe.height,pe.depth),K)if(C.layerUpdates.size>0){let G=Nu(pe.width,pe.height,C.format,C.type);for(let Me of C.layerUpdates){let Se=pe.data.subarray(Me*G/pe.data.BYTES_PER_ELEMENT,(Me+1)*G/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Me,pe.width,pe.height,1,we,se,Se)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,we,se,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,pe.width,pe.height,pe.depth,0,we,se,pe.data);else if(C.isData3DTexture)_e?(ge&&t.texStorage3D(i.TEXTURE_3D,me,ce,pe.width,pe.height,pe.depth),K&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,we,se,pe.data)):t.texImage3D(i.TEXTURE_3D,0,ce,pe.width,pe.height,pe.depth,0,we,se,pe.data);else if(C.isFramebufferTexture){if(ge)if(_e)t.texStorage2D(i.TEXTURE_2D,me,ce,pe.width,pe.height);else{let G=pe.width,Me=pe.height;for(let Se=0;Se<me;Se++)t.texImage2D(i.TEXTURE_2D,Se,ce,G,Me,0,we,se,null),G>>=1,Me>>=1}}else if(Te.length>0){if(_e&&ge){let G=fe(Te[0]);t.texStorage2D(i.TEXTURE_2D,me,ce,G.width,G.height)}for(let G=0,Me=Te.length;G<Me;G++)oe=Te[G],_e?K&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,we,se,oe):t.texImage2D(i.TEXTURE_2D,G,ce,we,se,oe);C.generateMipmaps=!1}else if(_e){if(ge){let G=fe(pe);t.texStorage2D(i.TEXTURE_2D,me,ce,G.width,G.height)}K&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,se,pe)}else t.texImage2D(i.TEXTURE_2D,0,ce,we,se,pe);f(C)&&g(H),Q.__version=z.version,C.onUpdate&&C.onUpdate(C)}R.__version=C.version}function q(R,C,L,H,M,z){let Q=a.convert(L.format,L.colorSpace),O=a.convert(L.type),de=_(L.internalFormat,Q,O,L.colorSpace),te=n.get(C),pe=n.get(L);if(pe.__renderTarget=C,!te.__hasExternalTextures){let we=Math.max(1,C.width>>z),se=Math.max(1,C.height>>z);M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?t.texImage3D(M,z,de,we,se,C.depth,0,Q,O,null):t.texImage2D(M,z,de,we,se,0,Q,O,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),W(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,M,pe.__webglTexture,0,D(C)):(M===i.TEXTURE_2D||M>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,M,pe.__webglTexture,z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function X(R,C,L){if(i.bindRenderbuffer(i.RENDERBUFFER,R),C.depthBuffer){let H=C.depthTexture,M=H&&H.isDepthTexture?H.type:null,z=b(C.stencilBuffer,M),Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=D(C);W(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O,z,C.width,C.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,O,z,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,z,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,R)}else{let H=C.textures;for(let M=0;M<H.length;M++){let z=H[M],Q=a.convert(z.format,z.colorSpace),O=a.convert(z.type),de=_(z.internalFormat,Q,O,z.colorSpace),te=D(C);L&&W(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,de,C.width,C.height):W(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,de,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,de,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $(R,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!C.depthTexture||!C.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let L=n.get(C.depthTexture);L.__renderTarget=C,L.__webglTexture&&C.depthTexture.image.width===C.width&&C.depthTexture.image.height===C.height||(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),A(C.depthTexture,0);let H=L.__webglTexture,M=D(C);if(C.depthTexture.format===Rs)W(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,H,0,M):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,H,0);else{if(C.depthTexture.format!==Ps)throw new Error("Unknown depthTexture format");W(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,H,0,M):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,H,0)}}function ee(R){let C=n.get(R),L=R.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==R.depthTexture){let H=R.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),H){let M=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,H.removeEventListener("dispose",M)};H.addEventListener("dispose",M),C.__depthDisposeCallback=M}C.__boundDepthTexture=H}if(R.depthTexture&&!C.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let H=R.texture.mipmaps;H&&H.length>0?$(C.__webglFramebuffer[0],R):$(C.__webglFramebuffer,R)}else if(L){C.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[H]),C.__webglDepthbuffer[H]===void 0)C.__webglDepthbuffer[H]=i.createRenderbuffer(),X(C.__webglDepthbuffer[H],R,!1);else{let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=C.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,M,i.RENDERBUFFER,z)}}else{let H=R.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),X(C.__webglDepthbuffer,R,!1);else{let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,M,i.RENDERBUFFER,z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}let he=[],F=[];function D(R){return Math.min(r.maxSamples,R.samples)}function W(R){let C=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ie(R,C){let L=R.colorSpace,H=R.format,M=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||L!==Ir&&L!==Or&&(Ot.getTransfer(L)===Zt?H===Wi&&M===jn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),C}function fe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=function(){let R=v;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),v+=1,R},this.resetTextureUnits=function(){v=0},this.setTexture2D=A,this.setTexture2DArray=function(R,C){let L=n.get(R);R.isRenderTargetTexture===!1&&R.version>0&&L.__version!==R.version?Y(L,R,C):t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+C)},this.setTexture3D=function(R,C){let L=n.get(R);R.isRenderTargetTexture===!1&&R.version>0&&L.__version!==R.version?Y(L,R,C):t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+C)},this.setTextureCube=function(R,C){let L=n.get(R);R.version>0&&L.__version!==R.version?(function(H,M,z){if(M.image.length!==6)return;let Q=U(H,M),O=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+z);let de=n.get(O);if(O.version!==de.__version||Q===!0){t.activeTexture(i.TEXTURE0+z);let te=Ot.getPrimaries(Ot.workingColorSpace),pe=M.colorSpace===Or?null:Ot.getPrimaries(M.colorSpace),we=M.colorSpace===Or||te===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let se=M.isCompressedTexture||M.image[0].isCompressedTexture,oe=M.image[0]&&M.image[0].isDataTexture,ce=[];for(let Ce=0;Ce<6;Ce++)ce[Ce]=se||oe?oe?M.image[Ce].image:M.image[Ce]:m(M.image[Ce],!0,r.maxCubemapSize),ce[Ce]=ie(M,ce[Ce]);let Te=ce[0],_e=a.convert(M.format,M.colorSpace),ge=a.convert(M.type),K=_(M.internalFormat,_e,ge,M.colorSpace),me=M.isVideoTexture!==!0,G=de.__version===void 0||Q===!0,Me=O.dataReady,Se,xe=P(M,Te);if(N(i.TEXTURE_CUBE_MAP,M),se){me&&G&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,K,Te.width,Te.height);for(let Ce=0;Ce<6;Ce++){Se=ce[Ce].mipmaps;for(let Xe=0;Xe<Se.length;Xe++){let Ne=Se[Xe];M.format!==Wi?_e!==null?me?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Xe,0,0,Ne.width,Ne.height,_e,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Xe,K,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Xe,0,0,Ne.width,Ne.height,_e,ge,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Xe,K,Ne.width,Ne.height,0,_e,ge,Ne.data)}}}else{if(Se=M.mipmaps,me&&G){Se.length>0&&xe++;let Ce=fe(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,K,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(oe){me?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ce[Ce].width,ce[Ce].height,_e,ge,ce[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,K,ce[Ce].width,ce[Ce].height,0,_e,ge,ce[Ce].data);for(let Xe=0;Xe<Se.length;Xe++){let Ne=Se[Xe].image[Ce].image;me?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Xe+1,0,0,Ne.width,Ne.height,_e,ge,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Xe+1,K,Ne.width,Ne.height,0,_e,ge,Ne.data)}}else{me?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,_e,ge,ce[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,K,_e,ge,ce[Ce]);for(let Xe=0;Xe<Se.length;Xe++){let Ne=Se[Xe];me?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Xe+1,0,0,_e,ge,Ne.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Xe+1,K,_e,ge,Ne.image[Ce])}}}f(M)&&g(i.TEXTURE_CUBE_MAP),de.__version=O.version,M.onUpdate&&M.onUpdate(M)}H.__version=M.version})(L,R,C):t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+C)},this.rebindTextures=function(R,C,L){let H=n.get(R);C!==void 0&&q(H.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&ee(R)},this.setupRenderTarget=function(R){let C=R.texture,L=n.get(R),H=n.get(C);R.addEventListener("dispose",S);let M=R.textures,z=R.isWebGLCubeRenderTarget===!0,Q=M.length>1;if(Q||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=C.version,s.memory.textures++),z){L.__webglFramebuffer=[];for(let O=0;O<6;O++)if(C.mipmaps&&C.mipmaps.length>0){L.__webglFramebuffer[O]=[];for(let de=0;de<C.mipmaps.length;de++)L.__webglFramebuffer[O][de]=i.createFramebuffer()}else L.__webglFramebuffer[O]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){L.__webglFramebuffer=[];for(let O=0;O<C.mipmaps.length;O++)L.__webglFramebuffer[O]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(Q)for(let O=0,de=M.length;O<de;O++){let te=n.get(M[O]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),s.memory.textures++)}if(R.samples>0&&W(R)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let O=0;O<M.length;O++){let de=M[O];L.__webglColorRenderbuffer[O]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[O]);let te=a.convert(de.format,de.colorSpace),pe=a.convert(de.type),we=_(de.internalFormat,te,pe,de.colorSpace,R.isXRRenderTarget===!0),se=D(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,we,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,L.__webglColorRenderbuffer[O])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),X(L.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(z){t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),N(i.TEXTURE_CUBE_MAP,C);for(let O=0;O<6;O++)if(C.mipmaps&&C.mipmaps.length>0)for(let de=0;de<C.mipmaps.length;de++)q(L.__webglFramebuffer[O][de],R,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,de);else q(L.__webglFramebuffer[O],R,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);f(C)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Q){for(let O=0,de=M.length;O<de;O++){let te=M[O],pe=n.get(te),we=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(we=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,pe.__webglTexture),N(we,te),q(L.__webglFramebuffer,R,te,i.COLOR_ATTACHMENT0+O,we,0),f(te)&&g(we)}t.unbindTexture()}else{let O=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(O=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,H.__webglTexture),N(O,C),C.mipmaps&&C.mipmaps.length>0)for(let de=0;de<C.mipmaps.length;de++)q(L.__webglFramebuffer[de],R,C,i.COLOR_ATTACHMENT0,O,de);else q(L.__webglFramebuffer,R,C,i.COLOR_ATTACHMENT0,O,0);f(C)&&g(O),t.unbindTexture()}R.depthBuffer&&ee(R)},this.updateRenderTargetMipmap=function(R){let C=R.textures;for(let L=0,H=C.length;L<H;L++){let M=C[L];if(f(M)){let z=x(R),Q=n.get(M).__webglTexture;t.bindTexture(z,Q),g(z),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(R){if(R.samples>0){if(W(R)===!1){let C=R.textures,L=R.width,H=R.height,M=i.COLOR_BUFFER_BIT,z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=n.get(R),O=C.length>1;if(O)for(let te=0;te<C.length;te++)t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer);let de=R.texture.mipmaps;de&&de.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let te=0;te<C.length;te++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(M|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(M|=i.STENCIL_BUFFER_BIT)),O){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Q.__webglColorRenderbuffer[te]);let pe=n.get(C[te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,L,H,0,0,L,H,M,i.NEAREST),l===!0&&(he.length=0,F.length=0,he.push(i.COLOR_ATTACHMENT0+te),R.depthBuffer&&R.resolveDepthBuffer===!1&&(he.push(z),F.push(z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),O)for(let te=0;te<C.length;te++){t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,Q.__webglColorRenderbuffer[te]);let pe=n.get(C[te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let C=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}},this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=q,this.useMultisampledRTT=W}function J1(i,e){return{convert:function(t,n=Or){let r,a=Ot.getTransfer(n);if(t===jn)return i.UNSIGNED_BYTE;if(t===wl)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Ml)return i.UNSIGNED_SHORT_5_5_5_1;if(t===tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===iu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===Gc)return i.BYTE;if(t===eu)return i.SHORT;if(t===wa)return i.UNSIGNED_SHORT;if(t===bl)return i.INT;if(t===Ci)return i.UNSIGNED_INT;if(t===un)return i.FLOAT;if(t===Ma)return i.HALF_FLOAT;if(t===qd)return i.ALPHA;if(t===Xd)return i.RGB;if(t===Wi)return i.RGBA;if(t===Rs)return i.DEPTH_COMPONENT;if(t===Ps)return i.DEPTH_STENCIL;if(t===Sl)return i.RED;if(t===Tl)return i.RED_INTEGER;if(t===jd)return i.RG;if(t===nu)return i.RG_INTEGER;if(t===ru)return i.RGBA_INTEGER;if(t===Al||t===El||t===Cl||t===Rl)if(a===Zt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Al)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Al)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===El)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Cl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Rl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===au||t===su||t===ou||t===lu){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===au)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===su)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===ou)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===lu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===cu||t===uu||t===hu){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===cu||t===uu)return a===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===hu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===du||t===pu||t===fu||t===mu||t===gu||t===vu||t===yu||t===xu||t===_u||t===bu||t===wu||t===Mu||t===Su||t===Tu){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===du)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===pu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===fu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===mu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===gu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===vu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===yu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===xu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===_u)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===bu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===wu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Mu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Su)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Tu)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Au||t===Eu||t===Cu){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Au)return a===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Eu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Cu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Ru||t===Pu||t===ku||t===Lu){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Ru)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Pu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===ku)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Lu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Sa?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new us(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jt({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends Bn{constructor(e,t){super();let n=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,y=null,m=typeof XRWebGLBinding<"u",f=new Ju,g={},x=t.getContextAttributes(),_=null,b=null,P=[],E=[],S=new Je,T=null,v=new ti;v.viewport=new Wt;let A=new ti;A.viewport=new Wt;let k=[v,A],w=new ol,I=null,N=null;function U(F){let D=E.indexOf(F.inputSource);if(D===-1)return;let W=P[D];W!==void 0&&(W.update(F.inputSource,F.frame,c||s),W.dispatchEvent({type:F.type,data:F.inputSource}))}function V(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",Y);for(let F=0;F<P.length;F++){let D=E[F];D!==null&&(E[F]=null,P[F].disconnect(D))}I=null,N=null,f.reset();for(let F in g)delete g[F];e.setRenderTarget(_),p=null,d=null,h=null,r=null,b=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}function Y(F){for(let D=0;D<F.removed.length;D++){let W=F.removed[D],ie=E.indexOf(W);ie>=0&&(E[ie]=null,P[ie].disconnect(W))}for(let D=0;D<F.added.length;D++){let W=F.added[D],ie=E.indexOf(W);if(ie===-1){for(let R=0;R<P.length;R++){if(R>=E.length){E.push(W),ie=R;break}if(E[R]===null){E[R]=W,ie=R;break}}if(ie===-1)break}let fe=P[ie];fe&&fe.connect(W)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let D=P[F];return D===void 0&&(D=new ga,P[F]=D),D.getTargetRaySpace()},this.getControllerGrip=function(F){let D=P[F];return D===void 0&&(D=new ga,P[F]=D),D.getGripSpace()},this.getHand=function(F){let D=P[F];return D===void 0&&(D=new ga,P[F]=D),D.getHandSpace()},this.setFramebufferScaleFactor=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(F){if(r=F,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",V),r.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(S),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let D=null,W=null,ie=null;x.depth&&(ie=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,D=x.stencil?Ps:Rs,W=x.stencil?Sa:Ci);let fe={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:a};h=this.getBinding(),d=h.createProjectionLayer(fe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new ii(d.textureWidth,d.textureHeight,{format:Wi,type:jn,depthTexture:new Bi(d.textureWidth,d.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let D={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,D),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new ii(p.framebufferWidth,p.framebufferHeight,{format:Wi,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),he.setContext(r),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let q=new le,X=new le;function $(F,D){D===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(D.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(r===null)return;let D=F.near,W=F.far;f.texture!==null&&(f.depthNear>0&&(D=f.depthNear),f.depthFar>0&&(W=f.depthFar)),w.near=A.near=v.near=D,w.far=A.far=v.far=W,I===w.near&&N===w.far||(r.updateRenderState({depthNear:w.near,depthFar:w.far}),I=w.near,N=w.far),w.layers.mask=6|F.layers.mask,v.layers.mask=3&w.layers.mask,A.layers.mask=5&w.layers.mask;let ie=F.parent,fe=w.cameras;$(w,ie);for(let R=0;R<fe.length;R++)$(fe[R],ie);fe.length===2?(function(R,C,L){q.setFromMatrixPosition(C.matrixWorld),X.setFromMatrixPosition(L.matrixWorld);let H=q.distanceTo(X),M=C.projectionMatrix.elements,z=L.projectionMatrix.elements,Q=M[14]/(M[10]-1),O=M[14]/(M[10]+1),de=(M[9]+1)/M[5],te=(M[9]-1)/M[5],pe=(M[8]-1)/M[0],we=(z[8]+1)/z[0],se=Q*pe,oe=Q*we,ce=H/(-pe+we),Te=ce*-pe;if(C.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(Te),R.translateZ(ce),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),M[10]===-1)R.projectionMatrix.copy(C.projectionMatrix),R.projectionMatrixInverse.copy(C.projectionMatrixInverse);else{let _e=Q+ce,ge=O+ce,K=se-Te,me=oe+(H-Te),G=de*O/ge*_e,Me=te*O/ge*_e;R.projectionMatrix.makePerspective(K,me,G,Me,_e,ge),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}})(w,v,A):w.projectionMatrix.copy(v.projectionMatrix),(function(R,C,L){L===null?R.matrix.copy(C.matrixWorld):(R.matrix.copy(L.matrixWorld),R.matrix.invert(),R.matrix.multiply(C.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(C.projectionMatrix),R.projectionMatrixInverse.copy(C.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=2*Mo*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)})(F,w,ie)},this.getCamera=function(){return w},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(F){l=F,d!==null&&(d.fixedFoveation=F),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=F)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(w)},this.getCameraTexture=function(F){return g[F]};let ee=null,he=new zp;he.setAnimationLoop(function(F,D){if(u=D.getViewerPose(c||s),y=D,u!==null){let W=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let ie=!1;W.length!==w.cameras.length&&(w.cameras.length=0,ie=!0);for(let R=0;R<W.length;R++){let C=W[R],L=null;if(p!==null)L=p.getViewport(C);else{let M=h.getViewSubImage(d,C);L=M.viewport,R===0&&(e.setRenderTargetTextures(b,M.colorTexture,M.depthStencilTexture),e.setRenderTarget(b))}let H=k[R];H===void 0&&(H=new ti,H.layers.enable(R),H.viewport=new Wt,k[R]=H),H.matrix.fromArray(C.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(C.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(L.x,L.y,L.width,L.height),R===0&&(w.matrix.copy(H.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ie===!0&&w.cameras.push(H)}let fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){h=n.getBinding();let R=h.getDepthInformation(W[0]);R&&R.isValid&&R.texture&&f.init(R,r.renderState)}if(fe&&fe.includes("camera-access")&&m){e.state.unbindTexture(),h=n.getBinding();for(let R=0;R<W.length;R++){let C=W[R].camera;if(C){let L=g[C];L||(L=new us,g[C]=L);let H=h.getCameraImage(C);L.sourceTexture=H}}}}for(let W=0;W<P.length;W++){let ie=E[W],fe=P[W];ie!==null&&fe!==void 0&&fe.update(ie,D,c||s)}ee&&ee(F,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),y=null}),this.setAnimationLoop=function(F){ee=F},this.dispose=function(){}}},Hr=new qt,Q1=new ht;function $1(i,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function n(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Hi&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Hi&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,Hr.copy(l),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),r.envMapRotation.value.setFromMatrix4(Q1.makeRotationFromEuler(Hr)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,zu(i)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?n(r,a):a.isMeshToonMaterial?(n(r,a),(function(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)})(r,a)):a.isMeshPhongMaterial?(n(r,a),(function(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(n(r,a),(function(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,c.roughnessMapTransform)),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,u,h){c.ior.value=u.ior,u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Hi&&c.clearcoatNormalScale.value.negate())),u.dispersion>0&&(c.dispersion.value=u.dispersion),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=h.texture,c.transmissionSamplerSize.value.set(h.width,h.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(n(r,a),(function(c,u){u.matcap&&(c.matcap.value=u.matcap)})(r,a)):a.isMeshDepthMaterial?n(r,a):a.isMeshDistanceMaterial?(n(r,a),(function(c,u){let h=e.get(u).light;c.referencePosition.value.setFromMatrixPosition(h.matrixWorld),c.nearDistance.value=h.shadow.camera.near,c.farDistance.value=h.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?n(r,a):a.isLineBasicMaterial?((function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale})(r,a)):a.isPointsMaterial?(function(c,u,h,d){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*h,c.scale.value=.5*d,u.map&&(c.map.value=u.map,t(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function G1(i,e,t,n){let r={},a={},s=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(h,d,p,y){let m=h.value,f=d+"_"+p;if(y[f]===void 0)return y[f]=typeof m=="number"||typeof m=="boolean"?m:m.clone(),!0;{let g=y[f];if(typeof m=="number"||typeof m=="boolean"){if(g!==m)return y[f]=m,!0}else if(g.equals(m)===!1)return g.copy(m),!0}return!1}function c(h){let d={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(d.boundary=4,d.storage=4):h.isVector2?(d.boundary=8,d.storage=8):h.isVector3||h.isColor?(d.boundary=16,d.storage=12):h.isVector4?(d.boundary=16,d.storage=16):h.isMatrix3?(d.boundary=48,d.storage=48):h.isMatrix4?(d.boundary=64,d.storage=64):h.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",h),d}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=s.indexOf(d.__bindingPointIndex);s.splice(p,1),i.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(h,d){let p=d.program;n.uniformBlockBinding(h,p)},update:function(h,d){let p=r[h.id];p===void 0&&((function(f){let g=f.uniforms,x=0,_=16;for(let P=0,E=g.length;P<E;P++){let S=Array.isArray(g[P])?g[P]:[g[P]];for(let T=0,v=S.length;T<v;T++){let A=S[T],k=Array.isArray(A.value)?A.value:[A.value];for(let w=0,I=k.length;w<I;w++){let N=c(k[w]),U=x%_,V=U%N.boundary,Y=U+V;x+=V,Y!==0&&_-Y<N.storage&&(x+=_-Y),A.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=x,x+=N.storage}}}let b=x%_;b>0&&(x+=_-b),f.__size=x,f.__cache={}})(h),p=(function(f){let g=(function(){for(let P=0;P<o;P++)if(s.indexOf(P)===-1)return s.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let x=i.createBuffer(),_=f.__size,b=f.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,_,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,x),x})(h),r[h.id]=p,h.addEventListener("dispose",u));let y=d.program;n.updateUBOMapping(h,y);let m=e.render.frame;a[h.id]!==m&&((function(f){let g=r[f.id],x=f.uniforms,_=f.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let b=0,P=x.length;b<P;b++){let E=Array.isArray(x[b])?x[b]:[x[b]];for(let S=0,T=E.length;S<T;S++){let v=E[S];if(l(v,b,S,_)===!0){let A=v.__offset,k=Array.isArray(v.value)?v.value:[v.value],w=0;for(let I=0;I<k.length;I++){let N=k[I],U=c(N);typeof N=="number"||typeof N=="boolean"?(v.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,A+w,v.__data)):N.isMatrix3?(v.__data[0]=N.elements[0],v.__data[1]=N.elements[1],v.__data[2]=N.elements[2],v.__data[3]=0,v.__data[4]=N.elements[3],v.__data[5]=N.elements[4],v.__data[6]=N.elements[5],v.__data[7]=0,v.__data[8]=N.elements[6],v.__data[9]=N.elements[7],v.__data[10]=N.elements[8],v.__data[11]=0):(N.toArray(v.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,A,v.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(h),a[h.id]=m)},dispose:function(){for(let h in r)i.deleteBuffer(r[h]);s=[],r={},a={}}}}var zl=class{constructor(e={}){let{canvas:t=np(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=s;let y=new Uint32Array(4),m=new Int32Array(4),f=null,g=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,P=!1;this._outputColorSpace=Fi;let E=0,S=0,T=null,v=-1,A=null,k=new Wt,w=new Wt,I=null,N=new Ct(0),U=0,V=t.width,Y=t.height,q=1,X=null,$=null,ee=new Wt(0,0,V,Y),he=new Wt(0,0,V,Y),F=!1,D=new ln,W=!1,ie=!1,fe=new ht,R=new le,C=new Wt,L={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},H=!1;function M(){return T===null?q:1}let z,Q,O,de,te,pe,we,se,oe,ce,Te,_e,ge,K,me,G,Me,Se,xe,Ce,Xe,Ne,et,We,re=n;function ne(J,be){return t.getContext(J,be)}try{let J={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",qe,!1),re===null){let be="webgl2";if(re=ne(be,J),re===null)throw ne(be)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(J){throw console.error("THREE.WebGLRenderer: "+J.message),J}function ue(){z=new Dm(re),z.init(),Ne=new J1(re,z),Q=new Pm(re,z,e,Ne),O=new Z1(re,z),Q.reversedDepthBuffer&&d&&O.buffers.depth.setReversed(!0),de=new Fm(re),te=new F1,pe=new K1(re,z,O,te,Q,Ne,de),we=new Lm(b),se=new zm(b),oe=new Tm(re),et=new Cm(re,oe),ce=new Um(re,oe,de,et),Te=new Bm(re,ce,oe,de),xe=new Om(re,Q,pe),G=new km(te),_e=new N1(b,we,se,z,Q,et,G),ge=new $1(b,te),K=new B1,me=new X1(z),Se=new Em(b,we,se,O,Te,p,l),Me=new j1(b,Te,Q),We=new G1(re,de,Q,O),Ce=new Rm(re,z,de),Xe=new Nm(re,z,de),de.programs=_e.programs,b.capabilities=Q,b.extensions=z,b.properties=te,b.renderLists=K,b.shadowMap=Me,b.state=O,b.info=de}ue();let ae=new Qu(b,re);function Ae(J){J.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Ve(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let J=de.autoReset,be=Me.enabled,Re=Me.autoUpdate,ke=Me.needsUpdate,Ee=Me.type;ue(),de.autoReset=J,Me.enabled=be,Me.autoUpdate=Re,Me.needsUpdate=ke,Me.type=Ee}function qe(J){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",J.statusMessage)}function Ge(J){let be=J.target;be.removeEventListener("dispose",Ge),(function(Re){(function(ke){let Ee=te.get(ke).programs;Ee!==void 0&&(Ee.forEach(function(He){_e.releaseProgram(He)}),ke.isShaderMaterial&&_e.releaseShaderCache(ke))})(Re),te.remove(Re)})(be)}function Ze(J,be,Re){J.transparent===!0&&J.side===$t&&J.forceSinglePass===!1?(J.side=Hi,J.needsUpdate=!0,De(J,be,Re),J.side=_a,J.needsUpdate=!0,De(J,be,Re),J.side=$t):De(J,be,Re)}this.xr=ae,this.getContext=function(){return re},this.getContextAttributes=function(){return re.getContextAttributes()},this.forceContextLoss=function(){let J=z.get("WEBGL_lose_context");J&&J.loseContext()},this.forceContextRestore=function(){let J=z.get("WEBGL_lose_context");J&&J.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(J){J!==void 0&&(q=J,this.setSize(V,Y,!1))},this.getSize=function(J){return J.set(V,Y)},this.setSize=function(J,be,Re=!0){ae.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(V=J,Y=be,t.width=Math.floor(J*q),t.height=Math.floor(be*q),Re===!0&&(t.style.width=J+"px",t.style.height=be+"px"),this.setViewport(0,0,J,be))},this.getDrawingBufferSize=function(J){return J.set(V*q,Y*q).floor()},this.setDrawingBufferSize=function(J,be,Re){V=J,Y=be,q=Re,t.width=Math.floor(J*Re),t.height=Math.floor(be*Re),this.setViewport(0,0,J,be)},this.getCurrentViewport=function(J){return J.copy(k)},this.getViewport=function(J){return J.copy(ee)},this.setViewport=function(J,be,Re,ke){J.isVector4?ee.set(J.x,J.y,J.z,J.w):ee.set(J,be,Re,ke),O.viewport(k.copy(ee).multiplyScalar(q).round())},this.getScissor=function(J){return J.copy(he)},this.setScissor=function(J,be,Re,ke){J.isVector4?he.set(J.x,J.y,J.z,J.w):he.set(J,be,Re,ke),O.scissor(w.copy(he).multiplyScalar(q).round())},this.getScissorTest=function(){return F},this.setScissorTest=function(J){O.setScissorTest(F=J)},this.setOpaqueSort=function(J){X=J},this.setTransparentSort=function(J){$=J},this.getClearColor=function(J){return J.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(J=!0,be=!0,Re=!0){let ke=0;if(J){let Ee=!1;if(T!==null){let He=T.texture.format;Ee=He===ru||He===nu||He===Tl}if(Ee){let He=T.texture.type,nt=He===jn||He===Ci||He===wa||He===Sa||He===wl||He===Ml,ot=Se.getClearColor(),lt=Se.getClearAlpha(),ve=ot.r,ye=ot.g,Ue=ot.b;nt?(y[0]=ve,y[1]=ye,y[2]=Ue,y[3]=lt,re.clearBufferuiv(re.COLOR,0,y)):(m[0]=ve,m[1]=ye,m[2]=Ue,m[3]=lt,re.clearBufferiv(re.COLOR,0,m))}else ke|=re.COLOR_BUFFER_BIT}be&&(ke|=re.DEPTH_BUFFER_BIT),Re&&(ke|=re.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re.clear(ke)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),Se.dispose(),K.dispose(),me.dispose(),te.dispose(),we.dispose(),se.dispose(),Te.dispose(),et.dispose(),We.dispose(),_e.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",je),ae.removeEventListener("sessionend",tt),rt.stop()},this.renderBufferDirect=function(J,be,Re,ke,Ee,He){be===null&&(be=L);let nt=Ee.isMesh&&Ee.matrixWorld.determinant()<0,ot=(function(_t,Ut,Pt,gt,vt){Ut.isScene!==!0&&(Ut=L),pe.resetTextureUnits();let di=Ut.fog,mn=gt.isMeshStandardMaterial?Ut.environment:null,gn=T===null?b.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ir,Pi=(gt.isMeshStandardMaterial?se:we).get(gt.envMap||mn),ki=gt.vertexColors===!0&&!!Pt.attributes.color&&Pt.attributes.color.itemSize===4,nr=!!Pt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),en=!!Pt.morphAttributes.position,kn=!!Pt.morphAttributes.normal,Qr=!!Pt.morphAttributes.color,Fh=qn;gt.toneMapped&&(T!==null&&T.isXRRenderTarget!==!0||(Fh=b.toneMapping));let Oh=Pt.morphAttributes.position||Pt.morphAttributes.normal||Pt.morphAttributes.color,N0=Oh!==void 0?Oh.length:0,Dt=te.get(gt),F0=g.state.lights;if(W===!0&&(ie===!0||_t!==A)){let Zi=_t===A&&gt.id===v;G.setState(gt,_t,Zi)}let tn=!1;gt.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==F0.state.version||Dt.outputColorSpace!==gn||vt.isBatchedMesh&&Dt.batching===!1?tn=!0:vt.isBatchedMesh||Dt.batching!==!0?vt.isBatchedMesh&&Dt.batchingColor===!0&&vt.colorTexture===null||vt.isBatchedMesh&&Dt.batchingColor===!1&&vt.colorTexture!==null||vt.isInstancedMesh&&Dt.instancing===!1?tn=!0:vt.isInstancedMesh||Dt.instancing!==!0?vt.isSkinnedMesh&&Dt.skinning===!1?tn=!0:vt.isSkinnedMesh||Dt.skinning!==!0?vt.isInstancedMesh&&Dt.instancingColor===!0&&vt.instanceColor===null||vt.isInstancedMesh&&Dt.instancingColor===!1&&vt.instanceColor!==null||vt.isInstancedMesh&&Dt.instancingMorph===!0&&vt.morphTexture===null||vt.isInstancedMesh&&Dt.instancingMorph===!1&&vt.morphTexture!==null||Dt.envMap!==Pi||gt.fog===!0&&Dt.fog!==di?tn=!0:Dt.numClippingPlanes===void 0||Dt.numClippingPlanes===G.numPlanes&&Dt.numIntersection===G.numIntersection?(Dt.vertexAlphas!==ki||Dt.vertexTangents!==nr||Dt.morphTargets!==en||Dt.morphNormals!==kn||Dt.morphColors!==Qr||Dt.toneMapping!==Fh||Dt.morphTargetsCount!==N0)&&(tn=!0):tn=!0:tn=!0:tn=!0:tn=!0:(tn=!0,Dt.__version=gt.version);let Er=Dt.currentProgram;tn===!0&&(Er=De(gt,Ut,vt));let Bh=!1,Wa=!1,cc=!1,li=Er.getUniforms(),rr=Dt.uniforms;if(O.useProgram(Er.program)&&(Bh=!0,Wa=!0,cc=!0),gt.id!==v&&(v=gt.id,Wa=!0),Bh||A!==_t){O.buffers.depth.getReversed()&&_t.reversedDepth!==!0&&(_t._reversedDepth=!0,_t.updateProjectionMatrix()),li.setValue(re,"projectionMatrix",_t.projectionMatrix),li.setValue(re,"viewMatrix",_t.matrixWorldInverse);let Zi=li.map.cameraPosition;Zi!==void 0&&Zi.setValue(re,R.setFromMatrixPosition(_t.matrixWorld)),Q.logarithmicDepthBuffer&&li.setValue(re,"logDepthBufFC",2/(Math.log(_t.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&li.setValue(re,"isOrthographic",_t.isOrthographicCamera===!0),A!==_t&&(A=_t,Wa=!0,cc=!0)}if(vt.isSkinnedMesh){li.setOptional(re,vt,"bindMatrix"),li.setOptional(re,vt,"bindMatrixInverse");let Zi=vt.skeleton;Zi&&(Zi.boneTexture===null&&Zi.computeBoneTexture(),li.setValue(re,"boneTexture",Zi.boneTexture,pe))}vt.isBatchedMesh&&(li.setOptional(re,vt,"batchingTexture"),li.setValue(re,"batchingTexture",vt._matricesTexture,pe),li.setOptional(re,vt,"batchingIdTexture"),li.setValue(re,"batchingIdTexture",vt._indirectTexture,pe),li.setOptional(re,vt,"batchingColorTexture"),vt._colorsTexture!==null&&li.setValue(re,"batchingColorTexture",vt._colorsTexture,pe));let uc=Pt.morphAttributes;uc.position===void 0&&uc.normal===void 0&&uc.color===void 0||xe.update(vt,Pt,Er),(Wa||Dt.receiveShadow!==vt.receiveShadow)&&(Dt.receiveShadow=vt.receiveShadow,li.setValue(re,"receiveShadow",vt.receiveShadow)),gt.isMeshGouraudMaterial&&gt.envMap!==null&&(rr.envMap.value=Pi,rr.flipEnvMap.value=Pi.isCubeTexture&&Pi.isRenderTargetTexture===!1?-1:1),gt.isMeshStandardMaterial&&gt.envMap===null&&Ut.environment!==null&&(rr.envMapIntensity.value=Ut.environmentIntensity),Wa&&(li.setValue(re,"toneMappingExposure",b.toneMappingExposure),Dt.needsLights&&(nn=cc,(vn=rr).ambientLightColor.needsUpdate=nn,vn.lightProbe.needsUpdate=nn,vn.directionalLights.needsUpdate=nn,vn.directionalLightShadows.needsUpdate=nn,vn.pointLights.needsUpdate=nn,vn.pointLightShadows.needsUpdate=nn,vn.spotLights.needsUpdate=nn,vn.spotLightShadows.needsUpdate=nn,vn.rectAreaLights.needsUpdate=nn,vn.hemisphereLights.needsUpdate=nn),di&&gt.fog===!0&&ge.refreshFogUniforms(rr,di),ge.refreshMaterialUniforms(rr,gt,q,Y,g.state.transmissionRenderTarget[_t.id]),Ea.upload(re,Oe(Dt),rr,pe));var vn,nn;if(gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(Ea.upload(re,Oe(Dt),rr,pe),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&li.setValue(re,"center",vt.center),li.setValue(re,"modelViewMatrix",vt.modelViewMatrix),li.setValue(re,"normalMatrix",vt.normalMatrix),li.setValue(re,"modelMatrix",vt.matrixWorld),gt.isShaderMaterial||gt.isRawShaderMaterial){let Zi=gt.uniformsGroups;for(let hc=0,O0=Zi.length;hc<O0;hc++){let Vh=Zi[hc];We.update(Vh,Er),We.bind(Vh,Er)}}return Er})(J,be,Re,ke,Ee);O.setMaterial(ke,nt);let lt=Re.index,ve=1;if(ke.wireframe===!0){if(lt=ce.getWireframeAttribute(Re),lt===void 0)return;ve=2}let ye=Re.drawRange,Ue=Re.attributes.position,$e=ye.start*ve,ct=(ye.start+ye.count)*ve;He!==null&&($e=Math.max($e,He.start*ve),ct=Math.min(ct,(He.start+He.count)*ve)),lt!==null?($e=Math.max($e,0),ct=Math.min(ct,lt.count)):Ue!=null&&($e=Math.max($e,0),ct=Math.min(ct,Ue.count));let xt=ct-$e;if(xt<0||xt===1/0)return;let wt;et.setup(Ee,ke,ot,Re,lt);let zt=Ce;if(lt!==null&&(wt=oe.get(lt),zt=Xe,zt.setIndex(wt)),Ee.isMesh)ke.wireframe===!0?(O.setLineWidth(ke.wireframeLinewidth*M()),zt.setMode(re.LINES)):zt.setMode(re.TRIANGLES);else if(Ee.isLine){let _t=ke.linewidth;_t===void 0&&(_t=1),O.setLineWidth(_t*M()),Ee.isLineSegments?zt.setMode(re.LINES):Ee.isLineLoop?zt.setMode(re.LINE_LOOP):zt.setMode(re.LINE_STRIP)}else Ee.isPoints?zt.setMode(re.POINTS):Ee.isSprite&&zt.setMode(re.TRIANGLES);if(Ee.isBatchedMesh)if(Ee._multiDrawInstances!==null)da("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),zt.renderMultiDrawInstances(Ee._multiDrawStarts,Ee._multiDrawCounts,Ee._multiDrawCount,Ee._multiDrawInstances);else if(z.get("WEBGL_multi_draw"))zt.renderMultiDraw(Ee._multiDrawStarts,Ee._multiDrawCounts,Ee._multiDrawCount);else{let _t=Ee._multiDrawStarts,Ut=Ee._multiDrawCounts,Pt=Ee._multiDrawCount,gt=lt?oe.get(lt).bytesPerElement:1,vt=te.get(ke).currentProgram.getUniforms();for(let di=0;di<Pt;di++)vt.setValue(re,"_gl_DrawID",di),zt.render(_t[di]/gt,Ut[di])}else if(Ee.isInstancedMesh)zt.renderInstances($e,xt,Ee.count);else if(Re.isInstancedBufferGeometry){let _t=Re._maxInstanceCount!==void 0?Re._maxInstanceCount:1/0,Ut=Math.min(Re.instanceCount,_t);zt.renderInstances($e,xt,Ut)}else zt.render($e,xt)},this.compile=function(J,be,Re=null){Re===null&&(Re=J),g=me.get(Re),g.init(be),_.push(g),Re.traverseVisible(function(Ee){Ee.isLight&&Ee.layers.test(be.layers)&&(g.pushLight(Ee),Ee.castShadow&&g.pushShadow(Ee))}),J!==Re&&J.traverseVisible(function(Ee){Ee.isLight&&Ee.layers.test(be.layers)&&(g.pushLight(Ee),Ee.castShadow&&g.pushShadow(Ee))}),g.setupLights();let ke=new Set;return J.traverse(function(Ee){if(!(Ee.isMesh||Ee.isPoints||Ee.isLine||Ee.isSprite))return;let He=Ee.material;if(He)if(Array.isArray(He))for(let nt=0;nt<He.length;nt++){let ot=He[nt];Ze(ot,Re,Ee),ke.add(ot)}else Ze(He,Re,Ee),ke.add(He)}),g=_.pop(),ke},this.compileAsync=function(J,be,Re=null){let ke=this.compile(J,be,Re);return new Promise(Ee=>{function He(){ke.forEach(function(nt){te.get(nt).currentProgram.isReady()&&ke.delete(nt)}),ke.size!==0?setTimeout(He,10):Ee(J)}z.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let Ke=null;function je(){rt.stop()}function tt(){rt.start()}let rt=new zp;function Mt(J,be,Re,ke){if(J.visible===!1)return;if(J.layers.test(be.layers)){if(J.isGroup)Re=J.renderOrder;else if(J.isLOD)J.autoUpdate===!0&&J.update(be);else if(J.isLight)g.pushLight(J),J.castShadow&&g.pushShadow(J);else if(J.isSprite){if(!J.frustumCulled||D.intersectsSprite(J)){ke&&C.setFromMatrixPosition(J.matrixWorld).applyMatrix4(fe);let He=Te.update(J),nt=J.material;nt.visible&&f.push(J,He,nt,Re,C.z,null)}}else if((J.isMesh||J.isLine||J.isPoints)&&(!J.frustumCulled||D.intersectsObject(J))){let He=Te.update(J),nt=J.material;if(ke&&(J.boundingSphere!==void 0?(J.boundingSphere===null&&J.computeBoundingSphere(),C.copy(J.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),C.copy(He.boundingSphere.center)),C.applyMatrix4(J.matrixWorld).applyMatrix4(fe)),Array.isArray(nt)){let ot=He.groups;for(let lt=0,ve=ot.length;lt<ve;lt++){let ye=ot[lt],Ue=nt[ye.materialIndex];Ue&&Ue.visible&&f.push(J,He,Ue,Re,C.z,ye)}}else nt.visible&&f.push(J,He,nt,Re,C.z,null)}}let Ee=J.children;for(let He=0,nt=Ee.length;He<nt;He++)Mt(Ee[He],be,Re,ke)}function St(J,be,Re,ke){let Ee=J.opaque,He=J.transmissive,nt=J.transparent;g.setupLightsView(Re),W===!0&&G.setGlobalState(b.clippingPlanes,Re),ke&&O.viewport(k.copy(ke)),Ee.length>0&&Lt(Ee,be,Re),He.length>0&&Lt(He,be,Re),nt.length>0&&Lt(nt,be,Re),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function Tt(J,be,Re,ke){if((Re.isScene===!0?Re.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ke.id]===void 0&&(g.state.transmissionRenderTarget[ke.id]=new ii(1,1,{generateMipmaps:!0,type:z.has("EXT_color_buffer_half_float")||z.has("EXT_color_buffer_float")?Ma:jn,minFilter:Xn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace}));let Ee=g.state.transmissionRenderTarget[ke.id],He=ke.viewport||k;Ee.setSize(He.z*b.transmissionResolutionScale,He.w*b.transmissionResolutionScale);let nt=b.getRenderTarget(),ot=b.getActiveCubeFace(),lt=b.getActiveMipmapLevel();b.setRenderTarget(Ee),b.getClearColor(N),U=b.getClearAlpha(),U<1&&b.setClearColor(16777215,.5),b.clear(),H&&Se.render(Re);let ve=b.toneMapping;b.toneMapping=qn;let ye=ke.viewport;if(ke.viewport!==void 0&&(ke.viewport=void 0),g.setupLightsView(ke),W===!0&&G.setGlobalState(b.clippingPlanes,ke),Lt(J,Re,ke),pe.updateMultisampleRenderTarget(Ee),pe.updateRenderTargetMipmap(Ee),z.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let $e=0,ct=be.length;$e<ct;$e++){let xt=be[$e],wt=xt.object,zt=xt.geometry,_t=xt.material,Ut=xt.group;if(_t.side===$t&&wt.layers.test(ke.layers)){let Pt=_t.side;_t.side=Hi,_t.needsUpdate=!0,Ye(wt,Re,ke,zt,_t,Ut),_t.side=Pt,_t.needsUpdate=!0,Ue=!0}}Ue===!0&&(pe.updateMultisampleRenderTarget(Ee),pe.updateRenderTargetMipmap(Ee))}b.setRenderTarget(nt,ot,lt),b.setClearColor(N,U),ye!==void 0&&(ke.viewport=ye),b.toneMapping=ve}function Lt(J,be,Re){let ke=be.isScene===!0?be.overrideMaterial:null;for(let Ee=0,He=J.length;Ee<He;Ee++){let nt=J[Ee],ot=nt.object,lt=nt.geometry,ve=nt.group,ye=nt.material;ye.allowOverride===!0&&ke!==null&&(ye=ke),ot.layers.test(Re.layers)&&Ye(ot,be,Re,lt,ye,ve)}}function Ye(J,be,Re,ke,Ee,He){J.onBeforeRender(b,be,Re,ke,Ee,He),J.modelViewMatrix.multiplyMatrices(Re.matrixWorldInverse,J.matrixWorld),J.normalMatrix.getNormalMatrix(J.modelViewMatrix),Ee.onBeforeRender(b,be,Re,ke,J,He),Ee.transparent===!0&&Ee.side===$t&&Ee.forceSinglePass===!1?(Ee.side=Hi,Ee.needsUpdate=!0,b.renderBufferDirect(Re,be,ke,Ee,J,He),Ee.side=_a,Ee.needsUpdate=!0,b.renderBufferDirect(Re,be,ke,Ee,J,He),Ee.side=$t):b.renderBufferDirect(Re,be,ke,Ee,J,He),J.onAfterRender(b,be,Re,ke,Ee,He)}function De(J,be,Re){be.isScene!==!0&&(be=L);let ke=te.get(J),Ee=g.state.lights,He=g.state.shadowsArray,nt=Ee.state.version,ot=_e.getParameters(J,Ee.state,He,be,Re),lt=_e.getProgramCacheKey(ot),ve=ke.programs;ke.environment=J.isMeshStandardMaterial?be.environment:null,ke.fog=be.fog,ke.envMap=(J.isMeshStandardMaterial?se:we).get(J.envMap||ke.environment),ke.envMapRotation=ke.environment!==null&&J.envMap===null?be.environmentRotation:J.envMapRotation,ve===void 0&&(J.addEventListener("dispose",Ge),ve=new Map,ke.programs=ve);let ye=ve.get(lt);if(ye!==void 0){if(ke.currentProgram===ye&&ke.lightsStateVersion===nt)return ut(J,ot),ye}else ot.uniforms=_e.getUniforms(J),J.onBeforeCompile(ot,b),ye=_e.acquireProgram(ot,lt),ve.set(lt,ye),ke.uniforms=ot.uniforms;let Ue=ke.uniforms;return(J.isShaderMaterial||J.isRawShaderMaterial)&&J.clipping!==!0||(Ue.clippingPlanes=G.uniform),ut(J,ot),ke.needsLights=(function($e){return $e.isMeshLambertMaterial||$e.isMeshToonMaterial||$e.isMeshPhongMaterial||$e.isMeshStandardMaterial||$e.isShadowMaterial||$e.isShaderMaterial&&$e.lights===!0})(J),ke.lightsStateVersion=nt,ke.needsLights&&(Ue.ambientLightColor.value=Ee.state.ambient,Ue.lightProbe.value=Ee.state.probe,Ue.directionalLights.value=Ee.state.directional,Ue.directionalLightShadows.value=Ee.state.directionalShadow,Ue.spotLights.value=Ee.state.spot,Ue.spotLightShadows.value=Ee.state.spotShadow,Ue.rectAreaLights.value=Ee.state.rectArea,Ue.ltc_1.value=Ee.state.rectAreaLTC1,Ue.ltc_2.value=Ee.state.rectAreaLTC2,Ue.pointLights.value=Ee.state.point,Ue.pointLightShadows.value=Ee.state.pointShadow,Ue.hemisphereLights.value=Ee.state.hemi,Ue.directionalShadowMap.value=Ee.state.directionalShadowMap,Ue.directionalShadowMatrix.value=Ee.state.directionalShadowMatrix,Ue.spotShadowMap.value=Ee.state.spotShadowMap,Ue.spotLightMatrix.value=Ee.state.spotLightMatrix,Ue.spotLightMap.value=Ee.state.spotLightMap,Ue.pointShadowMap.value=Ee.state.pointShadowMap,Ue.pointShadowMatrix.value=Ee.state.pointShadowMatrix),ke.currentProgram=ye,ke.uniformsList=null,ye}function Oe(J){if(J.uniformsList===null){let be=J.currentProgram.getUniforms();J.uniformsList=Ea.seqWithValue(be.seq,J.uniforms)}return J.uniformsList}function ut(J,be){let Re=te.get(J);Re.outputColorSpace=be.outputColorSpace,Re.batching=be.batching,Re.batchingColor=be.batchingColor,Re.instancing=be.instancing,Re.instancingColor=be.instancingColor,Re.instancingMorph=be.instancingMorph,Re.skinning=be.skinning,Re.morphTargets=be.morphTargets,Re.morphNormals=be.morphNormals,Re.morphColors=be.morphColors,Re.morphTargetsCount=be.morphTargetsCount,Re.numClippingPlanes=be.numClippingPlanes,Re.numIntersection=be.numClipIntersection,Re.vertexAlphas=be.vertexAlphas,Re.vertexTangents=be.vertexTangents,Re.toneMapping=be.toneMapping}rt.setAnimationLoop(function(J){Ke&&Ke(J)}),typeof self<"u"&&rt.setContext(self),this.setAnimationLoop=function(J){Ke=J,ae.setAnimationLoop(J),J===null?rt.stop():rt.start()},ae.addEventListener("sessionstart",je),ae.addEventListener("sessionend",tt),this.render=function(J,be){if(be!==void 0&&be.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(P===!0)return;if(J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),be.parent===null&&be.matrixWorldAutoUpdate===!0&&be.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(be),be=ae.getCamera()),J.isScene===!0&&J.onBeforeRender(b,J,be,T),g=me.get(J,_.length),g.init(be),_.push(g),fe.multiplyMatrices(be.projectionMatrix,be.matrixWorldInverse),D.setFromProjectionMatrix(fe,On,be.reversedDepth),ie=this.localClippingEnabled,W=G.init(this.clippingPlanes,ie),f=K.get(J,x.length),f.init(),x.push(f),ae.enabled===!0&&ae.isPresenting===!0){let He=b.xr.getDepthSensingMesh();He!==null&&Mt(He,be,-1/0,b.sortObjects)}Mt(J,be,0,b.sortObjects),f.finish(),b.sortObjects===!0&&f.sort(X,$),H=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,H&&Se.addToRenderList(f,J),this.info.render.frame++,W===!0&&G.beginShadows();let Re=g.state.shadowsArray;Me.render(Re,J,be),W===!0&&G.endShadows(),this.info.autoReset===!0&&this.info.reset();let ke=f.opaque,Ee=f.transmissive;if(g.setupLights(),be.isArrayCamera){let He=be.cameras;if(Ee.length>0)for(let nt=0,ot=He.length;nt<ot;nt++)Tt(ke,Ee,J,He[nt]);H&&Se.render(J);for(let nt=0,ot=He.length;nt<ot;nt++){let lt=He[nt];St(f,J,lt,lt.viewport)}}else Ee.length>0&&Tt(ke,Ee,J,be),H&&Se.render(J),St(f,J,be);T!==null&&S===0&&(pe.updateMultisampleRenderTarget(T),pe.updateRenderTargetMipmap(T)),J.isScene===!0&&J.onAfterRender(b,J,be),et.resetDefaultState(),v=-1,A=null,_.pop(),_.length>0?(g=_[_.length-1],W===!0&&G.setGlobalState(b.clippingPlanes,g.state.camera)):g=null,x.pop(),f=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(J,be,Re){let ke=te.get(J);ke.__autoAllocateDepthBuffer=J.resolveDepthBuffer===!1,ke.__autoAllocateDepthBuffer===!1&&(ke.__useRenderToTexture=!1),te.get(J.texture).__webglTexture=be,te.get(J.depthTexture).__webglTexture=ke.__autoAllocateDepthBuffer?void 0:Re,ke.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(J,be){let Re=te.get(J);Re.__webglFramebuffer=be,Re.__useDefaultFramebuffer=be===void 0};let At=re.createFramebuffer();this.setRenderTarget=function(J,be=0,Re=0){T=J,E=be,S=Re;let ke=!0,Ee=null,He=!1,nt=!1;if(J){let ot=te.get(J);if(ot.__useDefaultFramebuffer!==void 0)O.bindFramebuffer(re.FRAMEBUFFER,null),ke=!1;else if(ot.__webglFramebuffer===void 0)pe.setupRenderTarget(J);else if(ot.__hasExternalTextures)pe.rebindTextures(J,te.get(J.texture).__webglTexture,te.get(J.depthTexture).__webglTexture);else if(J.depthBuffer){let ye=J.depthTexture;if(ot.__boundDepthTexture!==ye){if(ye!==null&&te.has(ye)&&(J.width!==ye.image.width||J.height!==ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(J)}}let lt=J.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&(nt=!0);let ve=te.get(J).__webglFramebuffer;J.isWebGLCubeRenderTarget?(Ee=Array.isArray(ve[be])?ve[be][Re]:ve[be],He=!0):Ee=J.samples>0&&pe.useMultisampledRTT(J)===!1?te.get(J).__webglMultisampledFramebuffer:Array.isArray(ve)?ve[Re]:ve,k.copy(J.viewport),w.copy(J.scissor),I=J.scissorTest}else k.copy(ee).multiplyScalar(q).floor(),w.copy(he).multiplyScalar(q).floor(),I=F;if(Re!==0&&(Ee=At),O.bindFramebuffer(re.FRAMEBUFFER,Ee)&&ke&&O.drawBuffers(J,Ee),O.viewport(k),O.scissor(w),O.setScissorTest(I),He){let ot=te.get(J.texture);re.framebufferTexture2D(re.FRAMEBUFFER,re.COLOR_ATTACHMENT0,re.TEXTURE_CUBE_MAP_POSITIVE_X+be,ot.__webglTexture,Re)}else if(nt){let ot=be;for(let lt=0;lt<J.textures.length;lt++){let ve=te.get(J.textures[lt]);re.framebufferTextureLayer(re.FRAMEBUFFER,re.COLOR_ATTACHMENT0+lt,ve.__webglTexture,Re,ot)}}else if(J!==null&&Re!==0){let ot=te.get(J.texture);re.framebufferTexture2D(re.FRAMEBUFFER,re.COLOR_ATTACHMENT0,re.TEXTURE_2D,ot.__webglTexture,Re)}v=-1},this.readRenderTargetPixels=function(J,be,Re,ke,Ee,He,nt,ot=0){if(!J||!J.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let lt=te.get(J).__webglFramebuffer;if(J.isWebGLCubeRenderTarget&&nt!==void 0&&(lt=lt[nt]),lt){O.bindFramebuffer(re.FRAMEBUFFER,lt);try{let ve=J.textures[ot],ye=ve.format,Ue=ve.type;if(!Q.textureFormatReadable(ye))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Ue))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");be>=0&&be<=J.width-ke&&Re>=0&&Re<=J.height-Ee&&(J.textures.length>1&&re.readBuffer(re.COLOR_ATTACHMENT0+ot),re.readPixels(be,Re,ke,Ee,Ne.convert(ye),Ne.convert(Ue),He))}finally{let ve=T!==null?te.get(T).__webglFramebuffer:null;O.bindFramebuffer(re.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(J,be,Re,ke,Ee,He,nt,ot=0){if(!J||!J.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let lt=te.get(J).__webglFramebuffer;if(J.isWebGLCubeRenderTarget&&nt!==void 0&&(lt=lt[nt]),lt){if(be>=0&&be<=J.width-ke&&Re>=0&&Re<=J.height-Ee){O.bindFramebuffer(re.FRAMEBUFFER,lt);let ve=J.textures[ot],ye=ve.format,Ue=ve.type;if(!Q.textureFormatReadable(ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=re.createBuffer();re.bindBuffer(re.PIXEL_PACK_BUFFER,$e),re.bufferData(re.PIXEL_PACK_BUFFER,He.byteLength,re.STREAM_READ),J.textures.length>1&&re.readBuffer(re.COLOR_ATTACHMENT0+ot),re.readPixels(be,Re,ke,Ee,Ne.convert(ye),Ne.convert(Ue),0);let ct=T!==null?te.get(T).__webglFramebuffer:null;O.bindFramebuffer(re.FRAMEBUFFER,ct);let xt=re.fenceSync(re.SYNC_GPU_COMMANDS_COMPLETE,0);return re.flush(),await rp(re,xt,4),re.bindBuffer(re.PIXEL_PACK_BUFFER,$e),re.getBufferSubData(re.PIXEL_PACK_BUFFER,0,He),re.deleteBuffer($e),re.deleteSync(xt),He}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(J,be=null,Re=0){let ke=Math.pow(2,-Re),Ee=Math.floor(J.image.width*ke),He=Math.floor(J.image.height*ke),nt=be!==null?be.x:0,ot=be!==null?be.y:0;pe.setTexture2D(J,0),re.copyTexSubImage2D(re.TEXTURE_2D,Re,0,0,nt,ot,Ee,He),O.unbindTexture()};let bt=re.createFramebuffer(),Qe=re.createFramebuffer();this.copyTextureToTexture=function(J,be,Re=null,ke=null,Ee=0,He=null){let nt,ot,lt,ve,ye,Ue,$e,ct,xt;He===null&&(Ee!==0?(da("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),He=Ee,Ee=0):He=0);let wt=J.isCompressedTexture?J.mipmaps[He]:J.image;if(Re!==null)nt=Re.max.x-Re.min.x,ot=Re.max.y-Re.min.y,lt=Re.isBox3?Re.max.z-Re.min.z:1,ve=Re.min.x,ye=Re.min.y,Ue=Re.isBox3?Re.min.z:0;else{let ki=Math.pow(2,-Ee);nt=Math.floor(wt.width*ki),ot=Math.floor(wt.height*ki),lt=J.isDataArrayTexture?wt.depth:J.isData3DTexture?Math.floor(wt.depth*ki):1,ve=0,ye=0,Ue=0}ke!==null?($e=ke.x,ct=ke.y,xt=ke.z):($e=0,ct=0,xt=0);let zt=Ne.convert(be.format),_t=Ne.convert(be.type),Ut;be.isData3DTexture?(pe.setTexture3D(be,0),Ut=re.TEXTURE_3D):be.isDataArrayTexture||be.isCompressedArrayTexture?(pe.setTexture2DArray(be,0),Ut=re.TEXTURE_2D_ARRAY):(pe.setTexture2D(be,0),Ut=re.TEXTURE_2D),re.pixelStorei(re.UNPACK_FLIP_Y_WEBGL,be.flipY),re.pixelStorei(re.UNPACK_PREMULTIPLY_ALPHA_WEBGL,be.premultiplyAlpha),re.pixelStorei(re.UNPACK_ALIGNMENT,be.unpackAlignment);let Pt=re.getParameter(re.UNPACK_ROW_LENGTH),gt=re.getParameter(re.UNPACK_IMAGE_HEIGHT),vt=re.getParameter(re.UNPACK_SKIP_PIXELS),di=re.getParameter(re.UNPACK_SKIP_ROWS),mn=re.getParameter(re.UNPACK_SKIP_IMAGES);re.pixelStorei(re.UNPACK_ROW_LENGTH,wt.width),re.pixelStorei(re.UNPACK_IMAGE_HEIGHT,wt.height),re.pixelStorei(re.UNPACK_SKIP_PIXELS,ve),re.pixelStorei(re.UNPACK_SKIP_ROWS,ye),re.pixelStorei(re.UNPACK_SKIP_IMAGES,Ue);let gn=J.isDataArrayTexture||J.isData3DTexture,Pi=be.isDataArrayTexture||be.isData3DTexture;if(J.isDepthTexture){let ki=te.get(J),nr=te.get(be),en=te.get(ki.__renderTarget),kn=te.get(nr.__renderTarget);O.bindFramebuffer(re.READ_FRAMEBUFFER,en.__webglFramebuffer),O.bindFramebuffer(re.DRAW_FRAMEBUFFER,kn.__webglFramebuffer);for(let Qr=0;Qr<lt;Qr++)gn&&(re.framebufferTextureLayer(re.READ_FRAMEBUFFER,re.COLOR_ATTACHMENT0,te.get(J).__webglTexture,Ee,Ue+Qr),re.framebufferTextureLayer(re.DRAW_FRAMEBUFFER,re.COLOR_ATTACHMENT0,te.get(be).__webglTexture,He,xt+Qr)),re.blitFramebuffer(ve,ye,nt,ot,$e,ct,nt,ot,re.DEPTH_BUFFER_BIT,re.NEAREST);O.bindFramebuffer(re.READ_FRAMEBUFFER,null),O.bindFramebuffer(re.DRAW_FRAMEBUFFER,null)}else if(Ee!==0||J.isRenderTargetTexture||te.has(J)){let ki=te.get(J),nr=te.get(be);O.bindFramebuffer(re.READ_FRAMEBUFFER,bt),O.bindFramebuffer(re.DRAW_FRAMEBUFFER,Qe);for(let en=0;en<lt;en++)gn?re.framebufferTextureLayer(re.READ_FRAMEBUFFER,re.COLOR_ATTACHMENT0,ki.__webglTexture,Ee,Ue+en):re.framebufferTexture2D(re.READ_FRAMEBUFFER,re.COLOR_ATTACHMENT0,re.TEXTURE_2D,ki.__webglTexture,Ee),Pi?re.framebufferTextureLayer(re.DRAW_FRAMEBUFFER,re.COLOR_ATTACHMENT0,nr.__webglTexture,He,xt+en):re.framebufferTexture2D(re.DRAW_FRAMEBUFFER,re.COLOR_ATTACHMENT0,re.TEXTURE_2D,nr.__webglTexture,He),Ee!==0?re.blitFramebuffer(ve,ye,nt,ot,$e,ct,nt,ot,re.COLOR_BUFFER_BIT,re.NEAREST):Pi?re.copyTexSubImage3D(Ut,He,$e,ct,xt+en,ve,ye,nt,ot):re.copyTexSubImage2D(Ut,He,$e,ct,ve,ye,nt,ot);O.bindFramebuffer(re.READ_FRAMEBUFFER,null),O.bindFramebuffer(re.DRAW_FRAMEBUFFER,null)}else Pi?J.isDataTexture||J.isData3DTexture?re.texSubImage3D(Ut,He,$e,ct,xt,nt,ot,lt,zt,_t,wt.data):be.isCompressedArrayTexture?re.compressedTexSubImage3D(Ut,He,$e,ct,xt,nt,ot,lt,zt,wt.data):re.texSubImage3D(Ut,He,$e,ct,xt,nt,ot,lt,zt,_t,wt):J.isDataTexture?re.texSubImage2D(re.TEXTURE_2D,He,$e,ct,nt,ot,zt,_t,wt.data):J.isCompressedTexture?re.compressedTexSubImage2D(re.TEXTURE_2D,He,$e,ct,wt.width,wt.height,zt,wt.data):re.texSubImage2D(re.TEXTURE_2D,He,$e,ct,nt,ot,zt,_t,wt);re.pixelStorei(re.UNPACK_ROW_LENGTH,Pt),re.pixelStorei(re.UNPACK_IMAGE_HEIGHT,gt),re.pixelStorei(re.UNPACK_SKIP_PIXELS,vt),re.pixelStorei(re.UNPACK_SKIP_ROWS,di),re.pixelStorei(re.UNPACK_SKIP_IMAGES,mn),He===0&&be.generateMipmaps&&re.generateMipmap(Ut),O.unbindTexture()},this.initRenderTarget=function(J){te.get(J).__webglFramebuffer===void 0&&pe.setupRenderTarget(J)},this.initTexture=function(J){J.isCubeTexture?pe.setTextureCube(J,0):J.isData3DTexture?pe.setTexture3D(J,0):J.isDataArrayTexture||J.isCompressedArrayTexture?pe.setTexture2DArray(J,0):pe.setTexture2D(J,0),O.unbindTexture()},this.resetState=function(){E=0,S=0,T=null,O.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};var B=(i=0,e=0,t=0)=>new le(i,e,t),hn=i=>Array.isArray(i)?B(...i):i?.isVector3?i:i?.point,{PI:ze,sin:j,cos:Ie,min:st,max:Be,abs:Fe,atan2:Vt,hypot:yi,exp:eg,sqrt:nb}=Math,xi=2*ze,it=(i,e,t)=>i+(e-i)*t,Pe=(i,e=0,t=1)=>st(t,Be(e,i)),Ul=Pe,Zn=i=>(i=Pe(i),i*i*(3-2*i)),Z=(i,e,t)=>Zn((t-i)/(e-i)),Ji=(i,e)=>1-eg(-i*e),Le=(i,e,t,n)=>it(i,e,Ji(t,n)),Ri=(i,e)=>Vt(j(e-i),Ie(e-i)),qr=(i,e,t)=>i+Ri(i,e)*t,ai=(i,e,t,n)=>qr(i,e,Ji(t,n)),mt=(i,e)=>yi(i.x-e.x,i.z-e.z),jt=i=>i.x>2.015?1:i.x<-2.015?-1:0;function Rt(i,e=0,t=0,n=0){return i.localToWorld(B(e,t,n))}function Op(){let i=[],e=0;return{after(t,n,r){r&&(i=i.filter(a=>a.tag!==r)),i.push({t:e+t,act:n,tag:r})},tick(t){e+=t;let n=i.filter(r=>r.t<=e);n.length&&(i=i.filter(r=>r.t>e));for(let r of n)r.act()},cancel(t){i=i.filter(n=>n.tag!==t)},clear(){i=[]}}}var _r=8.574000000000002,Tn=.35,tg=2.416,Gu=tg*.5;function ig(i,e){let t=Math.min(1,Math.max(0,(e-.315*i/16)/.699));return 1.476*(.5+.5*Math.cos(Math.PI*t))}function Bp(i,e){let t=0,n=4.142;for(let r=0;r<16;r++){let a=ig(r,i),s=t-.277*Math.sin(a),o=n+.277*Math.cos(a);e(r,t,n,a,s,o),t=s-.176,n=o}}function Vp(i){let{scene:e,u:t}=i.api,n=26,r=new gi,a=new cn(1,1),s=new Wn(new Float32Array(2*n).fill(-1111),2);a.setAttribute("birth",s);let o=new cs(a,new Jt({uniforms:{now:t.time,light:t.switches,glow:t.parlor,flash:t.flash||{value:0}},vertexShader:`
    attribute vec2 birth;
    uniform float now;
    varying vec3 point;
    varying vec2 tc;
    varying vec2 stamp;
    void main(){
     vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
     tc=uv*2.-1.;stamp=vec2(now-birth.x,birth.y);
     point=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;
     if(stamp.x>29.)gl_Position=vec4(2.,2.,2.,1.);
    }`,fragmentShader:`
    varying vec3 point;
    varying vec2 tc;
    varying vec2 stamp;
    uniform float flash;
    uniform vec3 light,glow;
    float rand(vec2 p){
     vec3 a=fract(p.xyx*vec3(.113,.107,.0911));a+=dot(a,a.yzx+33.33);
     return fract((a.x+a.y)*a.z);
    }
    float soup(vec2 p){
     vec2 f=fract(p),g=floor(p);
     f=f*f*(3.-2.*f);
     return mix(mix(rand(g),rand(g+vec2(1.,0.)),f.x),mix(rand(g+vec2(0.,1.)),rand(g+1.),f.x),f.y);
    }
    void main(){
     float d=stamp.x,t=stamp.y;
     float edge=1.-smoothstep(13.,28.,d);
     vec2 p=tc;
     vec2 a=point.xz*9.+t;
     float n=soup(a)*.73+soup(a*2.65)*.27;
     float m=soup(5.77*a);
     float r=length(vec2(p.x+.12*sin(p.y*5.+t),p.y*.86));
     float pool=r+.66*(n-.497)+.175*(m-.54);
     float limit=.27+.125*smoothstep(.0,.47,d)+edge*.094;
     float e=smoothstep(limit-.056,limit,pool);
     vec2 cell=p*vec2(6.,11.)+t;
     float f=rand(floor(cell));
     float drop=smoothstep(.083,.17,length(fract(cell)-.5))*1.;
     float droplets=(1.-drop)*step(.897,f)*(1.-smoothstep(.6,.97,r));
     float o=max(1.-e,droplets)*edge*(1.-smoothstep(.73,1.,r));
     if(o<.006)discard;
     bool shop=point.z>10.74;
     vec3 toEye=normalize(cameraPosition-point);
     vec3 N=normalize(vec3(.014*(m-.51)+.04*e,1.,.036*(n-.53)));
     vec3 l=reflect(-toEye,N);
     vec3 windowAt=shop?vec3(point.x<.5?-4.2:4.53,-1.19,19.17):vec3(-.12,1.81,-2.67);
     vec3 shine=shop?vec3(.85,-.67,15.11):vec3(-.39,1.891,-.26);
     float sky=dot(l,normalize(windowAt-point));
     float hit=dot(l,normalize(shine-point));
     float fresnel=pow(1.-max(.001,dot(N,toEye)),3.4);
     float lightLevel=shop?glow.x:light.y;
     vec3 c=vec3(.027,.034,.036)+vec3(.27,.36,.42)*(.8+flash)*(.54*fresnel+.157*m+.073*n+smoothstep(.928,.997,sky));
     c+=vec3(.831,.617,.407)*smoothstep(.990,1.,hit)*lightLevel;
     c+=vec3(.42,.52,.54)*(.84*e+.37*droplets)*max(0.,m-.31);
     gl_FragColor=vec4(c,o*(.378+.51*fresnel));
    }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,side:$t}),n);o.name="\u8863\u6446\u6EF4\u6C34",o.visible=!1,o.frustumCulled=!1,o.renderOrder=1,e.add(o);let l=0,c=0,u=0,h=0,d=B();function p(y,m){if(i.s.world!=="house"||y.z>2.57&&y.z<10.82)return;let f=u++*.842+3.14,x=.14*(u%2?1:-1)+.077*j(f*4.96),_=y.z>10?-2.816:0;r.position.set(y.x+x*Ie(m)-.152*j(m),_+.00172,y.z-x*j(m)-.152*Ie(m)),r.rotation.set(-ze*.5,m+.126*j(f*3.47),0,"YXZ"),r.scale.set(.394+.139*Ie(f*1.971),.698+.198*j(f*3.11),1),r.updateMatrix(),o.setMatrixAt(l,r.matrix),s.setXY(l,t.time.value,u*2.479),h=t.time.value+28.1,o.count=c=st(n,c+1),l=(l+1)%n,o.visible=!0,o.instanceMatrix.needsUpdate=s.needsUpdate=!0}return{trail:p,update(){o.visible&&t.time.value>h&&(o.visible=!1)}}}function Hp(i){let{u:e,scene:t,renderer:n,camera:r}=i,a=512,s=new Bi(a,a,Ci);s.compareFunction=Yn,s.minFilter=s.magFilter=ei;let o=new ii(a,a,{depthTexture:s,depthBuffer:!0}),l=new ti(90,1,.083,18);l.layers.set(9);let c=n.getRenderTarget();n.setRenderTarget(o),n.clear(),n.setRenderTarget(c),e.coatDepth.value=s;let u=new wn({side:$t,colorWrite:!1}),h=B(),d=B(),p=-90,y=B(),m=-1,f=B(0,0,0);function g(){let x=i.game,_=e.coatAt.value;if(!x||_.x>24||x.s.world!=="house"||Fe(_.z-r.position.z)>9||x.quality?.tier===2){e.coatOpacity.value=0,p=-80;return}if(e.time.value-p<.039&&f.distanceToSquared(_)<.015)return;let b=_.z>10.72,P=_.x>2?2:_.x<-2?3:1,E=_.x>2.78&&_.z<13.819,S=b?E&&e.parlor.value.y>.27?7:_.x<-1.5?_.z<13.91?5:8:6:_.z>2.68?4:P,T=b?S===7?e.parlor.value.y:e.parlor.value.x:S===4?.61:S===1?e.switches.value.y:S===2?e.switches.value.z:e.switches.value.x;h.copy(e.lamps.value[S]),!b&&(T<.231||S===1&&e.big.value>.51)&&(e.big.value>.51?(h.copy(e.lamps.value[0]),T=e.big.value,S=0):P===2?(h.set(5.1,1.942,-.47),T=.51,S=13):P===3?(h.set(-5.1,1.961,-.69),T=.47,S=14):(h.set(-.18,2.02,-2.981),T=.383,S=15)),(m!==S||p<0)&&(y.copy(h),m=S),d.copy(_),d.y+=.885;let v=d.distanceTo(y),A=Z(.36,1.27,v)*(.354+.51*T);if(e.coatOpacity.value=A,e.coatLamp.value.copy(y),A<.03)return;l.fov=st(142,Math.atan2(1.625,Be(.014,v-.271))*360/ze),l.position.copy(y),l.lookAt(d),l.updateProjectionMatrix(),l.updateMatrixWorld(),e.coatLight.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse);let k=n.getRenderTarget(),w=t.overrideMaterial;t.overrideMaterial=u,n.setRenderTarget(o),n.render(t,l),n.setRenderTarget(k),t.overrideMaterial=w,f.copy(_),p=e.time.value}return{draw:g}}var ng=(...i)=>new le(...i);async function Wp(){let e=window.__palmP03;delete window.__palmP03;let t=async l=>{let c=e[l];if(!c)return;delete e[l];return await new Response(new Blob(c).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()},n=async l=>JSON.parse(new TextDecoder().decode(await t(l))),r=await n("space"),a=new va(new Uint8Array(await t("lm")),r.w,r.h,Wi);a.magFilter=a.minFilter=ei,a.needsUpdate=!0;let s=await t("looks"),o;if(s){let l=new Uint32Array(s,0,3);o=new fr(new Uint8Array(s,12),l[0],l[1],l[2])}else{let l=new Uint8Array(44);for(let c=0;c<l.length;c+=4)l.set([128,128,128,128],c);o=new fr(l,1,1,11)}return o.magFilter=ei,o.minFilter=Cs,o.generateMipmaps=!0,o.wrapS=o.wrapT=pr,o.anisotropy=3,o.needsUpdate=!0,{meta:r,lm:a,looks:o,get:t,decode:n}}function qp(i,e,t){let n={},r={},a=new ui,s={},o=[],l=e.count*4,c=0,u=h=>{let d=l%4===0?new Uint8Array(i,l,h):new Uint8Array(i.slice(l,l+h));return l+=h,d};for(let h of e.parts){let{key:d,parent:p,frame:y,lo:m,span:f,n:g,t:x,opt:_}=h,b;if(!g)b=new ui;else{let U=function(V,Y,q,X=!1){N.setAttribute(V,new si(Y,q,X))},P=x*3,E=new Float32Array(g*3),S=new Float32Array(g*2);for(let V=0;V<5;V++){let Y=u(g*2),q=new Uint16Array(Y.buffer,Y.byteOffset,g),X=V<3?E:S,$=V<3?V:V-3,ee=V<3?3:2,he=f[V]/65535;for(let F=0;F<g;F++)X[$+ee*F]=m[V]+q[F]*he}let T=new Int8Array(i,l,3*g);l+=g*3;let v=new Uint8Array(4*g),A=u(4*g);for(let V=0;V<4;V++)for(let Y=0;Y<g;Y++)v[V+4*Y]=A[V*g+Y];let k=g<=65535?Uint16Array:Uint32Array,w=u(P*k.BYTES_PER_ELEMENT),I=new k(w.buffer,w.byteOffset,P);for(let V=1;V<P;V++)I[V]+=I[V-1];let N=new Nt;U("position",E,3),U("normal",T,3,!0),U("uv",S,2),U("pigment",v,4,!0),U("energy",new Uint8Array(i,c,g*4),4,!0),N.setIndex(new si(I,1)),c+=4*g,b=new Bt(N,t),b.geometry.computeBoundingSphere()}b.name=d,b.userData=_,b.matrix.fromArray([y[0],y[1],y[2],0,y[3],y[4],y[5],0,y[6],y[7],y[8],0,y[9],y[10],y[11],1]),b.matrix.decompose(b.position,b.quaternion,b.scale),b.rotation.reorder("YXZ"),_.hide&&(b.visible=!1),(n[p]||a).add(b),n[d]=b,s[d]={p:b.position.clone(),q:b.quaternion.clone(),r:b.rotation.clone(),s:b.scale.clone()},o.push(b)}if(l!==i.byteLength||c!==4*e.count)throw Error("\u623F\u95F4\u6570\u636E\u4E0D\u5B8C\u6574");a.updateMatrixWorld(!0);for(let[h,d]of Object.entries(e.marks))r[h]={...d,parent:n[d.key],local:ng(...d.pos),get point(){return this.parent.localToWorld(this.local.clone())}};return{root:a,parts:n,marks:r,base:s,list:o}}var Os={};V0(Os,{BAR:()=>Rg,BLACK:()=>Tg,BONE:()=>Lg,COPPER:()=>bg,CREAM:()=>Pg,DARK:()=>wg,EBONY:()=>xg,EDGE:()=>yg,GOLD:()=>_g,GREEN:()=>Cg,HARD:()=>gg,INK:()=>Ug,JEWEL:()=>Dg,MILK:()=>$p,OAK:()=>mg,OLD:()=>vg,PAPER:()=>Ig,PEWTER:()=>Mg,RED:()=>Ag,STEEL:()=>Sg,TAN:()=>kg,WAL:()=>fg,WALL:()=>Eg,WINE:()=>zg,brass:()=>Kn,bulb:()=>Qp,cement:()=>Bl,ceramic:()=>Yp,cord:()=>sh,cotton:()=>Ds,dye:()=>rh,enamel:()=>Vl,flower:()=>og,glass:()=>Kp,ink:()=>pg,iron:()=>Xi,lime:()=>Ra,lit:()=>cg,matte:()=>jp,metal:()=>nh,oil:()=>jr,outside:()=>ug,paint:()=>dn,paints:()=>Ol,paper:()=>Pa,passing:()=>hg,pendant:()=>Jp,resin:()=>Us,silk:()=>Ns,skin:()=>lg,sky:()=>ah,stone:()=>Zp,thread:()=>Hl,tinyLight:()=>dg,varnish:()=>br,wood:()=>An,wool:()=>Fs});var{PI:Nl,sin:eh,cos:th,min:rg,max:ih,hypot:fb,sqrt:mb,atan2:gb,abs:ag,floor:vb,ceil:yb,round:sg,pow:xb}=Math,Xp=2*Nl;var Fl=(i=9871)=>()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296),zs=(i,e=0,t=1)=>rg(t,ih(i,e)),Xr=(i,e,t)=>i+(e-i)*t;var qi=(i,e)=>{let t=n=>zs(sg((i>>>n&255)*e),0,255);return i&4278190080|t(16)<<16|t(8)<<8|t(0)},Yt=(i,e=0)=>e<<24|(typeof i=="string"?parseInt(i.replace("#",""),16):i&16777215);var Ol=[[0,1,.18,.77,0,.5],[1,.49,.7,.89,0,.44],[2,.58,.45,.29,0,.8],[2,.69,.77,.56,0,.68],[3,.69,.4,.41,0,.82],[4,1.34,.5,.32,.88,.86],[4,1.1,.27,.22,.97,.82],[4,1.23,.53,.59,.73,.64],[5,1.65,.55,.4,0,.44],[6,2.36,.8,.98,0,.52],[7,1.43,.59,.91,0,.48],[3,.65,.9,.55,0,.65],[8,.81,.47,.37,0,.79],[4,.52,.21,.17,.13,.96],[6,3.5,.65,.51,0,.68],[5,1.6,.13,.17,0,1],[9,1.86,.55,.87,0,.43],[7,3.74,.56,.88,0,.56],[8,1.15,.85,.9,0,.42],[0,1.3,.1,.77,0,.35],[0,1,0,.19,0,.72],[0,1,0,.41,0,.62],[0,1,0,.41,0,.62],[0,1,0,.53,0,.8],[4,1.1,.37,.24,0,.84],[6,2.7,.34,.74,0,.47],[0,1,.22,.68,0,.66],[0,1,.12,.44,0,.7],[0,1,.27,.65,0,.43],[0,1,0,.62,0,.58],[0,1,0,.39,0,.38],[0,1,0,.88,0,.32],[0,1,.11,.61,0,.44],[0,1,.05,.13,0,1.24],[6,4,.23,.58,0,.43],[6,4,.85,.72,0,.62],[0,3,.09,.34,0,.8],[0,2.4,.19,.76,0,.37],[0,1,.045,.14,.117,.83],[10,1,.742,.597,0,.647]],Ht=i=>e=>Yt(e,i),jp=Ht(0),Ra=Ht(1),br=Ht(2),An=Ht(3),dn=Ht(4),Kn=Ht(5),nh=Ht(6),Xi=Ht(7),Yp=Ht(8),Ds=Ht(9),Pa=Ht(10),jr=Ht(11),Zp=Ht(12),Us=Ht(13),Ns=Ht(14),Kp=Ht(15),og=Ht(16),rh=Ht(17),Bl=Ht(18),lg=Ht(19),cg=Ht(20),Jp=Ht(21),Qp=Ht(22),ah=Ht(23),Vl=Ht(24),Fs=Ht(25),Hl=Ht(26),sh=Ht(27),ug=Ht(28),hg=Ht(29),dg=Ht(30),pg=Ht(31),fg=br(7684395),mg=An(9462088),gg=br(5780520),vg=An(5453098),yg=An(10382659),xg=br(3744798),_g=Kn(12487755),bg=Kn(10509362),wg=Xi(4667952),Mg=nh(10394249),Sg=nh(12960179),Tg=Xi(2894118),$p=Yp(15853003),Ag=Hl(11738657),Eg=Ra(12957342),Cg=jr(5467746),Rg=dn(4016963),Pg=dn(13548433),kg=Pa(13210711),Lg=Pa(15191965),Ig=Pa(15326905),zg=dn(8726049),Dg=Vl(1268304),Ug=Us(2170656);var{WAL:zb,OAK:Db,OLD:Ub,HARD:Nb,EDGE:Fb,EBONY:Ob,GOLD:Bb,DARK:Vb,PEWTER:Hb,BLACK:Wb,STEEL:qb,RED:Xb,COPPER:jb}=Os,Yb=Ra(12169110),Zb=jr(4481627),Kb=Bl(4868160),Jb=dn(11639926),Qb=Xi(8276022),$b=An(6832946),Gb=Ra(14798242),ew=Xi(4994608),tw=dn(1855307),iw=Bl(4667699),nw=Xi(4273970),Ng=5.39,oh=10.811,lh=19.019,Fg=(lh+oh)/2,Og=lh-oh,Bg=3.31,rw=dn(8860198),aw=An(9526337),sw=ah(10728645),af={half:Ng,back:oh,front:lh,mid:Fg,len:Og,ht:Bg,floor:-2.816};var sf=[[-3.42,2.09,11.81,.457,1],[.859,2.14,15.12,.561,1],[4.107,2.03,12.46,.688,2],[-4.131,2.184,16.196,.31,1]];var Jn=4.92,_i=2.6,Vg=2.94,Kt=2.05,ri=.16,ch=1.67,En=.35,Yr=1.09,Hg={w:Jn,d:_i,h:Vg,c:Kt,door:ri,gap:ch,front:En,fw:Yr},Wg=.795,Cn=.849,Qt=.105,Rn=-.021;var qg=[3.975,.775,.08],Xg=[-3.335,.5,-1.18],Bs=En-Yr*.5+.035,Zr=Yr-.073,Vs=_i-.039,jg={lead:Bs,span:Zr,hingeZ:Vs},Yg=[{p:[-.12,1.834,-2.678],w:1.46,h:.98,n:[0,0,1],power:3.8},{p:[4.991,1.775,-.52],w:1.18,h:.93,n:[-1,0,0],power:3.6},{p:[-4.991,1.775,-.68],w:.9,h:.87,n:[1,0,0],power:2.85},{p:[.35,1.612,2.88],w:.39,h:.44,n:[0,0,-1],power:1.1},{p:[.35,1.05,10.94],w:.96,h:1.34,n:[0,0,-1],power:5.9},{p:[-4.294,-2.816+1.662,19.28],w:.527,h:.965,n:[0,0,-1],power:6.6},{p:[4.586,-2.816+1.66,19.28],w:.553,h:.926,n:[0,0,-1],power:6.93},{p:[2.36,-2.816+.098,19.18],w:1.37,h:.101,n:[0,0,-1],power:7.82}],ka=[{p:[.17,2.135,-.23],r:.176,power:.97,up:.26,c:1},{p:[-.675,1.325,.04],r:.088,power:.135,up:.06,c:2},{p:[3.63,1.345,-.414],r:.07,power:.263,up:.17,c:2},{p:[-2.6,1.295,-1.95],r:.127,power:.372,up:.35,c:2},{p:[.34,2.275,3.75],r:.142,power:.442,up:.17,c:2},...sf.map(([i,e,t,n,r])=>({p:[i,-2.816+e,t],r:.158,power:n,up:.235,c:r}))],uw={...Hg,surfaceY:Wg,littleY:Cn,paperScale:Qt,originZ:Rn,machine:qg,bed:Xg,gate:jg,lamps:ka,lights:Yg};var Zg=`
in vec4 pigment;
in vec4 energy;
uniform vec4 layers[40];
uniform vec3 printAt;
uniform vec3 elderPivot,reachPivot;
uniform float throughCloth,wristFlex;
uniform vec2 coat[40];
centroid out vec3 wpos,wn;
centroid out vec2 coords;
centroid out vec4 dye;
flat out int kind;
flat out int mode;
flat out vec4 spec;
flat out vec2 response;
centroid out vec4 en;
void main(){
 vec3 pt=position,nn=normal;
 if(wristFlex>.001&&position.y<.058){
  vec3 pivot=modelMatrix[3].xyz;
  if(abs(pivot.z-17.7)<1.21&&(distance(pivot,reachPivot)<.001||distance(pivot,elderPivot)<.001)){
   float x=wristFlex*smoothstep(.007,.098,.058-position.y);
   float a=.558*x;
   mat2 bend=mat2(cos(a),sin(a),-sin(a),cos(a));
   pt.yz=bend*(pt.yz-vec2(.058,0.))+vec2(.058,0.);
   nn.yz=bend*nn.yz;
  }
 }
 vec4 p=modelMatrix*vec4(pt,1.);
 wn=normalize(normalMatrix*nn)*mat3(viewMatrix);
 int m=int(pigment.a*255.+.5);kind=m&63;mode=m>>6;
 if(throughCloth>.0005&&kind==9&&mode!=1&&abs(p.z-17.926)<.049){
  vec2 coord=p.xy-printAt.xy;
  float d=length(coord*vec2(1.16,.921));
  float arc=atan(coord.y,coord.x);
  float r=exp(-d*d*28.);
  float pinch=sin(arc*9.+2.*d)+.531*sin(arc*15.-7.*d)+.36*sin(arc*22.-d);
  float b=throughCloth*r;
  p.z-=b*(.104+.094*pinch*d);
  wn=normalize(wn-vec3(coord*(3.9+.91*pinch)*b,0.)*sign(wn.z));
 }
 wpos=p.xyz;
 spec=layers[kind];response=coat[kind];
 dye=vec4(pigment.rgb*pigment.rgb,1.);
 coords=uv*spec.y;
 en=mode==2?vec4((energy.xz+energy.yw*256.)/257.,0.,0.):energy;
 if(mode==1&&en.a>.0001)en.xyz=normalize(normalMatrix*(en.xyz*2.-1.))*mat3(viewMatrix);
 gl_Position=projectionMatrix*viewMatrix*p;
}
`,La=`
float sat(float x){return clamp(x,0.,1.);}
vec3 displayColor(vec3 x){
 x=max(vec3(0.),x*exposure);
 vec3 m=x*(2.51*x+.06)/(x*(2.32*x+.76)+.17);
 m=clamp(m,0.,1.);
 return pow(m,vec3(.475));
}
`,Kg=`
precision highp sampler2DArray;
uniform sampler2DArray surface;
uniform sampler2D illum;
uniform mat4 fromLight;
uniform highp sampler2DShadow coatDepth;
uniform vec3 coatLamp;
uniform mat4 coatLight;
uniform float coatOpacity;
uniform highp sampler2DShadow contactDepth;
uniform vec3 maFeet,palmAt,headAt,coatAt,clothRim;
uniform vec4 crawl,reachOut,keyLight;
uniform vec3 patchLight;
uniform float patchAmount;
uniform vec3 printAt;uniform float throughCloth;
uniform float shadowQuality,threadGlow,localShadow,boxLit;
uniform vec3 reachLight,parlor;
uniform vec4 burning;
uniform mat4 enlarger;
uniform float lampMap,streetLight;
uniform highp sampler2DShadow occluders;
uniform vec3 switches,ambient,ceiling,bulbs;
uniform float big,night,time,exposure,flash;
uniform vec4 lamps[9];
centroid in vec3 wpos,wn;
centroid in vec2 coords;
centroid in vec4 dye;
flat in int kind;
flat in int mode;
flat in vec4 spec;
flat in vec2 response;
centroid in vec4 en;
out vec4 outputColor;
${La}
vec3 relief(vec3 n,vec3 d,vec2 uv,vec2 nr){
 vec3 p=dFdx(d),q=dFdy(d);
 vec2 a=dFdx(uv),b=dFdy(uv);
 vec3 t=cross(q,n),s=cross(n,p);
 vec3 T=t*a.x+s*b.x,B=t*a.y+s*b.y;
 float k=inversesqrt(max(1.e-19,max(dot(T,T),dot(B,B))));
 return normalize(n+(T*nr.x+B*nr.y)*k);
}
float rnd(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
vec3 shine(vec3 v,vec3 n,vec3 L,float rough,vec3 f,float radius){
 vec3 H=normalize(v+L);
 float NL=sat(dot(n,L)),NV=max(dot(n,v),.001),NH=sat(dot(n,H)),VH=sat(dot(v,H));
 float a=max(.001,rough*rough+radius*.6),a2=a*a,q=NH*NH*(a2-1.)+1.;
 float D=a2/(q*q+.00001);
 float t=.5*a,u=NV*(1.-t)+t,b=NL*(1.-t)+t;
 vec3 F=f+(1.-f)*pow(1.-VH,5.);
 return (D*NL/max(.002,4.*u*b))*F;
}
float coatCast(vec3 p,vec3 n,vec3 rel){
 vec4 q=coatLight*vec4(p+n*.007,1.);
 if(q.w<.1)return 0.;
 vec3 b=q.xyz/q.w*.5+.5;
 float rim=max(abs(b.x-.5),abs(b.y-.5));
 if(rim>.499||b.z<.001||b.z>.9999)return 0.;
 float g=dot(n,normalize(coatLamp-p));
 float f=1.-smoothstep(.406,.498,rim);
 float r=.00283+.0038*smoothstep(.33,3.84,length(rel));
 b.z-=.00016;
 float hit=texture(coatDepth,b)*2.;
 hit+=texture(coatDepth,b+vec3(-r,r*.5,.0));
 hit+=texture(coatDepth,b+vec3(-r*.5,-r,.0));
 hit+=texture(coatDepth,b+vec3(r,-r*.5,.0));
 hit+=texture(coatDepth,b+vec3(r*.5,r,.0));
 return (1.-hit/6.)*f*(.26+.74*smoothstep(-.03,.57,g))*(1.-smoothstep(1.29,5.,length(rel)));
}
float getShadow(vec3 p,vec3 n){
 vec3 b=(fromLight*vec4(p+n*(localShadow<.55?.00163:localShadow<1.5?.00047:localShadow<2.5?.00087:localShadow<3.5?.00293:.000437),1.)).xyz*.5+.5;
 b.z-=.00068;
 float r=.00185;
 if(max(abs(b.z-.5),max(abs(b.x-.5),abs(b.y-.5)))>.497)return 1.;
 float a=texture(contactDepth,b)*2.;
 a+=texture(contactDepth,b+vec3(-r,r*.5,.0));
 a+=texture(contactDepth,b+vec3(-r*.5,-r,.0));
 a+=texture(contactDepth,b+vec3(r,-r*.5,.0));
 a+=texture(contactDepth,b+vec3(r*.5,r,.0));
 return a/6.;
}
float projectionShadow(vec4 q){
 vec3 p=q.xyz/q.w*.5+.5;
 if(q.w<=.02||p.z>1.||p.z<.0||max(abs(p.x-.5),abs(p.y-.5))>.498)return 1.;
 p.z-=.000154;
 float r=.0012+.0013*smoothstep(.5,4.,q.w);
 float f=texture(occluders,p)*2.;
 f+=texture(occluders,p+vec3(-r,r*.5,.0));
 f+=texture(occluders,p+vec3(r*.5,r,.0));
 f+=texture(occluders,p+vec3(r,-r*.5,.0));
 f+=texture(occluders,p+vec3(-r*.5,-r,.0));
 return f/6.;
}
float tiny(vec3 p,vec3 n,vec3 source){
 vec3 delta=source-p;
 float d=dot(delta,delta);
 float fall=.0031/(.001+d);
 return fall*(.33+.67*sat(dot(n,normalize(delta))));
}
vec3 directEst(vec3 n,vec3 p,int i){
 vec3 d=lamps[i].xyz-p;
 float d2=dot(d,d)+.018;vec3 L=d*inversesqrt(d2);
 return vec3(sat(dot(n,L))*lamps[i].w*max(i==0?.27:.16,sat(.62+.75*L.y))/d2);
}
void main(){
 vec3 N=normalize(wn)*(gl_FrontFacing?1.:-1.);
 vec3 p=wpos,toEye=cameraPosition-p;
 float dist=length(toEye);vec3 v=toEye/max(.0001,dist);
 vec4 pat=texture(surface,vec3(coords,spec.x));
 vec2 slopes=pat.gb*2.-1.;
 vec3 n=relief(N,p,coords,slopes*spec.z*.73);
 vec3 albedo=dye.rgb*max(.14,pat.r*2.);
 float rough=clamp(spec.w+(pat.a-.5)*.55,.08,.99),metal=response.x;
 vec4 sampleE=mode==2?texture(illum,en.xy):en;
 vec3 E=sampleE.rgb*sampleE.rgb*9.;
 float ao=sampleE.a;
 bool shop=p.z>10.795;
 int side=(p.x<-2.)?3:(p.x>2.)?2:(p.z>2.64?4:1);
 if(shop)side=p.x>2.78&&p.z<13.819?7:p.x<-1.44?(p.z<13.97?5:8):6;
 float lamp=shop?parlor.y:side==3?switches.x:(side==2?switches.z:(side==4?.76:switches.y));
 vec3 lp=lamps[side].xyz,l=lp-p,mainL=lamps[0].xyz-p;
 vec3 wp=shop?vec3(p.x<.26?-4.294:4.586,-1.154,19.28):side==2?vec3(4.99,1.79,-.52):side==3?vec3(-5.,1.79,-.68):side==4?vec3(.35,1.05,10.94):vec3(-.12,1.83,-2.72);
 if(shop)mainL=(side==7?lamps[6].xyz:lp)-p;
 if(mode==1||mode==3){
  ao=(en.a>.0001&&mode==1)?(.12+.88*en.a):.92;
  vec3 bent=(en.a>.0001&&mode==1)?normalize(mix(N,en.rgb,.46)):N;
  E.x=(.096+.76*sat(dot(bent,normalize(wp-p))))*5./(3.+dot(wp-p,wp-p));
  E.y=directEst(bent,p,0).x*(side==1?1.:.10);
  E.z=directEst(bent,p,side).x;
  if(shop){
   E.x+=.061;
   E.y=directEst(bent,p,side==7?6:side).x*(side==7?.15:1.);
   E.z=directEst(bent,p,7).x*float(p.x>2.37);
  }
  E*=.14+.86*ao*ao;
 }
 float ao2=ao*ao;
 vec3 dv=n-N;
 vec3 d=normalize(wp-p),l0=normalize(mainL),l1=normalize(l);
 E*=clamp(1.+vec3(dot(dv,d),dot(dv,l0),dot(dv,l1))*1.1,.57,1.48);
 vec3 sky=ambient*(night+flash),key=big*ceiling,task=lamp*bulbs;
 if(shop){
  sky=vec3(.397,.662,.826)*(.754+flash*.67);
  key=parlor.x*vec3(1.24,.68,.31);
  task=parlor.y*vec3(1.413,.496,.178);
 }else if(side==1)task*=1.52;
 vec3 indirect=sky*(.055+.048*sat(n.y*.5+.5))+.031*key+task*.022;
 vec3 irradiance=(sky*E.x+key*E.y+task*E.z)*(.49+.51*ao)+indirect*(.10+.90*ao2);
 if(side==4){
  float h=smoothstep(4.023,7.68,p.z);
  irradiance*=mix(vec3(1.),vec3(.77,.84,.946),h);
  irradiance+=vec3(.019,.029,.032)*ao*(.56+.44*sat(n.y));
  irradiance*=mix(.51,1.,smoothstep(-5.,-1.7,p.y));
 }
 vec3 F0=mix(vec3(.043*response.y),dye.rgb,metal);
 // Shift the bounced light toward the woodwork instead of pure white.
 irradiance*=mix(vec3(.95,.981,1.014),vec3(1.13,.991,.887),sat(E.z*1.5));
 vec3 b=albedo*irradiance*(1.-metal*.74);
 // Blur the specular lobe by the angular extent of each source.
 float r0=length(mainL),r1=length(l);
 vec3 spec0=shine(v,n,l0,rough,F0,.157/max(r0,.16))*key*min(3.,1.2/(r0*r0+.022))*sat(E.y*(2.+2.*r0*r0)+.021);
 vec3 spec1=shine(v,n,l1,rough,F0,.08/max(r1,.035))*task*min(3.,lamps[side].w/(r1*r1+.008))*sat(E.z*(3.+9.*r1*r1)+.017);
 vec3 R=reflect(-v,n);
 float grazing=pow(1.-sat(dot(v,n)),4.);
 float up=sat(R.y*.55+.5);
 vec3 env=mix(vec3(.22,.15,.12),vec3(.44,.48,.5),up);
 float specLevel=(.055+.68*E.x+.23*E.y*big+.29*E.z*lamp);
 float skyW=1.-sat(dot(R,d)),rw=rough*rough+.48/(.6+length(p-wp));
 vec3 reflected=(env*specLevel+sky*(.46+1.4*E.x)*exp(-skyW/(rw*rw+.008)))*(1.-rough*.83)*(F0+grazing*(1.-F0)*.68)*ao2;
 vec3 c=b+reflected+spec0+spec1;
 if(shop){
  vec3 delta=p-vec3(-2.106,-1.788,14.068);
  if(delta.z>.083&&delta.z<4.116&&parlor.z>.001){
   vec4 f=enlarger*vec4(p,1.);
   float radius=length(f.xy)/max(.01,f.w);
   float iris=1.-smoothstep(.745,.916,radius);
   if(iris>.001){
    vec3 lampDir=normalize(-delta);
    float proj=lampMap>.5?projectionShadow(f):1.;
    float fall=mix(.863,1.83,1.-smoothstep(.1,3.97,delta.z));
    float heat=sat(.13+dot(n,lampDir)*.972);
    if(abs(p.z-17.926)<.043)heat=max(heat,.63);
    float direct=iris*parlor.z;
    if(mode==1&&throughCloth>.0&&p.z>17.05)direct*=mix(1.,.29,throughCloth);
    if(mode==1&&keyLight.w>.01&&length(cameraPosition-p)<.561)direct*=.24;
    float d=.72+.28*(1.-radius*radius);
    c*=mix(1.,.41,iris*(1.-proj)*smoothstep(.46,2.74,delta.z));
    vec3 gold=mix(vec3(1.24,.86,.439),vec3(1.38,.565,.178),sat(radius));
    c+=gold*direct*(albedo*(.076+.944*proj*d*fall*heat)+.361*proj*shine(v,n,lampDir,rough,F0,.016));
   }
  }
  if(throughCloth>.002&&abs(p.z-17.926)<.66){
   vec2 c0=p.xy-printAt.xy;
   float radius=length(c0);
   float b=throughCloth*exp(-radius*radius*28.);
   if(kind==9&&mode!=1){
    float fold=atan(c0.y,c0.x);
    float line=exp(-radius*radius*257.);
    c*=1.-b*(.301+.084*sin(14.*fold+27.*radius)*smoothstep(.028,.088,radius)+.31*line);
    c+=vec3(.051,.016,.003)*b;
   }
   if(mode==1){
    float end=length(p-printAt);
    float fill=(.09+.893*max(0.,dot(n,normalize(vec3(.54,.56,-.29))))+.21*sat(n.z+.2))*exp(-end*end*2.191);
    vec3 light=vec3(1.31,.795,.445)*fill;
    c+=albedo*light*(.49+.51*ao)*throughCloth;
    c+=.047*light*pow(1.-max(0.,dot(v,n)),2.)*throughCloth;
   }
  }
  if(patchAmount>.002&&mode==1){
   vec3 r=p-patchLight;
   float nearPatch=patchAmount*exp(-dot(r,r)*42.);
   float light=sat(.418+dot(n,normalize(cameraPosition+vec3(-.215,.191,.0)-p)));
   c+=vec3(1.,.705,.442)*nearPatch*(albedo*(.176+.911*light)+.064*pow(max(0.,dot(n,v)),7.));
   c*=1.-max(0.,.31*nearPatch*(1.-smoothstep(-.025,.0,r.y)));
  }
  if(keyLight.w>.001){
   vec3 keyVec=p-keyLight.xyz;
   float rr=dot(keyVec,keyVec);
   float shine=keyLight.w*exp(-rr*311.);
   if(mode==1&&rr<.009){
    if(kind==5||kind==6||kind==7||kind==26){
     float distant=smoothstep(.39,1.215,length(cameraPosition-p));
     float carve=dot(n,normalize(vec3(.447,.706,.604)));
     float edge=pow(sat(dot(n,v)),13.);
     vec3 tint=vec3(1.03,.732,.394);
     c*=mix(.642,.93,distant);
     c+=shine*(.024+.853*albedo)*tint*(.591+.519*sat(carve)+.34*distant);
     c+=shine*vec3(.117,.069,.031)*edge;
     c+=shine*vec3(.887,.512,.201)*pow(1.-abs(carve-.456),21.);
    }else if(kind==39||kind==36||kind==19){
     c*=1.-.329*exp(-rr*1466.);
     c+=vec3(.146,.048,.014)*shine*albedo;
    }
   }
   if(mode!=1&&rr<.132){
    c+=vec3(.127,.063,.012)*keyLight.w*exp(-rr*66.)*(.166+.83*albedo);
    c*=1.-.47*exp(-rr*1151.);
   }
  }
  vec2 w=vec2(p.x-2.36,p.z-19.);
  float g=exp(-w.x*w.x*.64-w.y*w.y*.207);
  float street=smoothstep(-1.,.0,w.y)*.36+.18;
  c+=vec3(.33,.639,.932)*g*albedo*(.13+street+streetLight*.501)*ao;
 }
 vec3 home=abs(p-vec3(0.,1.,-.021));
 if(home.x<.602&&home.z<.392&&home.y<.219){
  float fill=tiny(p,n,vec3(-.0623,.972,-.025))*switches.y;
  fill+=tiny(p,n,vec3(-.269,.989,.184))*switches.x;
  fill+=tiny(p,n,vec3(.36,.983,.182))*switches.z;
  float s=shadowQuality>.1&&localShadow>=0.&&localShadow<.5?getShadow(p,n):1.;
  vec3 rel=p-maFeet;
  float density=exp(-293.*abs(rel.y)-1008.*dot(rel.xz,rel.xz));
  vec3 diff=p-palmAt;
  density+=.38*exp(-62.*abs(diff.y)-340.*dot(diff.xz,diff.xz));
  c*=mix(.4,1.,s)*max(.17,1.-density);
  c+=albedo*vec3(1.19,.684,.352)*min(.96,fill)*ao*(.25+.75*s);
  if(mode==1){
   // Diffuse return from the warm paper floor and the lamp directly above the model.
   float edge=.63+.37*n.y;
   c+=albedo*(.076+.113*switches.y+.15*big)*vec3(1.,.732,.486)*ao*edge;
  }
 }
 if(p.x < -3.42 && p.z > 1.775 && p.y<1.994 && boxLit>.004){
  vec3 dir=vec3(-3.787,1.632,1.936)-p;
  float fade=1.-smoothstep(.348,.718,length(dir*vec3(1.29,.94,1.18)));
  float direct=sat(dot(n,normalize(dir)));
  float sh=localShadow>1.5&&localShadow<2.5?getShadow(p,n):1.;
  float occ=exp(-71.*abs(p.y-maFeet.y)-987.*dot(p.xz-maFeet.xz,p.xz-maFeet.xz));
  fade*=boxLit*(1.-.814*occ);
  c+=vec3(1.18,.763,.448)*fade*ao*(albedo*(.094+(.121+.472*sh)*direct)+sh*.419*shine(v,n,normalize(dir),rough,F0,.202));
 }
 if(localShadow>.5&&localShadow<1.5 && (length(p-maFeet)<.238||length(p-palmAt)<.139)){
  float s=getShadow(p,n);
  vec3 r=p-maFeet;
  float contact=exp(-207.*abs(r.y)-1746.*dot(r.xz,r.xz));
  float reach=1.-smoothstep(.153,.238,length(r));
  float key=sat(dot(n,reachLight));
  c*=mix(1.,(.52+.48*s)*(1.-.78*contact),reach);
  c+=vec3(1.08,.786,.543)*ao*reach*(.235*albedo*(.17+s*key)+.28*shine(v,n,reachLight,rough,F0,.117)*s);
  c+=vec3(.032,.081,.121)*albedo*reach*sat(dot(n,vec3(-.46,.6,-.632)))*ao*(.39+.67*grazing);
 }
 if(localShadow>2.5){
  vec3 offset=p-maFeet;
  float adult=1.-smoothstep(1.14,1.64,length(offset-vec3(0.,.801,0.)));
  if(adult>.001){
   float shade=getShadow(p,n);
   float eye=1.-smoothstep(.091,.206,length(headAt-p));
   float spot=exp(-34.*abs(offset.y)-7.86*dot(offset.xz,offset.xz));
   float wrap=sat(.24+.76*dot(n,reachLight));
   float light=shop?.273:.133+.113*switches.y;
   float foot=(1.-.644*spot);
   c*=mix(1.,foot*(.588+.412*shade),adult);
   if(mode==1){
    vec3 spill=shop?vec3(.095,.167,.199):vec3(.069,.128,.157);
    vec3 source=mix(vec3(1.03,.762,.495),vec3(1.15,.862,.699),eye);
    c+=adult*ao*albedo*(wrap*shade*light+.033*eye+.023*wrap)*source;
    c+=adult*ao2*albedo*spill*(.048+.28*sat(dot(n,-reachLight))+.461*grazing);
    c+=source*adult*shade*ao2*light*.441*shine(v,n,reachLight,rough,F0,.237);
   }
  }
 }
 if(length(headAt-p)<.014&&mode==1)c+=albedo*(.026+.04*switches.y)*vec3(1.05,.899,.742)*ao;

 if(kind==19||kind==32||kind==36||kind==39){
  float facing=sat(dot(v,n));
  vec3 wrap=vec3(.109,.046,.031)*(1.-facing)*(.43+lamp*.55+big*.31);
  c+=albedo*(vec3(.063,.041,.025)+wrap)*(.86+.14*sky)*(.19+.81*ao2);
 }
 if(kind==25&&mode==1){
  float rim=pow(1.-abs(dot(n,v)),2.8);
  float sheen=sat(.27+n.y*.86+dot(d,n)*.65);
  vec3 edge=vec3(.094,.153,.179)*(.48+.52*ao);
  c+=edge*(.47+pat.r)*(.321*rim+.124*sheen*sheen);
  if(crawl.w>.0&&p.z>1.21&&p.y<.72){
   float dark=1.-smoothstep(.0,.29,p.y);
   c*=mix(vec3(1.),vec3(.489,.366,.321),dark*.89);
  }
  c+=vec3(.094,.044,.012)*pow(sat(dot(l0,R)),26.)*pat.r;
 }
 if(kind==37){
  float twist=.15*sin(coords.y*969.+coords.x*348.+time*.53);
  float lit=.36+.44*sat(n.y)+.096*sin(coords.y*158.+time*4.2)+twist;
  c*=.875+twist;c+=albedo*lit*(.193+.546*threadGlow)+vec3(.068,.011,.002)*threadGlow;
 }
 if(kind==20)c+=albedo*1.25;
 if(kind==38)c+=albedo*parlor.z*4.32;
 if(kind==21)c+=albedo*(shop?parlor.x:big)*3.5;
 if(kind==22)c+=albedo*lamp*5.;
 if(kind==23)c=albedo*sky*2.3;
 if(kind==29)c+=albedo*(.1+night*.85);
 if(kind==30)c+=albedo*(p.x<-.215?switches.x:(p.x>.215?switches.z:switches.y))*2.09;
 // Warm corridor light grazes the bolt through the transom.
 float crossLight=exp(-dot((p-vec3(.818,1.335,2.417))*vec3(2.66,2.,2.42),(p-vec3(.818,1.335,2.417))*vec3(2.66,2.,2.42)));
 c+=crossLight*(.28+.72*sat(.49*n.x+.71*n.y-.43*n.z))*(albedo*.34+F0*.14)*vec3(1.1,.681,.29);
 if(mode!=1){
  vec3 foot=p-coatAt;
  float scale=abs(coatAt.y-.849)<.117?9.524:1.;
  float shadow=exp(-dot(foot.xz,foot.xz)*4.61*scale*scale-17.36*abs(foot.y)*scale);
  if(coatOpacity>.02&&dot(foot,foot)<27.3)c*=1.-coatCast(p,N,foot)*coatOpacity;
  vec3 hem=p-clothRim;
  shadow+=.67*exp(-dot(hem,hem)*37.*scale*scale);
  if(crawl.w>.001&&p.y<.069&&p.z>.532){
   vec2 head=vec2(.524,2.56),d=crawl.xz-head;
   float along=sat(dot(p.xz-head,d)/max(.000001,dot(d,d)));
   vec2 rr=p.xz-(head+d*along);
   float h=mix(.04,crawl.y,along);
   float soft=15.+h*73.;
   shadow+=.81*crawl.w*exp(-dot(rr,rr)*(max(26.,143.-2.94*soft))-2.49*h-7.*abs(p.y));
   vec2 side=p.xz-reachOut.xz;
   shadow+=reachOut.w*.71*exp(-dot(side,side)*133.-reachOut.y*1.419);
  }
  c*=max(.18,1.-shadow*.78);
 }
 if(burning.x>.00001){
  // During the fire the source is a line along the workshop lintel, then spilled cloth at the table.
  vec3 focus=vec3(1.825,clamp(p.y,.514,1.581),clamp(p.z,-.534,.651));
  vec3 mark=vec3(clamp(p.x,-.88,-.42),1.218,-.194);
  vec3 blaze=focus-p, lamp=mark-p;
  vec3 along=vec3(-1.419,1.112,2.223)-p;
  vec3 coal=vec3(-.475,2.73-.832*burning.w,2.067)-p;
  float over=1.-smoothstep(-2.18,-1.947,p.x);
  float wall=1.-smoothstep(2.514,2.663,p.z);
  float drip=sat(burning.y)*.724;
  float room=mix(1.,(.109+drip*(1.-smoothstep(.58,1.28,abs(p.z-.16)))),over);
  float central=wall*room;
  float where=dot(lamp,lamp),wood=dot(along,along),r=dot(blaze,blaze);
  float amb=.036+.12*room+.29*exp(-abs(p.y-2.761)*2.6)*room;
  float fireLight=1.82*(.119+.881*sat(dot(n,normalize(blaze))))/(r+.174);
  fireLight+=.638*(.14+.86*sat(dot(n,normalize(lamp))))/(where+.16);
  fireLight+=.619*(.148+.852*sat(dot(n,normalize(along))))/(wood+.11);
  fireLight+=.44*(.163+.837*sat(dot(n,normalize(coal))))*burning.w/(dot(coal,coal)+.115);
  fireLight*=central;
  vec3 fire=vec3(1.992,.427,.071)+vec3(.17,.236,.052)*sat(fireLight*.77);
  vec3 highlight=shine(v,n,normalize(blaze),rough,F0,.411/max(.07,sqrt(r)))*1.31/(.23+r);
  highlight+=shine(v,n,normalize(lamp),rough,F0,.173/max(.1,sqrt(where)))*.52/(.14+where);
  c+=fire*burning.x*((amb+fireLight)*albedo*(.21+.79*ao)+highlight*central);
 }
 float fog=1.-exp(-.0098*dist);
 c=mix(c,vec3(.125,.146,.158)*night+.024*big,fog);
 vec3 f=displayColor(c);
 f+=(rnd(gl_FragCoord.xy)-.5)*.004;
 outputColor=vec4(f,1.);
}
`;function of(i){let e=(a,s,o)=>new le(a,s,o),t=a=>({value:a}),n={patchAmount:t(0),patchLight:t(e(0,0,0)),keyLight:t(new Wt(0,0,0,0)),crawl:t(new Wt(0,0,0,0)),reachOut:t(new Wt(0,0,0,0)),burning:t(new Wt),wristFlex:t(0),reachPivot:t(e(30,30,30)),elderPivot:t(e(30,30,30)),printAt:t(e(22,42,31)),throughCloth:t(0),coatDepth:t(null),coatLamp:t(e(0,0,0)),coatOpacity:t(0),coatLight:t(new ht),coatAt:t(e(30,30,30)),clothRim:t(e(30,30,30)),threadGlow:t(0),boxLit:t(0),parlor:t(e(.63,.16,.95)),streetLight:t(0),lampMap:t(0),enlarger:t(new ht),occluders:t(null),surface:t(i.looks),illum:t(i.lm),exposure:t(1.18),night:t(.49),big:t(0),time:t(0),switches:t(e(.04,1,.09)),ambient:t(e(.51,.934,1.14)),ceiling:t(e(1.08,.694,.41)),bulbs:t(e(1.28,.654,.285)),layers:t(Ol.map(a=>new Wt(...a.slice(0,4)))),coat:t(Ol.map(a=>new Je(...a.slice(4)))),lamps:t(ka.map(a=>new Wt(...a.p,a.power)))};return{material:new Jt({vertexShader:Zg,fragmentShader:Kg,glslVersion:zi,uniforms:n,side:$t}),u:n}}var Jg=`
in vec4 pigment;
out vec3 pos,norm,albedo;
out vec2 ctx;
flat out int kind;
void main(){
 vec4 p=modelMatrix*vec4(position,1.);
 pos=p.xyz;norm=normalize(normalMatrix*normal)*mat3(viewMatrix);
 albedo=pigment.rgb*pigment.rgb;ctx=uv;
 kind=int(pigment.a*255.+.5)&63;
 gl_Position=projectionMatrix*viewMatrix*p;
}
`,Qg=`
precision highp sampler2DArray;
uniform sampler2DArray surface;
uniform highp sampler2D lake;
uniform mat4 returnSky;
uniform float exposure,night,flash,time,pass,amber;
in vec3 pos,norm,albedo;
in vec2 ctx;
flat in int kind;
out vec4 frag;
${La}
float sq(float x){return x*x;}
float dot2(vec2 x){return dot(x,x);}
float hash(vec2 p){
 vec3 k=fract(p.xyx*vec3(.1097,.1161,.1373));
 k+=dot(k,k.yxz+33.33);
 return fract((k.x+k.y)*k.z);
}
vec3 nearLight(vec3 P,vec3 src,vec3 N,vec3 R,float roughness,float s){
 vec3 d=src-P;
 float r2=dot(d,d);
 vec3 l=d*inversesqrt(.03+r2);
 float bright=sat(dot(l,N));
 float shine=pow(sat(dot(l,R)),roughness);
 return vec3((.044+bright*.956+.635*shine*s)/(1.+r2));
}
float ring(vec2 p,float z,float speed){
 vec2 c=floor(p),d=fract(p)-.5;
 float phase=hash(c);
 float t=fract(time*speed+phase);
 float r=length(d)+t*t*.064;
 return smoothstep(.65,.98,phase)*sin((r-t*.33)*63.)*(1.-t)*exp(-311.*sq(r-t*.45));
}
void main(){
 vec3 P=pos;
 if(pass>.5&&P.y<-2.88)discard;
 vec3 D=P-cameraPosition;
 float dist=length(D);
 D/=max(.001,dist);
 vec3 N=normalize(norm);if(dot(N,D)>0.)N*=-1.;
 vec3 al=albedo;
 bool street=P.y< -2.865&&abs(N.y)>.984;
 bool road=P.y< -2.981;
 bool glass=kind==15,autoPaint=kind==24;
 bool metal=kind==6||kind==7;
 bool van=P.z>21.12&&P.z<24.29&&P.x>-3.2&&P.x<2.08&&P.y>-2.973;
 bool city=P.z>27.1;
 vec2 bodyUV=abs(N.y)>.711?P.xz:abs(N.z)>.553?P.xy:P.zy;
 vec4 tex=texture(surface,vec3(bodyUV*vec2(.824,.712),street?8.:1.));
 vec4 grime=texture(surface,vec3(bodyUV*vec2(.25,.068),1.));
 float stain=tex.r-.5+(grime.r-.5)*1.43;
 if(!glass&&kind!=29&&kind!=20)al*=1.+stain*((autoPaint||metal)?.326:1.36);
 vec3 diffuse=vec3(.379,.532,.736)*(.681+.376*night+flash*.93);
 vec3 warm=vec3(1.,.512,.187);
 vec3 sky=vec3(.557,.695,.761)*(.61+.6*night+flash*.91);
 float up=sat(.46+.54*N.y);
 vec3 R=reflect(D,N);
 float cloud=pow(sat(dot(N,normalize(vec3(-.58,.73,.24)))),2.);
 float runoff=sat(.23+tex.r*.51+grime.r*.33);
 vec3 bounce=vec3(.11,.088,.061)*sat(1.-N.y)*(.44+.59*runoff);
 float shadow=1.-.649*exp(-sq((P.y+2.98)*3.6));
 if(city)shadow*=.74+.26*smoothstep(-2.6,4.,P.y);
 vec3 L=diffuse*(.261+up*up+.38*cloud)*shadow+bounce;

 float rough=autoPaint?78.:glass?156.:26.;
 float polish=autoPaint?.498:glass?.9:metal?.418:.117;
 L+=warm*nearLight(P,vec3(1.93,-.751,29.17),N,R,rough,polish)*5.8;
 L+=vec3(.69,.929,1.)*nearLight(P,vec3(-5.56,-.72,29.32),N,R,rough,polish)*2.8;
 L+=warm*nearLight(P,vec3(5.33,1.727,27.626),N,R,rough,polish)*7.61;
 L+=vec3(.962,.649,.385)*nearLight(P,vec3(2.34,-.32,18.03),N,R,rough,polish)*2.13;
 if(!van&&P.z<24.396){
  vec3 src=vec3(1.6,-2.347,21.64);
  float focus=sat(dot(normalize(P-src),normalize(vec3(.8,-.446,-.347))));
  L+=vec3(.973,.71,.472)*nearLight(P,src,N,R,rough,polish)*sq(sq(focus))*5.672;
  L+=vec3(1.,.327,.056)*nearLight(P,src+vec3(-.148,.07,-.17),N,R,rough,polish)*amber*1.421;
 }
 float v=sat(-dot(D,N)),fr=pow(1.-v,3.65);
 vec3 c=al*L;
 if(van){
  float window=smoothstep(-.13,.063,R.y);
  float lip=smoothstep(.285,.57,R.y)*(.61+.39*cos(P.x*6.));
  vec3 env=mix(diffuse*.11+warm*.063,sky*.51,window)+lip*.148;
  c+=env*(.069+.573*fr)*(.17+polish*1.476);
  c*=.782+.232*smoothstep(-2.598,-2.03,P.y);
  if(autoPaint||glass)c+=vec3(.983,.762,.496)*pow(sat(dot(R,normalize(vec3(.31,.25,-.43)))),57.)*.517;
  c+=al*.037;
  if(glass)c=c*.563+vec3(.012,.021,.023)*smoothstep(.18,.376,R.y+.031*stain);
  if(autoPaint)c*=.826+.12*smoothstep(-2.34,-1.83,P.y);
 }
 if(glass)c+=sky*(.02+fr*.21)+.027*tex.g;
 if(metal)c+=sky*(.023+.16*fr);
 if(kind==29)c+=al*2.63;
 if(kind==20)c+=al*(.397+3.842*amber);

 float fog=1.-exp(-dist*.0094-.00081*dist*dist);
 c=mix(c,sky*(.54+.263*max(0.,D.y)),fog);
 vec3 final=displayColor(c);
 if(pass<.5&&street){
  vec2 j=mat2(.978,.205,-.205,.978)*(P.xz-vec2(-.405,22.649));
  float occ=1.-.706*(1.-smoothstep(.66,1.42,max(abs(j.x)*.438,abs(j.y))+.079*abs(j.x*j.y)+stain*.044));
  for(int i=0;i<2;i++){
   vec2 x=j-vec2(i==0?-1.36:1.36,-.699);
   occ*=1.-.76*exp(-dot2(x*vec2(1.9,3.4)));
  }
  occ*=1.-.38*exp(-dot2((P.xz-vec2(5.7,20.33))*vec2(.812,1.931)));
  occ*=1.-.36*exp(-dot2((P.xz-vec2(6.12,20.15))*vec2(4.81,7.31)));
  occ*=1.-.36*exp(-dot2((P.xz-vec2(5.052,20.251))*vec2(4.81,7.31)));
  if(P.z<20.391)occ*=.677+.31*smoothstep(18.92,20.379,P.z);
  float drop=ring(P.xz*2.778,0.,.828)+ring(P.xz*4.382+.73,0.,1.512);
  float puddle=smoothstep(.28,.59,texture(surface,vec3(P.xz*.297,8.)).r+(grime.x-.5)*1.4);
  vec2 noise=tex.gb-.5+vec2(drop*.716)+.26*(grime.gb-.5);
  // This projection uses the mirrored camera at wheel height. Mip filtering
  // approximates the wider specular lobe of concrete outside the puddles.
  vec4 ray=returnSky*vec4(P,1.);
  vec2 st=ray.xy/ray.w*.5+.5;
  st+=noise*vec2(.037,.19)*(1.-.511*puddle);
  float lod=2.684-1.463*puddle+abs(drop)*.734;
  vec3 reflected=textureLod(lake,clamp(st,.003,.996),lod).rgb;
  float k=clamp((.169+.313*fr+.244*puddle)*(road?1.:.786),.04,.754);
  final=mix(final*vec3(.977,1.,.998),reflected,k)*occ;
  final+=vec3(.117,.161,.201)*max(0.,drop)*(.218+.78*puddle);
 }
 frag=vec4(final,1.);
}
`;function $g(i){let e=5007,t=Fl(37191),n=new Float32Array(e*4);for(let o=0;o<n.length;o++)n[o]=t();let r=new Ms;r.setIndex([0,2,1,1,2,3]),r.setAttribute("position",new pt([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),r.setAttribute("seed",new Wn(n,4)),r.instanceCount=e;let a=new Jt({uniforms:i,transparent:!0,depthWrite:!1,glslVersion:zi,side:$t,vertexShader:`
  in vec4 seed;
  uniform float time;
  out vec2 st;
  out float opacity;
  void main(){
   float t=fract(seed.z-time*(.855+seed.w*.537));
   float x=seed.x*28.-12.414;
   float z=20.413+seed.y*9.;
   float u=seed.w*seed.w;
   float h=t*9.22-2.96+(.063+.119*u)*position.y;
   float gust=.023+.073*sin(time*.382+.19*z);
   vec3 p=vec3(x+h*gust,h,z);
   vec4 v=viewMatrix*vec4(p,1.);
   v.x+=position.x*max(.0014+.00118*u,-v.z*.00094);
   st=position.xy;
   opacity=(.034+.166*u)*smoothstep(1.,3.6,-v.z)*(1.-smoothstep(9.,17.,-v.z));
   if(x>1.632&&x<3.93&&z<22.1)opacity*=1.58;
   if(z<21.43&&h< -2.88)opacity=0.;
   gl_Position=projectionMatrix*v;
  }
  `,fragmentShader:`
  in float opacity;in vec2 st;out vec4 frag;
  void main(){
   float r=(1.-st.x*st.x)*sin(3.14159*st.y);
   frag=vec4(.779,.886,.959,r*opacity);
  }`}),s=new Bt(r,a);return s.frustumCulled=!1,s.name="\u5DF7\u96E8",s}function lf(i){let{renderer:e,camera:t,scene:n,list:r,u:a}=i,s=new Hn,o={minFilter:Cs,magFilter:ei,generateMipmaps:!0,depthBuffer:!0},l=new ii(892,509,o),c=new ii(512,288,o);l.texture.generateMipmaps=c.texture.generateMipmaps=!0;let u=a.amber={value:0},h={...a,lake:{value:null},returnSky:{value:new ht},pass:{value:0},amber:u},d=new Jt({glslVersion:zi,side:$t,uniforms:h,vertexShader:Jg,fragmentShader:Qg});for(let w of r)w.userData.layer==="street"&&(w.material=d,s.add(w));let p=$g(a);s.add(p);let y=new le,m=new Ct,f=new Ct,g=new ti;g.matrixAutoUpdate=!1,g.matrixWorldAutoUpdate=!1;let x=new ht().makeScale(1,-1,1);x.elements[13]=-5.984;let _=-10,b=-20,P=!1,E=!1,S=!0,T=new ht;function v(w,I){let N=Math.min(1,1520/w,900/I);l.setSize(Math.round(w*N),Math.round(I*N));let U=Math.min(.7,812/w,485/I);c.setSize(Math.round(w*U),Math.round(I*U)),_=-10,b=-20}let A=0;function k(w=!1){t.updateMatrixWorld();let I=a.time.value;u.value=.032+.963*Math.max(0,Math.min(1,11*(Math.sin(I*5.126-.941)-.47)));let N=S&&t.position.z>8.86&&t.getWorldDirection(y).z>-.88;if(!w&&!N)return P=!1,null;let U=i.game?.quality?.tier===2;if(!w&&P&&I-_<(U?.043:.0136))return l.texture;let V=e.getRenderTarget(),Y=e.getClearAlpha();e.getClearColor(m);let q=.467+.251*a.flash.value+.327*a.night.value;f.setRGB(.641*q,.797*q,.887*q),e.setClearColor(f);let X=w||t.position.z>17.65||i.game?.s.store?.shutter>.078;return(!P||!E||X&&(!T.equals(t.matrixWorld)||I-b>.119)||!X&&I-b>.529||w)&&(g.projectionMatrix.copy(t.projectionMatrix),g.projectionMatrixInverse.copy(t.projectionMatrixInverse),g.matrixWorld.multiplyMatrices(x,t.matrixWorld),g.matrixWorldInverse.copy(g.matrixWorld).invert(),h.returnSky.value.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),p.visible=!1,h.lake.value=null,h.pass.value=1,e.setRenderTarget(c),e.render(s,g),h.lake.value=c.texture,h.pass.value=0,b=I,T.copy(t.matrixWorld),E=!0),p.visible=!0,e.setRenderTarget(l),e.render(s,t),e.setRenderTarget(V),e.setClearColor(m,Y),P=!0,_=I,A++,l.texture}return{draw:k,resize:v,buffer:l,lake:c,stage:s,show(w){S=w}}}var Gg=`
in vec4 pigment;
out vec3 wp,wn;
out vec4 albedo;
out vec2 st;
void main(){
 wp=(modelMatrix*vec4(position,1.)).xyz;
 wn=normalize(normalMatrix*normal)*mat3(viewMatrix);
 st=uv;
 albedo=vec4(pigment.rgb*pigment.rgb,float((int(pigment.a*255.+.5)&63)==29));
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,ev=`
in vec3 wp,wn;
in vec4 albedo;
in vec2 st;
out vec4 frag;
uniform float time,night,exposure,flash;
uniform highp sampler2DArray surface;
${La}
void main(){
 vec3 N=normalize(wn);
 vec3 d=wp-cameraPosition;float dist=length(d);
 vec3 dir=d/dist;
 float up=sat(.45+.62*N.y);
 vec3 sky=vec3(.56,.85,1.02)*(.015+night*1.41+flash*1.5);
 float a=texture(surface,vec3(wp.xz*.071+wp.y*.014,1.)).r;
 float b=texture(surface,vec3(st*vec2(.23,.095),1.)).r;
 float w=1.+(a-.5)+(b-.5)*1.36;
 float stone=.23+up*up+.078*dot(N,vec3(-.81,.53,-.37));
 vec3 c=albedo.rgb*w*stone*sky*.78;
 vec3 lamps=albedo.rgb*1.94;
 float fog=1.-exp(-.022*max(0.,dist-4.)-dist*dist*.00053);
 c=mix(c,sky*(.58+.38*sat(.63+dir.y)),fog);
 c+=albedo.a*lamps*(1.-fog*.71);
 frag=vec4(displayColor(c),1.);
}`,cf=`
out vec3 wp,wn;
out vec2 st;
out vec4 projected;
void main(){
 wp=(modelMatrix*vec4(position,1.)).xyz;
 wn=normalize(normalMatrix*normal)*mat3(viewMatrix);
 st=uv;
 projected=projectionMatrix*viewMatrix*vec4(wp,1.);
 gl_Position=projected;
}`,uf=`
uniform sampler2D city;
uniform highp sampler2DArray surface;
uniform vec3 switches;
uniform vec4 lamps[9];
uniform float time,night,big,exposure,flash;
uniform vec2 pane;
in vec2 st;
in vec3 wp,wn;
in vec4 projected;
out vec4 frag;
${La}
vec3 hash3(vec2 q){
 vec3 p=fract(q.xyx*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.xxy+p.yzz)*p.zyx);
}
// Beaded streaks stick to a wavering trail of condensation.  All pattern lengths in metres.
vec4 wet(vec2 p,vec2 dims,float t,float run){
 vec2 a=p*dims; vec2 orig=a;
 a.y+=t; vec2 col=floor(a);
 float off=hash3(vec2(col.x,115.)).x;
 a.y+=off*7.36; col.y=floor(a.y);
 vec3 r=hash3(col);
 vec2 f=fract(a)-.5;
 float center=run*.056*sin(orig.y*7.+off*16.)+.203*(off-.5)+.21*(1.-run)*(r.x-.5);
 f.x-=center;
 float speed=.38*sin(off*8.+col.y*.5); f.y-=run*speed+(1.-run)*.65*(r.y-.5);
 float size=mix(.032,.187,r.z*r.z);
 vec2 drop=f*vec2(1.,dims.x/dims.y*mix(1.,.72,run))/size;
 float mask=1.-smoothstep(.56,1.06,dot(drop,drop));
 float bead=sin(orig.y*28.+off*7.);
 float v=exp(-abs(f.x)*22.)*run*smoothstep(-.03,.056,f.y)*(.63+.37*bead);
 v*=smoothstep(.29,.57,r.x);
 float trail=1.-smoothstep(.014,.142,abs(f.x));
 float amount=step(1.-run*.74-.52,r.z);
 return vec4(drop*mask*amount+vec2(f.x*5.*v,-v*.1),mask*amount+.31*v,trail*run);
}
float shine(vec3 dir,vec3 p,int i,float k){
 vec3 t=normalize(lamps[i].xyz-p);
 return k*pow(max(0.,dot(dir,t)),i==0?612.:740.);
}
void main(){
 vec3 N=normalize(wn);
 vec3 eye=wp-cameraPosition;
 float dist=length(eye);vec3 D=eye/max(.002,dist);
 vec2 uv=projected.xy/projected.w*.5+.5;
 vec2 d=st*pane;
 float s=time*.86;
 vec4 a=wet(d,vec2(24.,3.4),s*.59,1.);
 vec4 b=wet(d+.522,vec2(44.,5.6),s*1.671,1.);
 vec4 c=wet(d+.255,vec2(56.,48.),0.,0.);
 vec4 e=wet(d+2.13,vec2(108.,97.),0.,0.);
 vec2 grain=texture(surface,vec3(d*.42,5.)).gb-.5;
 vec2 mist=texture(surface,vec3(d*vec2(1.84,.14),1.)).rg-.5;
 vec4 sum=a+b*.76+c*.94+e*.63;
 float close=1.-smoothstep(.21,5.4,dist);
 float f=pow(1.-sat(-dot(N,D)),3.);
 float sides=smoothstep(.39,.527,max(abs(st.x-.5),abs(st.y-.5)));
 float focus=sat(sum.z);
 float grime=sat(.093+mist.x*.86+a.w*.092+grain.y*.74+b.w*.02+sides*.46);
 vec2 offset=sum.xy*.054*(.54+close)+grain*.017+mist.xy*.015;
 float lod=max(0.,.42+grime*1.4+.86*close-.62*focus);
 vec3 sky=textureLod(city,clamp(uv+offset,.003,.997),lod).rgb;
 vec3 bleed=textureLod(city,uv,4.).rgb;
 vec3 cool=vec3(.62,.74,.82)*(.04+.96*night+.64*flash);
 float glint=focus*max(0.,-sum.y+.04);
 float trail=hash3(floor((d.xy+vec2(-.1,1.)*s*2.49)*vec2(117.,3.6))).x;
 float fine=smoothstep(.893,1.,trail)*.047;
 vec3 L=reflect(D,normalize(N+vec3(sum.x+grain.x,sum.y+grain.y,.0)*.23));
 float r=shine(L,wp,0,big)+shine(L,wp,1,switches.y)+shine(L,wp,2,switches.z)+shine(L,wp,3,switches.x);
 vec3 glow=vec3(.96,.72,.44)*r*(.088+.38*focus);
 vec3 final=mix(sky,bleed,.057+grime*.38);
 final=mix(final,cool,.045+grime*.18+.063*f);
 final=final*(1.-focus*.085-sides*.14)+glow+(glint*.29+.013*a.w+fine*.45)*(.57+.43*night);
 frag=vec4(final,1.);
}`;function hf(i){let{scene:e,renderer:t,marks:n,list:r,u:a,camera:s}=i,o=new Hn,l=new ii(864,484,{minFilter:Xn,magFilter:ei,generateMipmaps:!0,depthBuffer:!0});l.texture.generateMipmaps=!0;let c={glslVersion:zi,side:$t};a.flash={value:0};let u=new Jt({...c,uniforms:a,vertexShader:Gg,fragmentShader:ev});for(let T of r)T.userData.layer==="outside"&&(T.material=u,o.add(T));let h=[],d=[],p=i.street=lf(i);for(let T of["shopLeft","shopRight"]){let v=n[T],A=new Jt({...c,vertexShader:cf,fragmentShader:uf,uniforms:{...a,city:{value:p.buffer.texture},pane:{value:new Je(v.w,v.h)}}}),k=new Bt(new cn(v.w+.019,v.h+.012),A);k.rotation.y=Math.PI,k.position.copy(v.point),k.name=T,e.add(k)}for(let T of[0,1,-1]){let v=n["window"+T],A=new Jt({...c,vertexShader:cf,fragmentShader:uf,uniforms:{...a,city:{value:l.texture},pane:{value:new Je(v.w,v.h)}}}),k=new Bt(new cn(v.w+.019,v.h+.019),A);k.rotation.y=-Math.PI*.5*T,k.position.copy(v.point),e.add(k),h.push(k),d.push(new vi().setFromObject(k))}let y=new ht,m=new ln,f=new ht,g=new Ct,x=new Ct,_=new Ct,b=-80,P=-1;function E(T=!1){if(s.updateMatrixWorld(),!T&&s.position.z>8.41||(y.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),m.setFromProjectionMatrix(y),!T&&(!h[0].visible||!d.some(k=>m.intersectsBox(k))))||!T&&f.equals(y)&&Math.abs(b-a.night.value)<.015&&Math.abs(P-a.flash.value)<.02)return;b=a.night.value,P=a.flash.value,f.copy(y);let v=t.getRenderTarget(),A=t.getClearAlpha();t.getClearColor(x),t.setRenderTarget(l),_.setRGB(.786,.865,.962).multiplyScalar(.12+.91*Math.pow(b,.53)+.37*P),t.setClearColor(_),t.render(o,s),t.setRenderTarget(v),t.setClearColor(x,A)}function S(T,v){p.resize(T,v);let A=Math.min(1,970/T,660/v);l.setSize(Math.round(T*A),Math.round(v*A)),b=-80}return{render:E,resize:S,city:l,panes:h,world:o,show(T){for(let v of h)v.visible=T}}}var tv=`
out vec2 st;
void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}
`,iv=`
in vec2 st;
uniform sampler2D image;
uniform vec2 stride;
uniform float source;
out vec4 frag;
vec3 pick(vec2 d){
 vec3 c=texture(image,st+d*stride).rgb;
 float m=max(c.r,max(c.g,c.b));
 return mix(c,c*pow(smoothstep(.36,1.,m),2.),source);
}
void main(){
 vec3 c=pick(vec2(0.))*.21;
 c+=(pick(vec2(-1.,-1.))+pick(vec2(1.,-1.))+pick(vec2(-1.,1.))+pick(vec2(1.,1.)))*.11;
 c+=(pick(vec2(-2.,0.))+pick(vec2(2.,0.))+pick(vec2(0.,-2.))+pick(vec2(0.,2.)))*.0875;
 frag=vec4(c,1.);
}`,nv=`
in vec2 st;
uniform sampler2D image,glare,aureole,depth;
uniform mat4 toRay;
uniform vec3 origin;
uniform vec4 burning;
uniform vec4 lamps[9];
uniform vec2 resolution,clip,grain;
uniform vec3 switches;
uniform float big,night,flash,time,exposure,focus,aperture,scale,full,black,heat,pulse,shade;
out vec4 frag;
float sat(float x){return clamp(x,0.,1.);}
float rng(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float z(vec2 p){
 float k=texture(depth,p).r;return clip.x/(1.-k*(1.-clip.x/clip.y));
}
float beam(vec3 ray,vec3 p, float depth,float width,float height){
 float t=clamp(dot(p,ray),0.,depth);vec3 pr=p-ray*t;
 float d=dot(pr,pr);
 float front=smoothstep(-width*1.68,width,depth-t);
 float below=clamp(pr.y/height+.61,.09,1.);
 return (exp(-d/(width*width))+.28*exp(-d/(width*width*5.)))*front*below;
}
float veil(vec3 ray,vec3 p,float depth,float width){
 float t=clamp(dot(p,ray),0.,depth);
 vec3 line=(p-ray*t)*vec3(1.,1.,.52);float d=dot(line,line);
 return exp(-d/(width*width))*smoothstep(-1.6,.1,depth-t);
}
float hazeNoise(vec3 p){
 vec3 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 vec2 s=i.xy+vec2(37.,13.)*i.z;
 vec2 a=s+vec2(37.,13.);
 float p0=mix(mix(rng(s),rng(s+vec2(1.,0.)),u.x),mix(rng(s+vec2(0.,1.)),rng(s+1.),u.x),u.y);
 float p1=mix(mix(rng(a),rng(a+vec2(1.,0.)),u.x),mix(rng(a+vec2(0.,1.)),rng(a+1.),u.x),u.y);
 return mix(p0,p1,u.z);
}
vec3 roomSmoke(vec3 c,vec3 ray,float dist){
 float reach=min(6.78,dist),scatter=0.,red=0.;
 for(int i=0;i<5;i++){
  vec3 spot=origin+ray*reach*(.1+.2*float(i));
  vec3 advect=spot*1.713+vec3(-.09*time,-.31*time,.07*time);
  float density=hazeNoise(advect);
  float band=.041+.641*smoothstep(.618,1.488,spot.y+.416*(density-.5));
  float D=band*(.312+1.24*density)*(1.-smoothstep(2.512,3.206,spot.z));
  scatter+=D;
  vec3 z=spot-vec3(1.471,1.279,.012);red+=D/(.491+dot(z,z));
 }
 float w=1.-exp(-scatter*.264*reach*burning.y);
 vec3 tint=vec3(.294,.219,.173)+vec3(.361,.112,.01)*min(.95,red*.371);
 return mix(c,tint,w);
}
vec3 halation(vec3 dir,float depth){
 vec3 warm=vec3(1.,.633,.341);
 float h=.18*big*beam(dir,lamps[0].xyz-origin,depth,.334,.34);
 h+=.185*switches.y*beam(dir,lamps[1].xyz-origin,depth,.239,.26);
 h+=.153*switches.z*beam(dir,lamps[2].xyz-origin,depth,.249,.33);
 h+=.156*switches.x*beam(dir,lamps[3].xyz-origin,depth,.266,.26);
 float a=.61*veil(dir,vec3(-.18,1.7,-2.62)-origin,depth,1.43);
 a+=.42*veil(dir.zyx,vec3(-.52,1.74,5.)-origin.zyx,depth,1.32);
 a+=.39*veil(dir.zyx,vec3(-.68,1.73,-5.)-origin.zyx,depth,1.22);
 return warm*h+(night+flash)*vec3(.104,.211,.26)*a;
}
vec3 collect(vec2 p,float sharp,float c){
 vec3 b=texture(image,p).rgb;
 float d=z(p);float w=sat((d-sharp)/max(.001,sharp)*5.+.73);
 return mix(b,vec3(c),.01*(1.-w));
}
float grainNoise(vec2 p){return rng(p)+rng(p+vec2(12.626,77.843))-1.;}
vec3 film(vec3 c){
 float l=dot(c,vec3(.226,.71,.064));
 c=mix(vec3(l),c,.953);
 // Preserve saturated warms, with a colder toe and the slightest silver shoulder.
 vec3 m=vec3(.93,.984,1.07)*c;
 c=mix(m,c,smoothstep(.02,.6,l));
 c=clamp(c,0.,1.05);
 c=c*(1.022+.17*c*(1.-c));
 c=1.-(1.-min(c,1.))*(1.-max(c-.55,0.)*.11);
 c=c*vec3(1.015,1.,.97)+vec3(.002,.004,.007);
 return c;
}
void main(){
 vec2 size=1./resolution,uv=st-.5;
 vec2 s=.5+uv*scale;
 float h=length(uv*vec2(1.,.88));
 float d=z(s);
 vec4 farRay=toRay*vec4(s*2.-1.,1.,1.);
 vec3 q=farRay.xyz/farRay.w-origin;
 vec3 ray=normalize(q);
 float distance=d*length(q)/clip.y;
 vec3 color=texture(image,s).rgb;
 float luminosity=dot(color,vec3(.26,.67,.07));
 float coc=min(4.7,aperture*abs(d-focus)/max(.07,d));
 if(full>.1&&coc>.55){
  vec2 k=coc*size;
  vec3 blur=color;
  blur+=collect(s+vec2(.23,-.58)*k,d,luminosity);
  blur+=collect(s+vec2(-.6,.42)*k,d,luminosity);
  blur+=collect(s+vec2(.63,.26)*k,d,luminosity);
  blur+=collect(s+vec2(-.83,-.49)*k,d,luminosity);
  blur+=collect(s+vec2(.78,-.62)*k,d,luminosity);
  blur+=collect(s+vec2(.27,.93)*k,d,luminosity);
  blur+=collect(s+vec2(-.16,-.93)*k,d,luminosity);
  blur+=collect(s+vec2(-.17,.62)*k,d,luminosity);
  color=mix(color,blur/9.,smoothstep(.56,1.65,coc));
 }
 vec3 closeGlow=texture(glare,s).rgb,farGlow=texture(aureole,s).rgb;
 vec3 bloom=closeGlow*.168+farGlow*.243;
 vec3 vapor=halation(ray,distance);
 color+=bloom*(1.-color*.45)+vapor*(1.-color*.72);
 if(burning.x>.00001)color=roomSmoke(color,ray,distance);
 color=film(color);
 float gradient=1.-.29*smoothstep(.20,.72,h);
 float edge=smoothstep(.22,.664,h);
 color*=gradient;
 if(burning.z>.0001){
  vec2 q=uv*vec2(1.22,.99);
  float bumps=.043*sin(17.*q.x+cos(q.y*12.+time*1.845))+.035*cos(14.*q.y+sin(.749*time));
  float band=smoothstep(.227,.47,length(q)+bumps)*burning.z;
  vec3 damp=vec3(.031,.026,.022)+vec3(.027,.032,.039)*hazeNoise(vec3(uv*17.,.496*time));
  color=mix(color,damp,band);
 }
 color=mix(color,color*vec3(1.23,.66,.43)+vec3(.126,.008,0.),heat*(.47+.53*edge));
 color=mix(color,vec3(.023,.015,.015),clamp((pulse+shade*.71)*edge,0.,1.));
 float grainAmount=.005+.015*sat(luminosity*1.33);
 color+=grainNoise(gl_FragCoord.xy+grain)*grainAmount;
 frag=vec4(max(vec3(.0),color*(1.-black)),1.);
}`,Wl=(i=0,e=0)=>new Je(i,e),hi=i=>({value:i});function df(i,e=1){let{camera:t,renderer:n,u:r,scene:a,weather:s}=i;for(let T of i.list){if(!T.isMesh)continue;let v=T.userData.layer;v==="shop"&&(T.layers.disable(0),T.layers.enable(11)),(v==="paper"||v==="room"&&!["house","enclosure","lamps"].includes(T.name)&&!/^stride|^rise/.test(T.name))&&(T.layers.disable(0),T.layers.enable(12))}function o(){let T=t.position.z;T>7.933||T>1.783&&i.game?.s.lowerOpen?t.layers.enable(11):t.layers.disable(11),T<=11.164?t.layers.enable(12):t.layers.disable(12)}let l=n.getContext().getParameter(n.getContext().MAX_SAMPLES),c=new ii(8,8,{depthBuffer:!0,depthTexture:new Bi(8,8,Ci),samples:e>0?Math.min(4,l):0}),u=()=>new ii(8,8,{depthBuffer:!1}),h=u(),d=u(),p=u(),y=new Nt;y.setAttribute("position",new pt([-1,-1,0,3,-1,0,-1,3,0],3));let m=new vr(-1,1,1,-1,0,1),f={glslVersion:zi,depthTest:!1,depthWrite:!1,vertexShader:tv},g={...r,image:hi(c.texture),glare:hi(h.texture),aureole:hi(p.texture),depth:hi(c.depthTexture),toRay:hi(new ht),origin:hi(t.position),clip:hi(Wl(t.near,t.far)),resolution:hi(Wl()),grain:hi(Wl()),focus:hi(1.65),aperture:hi(1.05),scale:hi(1),full:hi(e),black:hi(0),pulse:hi(0),heat:hi(0),shade:hi(0)},x=new Jt({...f,uniforms:g,fragmentShader:nv}),_=new Jt({...f,uniforms:{image:hi(null),stride:hi(Wl()),source:hi(0)},fragmentShader:iv}),b=new Bt(y,x);b.frustumCulled=!1;function P(T,v){T=Math.max(4,T|0),v=Math.max(4,v|0),c.setSize(T,v),h.setSize(Math.max(2,T>>2),Math.max(2,v>>2)),d.setSize(Math.max(2,T>>3),Math.max(2,v>>3)),p.setSize(d.width,d.height),g.resolution.value.set(T,v)}function E(T,v,A,k=0){b.material=_,_.uniforms.image.value=T.texture,_.uniforms.stride.value.set(A/T.width,A/T.height),_.uniforms.source.value=k,_.uniformsNeedUpdate=!0,n.setRenderTarget(v),n.render(b,m)}function S(){o(),s.render(),i.shadows.draw(),i.enlarger.draw(),i.cast.draw(),a.background=i.street.draw(),n.setRenderTarget(c),n.render(a,t),a.background=null,E(c,h,1.61,1),E(h,d,2.2),E(d,p,1.9);let T=Math.floor(r.time.value*26);g.grain.value.set(T%119,27*T%239),g.clip.value.set(t.near,t.far),g.toRay.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),b.material=x,n.setRenderTarget(null),n.render(b,m)}return{resize:P,render:S,u:g,main:c,get samples(){return c.samples},set samples(T){T!==c.samples&&(c.dispose(),c.samples=T)}}}var uh=[[-27.1,-35.6,92,73,9.88,-1.1,4],[-8.08,-10.4,96,78.5,9.94,-2,1.5],[11.19,15.3,91.8,73.3,9.28,-.08,5.9],[28.45,37.66,82.35,60.43,8.02,2.1,10.6]],pn=(i,e,t)=>{let n=Math.max(0,Math.min(1,(i-e)/(t-e)));return n*n*(3-2*n)};function ql(i){let e=i.geometry,t=e.attributes.position,n=e.attributes.normal;i.frustumCulled=!1;let r=t.count,a=t.array,s=n.array,o=a.slice(),l=s.slice(),c=new Int8Array(r),u=new Float32Array(r*7);for(let f=0;f<r;f++){let g=o[f*3]*1e3,x=o[f*3+1]*1e3,_=o[f*3+2]*1e3,b=f*7;if(c[f]=-1,x<6)continue;let P=Math.hypot(g+28,_+1.8)-Math.hypot(g+12+Math.min(53,x*.57),_-16),E=pn(x,11,54)*pn(-g,14,37)*pn(_,-9,8)*pn(P,-8,15);if(x>71&&g<-40&&_>5&&(E=Math.max(E,pn(P,-1,8))),u[b+4]=E,u[b+5]=pn(x,64,82)*E,E>.001&&(c[f]=4),x<47)continue;let S=0,T=1e8;for(let V=0;V<4;V++){let Y=uh[V],q=(x-Y[2])/Y[3],X=Math.abs(g-Y[0]-q*(Y[1]-Y[0]))/Y[4];X<T&&(S=V,T=X)}c[f]=S;let[v,A,k,w,I,N,U]=uh[S];u[b]=pn(x,k-22,k+10),u[b+1]=pn(x,k+w*.34,k+w*.61),u[b+2]=pn(x,k+w*.634,k+w*.848),u[b+3]=pn(x,41,89)}function h(f,g=0){let x=o.slice(),_=l.slice();for(let b=0;b<r;b++){let N=function(V,Y,q,X,$){if(!X)return;let ee=Math.cos(X),he=Math.sin(X);if($)if($===1){let F=T-V,D=A-q;T=V+ee*F+he*D,A=q-he*F+ee*D;let W=k;k=W*ee+I*he,I=-W*he+I*ee}else{let F=T-V,D=v-Y;T=V+ee*F-he*D,v=Y+he*F+ee*D;let W=k;k=W*ee-w*he,w=W*he+w*ee}else{let F=v-Y,D=A-q;v=Y+ee*F-he*D,A=q+he*F+ee*D;let W=w;w=W*ee-I*he,I=W*he+I*ee}},P=b*3,E=b*7,S=c[b];if(S===-1)continue;let T=o[P]*1e3,v=o[P+1]*1e3,A=o[P+2]*1e3,k=l[P],w=l[P+1],I=l[P+2],U=f*u[E+4];if(U>1e-4&&(N(-54,73,19,u[E+5]*f*.535,0),N(-52,70,19,-f*.47*u[E+5],2),N(-22,29,5,U*.34,0),N(-19,23,1,U*.94,1),N(-29,35,7,-U*.26,2)),S!==4){let[V,Y,q,X,$,ee,he]=uh[S],F=f*(.829+.066*S)*(1-u[E+4]);g===1&&S===0&&(F=-.084*f*(1-u[E+4])),g===2&&S===0&&(F=.68*f*(1-u[E+4])),N(0,q+.75*X,ee+he*.53,.74*u[E+2]*F,0),N(0,q+.483*X,ee+.54,1.46*u[E+1]*F,0),N(0,q-3,ee+1.04,1.227*F*u[E],0),N(V,q-9,ee,(S-1.5)*.075*u[E]*Math.sqrt(f),2),N(0,51,-.5,u[E+3]*f*.11,0),N(0,51,-.5,-(S-1.36)*u[E+3]*f*.059*pn(v,44,88)*(1-u[E+4]),1)}x[P]=T*.001,x[P+1]=v*.001,x[P+2]=A*.001,_[P]=k,_[P+1]=w,_[P+2]=I}return{p:x,n:_}}let d={p:o,n:l},p=[[d],[d],[d]],y=-1,m=0;return function(g,x=0,_=!1){let b=p[x];if(g=Math.min(1,Math.max(0,g)),!_&&Math.abs(y-g)<.003&&x===m)return;let P=g*5,E=Math.min(4,Math.floor(P)),S=P-E,T=b[E]||(b[E]=h(E/5,x)),v=b[E+1]||(b[E+1]=h((E+1)/5,x));for(let A=0;A<a.length;A++)a[A]=T.p[A]+(v.p[A]-T.p[A])*S,s[A]=T.n[A]+(v.n[A]-T.n[A])*S;t.needsUpdate=n.needsUpdate=!0,y=g,m=x}}function pf(i){let e=new ui,t=new Map,n=B(0,-1,0);function r(d,p=0,y=0,m=0){let f=new ui;return d.add(f),f.position.set(p,y,m),f}function a(d,p,y=18){let m=t.get(d)||{v:[],i:[]};t.set(d,m);for(let f=0;f<p.length;f++){let[g,x,_,b=0,P=0,E=0]=p[f],S=m.v.length/3;for(let T=0;T<y;T++){let v=T*ze*2/y,A=1+E*Ie(5*v+.16*f);m.v.push(b+x*A*Ie(v),g,P+_*A*j(v));let k=S+T,w=S+(T+1)%y;f&&m.i.push(k,k-y,w,w,k-y,w-y)}}}function s(d,p,y,m,f,g,x,_=0){a(d,Array.from({length:10},(b,P)=>{let E=P/9*ze,S=j(E);return[y-g*Ie(E),f*S,x*S,p+_*Ie(E),m]}),14)}let o=r(e,0,.819,0);a(o,[[-.131,.005,.004],[-.129,.19,.135],[-.107,.201,.136],[-.092,.192,.137],[-.064,.205,.14,0,0,.039],[.028,.187,.133],[.091,.176,.122,0,0,.034],[.144,.166,.118],[.227,.168,.12],[.312,.178,.134],[.372,.181,.14],[.449,.197,.132],[.492,.189,.118],[.526,.145,.102],[.541,.097,.092],[.546,.004,.01]]),a(o,[[.405,.107,.081],[.479,.145,.156,0,-.021,.05],[.54,.122,.139,0,-.028,.111],[.588,.139,.12,0,-.023,.121],[.606,.112,.09],[.586,.013,.023]]),s(o,0,.559,0,.059,.11,.067);let l=r(o,0,.614,.016);a(l,[[-.041,.006,.032,0,.056],[-.022,.05,.064,0,.041],[.006,.075,.087,0,.029],[.062,.089,.107,0,.009],[.123,.091,.103],[.177,.072,.084],[.205,.046,.047],[.214,.001,.001]]),s(l,-.003,.092,.113,.018,.027,.017),s(l,-.013,.124,-.019,.097,.111,.109),s(l,.039,.067,-.115,.049,.046,.056),a(l,[[-.189,.003,.004,.119,-.163],[-.131,.039,.047,.118,-.18],[-.055,.042,.053,.084,-.191],[-.004,.048,.054,.068,-.163],[.069,.043,.05,.041,-.145],[.099,.013,.016,.022,-.139]]);let c=[],u=[];for(let d of[-1,1]){let p=r(e,.081*d,.824,0);c.push(p),a(p,[[-.802,.015,.013,d*.024],[-.783,.056,.086,d*.024],[-.752,.051,.062,d*.022],[-.714,.067,.076,d*.024],[-.693,.065,.076,d*.023],[-.651,.061,.065,d*.021],[-.532,.074,.082,d*.019],[-.444,.066,.066,d*.017,.021,.067],[-.389,.072,.081,d*.017,.031],[-.312,.076,.083,d*.014,.024],[-.179,.084,.098,d*.009,.016],[-.043,.099,.11],[.056,.082,.097]]),s(p,.034*d,-.777,.063,.067,.048,.131,.004*d),s(l,d*.089,.058,.002,.013,.031,.021),s(l,d*.082,.046,.059,.011,.082,.017,d*.011);let y=r(o,.182*d,.459,.008),m=r(y,0,-.286,0),f=r(m,0,-.257,0);u.push({shoulder:y,elbow:m,palm:f}),a(y,[[.065,.004,.004],[.049,.047,.056],[.019,.071,.078],[-.032,.084,.079],[-.11,.072,.073],[-.134,.074,.076],[-.167,.068,.069],[-.206,.065,.064],[-.229,.071,.074,0,0,.072],[-.256,.062,.069],[-.266,.069,.067],[-.299,.065,.063],[-.334,.033,.026],[-.34,0,0]]),a(m,[[.051,.011,.012],[.033,.059,.064],[.002,.069,.064],[-.027,.065,.061],[-.048,.071,.065],[-.108,.069,.064],[-.182,.054,.06],[-.221,.059,.057,0,0,.086],[-.233,.048,.055],[-.238,.054,.058],[-.246,.048,.054],[-.248,.02,.023]]),a(f,[[.033,.031,.032],[0,.026,.029],[-.027,.032,.034],[-.061,.043,.029],[-.092,.04,.016],[-.104,.036,.009],[-.106,.001,.003]]),s(f,-.042*d,-.061,.019,.013,.04,.013,-d*.019);for(let g=0;g<4;g++){let x=(g-1.47)*.0188,_=[.058,.075,.082,.073][g];s(f,x*1.291*d,-.08-_*.5,.003,.00997,.0061+_*.5,.011,x*.253*d)}}for(let[d,p]of t){let y=new Nt;y.setAttribute("position",new pt(p.v,3)),y.setIndex(p.i);let m=new Bt(y,i);m.layers.set(7),d.add(m)}t.clear();function h(d,p){let y=Ie(p*2.321),m=d?.reach||0,f=d?.balance||0;l.rotation.order="YXZ",l.rotation.set(d?.pitch||0,d?-.463*m+d.turn:0,-.059-.07*m),o.rotation.set(.026+.008*y+.023*m,.034+.032*y+.189*m,.021+m*.119+.12*f);for(let g of[0,1]){let x=u[g],_=g?1:-1;c[g].rotation.set(_*(.059+.629*f),_*.153,_*.045),x.shoulder.rotation.set(-.209+_*.511*f,_*.22,_*(.151+.012*y-.142*f),"ZYX"),x.elbow.rotation.set(-.226,_*.097,-_*.117),x.palm.rotation.set(.106,.81*_,-_*.137)}if(d){let{shoulder:g,elbow:x,palm:_}=u[0],b=Pe(m*1.245),P=Z(.751,.839,m);g.rotation.set(-.082,-.062,-.151-1.006*b+.053*P,"ZYX"),x.rotation.set(-.084,.011,-.073-.578*b+.147*P,"ZYX"),_.rotation.set(-.13,.235+.971*b,.059+.355*b-.117*P,"ZYX")}}return{root:e,pose:h,head:l}}var{WAL:qw,OAK:Xw,OLD:jw,HARD:Yw,EDGE:Zw,EBONY:Kw,GOLD:Jw,DARK:Qw,PEWTER:$w,BLACK:Gw,STEEL:eM,RED:tM,COPPER:iM,MILK:nM}=Os,rM=Xi(3162179),aM=Kn(12884053),sM=Vl(2568237),oM=Xi(6904906),lM=Ns(10826020),cM=rh(10364443),uM=Pa(16110232),hM=Kn(9593142),dM=Us(2957856),pM=Ds(3810336),fM=Fs(7685173),mM=Ds(14864813),gM=dn(4415834),vM=dn(3560010),rv=-2.106,ff=14.068,av=1.028,sv=.9429,mf=17.926,ov=.799,yt={x:rv,z:ff,h:av,stage:sv,far:mf,car:ov,floor:-2.816,distance:mf-ff,target:.406};function gf(i){let{u:e,parts:t,renderer:n,scene:r,camera:a}=i,{x:s,h:o,z:l,floor:c}=yt,u=1024,h=new Bi(u,u,Ci);h.compareFunction=Yn,h.minFilter=h.magFilter=ei;let d=new ii(u,u,{depthTexture:h,depthBuffer:!0}),p=new ti(46.4,1,.131,5.18);p.position.set(s,o+c,l),p.lookAt(s,o+c,l+1),p.layers.set(7),p.updateProjectionMatrix(),p.updateMatrixWorld(),e.enlarger.value.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),e.occluders.value=h;for(let T of[t.ma,t.guardian,t.pattern,t.reach,t.carriage,t.loomKey])T&&T.traverse(v=>{v.isMesh&&v.layers.enable(7)});let m=new wn({side:$t,depthWrite:!0,colorWrite:!1}),{root:f,pose:g,head:x}=pf(m);r.add(f),f.visible=!1;let _=!1,b=-100,P=!1,E=!1;function S(T=!1){let v=i.game,A=v?.walk.p,k=a.position.z;if(P&&!T&&(k<8.874||e.parlor.value.z<.002)||!T&&P&&e.time.value>b&&e.time.value-b<.027)return;let w=v&&A.z>14.36&&A.z<yt.far&&Fe(A.x-s)<.6+.373*(A.z-l)&&!v.hideShadow,I=v?.projectSelf;if(f.visible=!!w||!!I,(w||I)&&g(I,e.time.value),I?(f.position.copy(I.at),f.rotation.y=I.yaw,f.scale.setScalar(I.scale),_=!0,w=!0):_&&(_=!1,f.scale.setScalar(1)),w&&!I){f.position.set(A.x,c,A.z),f.rotation.y=v.walk.angle();let q=v.walk.pose()[3];x.rotation.x=q,f.scale.y=v.walk.crouch?.69:1}let N=E||w||v?.expose||v?.s.carrying||v?.s.restAt==="rail"||v?.putPoint||v?.boarding||v?.s.store?.coat?.active;if(!T&&P&&v&&!N&&v.s.store?.stable)return;E=w,b=e.time.value;let U=n.getRenderTarget(),V=r.overrideMaterial,Y=t.reach.visible;I&&(t.reach.visible=!1),r.overrideMaterial=m,n.setRenderTarget(d),n.render(r,p),t.reach.visible=Y,n.setRenderTarget(U),r.overrideMaterial=V,P=!0,e.lampMap.value=1}return{target:d,light:p,figure:f,draw:S}}var Qi=(...i)=>new le(...i);function vf(i){let{renderer:e,scene:t,camera:n,u:r,parts:a,marks:s}=i,o=new Bi(1024,1024,Ci);o.compareFunction=Yn,o.magFilter=o.minFilter=ei;let l=new ii(1024,1024,{depthTexture:o,depthBuffer:!0}),c=new vr(-.68,.68,.68,-.68,.03,2.66);c.layers.set(3);for(let T of i.list)T.isMesh&&(T.userData.layer==="paper"&&T.userData.dynamic||T.userData.layer==="face"||T.userData.layer==="cast")&&T.layers.enable(3);let u=new wn({side:$t,depthWrite:!0,colorWrite:!1});r.contactDepth={value:o},r.fromLight={value:new ht},r.shadowQuality={value:1},r.maFeet={value:Qi(7,7,7)},r.palmAt={value:Qi(7,7,7)},r.headAt={value:Qi(7,7,7)};let h=Qi(0,.97,0),d=Qi(-.717,.95,.309),p=new ht,y=new ln,m=new vi(Qi(-.64,.78,-.46),Qi(.64,1.35,.47)),f=-100,g=!1,x=Qi(),_=Qi(),b=Qi(),P=new vi,E=Qi();for(let T of i.list)(T.name==="concertina"||T.name.startsWith("pleat")||T.name==="letterLid"||T.name==="fastenerL"||T.name==="fastenerR")&&T.layers.enable(3);r.localShadow={value:0},r.reachLight={value:Qi()};function S(T=!1){if(a.ma.visible?(a.ma.getWorldPosition(r.maFeet.value),s.eyes.parent.getWorldPosition(r.headAt.value)):(r.maFeet.value.set(7,7,7),r.headAt.value.set(7,7,7)),a.reach.visible?r.palmAt.value.copy(s.heel.point):r.palmAt.value.set(7,7,7),r.shadowQuality.value<.1)return;n.updateMatrixWorld(),y.setFromProjectionMatrix(p.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));let v=i.game,A=v?.s,k=A?.restAt,w=A?.carrying||v?.putPoint||v?.boarding?.outside,I=!(w||k),U=n.position.x<-2.839&&n.position.z>.52&&A?.ward?.[1]&&(!A.carrying||v?.walk?.zoom())&&!v?.putPoint&&!v?.boarding,V=!!(A?.huge&&a.ma.visible),Y=!1;V&&(r.headAt.value.copy(s.eyes.point),Y=a.rescue.visible&&n.position.distanceToSquared(s.lineOnHand.point)<.161);let q=V?Y?4:3:U?2:w||k?1:0;if(!q&&!T&&!y.intersectsBox(m)||!T&&g&&r.localShadow.value===q&&r.time.value>f&&r.time.value-f<(q===1?.012:.034))return;g=!0,f=r.time.value,r.localShadow.value=q;let X=.68,$=1.34;if(V){if(Y)X=.218,$=.49,x.copy(s.lineOnHand.point);else if(X=1.164,$=2.273,x.copy(r.maFeet.value),x.y+=.91,!T&&(P.setFromCenterAndSize(x,b.set(2.131,2.351,2.131)),!y.intersectsBox(P))){r.localShadow.value=-1;return}A.world==="old"?_.set(.86,.519,-.11):x.z>9.47?_.set(.637,.951,-.413):Y?_.set(-.777,.54,.277):_.set(-.667,.778,.38)}else if(U)X=.428,x.set(-3.924,1.182,2.249),_.set(.169,.592,-.392);else if(q===1){if(X=v.putPoint||v.boarding?.outside?.314:.228,x.copy(r.maFeet.value).y+=w?.031:.092,!T&&!w&&(P.setFromCenterAndSize(x,b.set(.65,.55,.65)),!y.intersectsBox(P)))return;$=.619,w?(_.set(.683,.957,.428).applyQuaternion(n.quaternion),_.y+=.349):_.set(-.247,.883,-.539)}else x.copy(h),_.copy(d);_.normalize(),c.left=c.bottom=-X,c.right=c.top=X,c.far=$+X*1.56,c.near=Math.max(.01,$-X*1.29),c.updateProjectionMatrix(),r.reachLight.value.copy(_),c.position.copy(x).addScaledVector(_,$),c.lookAt(x),c.updateMatrixWorld(),r.fromLight.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);let ee=t.overrideMaterial,he=e.getRenderTarget();t.overrideMaterial=u,e.setRenderTarget(l),e.render(t,c),t.overrideMaterial=ee,e.setRenderTarget(he)}return{target:l,draw:S,eye:c,dir:d,center:h}}var dt=i=>document.getElementById(i);function yf(i){let e={},t=(v,A=1)=>dt(v).style.opacity=A,n=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,r=0,a=0,s=0,o=[],l=null,c=null,u=[],h="",d="",p=!1;function y(v){n=v,dt("hud").classList.toggle("touch",n),dt("guide").textContent=n?"\u5DE6\u624B\u8D70\u52A8\u3000\u53F3\u624B\u8F6C\u5934\u3000\u70B9\u7269\u4EF6\u4F38\u624B":"WASD \u8D70\u52A8\u3000\u62D6\u52A8\u753B\u9762\u8F6C\u5934\u3000\u70B9\u7269\u4EF6\u6216\u6309 E",dt("keys").textContent=n?"\u5DE6\u4FA7\u6ED1\u52A8\u8D70\u8DEF\uFF0C\u53F3\u4FA7\u6ED1\u52A8\u8F6C\u5934\u3002\u70B9\u7269\u4EF6\u6216\u6309\u624B\u638C\u4F38\u624B\u3002\\n\u6309\u4F4F\u773C\u775B\u770B\u8FD1\u5904\uFF0C\u70B9\u5F2F\u7BAD\u5934\u56DE\u5934\u3002".replace("\\n",`
`):`WASD \u8D70\u8DEF\u3000\u62D6\u52A8\u9F20\u6807\u6216\u65B9\u5411\u952E\u8F6C\u5934\u3000\u70B9\u51FB\u6216 E \u4F38\u624B
\u7A7A\u683C \u56DE\u5934\u3000\u6309\u4F4F\u53F3\u952E\u6216 Q \u770B\u8FD1\u3000C \u8E72\u4E0B\u3000Shift \u5FEB\u8D70
ESC \u9000\u51FA\u8FD1\u770B\u6216\u6682\u505C\u3000F \u5168\u5C4F`}function m(v){u[u.length-1]?.text!==v.text&&(u.push({text:v.text,name:v.name}),u.length>7&&u.shift())}function f(v,A,k,w=1,I=""){if(!A)return;let N={name:v,text:A,seconds:k||Pe(1.2+A.length*.159,2.4,6.15),priority:w,tag:I};l&&l.text===A&&r-a<2.5||o.some(U=>U.text===A)||(w>=3&&(o=[],l=null),I&&(o=o.filter(U=>U.tag!==I)),l&&l.priority<w&&l.priority===0&&(l=null),(o.length<4||w>=2)&&o.push(N),l||x())}function g(v,A=3.7){if(!v){c=null,t("hint",0);return}c?.text===v&&c.end>r+.31||(c={text:v,end:r+A},dt("hint").textContent=v,t("hint",1),s=r)}function x(){if(l=o.shift()||null,!l){t("voice",0);return}l.end=r+l.seconds,a=r,dt("words").textContent=l.text,dt("who").textContent=l.name||"",dt("voice").className=l.name==="\u6211"?"me":l.name?"other":"noise",m(l),t("voice",1)}function _(){dt("hud").classList.remove("sleep"),dt("intro").style.opacity=0,dt("begin").disabled=!0,dt("resume").disabled=!0,dt("floor").disabled=!0,setTimeout(()=>{dt("intro").hidden=!0},810),p=!0}function b(v,A,k){let w=v?.verb||"",I=w+(v?.near?"1":"0")+(k?"*":"");h!==I&&(h=I,dt("vtext").textContent=w,dt("vkey").textContent=v?.key||"E",dt("use").classList.toggle("ready",!!w),t("verb",w?1:0));let N=i.walk.zoom(),U=N?.id==="meeting"||N?.id==="palm"||N?.hideHands,V=U||N?.high||v?.high||A&&A.y/innerHeight<.494;dt("verb").classList.toggle("rise",!!V),t("hot",A&&!k&&!U?.81:0),t("dot",k||U?0:A?.88:.49),A&&(dt("hot").style.left=A.x+"px",dt("hot").style.top=A.y+"px",dt("hot").classList.toggle("close",!v?.near)),dt("pressure").style.transform="scaleX("+Pe(k?.progress||0)+")"}function P(v){if(dt("recall").hidden=!v,dt("keys").hidden=dt("thought").hidden=v,dt("rewindText").textContent=v?"\u770B\u64CD\u4F5C\u4E0E\u7EBF\u7D22":"\u56DE\u770B\u521A\u624D\u7684\u8BDD",!v)return;let A=dt("memories");A.textContent="";for(let k of u.slice(-6)){let w=document.createElement("li"),I=document.createElement("b"),N=document.createElement("span");I.textContent=k.name||"\u3000",N.textContent=k.text,w.append(I,N),A.append(w)}dt("recall").scrollTop=dt("recall").scrollHeight}function E(v){dt("rest").hidden=!v,v&&(dt("rewindText").hidden=!u.length,P(!1),dt("thought").textContent=i.thought(),dt("part").textContent=i.chapter(),dt("muter").textContent="\u58F0\u97F3\u3000"+(i.sound?.muted?"\u5173":"\u5F00"),dt("restart").textContent="\u4ECE\u5934\u5F00\u59CB",dt("quality").textContent="\u753B\u8D28\u3000"+i.quality.name,dt("cameraSpeed").textContent="\u89C6\u89D2\u3000"+i.input.sensitivity().name)}function S(v){r+=v,l&&r>l.end&&x(),c&&r>c.end&&(c=null,t("hint",0)),dt("back").style.display=i.walk.zoom()&&!i.walk.zoom().lock||i.active?.exit?"block":"none"}function T(v){o=o.filter(A=>v&&A.tag!==v),(!v||l?.tag===v)&&(l=null,x())}return y(n),{update:S,ready:_,pause:E,recap:P,focus:b,say:f,hint:g,show:t,setTouch:y,silent:T,get touch(){return n},get dialogue(){return l},get quiet(){return l||o.length||r-a<4.28?0:r-a},get history(){return u},get idle(){return c?0:r-s}}}function Hs(i,e=!1){let t=document.documentElement;if(document.fullscreenElement||document.webkitFullscreenElement){if(!e){let a=document.exitFullscreen||document.webkitExitFullscreen;a&&Promise.resolve(a.call(document)).catch(()=>{})}return}if(matchMedia("(display-mode:standalone)").matches||navigator.standalone)return;function n(){e||i.ui.hint(i.ui.touch?"iPhone \u53EF\u4ECE Safari \u5206\u4EAB\u83DC\u5355\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55\uFF0C\u518D\u4ECE\u56FE\u6807\u6253\u5F00\u3002":"\u53EF\u7528\u6D4F\u89C8\u5668\u83DC\u5355\u8FDB\u5165\u5168\u5C4F\u3002",5.23)}function r(){i.ui.touch&&screen.orientation?.lock&&screen.orientation.lock("landscape").catch(()=>{})}try{let a=t.requestFullscreen||t.webkitRequestFullscreen;if(!a||document.fullscreenEnabled===!1){n();return}Promise.resolve(a.call(t,{navigationUI:"hide"})).then(r,n)}catch{n()}}function xf(i){let e=new Set,t=new Map,n=i.walk,r=dt("leftStick"),a=null,s=0,o=0,l=!1,c=null,u=0,h=0,d=0,p=1,y=[{name:"\u7EC6\u817B",value:.66},{name:"\u6807\u51C6",value:1},{name:"\u7075\u654F",value:1.39}],m=i.api.canvas;function f(){n.fast=e.has("ShiftLeft")||e.has("ShiftRight"),n.crouch=e.has("KeyC");let v=A=>e.has(A)?1:0;n.moveX=v("KeyD")-v("KeyA")+s,n.moveY=v("KeyW")-v("KeyS")+o,n.lookX=v("ArrowRight")-v("ArrowLeft"),n.lookY=v("ArrowDown")-v("ArrowUp"),n.heldAim=l||e.has("KeyQ")}let g=0;function x(v,A,k){if(v==="full"&&k)return Hs(i);if(!i.running&&v==="begin"&&k&&i.hasStory&&performance.now()>g){g=performance.now()+4311,dt("begin").textContent="\u786E\u8BA4\u4ECE\u5934\u5F00\u59CB",setTimeout(()=>{!i.running&&performance.now()>g&&(dt("begin").textContent="\u4ECE\u5934\u5F00\u59CB")},4481);return}if(v==="begin"||v==="resume"||v==="floor"){k&&(i.start(v==="floor"?v:v==="resume"),i.ui.touch&&Hs(i,!0));return}if(i.running){if(v==="focus"){l=k,f();return}if(v==="use"){k?i.press():i.release();return}if(k){if(v==="turn"){i.walk.spin();return}if(v==="pause"||v==="continue"){i.pause(!i.paused);return}if(v==="back"){i.back();return}if(v==="call"){i.paused||i.recall();return}if(!i.actionButton?.(v,A)&&i.paused){if(v==="review"){i.ui.recap(dt("recall").hidden);return}if(v==="volume"&&i.sound.mute(!i.sound.muted),v==="quality"&&i.quality.next(),v==="camera"&&(p=(p+1)%y.length),v==="restart"){dt("restart").textContent==="\u786E\u5B9A\u91CD\u6765"?i.reset():dt("restart").textContent="\u786E\u5B9A\u91CD\u6765";return}i.ui.pause(!0)}}}}function _(v){let A=v.pointerType!=="mouse",k=v.clientX,w=v.clientY,I=v.pointerId;A!==i.ui.touch&&A&&i.ui.setTouch(!0),A&&(c=null);let N=v.target.closest?.("[data-tap]")?.dataset.tap;if(N){v.preventDefault(),t.set(I,{btn:N}),x(N,v,!0);return}if(!i.running){v.button===0&&(v.preventDefault(),i.start(i.hasStory),A&&Hs(i,!0));return}if(i.paused||v.target!==m||i.blockTouch)return;v.preventDefault(),m.focus?.({preventScroll:!0});try{m.setPointerCapture(I)}catch{}if(v.button===2){t.set(I,{btn:"focus"}),x("focus",v,!0);return}let U=A&&a===null&&k<innerWidth*.404&&w>innerHeight*.254,V={x:k,y:w,fromX:k,fromY:w,dist:0,touch:A,look:!1,allowed:U,time:performance.now()};t.set(I,V),i.interact();let Y=i.select(k,w,!0);if(Y?.near&&(Y.down||Y.drag)&&!i.active){let q=()=>{t.get(I)!==V||V.look||i.paused||i.active||(i.press(Y),V.hit=!0,V.active=i.active)};U&&w>innerHeight*.55&&!i.walk.zoom()?setTimeout(q,132):q()}}function b(v,A){let k=Pe(r.clientWidth*.461,28,68),w=Math.max(k,yi(v,A));s=v/w,o=-A/w,dt("thumb").style.transform="translate("+s*k*.694+"px,"+-o*k*.694+"px)",f()}function P(v){let A=t.get(v.pointerId),k=v.clientX,w=v.clientY;if(!A){v.pointerType==="mouse"&&i.running&&!i.paused&&v.target===m?c={x:k,y:w,t:performance.now()}:c=null;return}if(A.btn||i.paused)return;v.cancelable&&v.preventDefault();let I=k-A.x,N=w-A.y;if(c=null,A.x=k,A.y=w,A.dist=Math.max(A.dist,yi(k-A.fromX,w-A.fromY)),A.hit){i.active&&i.active===A.active&&i.active.drag&&i.active.drag(I,N,k,w);return}if(!A.look&&A.dist<(A.touch?8:4))return;if(A.look||(A.look=!0,I=k-A.fromX,N=w-A.fromY,A.allowed&&a===null&&(a=v.pointerId,r.style.left=A.fromX-r.clientWidth*.5+"px",r.style.top=A.fromY-r.clientWidth*.5+"px",r.style.bottom="auto",r.style.opacity=1)),a===v.pointerId){b(k-A.fromX,w-A.fromY);return}let U=y[p].value*Math.max(.53,i.api.camera.fov/58),V=A.touch?3.36/Math.max(innerWidth,550):2.86/Math.max(836,innerWidth);n.look(V*I*U,(A.touch?1.831/Math.max(340,innerHeight):V*.897)*N*U)}function E(v){let A=t.get(v.pointerId);if(A){if(t.delete(v.pointerId),A.btn){x(A.btn,v,!1);return}if(a===v.pointerId){a=null,r.removeAttribute("style"),b(0,0);return}if(A.hit){i.active===A.active&&i.release(v.type==="pointercancel");return}if(!A.look&&!i.paused&&v.type==="pointerup"&&i.running){let k=v.clientX,w=v.clientY,I=performance.now(),N=i.select(k,w,!0);N?(i.press(N),i.active&&!i.active.sticky&&i.release()):I-u<304&&yi(k-h,w-d)<32?i.goFloor(k,w):Math.hypot(k-innerWidth*.5,w-innerHeight*.5)<42?(i.press(),i.active&&!i.active.sticky&&i.release()):i.interact(),h=k,d=w,u=I}}}function S(){e.clear(),t.clear(),l=!1,c=null,a=null,r.removeAttribute("style"),b(0,0),i.release?.(!0)}let T=/^(Key[ASDWQECFHMPRZI]|Arrow(Up|Left|Right|Down)|Shift(Left|Right)|Space|Enter|Backspace|Escape|Tab|Digit[1-4])$/;return addEventListener("keydown",v=>{if(v.metaKey||v.altKey||v.ctrlKey||v.isComposing||!T.test(v.code)||v.code==="Enter"&&document.activeElement?.matches("button")&&document.activeElement.offsetWidth>0||(v.preventDefault(),v.repeat))return;let A=v.code;if(A==="KeyF"){Hs(i);return}if(!(!i.running&&(A==="Escape"||(i.start(i.hasStory),!/^Key[ASDW]$/.test(A))))){if(A!=="KeyE"&&A!=="Enter"&&(c=null),A==="Escape"||A==="KeyP"){i.back();return}i.paused||(i.interact(),e.add(A),f(),A==="Space"&&n.spin(),(A==="KeyE"||A==="Enter")&&i.press(),(A==="KeyH"||A==="Tab")&&i.recall(),A==="KeyM"&&(i.sound.mute(!i.sound.muted),i.ui.hint(i.sound.muted?"\u58F0\u97F3\u5DF2\u5173":"\u58F0\u97F3\u5DF2\u5F00",1.6)),i.key?.(A,!0))}}),addEventListener("keyup",v=>{v.metaKey||v.ctrlKey||(e.delete(v.code),f(),(v.code==="KeyE"||v.code==="Enter")&&i.release(),i.paused||i.key?.(v.code,!1))}),addEventListener("click",v=>{let A=v.target.closest?.("[data-tap]")?.dataset.tap;A&&(v.detail||(x(A,v,!0),x(A,v,!1)))}),addEventListener("pointerdown",_,{passive:!1}),addEventListener("pointermove",P,{passive:!1}),addEventListener("pointerup",E),addEventListener("pointercancel",E),addEventListener("contextmenu",v=>v.preventDefault()),addEventListener("dragstart",v=>v.preventDefault()),addEventListener("wheel",v=>{i.running&&!i.paused&&(v.preventDefault(),i.active?.wheel?i.active.wheel(v.deltaY):n.setLens(-v.deltaY*.043))},{passive:!1}),addEventListener("blur",S),document.addEventListener("visibilitychange",()=>{document.hidden&&i.running&&(S(),i.pause(!0))}),{cancel:S,hover:()=>c&&performance.now()-c.t<1704?c:null,keys:e,sensitivity:()=>y[p],clearHover(){c=null}}}function _f(i,e,t,n){let r=i.x-e,a=i.z-t,s=r*r+a*a;if(s>=n*n)return!1;if(s<1e-10)return i.x+=n,!0;let o=n/Math.sqrt(s)-1;return i.x+=r*o,i.z+=a*o,!0}function hh(i,e,t,n,r,a){let s=i.x-e,o=i.z-t;return Fe(s)>=n+a||Fe(o)>=r+a?!1:Fe(s)<n&&Fe(o)<r?(n-Fe(s)<r-Fe(o)?i.x=e+(s>0?1:-1)*(n+a):i.z=t+(o>0?1:-1)*(r+a),!0):_f(i,e+Pe(s,-n,n),t+Pe(o,-r,r),a)}function Ia(i,e,t,n,r,a){let s=Ul(((i.x-e)*n+(i.z-t)*r)/Be(1e-5,n*n+r*r));return _f(i,e+n*s,t+r*s,a)}function bf(i){let{camera:e,parts:t}=i.api,n=B(-.16,0,.994),r=B(),a=B(),s=1.427,o=-.182,l=-.361,c=0,u=0,h=0,d=0,p=0,y=null,m=null,f=null,g=0,x=0,_=1.522,b=0,P=1,E=0,S=!1,T=0,v=B(),A=B(),k=B(),w=B(),I=[],N=new ti(60,1,.018,23);N.rotation.order="YXZ";let U=new ft,V=B(),Y=B(),q=B(),X=B(),$=new Vn,ee=[],he=(ge,K,me,G,Me=2.5,Se="")=>{I.push({x:ge,z:K,w:me/2,h:G/2,y:Me,name:Se})},F={p:n,v:r,moveX:0,moveY:0,lookX:0,lookY:0,fast:!1,crouch:!1,heldAim:!1},D=()=>i.s.world==="inside";function W(){I.length=0,D()?(he(-.25,.062,1.43,.694,.78,"smallTable"),he(-3.481,-1.151,1.911,2.07,1.2,"smallBed"),he(-2.56,-1.954,.51,.589,1.41,"smallNight"),he(3.905,.357,.91,1.974,.83,"smallMachine"),he(3.429,2.203,1.924,.565,1.08,"smallCounter"),he(-3.755,2.202,1.617,.616,2.2,"smallCabinet"),he(3.408,-1.941,.871,.511,1.35,"smallStand")):(he(0,0,1.88,.995,.82,"table"),he(4.082,.108,1.147,2.033,.84,"machine"),he(3.092,-.27,.428,.503,.63,"stool"),he(3.451,2.292,1.873,.548,1.02,"counter"),he(-3.497,2.269,1.821,.679,2.31,"cabinet"),he(-3.598,-1.406,1.703,2.079,1.01,"bed"),he(-2.378,-2.041,.44,.66,.97,"night"),he(-1.794,-2.305,.411,.552,.94,"plant"),he(1.32,-2.31,1.09,.536,.934,"tea"),he(-1.299,2.38,1.28,.386,.99,"shoeRack"))}let ie={x:Jn-.056,z:_i-.055};function fe(ge,K=.188,me=!1){let G=i.s,Me=i.doors?.gate??0,Se=!D()&&!me&&i.routes;if(Se?i.routes.bounds(ge,K,Ia,hh):(ge.x=Pe(ge.x,-ie.x+K,ie.x-K),ge.z=Pe(ge.z,-ie.z+K,ie.z-K)),Se&&ge.z>2.877)return ge;for(let xe of[-1,1]){if(Fe(ge.x-xe*Kt)>K+.139)continue;let Ce=i.doors?.gap(xe)??.677,Xe=ri-Ce,Ne=ri+Ce;Ia(ge,xe*Kt,-_i,0,Xe+_i,K+.094),Ia(ge,xe*Kt,Ne,0,_i-Ne,K+.094)}for(let xe of I)hh(ge,xe.x,xe.z,xe.w,xe.h,K);return(Me>.014||Se)&&Ia(ge,Bs,Vs,Ie(Me)*Zr,-j(Me)*Zr,K+.061),i.home?.coll(ge,K,me,Ia),i.routes?.push&&i.routes.push(ge,K,me),Se?i.routes.bounds(ge,K,Ia,hh):(ge.x=Pe(ge.x,-ie.x+K,ie.x-K),ge.z=Pe(ge.z,-ie.z+K,ie.z-K)),ge}function R(ge,K,me=.19,G=!1){return A.set(ge,0,K),fe(A,me,G),Fe(A.x-ge)+Fe(A.z-K)<9e-4}function C(ge,K,me=.185,G=!1){let Me=Math.ceil(mt(ge,K)/.086);for(let Se=1;Se<Me;Se++)if(!R(it(ge.x,K.x,Se/Me),it(ge.z,K.z,Se/Me),me,G))return!1;return!0}function L(ge,K,me=.188,G=!1){let Me=fe(K.clone(),me+.006,G);if(C(ge,Me,me,G))return[Me];let Se=[ge.clone(),Me];function xe(We,re){R(We,re,me,G)&&Se.push(B(We,0,re))}for(let We of I)for(let re of[-1,1])for(let ne of[-1,1])xe(We.x+re*(We.w+me+.037),We.z+ne*(We.h+me+.037));for(let We of[-1,1]){xe(We*Kt,ri),xe(We*(Kt+.47),ri),xe(We*(Kt-.47),ri);for(let re of[Kt-.351,Kt+.351])for(let ne of[ri-.34,ri+.34])xe(We*re,ne)}for(let We of[-1,1])xe(We*1.28,1.133),xe(We*1.28,-1.21);xe(.62,1.23),xe(-.55,1.497),xe(.36,-1),!D()&&!G&&i.routes?.corners(xe);let Ce=Se.map(()=>-1),Xe=Se.map(()=>1/0),Ne=new Uint8Array(Se.length);Xe[0]=0;for(let We=0;We<Se.length;We++){let re=-1,ne=1/0;for(let ue=0;ue<Se.length;ue++)!Ne[ue]&&Xe[ue]<ne&&(re=ue,ne=Xe[ue]);if(re<0||re===1)break;Ne[re]=1;for(let ue=1;ue<Se.length;ue++)if(!Ne[ue]){let ae=Xe[re]+mt(Se[re],Se[ue]);ae<Xe[ue]&&C(Se[re],Se[ue],me,G)&&(Xe[ue]=ae,Ce[ue]=re)}}if(Ce[1]<0)return[];let et=[];for(let We=1;We>0;We=Ce[We])et.unshift(Se[We]);return et}function H(ge){return D()?B(ge.x/Qt,(ge.y-Cn)/Qt,-(ge.z-Rn)/Qt):ge}function M(ge){return D()?B(ge.x*Qt,Cn+ge.y*Qt,Rn-ge.z*Qt):ge}function z(ge,K=1){let me=H(hn(ge)),G=me.x-n.x,Me=me.z-n.z;o=qr(o,Vt(-G,-Me),K),l=it(l,Vt(me.y-s-n.y,yi(G,Me)),K)}function Q(ge,K,me){let G=Array.isArray(ge)?B(ge[0],0,ge.at(-1)):ge,Me=L(n,G);return Me.length?(we(),m={path:Me,point:K,done:me,remaining:Math.max(9,3+mt(G,n)*1.44),stall:0},y=null,!0):!1}function O(){f&&!f.lock&&we(),m=null,y=null,i.active?.cancelOnWalk&&i.release(!0),E=0,S=!0}function de(ge,K){if(i.ride?.riding)return i.ride.look(ge,K);i.paused||f?.lock||(f?.orbit?(f.x=Pe(f.x-ge,-.34,.34),f.y=Pe(f.y-K,-.29,.29)):(f&&we(),o+=D()?ge:-ge,l=Pe(l-K,-1.46,1.36)),m&&(m=null),y=null,S=!0)}function te(){if(i.ride?.riding)return i.ride.spin();if(f&&!f.lock)return we();if(f?.lock)return;m&&(m=null);let ge=i.s.world==="house"&&Fe(n.x)<.941&&n.z>.585&&n.z<1.85&&!i.s.stair;if(ge&&Ie(o)<-.487&&!i.s.carrying&&!i.s.restAt){let Ce=Vt(n.x-.056,n.z+.031),Xe=Vt(.963-s,yi(n.x-.056,n.z+.031));y={from:o,start:l,face:Xe,t:0,arc:Ri(o,Ce)},S=!0;return}let me=i.snag?.wet,G=i.snag?.phase>.31&&n.z<1.88&&Fe(n.x)<1.284&&Math.cos(o)>.367,Me=G?me.x:En,Se=G?Be(1.697,me.z):2.565,xe=G?Pe(Vt(me.y-n.y-s,yi(Me-n.x,Se-n.z)),-1.083,-.55):-.136;y={from:o,start:l,face:xe,t:0,arc:!S||G||ge&&Ie(o)>.55?Ri(o,Vt(n.x-Me,n.z-Se)):-ze},S=!0}function pe(ge,K,me,G=42,Me={}){return f={id:ge,from:K,to:me,fov:G,orbit:!0,x:0,y:0,...Me},m=null,y=null,g=0,f}function we(ge=!1){return f?.lock&&!ge?!1:(f?.onEnd&&f.onEnd(),f=null,!0)}function se(ge,K,me=0,G=-.247,Me=1.535){n.set(ge,0,K),r.set(0,0,0),o=me,l=G,s=Me,m=null,y=null,f=null,x=0,g=0,T=b=0,S=D()||i.s.world==="old"||!!i.s.held||Me>1.475,P=S?0:1,fe(n),n.y=D()?0:i.routes?.floor(n)??0,ce(1,!0)}function oe(ge){if(i.ride?.riding){(F.lookX||F.lookY)&&de(F.lookX*ge*1.715,F.lookY*ge*1.24);return}let K=D()?-F.moveX:F.moveX,me=F.moveY;(f?.lock||i.blockWalk?.())&&(K=me=0);let G=F.fast?1.772:F.crouch?.75:1.262;if(i.s.carrying&&(G*=.84),D()&&(G*=.819),(F.lookX||F.lookY)&&de(F.lookX*ge*1.715,F.lookY*ge*1.24),Fe(K)+Fe(me)>.012&&O(),y){let et=y;et.t+=ge;let We=Zn(et.t/.486);o=et.from+et.arc*We,l=it(et.start,et.face??-.136,We),We>=1&&(y=null)}if(a.set(0,0,0),m){let et=m.path[0],We=mt(n,et);if(m.remaining-=ge,We<.071){if(m.path.shift(),!m.path.length){let re=m;re.point&&z(typeof re.point=="function"?re.point():re.point,.927),m=null,re.done&&re.done()}}else{let re=(et.x-n.x)/We,ne=(et.z-n.z)/We;a.set(re,0,ne).multiplyScalar(st(G,We*8+.09)),m.path.length===1&&We<.87&&m.point?z(typeof m.point=="function"?m.point():m.point,Ji(6.41,ge)):(o=ai(o,Vt(-re,-ne),6,ge),l=Le(l,-.19,3.28,ge)),m.remaining<0&&(m=null)}}else{let et=Be(1,yi(K,me));a.set(Ie(o)*K-j(o)*me,0,-j(o)*K-Ie(o)*me).multiplyScalar(G/et)}r.lerp(a,Ji(a.lengthSq()>.025?13.2:18.6,ge));let Me=n.x,Se=n.z;for(let et=0;et<2;et++)n.x+=r.x*ge*.5,n.z+=r.z*ge*.5,fe(n);m&&(m.stall=yi(Me-n.x,Se-n.z)<ge*.05?m.stall+ge:0,m.stall>.476&&(m=null,i.ui.hint("\u8FC7\u4E0D\u53BB\uFF0C\u6362\u4E2A\u65B9\u5411\u3002",1.64))),n.y=D()?0:Le(n.y,i.routes?.floor(n)??0,16.78,ge);let xe=yi(n.x-Me,n.z-Se);u=Le(u,Pe(xe/ge/1.29),10,ge),c+=xe*5.44,d+=xe,d>(F.crouch?.419:.578)&&(d=0,i.routes?.footfall(n)||i.sound?.play("step",null,F.fast?1.18:F.crouch?.36:.81)),xe>.001&&(S=!0,i.s.walked+=xe),P=Le(P,S?0:1,3.66,ge);let Ce=D()?1.442:i.eyeHeight??_,Ne=!D()&&Fe(n.x)<1.15&&Fe(n.z)<1.012?.198*Z(.38,1.264,-l):0;s=Le(s,F.crouch?i.duck??1.027:Ce-Ne-P*.093,7.26,ge),g=Le(g,F.heldAim?1:0,12.5,ge),h=Le(h,0,7.7,ge),E=Le(E,0,.94,ge)}function ce(ge,K=!1){if(i.ride?.riding)return i.ride.view(ge,K);e.rotation.order="YXZ";let me=i.shiver||0,G=i.s.time,Me=.0025*u*j(c)+.0031*h+.0012*j(1.43*G)+j(G*17.82)*me*.034;T=!S&&i.running?Z(.1,2.185,G):Le(T,0,6.47,ge);let Se=T,xe=i.s.held?G-i.s.helpAt:-1,Ce=i.firstHand?.active&&xe>0?Z(.025,.42,xe):0,Xe=!S&&i.running&&i.s.world==="house"?Be(Z(.228,2.494,G),Ce)*(1-Z(1.758,3.453,xe)):0;b=Le(b,Xe,S?7.83:11.22,ge);let Ne=Be(S?58.6:45.65-Se*5.1,2*Vt(Math.tan(.863),Be(.6,e.aspect))*180/ze),et=Be(35.7,2*Vt(.557,Be(.66,e.aspect))*180/ze);Ne=Be(26,it(Ne,et,b)-g*it(21.7,8.44,b)-E);let We=D(),re=We?Qt:1,ne=n.y+s+j(G*1.21)*.00282+j(c*2-.6)*u*.0096+.024*j(G*37.6)*me,ue=Ie(c)*.011*u,ae=!We&&Fe(n.x)<1.068&&Fe(n.z)<1.171,Ae=g*(ae?.168:.055),Ve=B(n.x+ue*Ie(o)-j(o)*Ae,ne+Ae*j(l),n.z-ue*j(o)-Ie(o)*Ae);ae&&(Ve.y=Be(1.021,Ve.y)),Se>0&&(Ve.x+=.121*Se,Ve.y-=.177*Se,Ve.z-=.268*Se);let qe=We?ze-o:o+.087*Se,Ge=l+.068*Se;if(b>1e-4&&(Ve.lerp(v.set(-.024+.0027*j(G*2.08),1.102+.0031*j(G*2.31),.392),b),qe=qr(qe,-.151,b),Ge=it(Ge,-.227-.044*Z(.83,1.86,xe),b)),x=K?1:Ji(14,ge),f){let rt=f,Mt=typeof rt.from=="function"?rt.from():rt.from,St=typeof rt.to=="function"?rt.to():rt.to,Tt=hn(Mt).clone(),Lt=hn(St),Ye=Tt.distanceTo(Lt);v.copy(Tt).sub(Lt).normalize(),q.crossVectors(B(0,1,0),v).normalize(),Tt.addScaledVector(q,rt.x*Ye).y+=rt.y*Ye,e.position.lerp(Tt,K?1:Ji(rt.speed||10,ge)),N.position.copy(Tt),N.lookAt(Lt),e.quaternion.slerp(N.quaternion,K?1:Ji(rt.speed||10,ge)),Ne=Be(rt.fov,2*Vt(Math.tan(.63),Be(.62,e.aspect))*180/ze)-(rt.lock?0:10*g)}else{let rt=M(Ve),Mt=K||e.position.distanceTo(rt)<.087*re?1:Ji(12,ge);e.position.lerp(rt,Mt),N.rotation.set(Ge+j(G*.824)*.00194+j(G*27.24)*me*.021,qe+.0021*j(G*.693),Me,"YXZ"),Mt===1?e.quaternion.copy(N.quaternion):e.quaternion.slerp(N.quaternion,Ji(10,ge))}e.fov=Le(e.fov,Ne,K?200:9.34,ge),e.near=We?.00153:f?.near||.008,e.updateProjectionMatrix(),e.updateMatrixWorld();let Ze=i.api.lens.u,Ke=(!f&&i.autoFocus!==null&&i.autoFocus!==void 0?Math.max(.13,i.autoFocus):null)??f?.focus??(f?e.position.distanceTo(hn(typeof f.to=="function"?f.to():f.to)):ae?it(st(1.22,yi(n.x,n.z)+.139),.929,Se):2.37),je=i.talk||0,tt=i.s.carrying&&!f?it(st(.754,Ke),.247,je):Ke;Ze.focus.value=Le(Ze.focus.value,tt*(We&&!f?Qt:1),11.8,ge),Ze.aperture.value=Le(Ze.aperture.value,f?1.39:We?.524:i.s.carrying?.279+je*.797:(ae?.611:.824)+g*.71,5,ge)}function Te(ge,K){n.x+=ge,n.z+=K,fe(n)}function _e(ge){ge&&se(ge[0],ge[1],ge[2],ge[3])}return W(),Object.assign(F,{look:de,spin:te,inspect:pe,unzoom:we,lookAt:z,restore:_e,snap:se,view:ce,update:oe,collision:fe,route:L,clear:C,free:R,fixtures:W,moveTo:Q,sceneOf:M,worldOf:H,nudge:Te,boxes:I,setLens(ge){E=Pe(E+ge,-5,19)},stop(){m=null,r.set(0,0,0)},pose:()=>[n.x,n.z,o,l],zoom:()=>f,angle:()=>o,approach:()=>m})}function wf(i){let{camera:e,marks:t}=i.api,n=[],r=null,a=B(),s=B(),o=B(),l=B(),c=B(),u=B(),h=E=>hn(typeof E=="string"?t[E]:typeof E=="function"?E():E);function d(E,S,T,v,A,k,w={}){let I=h(S);I&&n.push({id:E,pos:S,point:I,verb:T,rad:v,reach:A,fn:k,...w})}function p(E,S,T){if(T.always)return!0;if(i.talk>.516&&T.id!=="whisper")return!1;if(st(E.z,S.z)<2.741&&Fe(E.x-S.x)>.03)for(let v of[-1,1]){let A=(Kt*v-E.x)/(S.x-E.x);if(!(A<=.02||A>=.979)&&(Fe(E.z+(S.z-E.z)*A-ri)>i.doors.gap(v)+.006||E.y+(S.y-E.y)*A>2.18))return!1}return!(i.s.world==="house"&&i.routes&&!i.routes.canSee(E,S,T)||i.threat?.occludes(E,S,T)||i.visibility&&!i.visibility(E,S,T))}function y(){if(n=[],i.paused||i.blockTouch||!i.running)return;i.targets();let E=i.ride?.riding,S=innerWidth,T=innerHeight,v=E?e.position:i.walk.worldOf(e.position),A=i.s.world==="inside"&&!E?Qt:1;e.getWorldDirection(o);let k=.5*T/Math.tan(e.fov*Math.PI/360);for(let w of n){let I=w.point,N=u.copy(I).sub(e.position).dot(o);if(N<.008*A)continue;let U=E?I:i.walk.worldOf(I);if(a.copy(I).project(e),Fe(a.x)>1.18||Fe(a.y)>1.17||a.z>1||!p(v,U,w))continue;let V=v.distanceTo(U);if(!(V>(w.far||6.3))){if(w.screen={x:(1+a.x)*S*.5,y:(1-a.y)*T*.5},w.near=!!w.ignoreDistance||V<=w.reach,!w.near&&w.hiddenFar){w.screen=null;continue}w.dist=V,w.r=Pe((w.rad||.11)*A*k/N,7,.47*T),w.rh?w.h=Pe(w.rh*A*k/N,7,.61*T):w.h=w.r}}}function m(E,S,T=!1){if(i.blockTouch||!i.running||i.paused)return null;let v=i.ui.touch,A=null,k=1/0;for(let w of n){if(!T&&w.manualOnly||!w.screen||!w.near&&!w.stand&&!w.remote)continue;let I=E-w.screen.x,N=S-w.screen.y,U=T?v?19:8:Pe(innerHeight*.068,19,70),V=yi(I/(w.r+U),N/(w.h+U));if(V>1.08)continue;let Y=V*.76+st(1,w.dist/4.1)*.1+(w.near?0:.109)-(w.priority||0)*.081;Y<k&&(k=Y,A=w)}return A}function f(E,S,T=!1){return m(E,S,T)}function g(E,S){let T=i.s.world==="inside";if(i.active||i.walk.zoom()||i.ride?.riding)return;let v=i.walk.worldOf(e.position);if(s.set(E/innerWidth*2-1,1-S/innerHeight*2,.997).unproject(e),o.copy(i.walk.worldOf(s)).sub(v).normalize(),o.y>-.09)return;let A=o.multiplyScalar((i.walk.p.y-v.y)/o.y).add(v);Fe(A.x)>5.39||A.z<-2.74||A.z>(T?2.74:i.routes?.end()||2.74)||i.walk.moveTo(A)}function x(E){if(y(),!i.running||i.paused)return;let S=i.input.hover(),T=S?.x??innerWidth*.5,v=S?.y??innerHeight*.5,A=S?m(T,v,!0):null,k=i.active?.target||A||m(innerWidth*.5,innerHeight*.5,!1);if(r=k,i.autoFocus=k?.near?k.dist:null,i.api.canvas.style.cursor=A?"pointer":"grab",!k||i.walk.approach()||i.firstHand?.active||i.walk.zoom()?.id==="snag"&&!i.active)i.ui.focus(null,null,null);else{let w=i.active?.verb||(k.near||k.remote?k.verb:k.approachLabel||"\u8D70\u8FD1 \xB7 "+(k.label||k.verb));i.ui.focus({verb:w,near:k.near,key:k.key,high:k.high||!i.s.held||k.id==="palmScar"||k.id==="dontGo"||k.id==="redGlove"},k.invisibleDot?null:k.screen,i.active)}}function _(E){if(i.paused||i.blockTouch||i.active)return;let S=E??(i.input.hover()?r:null)??m(innerWidth*.5,innerHeight*.5,!1)??r;if(i.interact(),!S){i.miss?.();return}if(!S.near&&!S.remote){if(S.stand){let v=typeof S.stand=="function"?S.stand(S):S.stand;i.walk.moveTo(v,()=>h(S.pos))||i.ui.hint("\u8DEF\u88AB\u6321\u4F4F\u4E86\u3002",1.52)}return}i.input.clearHover();let T=S.fn(S);T&&typeof T=="object"&&(T.tick||T.drag||T.release)&&(i.active={time:0,progress:0,target:S,...T})}function b(E=!1){let S=i.active;S&&(S.sticky&&!E||(i.active=null,S.release?.(E,S)))}function P(E){if(!i.active)return;let S=i.active;S.time+=E,S.tick?.(E,S)===!0&&(i.active===S&&(i.active=null),S.done?.())}return Object.assign(i,{press:_,release:b,select:f,goFloor:g,offer:d,items:()=>n}),{tick:x,advance:P,refresh:y}}var za=(i,e=0,t=1)=>Math.min(t,Math.max(e,Number.isFinite(i)?i:0)),wr=2*Math.PI;function Mf(i,e){let t=i.sampleRate,n=Math.ceil(t*.192),r=Math.ceil(t*.093),a=U=>1-Math.exp(-wr*U/t),s=a(41),o=a(162),l=a(650),c=a(4100),u=Math.sqrt(t/48e3),h=null,d=!1,p=!0,y=!0,m=1784615565^Math.random()*2147483647|1;function f(){return m^=m<<13,m^=m>>>17,m^=m<<5,(m>>>0)*23283064365386963e-26}let g=()=>f()*2-1;function x(U,V){let Y=i.createGain();return Y.gain.value=U,Y.connect(V),Y}function _(U){let V=x(0,e),Y=i.createStereoPanner?i.createStereoPanner():x(1,V);Y.pan&&Y.connect(V);let q=i.createBiquadFilter();q.type="lowpass",q.Q.value=-2,q.connect(Y);let X=i.createDelay(.08);X.delayTime.value=.0247;let $=x(.166,V),ee=i.createBiquadFilter();ee.type="lowpass",ee.frequency.value=883,ee.Q.value=-3,q.connect(X),X.connect(ee),ee.connect($);let he=x(1,q),F=()=>({lo:0,mid:0,hi:0,top:0,hush:0,pops:new Float32Array(n+r),next:0}),D=x(1,q);return{send:V,pan:Y,screen:q,bed:he,hit:D,nodes:[V,Y,q,X,ee,$,he,D],sources:new Set,next:U+.006,last:-1,retired:!1,duck:0,channels:[F(),F()],lining:A(),beam:k()}}function b(U){for(let V of U.nodes)V.disconnect();U.nodes.length=0}function P(){if(!h)return;let U=h,V=i.currentTime;h=null,U.retired=!0;let Y=U.send.gain,q=Y.value;if(Y.cancelScheduledValues(V),Y.setValueAtTime(q,V),Y.linearRampToValueAtTime(0,V+.094),!U.sources.size){b(U);return}for(let X of U.sources)X.stop(V+.102)}function E(U,V,Y,q){let X=i.createBufferSource();X.buffer=V,X.connect(Y),U.sources.add(X),X.onended=()=>{X.disconnect(),U.sources.delete(X),U.retired&&!U.sources.size&&b(U)},X.start(q)}function S(U,V,Y,q,X,$=t){let ee=Math.min(U.length,V+Math.ceil($*X*6)),he=wr*Math.min($*.402,q)/$,F=Math.exp(-1/($*X)),D=2*Math.cos(he)*F,W=F*F,ie=0,fe=Math.sin(he)*Y,R=Y*.91;for(let C=V;C<ee;C++){U[C]+=fe+R*g();let L=D*fe-W*ie;ie=fe,fe=L,R*=W}}function T(U,V,Y,q){let X=U.pops;for(;U.next<n;){let ie=U.next|0,fe=f()**3,R=f(),C=(.014+.116*fe)*(.59+.41*Y);S(X,ie,C,830+R*4800,.0014+.0033*f()),fe>.287&&S(X,ie,C*.674,202+f()*727,.003+f()*.007);let L=f()<.34;U.next+=t*(L?.004+.016*f():.025+f()*(.332-.141*q-.087*Y))}U.next-=n;let{lo:$,mid:ee,hi:he,top:F,hush:D}=U,W=a(6.1+q*4.7);for(let ie=0;ie<n;ie++){let fe=g();$+=s*(fe-$),ee+=o*(fe-ee),he+=l*(fe-he),F+=c*(fe-F),D+=W*(g()-D);let R=1+Math.min(.81,Math.max(-.65,D*19*u)),C=(ee-$)*(.57+.315*q)+(he-ee)*(.133+.055*q),L=(F-he)*(.019+.012*Y)*R;V[ie]=X[ie]+(C+L)*R*u}Object.assign(U,{lo:$,mid:ee,hi:he,top:F,hush:D}),X.copyWithin(0,n),X.fill(0,r)}function v(U,V,Y,q){for(U.next<V&&(U.next=V+.006);U.next<V+.232;){let X=i.createBuffer(2,n,t);T(U.channels[0],X.getChannelData(0),Y,q),T(U.channels[1],X.getChannelData(1),Y,q),E(U,X,U.bed,U.next),U.next+=X.duration}}function*A(){let U=Math.min(24e3,t),V=i.createBuffer(2,Math.ceil(U*.49),U),Y=1-Math.exp(-wr*650/U),q=1-Math.exp(-wr*162/U),X=1-Math.exp(-wr*4100/U),$=Math.sqrt(U/48e3);for(let ee=0;ee<2;ee++){let he=V.getChannelData(ee),F=ee*Math.round(U*.022),D=0,W=0,ie=0,fe=0,R=0;for(let C=0;C+F<he.length;C++){let L=g();if(D+=Y*(L-D),W+=q*(L-W),ie+=X*(L-ie),(C&31)===0){let H=(C+32)/U;R=((.22*Math.exp(-1090*(H-.053)**2)+.13*Math.exp(-123*(H-.19)**2))*$*Math.min(1,H*60)-fe)/32}he[C+F]=(D*.82+W*1.2+.052*(ie-D))*fe,fe+=R,(C&2047)===2047&&(yield)}}return V}function*k(){let U=Math.min(24e3,t),V=i.createBuffer(1,Math.ceil(1.62*U),U),Y=V.getChannelData(0),q=Math.exp(-8/U),X=Math.exp(-15/U),$=Math.exp(-22/U),ee=Math.exp(-4.718/U),he=1-Math.exp(-wr*650/U),F=1-Math.exp(-wr*162/U);for(let D=0;D<9;D++){let W=Math.round(D**1.7*.0039*U);S(Y,W,.144-.012*D,371+f()*1189,.006+f()*.014,U),S(Y,W,.083,1426+f()*2518,.0032,U)}for(let[D,W,ie]of[[.087,1,92],[.284,.52,127],[.415,.21,138]]){let fe=Math.round(U*D),R=wr*ie/U,C=0,L=0,H=0,M=0,z=0,Q=.21,O=.106,de=.503,te=Math.sqrt(U/48e3);for(let pe=fe;pe<Y.length;pe++){let we=g();H+=he*(we-H),M+=F*(we-M),C+=R*(.626+5.01*O),L+=R*(1.93+de),Y[pe]+=W*z*(Math.sin(C)*Q+Math.sin(L)*O+te*(M*1.34+(H-M)*.519)),Q*=q,O*=X,te*=ee,de*=$,z=Math.min(1,z+172/U),(pe&4095)===4095&&(yield)}}for(let D=0;D<36;D++){let W=.165+f()**2*1.29;S(Y,Math.round(W*U),(.024+.059*f())*Math.exp(-1.21*W),307+f()**2*3098,.003+.015*f(),U)}for(let D=0;D<Y.length;D++){let W=Math.max(-1,Math.min(1,Y[D]));Y[D]=W*(1-.08*W*W)/(1+.83*W*W),(D&8191)===8191&&(yield)}return V}function w(U,V,Y=!1){let q=U[V];if(!q.next)return q;let X;do X=q.next();while(Y&&!X.done);if(X.done)return U[V]=X.value}function I(U,{amount:V=0,near:Y=0,covered:q=0,impact:X=0,wind:$=0,side:ee=0}={}){if(d)return;if(V=za(V),X<.18&&(p=!0),q<.18&&(y=!0),V<.001){P();return}let he=i.currentTime;h||(h=_(he));let F=h;if(Y=za(Y),q=za(q),$=za($),X>.55&&p&&(p=!1,F.duck=he+.31,F.hit.gain.setValueAtTime(za(X),he),E(F,w(F,"beam",!0),F.hit,he+.008)),q>.48&&y&&(y=!1,E(F,w(F,"lining",!0),F.send,he+.004)),he-F.last>=.022){let D=F.last<0;F.last=he;let W=(2420+Y*5110)*Math.exp(-2.73*q),ie=(fe,R,C)=>D?fe.setValueAtTime(R,he):fe.setTargetAtTime(R,he,C);ie(F.screen.frequency,Math.min(t*.44,W),.034),F.pan.pan&&ie(F.pan.pan,.754*za(ee,-1,1)*(1-.56*q),.051),ie(F.bed.gain,(.46+.597*Y)*(he<F.duck?.41:1),he<F.duck?.027:.155),F.send.gain.setTargetAtTime(V*(.947-.334*q),he,D&&X>.55?.008:.043)}if(F.next<he+.232)v(F,i.currentTime,Y,$);else if(w(F,"lining"))w(F,"beam");else return}function N(){d=!0,P()}return{update:I,close:N}}function Sf(i){let e=null,t,n,r,a,s,o,l,c,u,h,d,p,y=!1,m=!1,f=new Map,g=[],x=0,_=0,b=i.api.camera,P=B(),E=B(),S=Math.random,T=($,ee)=>$+(ee-$)*S();function v($,ee){let he=t.createGain();return he.gain.value=$,ee&&he.connect(ee),he}function A($,ee,he,F){let D=t.createBiquadFilter();return D.type=$,D.frequency.value=ee,D.Q.value=he,F&&D.connect(F),D}function k($,ee=0,he=!1){let F=Math.floor($*t.sampleRate),D=t.createBuffer(he?2:1,F,t.sampleRate);for(let W=0;W<D.numberOfChannels;W++){let ie=D.getChannelData(W),fe=0,R=0;for(let C=0;C<F;C++){let L=S()*2-1;fe=ee*fe+L*(1-ee),R=.98*R+.02*L,ie[C]=fe*(1+ee*1.57)+R*ee*.21}}return D}function w($,ee,he,F,D=n,W="lowpass"){let ie=v(F,D),fe=t.createBufferSource(),R=A(W,ee,he,ie);return fe.buffer=$,fe.loop=!0,fe.connect(R),fe.start(0,T(0,$.duration)),ie.filter=R,ie}function I(){if(t){t.state!=="running"&&t.resume().catch(()=>{});return}try{t=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),t.state!=="running"&&t.resume().catch(()=>{});let $=t.createDynamicsCompressor();$.threshold.value=-13,$.knee.value=13,$.ratio.value=6,$.attack.value=.005,$.release.value=.23,$.connect(t.destination),n=v(0,$),r=v(.158,n),a=t.createConvolver();let ee=t.createBuffer(2,Math.ceil(.761*t.sampleRate),t.sampleRate);for(let F=0;F<2;F++){let D=ee.getChannelData(F),W=0;for(let ie=0;ie<D.length;ie++){let fe=ie/t.sampleRate;W=.318*W+.682*T(-1,1),D[ie]=fe<.018?0:W*Math.exp(-fe*8.1)*(.41+.14*j(fe*117+F*2.31))}for(let ie=0;ie<7;ie++)D[Math.floor((.013+T(0,.006)+ie*.012)*t.sampleRate)]+=T(.47,.81)}a.buffer=ee,a.connect(r),s=k(1.53,.02,!0),o=k(1.71,.73,!0),l=k(2.73,.93,!0);let he=k(5.11,.45,!0);u=w(he,2340,.47,.118),d=w(l,372,.37,.185),p=w(o,178,2.7,.06,n,"bandpass"),h=w(l,79,1.32,.005,n,"bandpass"),c=v(.001,n);for(let F of[99.91,201.3]){let D=t.createOscillator();D.frequency.value=F,D.connect(v(F<120?.71:.18,c)),D.start()}m=!0,V(y)}catch{}}function N($){if(!$)return[0,1];let ee=typeof $=="string"?i.api.marks[$]?.point:hn($);if(!ee)return[0,1];P.set(1,0,0).applyQuaternion(b.quaternion),E.copy(ee).sub(b.position);let he=E.length()*(i.s.world==="inside"?6.5:1),F=P.dot(E.normalize())*.86;return[Pe(F,-.99,.99),1/(1+.21*Be(0,he-.45))]}function U($,ee,he=1,F=1,D=0){if(!t||!m||y||i.paused||!i.running||he<.002)return;let W=t.currentTime+D;if(f.has($)&&Fe(W-f.get($))<.029&&$!=="step")return;f.set($,W);let[ie,fe]=N(ee),R=t.createStereoPanner?t.createStereoPanner():v(1);R.pan&&(R.pan.value=ie),R.connect(n),R.connect(a);let C=W;function L(O,de,te,pe,we,se,oe,ce=oe,Te=1){let _e=W+de,ge=_e+te,K=ge+pe,me=K+we,G=Be(1e-5,se*fe*he),Me=v(1e-5,R);Me.gain.setValueAtTime(1e-5,_e),Me.gain.linearRampToValueAtTime(G,ge),pe>0&&Me.gain.linearRampToValueAtTime(G*.61,K),Me.gain.exponentialRampToValueAtTime(1e-5,me);let Se=O.indexOf("|")!==-1,xe=Se?t.createBufferSource():t.createOscillator(),Ce;if(Se){let[Xe,Ne,et]=O.split("|");xe.buffer=Xe==="w"?s:Xe==="r"?o:l,xe.loop=!0,xe.playbackRate.value=Te;let We=A(Ne||"bandpass",st(17800,oe*F),parseFloat(et)||.69,Me);Ce=We.frequency,xe.connect(We),xe.start(_e,T(0,xe.buffer.duration))}else xe.type=O,xe.connect(Me),Ce=xe.frequency,xe.start(_e);Ce.setValueAtTime(Pe(oe*F,19,19001),_e),Ce.exponentialRampToValueAtTime(Pe(ce*F,19,19e3),me),xe.stop(me+.02),C=Be(C,me)}let H=(O,de=144,te=.2,pe=.37)=>{L("sine",O,.003,.017,pe,te,de*1.26,de*.67),L("triangle",O,.002,.004,pe*.413,te*.45,de*2.67,de*2.19),L("r|bandpass|1.4",O,.002,.008,pe*.73,te*.79,1188,317)},M=(O,de,te=2155)=>{L("w|highpass",O,6e-4,.001,.063,de*.74,2890,1863);for(let pe of[1,1.37,2.841,3.02])L("sine",O,.001,.001,T(.036,.47),de*.29/(1+.63*pe),te*pe,te*pe*.984)},z=(O,de,te=.4)=>{L("r|bandpass|.7",O,.09,te*.73,.31,.157*de,620,2454),L("w|bandpass|1.3",O+.035,.117,te*.32,te*.82,.088*de,2533,456),L("b|lowpass",O,.041,te*.36,te*.91,.154*de,337,181)},Q=(O,de=318,te=.08,pe=.623)=>{for(let we=0;we<3;we++){let se=[1,1.07,2.96][we];L("sine",O,.028,.048+we*.02,pe,te*(1-we*.27)*.51,de*se,de*se*T(.49,.69))}L("r|bandpass|6",O,.069,.096,pe,te*1.19,de*1.75,de*.862)};switch($){case"step":{let O=i.walk.p.x<-2;H(0,O?127:T(86,98),O?.088:.064,.251),L("r|lowpass",.027,.029,.015,.137,.079,O?1160:975,216),i.s.world==="inside"&&z(.011,.46,.085);break}case"ding":{H(0,476,.116,.064),L("w|highpass",.001,4e-4,.001,.024,.11,3529,2744);for(let[O,de,te]of[[1407,.064,1.679],[1416,.051,1.622],[2762,.025,.751],[4076,.031,.617],[5523,.018,.456],[6807,.009,.246]])L("sine",.003,.002,.02,te,de,O,O*.999);break}case"click":M(.003,.052,2173),H(0,632,.117,.129);break;case"van":for(let O of[132,135.6,266,405])L("triangle",0,.109,.279,.426,.049,O,O*.988);L("r|bandpass|1.77",0,.074,.28,1.726,.174,188,128),L("b|lowpass",0,.175,.616,3.42,.34,161,73);break;case"wheel":L("r|bandpass|.73",0,.012,.11,.727,.284,2784,391),L("b|lowpass",0,.018,.121,.964,.28,814,131);for(let O=0;O<4;O++)M(O*.049,T(.032,.12),T(386,721));H(.18,128,.141,.57);break;case"shutter":for(let O=0;O<4;O++){let de=O*.063;H(de,174+O*6,.087,.166),M(de,.052,411+O*11)}L("r|bandpass|.91",0,.056,.217,.551,.211,759,1281),L("r|bandpass|7",.073,.056,.093,.45,.067,2191,843);break;case"light":L("r|bandpass|7.4",0,.034,.37,.81,.081,368,641),L("sine",.041,.04,.431,.963,.052,87,97),L("triangle",.22,.011,.217,.672,.014,184,191);break;case"metalRun":L("r|bandpass|1.36",0,.027,.156,.335,.172,1654,938),M(.083,.037,838),L("w|bandpass|5.81",.107,.054,.052,.291,.091,1746,2708);break;case"ash":L("b|lowpass",.026,.076,.41,1.02,.234,548,159),L("w|highpass",.034,.184,.36,1.018,.069,7285,3918);for(let O=0;O<8;O++){let de=T(.02,.699);L("r|bandpass|1.21",de,.001,.002,T(.016,.061),T(.036,.166),T(715,4141),T(225,891))}break;case"wetHeel":L("r|bandpass|1.1",0,.012,.024,.316,.249,1406,426),H(.054,84,.139,.48),L("w|bandpass|1.3",.11,.024,.021,.136,.1,1726,2128);break;case"hinge":case"open":Q(0,T(368,571),.089,.937),H(.05,128,.074,.31);break;case"tap":H(0,415,.071,.173);break;case"slam":H(0,76,.438,.87),H(.011,166,.207,.34),L("r|lowpass",0,.002,.014,.737,.48,3621,171),M(.054,.12,1330),M(.177,.052,1852);break;case"latch":M(0,.121,1074),L("r|bandpass|1.14",.019,.032,.087,.128,.151,321,2782),H(.151,312,.161,.23),M(.154,.23,2611);break;case"door":Q(0,158,.091,.471),H(.418,144,.211,.47),M(.441,.078,1125);break;case"push":L("r|lowpass",0,.036,.28,.31,.219,2250,460),H(.136,178,.079,.51);break;case"switch":M(0,.077,3281),H(.039,417,.142,.153);break;case"tag":case"brass":M(0,.091,1567),M(.088,.076,2483);break;case"cloth":z(0,1,.61);break;case"rustle":z(0,.68,.19);break;case"paper":z(0,.58,.33);for(let O=0;O<8;O++)L("w|bandpass|.86",T(0,.223),.001,.007,.054,T(.026,.079),T(1831,4442),659);break;case"scrape":z(0,1.28,.676),Q(.034,T(132,221),.161,1.49);break;case"release":L("b|lowpass",0,.157,.189,1.945,.253,470,66),H(.224,73,.319,1.23),L("w|bandpass|.72",.021,.246,.091,.78,.128,782,141),L("r|bandpass|.81",.306,.162,.562,1.45,.173,264,683);break;case"pulse":H(0,54,.173,.68),H(.172,61,.095,.387);break;case"spook":L("b|bandpass|1.52",0,.24,.3,1.95,.387,77,41),L("r|bandpass|3.7",.24,.19,.148,1.48,.119,940,182);break;case"tear":z(0,.86,.13),L("r|bandpass|.62",.015,.011,.057,.321,.24,2274,243);break;case"tick":case"needle":H(0,T(414,571),.089,.083),M(.029,.064,2517);break;case"snap":L("w|bandpass|1.1",0,.002,.015,.265,.121,2962,712),M(.076,.192,4836),H(.085,612,.15,.11);break;case"string":L("triangle",0,.008,.011,.34,.042,456,294),L("r|bandpass|3.66",.023,.027,.023,.383,.105,1537,559);break;case"drip":L("sine",0,.003,.004,.133,.022,1129,2184),L("w|bandpass|2",.011,.012,.025,.112,.041,6226,1998);break;case"thunder":L("b|lowpass",0,.109,.26,3.18,.591,447,71),L("r|lowpass",.09,.38,.466,3.71,.34,291,65),H(.58,67,.12,1.6);break;case"stepOut":H(0,68,.154,.62),L("r|highpass",0,.016,.049,.273,.052,1613,6478);break;case"breath":L("r|bandpass|.92",0,.51,.14,1.19,.075,688,1133),L("r|bandpass|1.8",.21,.7,.26,1.44,.061,1039,457);break;case"clothHit":z(0,2.47,.341),H(.094,81,.32,.65);break;default:H(0,168,.155,.34)}g.push({node:R,end:C+.1})}function V($){y=!!$,t&&n&&n.gain.setTargetAtTime(y?0:.88,t.currentTime,.045)}function Y($){t&&($?t.suspend().catch(()=>{}):t.resume().catch(()=>{}))}function q($){if(!m)return;i.fireSound?.amount&&!e&&(e=Mf(t,n)),e&&e.update($,i.fireSound||{amount:0});let ee=t.currentTime,he=i.s,F=i.s.world==="carried"?b.position:i.walk.p;if(x<ee){g=g.filter(L=>L.end<ee?(L.node.disconnect(),!1):!0),x=ee+.25;let D=he.world==="inside",W=(D?.33:1)*(i.fireSound?.amount?.41-.184*(i.fireSound.covered||0):1),ie=F.x>2?4.91-F.x:F.x<-2?4.91+F.x:F.z+2.58,fe=F.z>9.609,R=fe?(i.s.store?.shutter||0)*.5:0;fe&&(ie=Math.max(.14,19-F.z));let C=Pe(1-ie*.315+R,0,2);u.gain.setTargetAtTime((.077+.075*C+.027*j(ee*.117))*W,ee,.36),u.filter.frequency.setTargetAtTime((1181+2352*C)*W,ee,.26),d.gain.setTargetAtTime((.148+.039*j(ee*.58))*W,ee,.19),h.gain.setTargetAtTime(.036+(i.danger||0)*.69,ee,.186),p.gain.setTargetAtTime(.036+.021*X(ee),ee,.21),c.gain.setTargetAtTime(fe?.002+.016*i.api.u.parlor.value.z:i.api.u.big.value*.011+i.api.u.switches.value.y*.004,ee,.37)}if(_<ee&&!y){let D=F.x<-2?-1:F.x>2?1:0;U("drip",F.z>9?F.x<0?"shopLeft":"shopRight":"window"+D,T(.24,1.31),T(.68,1.18)),_=ee+T(.18,2.41)}}let X=$=>Math.sin($*.647)+.54*Math.cos($*.36);return{init:I,play:U,update:q,mute:V,pause:Y,get muted(){return y},get state(){return t?.state}}}function Tf(i){let{parts:e,base:t,marks:n}=i.api,r=0,a=0,s=0,o=0,l=0,c=0,u=0,h=0,d=.471,p=0,y=[1,.99],m=S=>(ch*.5-.174)*y[S>0?1:0],f=S=>S>0?"E":"W";function g(S,T=!1){let v=i.s,A=v.time,k=i.active?.type==="bolt"?i.active.progress:0;r+=S;let w=v.gate;if(!v.held&&!v.lookedBehind)if(!i.running)w=.41+.056*j(r*1.915);else{let I=Z(.44,1.71,A),N=Z(1.91,2.19,A),U=Z(2.46,3.11,A);w=.462+.091*j(r*4.1)+.314*I-.707*N+.126*U,A>2.2&&(w=.037+(.052+.15*Be(0,j(A*3.112))**5)*U),w=it(w,.018,k)}v.latched&&(w=0,i.firstHand?.active&&(w=h*(1-Z(.214,.526,A-v.helpAt)))),!v.held&&i.running&&A>2.1&&!v.knock&&(v.knock=!0,i.sound.play("slam","realGate"),i.kick(.28),i.say("\u5988","\u5C0F\u6EE1\uFF01\u80CC\u540E\u7684\u95E8\uFF0C\u5FEB\u95E9\u4E0A\uFF01",3.21,2,"opening"),i.ui.hint(i.ui.touch?"\u70B9\u684C\u4E0A\u7684\u5C0F\u7EA2\u95E8\uFF0C\u4E5F\u53EF\u4EE5\u8F6C\u8EAB\u53BB\u95E9\u5927\u95E8\u3002":"\u70B9\u684C\u4E0A\u7684\u5C0F\u7EA2\u95E8\uFF0C\u6216\u6309\u7A7A\u683C\u56DE\u5934\u3002",4.8)),!v.held&&i.running&&A>7.97&&!v.impatient&&(v.impatient=!0,i.say("\u5988","\u6211\u5728\u684C\u4E0A\uFF01\u7EB8\u95E8\u548C\u5927\u95E8\u662F\u8FDE\u7740\u7684\u3002",3.8,1,"opening"),i.sound.play("hinge","realKnob",.64,.84)),!v.held&&A>3.9&&o<=0&&!v.lookedBehind&&(o=5.19+2.4*j(A*.721),i.sound.play("scrape","realEdge",.54,.87)),o-=S,d=T?w:Le(d,w,v.held?v.latched?19:6.19:18.7,S),Fe(d-w)<.0012&&(d=w),l=Le(l,0,6.21,S),p=T?Number(v.latched):Le(p,v.latched&&d<.071&&(!i.firstHand?.active||A-v.helpAt>.537)?1:0,16.52,S);for(let I of["mini","real"]){let N=I==="mini"?-1:1;e[I+"Gate"].rotation.y=t[I+"Gate"].r.y+N*d,e[I+"Latch"].position.x=t[I+"Latch"].p.x+.089*p,e[I+"Knob"].rotation.z=.45*l,e[I+"KnobOut"].rotation.z=-.45*l}for(let I of[-1,1]){let N=I>0?1:0,U=Number(v.open[N]);!U&&Fe(i.walk.p.x-Kt*I)<.35&&Fe(i.walk.p.z-ri)<1.1&&(v.open[N]=!0,U=1,i.ui.hint("\u5148\u79BB\u5F00\u95E8\u7F1D\u3002",1.7));let V=y[N];V=y[N]=T?U:Le(V,U,7.53,S),Fe(V-U)<1e-4&&(V=y[N]=U);for(let Y of["paper","screen"])for(let q of["A","B"]){let X=e[Y+f(I)+q];X.position.z=t[X.name].p.z+X.userData.slide*X.userData.opening*V}}u>0&&(u-=S)<=0&&i.onGateOpen?.()}function x(S){let T=i.s;if(T.held)return;T.held=!0,T.latched=!0,T.gate=0,T.helpAt=T.time,T.knock=!0,i.silent("opening"),i.ui.hint("");let v=i.firstHand?.begin(S);h=d;let A=v?.528:0;d>.187&&(i.sound.play("slam","realGate",.91,1,A),v?i.after(A,()=>i.kick(.213),"knock"):i.kick(.26)),i.sound.play("latch","realLatch",1.06,1,A+.061),i.sound.play("tap","miniLatch",.69,1.2,A+.163),v&&S?(i.say("\u5988","\u624B\uFF01\u522B\u5939\u7740\u624B\u3002",1.764,3),i.after(1.856,()=>{!T.traced&&!T.free&&i.say("\u6211","\u5988\uFF1F\u8FD9\u662F\u6211\u5C0F\u65F6\u5019\u505A\u7684\u7EB8\u5C4B\u3002",2.467,1,"snag")},"found")):i.say("\u6211",S?"\u5988\uFF1F\u4F60\u600E\u4E48\u5728\u7EB8\u623F\u5B50\u91CC\uFF1F":"\u5988\uFF0C\u4F60\u5728\u54EA\u513F\uFF1F",2.8,3),i.after(2.94,()=>{i.s.free||(i.sound.play("string","wrist1",1.36),i.sound.play("needle",[3.68,.86,.27],1.73,.8,.08),i.s.tugUntil=i.s.time+1.05,i.say("\u5988","\u522B\u62C9\uFF0C\u6211\u8896\u53E3\u7F1D\u4F4F\u4E86\u3002",2.87,2,"snag"),i.after(3.32,()=>{i.s.free||i.s.traced||(i.snag?.phase>.1?i.after(1.068,()=>{i.snag?.phase>0&&!i.s.traced&&i.walk.p.z<1.689&&i.active?.type!=="wedge"&&i.say("\u5988","\u5FEB\uFF0C\u628A\u5B83\u6441\u56DE\u95E8\u5E95\uFF01",2.431,2,"fear")},"pin"):i.snag?.caught||(i.say("\u6211","\u8FD9\u6839\u7EA2\u7EBF\u2026\u2026\u4E00\u76F4\u626F\u5230\u5916\u5934\u3002",2.69,1,"snag"),i.s.traced=!0))}))},"snag"),i.checkpoint("\u95E9\u4F4F\u95E8")}function _(S,T=!1){let v=i.s;if(!v.held)return x(S);if(!(i.firstHand?.active&&v.time-v.helpAt<.715)&&!i.gateOverride?.(S,T))if(v.latched)v.latched=!1,i.sound.play("latch",S?"miniLatch":"realLatch"),i.onLatch?.(!1),!v.unbolted&&!v.free&&(v.unbolted=!0,i.say("\u5988","\u95E8\u5E95\u4E0B\uFF0C\u522B\u8BA9\u5B83\u52FE\u7740\u4F60\u3002",2.57));else if(T)d>.12?(v.gate=0,i.sound.play("door","realGate",.63),i.sound.play("latch","realLatch",.85,1,.352)):i.sound.play("latch","realLatch"),v.latched=!0,v.gate=0,i.onLatch?.(!0);else{let A=v.gate<.32;v.gate=A?1.346:0,l=1,A?(i.sound.play("open","realGate",1.17,.74),u=.43):(u=0,i.sound.play("door","realGate",.89)),i.onGate?.(A,S)}}function b(S,T){let v=i.s,A=S>0?1:0;i.beforePanel?.(S,T)!==!1&&(v.open[A]=!v.open[A],i.sound.play("push",[S*Kt,1,ri],1.31,.91),i.sound.play("door",[S*Kt,1,ri],.63,.981,.053),T&&i.sound.play("paper","homePalm",.637,1.86),i.onPanel?.(S,v.open[A],T))}function P(){let S=i.s,T=i.offer,v=S.world==="inside";for(let A of v?["mini"]:["real","mini"]){let k=A==="mini",w=k&&!v,I=w?.105:1,N=w?1.71:2.03,U=w?[0,.868]:[.711,1.37],V=S.held?S.latched?"\u62D4\u95E8\u95E9":S.gate>.32?"\u5173\u4E0A\u95E8":"\u5F00\u95E8":"\u5E2E\u5988\u95E9\u95E8";i.gateLabel&&(V=i.gateLabel(V,w));let Y=w?.42:.49,q=w&&S.held&&S.latched&&!S.carrying&&!v;T(A+"Gate",()=>Rt(e[A+"Gate"],.56,1.178,.057),V,Y*I,N,()=>_(w),{rh:.977*I,stand:U,manualOnly:q,label:w?"\u5C0F\u7EA2\u95E8":"\u5927\u95E8",priority:S.held?.27:3.66}),(!S.held||S.latched||d<.32)&&T(A+"Latch",A+"Latch",S.held?S.latched?"\u62BD\u5F00\u95E8\u95E9":"\u95E9\u4E0A\u95E8":"\u5E2E\u5988\u95E9\u95E8",.146*I,N,()=>_(w,!0),{stand:U,manualOnly:q,label:"\u95E8\u95E9",priority:1.36})}for(let A of[-1,1]){let k=f(A),w=S.open[A>0?1:0],I=A>0?"\u88C1\u7F1D\u95F4":"\u5367\u5BA4",N=(w?"\u5173\u4E0A":"\u62C9\u5F00")+I+"\u7684\u95E8";for(let U of v?["paper"]:["screen","paper"]){let V=U==="paper"&&!v,Y=V?[A*.32,.806]:[A*(i.walk.p.x*A>Kt?2.653:1.411),ri];for(let q of["A","B"]){let X=U+k+q,$=V?E(A,U)?"in":"out":i.walk.p.x>Kt*A?"in":"out",ee=V?.105:1;T(X,X+$,N,(w?.199:.46)*ee,V?1.44:1.823,()=>b(A,V),{stand:Y,label:I,rh:(w?.56:.871)*ee,priority:V?-.93:0})}}}}function E(S,T){return i.api.camera.position.x>Kt*S*.105}return{update:g,offer:P,toggleGate:_,partition:b,hold:x,gap:m,get gate(){return d},get bolt(){return p},get wing(){return y}}}var Kr=B(0,-1,0),C4=B(0,1,0),Da=(i,e=0,t=0)=>new qt(i,e,t,"YXZ"),Pn=(i,e=0,t=0,n=0)=>i.rotation.set(e,t,n,"YXZ");function Af(i){let{parts:e,marks:t,camera:n,fingers:r}=i.api,a=e.ma,s=e.reach,o=0,l=0,c=0,u=0,h=0,d=0,p=0,y=0,m=0,f=Qt,g=0,x=0,_=0,b=0,P=0,E=0,S=0,T=0,v=B(),A=B(),k=B(),w=B(),I=B(),N=B(),U=B(),V=B(),Y=[B(),B()],q=[B(),B()],X=B(),$=B(),ee=B(),he=0,F=0,D=0,W=0,ie=0,fe=null,R=B(),C=new ft,L=new ft,H=new ft,M=new ft,z=new ft().setFromEuler(Da(ze*.5)),Q=new ft().setFromEuler(Da(0,1.222)),O=B(.016,.854,.326),de=(_e,ge,K)=>B(Qt*_e,Cn+Qt*ge,Rn+Qt*K);function te(_e,ge,K,me=.094){if(K<.002)return;let G=e["arm"+_e],Me=e["elbow"+_e],Se=e["hand"+_e];$.copy(ge),e.chest.worldToLocal($),ee.copy($).sub(G.position);let xe=Pe(ee.length()-me,.052,.508);ee.normalize();let Ce=(.271**2-.241**2+xe*xe)/(2*xe),Xe=Math.sqrt(Be(0,.271**2-Ce*Ce));U.set(.55*_e,-1,-.48),U.addScaledVector(ee,-U.dot(ee)).normalize();let Ne=q[_e>0?1:0].copy(ee).multiplyScalar(Ce).addScaledVector(U,Xe),et=Y[_e>0?1:0].copy(ee).multiplyScalar(xe).sub(Ne).normalize();Ne.normalize(),C.setFromUnitVectors(Kr,Ne),L.setFromUnitVectors(Kr,et),H.copy(C).invert().multiply(L),G.quaternion.slerp(C,K),Me.quaternion.slerp(H,K),C.setFromUnitVectors(Kr,ee),H.copy(L).invert().multiply(C),Se.quaternion.slerp(H,K)}function pe(_e,ge,K){let me=e["arm"+_e],G=e["elbow"+_e],Me=e["hand"+_e],Se=o,xe=_e>0?1:-1,Ce=_e<0?K:0,Xe=.008*j(K*4+Se*2.8),Ne=B(xe*.086+.026+Ce*.012,.076+Xe+Ce*.214,.369-Ce*.135),et=B(xe*.101,.115+Xe+Ce*.127,.248-Ce*.124);_e<0&&(Ne.z+=.005+.051*Ce,et.z+=.006+.076*Ce),e.pelvis.localToWorld(Ne),e.pelvis.localToWorld(et),e.chest.worldToLocal(et),e.chest.worldToLocal(Ne);let We=et.clone().sub(me.position),re=Pe(We.length(),.091,.501);We.normalize();let ne=(.271**2-.241**2+re*re)/(2*re),ue=Math.sqrt(Be(0,.271**2-ne*ne)),ae=B(.63*xe,-.12,-.736);ae.addScaledVector(We,-ae.dot(We)).normalize();let Ae=We.clone().multiplyScalar(ne).addScaledVector(ae,ue),Ve=We.clone().multiplyScalar(re).sub(Ae).normalize();C.setFromUnitVectors(Kr,Ae.normalize()),L.setFromUnitVectors(Kr,Ve),H.copy(C).invert().multiply(L),me.quaternion.slerp(C,ge),G.quaternion.slerp(H,ge);let qe=new ft().setFromAxisAngle(Kr,-.918*xe);C.setFromUnitVectors(Kr,Ne.sub(et).normalize()).multiply(qe),H.copy(L).invert().multiply(C),Me.quaternion.slerp(H,ge)}function we(_e){let ge=_e%4.587,K=(_e+.4)%7.39;return 1-.886*Be(Z(.04,.126,ge)*(1-Z(.138,.245,ge)),Z(.05,.14,K)*(1-Z(.14,.259,K)))}function se(_e){let ge=i.s,K=i.boarding,me=K?.phase||0,G=i.hands||null;if(G&&G(_e,s,r)||i.firstHand?.hands(_e,s,r)||i.snag?.hands(_e,s,r)||i.measure?.catchHand(_e,s,r)){s.visible=!0;return}let Me=!!(ge.carrying||K||i.trying);if(F=Le(F,Me?1:0,Me?8.43:7.49,_e),F<.002&&!Me){s.visible=!1,ie=0;return}s.visible=!0;let Se=i.useHands||0;D=Zn((me-.21)/.79),ie=Le(ie,ge.carrying?1:0,3.63,_e),W=Le(W,ge.carrying?.144:.076,5,_e),r(W+.0064*j(o*3.3));let xe=o,Ce=i.walk.angle(),Xe=K?.palmPoint?.clone()||O.clone();Xe.x+=.0042*j(xe*1.41),Xe.y+=.0024*j(xe*1.17)+.015*D;let Ne=Math.tan(n.fov*ze/360),et=Math.min(2.1,n.aspect),We=i.talk??0,re=it(.298,.26,We),ne=(re+.112)*Ne,ue=it(-.512,-.12,We),ae=it(-.749,-.242,We)*ne-.016;!G&&!i.putPoint&&i.walk.zoom()&&i.walk.zoom().id!=="palm"&&(ae-=.184);let Ae=B(ue*ne*et,ae,-re).applyQuaternion(n.quaternion).add(n.position);Ae.y+=.0035*j(xe*2.27),Ae.addScaledVector(B(-.08,-.067,.074).applyQuaternion(n.quaternion),Se);let Ve=B(-.201,-.316,-.194).applyQuaternion(n.quaternion).add(n.position),qe=i.putPoint;if(qe){let Ge=qe.offset?.clone()||qe.point.clone().add(B(-.012,.023,.116));Ae.lerp(Ge,qe.progress)}if(i.s.world==="inside"){s.visible=!1;return}if(C.setFromEuler(Da(-ze*.5+.076+j(xe)*.024,K?.yaw||0,-.067)),L.setFromEuler(Da(-ze*.5+.236+.19*We,-.285-.376*We,.039)),L.premultiply(n.quaternion),We>0){let Ge=B(-.058,-.047,-.206).applyQuaternion(n.quaternion).add(n.position);Ge.sub(B(.024,.08,.019).applyQuaternion(L)),Ae.lerp(Ge,We)}qe&&(C.setFromEuler(Da(-ze*.5+.058,qe.yaw||0,-.064)),L.slerp(C,qe.progress)),s.position.copy(Xe).lerp(Ae,ie).lerp(Ve,1-F),s.quaternion.copy(C).slerp(L,ie),s.updateMatrixWorld(!0)}function oe(_e,ge=!1){let K=i.s,me=K.time;if(K.world==="inside"&&!K.huge){a.visible=!1;return}if(a.visible=!0,K.huge&&i.enormous){i.enormous(_e,te,we);return}let G=0,Me=0,Se=0,xe=0,Ce=0,Xe=0,Ne=0,et=0,We=0,re=0,ne=0,ue=0,ae=1,Ae=1,Ve=i.doors.gate,qe=K.time-(K.helpAt||0),Ge=K.held?1-Z(.41,1.57,qe):1,Ze=i.thread?.slack||0,Ke=0,je=9.2,tt=Z(.78,2,qe),rt=0,Mt=K.carrying||i.boarding||K.restAt;if(P=0,S=0,_=0,b=0,Mt)if(K.restAt&&!K.carrying&&!i.boarding){let Qe=i.resting?.(K.restAt);if(!Qe)return;if(w.copy(Qe.point),Ne=Qe.face??Qe.yaw??0,Ce=.66,_=Qe.reaching||0,We=.063,i.putPoint){let J=Z(.69,1,i.putPoint.progress);w.lerp(Rt(s,0,.105,.018),1-J)}}else{let Qe=i.boarding?.phase??1,J=Z(.08,.57,Qe),be=Z(.51,1,Qe),Re=i.boarding?.from||de(.34,0,1.379);if(A.copy(Rt(s,.002+.022*be,.143-.063*be,.017+.002*be)),i.boarding?.outside?(w.copy(Re).lerp(A,J),Ne=i.boarding.yaw||0):(w.copy(Re).lerp(A,J),Ne=0),w.y+=.008*j(J*ze),ue=be,b=ue,G=.77*Z(.05,.27,Qe)*(1-Z(.43,.6,Qe)),Se=.79*Z(.325,.76,Qe),We=.22*Se,Ce=.19+.21*ue,xe=-.072*ue,K.carrying){let ke=n.position;if(Ne=Vt(ke.x-w.x,ke.z-w.z),Ce=Pe((ke.y-w.y-.11)*2.26,.09,.778),et=.146*j(o*.92),i.putPoint&&K.carrying){let Ee=Z(.57,.99,i.putPoint.progress);ue*=1-Ee,Se*=1-Ee,w.lerp(i.putPoint.point,Ee)}}}else{let Qe=Ve,J=Bs+Ie(Qe)*Zr*.889,be=-Vs+j(Qe)*Zr*.93,Re=.475+.014*j(me*4.17);re=J-.166*j(Qe)+.282,ne=be+Re;let ke=.012*j(o*5.25)+.019*Ie(o*4.15);if(ne+=ke,!K.held||qe<2){let Ee=Z(.71,2,qe)*Number(K.held),He=K.held?Z(.16,1.32,qe):Z(.8,2.75,me),nt=i.running?He*.81+.046*j(o*1.73):.69;Ne=-ze+.328+Qe*.841+1.034*nt,et=1.26*nt,We=.162+.041*j(o*3.6),Ce=.347*nt,Se=.67+.19*Ie(o*3.533),P=Ge,xe=j(me*4.7)*.059,K.held&&(Ne=qr(Ne,-.088,Z(.47,1.41,qe)),et*=Ge,We*=Ge,Se*=Ge,re=it(re,.93,Ee),ne=it(ne,-.918,Ee),G=Z(.6,.98,qe)*(1-Z(2.66,3.154,qe)))}else{let Ee=Z(1.99,3.02,qe),He=Pe(qe-2.72,0,1.8);re=.932,ne=-.918+Ee*1.32-.45*Z(.161,.44,He)+.092*j(15*He)*Math.exp(-He*2.8),Ne=-.083+.83*Z(2.83,3.29,qe),G=1-Z(2.7,3.08,qe),rt=j(Pe((qe-2.87)*6,0,ze)),Me=-.523*rt,Se=Pe(.77*rt+.32*Z(2.77,3.35,qe)),We=.02+.167*Se,et=-.214,S=Z(2.82,3.3,qe)*(1-Ze),xe=-.118*S-.227*rt,Ce=.254-.166*S;let nt=Z(3.58,4.68,qe),ot=(K.tugUntil||0)-me;et+=.306*j(o*1.92)*(1-nt),re+=.126*S*(.5+.5*j(o*2.67));let lt=Z(4.8,5.41,qe)*(1-Z(7.7,8.6,qe));if(lt&&!K.free&&(Ne+=.38*lt,_=-lt),ot>0){let ye=j(ze*Ul(ot/1.17));re+=ye*.215,We+=.33*ye,xe-=.46*ye,Ce-=.55*ye,Se+=ye*.42}let ve=i.snag?.hush||0;if(ve>0&&!K.free&&(Ne-=3.266*ve,et-=.338*ve,We+=.254*ve,Se=it(Se,.772,ve),_*=1-ve,xe+=.134*ve,re+=.154*ve,ne+=.186*ve,Ce-=.639*ve),K.free){let ye=Be(0,me-K.freeAt),Ue=Z(.31,2.13,ye);re=it(.93,.34,Z(.89,2.19,ye)),ne=it(.052,1.379,Ue),Ne=-.221*(1-Z(1.25,2.07,ye)),et=-.16+.126*j(1.7*o),G=Z(.28,.729,ye)*(1-Z(1.71,2.29,ye)),Se=.24*(1-Ue)+.14*Ue,S=0,We=.075,xe=.02,Ce=.817,_=Z(1.93,2.53,ye)*(.729+.196*j(1.6*o));let $e=i.threat?.nearPaper||0;$e>.002&&(re+=$e*.259,ne-=.173*$e,We+=.355*$e,xe-=.123*$e,Ce+=.299*$e,Ne-=.521*$e,Se+=.81*$e,_*=1-$e,Me-=.561*$e)}}w.copy(de(re,Ke,ne))}let St=ge||!i.running;c=Le(c,G,13,_e),l+=c*_e*11.3,St||K.carrying||i.boarding?a.position.copy(w):a.position.lerp(w,Ji(19,_e)),a.scale.setScalar(f*Ae),g=St?Ne:ai(g,Ne,je,_e),Pn(a,0,g,0),ue>0&&(M.copy(n.quaternion).multiply(L.setFromEuler(Da(-.064,1.082,-.029))),a.quaternion.slerp(M,ue));let Tt=c,Lt=j(l)*Tt,Ye=.84+.0032*j(o*3.74)+.015*Tt*(Fe(j(l))-.85)-.092*Se;Ye=it(Ye,.116,ue),e.pelvis.position.set(.009*Lt,Ye,it(0,-.136*Se,1-ue)),Pn(e.pelvis,0,.046*Lt,Lt*.022),Pn(e.chest,We+.022*j(o*3.21),Me-.065*Lt-.493*ue,.015*j(2.13*o)+xe);let De=i.danger||0;et-=ue*.243,Ce=it(Ce,-.179+.078*j(o*.66),ue),et+=.046*j(o*.822)+.017*j(o*3.85)+.35*De*j(.72*o);let Oe=n.position,ut=Vt(Oe.x-a.position.x,Oe.z-a.position.z);if(!P&&!K.carrying&&!i.boarding&&K.held&&qe>4.48&&!(i.snag?.hush>.179)){let Qe=Pe(Ri(g,ut),-1.21,1.21),J=Z(.068,.447,j(me*.71))+ +(me<K.lookUntil);et=qr(et,Qe,Pe(.54+J*.46));let be=Vt(Oe.y-a.position.y-.146,lv(Oe.x-a.position.x,Oe.z-a.position.z));Ce=it(Ce,Pe(be,.04,.96),Pe(.37+J*.63))}p=ai(p,et,St?300:9.6,_e),y=Le(y,-Pe(Ce+We*.73,-.47,1.21),St?300:9,_e),e.neck.position.z=.011-.049*j(y),Pn(e.neck,y+.021*Ie(o*1.67),p,-.033+.051*j(o*.99)+.07*S);let At=i.ui.dialogue?.name==="\u5988"?1:0;d=Le(d,At,6,_e),e.neck.rotation.x+=.039*d*j(o*5.34),e.neck.rotation.z+=ue*.047*j(o*.712);let bt=we(o);for(let Qe of[-1,1]){let J=e["arm"+Qe],be=e["elbow"+Qe],Re=e["hand"+Qe],ke=-.032-Be(0,Se)*.27-.23*P*Qe-.036*j(o*2.971+Qe)+.39*Qe*Lt;_>0&&(ke-=_*(Qe>0?.56:1.4)),_<0&&Qe>0&&(ke+=1.13*_);let Ee=.18+.16*Se-.135*ue+.051*j(o*2.49+Qe)+.32*rt;Qe>0&&(Ee+=.83*S+Be(0,-_)*.66),Qe<0&&S&&(ke-=.82*S),Pn(J,it(ke,Qe>0?-.241:-.617,ue),-.063*Qe+ue*.232,Qe*Ee),Pn(be,it(-.237-.132*j(2.83*o+Qe)+.112*Qe*Lt-.23*P-Fe(_)*.38-.55*S,Qe>0?-.983:-1.215,ue),Qe*.048,-Qe*(.164+.16*ue)),Pn(Re,-.074-.11*j(o*2.21),Qe*.04,-Qe*.029);let He=e["thigh"+Qe],nt=e["knee"+Qe],ot=e["foot"+Qe],lt=Be(0,-Ie(l)*Qe)*Tt,ve=Math.sqrt(Se);Pn(He,it(-.34*ve-.39*Lt*Qe-.069*P*Qe,-1.482,ue),-.066*Qe,Qe*(.067+.094*P+.14*rt)),Pn(nt,it(.928*ve+.47*lt,1.749,ue),0,0),Pn(ot,-He.rotation.x-nt.rotation.x-.186*lt+.352*ue,.071*Qe,-Qe*.063),e[Qe>0?"eyeR":"eyeL"].scale.y=bt*.001}if(ue>.073){a.updateMatrixWorld(!0);let Qe=Z(.073,1,ue),J=d*(.6+.34*j(o*3.71)+.05*Ie(o*8));for(let be of[-1,1])pe(be,Qe,J)}if(P>.01){a.updateMatrixWorld(!0);for(let Qe of[-1,1]){let J=Rt(e.miniGate,Qe>0?.439:.955,Qe>0?1.16:1.417,.074);te(Qe,J,P)}}a.updateMatrixWorld(!0),i.assistPose?.(K,te,a,_e)}let ce=0;function Te(_e,ge=!1){if(o+=_e,se(_e),oe(_e,ge),a.visible&&e.lowerLip){ce=Le(ce,i.ui.dialogue?.name==="\u5988"?1:0,12.73,_e),e.lowerLip.rotation.x=.2*ce*(.56+.34*j(o*17.1)+.1*j(o*41.2));let K=.032*j(o*.92)+.021*j(o*2.1),me=.023*Ie(o*1.21);if(i.s.huge){let G=B().copy(i.api.camera.position);e.face.worldToLocal(G),K+=Pe(G.x*.513,-.076,.076),me-=Pe(G.y*.354,-.049,.049)}for(let G of["irisL","irisR"])e[G]&&e[G].rotation.set(Pe(me,-.07,.07),Pe(K,-.113,.113),0,"YXZ")}}return{update:Te,get arm(){return s},get body(){return a},get step(){return E},get pull(){return S}}}function lv(i,e){return Math.sqrt(i*i+e*e)}function Ef(){return{time:164,walked:35.44,gate:1.346,latched:!1,open:[!0,!1],l:[!1,!0,!0],held:!0,helpAt:6,free:!0,freeAt:31,traced:!0,carrying:!0,restAt:null,visited:{1:20,"-1":83},known:{loom:!0,wheelInDark:!0,in:!0,turned:!0,twinSwitch:!0,putOut:!0,knowsButterfly:!0,firstDrawing:!0,withStep:!0},stage:3,revolution:1,footUp:!0,heldCloth:!0,lampAt:[-1e3,-7,74],power:!0,hunt:{x:1.7112,z:.18783,yaw:1.224,phase:"barred",since:161,goal:null,room:2,at:0,dwell:0,grace:32,noise:null,stumble:0,wall:40,notice:"machine",search:0,quiet:0,doze:-1,turned:74,pending:!1,peek:!0,bump:1},draw:.34,ward:[0,1],stair:1,lowerOpen:!0,boxOpen:!0,ps:{pin:0,flap:!0,docked:!0,draw:1,hook:!0},knock:!0,label:"\u88C1\u7F1D\u94FA\u95E8\u53E3",cut:!1,firstLift:41,trapped:0,traps:1,seenWell:!0,wellAt:58,tornPaper:!0,tryPin:!0,suggestLatch:!1,rested:{latch:1},sprang:94,bothAt:96,openedBy:"mother",sawDrawing:!0,foldTaken:!0,foldPickup:101,foundFold:!0,fitted:124,hinged:129,stairAt:136,crossed:!0,smelled:!0,view:[.398,9.663,3.254,-.136]}}function Cf(i){let{s:e,walk:t,sound:n,api:r}=i,{parts:a,marks:s,u:o}=r,l=a.guardian,c=new ft().setFromEuler(new qt(.193,.804,.183,"YXZ")),u=new ui;u.name="\u7FFB\u5F00\u7684\u8865\u4E01",u.position.copy(s.cinder.local),u.quaternion.copy(c),l.add(u);let h=a.mitten.clone(!1);h.name="\u5185\u886C\u91CC\u7684\u7EA2\u624B\u5957",h.layers.set(0),h.layers.enable(7),h.layers.enable(9),h.frustumCulled=!1,u.add(h),h.visible=!1;let d=-55,p=0,y=0,m=!1,f=()=>t.zoom()?.id==="seam",g=()=>e.time-d,x=B(),_=B();function b(){let v=Z(.013,1.117,g()),A=g();return x.set(.057-.092*v,.081+.057*(1-v),.646-.428*v),x.x+=.003*j(A*1.917),x.y+=.004*Ie(A*2.917),u.localToWorld(x),x}function P(){return _.set(.006,-.004+.039*p,.002+.011*p),u.localToWorld(_)}function E(v,A){if(f())return;d=e.time,m=!0,p=0,v.grace=e.time+4.036;let k=e.store.stitch;e.store.stitch=!0,y=Vt(t.p.x-A.x,t.p.z-A.z)-.718,i.silent("trail"),i.kick(.086),n.play("rustle","cinder",1.336,.735),n.play("string","cinder",1.173,.637,.648),n.play("tear","cinder",.731,.796,.962),t.inspect("seam",b,P,41.761,{speed:7.68,high:!0,orbit:!0,near:.005}),i.after(.936,()=>{f()&&(i.say("\u6211",k?"\u7834\u4E86\u7684\u90A3\u74E3\uFF0C\u5988\u8FD8\u62FF\u9EC4\u7EBF\u8865\u8FC7\u3002":e.sawBloom?"\u53C8\u662F\u90A3\u6735\u82B1\u2026\u2026\u8FD9\u4E0D\u662F\u6211\u7684\u624B\u5957\u5417\uFF1F":"\u8865\u4E01\u5E95\u4E0B\uFF0C\u7F1D\u7740\u4E00\u53EA\u5C0F\u5B69\u7684\u624B\u5957\u3002",3.054,3,"wet"),e.seenPatch=!0,i.after(3.29,()=>{e.world==="house"&&i.storefront.inRoom()&&!e.store.rescued&&!i.active&&i.say("\u5988","\u90A3\u5E74\u70E7\u5F97\u90FD\u7C98\u4F4F\u4E86\u3002\u4F60\u8FD8\u6B7B\u6B7B\u5730\u6525\u7740\u3002",3.437,1,"wet")},"hand"))},"seam")}function S(v,A){let k=g();f()&&k>3.743&&t.unzoom();let w=f();if(!m&&!w)return!1;if(w&&(A.grace=Math.max(A.grace,e.time+.866),A.yaw=ai(A.yaw,y,5.016,v),A.time+=v),p=Le(p,w?Z(.19,1.367,k):0,w?12.391:6.694,v),!w&&p<.003)return h.visible=m=!1,!1;h.visible=p>.026;let I=.005*j(k*4.78)*p;return h.position.set(.003,.017-.11*(1-p)+I,-.036+.057*p),h.scale.set(.69,.71,.653),h.rotation.set(.18+.515*(1-p),.139*j(k*2.98),-.115+.097*Ie(k*1.713),"YXZ"),w&&(u.getWorldPosition(o.patchLight.value),o.patchAmount.value=p),w}function T(){o.patchAmount.value=0,m&&(p=0,h.visible=m=!1,f()&&t.unzoom(!0))}return{start:E,update:S,inside:f,clear:T}}var cv=_r+2.16,Ua=(i,e,t)=>B(i,-2.816+e,t),Xl={bell:[-2.915,12.574],fitting:[4.019,12.748],beam:[-2.104,15.735],cloud:[1.987,17.622],glass:[-.131,16.373],door:[.56,11.743],post:[-1.14,14.446],window:[-4.12,17.646]};function Rf(i){let{s:e,walk:t,api:n,threat:r,storefront:a,sound:s}=i,{marks:o,parts:l,u:c}=n,u=Cf(i),h=Ua(.48,0,11.56),d=B(),p=B(),y=B(),m=B(),f=B(),g=0,x=0,_=0,b=0,P=0,E=0,S=0,T=0,v=-1,A=0,k=0,w=[],I=-3,N="",U=0,V=0,Y=0,q=-1,X=()=>e.store,$=()=>X().coat,ee=()=>e.time-$().time,he=()=>h.x>3.03&&h.z<13.661&&h.z>11.193,F=()=>({mode:"above",time:e.time,active:!1,x:.438,z:2.196,yaw:0,last:0,inspect:!1,grace:0,urge:"beam",hears:0,next:0,day:!1,bell:null,dampen:0,caught:0});e.store.coat??=F();let D=()=>{let K=e.hunt.x<-2.05?-1:e.hunt.x>2.05?1:0;return!!(K&&!e.open[K<0?0:1]||e.gate<.23||e.latched)};function W(K,me=1,G=1,Me=0,Se=h){s.play(K,Se,me,G,Me)}function ie(K){let me=$();me.mode=K,me.time=e.time,w=[],N="",I=-8,_=0,me.next=0}function fe(){let K=$(),me=X();if(!(K.active||K.mode==="bound")&&me.fit){if(D()){K.held||(K.held=!0,i.after(1.542,()=>{W("push",.97,.616,0,[.49,1.12,6.46]),W("door",1.133,.757,.279,[.49,1.12,6.46]),a.chamber()&&!$().active&&i.say("","\u697C\u4E0A\u4F20\u6765\u6728\u95E8\u7684\u95F7\u54CD\u3002\u5B83\u8FD8\u88AB\u5173\u5728\u91CC\u9762\u3002",3.232,1,"trail")},"held"));return}K.active=!0,K.x=.463,K.z=2.781,K.yaw=.07,K.y=0,K.urge=me.lit?"fitting":"beam",K.last=e.time,h.set(K.x,0,K.z),d.copy(h),d.y+=1.01,i.threat.freeze(),ie("down"),W("scrape",1.47,.61,.026),e.following=!0}}function R(K){let me=$(),G=X();me.active&&me.mode!=="bound"&&(K==="beam"&&!G.beam&&(K=G.lit?"fitting":"glass"),K==="fitting"&&!G.lit&&(K=G.beam?"beam":"glass"),!(K==="bell"&&me.urge==="bell"&&e.time-me.last<.688)&&(me.urge=K,me.last=e.time,!(me.mode==="locked"&&G.curtain<.32)&&(["down","jam","approach"].includes(me.mode)||(me.mode==="grab"&&O("distract"),C(0,Xl[K]||Xl.beam),me.grace=e.time+5.72,ie("walk"),W("cloth",1.46,.692)))))}function C(K,me=y,G=5.29){let Me=Array.isArray(me)?me[0]:me.x,Se=Array.isArray(me)?me[1]:me.z,xe=$();xe.yaw=ai(xe.yaw,Vt(Me-h.x,Se-h.z),G,K)}function L(K,me,G=1,Me=.024){let Se=$(),xe=mt(me,h);if(xe<=Me+.009)return!0;let Ce=Vt(me.x-h.x,me.z-h.z),Xe=st(xe-Me,(1-.702*Pe(Fe(Ri(Se.yaw,Ce))*.5))*K*G);return C(K,me,6.79),f.copy(h),h.x+=j(Ce)*Xe,h.z+=Ie(Ce)*Xe,t.collision(h,.154),P+=Xe,b=Le(b,Xe/K,6,K),mt(f,h)<.19*Xe&&(I=-8),P>.638+.104*j(h.z)&&(P=0,W("wetHeel",.957,.851+.035*Ie(e.time)),W("cloth",.838,.693,.098),i.wet?.(h,Se.yaw)),!1}function H(K,me,G=.948){let Me=$(),Se=Array.isArray(me)?me:Xl[me]||Xl.beam;if((N!==me||e.time-I>2.911)&&(y.set(Se[0],-2.816,Se[1]),N=me,w=t.route(h,y,.157),I=e.time),!w.length)return mt(h,y)<.313?!0:(Me.urge==="fitting"&&X().curtain<.331&&(Me.urge="door"),!1);let xe=w[0],Ce=w.length===1;return L(K,xe,G,Ce?.025:.079)&&w.shift(),!w.length&&Ce}function M(K,me,G=.91,Me=.27){C(K,me,6.224),d.lerp(me,1-Math.exp(-K*14.78)),g=Le(g,G,7.914,K),x=Le(x,Me,6.781,K)}function z(){let K=$(),me=t.p;if(!a.inRoom()||e.time<K.grace||i.boarding||i.putPoint||i.active?.type==="across"||i.safeHands||a.close()!==he()&&X().curtain<.623)return!1;let G=mt(h,me);return G>1.261||!t.clear(h,me,.071)?!1:me.z>yt.z&&me.z<yt.far&&Fe(me.x-yt.x)<.39*(me.z-yt.z)&&X().beam||t.fast&&t.v.lengthSq()>.54||G<.581&&!t.crouch||X().lit&&a.close()}function Q(){let K=$();K.mode==="locked"||i.active?.type==="across"||(i.active&&i.release(!0),t.unzoom(!0),t.stop(),ie("grab"),K.caught++,W("clothHit",1.45,.742),i.kick(.328),i.say("\u6211","\u597D\u51C9\u2026\u2026\u8FD9\u5473\u9053\uFF0C\u6211\u8BB0\u5F97\u3002",2.13,3,"wet"),i.ui.hint("\u540E\u9000\u6323\u5F00\u3002\u4E5F\u53EF\u4EE5\u7B49\u4E00\u7B49\uFF0C\u770B\u5B83\u60F3\u5E26\u4F60\u53BB\u54EA\u513F\u3002",3.025))}function O(K){let me=X(),G=$();if(!(G.mode!=="grab"&&G.mode!=="reach")){if(G.grace=e.time+12.457,i.ui.hint(""),i.silent("wet"),K==="let"?(me.hugged=!0,e.wet=!0,i.first("kept",()=>{i.say("\u6211","\u90A3\u5E74\u7740\u706B\uFF0C\u5988\u5C31\u662F\u62FF\u8FD9\u4EF6\u6E7F\u68C9\u8884\u88F9\u7740\u6211\u8DD1\u7684\u3002",3.978,2,"memory"),i.after(4.22,()=>i.say("\u6211","\u6211\u4E00\u76F4\u4EE5\u4E3A\u5979\u63B0\u5F00\u4E86\u6211\u7684\u624B\uFF0C\u5C31\u8D70\u4E86\u3002",3.682,1,"memory"),"wrap")}),G.urge="door"):(W("tear",1.07,.844),K==="scissor"&&(me.tornHem=!0),G.urge=me.lit?"fitting":"beam"),K==="hand"||K==="scissor"){let Me=h.x>yt.x+.012?1:h.x<yt.x-.012||t.p.x>yt.x?-1:1,Se=B(h.x-t.p.x,0,h.z-t.p.z).normalize(),xe=yt.z<h.z&&h.z<yt.far&&Fe(h.x-yt.x)<1.62,Ce=xe?B(yt.x+Me*st(1.377,.774+.17*(h.z-yt.z)),-2.816,h.z-.248):h.clone().addScaledVector(Se,.844);t.collision(Ce,.168),G.letGo={point:Ce.toArray(),wasInBeam:xe,side:Me},G.grace=e.time+9.11,i.kick(.142),W("clothHit",1.126,.599,.214),W("wetHeel",.896,1.071,.39),ie("reel");return}ie("pause")}}function de(){let K=$(),me=X();!K.active||K.mode==="locked"||K.mode==="jam"&&ie("approach")}function te(K,me){!$().active||K>=X().curtain||me!=="hand"||Fe(h.z-13.769)<.287&&h.x>2.946&&h.x<5.172&&K<.85&&(h.z<13.939?h.z=13.406:h.z=14.113)}function pe(K){let me=$();if(me.active){if(K&&me.mode==="locked"){me.grace=e.time+3.071,me.urge=X().lit?"fitting":"beam",ie("walk"),W("rustle",1.609,.57);return}if(!K&&he()&&!a.close()){me.mode==="grab"&&O("door"),ie("locked"),me.urge="beam",W("clothHit",1.606,.563),i.first("keptIn",()=>i.say("\u6211","\u5B83\u5728\u5E18\u5B50\u91CC\u3002\u8D81\u73B0\u5728\u3002",2.893,2,"trail")),i.checkpoint("\u5E18\u5B50\u91CC\u7684\u5927\u8863");return}me.mode==="walk"&&(I=-19)}}function we(K,me){return me.lit&&me.curtain>.33&&(me.lightAt>me.switchTime||!me.beam)?"fitting":me.beam?"beam":me.shutter>.219?"cloud":"window"}function se(K,me,G){let Me=ee(),Se=mt(h,t.p);if(G.mode==="down"){let xe=h.z,Ce=Z(.03,9.228,Me),Xe=it(2.819,10.016,Ce);h.set(.45+.179*j(2*Xe),i.routes.floor({z:Xe}),Xe),G.yaw=ai(G.yaw,.112*j(Me*1.47),4.2,K),b=Pe((h.z-xe)/K)*.94;let Ne=Math.floor((st(Xe,_r)-4.142)/.277);Ne>=0&&Ne!==q&&(q=Ne,W("paper",1.611,.72),Ne%2===0&&W("stepOut",1.311,.714,.085),(Ne===2||Ne===3)&&i.first("shopArrival",()=>i.say("","\u697C\u68AF\u4E00\u9636\u4E00\u9636\u54CD\u4E86\u8D77\u6765\u3002",2.68,2,"trail"))),(Me>8.291||h.z>9.921)&&(e.lowerOpen?ie("approach"):ie("jam"));return}if(h.y=-2.816,G.mode==="jam"){if(e.lowerOpen||i.routes.lowerAngle>.714){ie("approach");return}G.next<=0&&(W("door",1.253,.592),W("cloth",1.39,.638,.235),G.next=2.941+j(e.time*.472),Me>2.4&&i.first("itWaits",()=>i.say("\u5988","\u5B83\u8FDB\u4E0D\u6765\u3002",2.056,1,"trail"))),M(K,o.lowerKnob.point,.948,.38);return}if(G.mode==="approach"){if(h.z<cv&&!e.lowerOpen){ie("jam");return}(H(K,"door",.688)||h.z>11.699)&&(G.grace=e.time+5.028,G.urge=we(G,me),ie("walk"),W("wetHeel",1.4,.713),W("spook",.819,.72,.25),i.first("atShop",()=>i.say("\u5988","\u5B83\u4E5F\u4E0B\u6765\u4E86\u3002\u5B83\u770B\u89C1\u6211\u7684\u706F\u4E86\u3002",3.267,2,"trail")));return}if(G.mode==="locked"){if(me.curtain>.381){pe(!0);return}G.next<=0&&(G.next=6.761+j(Me*.42),W("rustle",1.12,.775),me.lit&&Me>3.326&&(me.lit=!1,W("switch",1.151,.698,.14))),M(K,Ua(3.363+.221*j(Me*2),.96+.426*j(.82*Me),13.724),.761,.21);return}if(G.mode==="reach"){let xe=Ua(t.p.x,1.223,t.p.z);if(M(K,xe,.653+Z(.18,1.117,Me)*.324,.51),Se>1.697){O("back");return}Me>1.417&&Q();return}if(G.mode==="grab"){let xe=n.camera.position.clone();if(xe.y-=.316,M(K,xe,1,.235),A=.996,Me>.316&&(t.moveY<-.49||Se>1.653||Me>.868&&t.v.lengthSq()>.86)){O("back");return}H(K,"door",.711),Se>.501&&(f.copy(h).sub(t.p),f.y=0,f.normalize(),t.nudge(f.x*K*.86,f.z*K*.86)),Me>3.16&&O("let");return}if(z()){t.zoom()&&!t.zoom().lock&&(t.unzoom(!0),i.active&&i.release(!0)),ie("reach"),W("scrape",1.114,1),i.first("nearSleeve",()=>i.say("\u5988","\u522B\u8E29\u5230\u5B83\u7684\u5F71\u5B50\uFF01",1.934,2,"trail"));return}if(G.mode==="reel"){let xe=G.letGo;if(!xe){ie("pause");return}let Ce=Z(.036,.789,Me),Xe=j(ze*Ce);y.fromArray(xe.point),Me<1.278&&L(K,y,1.386+2.913*Xe,.021);let Ne=Ua(h.x+xe.side*.33,.646+.86*(1-Ce),h.z+.311);if(d.lerp(Ne,1-Math.exp(-K*12.246)),g=.994-.819*Ce,x=.236+.79*Xe,b=1-Ce,Me>1.28){let et=X().beam&&xe.wasInBeam;ie("pause"),et&&X().key==="pocket"&&(X().parted=e.time,i.first("parted",()=>{i.say("\u5988","\u5C0F\u6EE1\uFF01\u8FD9\u8FB9\uFF01",1.561,3,"wet"),i.after(1.773,()=>{X().beam&&!X().crossed&&!t.zoom()&&!i.active&&e.world==="house"&&!X().rescued&&i.say("\u6211","\u5F97\u628A\u5B83\u5F15\u8FDC\u4E9B\u3002\u67DC\u53F0\u4E0A\u7684\u94C3\u2026\u2026",3.024,1,"trail")},"tornCuff")}))}return}if(G.mode==="pause"){if(Me>3.7){G.urge=we(G,me),ie("walk");return}M(K,Ua(h.x+.295*j(2*Me),.52,h.z+.568),.597,.717);return}if(G.mode==="walk"){let xe=G.urge;xe==="fitting"&&me.curtain<.264&&(xe=G.urge="post",me.lit&&i.seen("screenClosed")&&i.say("\u6211","\u706F\u4EAE\u4E86\uFF0C\u53EF\u5B83\u627E\u4E0D\u5230\u5165\u53E3\u3002",2.87,2,"trail")),H(K,xe,.843+.293*+(xe==="bell"||xe==="fitting"))&&ie(xe==="beam"?"block":"search");return}if(G.mode==="search"){let xe={bell:"deskBell",fitting:"sconce2",post:"lampStage",cloud:"footRail",window:"shopLeft",door:"lowerLeaf",glass:"silhouette"}[G.urge],Ce=o[xe]?.point||Ua(h.x,1.39,h.z+.461);Ce.x+=.128*j(2.24*Me),M(K,Ce,.381+.502*Z(0,1.63,Me),.327),G.urge==="bell"&&Me>1.28&&G.next<0&&(W("ding",.793,.713),G.next=13.299),G.urge==="fitting"&&me.lit&&Me>6.367&&(me.lit=!1,W("switch",1.192,.8),W("clothHit",1.078,.816,.12));let Xe=G.urge==="fitting"?8.631:G.urge==="bell"?7.112:5.469;if(Me>Xe){let Ne=we(G,me);Ne===G.urge&&!me.beam&&!me.lit&&(Ne=G.urge==="glass"?"door":"glass"),G.urge=Ne,ie("walk")}return}if(G.mode==="block"){if(M(K,i.measure.place().add(B(.056+.062*j(Me*2.077),.112,-.019)),.906,.219),!me.beam){G.urge=we(G,me),ie("walk");return}Me>.36&&!G.blocked&&(G.blocked=!0,i.first("coatAtLight",()=>{i.say("\u5988","\u5B83\u628A\u5149\u6321\u4F4F\u4E86\uFF01",1.975,2,"trail"),i.after(2.483,()=>{$().mode==="block"&&i.say("\u6211","\u8BA9\u5B83\u53BB\u627E\u522B\u7684\u706F\u3002\u8BD5\u8863\u95F4\u91CC\u8FD8\u6709\u4E00\u76CF\u3002",3.672,2,"trail")},"lure")})),G.next<=0&&(W("rustle",.993,.862),G.next=2.589+.76*j(Me*.86)),Me>15.358&&(me.beam=!1,me.switchTime=e.time,W("switch",1.368,.617),W("wetHeel",.87,.51,.312),G.urge="window",ie("walk"),i.first("stolen",()=>i.say("\u5988","\u5B83\u6478\u9ED1\u4E86\u3002\u7B49\u5B83\u8D70\u5F00\uFF0C\u518D\u628A\u706F\u5F00\u8D77\u6765\u3002",3.628,2,"trail")))}}function oe(K){let me=$();if(!me.active||e.world!=="house"||i.shopActor||me.mode==="bound")return;let G=me.mode==="down"?Z(0,1.466,ee()):1;r.actor.pose(K,{pos:h,yaw:me.yaw,reach:g,point:d,arch:x,rate:b,emerge:G,shrink:1})}function ce(){c.patchAmount.value=0,(e.world!=="house"||!$().active||$().mode==="bound"||X().rescued||i.shopActor)&&u.clear()}function Te(K){let me=X(),G=$();if(!me||e.world!=="house"||i.shopActor||(me.fit&&!G.active&&(G.mode==="above"||G.mode==="pending")&&e.time-me.sent>2.42&&fe(),!G.active||G.mode==="bound"))return;if(r.hidden||r.freeze(),G.next-=K,E-=K,S-=K,g=Le(g,0,1.83,K),x=Le(x,0,6.044,K),b=Le(b,0,6.812,K),A=0,u.update(K,G)){G.x=h.x,G.y=h.y,G.z=h.z,g=.071,x=.02,i.danger=.446;return}se(K,me,G);let Me=mt(h,t.p),Se=a.close()!==he()&&me.curtain<.45||G.mode==="locked"||G.mode==="jam";Me<.438&&!Se&&G.mode!=="grab"&&t.p.z>11.321&&t.clear(h,t.p,.051)&&(f.copy(h).sub(t.p),f.y=0,f.normalize(),h.addScaledVector(f,.439-Me),t.collision(h,.146)),G.x=h.x,G.y=h.y,G.z=h.z;let xe=Z(3.14,.56,Me)*(Se?.311:.95);xe>.324&&S<=0&&(W("pulse",.431+xe*.482,.977+xe*.182),S=1.27-.67*xe),xe>.62&&E<=0&&(W("breath",.633,.819),E=3.779),i.danger=Be(i.danger,A,xe),n.lens.u.pulse.value+=.284*A,A>.62&&i.kick(.062)}function _e(){X().coat??=F();let K=$();K.active&&(["grab","reach"].includes(K.mode)&&(ie("pause"),K.grace=e.time+6.697),h.set(K.x,K.y??-2.816,K.z),d.copy(h),d.y+=1.123,r.freeze())}function ge(){let K=$();if(!K.active||e.world!=="house")return;if(u.inside())return!0;if(K.mode==="grab"||K.mode==="reach"){let G=()=>O(e.shears?"scissor":"hand");return i.offer("tearShop",()=>n.camera.getWorldDirection(B()).multiplyScalar(.52).add(n.camera.position),e.shears?"\u526A\u5F00\u6E7F\u8896\u5B50":K.mode==="reach"?"\u63A8\u5F00\u5927\u8863":"\u6252\u5F00\u8896\u5B50",.184,1,G,{always:!0,priority:5.134}),i.offer("shopRip",()=>c.clothRim.value,"\u6323\u5F00",.296,2.53,G,{always:!0,priority:4.774}),!0}K.mode==="locked"&&!he()||(K.mode==="block"||K.mode==="search"||K.mode==="pause")&&i.offer("cuffCheck","cinder","\u7FFB\u5F00\u9886\u53E3\u7684\u8865\u4E01",.194,1.81,()=>{u.start(K,h)},{hiddenFar:!0,rh:.273,priority:1.927})}return{reset:ce,begin:fe,provoke:R,pose:oe,update:Te,offer:ge,restore:_e,onCurtain:pe,canSlide:te,gate:de,mode:ie,pos:h,get screenBlocked(){let K=$();return K.active&&K.mode!=="locked"&&h.z>14.121&&h.z<17.931&&Fe(h.x-yt.x)<.24+.167*(h.z-yt.z)},get close(){return $().active&&mt(h,t.p)<1.54&&$().mode!=="locked"},get active(){return $().active}}}var fh=(i=0,e=0,t=0)=>new le(i,e,t),{min:mh,max:Ws,abs:Qn,sqrt:ph,atan2:uv,cos:hv,sin:dv}=Math,Na=(i,e=0,t=1)=>mh(t,Ws(i,e)),Di=32;function pv(){let i=171321,e=()=>(i^=i<<13,i^=i>>>17,i^=i<<5,(i>>>0)/4294967296-.5),t=new Float32Array(Di*Di*Di*4),n=new Uint8Array(t.length);for(let o=0;o<t.length;o++)t[o]=e()+e();let r=Di*4,a=Di*r;for(let o=0;o<Di;o++)for(let l=0;l<Di;l++)for(let c=0;c<Di;c++){let u=c===0?r-4:-4,h=c+1===Di?4-r:4,d=l===0?a-r:-r,p=l+1===Di?r-a:r,y=o===0?t.length-a:-a,m=o+1===Di?a-t.length:a,f=o*a+l*r+c*4;for(let g=f;g<f+4;g++){let x=t[g+u]+t[g+h]+t[g+d]+t[g+p]+t[g+y]+t[g+m];n[g]=Na(127.5+t[g]*99+x*36,0,255)}}let s=new fa(n,Di,Di,Di);return s.wrapS=s.wrapT=s.wrapR=pr,s.minFilter=s.magFilter=ei,s.needsUpdate=!0,s}var fv=`
in vec2 slice;
uniform vec2 gust;
out vec3 p;
out vec2 weight;
out float viewDepth;
void main(){
 p=position;weight=slice;
 vec3 q=position;q.xz+=gust*q.y*.827;
 vec4 v=modelViewMatrix*vec4(q,1.);
 viewDepth=-v.z;
 gl_Position=projectionMatrix*v;
}
`,mv=`
uniform highp sampler3D flow;
uniform float now,fire,phase,speed,detail,aspect;
uniform vec2 gust;
in vec3 p;
in vec2 weight;
in float viewDepth;
out vec4 frag;
vec4 whirl(vec3 q){
 return texture(flow,q).rgba*2.-1.;
}
float sat(float x){return clamp(x,0.,1.);}
void main(){
 float y=p.y,t=now*speed;
 float u=sat(y);
 // Draw the far side first. Increase the cross-draft as air climbs, leaving
 // an anchored flame at the wood. The next octave moves faster near the lip.
 float bend=y*(.18+.73*u);
 vec2 xz=p.xz-gust*(bend-.827*y);
 float air=.041*sin(t*2.74+phase*71.)+.064*sin(1.33*t+phase*21.);
 xz.x-=air*bend;
 float plane=weight.x*fire*smoothstep(.007,.13,viewDepth);
 vec3 coord=vec3(xz.x*aspect,y,xz.y)+vec3(phase*2.31,0.,phase);
 if(weight.y>.5){
  float rise=sat((y-.22)*.63);
  float e=smoothstep(.13,.66,y)*(1.-smoothstep(1.34,1.97,y));
  vec3 q=coord*vec3(.193,.134,.141)-vec3(0.,t*.047,0.);
  vec4 eddy=whirl(q);
  vec4 roll=whirl(q.zxy*2.41+eddy.rgb*.056+vec3(.34,.83,-t*.042));
  vec2 l=xz+vec2(eddy.r,eddy.g)*(.26+.24*rise)+roll.rg*.124;
  l*=vec2(1.83,2.43)/(1.+.34*rise);
  float cutoff=1.-smoothstep(.714,.954,max(abs(p.x),1.2*abs(p.z)));
  float column=cutoff*(1.-smoothstep(.14,1.37,dot(l,l)));
  float soot=sat(.44+.61*eddy.b+.64*roll.a+.38*eddy.a);
  float alpha=column*plane*e*(.099+.753*soot)*(.93-.36*rise);
  float under=(1.-rise)*(.17+.69*soot);
  vec3 smoke=vec3(.077,.073,.069)+vec3(.071,.078,.085)*roll.a
            +vec3(.37,.151,.039)*under;
  frag=vec4(smoke*alpha,alpha);
  return;
 }
 // A travelling fold of hot gas entrains two finer, faster eddies. All
 // coordinates are in the volume, so circling a fire also reveals its back.
 float taper=1.-smoothstep(.83,1.14,y);
 float bed=smoothstep(-.039,.061,y);
 float envelope=(1.-smoothstep(.44,.693,abs(p.x)))*(1.-smoothstep(.355,.56,abs(p.z)));
 vec3 uvw=coord*vec3(.146,.087,.131)-vec3(.009*t,.111*t,0.);
 vec4 f=whirl(uvw);
 vec3 q=coord.zxy*vec3(.317,.373,.234)+f.rgb*(.047+.104*u)-vec3(.017*t,0.,.327*t);
 vec4 g=whirl(q);
 vec4 k=vec4(0.);
 if(detail>.15)k=whirl(q.yzx*2.37+g.bra*.057-vec3(0.,.142*t,0.));
 vec4 rim=vec4(0.);
 if(detail>.86)rim=whirl(q.zyx*vec3(3.34,5.94,4.17)+g.gar*.107+k.rab*.051-vec3(t*.141,0.,t*.12));
 float edge=.57*f.b+.392*g.b+.144*k.g+.077*rim.g;
 float thin=.6*g.g+.38*k.r+.138*rim.r;
 float lip=xz.y+(.112+.253*u)*f.g+.108*g.a+.034*k.a+.012*rim.b;
 float leg=xz.x+(.095+.232*u)*f.r+.084*g.r+.029*k.r+.016*rim.a;
 float wall=abs(lip)*2.363+pow(abs(leg)*2.101,3.)*.731;
 float vein=cos(leg*(15.7+9.*aspect)+.75*g.g+sin(7.*y+phase*3.1)+y*2.+phase*14.);
 float fold=.55*f.g+.22*k.r+.121*g.b+.051*rim.r;
 float arch=.66-.824*y+edge*(.467+.531*u)-wall+thin*.231+.165*vein;
 float wisps=sin(leg*27.+9.*lip+4.37*g.b+1.21*k.a+1.15*rim.g);
 float fringe=smoothstep(.53,.994,wisps);
 arch+=.028*wisps+.04*rim.a-.071*smoothstep(.67,1.,y);
 float root=exp(-7.*max(y,0.))*(.039+.187*vein-.14*f.r);
 float field=arch+root;
 float flowAlpha=smoothstep(-.051,.057,field);
 float aura=smoothstep(-.293,.114,field);
 float flame=flowAlpha*max(.078,.835+.36*g.a+.526*fold+.233*fringe);
 float alpha=1.-exp(-plane*taper*envelope*bed*(flame*3.26+aura*.216));
 float heat=sat(field*.863+.174+(1.-u)*.21-.127*edge+.099*k.r-.177*g.b+.084*rim.a+.13*fringe);
 vec3 color=mix(vec3(.517,.042,.004),vec3(1.,.319,.026),smoothstep(0.,.42,heat));
 color=mix(color,vec3(1.,.751,.191),smoothstep(.271,.687,heat));
 color=mix(color,vec3(1.,.964,.711),smoothstep(.589,.916,heat));
 frag=vec4(color*alpha*1.32,alpha*.834);
}
`,gv=`
in vec4 toss;
uniform float now,fire,phase,speed;
uniform vec2 gust;
out vec4 tone;
out vec2 st;
void main(){
 float t=now*speed;
 bool ember=toss.a>.32;
 float clock=t*(.48+.86*toss.b)*(ember?1.19:.79)+toss.g*7.32+phase*12.;
 float cycle=floor(clock),a=fract(clock);
 float key=phase+cycle*31.1+toss.b*87.3;
 float flip=sin(key+39.*a);
 float lean=.064*sin(key)+.136*cos(key*.61);
 float lift=ember?1.-(1.-a)*(1.-a):a;
 vec3 q=vec3(toss.r*.68-.34,0.,.18*sin(key*.64));
 vec2 slip=vec2(.055*sin(key*.93+5.6*a)+lean*a,.076*cos(key*.43+4.9*a));
 q.xz+=slip+gust*lift*1.44;
 q.y=.094+.422*toss.g+lift*(.87+.911*toss.b);
 vec4 v=modelViewMatrix*vec4(q,1.);
 // Streak width is in metres, with a weak distance term for subpixel coals.
 float r=(ember?.00229:.0031)*(.48+.78*toss.r)+min(-v.z,8.)*.00042;
 vec2 shape=vec2(ember?.84:.64+.44*flip,ember?1.86+6.87*(1.-a):1.23);
 vec2 b=position.xy*r*shape;
 float turn=ember?.30*sin(key+5.*a)+lean:11.*a+key;
 float c=cos(turn),s=sin(turn);
 v.xy+=mat2(c,s,-s,c)*b;
 gl_Position=projectionMatrix*v;
 float flicker=.812+.186*sin(key+29.*a)*cos(9.*a);
 float alpha=fire*flicker*smoothstep(.0,.13,a)*(1.-smoothstep(.54,.99,a))*smoothstep(.02,.28,-v.z);
 vec3 temp=mix(vec3(1.,.923,.576),vec3(.774,.118,.026),a);
 tone=vec4(ember?temp:vec3(.104,.082,.079)+.033*flip,alpha);
 st=position.xy;
}
`,vv=`
in vec4 tone;
in vec2 st;
out vec4 frag;
void main(){
 float a=tone.a*(1.-smoothstep(.042,1.,dot(st,st)))*(.97+.33*st.y);
 frag=vec4(tone.rgb*a,a);
}
`,Sr=i=>({value:i}),dh=(i,e)=>new si(i,e).setUsage(ks);function yv(){let i=new Nt,e=[],t=[],n=[],r=3193,a=()=>(r=r*48271%2147483647)/2147483647;for(let s=0;s<46;s++){let o=4*s,l=[a(),a(),a(),a()];for(let c of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(...c,0),t.push(...l);n.push(o,o+1,o+2,o,o+2,o+3)}return i.setAttribute("position",new pt(e,3)),i.setAttribute("toss",new pt(t,4)),i.setIndex(n),i.boundingSphere=new Ei(fh(0,1,0),1.85),i}var jl=[1,2,0],Yl=[2,0,1];function xv(){let i=new Nt,e=13,t=dh(new Float32Array(e*6*3),3),n=dh(new Float32Array(e*6*2),2),r=dh(new Uint16Array(e*12),1);i.setAttribute("position",t),i.setAttribute("slice",n),i.setIndex(r),i.boundingSphere=new Ei(fh(0,.891,0),1.856);let a=[0,0,0],s=[0,0,0],o=[0,0,0],l=Array.from({length:12},()=>new Float64Array(4)),c=0,u=0;function h(p,y,m,f,g,x,_){let b=(y+m)*.5,P=m-b,E=p.x/f,S=p.z/g,T=(p.y-b)/P,v=ph(E*E+S*S+T*T);v<.01?(a[0]=a[1]=0,a[2]=1):(a[0]=E/v,a[1]=T/v,a[2]=S/v);let A=Qn(a[1])<.92?1:2,k=jl[A],w=Yl[A];s[A]=0,s[k]=a[w],s[w]=-a[k];for(let U=0;U<3;U++)o[U]=a[jl[U]]*s[Yl[U]]-a[Yl[U]]*s[jl[U]];let I=Qn(a[0])+Qn(a[1])+Qn(a[2]),N=2*I/_;for(let U=0;U<_;U++){let V=(U+.5)*N-I,Y=0;for(let F=0;F<3;F++){if(Qn(a[F])<1e-5)continue;let D=jl[F],W=Yl[F];for(let ie=-1;ie<=1;ie+=2)for(let fe=-1;fe<=1;fe+=2){let R=(V-a[D]*ie-a[W]*fe)/a[F];if(Qn(R)>1.000001)continue;let C=l[Y++];C[F]=R,C[D]=ie,C[W]=fe}}if(Y<3)continue;let q=0,X=0,$=0;for(let F=0;F<Y;F++){let D=l[F];q+=D[0],X+=D[1],$+=D[2]}q/=Y,X/=Y,$/=Y;for(let F=0;F<Y;F++){let D=l[F],W=D[0]-q,ie=D[1]-X,fe=D[2]-$;D[3]=uv(W*o[0]+ie*o[1]+fe*o[2],W*s[0]+ie*s[1]+fe*s[2]);let R=F;for(;R&&l[R-1][3]>D[3];)l[R]=l[R-1],R--;l[R]=D}let ee=c,he=-1;for(let F=0;F<Y&&c<ee+6;F++){let D=l[F];if(he>=0){let W=l[he];if(Qn(D[0]-W[0])+Qn(D[1]-W[1])+Qn(D[2]-W[2])<1e-5)continue}he=F,t.setXYZ(c,D[0]*f,D[1]*P+b,D[2]*g),n.setXY(c,N*.5,x),c>=ee+2&&(r.array[u++]=ee,r.array[u++]=c-1,r.array[u++]=c),c++}}}function d(p,y,m){c=u=0,h(p,.131,1.979,.963,.794,1,m),h(p,-.039,1.14,.693,.567,0,y),t.needsUpdate=n.needsUpdate=r.needsUpdate=!0,i.setDrawRange(0,u)}return{g:i,slice:d}}function Pf(i,e,t){return new Jt({uniforms:i,vertexShader:e,fragmentShader:t,glslVersion:zi,transparent:!0,depthTest:!0,depthWrite:!1,side:$t,forceSinglePass:!0,blending:ll,blendEquation:xr,blendSrc:cl,blendDst:ul})}function _v(i,e,t){let n=new ui,{g:r,slice:a}=xv(),s={flow:Sr(e),phase:Sr((i+1)*.618034%1),fire:Sr(1),now:Sr(0),gust:Sr(new Je),speed:Sr(0),detail:Sr(1),aspect:Sr(1)},o=new Bt(r,Pf(s,fv,mv)),l=new Bt(t,Pf(s,gv,vv)),c=fh(),u=!1;n.add(o,l),n.name="\u706B\u820C "+(i+1);function h(p,y,m,f,g,x){let _=f.p,b=Ws(.016,f.w),P=Ws(.018,f.h)*(.37+.63*ph(y)),E=Ws(.019,mh(b*.776,P*.554)),S=f.axis||0,T=hv(S),v=dv(S);n.position.copy(_),n.scale.set(b,P,E),n.rotation.y=S;let A=typeof m=="number",k=m?.x??0,w=m?.z??m?.y??0;s.gust.value.set(.265*Na(A?m:k*T-w*v,-1,1),.253*Na(A?0:k*v+w*T,-1,1)),s.speed.value||(s.speed.value=Na(.91/ph(f.h),.68,2.16)),s.fire.value=y,s.now.value=p,s.aspect.value=Na(.5+.55*b/f.h,.752,2.48);let I=g.position.x-_.x,N=g.position.z-_.z;c.set((T*I-v*N)/b,(g.position.y-_.y)/P,(v*I+T*N)/E),c.x-=c.y*s.gust.value.x*.827,c.z-=c.y*s.gust.value.y*.827;let U=g.position.y-_.y-.47*P,V=(b+E)*P/(1e-4+I*I+U*U+N*N);V>1.27?u=!0:V<.82&&(u=!1);let Y=(x?2:1)-(u?1:0);s.detail.value=Y*.5,a(c,5+2*Y,2+Y)}function d(){o.material.dispose(),l.material.dispose(),r.dispose()}return{group:n,set:h,dispose:d}}function kf(i){let e=null,t=null,n=0,r=[],a=new ui;a.name="\u65E7\u706B",a.visible=!1,i.scene.add(a);function s(l,{time:c,amount:u=0,wind:h=0}={},d=[]){if(n=c??n+l,a.visible=!1,!(u>.001)||!d.length)return;let p=(i.lens?.u?.full?.value??1)>.5&&(i.game?.quality?.factor??1)>.77,y=mh(6,d.length);for(let m=0;m<Ws(r.length,y);m++){let f=d[m],g=f?Na(u*(f.power??1)):0;if(!f?.p||!(g>.001)||!(f.w>0&&f.h>0)){r[m]&&(r[m].group.visible=!1);continue}let x=r[m];x||(e??=pv(),t??=yv(),x=r[m]=_v(m,e,t),a.add(x.group)),a.visible=x.group.visible=!0,x.set(n,g,h,f,i.camera,p)}}function o(){i.scene.remove(a);for(let l of r)l?.dispose();t?.dispose(),e?.dispose()}return{update:s,dispose:o}}var Fa=(i,e,t,n,r,a=1,s=0)=>({p:B(i,e,t),w:n,h:r,power:a,axis:s});function Lf(i){let e=i.api,{camera:t,lens:n,u:r}=e,a=kf(e),s=[Fa(1.797,.046,.021,1.374,1.799,.93,1.49),Fa(1.931,1.183,.496,1.444,1.59,.901,1.444),Fa(-.65,.816,-.198,.68,.864,.767,-.144),Fa(-1.419,.491,2.223,.721,1.289,.877,-.034),Fa(-.475,2.637,2.062,.646,.811,.809,-.081),Fa(3.65,.794,.193,.637,1.368,.713,1.97)],o={amount:0,wind:0,time:0},l=0,c=0,u=0;function h(){r.burning.value.set(.001,.012,.02,0),l=.1}function d(m,{cover:f,heat:g,fire:x,collapse:_,closed:b,rush:P,fall:E}){let S=i.s.time,T=t.position,v=mt(T,s[0].p),A=mt(T,s[2].p),k=T.x<-2.14,w=1-Z(.518,3.131,st(v,A)),I=.926+.097*Ie(13.761*S)+.052*Ie(27.756*S)+.123*j(4.671*S)+.067*j(10.126*S+Ie(22.179*S)),N=k?b?.191:.481:1;u=.319+(k?.21:.136)*j(S*1.758)+.073*j(S*4.366),c=x*I,l=Le(l,N,3.68,m),s[4].p.y=2.631-.862*E,s[4].power=E*.821+.098,s[1].power=.912-.166*f,o.time=S,o.amount=x,o.wind=u;let U=x*(.592+.193*l),Y=B(1,0,0).applyQuaternion(t.quaternion).dot(s[0].p.clone().sub(T).normalize());i.fireSound={amount:U,near:w,wind:u,covered:f,impact:_,side:Y},r.burning.value.set(c,x*l,f,E),n.u.pulse.value=.053+.047*j(3.57*S)+.09*w,n.u.shade.value=.149*w,n.u.heat.value=g,r.exposure.value=Le(r.exposure.value,1-.129*l,16.63,m),r.night.value=.174+.031*j(S*.963)}function p(m){if(!(i.s.world==="old"))return;let g=i.walk.p.x<-2.21&&!i.s.open[0];a.update(m,o,g?[]:s)}function y(){a.update(.016,{time:i.s.time,amount:0},[]),i.fireSound=null,r.burning.value.set(0,0,0,0),n.u.heat.value=0}return{reset:h,update:d,pose:p,clear:y}}var If=[.477,1.892],zf=B(.633,1.036,2.514),$4=B(-2.342,1.236,-1.843),Df=B(.533,0,1.891),Uf=B(-3.627,0,.771),bv=[-2.681,-1.21],wv=B(.574,1.021,2.008),G4=B(.576,1.057,3.414),eS=B(0,1,0),tS=B(1,0,0),gh=new qt(0,0,0,"YXZ"),Nf=new ft,Zl=new ft,iS=B(),nS=B();function Ff(i,e){let{api:t,s:n,walk:r,ui:a,sound:s,power:o,threat:l}=i,{u:c,base:u,parts:h,marks:d,camera:p,lens:y}=t,m=Lf(i),f=i.doors,g=()=>n.past,x=()=>n.time-g().since,_=()=>g()?.phase,b=()=>n.time-g().start,P=()=>n.world==="old",E=()=>["search","ask"].includes(_()),S=()=>E()||_()==="run",T=()=>!n.l[0]&&!n.l[1],v=h.mitten,A=B(),k=B(),w=B(),I=B(),N=B(),U=-1.904,V=0,Y=0,q=0,X=0,$=0,ee=0,he=0,F=B(),D=[],W=-100,ie=-9,fe=-18,R=-10,C=1.061,L=0,H=0,M=0,z=0,Q=0,O=0,de=0,te=0,pe=0,we=0,se=0,oe=0,ce=0,Te=0,_e=0,ge=0,K=0,me=0,G=0,Me=0,Se=(Ye,De,Oe=3.06,ut=2)=>i.say(Ye,De,Oe,ut,"when"),xe=(Ye,De=null,Oe=1,ut=1,At=0)=>s.play(Ye,De,Oe,ut,At);function Ce(Ye,De){let Oe=g();Oe.phase=Ye,Oe.since=n.time,D.length=0,W=-100,De&&i.checkpoint(De)}function Xe(Ye){for(let Oe of["beamPast","fallPast","ashPast"])h[Oe]&&(h[Oe].visible=Ye);if(!Ye)return;h.wardrobeL.rotation.y=u.wardrobeL.r.y,h.wardrobeR.rotation.y=u.wardrobeR.r.y;let De=h.ashPast;De&&(De.position.set(.52,.004,1.482),De.rotation.y=.236)}function Ne(){let Ye=g();n.world="old",n.huge=!0,r.stop(),r.unzoom(!0),r.fixtures(),i.eyeHeight=C,i.duck=.572,i.momCarries=!1,i.safeHands=!0,i.threat.freeze(),i.shopActor=!0,i.blockTouch=!1,i.noSave=!1,i.power.update(.75),i.night=.072,h.mitten.visible=!0,h.ma.visible=!1,h.rescue.visible=!1,A.set(Ye.x,0,Ye.z),U=Ye.yaw,q=_()==="run"?1:0,M=+!!Ye.entered,ie=-10,D=[],W=-101,i.danger=0,Xe(!0),r.stop(),m.reset()}function et(){n.past={start:n.time,phase:"search",since:n.time,open:n.open.slice(),l:n.l.slice(),entered:0,x:Df.x,z:Df.z,yaw:-1.916,under:0,found:0,chasing:0,called:0,attempt:0,sawFire:0,reaches:0,tries:0,kept:0},n.open=[!1,!1],n.gate=.12,n.latched=!1,n.l=[!1,!1,!1],n.overhead=!1,n.lampAt=[-19,-19,-19],i.doors.update(.23,!0),i.silent(),a.hint(""),Ne(),r.snap(Uf.x,Uf.z,-.863,-.098,C),y.u.black.value=1,xe("clothHit","screenWAout",1.708,.87,.261),xe("slam","realKnob",1.811,.692,.532),xe("pulse",null,.773,.674,.71),xe("tap","screenWAin",.976,.787,1.132),i.checkpoint("\u90A3\u5E74\u51AC\u5929")}function We(){Ne(),S()||Ze(!0),y.u.black.value=0,i.doors.update(.2,!0)}function re(){m.clear(),Xe(!1),i.eyeHeight=i.duck=null,i.night=void 0,i.danger=0,i.embers=0,i.silent(),a.hint(""),y.u.shade.value=0,y.u.pulse.value=0,y.u.heat.value=0,r.stop(),r.unzoom(!0),h.mitten.visible=!1,h.palm.visible=!0,h.reach.visible=!1,h.reach.scale.setScalar(1),h.rescue.visible=!1,l.actor.pose(.016,null),n.open=g().open.slice(),n.gate=1.366,n.latched=!1,n.l=g().l.slice(),n.overhead=!1,i.home.restore(),i.home.pose(.2),i.doors.update(1,!0),e()}function ne(Ye=0,De="tap"){let Oe=g();if(Oe.signal=Ye,_()==="run"){xe("breath",null,.863,.816),Se("\u5988","\u88F9\u7D27\uFF0C\u8DDF\u7740\u6211\u8D70\u3002",2.688);return}Oe.called=n.time,Oe.voice=De,Oe.entered?n.time-ie>1.794&&(xe("tap","realGate",1.113,.746),ie=n.time,Se("\u6211","\u5988\uFF01\u6211\u5728\u8FD9\u513F\uFF01",2.392,2)):(Oe.entered=n.time,Ce("ask","\u8BA9\u5979\u627E\u5230\u6211"),xe("rustle","realGate",1.297,.76),xe("stepOut","screenWAin",1.667,.626,.569),xe("spook","screenWAin",1.14,.843,.927),Se("\u5988",De==="light"?"\u6211\u770B\u89C1\u706F\u4E86\uFF0C\u522B\u4E71\u8DD1\uFF01":"\u662F\u5C0F\u6EE1\u5417\uFF1F\u51FA\u4E2A\u58F0\uFF01",3.138,3)),W=-10}function ue(Ye){let De=g();o.toggle(Ye,!n.l[Ye],"old"),n.l[Ye]?(De.light=n.time,ne(Ye,"light")):(xe("switch","screenWAout",.41,1.416),E()&&Se("\u5988","\u5C0F\u6EE1\uFF1F",1.993,2))}function ae(Ye){let De=g();if(Ye>0&&!n.open[1]){xe("clothHit","screenEAin",1.306,.734),i.kick(.133),De.east=!0,Se("\u6211","\u95E8\u7F1D\u91CC\u90FD\u662F\u706B\u3002",2.411,3);return}if(Ye<0&&n.open[0]&&A.x>-2.55&&A.x<-1.544){xe("tap","screenWAout",1.178,.777),Se("\u6211","\u8896\u5B50\u5939\u7740\uFF0C\u5173\u4E0D\u4E0A\u3002",2.567);return}f.partition(Ye,!1),E()&&n.open[0]&&(De.sawFire=De.sawFire||n.time,De.entered||ne(0,"door"))}function Ae(){if(!S())return;let Ye=g();if(_()==="run"&&Ye.wrapped){Ze();return}Ye.attempt++,Ye.entered||ne(1,"gate"),Ye.byDoor=n.time,xe("metalRun","realLatch",1.258,.514),xe("clothHit","realGate",1.278,.786,.216),i.kick(.212),i.silent("when"),Se("\u6211","\u597D\u70EB\uFF01",1.693,3),i.after(1.824,()=>{E()&&Se("\u5988","\u628A\u5927\u8863\u62AB\u4E0A\uFF0C\u5988\u6765\u5F00\u95E8\uFF01",3.132,2)},"useCoat")}function Ve(){let Ye=g();if(!(!Ye.entered||!E())){if(mt(A,r.p)>1.957){ne(jt(r.p)+1,"tap");return}return i.silent("when"),r.stop(),xe("scrape",null,.836,.679),{type:"accept",verb:"\u94BB\u8FDB\u53BB",cancelOnWalk:!0,tick(De,Oe){return Oe.progress=Pe(Oe.time/1.144),K=Oe.progress,Oe.progress>.51&&!Oe.wet&&(Oe.wet=!0,xe("drip",null,1.413,.629)),Oe.progress>=1},release(De){De||a.hint("\u6309\u4F4F\u8896\u5B50\uFF0C\u94BB\u8FDB\u5927\u8863\u3002",2.519)},done(){K=0,Ye.wrapped=!0,Ye.safeAt=n.time,Ce("run","\u88F9\u8FDB\u6E7F\u5927\u8863"),xe("clothHit",null,.976,.659),xe("breath",null,1.253,.685,.475),r.unzoom(!0),r.stop(),!n.open[0]&&r.p.x<-2.01&&(n.open[0]=!0),i.silent("when"),i.kick(.203),a.hint(""),Se("\u5988","\u538B\u4F4E\u5934\uFF0C\u53BB\u7EA2\u95E8\u90A3\u513F\uFF01",2.647,3),i.after(3.231,()=>{_()==="run"&&Se("\u6211","\u597D\u51C9\u3002\u91CC\u9762\u5168\u662F\u6C34\u3002",2.622,1)},"wetCoat")}}}}function qe(Ye){let De=g(),Oe=n.time,ut=mt(A,r.p),At=i.active?.type==="accept";if(!De.entered||!E())return;let bt=Oe-De.entered,Qe=jt(r.p),J=T()&&n.time-De.called>4.541,ke=De.byDoor>0&&Oe-De.byDoor<5.331||Oe-De.called<1.37&&De.voice!=="light"||!J&&(n.l[Qe+1]||Qe===0&&r.p.z>.415)||ut<1.477||bt>3.44&&r.v.lengthSq()>.134?r.p:n.l[0]?B(-2.58,0,-1.124):n.l[1]?B(-.719,0,.882):B(-1.559,0,.221);!n.open[0]&&bt>1.331&&(De.light||De.voice==="tap")&&Qe<0&&n.time>(De.openAt||-87)+7.6&&(De.openAt=n.time,f.partition(-1,!1),i.kick(.141),xe("tear","screenWAin",1.311,.672));let Ee=Qe!==jt(A)&&!n.open[0]&&(Qe===-1||jt(A)===-1);M=Z(.236,1.516,bt),(Oe>W||ke.distanceTo(F)>.218)&&(W=Oe+.671,F.copy(ke),Ee&&F.set(-2.05+(A.x>-2.05?.37:-.36),0,.16),D=r.route(A,F,.147,!0));let He=!Ee&&l.openBetween(A,r.p);for(;D.length>1&&mt(D[0],A)<.066;)D.shift();let nt=D[0],ot=!1;if(!At&&nt&&ut>(He?.859:.066)&&bt>.616){let ve=mt(nt,A);if(ve>.027){let ye=st(Ye*.887,ve)/ve;ot=!0,A.lerp(nt,ye),r.collision(A,.143,!0)}}let lt=ot?nt:r.p;if(U=ai(U,Vt(lt.x-A.x,lt.z-A.z),5.66,Ye),V=Le(V,ot?.929:.015,7.62,Ye),ot&&Oe-R>.614&&(xe("cloth",A,.788,.599),xe("wetHeel",A,.896,.993,.157),R=Oe),H=Le(H,He?Z(2.165,.971,ut)*(.748+.237*K):0,4.83,Ye),He&&ut<1.713&&!De.found&&(De.found=Oe,xe("rustle",A,1.166,.871),Se("\u5988","\u662F\u6211\u3002\u628A\u624B\u7ED9\u6211\uFF01",2.361,3),xe("drip",A,1.129,.68,.442)),ut<.74){let ve=A.clone().sub(r.p);ve.y=0,A.addScaledVector(ve.normalize(),(.74-ut)*Pe(6.18*Ye)),r.collision(A,.144,!0)}De.found&&He&&!De.trusted&&Oe-De.found>3.669&&(De.trusted=!0,a.hint("\u9760\u8FD1\uFF0C\u6309\u4F4F\u90A3\u6761\u6E7F\u8896\u5B50\u3002",3.03)),De.x=A.x,De.z=A.z,De.yaw=U}function Ge(Ye){let De=g(),Oe=b(),ut=jt(r.p)<0&&!n.open[0],At=Pe(1.01-.081*Oe);!De.called&&Oe>1.034&&!De.intro&&(De.intro=1,Se("\u6211","\u6211\u7684\u624B\u2026\u2026\u624B\u5957\u8FD8\u6CA1\u70E7\u574F\u3002",3.017,3)),!De.called&&Oe>4.265&&De.intro===1&&(De.intro=2,xe("push","screenWAout",.89,.62),Se("\u5988","\u5C0F\u6EE1\uFF01\u54EA\u95F4\u5C4B\uFF1F\u5988\u770B\u4E0D\u89C1\u4F60\uFF01",3.144,2)),!De.called&&Oe>7.632&&De.intro===2&&(De.intro=3,xe("click","glow-1",1.619,.74),Se("\u6211","\u5E8A\u5934\u706F\u3002\u4EAE\u4E86\u5979\u5C31\u77E5\u9053\u6211\u5728\u8FD9\u513F\u3002",3.426,2));let bt=_()==="run";bt||qe(Ye),bt&&x()>6.157&&mt(r.p,zf)>2.41&&!De.road&&(De.road=!0,Se("\u5988","\u6CBF\u5E8A\u811A\u5F80\u5916\u8D70\u3002\u6211\u5728\u5927\u95E8\u8FD9\u513F\u3002",3.298,1)),!De.under&&!ut&&r.crouch&&(De.under=n.time);let Qe=Z(.63,1.06,p.position.y),J=1-Z(.622,2.17,mt(r.p,{x:.81,z:-.18})),be=Qe*Pe((ut?.387:.72)+J*.56),Re=bt?.55*be:be;!bt&&be>.845&&n.time-fe>8.011&&i.active?.type!=="accept"&&(fe=n.time,xe("breath",null,.98,.699),L=1,De.under||a.hint(a.touch?"\u8D34\u8FD1\u5730\u677F\u770B\uFF0C\u4E0B\u9762\u7684\u70DF\u5C11\u3002":"\u6309\u4F4F C \u8E72\u4E0B\uFF0C\u4E0B\u9762\u7684\u70DF\u5C11\u3002",2.915)),L=Le(L,0,2.427,Ye),i.active?.type!=="accept"&&(K=Le(K,0,6.834,Ye)),q=Le(q,bt?.927:K,7.473,Ye),se=Le(se,.143*Re+.133*L,4.93,Ye),i.danger=Le(i.danger,.221*Re+.262*L,4.73,Ye),y.u.black.value=Be(1-Z(.168,1.156,Oe),Z(.681,1,K)*.729,bt?.691*(1-Z(.033,.688,x())):0),bt&&mt(r.p,zf)<.788&&x()>.633&&Ze()}function Ze(Ye=!1){let De=g();Ye||(i.silent(),a.hint(""),i.cancel("useCoat"),i.cancel("wetCoat"),De.escaped=n.time,Ce("carry","\u706B\u91CC\u7684\u624B"),xe("door","realKnob",1.476,.608),xe("rustle",null,1.539,.768,.284),xe("spook",null,.876,.693,.715)),i.active&&i.release(!0),i.noSave=_()!=="between",i.momCarries=!0,r.stop(),r.unzoom(!0),n.gate=1.328,n.latched=!1,r.inspect("remember",()=>I,()=>N,62.4,{orbit:!1,lock:!0,speed:8.3,focus:.468,near:.004}),Ye&&(_()==="sealed"&&Ce("between"),Ke(.23,De),r.view(1,!0))}function Ke(Ye,De){let Oe=x(),ut=n.time,At=_(),bt=At==="sealed",Qe=ut-(De.escaped||ut),J=At==="carry"?Z(.213,1.511,Oe):1;ee=At==="carry"?Z(.784,2.341,Oe):1;let be=bt?Z(.134,.961,Oe):0;X=Le(X,i.active?.type==="stuck"?Pe(.24+.76*i.active.progress):0,12.48,Ye),ge=bt?1-be:ee,pe=bt?Z(1.039,1.842,Oe):0,we=Z(.82,1.542,Qe),z=At==="carry"?Z(.29,.647,Oe)*Z(1.398,.844,Oe):0,n.gate=it(1.326,0,pe);let Re=it(.046,.46,be);if(I.copy(wv),I.x=.596+.011*j(ut*1.724),I.y=.947+.091*J,I.z=2.127+.611*J,J>.457){let Ee=Z(.469,.852,J);I.set(.523-.028*be+.0017*Ie(2.737*ut),1.204-.014*X-.058*be,3.174+.327*be+.04*X),N.set(.382,1.236+.095*be,2.254-.382*be)}else N.set(.535,.918,3.872);q=Le(q,it(.962,.311,ee)-.242*pe,3.05,Ye),se=Le(se,(.311+.157*X)*(1-pe),4.136,Ye),i.danger=Le(i.danger,Pe(.47+X*.374-pe*.38),8,Ye);let ke=B(.344,1.022,2.512);ke.z+=.061*X,ke.y+=.006*j(2.19*ut)-.014*X,k.copy(ke),bt&&k.lerp(B(.241,1.098,2.128),Z(.331,1.287,Oe)),At==="carry"?(y.u.black.value=z,Oe>1.132&&!De.singed&&(De.singed=ut,xe("clothHit",null,1.43,.456),xe("ash",null,1.227,.814,.062),i.kick(.267)),Oe>2.334&&(i.noSave=!1,Se("\u6211","\u5988\uFF0C\u8D70\u554A\uFF01\u4F60\u4E5F\u51FA\u6765\u554A\uFF01",2.777,3),Ce("between","\u6211\u4E0D\u80AF\u677E\u624B"))):At==="between"?(y.u.black.value=0,!De.warned&&Oe>2.88&&(De.warned=ut,Se("\u5988","\u6881\u8981\u584C\u4E86\u3002\u628A\u624B\u677E\u5F00\uFF01",2.84),xe("tear","realKnob",1.38,.536)),!De.offer&&Oe>6.19&&(De.offer=ut,a.hint(a.touch?"\u6309\u4F4F\u5979\u7684\u624B\uFF0C\u8BD5\u7740\u628A\u5979\u62C9\u8FC7\u6765\u3002":"\u6309\u4F4F E\uFF0C\u8BD5\u7740\u628A\u5979\u62C9\u8FC7\u6765\u3002",4.4))):bt&&(Oe>1.298&&!De.slam&&(De.slam=ut,xe("slam","realGate",1.631,.53),xe("spook","realGate",1.318,.58,.153),xe("tap","realGate",1.046,.602,.857),i.kick(.383)),Oe>1.96&&!De.remembered&&(De.remembered=!0,Se("\u6211","\u5979\u62FF\u624B\u62B5\u7740\u6881\uFF0C\u7B49\u6211\u8FC7\u53BB\u3002",3.784,3)),y.u.black.value=Z(4.191,5.711,Oe),Oe>5.849&&re())}function je(){let Ye=g();if(_()==="between")return Ye.tries++,xe("cloth","lineOnHand",.861,.836),{type:"stuck",verb:"\u62C9\u5979\u51FA\u6765",progress:0,tick(De,Oe){Oe.progress=Pe(Oe.time/1.514),Oe.time>.619&&!Oe.cling&&(Oe.cling=!0,xe("string","mittenBloom",1.217,.616),xe("clothHit","realKnob",1.389,.691),i.kick(.212)),Oe.time>1.494&&!Oe.heat&&(Oe.heat=!0,Ye.kept=n.time,xe("ash",null,1.396,.611),Oe.verb="\u677E\u5F00\u624B",i.silent(),Se("\u5988","\u70EB\uFF01\u677E\u624B\uFF0C\u542C\u5988\u7684\u8BDD\uFF01",2.427,3)),Oe.time>4.611&&!Oe.hint&&(Oe.hint=1,Se("\u6211","\u5979\u5728\u7528\u53E6\u4E00\u53EA\u624B\u628A\u6881\u5F80\u4E0A\u9876\u3002",3.31,2)),Oe.time>7.94&&!Oe.repeat&&(Oe.repeat=1,a.hint(a.touch?"\u653E\u5F00\u624B\u6307\u3002":"\u73B0\u5728\u677E\u5F00\u6309\u952E\u3002",2.37))},release(De,Oe){if(!De){if(Oe.time<.49&&!Ye.kept){a.hint("\u62C9\u4E00\u628A\u3002\u518D\u51B3\u5B9A\u4EC0\u4E48\u65F6\u5019\u677E\u624B\u3002",2.79);return}i.noSave=!0,i.silent(),a.hint(""),Ye.last=Oe.time,xe("tear","lineOnHand",1.064,.866),xe("clothHit",null,.887,.677,.416),Ce("sealed"),i.kick(.189)}}}}function tt(Ye,De,Oe,ut){if(S()||ee<.031)return h.ma.visible=!1,h.rescue.visible=!1,!0;let At=n.time,bt=Z(.712,1.257,n.time-g().escaped),Qe=B(.489,0,1.936-.169*(1-ge)),J=B(.831,1.516+.263*bt,2.038),be=[-1.376+.367*X,3.11-.206*ge,-.063-.048*X];return ut(Ye,De,Oe,{at:Qe,yaw:.024,lean:.433+.089*X,hip:.288+.042*ge,arm:k,other:J,tilt:-.084,roll:.097,grip:.093+.496*ge+.167*X,rot:be,move:0,watch:!0}),!0}function rt(Ye,De,Oe){let ut=n.time,At=S(),bt=_()==="sealed",Qe=bt?Z(.092,.596,x()):0,J=At?0:ee;De.scale.setScalar(.733);let be=.381*Math.tan(p.fov*ze/360),Re=B(-be*st(1.783,p.aspect)*.329,-be*(.88+.42*q)+.009*j(1.319*ut),-.344);Re.applyQuaternion(p.quaternion).add(p.position),Nf.setFromEuler(gh.set(-.963-.168*q,-.263,.103,"YXZ")).premultiply(p.quaternion);let ke=B(.346,1.084,2.703+.056*X);ke.y+=.007*j(2.193*ut)-.019*X;let Ee=J*(1-Qe);return De.position.copy(Re).lerp(ke,Ee),Zl.setFromEuler(gh.set(-1.632,.004,.058,"YXZ")),De.quaternion.copy(Nf).slerp(Zl,Ee),De.updateMatrixWorld(!0),h.palm.visible=Qe>.048,Oe(.212+.38*Qe),v.visible=!0,v.scale.setScalar(1),v.position.copy(Rt(De,0,-.023,.001)),v.quaternion.copy(De.quaternion),bt&&(v.position.lerp(k.clone().add(B(.007,.044,.158)),Qe),Zl.setFromEuler(gh.set(-1.616,-.124,.138+Qe*.189,"YXZ")),v.quaternion.slerp(Zl,Qe)),v.updateMatrixWorld(!0),!0}function Mt(Ye){if(!P())return;let De=g(),Oe=n.time;if(E()&&De.entered){let At=p.position.clone().add(B(-.041,-.207,0)),bt=mt(r.p,A),Qe=At.clone().sub(A);bt>.479&&At.addScaledVector(B(Qe.x,0,Qe.z).normalize(),-.251+.128*K),l.actor.pose(Ye,{pos:A,yaw:U,point:At,rate:V,arch:.282+.372*H,reach:H,emerge:M})}else l.actor.pose(Ye,null);if(h.beamPast){let At=_()==="sealed"?Z(1.313,1.964,x()):0,bt=S()?0:Z(.633,1.412,Oe-De.escaped),Qe=2.613-.913*bt-.938*At;h.beamPast.position.set(.018,Qe,1.988-.127*At),h.beamPast.rotation.set(-.38-.363*bt,.074,-.128+.262*bt-.413*At,"YXZ"),h.fallPast.position.set(1.867,1.181,.313),h.fallPast.rotation.set(.096,-1.446,-.376,"YXZ")}m.pose(Ye)}function St(Ye){let De=g();if(o.update(Ye),S()?Ge(Ye):Ke(Ye,De),!P())return;let Oe=n.time-De.escaped,ut=S()?0:Z(.746,.917,Oe)*Z(1.49,1,Oe);_()==="sealed"&&(ut=Be(ut,Z(1.21,1.38,x())*Z(2.11,1.563,x())));let At=Z(.091,1.631,b())*(1-.75*pe);m.update(Ye,{cover:q,heat:se,fire:At,collapse:ut,closed:!n.open[0],rush:_()==="run",fall:we})}function Tt(){if(!P())return;let Ye=g(),De=i.offer;if(_()==="between"){De("dontGo","lineOnHand","\u6309\u4F4F \xB7 \u62C9\u5979\u51FA\u6765",.179,1.448,je,{always:!0,down:!0,priority:1.88,rh:.232}),De("redGlove","mittenBloom","\u6309\u4F4F \xB7 \u62C9\u5979\u51FA\u6765",.138,1.449,je,{always:!0,down:!0,priority:1.376,rh:.18});return}if(!S())return;let Oe=_()==="run";De("thenDoor","realGate",Oe?"\u8DDF\u5988\u51FA\u95E8":"\u62C9\u5F00\u7EA2\u95E8",.635,1.606,Ae,{stand:If,rh:1.21,priority:1.814,far:7.211}),De("thenBolt","realKnob",Oe?"\u8DD1\u51FA\u53BB":"\u62C9\u5F00\u7EA2\u95E8",.136,1.491,Ae,{stand:If,priority:2.231});for(let ut of[-1,1]){let At=ut>0?1:0,bt=At?"screenE":"screenW",Qe=r.p.x>2.05*ut?"in":"out",J=n.open[At],be=ut*(r.p.x*ut>2.05?2.635:1.381);for(let Re of["A","B"])De("then"+ut+Re,bt+Re+Qe,J?"\u5173\u4E0A\u62C9\u95E8":"\u628A\u95E8\u63A8\u5F00",J?.201:.482,1.923,()=>ae(ut),{rh:.847,stand:[be,.143],priority:.489})}if(!Oe){for(let ut of[0,1]){let At=ut-1,bt=(n.l[ut]?"\u7184\u6389":"\u62E7\u4EAE")+(At?"\u5E8A\u5934\u706F":"\u684C\u706F"),Qe=ut?[.13,.883]:bv;for(let J of["switch","glow"])De("then"+J+At,J+At,bt,J==="switch"?.133:.222,1.712,()=>ue(ut),{stand:Qe,priority:1.817,label:bt})}if(Ye.entered&&l.openBetween(A,r.p)&&M>.182){let ut=mt(A,r.p)<1.814;De("sayYes",()=>c.clothRim.value,ut?"\u6309\u4F4F \xB7 \u94BB\u8FDB\u5927\u8863":"\u558A\u4E00\u58F0\u5988\u5988",.32,5.628,Ve,{priority:1.788,down:ut,rh:.445}),De("warm",()=>Rt(h.guardian,0,1.038,.063),ut?"\u6309\u4F4F \xB7 \u88F9\u4F4F\u6211":"\u5988\u5988\uFF1F",.327,4.883,Ve,{priority:1.243,down:ut,rh:.68})}De("callHer","mittenBloom","\u62CD\u4E24\u4E0B\uFF0C\u558A\u5988\u5988",.087,.921,()=>ne(jt(r.p)+1,"tap"),{manualOnly:!0,always:!0})}}function Lt(){return _()==="between"?"\u6211\u7684\u624B\u5957\u597D\u50CF\u7C98\u4F4F\u4E86\u3002\u8BD5\u7740\u628A\u5979\u62C9\u8FC7\u6765\u3002":_()==="run"?"\u5927\u8863\u662F\u6E7F\u7684\uFF0C\u88F9\u7D27\uFF0C\u53BB\u7EA2\u95E8\u3002":g().found?"\u542C\u89C1\u5988\u5728\u8896\u5B50\u91CC\u8BF4\u8BDD\u3002\u6211\u80FD\u4E0D\u80FD\u94BB\u8FDB\u53BB\uFF1F":!g().entered||!n.open[0]?"\u5988\u770B\u4E0D\u89C1\u6211\u3002\u628A\u5E8A\u5934\u706F\u62E7\u4EAE\uFF0C\u6216\u8005\u6253\u5F00\u95E8\uFF0C\u53EB\u5979\u8FC7\u6765\u3002":"\u90A3\u4EF6\u5927\u8863\u4E5F\u5728\u627E\u4EAE\u706F\u7684\u5C4B\u5B50\u3002"}return{update:St,pose:Mt,restore:We,enter:et,offer:Tt,giant:tt,hands:rt,thought:Lt,openRoom:ae,clear:re}}var Mv=B(1,0,0),Sv=B(0,1,0),Tv=B(0,0,1);function vh(i,e,t,n,r={}){let a=new Nt,s=new Float32Array(e*3),o=new Float32Array(e*3),l=new Uint8Array(e*4),c=new Float32Array(e*2),u=new Uint8Array(e*4);function h(x,_,b=.926){l[x*4]=_>>>16&255,l[x*4+1]=_>>>8&255,l[x*4+2]=_&255,l[x*4+3]=(_>>>24)+64,u[x*4]=u[x*4+1]=u[x*4+2]=127,u[x*4+3]=0}for(let x=0;x<e;x++)h(x,typeof n=="function"?n(x):n);function d(x,_,b,P=!1,E=!1){let S=new si(_,b,P);return E&&S.setUsage(ks),a.setAttribute(x,S),S}let p=d("position",s,3,!1,!0),y=d("normal",o,3,!1,!0),m=d("pigment",l,4,!0);d("uv",c,2),d("energy",u,4,!0),a.setIndex(t);let f=new Bt(a,r.material||i.api.material);f.frustumCulled=!1,r.cast&&f.layers.enable(3),(r.parent||i.api.scene).add(f);function g(x=!1){p.needsUpdate=!0,y.needsUpdate=!0,x&&(m.needsUpdate=!0)}return{geometry:a,mesh:f,pos:s,nrm:o,dye:l,uv:c,dirty:g,color:h,positions:p,normals:y}}function bi(i,e,t,n,r,a={}){let s=[],o=t+1,l=new Float32Array(o),c=new Float32Array(o);for(let P=0;P<=t;P++)l[P]=Ie(P*xi/t),c[P]=j(P*xi/t);for(let P=0;P<e;P++)for(let E=0;E<t;E++){let S=P*o+E;s.push(S,S+1,S+o+1,S,S+o+1,S+o)}let u=vh(i,(e+1)*o,s,typeof r=="function"?P=>r(Math.floor(P/o)/e,P%o/t):r,a);for(let P=0;P<=e;P++)for(let E=0;E<=t;E++){let S=P*o+E;u.uv[2*S]=E/t*(a.circ||.036),u.uv[S*2+1]=P/e*(a.len||.35)}let h=Array.from({length:e+1},()=>B()),d=B(),p=B(),y=B(),m=B(),f=B(),g=new Float32Array(e+1);function x(P,E=n,S=Sv,T=null){for(let v=0;v<=e;v++){let A=v/e,k=h[v],w=P(A,k,v);w&&k!==w&&k.copy(w),g[v]=typeof E=="function"?E(A,v):E}for(let v=0;v<=e;v++){let A=h[v],k=v/e,w=Be(0,v-1),I=st(e,v+1);d.copy(h[I]).sub(h[w]);let N=d.length();N<1e-9?d.set(0,1,0):d.multiplyScalar(1/N),v===0&&p.copy(S),p.addScaledVector(d,-p.dot(d)),p.lengthSq()<.004&&p.crossVectors(d,Fe(d.x)>.81?Tv:Mv),p.normalize(),y.crossVectors(d,p).normalize();let U=Pe((g[I]-g[w])/Be(1e-4,N),-.99,.99);for(let V=0;V<=t;V++){let Y=(v*o+V)*3,q=V/t,X=l[V],$=c[V];T?T(m,f,A,X,$,p,y,d,g[v],q,k,v,V):(m.copy(A).addScaledVector(p,X*g[v]).addScaledVector(y,$*g[v]),f.copy(p).multiplyScalar(X).addScaledVector(y,$).addScaledVector(d,-U).normalize()),u.pos[Y]=m.x,u.pos[Y+1]=m.y,u.pos[Y+2]=m.z,u.nrm[Y]=f.x,u.nrm[Y+1]=f.y,u.nrm[Y+2]=f.z}}u.dirty()}let _=new gr([],!1,"centripetal");function b(P,E,S,T){_.points=P,x((v,A)=>_.getPoint(v,A),E,S,T)}return{...u,update:x,through:b,strip:h,radii:g}}var{floor:$n,stage:Av,z:xh,x:Kl,h:Ev,far:yh,distance:fS}=yt,mS=B(Kl,$n+Ev,xh),Of=B(-2.756,$n+1.268,yh-.369),Cv=B(-1.371,$n,14.438),Rv=B(-3.213,$n,17.567),Bf=new gi,Vf=new qt(0,0,0,"YXZ"),Hf=B(-1.933,$n+.993,xh+.416),Pv=(i=0)=>B(Kl+i,$n+Av+.0017,xh+.391);function Wf(i,e){let{api:t,s:n,sound:r,walk:a,ui:s}=i,{parts:o,u:l,marks:c,camera:u,lens:h}=t,d=()=>n.store,p=()=>n.project,y=()=>n.time-p().since,m=B(),f=B(),g=B(),x=B(),_=B(),b=B(),P=B(),E=B(),S=B(),T={at:E,yaw:0,scale:.105,reach:0,pitch:0,turn:0,balance:0},v=bi(i,68,7,.0023,Yt(9510937,37),{cast:!1,len:.36}),A=bi(i,32,6,.0012,Yt(12464666,37),{cast:!1,len:.14});v.mesh.visible=A.mesh.visible=!1;let k=!1,w=0,I=0,N=0,U=0,V=0,Y=0,q=0,X=0,$=0,ee=0,he=0,F=0,D=0,W=0,ie=0,fe=0,R=0,C=0,L=0,H=0,M=0,z=0,Q=0,O=0,de=0,te=0,pe=0,we=-11,se=-11,oe=-17,ce=ze,Te=-.061,_e=()=>!!p().leaving,ge=()=>Fe(p().x+.001)<.0255,K=()=>p().z,me=()=>p().nod&&n.time-p().nod>.493;function G(Ke,je=null,tt=1,rt=1,Mt=0){r.play(Ke,je,tt,rt,Mt)}function Me(Ke,je,tt=3.161,rt=2){i.say(Ke,je,tt,rt,"away")}function Se(){d().beam=!0,d().stable=!1,d().lit=!1,d().at=.391,i.hideShadow=!0,i.projectSelf=T,i.expose=.5,i.silent(),s.hint(""),i.safeHands=!0,i.hands??=i.ride.hands,o.reach.visible=!0,o.reach.scale.setScalar(.105),o.palm.visible=!0,i.momCarries=!0,i.blockTouch=!1,i.threat.actor.pose(.01,null),i.night=.432,i.embers=0,l.parlor.value.z=1,l.throughCloth.value=0,l.wristFlex.value=0,n.store.pattern=!1,N=0,Y=R=he=0,i.noSave=!1,k=!0,ne()}function xe(){n.project={x:.122,z:.018,begin:n.time,since:n.time,nod:0,leaving:0,ready:0,tilt:0,count:0,glove:!1,walking:0},Se(),G("light","beamSwitch",1.228,.813),G("metalRun","lampStage",.884,.84,.33)}function Ce(){Se(),i.measure.pose(.01,!0),Ve(1,!0,0,0,0,()=>{}),p().leaving&&(i.noSave=!0)}function Xe(){te=n.time}function Ne(){let Ke=p();y()<2.019||(Ke.walking=n.time,G("tick","lampStage",.731,1.021))}function et(){let Ke=p();if(!(_e()||!me())){if(!ge()){Ne(),Ke.intend||Me("\u6211","\u6211\u5F97\u8D70\u8FC7\u53BB\uFF0C\u591F\u5230\u5979\u7684\u624B\u3002",2.941),Ke.intend=!0;return}return i.silent(),s.hint(""),G("string",null,1.197,.712),{type:"give",verb:"\u8BA9\u5979\u62FF\u4F4F\u624B\u5957",tick(je,tt){tt.progress=Y=Pe(tt.time/2.134),Y>.263&&!tt.light&&(tt.light=!0,G("cloth","lineOnHand",1.682,.816),i.kick(.069)),Y>.538&&!tt.grasp&&(tt.grasp=!0,Ke.glove=!0,G("release","lineOnHand",1.186,.837),Me("\u5988","\u6211\u6525\u7740\u624B\u5957\u3002\u73B0\u5728\uFF0C\u677E\u5F00\u5988\u7684\u624B\u3002",3.292,3)),Y>.827&&!tt.red&&(tt.red=!0,tt.verb="\u73B0\u5728\u677E\u624B",G("string",null,1.4,.556),G("pulse",null,1.176,.679,.278)),tt.time>5.046&&!tt.hint&&(tt.hint=1,s.hint(s.touch?"\u628A\u624B\u6307\u4ECE\u5C4F\u5E55\u4E0A\u62AC\u8D77\u6765\u3002":"\u653E\u5F00\u6309\u952E\u6216\u9F20\u6807\u3002",3.24)),tt.time>7.21&&!tt.fierce&&(tt.fierce=!0,Me("\u5988","\u677E\u624B\u3002\u5988\u4E0D\u4F1A\u518D\u8D70\u4E86\u3002",3.285,2),G("spook",null,.724,.91))},release(je,tt){if(je||Y<.541){Ke.glove=!1,je||s.hint("\u6309\u4F4F\uFF0C\u7B49\u5979\u6525\u4F4F\u624B\u5957\uFF0C\u518D\u653E\u624B\u3002",3.307);return}We(tt.time)}}}}function We(Ke){let je=p();je.leaving=n.time,je.duration=Ke,i.noSave=!0,s.hint(""),i.silent(),i.kick(.187),G("clothHit",null,1.113,.764),G("release","lampStage",1.231,.594,.29),G("breath",null,1.149,.537,.717),G("paper","silhouette",1.221,.589,1.167),G("snap",null,.813,.62,1.614)}function re(){o.mitten.visible=!1,i.projectSelf=null,o.reach.scale.setScalar(1),i.embers=0,i.hideShadow=!1,i.expose=1.28,l.throughCloth.value=0,l.printAt.value.set(12,31,21),l.wristFlex.value=0,v.mesh.visible=A.mesh.visible=!1,k=!1,e()}function ne(){let Ke=p(),je=y(),tt=n.time;ie=Z(.128,2.284,je);let rt=Z(1.422,3.022,je),Mt=Z(2.642,7.637,je),St=Z(7.083,8.836,je),Tt=j(Mt*ze),Lt=Z(1.462,2.216,je);P.copy(Hf).add(B(.061,-.014,.012)),E.copy(P).lerp(Pv(Ke.x),ie),E.z+=Ke.z*ie,E.y+=.016*j(ze*ie),T.scale=.105*ie,T.yaw=.083*j(tt*.72),T.turn=.119*j(tt*1.472),T.pitch=.057*Ie(tt*1.661),T.reach=Z(1.646,4.881,je)*(.53+.21*St+.083*he),T.balance=.367*j(M)*N,D=Z(2.538,3.2,je)*Z(7.658,7.156,je),E.y+=.0011*j(M*2)*N,f.copy(Cv).lerp(Rv,Mt),f.x+=.754*Tt,f.z+=.361*Tt,z=it(-1.459,-.218,Z(1.701,3.327,je))-.829*Mt-.833*Z(5.564,7.14,je)-.637*St,m.copy(Hf).lerp(B(-1.663,$n+1.038,14.48),rt);let Ye=B(-.181,1.09,.357).applyAxisAngle(B(0,1,0),z).add(f);if(m.lerp(Ye,Z(2.32,3.611,je)),m.lerp(Of,St),m.y+=.0061*j(tt*1.831)+.017*he,m.x+=.066*he,m.z-=.055*Y,_e()){let De=n.time-Ke.leaving;R=Z(.173,2.637,De),m.x-=.183*Z(.052,.86,De),m.z-=.163*Z(.197,1.06,De),m.y-=.088*Z(.078,.992,De),T.scale=.105*(1-Z(.169,.721,De)),T.reach*=1-Z(.126,.658,De)}}function ue(Ke,je,tt,rt){let Mt=y(),St=Z(1.723,3.606,Mt),Tt=Z(6.891,8.698,Mt),Lt=1-Z(1.792,3.12,Mt),Ye=it(-1.628,-1.236,St)-.018*Tt,De=it(-1.5*ze,-.451,St)-1.148*Tt,Oe=.055*j(1.931*n.time)+.142*Tt;return rt(Ke,je,tt,{at:f,arm:m,rot:[Ye,De,Oe],move:D,yaw:z,hip:.371*Lt,lean:.086+.213*Lt+.146*Tt,roll:-.021+.019*j(n.time*2.25),tilt:.074*Tt,grip:.114-.062*Tt+.177*he+.603*R,watch:D<.681}),!0}function ae(Ke,je,tt){let rt=n.time,Mt=p(),St=y(),Tt=Z(.212,1.933,St);je.scale.setScalar(.105);let Lt=1-Z(.039,.496,R),Ye=.063*Math.tan(u.fov*ze/360),Oe=B(-Ye*(.866-.419*he),-Ye*(.732-.396*he)-.019*(1-Tt),-.048).applyQuaternion(u.quaternion).add(u.position);return je.position.copy(Oe),Vf.set(-1.26+.328*he+.026*j(2.627*rt),-.427,.042,"YXZ"),je.quaternion.setFromEuler(Vf).premultiply(u.quaternion),tt(.131+.191*he+.017*Ie(2.137*rt)),je.updateMatrixWorld(!0),!0}function Ae(Ke){if(!k)return;let je=y(),tt=o.mitten,rt=p(),Mt=_e()?n.time-rt.leaving:0;tt.visible=!0,b.copy(Rt(o.reach,0,.018,.024));let St=_e()?Z(.041,.731,Mt):0,Tt=_e()?Z(.438,.692,Mt):0;S.copy(b).lerp(c.lineOnHand.point,St),S.y+=.026*j(ze*St),tt.position.copy(S),tt.scale.setScalar(it(.105,1,Tt)),tt.quaternion.copy(o.reach.quaternion),tt.rotateX(.236),tt.quaternion.slerp(o.rescue.quaternion,St),tt.updateMatrixWorld(!0);let Lt=c.mittenLoop.point,Ye=c.lineOnHand.point,De=Z(.039,.654,he);if(v.mesh.visible=De>.017&&St<.991,v.mesh.visible){let Oe=Ye.clone().sub(Lt).normalize(),ut=Lt.clone().addScaledVector(Oe,.041);ut.y-=.023;let At=Lt.clone().lerp(Ye,.619);At.y-=.322-.171*he;let bt=Lt.clone().lerp(Ye,De);v.through([Lt,ut,Lt.clone().lerp(At,De),bt],Qe=>18e-5+.0021*Qe)}l.throughCloth.value=.291*he+2.131*St*(1-R),l.printAt.value.copy(Of),St>.681&&(T.scale=1e-5)}function Ve(Ke,je,tt,rt,Mt,St){let Tt=p(),Lt=y(),Ye=Z(.343,1.928,Lt),De=_e()?Z(.015,.819,n.time-Tt.leaving):0,Oe=u,ut=E.clone().add(B(0,.154+.0011*Ie(2.36*n.time),0)),At=Z(7.14,8.74,Lt),bt=je?1:1-Math.exp(-16.312*Ke),Qe=ze-.067*Ye+.044*At+tt*(1-De),J=-.173+.171*Ye+rt*(1-De),be=_e()?n.time-Tt.leaving:0,Re=_e()?Z(1.622,2.764,be):0,ke=_e()?Z(.106,1.861,be):0,Ee=ke*ke*(2-ke),He=B(Kl-.151,$n+1.362,yh-.487);De>.001&&(ut.lerp(He,Ee),ut.y+=.129*j(ze*ke),Qe+=-.189*ke-ze*Re,J+=-.08*ke+.093*j(ze*ke)),Bf.rotation.set(Pe(J,-1.482,1.419),Qe,.008*j(M*2)*N-.093*j(ze*ke),"YXZ"),Oe.position.lerp(ut,bt),Oe.quaternion.slerp(Bf.quaternion,bt),Oe.fov=it(59.876,49.21,Ye)-Mt*15+11.723*j(ze*ke),Oe.fov=Be(Oe.fov,2*Math.atan(.78/Oe.aspect)*180/ze),Oe.near=.001953+.006*ke,Oe.updateProjectionMatrix(),Oe.updateMatrixWorld(),h.u.focus.value=it(3.45,.51,Ee),h.u.aperture.value=.126+.524*ke,_e()&&(h.u.black.value=Z(1.441,2.067,be)),!_e()&&Lt>8.638&&n.time-te>5.21&&Fe(tt)>.623&&Tt.walking&&St()}function qe(Ke){let je=p(),tt=n.time,rt=y();if(!k)return;if(i.power.update(Ke),i.expose=.7,_e()){let Ye=tt-je.leaving;Y=Le(Y,0,4.316,Ke),he=Le(he,0,3.81,Ke),ne(),Ye>2.791&&re();return}rt>2.492&&!je.initial&&(je.initial=tt,G("brass","slideWest",.782,.836),Me("\u6211","\u5E03\u4E0A\u662F\u6211\u3002\u5988\uFF0C\u4F60\u5F80\u540E\u7AD9\u3002",3.2,2)),rt>5.346&&!je.door&&(je.door=tt,G("push","silhouette",1.121,.744),Me("\u6211","\u4E0A\u6B21\u6211\u4E00\u62C9\u4F60\uFF0C\u5C31\u6362\u6211\u8FDB\u4E86\u7EB8\u5C4B\u3002",3.234,2)),D>.71&&tt-we>.541&&(we=tt,G("step",f,.933,.815)),rt>8.866&&!je.nod&&(je.nod=tt,G("paper","silhouette",1.174,.657),Me("\u5988","\u90A3\u5C31\u6362\u624B\u5957\u3002\u628A\u5B83\u9012\u7ED9\u6211\u3002",3.396,2),i.checkpoint("\u624B\u5957\u591F\u5F97\u5230\u5979\u5417")),rt>12.619&&!je.prompt&&!_e()&&!ge()&&i.ui.quiet>.47&&(je.prompt=tt,s.hint(s.touch?"\u5DE6\u53F3\u79FB\u52A8\uFF0C\u8BA9\u5F71\u5B50\u7684\u624B\u9760\u5230\u5979\u65C1\u8FB9\u3002":"\u6309 A\u3001D \u79FB\u52A8\uFF0C\u6216\u70B9\u51FB\u5988\u5988\u4F38\u51FA\u7684\u624B\u3002",4.612));let Mt=i.active?.type==="give",St=je.x,Tt=je.z;if(!Mt&&rt>1.18){let Ye=Te,De=-a.moveX,Oe=a.moveY;Fe(De)+Fe(Oe)>.026?(je.walking=0,je.x+=Ke*.103*Pe(De,-1,1),je.z+=Ke*.077*Pe(Oe,-1,1)):je.walking&&(je.x-=Math.sign(je.x)*st(Ke*.132,Fe(je.x)),je.z-=Math.sign(je.z)*st(Ke*.072,Fe(je.z)),Fe(je.x)<1e-4&&(je.walking=0)),je.x=Pe(je.x,-.126,.126),je.z=Pe(je.z,-.053,.052),je.walking&&Fe(je.x)<.01&&(je.x=0,je.walking=0)}let Lt=Math.hypot(St-je.x,Tt-je.z)/Be(Ke,1e-4);N=Le(N,Pe(Lt*10),7.83,Ke),M+=Ke*8.139*N,N>.62&&tt-se>.427&&(se=tt,G("tap","lampStage",.481,1.139)),Mt||(Y=Le(Y,0,7.41,Ke)),he=Le(he,Y,8.17,Ke),ge()&&je.nod&&!je.ready&&(je.ready=tt,G("tick","lampStage",1.137,.83),!Mt&&rt>11.625&&Me("\u6211","\u78B0\u5230\u4E86\u3002",1.548,1)),ne()}function Ge(){let Ke=p(),je=y();if(!k||_e()||je<1.716)return;let tt=me(),rt=tt?ge()?"\u6309\u4F4F \xB7 \u9012\u51FA\u624B\u5957":"\u8D70\u5230\u5979\u624B\u8FB9":"\u8D70\u8FDB\u5149\u91CC",Mt=tt?et:Ne,St=i.offer,Tt={always:!0,ignoreDistance:!0,far:9,rh:.719,priority:1.35,down:!!(tt&&ge())};tt&&St("passGlove","lineOnHand",rt,.516,5.2,Mt,{...Tt,priority:2.681}),St("white",B(Kl,$n+1.118,yh-.021),rt,1.461,5.453,Mt,{...Tt,rh:1.176,priority:.324}),tt&&St("smallGlove","mittenBloom",rt,.012,1,Mt,{...Tt,rh:.012,manualOnly:!0})}function Ze(){return _e()?"\u677E\u5F00\uFF0C\u5F80\u5149\u91CC\u8D70\u3002":me()?ge()?"\u8BA9\u5988\u5988\u62FF\u4F4F\u624B\u5957\u3002\u8FD9\u4E00\u6B21\uFF0C\u6211\u77E5\u9053\u8981\u5728\u4EC0\u4E48\u65F6\u5019\u653E\u624B\u4E86\u3002":"\u6211\u632A\u4E00\u70B9\uFF0C\u5F71\u5B50\u5C31\u632A\u5F88\u8FDC\u3002\u8D70\u5230\u5979\u624B\u8FB9\uFF0C\u9012\u51FA\u624B\u5957\u3002":"\u6211\u5728\u706F\u5EA7\u4E0A\u3002\u5988\u6B63\u5F80\u767D\u5E03\u90A3\u5934\u8D70\u3002"}return{start:xe,restore:Ce,view:Ve,update:qe,giant:ue,hands:ae,pose:Ae,offer:Ge,thought:Ze,awake:Xe}}var qs=(i,e,t)=>B(i,-2.816+e,t),Jl=qs(-3.276,0,17.418),Tr=qs(4.262,.132,11.998),kv=[4.167,13.129],Lv=qs(1.565,-.066,19.885);function qf(i){let{api:e,s:t,walk:n,ui:r,sound:a,threat:s,storefront:o}=i,{parts:l,marks:c,lens:u,u:h,camera:d}=e,p=()=>t.store,y=()=>t.beside,m=Jl.clone(),f=B(),g=B(),x=B(),_=B(),b=B(),P=B(),E=()=>i.end.gate(),S=()=>t.world==="house"&&p().rescued,T=()=>n.p.z>19.028,v=0,A=0,k=0,w=1.873,I=0,N=0,U=0,V=0,Y=0,q=-100,X=-100,$=0,ee=0,he=[],F=0,D=!1,W=0,ie=0,fe=0;function R(oe,ce=null,Te=1,_e=1,ge=0){a.play(oe,ce,Te,_e,ge)}function C(oe,ce,Te=3.113,_e=2){i.say(oe,ce,Te,_e,"home")}function L(){t.beside={since:t.time,x:Jl.x,z:Jl.z,yaw:w,ask:0,talk:0,told:0,at:0,came:0,takenAt:0},p().takeCoat=!1,t.l=[!1,!1,!1],t.overhead=!1,t.store.lit=!0,t.store.curtain=Math.min(t.store.curtain,.438),t.store.lightAt=t.time,t.store.unlit=!1,t.shears=t.small.hadShears,t.large=!0,m.copy(Jl),H(),i.silent(),r.hint(""),u.u.black.value=1,R("clothHit",null,.917,.715),R("breath",null,1.231,.674,.48),R("brass","streetLock",.919,.968,1.581),C("\u5988","\u7AD9\u7A33\u4E86\uFF1F",2.43,3)}function H(){let oe=y();oe&&(m.set(oe.x,i.routes.floor(oe),oe.z),w=oe.yaw,p().coat.active=!1,p().crossed=!0,t.large=!0,i.momCarries=!1,i.hands=null,l.reach.scale.setScalar(1),l.reach.visible=!1,l.palm.visible=!0,i.night=.379,i.noSave=!1,i.blockTouch=!1,i.shopActor=!0,i.hideShadow=!1,i.danger=0,u.u.black.value=0,u.u.heat.value=0,u.u.shade.value=0,u.u.pulse.value=0,he=[],F=0,i.threat.freeze(),o.pose(1,!0),i.power.update(1),oe.reply&&M(oe.reply,1.12))}function M(oe,ce){let Te=y();Te.reply=oe,i.after(ce,()=>{if(!S()||i.end.ended)return;let _e=oe===1,ge=_e?5.02:3.02;C("\u5988",_e?"\u6211\u6BCF\u665A\u90FD\u68A6\u89C1\u4F60\u7AD9\u5728\u95E8\u5916\u3002\u6362\u6210\u7EB8\u7684\u2026\u2026\u603B\u8BE5\u63A8\u5F97\u5F00\u4E86\u5427\u3002":"\u5B83\u4E0D\u77E5\u9053\u6211\u4EEC\u90FD\u51FA\u6765\u4E86\u3002",ge,3),i.after(ge-.19,()=>{Te.reply===oe&&(Te.reply=0)},"saidIt")},"answer")}function z(){let oe=y(),ce=t.time;if(ce-oe.ask<1.679||oe.reply)return;let Te=oe.talk++;oe.ask=ce,R("rustle","eyes",.791,.773),Te?Te===1&&!p().takeCoat?(C("\u5988","\u8BD5\u8863\u95F4\u90A3\u4EF6\u8863\u670D\uFF0C\u4F60\u6765\u62FF\u4E3B\u610F\u3002",3.316,3),R("rustle",Tr,1.481,.666,.753)):Te===2&&!p().takeCoat?(C("\u6211","\u90A3\u4EF6\u5927\u8863\u5230\u73B0\u5728\u8FD8\u5728\u627E\u4EBA\u3002",2.988,3),M(3,3.25)):p().takeCoat?C("\u5988","\u6211\u56DE\u53BB\u7ED9\u5B83\u6362\u4E24\u4E2A\u6263\u5B50\u3002",2.838,3):C("\u5988",E()?"\u8D70\u5427\u3002\u8F66\u8FD8\u5728\u7B49\u3002":"\u53BB\u5F00\u95E8\u5427\u3002\u6211\u8DDF\u7740\u4F60\u3002",2.757,3):(C("\u6211","\u4F60\u90A3\u5929\u5E72\u5417\u53C8\u628A\u8FD9\u623F\u5B50\u505A\u4E86\u4E00\u904D\uFF1F",3.543,3),M(1,3.728))}function Q(){if(p().takeCoat)return;let oe=y();if(!oe.told){oe.told=t.time,R("clothHit",Tr,1.066,.754),i.kick(.126),C("\u6211","\u4F60\u542C\uFF0C\u90FD\u51FA\u6765\u4E86\u3002",2.688,3);return}if(!(!o.close()&&p().curtain<.54))return R("rustle",Tr,1.177,.776),{type:"winter",verb:"\u5E26\u5B83\u4E00\u8D77\u56DE\u5BB6",cancelOnWalk:!0,tick(ce,Te){return Te.progress=Pe(Te.time/1.824),Te.progress>.536&&!Te.light&&(Te.light=!0,R("tag",Tr,1.316,.667),R("clothHit",Tr,1.15,.704,.381)),Te.progress>=1},release(ce){ce||r.hint("\u53EF\u4EE5\u7559\u5728\u8FD9\u91CC\u3002\u4E5F\u53EF\u4EE5\u6309\u4F4F\u5B83\uFF0C\u5E26\u5B83\u4E00\u8D77\u56DE\u53BB\u3002",3.379)},done(){p().takeCoat=!0,oe.takenAt=t.time,C("\u6211","\u8D70\u5427\u3002\u4F60\u4E5F\u8DDF\u6211\u4EEC\u8D70\u3002",2.727,3),R("switch","fittingSwitch",1.098,.787),p().lit=!1,i.checkpoint("\u591A\u5E26\u4E00\u4EF6\u8863\u670D")}}}function O(oe){let ce=y(),Te=t.time,_e=o.close()||n.p.z<11.415,ge=_e?n.p.z<11.415?qs(1.044,0,12.522):qs(3.312,0,14.489):n.p,K=T()||i.end.ended;K&&(ge=Lv);let me=mt(m,n.p),G=_e||K?.119:1.546,Me=mt(m,ge);F-=oe;let Se=!1,xe=me<.824;if(!_e&&!K&&xe){let Ce=m.x-n.p.x,Xe=m.z-n.p.z,Ne=Be(.008,me),et=(.856-me)*st(1,oe*5.198);m.x+=Ce/Ne*et,m.z+=Xe/Ne*et,n.collision(m,.267),he=[],F=0}else if(Me>G+.139&&Te-ce.since>1.226){for((F<=0||g.distanceTo(ge)>.376)&&(g.copy(ge),he=n.route(m,g,.234),F=.613);he.length>1&&mt(he[0],m)<.104;)he.shift();let Ce=he[0];if(Ce){let Xe=mt(Ce,m);if(Xe>.026){let Ne=(.881+.477*Z(1.57,4.11,Me))*oe,et=Vt(Ce.x-m.x,Ce.z-m.z),We=Pe(1-Fe(Ri(w,et))/ze,.25,1);w=ai(w,et,5.138,oe),m.lerp(Ce,st(We*Ne/Xe,1)),n.collision(m,.216),Se=!0}}}m.y=i.routes.floor(m),Se||(w=ai(w,Vt(n.p.x-m.x,n.p.z-m.z),3.82,oe)),A=Le(A,Se?1:0,6.838,oe),Se&&Te-q>.538&&(q=Te,R(m.z>19.117?"wetHeel":"step",m,.74,.877)),ce.x=m.x,ce.z=m.z,ce.yaw=w}function de(oe){if(!S())return;let ce=y(),Te=t.time,_e=Te-ce.since;O(oe),_e<1.316?u.u.black.value=1-Z(.09,1.166,_e):u.u.black.value=0,_e>2.681&&!ce.both&&!i.end.ended&&(ce.both=!0,R("light","fittingSwitch",1.036,.847),ce.talk||C("\u6211","\u5988\uFF0C\u54B1\u4FE9\u90FD\u51FA\u6765\u4E86\u3002",3.201,1)),!ce.first&&_e>7.45&&!p().takeCoat&&!i.end.ended&&(ce.first=!0,R("cloth",Tr,1.711,.539),R("metalRun","curtainGrip",1.214,.738,.591),ce.talk||C("","\u8BD5\u8863\u95F4\u91CC\uFF0C\u8863\u67B6\u6643\u4E86\u4E00\u4E0B\u3002",2.85,1)),!ce.dream&&_e>9.238&&n.p.z<12.28&&(ce.dream=Te,R("tap","deskBell",.939,.87),p().takeCoat||C("\u5988","\u6211\u5728\u5E97\u91CC\u7B49\u4F60\u3002\u522B\u5728\u697C\u4E0A\u5F85\u592A\u4E45\u3002",3.271,1)),E()&&n.p.z>19.28&&i.seen("touchRain")&&_e>2.59&&(R("wetHeel",m,1.708,.712),C("\u6211","\u96E8\u6C34\u843D\u5728\u5979\u624B\u4E0A\u3002\u6CA1\u6563\u5F00\u3002",3.241,2));let ge=i.active?.type==="winter"?i.active.progress:0;V=Le(V,p().takeCoat?1:ge,8.138,oe),k=Le(k,ce.talk&&Te-ce.ask<6.337?1:0,6,oe)}function te(oe,ce,Te,_e){if(!S())return!1;let ge=y(),K=t.time,me=st(1,(1-A)*.97+.027),G=Z(ge.since+4.2,ge.since+1.7,K),Me=.041*k+.066*G,Se=m.clone(),xe=null,Ce=null,Xe=1-A;(Se.z>19.07&&E()||G>.009)&&(xe=B(-.191,.796+.22*G+.052*j(K*1.211),.263+.064*G).applyAxisAngle(B(0,1,0),w).add(Se));let Ne=xe?[-1.019-.163*G,w+ze+.096,-.153]:void 0;return _e(oe,ce,Te,{at:Se,yaw:w,arm:xe,rot:Ne,grip:.164,lean:.049+k*.081+.14*G,tilt:Me,roll:-.024+.031*k,move:A,watch:A<.51}),!0}function pe(oe){if(!S())return;let ce=y(),Te=t.time,_e=l.mitten;if(_e.visible=!0,_e.scale.setScalar(1),_e.position.copy(Rt(l.hand1,.002,-.055,.012)),_e.quaternion.copy(l.hand1.getWorldQuaternion(new ft)),_e.rotateZ(ze+.07),_e.rotateX(.08*j(4.156*Te)),V>.993&&p().takeCoat)s.actor.pose(oe,null);else{let ge=Z(3.76,.486,Te-(ce.told||-10)),K=.069*j(Te*1.414),me=Tr.clone();me.x+=K*.221,me.y-=.129*V;let G=Tr.clone().add(B(-.154,1.056,.354));ge>0&&G.lerp(d.position,ge*.522),s.actor.pose(oe,{pos:me,yaw:-.247+K,reach:.14+.67*ge,point:G,arch:.19*V,rate:.01,emerge:1-V,shrink:1-.626*V})}}function we(){if(!S()||i.end.ended||n.zoom())return;let oe=y();i.offer("motherTall",()=>Rt(l.chest,0,.332,.128),"\u8DDF\u5988\u8BF4\u53E5\u8BDD",.268,2.283,z,{rh:.714,priority:.731,hiddenFar:!0}),!p().takeCoat&&(p().curtain>.286||o.close())&&i.offer("unhook",()=>Rt(l.guardian,0,1.138,.126),oe.told?"\u6309\u4F4F \xB7 \u4E5F\u5E26\u4E0A\u5B83":"\u63E1\u4E00\u63E1\u7A7A\u8896\u5B50",.424,1.922,Q,{rh:.749,stand:kv,priority:1.326,down:!!oe.told,label:"\u5927\u8863"}),n.p.z>11.183&&n.p.z<16.684&&i.offer("againLight","beamSwitch",p().beam?"\u5173\u6389\u653E\u6837\u706F":"\u8BA9\u706F\u518D\u4EAE\u4E00\u4F1A\u513F",.113,1.724,()=>{p().beam=!p().beam,p().switchTime=t.time,R("switch","beamSwitch",1.179)},{stand:[-1.402,13.735],priority:.73})}function se(){if(y())return n.p.z<10.881?"\u5988\u5728\u697C\u4E0B\u3002\u56DE\u5230\u88C1\u7F1D\u94FA\uFF0C\u8DDF\u5979\u4E00\u8D77\u8D70\u3002":!p().takeCoat&&o.close()?"\u5927\u8863\u5DF2\u7ECF\u4E0D\u52A8\u4E86\u3002\u6211\u53EF\u4EE5\u5E26\u5B83\u8D70\uFF0C\u4E5F\u53EF\u4EE5\u628A\u5B83\u7559\u5728\u8FD9\u513F\u3002":i.end.idea()}return{enter:L,restore:H,update:de,pose:pe,offer:we,giant:te,thought:se}}var Xf=B(.358,0,3.281),Iv=B(.327,-2.816,11.925),zv=B(-1.366,-2.816,13.077),Dv=B(-1.371,-2.816,14.438),_h=new ft,Uv=new qt(0,0,0,"YXZ"),Nv=B(-.107,0,.849),Fv=B(0,1,0);function jf(i){let{api:e,s:t,sound:n,walk:r,ui:a}=i,{parts:s,marks:o,lens:l,u:c,camera:u}=e,h=()=>t.cross,d=()=>h()?.phase,p=()=>t.time-h().since,y=()=>!!h()&&d()!=="home",m=!1,f=0,g=0,x=0,_=null,b=B(),P=B(),E=B(),S=-100,T=0,v=[0,0,0],A=new qt,k=new gi,w=()=>m&&y()&&d()!=="old",I={at:E,arm:P,rot:v},N=Ff(i,W),U=Wf(i,fe),V=qf(i);function Y(se,oe,ce=3.2,Te=2){i.say(se,oe,ce,Te,"stairs")}function q(se,oe=null,ce=1,Te=1,_e=0){n.play(se,oe,ce,Te,_e)}function X(){f=g=0,_=null,x=0}function $(se,oe){let ce=h();ce.since=t.time,ce.phase=se,ce.mark=0,oe&&i.checkpoint(oe)}function ee(){i.threat.freeze(),i.threat.actor.pose(.01,null),i.shopActor=!0,i.momCarries=!0,i.safeHands=!0,i.hideShadow=!0,i.blockTouch=!1,i.noSave=!1,t.world="carried",t.huge=!0,t.restAt=null,t.carrying=!1,i.hands=R,i.night=.421,s.mitten.visible=!1,r.stop(),r.unzoom(!0),r.fixtures(),d()!=="old"&&(t.gate=1.383,t.latched=!1),m=!0}function he(se){let oe=t.store;i.inside.leave(),i.silent(),a.hint(""),t.cross={phase:"up",via:se,since:t.time,mark:0,steps:0,wind:!1,rub:0},t.stage=6,oe.coat.active=!1,t.hunt.phase="gone",oe.lit=!1,oe.beam=!1,c.parlor.value.z=0,t.small.tamed=!0,ee(),i.noSave=!0,X(),t.overhead=!1,t.l[1]=!0,L(),q("rustle",P,.87,.847),q("pulse",null,.871,.827,.37),Y("\u5988","\u5C0F\u6EE1\uFF0C\u522B\u5F80\u4E0B\u770B\u3002\u6293\u7740\u6211\u3002",3.215,3)}function F(){let se=h();if(se.phase==="scar")return i.silent(),a.hint(""),q("cloth",P,1.27,.77),{type:"scar",verb:"\u628A\u624B\u653E\u4E0A\u53BB",cancelOnWalk:!1,tick(oe,ce){return ce.progress=se.rub=Pe(ce.time/1.488),!ce.heat&&se.rub>.428&&(ce.heat=!0,q("ash",null,1.31,.774),q("pulse",null,1.61,.589,.188),i.kick(.147)),se.rub>=1},release(oe){se.rub=0,oe||a.hint("\u6309\u4F4F\u90A3\u9053\u75A4\u3002",2.27)},done(){i.noSave=!0,$("dark"),i.silent(),q("tear",null,1.46,.562),q("spook",null,1.056,.774,.182)}}}function D(){t.stage=7,h().rub=0,T=0,i.noSave=!1,i.momCarries=!1,$("old"),N.enter()}function W(){i.silent(),a.hint(""),ee(),X(),t.stage=8,t.l=[!1,!1,!1],t.overhead=!1,i.night=.527,t.lowerOpen=!0,t.gate=1.411,t.store.beam=!0,$("down","\u8FD9\u6B21\u4E00\u8D77\u4E0B\u697C"),L(),Q(1,!0),l.u.black.value=1,q("breath",null,1.212,.85,.33),q("stepOut","stairs",.83,.92,.541)}function ie(){$("light"),X(),t.stage=9,U.start(),i.checkpoint("\u8F6E\u5230\u6211\u7684\u5F71\u5B50")}function fe(){i.hands=null,i.momCarries=!1,i.safeHands=!1,i.shopActor=!0,i.blockTouch=!1,i.hideShadow=!1,i.noSave=!1,i.night=void 0,s.reach.visible=!1,s.reach.scale.setScalar(1),s.palm.visible=!0,i.threat.freeze(),i.threat.actor.pose(.016,null),s.rescue.visible=!1,s.mitten.visible=!1,t.world="house",t.stage=10,t.huge=!0,t.restAt=null,t.carrying=!1,t.shears=!1,t.store.rescued=!0,t.store.fit=!0,t.store.beam=!1,t.store.stable=!1,t.store.lit=!1,t.store.key="pocket",t.hunt.phase="gone",t.store.coat.active=!1,$("home"),m=!1,r.fixtures(),r.stop(),r.unzoom(!0),r.snap(-1.493,17.501,1.273,-.181),V.enter(),i.checkpoint("\u6211\u4EEC\u90FD\u5728\u8FD9\u91CC\u4E86")}function R(se,oe,ce){if(!y())return!1;if(d()==="old")return N.hands(se,oe,ce);if(d()==="light")return U.hands(se,oe,ce);let Te=d()==="scar"||d()==="dark"?1:0,_e=Pe(.417*Te+T),ge=t.time;oe.scale.setScalar(.105);let K=B(-.025,-.017-.021*(1-_e)+.0015*Ie(ge*2.163),-.049);if(K.applyQuaternion(u.quaternion).add(u.position),_h.setFromEuler(Uv.set(-1.297,-.416,.065,"YXZ")).premultiply(u.quaternion),Te){let me=Z(.022,.554,T),G=B(-.035,.162,.012).multiplyScalar(.105).applyQuaternion(_h),Me=o.lineOnHand.point.sub(G).add(B(-.001,.0014,0));K.lerp(Me,me)}return oe.position.copy(K),oe.quaternion.copy(_h),ce(.085+.358*T+.066*j(2.044*ge),T>.13?1:0),!0}function C(se,oe,ce){return B(se,oe,ce).multiplyScalar(.944).applyEuler(A).add(P)}function L(){let se=p(),oe=h(),ce=t.time,Te=d()==="up",_e=d()==="down",ge=Te?Z(1.783,5.946,se):1,K=Te?Z(.163,2.593,se):1,me=Te?Z(.288,2.257,se):1,G=_e?Pe((se-.27)/9.691):0,Me=_e?Z(10.01,12.785,se):0,Se=_e?Z(12.052,13.914,se):0,xe=_e?Z(13.311,15.582,se):0,Ce=(1-K)*ze-.888*Me-.571*Se,Xe=Te?Z(.61,1.527,se)*Z(5.968,5.382,se):_e?Z(.118,.838,se)*Z(14.02,13.412,se):0;E.copy(Nv).lerp(Xf,ge),Te&&(E.x+=.171*j(ge*ze)+.076*j(me*ze)),_e&&(E.z=it(Xf.z,Iv.z,G),E.x=it(.358,.351,G),E.y=-.176*Pe((E.z-4.142)/.277,0,16),Me>0&&(E.lerp(zv,Me),E.z+=.196*j(ze*Me),E.lerp(Dv,Se)));let Ne=Ce+.023*j(ce*1.832)*st(1,K);v[0]=-1.531+.064*Xe+.011*j(ce*2.48)+.284*(1-K)-.098*xe,v[1]=Ne-ze-.073*(1-K)+.116*j(K*ze)+.066*xe,v[2]=.031+.051*Ie(ce*2.426)*Xe+.074*(1-K);let et=.411-.049*Xe+.01*Ie(ce*1.347),re=B(-.154,1.09+.0154*j(ce*1.37)+.014*j(ce*9.51)*Xe,et).applyAxisAngle(Fv,Ne).add(E);P.set(.036,1.016,.377).lerp(re,me),xe>0&&(P.lerp(B(-1.933,-2.816+.993,yt.z+.416),xe),v[1]=it(v[1],-ze*.5-ze,xe)),(oe.phase==="scar"||oe.phase==="dark")&&(P.y+=.067*Z(.124,2.64,se)+.018*T),A.set(...v,"YXZ"),Object.assign(I,{move:Xe,lean:.359*(1-me)+.086+.215*xe,yaw:Ne,hip:.756*(1-me)+.371*xe,grip:.066+.084*Xe+.061*me+.19*T,other:se<.383&&Te?B(-.451,.811,.358):null,watch:Xe<.594,tilt:.009+.059*j(.838*ce),roll:-.026+.023*j(ce*2.37)}),Xe>.28&&t.time-S>.504&&(S=t.time,q(E.z<2.55?"step":"stepOut",E.clone(),1.196,.776),i.kick(.046))}function H(se,oe,ce,Te){return d()==="home"?V.giant(se,oe,ce,Te):!y()||!m?!1:d()==="light"?U.giant(se,oe,ce,Te):d()==="old"?N.giant(se,oe,ce,Te):(Te(se,oe,ce,I),!0)}function M(se,oe){f-=se,g=Pe(g-oe,-1.486,1.372),_=null,d()==="light"&&U.awake?.()}function z(){_=f+ze}function Q(se,oe=!1){let ce=p(),Te=h();if(_!==null&&(f=Le(f,_,7.134,se),g=Le(g,.12,5,se),Fe(f-_)<.008&&(_=null)),x=Le(x,r.heldAim?1:0,8.44,se),d()==="light")return U.view(se,oe,f,g,x,X);let _e=d()==="dark",ge=d()==="up",K=d()==="down",me=_e?1:d()==="scar"?Z(.472,2.809,ce):0,G=ge?1-Z(.136,1.41,ce):0,Me=.111+.026*me;b.copy(C(-.011,Me,.137-.021*me-.032*T));let Se=ze+.209*G+.287*me+(.482*Z(9.82,12.711,ce)-.443*Z(12.51,14.844,ce))*(K?1:0),xe=K?.346*Z(0,2.94,ce)*Z(9.064,5.227,ce):0,Ce=it(-.207-xe+.348*G,-1.483,me);if(me>.001){b.lerp(C(-.015,.011,.146-.041*T),me);let ne=C(.004,.064,.017).sub(b);Ce=it(Ce,Math.atan2(ne.y,Math.hypot(ne.x,ne.z)),me)}let Xe=it(.411,1.817,Z(0,.984,ce));K&&(Xe=2.41);let Ne=Z(.712,.153,T),et=Se+f*Ne-.633*me,We=.016*I.move*j(t.time*5.913)+.006*j(t.time*1.31);k.rotation.set(Pe(Ce+g*Ne,-1.524,1.353),et,We,"YXZ");let re=oe?1:1-Math.exp(-se*(ge&&ce<.83?6:13.2));u.position.lerp(b,re),u.quaternion.slerp(k.quaternion,re),u.near=.00193,u.fov=Le(u.fov,Be(61.6+4*G-13.7*x,2*Math.atan(.861/u.aspect)*180/ze),11.3,oe?3:se),u.updateProjectionMatrix(),u.updateMatrixWorld(),l.u.focus.value=Le(l.u.focus.value,it(Xe,.116-.033*T,me),11.41,oe?2:se),l.u.aperture.value=.467+.614*me}function O(se){let oe=d(),ce=h(),Te=p();if(oe==="old"){N.update(se);return}if(oe==="light"){U.update(se);return}if(oe==="home"){V.update(se);return}if(T=Le(T,ce.rub||0,9,se),i.embers=T*.68,l.u.heat.value=i.embers,i.power.update(se),oe==="up")Te>1.011&&!ce.mark&&(ce.mark=1,i.noSave=!1,i.checkpoint("\u5750\u8FDB\u5979\u7684\u624B\u91CC")),Te>=5.946&&(i.noSave=!1,$("scar","\u624B\u5FC3\u7684\u75A4"),q("ash","realGate",1.163,.664),Y("\u6211","\u8FD9\u9053\u75A4\uFF0C\u662F\u90A3\u5E74\u51AC\u5929\u7559\u4E0B\u7684\u3002",3.406,2));else if(oe==="scar")Te>6.302&&!ce.mark&&(ce.mark=1,a.hint(a.touch?"\u4F4E\u5934\u770B\uFF0C\u6478\u4E00\u6478\u638C\u7EB9\u91CC\u90A3\u9053\u75A4\u3002":"\u6309\u4F4F E \u89E6\u78B0\u5979\u624B\u5FC3\u91CC\u7684\u75A4\u3002",4.482));else if(oe==="dark"){if(l.u.black.value=Z(.211,.879,Te),i.kick(.079*Z(1,.14,Te)),Te>1.06){D();return}}else if(oe==="down"&&(l.u.black.value=1-Z(.096,1.184,Te),Te>1.529&&!ce.mark&&(ce.mark=1,Y("\u6211","\u5988\uFF0C\u8FD9\u6B21\u4F60\u4E5F\u5F97\u51FA\u6765\u3002",3.182,3),q("pulse",null,.62,.658)),Te>5.483&&ce.mark===1&&(ce.mark=2,Y("\u5988","\u597D\u3002\u8FD9\u56DE\u54B1\u4FE9\u4E00\u5757\u8D70\u3002",3.487),q("breath",null,.637,.946)),Te>10.582&&ce.mark===2&&(ce.mark=3,Y("\u5988","\u6211\u628A\u4F60\u653E\u5728\u706F\u524D\uFF0C\u50CF\u521A\u624D\u90A3\u6837\u3002",3.788),q("light","beamSwitch",.766,.81)),Te>15.671)){ie();return}L()}function de(se){if(d()==="old")return N.pose(se);if(d()==="home")return V.pose(se);i.storefront.pose(se),i.measure.pose(se),d()==="light"&&U.pose(se)}function te(){return d()==="old"?N.thought():d()==="home"?V.thought():d()==="light"?U.thought():d()==="scar"?"\u5979\u4E00\u5411\u6525\u7740\u624B\u3002\u4ECA\u5929\u6211\u624D\u770B\u6E05\uFF0C\u75A4\u4E00\u76F4\u62D6\u5230\u6307\u6839\u3002":"\u5979\u6258\u7740\u6211\u4E0B\u697C\u3002"}function pe(){let se=d();if(se==="old")return N.offer();if(se==="home")return V.offer();if(se==="light")return U.offer();se==="scar"&&p()>.677&&(i.offer("palmScar","lineOnHand","\u6309\u4F4F \xB7 \u6478\u6478\u90A3\u9053\u75A4",.06,1.63,F,{always:!0,down:!0,priority:1.319,rh:.076}),p()>6.52&&i.offer("remember",()=>u.getWorldDirection(B()).multiplyScalar(.14).add(u.position),"\u4F4E\u5934\u770B\u624B\u5FC3",.023,1,()=>{X(),h().mark=1},{always:!0,priority:-4}))}function we(){if(!h())return;let se=d();if(se==="home"){i.shopActor=!0,i.threat.freeze(),V.restore();return}if(ee(),X(),se==="old"){N.restore();return}if(se==="light"){U.restore();return}se==="dark"&&$("scar"),h().rub=0,T=0,L(),Q(1,!0)}return{start:he,offer:pe,update:O,pose:de,giant:H,thought:te,restore:we,look:M,view:Q,spin:z,hands:R,beside:V,get active(){return y()},get riding(){return w()},get stage(){return d()},get cold(){return N}}}var Ov=B(-.107,0,.849);var Bv=B(.036,.86,.321),Gn=(i,e,t=0,n=0)=>i.rotation.set(e,t,n,"YXZ"),Yf=(i,e,t)=>B().copy(i).lerp(e,Pe(t)),NS=new ft,FS=B();function Zf(i){let{s:e,api:t,walk:n,sound:r}=i,{parts:a,base:s,marks:o,camera:l}=t,c=a.ma,u=a.rescue,h=()=>e.small,d=0,p=0,y=0,m=ze,f=!1,g=0,x=0,_=0,b=0,P=0,E=-9,S=B(),T=B(),v=B(),A=.999,k=()=>h()?.arrive?Z(.674,2.866,e.time-h().arrive):0,w=()=>i.inside?.lifting??0,I=()=>i.inside?.tug??0;function N(){if(f)return;f=!0;let Y=u.geometry.attributes.position;for(let q=0;q<Y.count;q++){let X=Y.getY(q),$=Z(-.054,-.147,X);$&&Y.setXYZ(q,Y.getX(q)*(1-.46*$),Be(-.126,X*.021-.115)*$+X*(1-$),Y.getZ(q)*(1-.46*$))}Y.needsUpdate=!0}function U(Y,q,X,$){let{at:ee,lean:he=0,yaw:F=ze,hip:D=0,move:W=0,arm:ie=null,tilt:fe=0,roll:R=0,other:C=null,grip:L=.07,watch:H=!0}=$,M=e.time,z=Pe(W),Q=i.ui.dialogue?.name==="\u5988";x=Le(x,z,9,Y),_+=Y*10.55*x;let O=j(_)*x,de=Math.sqrt(D);c.visible=!0,c.position.copy(ee),c.scale.setScalar(1),c.rotation.set(0,F,0,"YXZ"),a.pelvis.position.set(.004*O,.841-.234*D+.0031*j(3.1*M)+.017*(Fe(O)-.63*x),-.104*D),Gn(a.pelvis,0,.056*O,.023*O),Gn(a.chest,he+.011*j(M*2.27),-.067*O+fe,R-.011*j(2.862*M));let te=B().copy(l.position).sub(ee),pe=Vt(te.x,te.z),we=Pe(yi(te.x,te.z)-.419*he,.104,4),se=Vt(1.457-.234*D-.574*(1-Ie(he))-te.y,we),oe=H?Pe(Ri(F+fe,pe),-.93,.93):-.14;g=ai(g,oe,6.84,Y),y=Le(y,H?Pe(se-he,-.727,.796):.144,7.643,Y),P=Le(P,Q?1:0,6.21,Y),Gn(a.neck,y+.031*P*j(M*4.648)+.018*Ie(M*1.363),g+.023*Ie(3.986*M),-.026+.027*Ie(M*.952)),a.neck.position.set(0,.468,.011+.041*j(y)),A=X(M);for(let ce of[-1,1]){let Te=a["arm"+ce],_e=a["elbow"+ce],ge=a["hand"+ce],K=Be(0,-Ie(_)*ce)*x;Gn(Te,-.116-he+.417*ce*O-.19*D,-ce*.073,ce*(.126+.151*D+.025*j(2.47*M+ce))),Gn(_e,-.361-.186*D+.069*Ie(M*2.27+ce),ce*.052,-ce*.128),Gn(ge,-.081-.07*j(M*3.38+ce),ce*.133,-ce*.053),Gn(a["thigh"+ce],-.754*de-.438*O*ce,-.13*ce,ce*(.099+.189*D)),Gn(a["knee"+ce],1.554*de+.49*K),Gn(a["foot"+ce],-.791*de+.435*O*ce-.636*K,.077*ce,-ce*.039),a[ce>0?"eyeR":"eyeL"].scale.y=A*.001,ge.visible=!0}if(c.updateMatrixWorld(!0),u.visible=!!ie,C&&q(1,C,1,.089),ie){N(),a["hand-1"].visible=!1,q(-1,ie,1,0),u.position.copy(ie),u.scale.setScalar(.944);let ce=$.rot||[-ze*.5,-.079,.037];u.rotation.set(ce[0],ce[1],ce[2],"YXZ"),i.elder.pose(L)}c.updateMatrixWorld(!0)}function V(Y,q,X){let $=h(),ee=e.time;if(i.ride?.giant(Y,q,X,U))return;if(e.world!=="inside"||!$||$.called===null){c.visible=u.visible=!1;return}let he=ee-$.called;if(he<.512){c.visible=u.visible=!1;return}let F=k(),D=Z(.416,6.163,he),W=it(8.29,3.144,D),ie=i.routes.floor({z:W}),fe=$.arrive?Z(-2.482,.192,ee-$.arrive):0,R=F,C=F*.519,L=B(.454+.041*j(ee*9.64),ie,W),H=B().copy(Ov),M=Z(.11,1,fe),z=Yf(L,H,fe);z.x+=.062*j(fe*ze)+.09*Z(.2,.9,fe)*(1-F);let Q=D<.994?1:$.arrive&&fe<.959?.856:0,O=fe>0&&fe<1?-ze+.169*j(fe*ze):ze,de=(.174*j(ee*.932)+.087*j(.538*ee))*(1-F);m=ai(m,O+de,6.82,Y);let te=F>.011&&!i.inside?.absent,pe=$.sentBack?Z(.16,3.871,ee-$.sentBack):1;$.doubt&&!$.free&&(pe*=1-.84*Z(.327,1.186,ee-$.doubt)*Z(5.94,4.68,ee-$.doubt)),$.free&&(pe=1);let we=w(),se=I(),oe=null,ce=null;if(te){let _e=Z(.186,.951,F)*pe;v.copy(Bv),v.x+=.0021*j(ee*1.154),v.y+=.0012*Ie(ee*2.83),v.z+=.008*j(ee*1.125),v.y+=.156*we+.044*se,v.z+=.056*we,oe=Yf(B(.077,.995,.567),v,_e),F>.24?ce=B(-.451,.804,.399-.058*_e):ce=null}let Te=[-1.332-.21*F+.328*we,-.117+.051*j(1.27*ee)-.006*we,.036+.047*we+.086*se];U(Y,q,X,{at:z,lean:C-.16*we-.069*se,hip:R-.244*we,yaw:m,move:Q,arm:oe,rot:Te,grip:.033+.012*Ie(ee*1.131)+.094*we,other:ce,watch:he>1.462,roll:-.038*F,tilt:.092*F}),he>1.348&&Q>.32&&ee-E>.492&&(E=ee,r.play(W>4.1?"stepOut":"step",c.position,1.487,.726),W<3.6&&i.kick(.068))}return{giant:V,poseBody:U,arrived:k,get wrist(){return v}}}var Kf=[.174,.773],Oa=[-3.732,.814],Vv=[.328,-1.181];var oi=(i,e,t)=>B(i*Qt,Cn+Qt*e,Rn-t*Qt),Jf=B(1,0,0),ZS=B(0,1,0),KS=B(0,0,1);var Qf=oi(.23,.189,-1.92),wh=B(-3.763,1.175,2.085),$f=Yt(14559250,37),Hv=Yt(10954523,37);function Gf(i){let{s:e,api:t,walk:n,sound:r,ui:a}=i,{lens:s,marks:o,parts:l,base:c,u,camera:h}=t,d=i.guide=Zf(i);i.enormous=d.giant;let p=()=>e.small,y=()=>e.world==="inside",m=()=>y()&&!i.ride?.active,f=()=>e.time-p().start,g=()=>i.active?.type,x=()=>p().open,_=()=>!!p()?.free,b=()=>p().looked||p().doubt,P=()=>jt(n.p)===-1&&mt(n.p,wh)<1.79,E=()=>n.zoom()?.id==="mitten",S=()=>p().called!==null,T=()=>o.keyInMini.point,v=()=>o.eyes.point,A=()=>o.atSeam.point,k=0,w=0,I=0,N=0,U=0,V=0,Y=0,q=0,X=0,$=0,ee=0,he=0,F=0,D=0,W=0,ie=-10,fe=0,R=0,C=-10,L=!1,H=!1,M=0,z=0,Q=0,O=0,de=-100,te=-100,pe=0,we=0,se=!1,oe=!1,ce=0,Te=1,_e=0,ge=0,K=0,me=B(),G=B(),Me=B(),Se=B(),xe=B(),Ce=B(),Xe=B(),Ne=B(),et=bi(i,96,7,72e-5,(ve,ye)=>qi($f,.915+.082*Ie(ye*xi*2+ve*98)),{cast:!0,len:.564,circ:.021}),We=bi(i,42,6,62e-5,Hv,{cast:!0,len:.113}),re=bi(i,24,6,78e-5,$f,{cast:!0,len:.087});et.mesh.visible=We.mesh.visible=re.mesh.visible=!1;function ne(ve,ye,Ue=3,$e=2,ct="home"){i.say(ve,ye,Ue,$e,ct)}function ue(ve,ye,Ue=1,$e=1,ct=0){r.play(ve,ye,Ue,$e,ct)}function ae(ve,ye){i.first("in."+ve,ye)}function Ae(){let ve=e.store;ve.crossed=!0,ve.beam=!1,ve.stable=!1,e.small={start:e.time,called:null,response:0,arrive:0,doubt:0,key:!1,keyTime:-10,open:!1,unlock:!1,openAt:-10,free:!1,found:0,snap:0,light:e.l.slice(),heldAt:0,badge:!1,sentBack:0,hadShears:!!e.shears,cut:!!e.cut,oldHunt:JSON.parse(JSON.stringify(e.hunt)),threadDraw:0,thrill:0,choice:"",needle:0},i.silent(),a.hint(""),i.cancel("pullAcross"),i.cancel("tease"),i.cancel("hand"),i.cancel("trace"),i.cancel("turn"),i.cancel("lure"),e.world="inside",e.stage=5,e.huge=!0,e.carrying=!1,e.restAt=null,e.shears=!1,e.overhead=!1,e.l=[!1,!1,!1],e.lampAt=[-9,-10,-11],e.highAt=-123,i.power.update(1),i.threat.freeze(),i.safeHands=!1,i.shopActor=!0,i.hands=be,i.night=.246,n.fixtures(),n.unzoom(!0),n.stop(),n.snap(.105,1.307,.086,-.214,1.454),l.ma.visible=!1,l.rescue.visible=!1,l.reach.visible=!1,l.mitten.visible=!1,i.threat.actor.pose(.016,null),s.u.black.value=1,i.kick(.156),ue("cloth",null,.889,.64),ue("brass","keyInMini",.96,.773,.84),ue("tap","paperBulb0",.693,.83,1.139),i.checkpoint("\u6211\u5728\u684C\u4E0A\u7684\u7EB8\u5C4B\u91CC")}function Ve(){if(!y())return;let ve=p();i.shopActor=!0,i.safeHands=!1,i.night=.281,i.hands=be,n.fixtures(),i.threat.freeze(!ve.released||!!ve.tamed),U=0,I=0,N=0,k=0,w=0,V=ve.open?1:0,e.huge=!0,i.danger=0,s.u.black.value=0,ve.tetherOff&&!ve.free&&(ve.free=!0),ve.open&&!ve.released&&(ve.openAt=st(e.time-.381,ve.openAt)),Ee(.021,!0)}function qe(){i.hands=null,l.reach.visible=!1,l.reach.scale.setScalar(1),et.mesh.visible=We.mesh.visible=re.mesh.visible=!1,l.rescue.visible=!1,l.mitten.visible=!1,i.safeHands=!1,i.night=void 0,i.embers=0,i.threat.freeze(),i.threat.actor.pose(.01,null)}function Ge(ve){if(!m())return;let ye=p(),Ue=e.time;ye.called===null?(ye.called=Ue,ye.origin=ve,i.silent("lonely"),a.hint(""),ne("\u6211",ve==="lamp"?"\u6211\u80FD\u5F00\u5916\u9762\u7684\u706F\u3002\u5988\uFF0C\u4F60\u770B\u5F97\u89C1\u5417\uFF1F":ve==="door"?"\u5927\u95E8\u4E5F\u52A8\u4E86\u3002\u5988\uFF0C\u542C\u89C1\u6CA1\u6709\uFF1F":"\u67DC\u94C3\u54CD\u4E86\u3002\u5988\uFF0C\u662F\u6211\u3002",2.829,3,"call"),i.after(2.996,()=>{m()&&(ue("stepOut",[.54,-1.37,6.23],1.913,.68),ne("\u5988",ve==="lamp"?"\u697C\u4E0A\u600E\u4E48\u4EAE\u4E86\uFF1F\u5C0F\u6EE1\uFF1F":ve==="door"?"\u5C0F\u6EE1\uFF1F\u4F60\u56DE\u697C\u4E0A\u4E86\uFF1F":"\u662F\u4E0D\u662F\u5C0F\u6EE1\uFF1F\u4F60\u518D\u6572\u4E00\u58F0\u3002",3.36,2,"call"))},"answer"),i.checkpoint("\u5988\u542C\u89C1\u4E86")):ye.arrive||!ye.response&&Ue-ye.called>1.54&&(ye.response=Ue,ue("stepOut","realGate",1.017,.628),ne("\u5988","\u542C\u5230\u4E86\u3002\u6211\u8FD9\u5C31\u6765\u3002",2.168,2,"call"))}function Ze(){let ve=p();ue("tap","soundKey",1.1,1.268),ue("ding","deskBell",2.27,.766,.132),S()?ve.arrive?ve.free||(ve.seenPalm?i.say("\u5988","\u522B\u614C\uFF0C\u6211\u4E0D\u8D70\u3002",2.293,1,"call"):ne("\u5988","\u4F60\u5F80\u6211\u624B\u6307\u5934\u4E0A\u9760\uFF0C\u6162\u6162\u6765\u3002",2.748,1,"call"),ve.released&&(e.hunt.noise={x:-.318,z:.184,at:e.time},!e.overhead&&!e.l.some(Boolean)&&i.threat.phase("track"))):(Ge("bell"),ue("tap","realGate",1.13,.861,.4)):Ge("bell")}function Ke(){let ve=p();if(ve.key)return;ve.key=!0,ve.keyTime=e.time,i.silent("lonely"),ue("brass","soundKey",.767,1.17),ue("tick","soundKey",1.21,1.27,.174),S()||Ze();let ye=ve.tried?"\u94A5\u5319\u4E0A\u7684\u7EA2\u7EBF\uFF0C\u8DDF\u8863\u67DC\u4E0A\u7684\u4E00\u6A21\u4E00\u6837\u3002":"\u624B\u4E0A\u7684\u7EBF\uFF0C\u4E00\u76F4\u7F20\u5230\u8FD9\u628A\u94A5\u5319\u4E0A\u3002";i.after(ve.called&&e.time-ve.called<.17?5.916:.316,()=>{!m()||ve.open||ve.unlock||ne("\u6211",ye,2.887,2,"pin")},"pin"),i.checkpoint("\u62FF\u8D77\u7EA2\u7F28\u5C0F\u94A5\u5319")}function je(){let ve=p(),ye=b();ve.looked=!0,ve.pulled=e.time,!(ve.free||E())&&(ue("string",null,1.169,.847),ue("paper","atSeam",1.417,.8,.147),ue("hinge","smallWoodR",1.071,.69,.294),ve.open?(P()||n.moveTo(Oa,A),ne("\u6211","\u7EBF\u7684\u53E6\u4E00\u5934\u7F20\u5728\u90A3\u53EA\u624B\u5957\u4E0A\u3002",2.969,2,"line")):!e.open[0]&&jt(n.p)!==-1?(ne("\u6211","\u4ECE\u5367\u5BA4\u7684\u95E8\u7F1D\u91CC\u7A7F\u8FC7\u53BB\u4E86\u3002",2.681,2,"line"),n.moveTo([-1.46,.21],o.paperWAout.point)):(ye?ne("\u6211","\u8863\u67DC\u91CC\u6709\u54CD\u58F0\u3002",2.212,2,"line"):ne("\u6211","\u6211\u624B\u4E0A\u8FD9\u6839\u7EBF\u2026\u2026\u5B83\u4E5F\u5728\u5F80\u56DE\u62FD\u3002",3.032,2,"line"),n.moveTo(Oa,A)))}function tt(){m()&&(S()&&p().arrive||Ge("door"))}function rt(){if(!m())return!1;let ve=p();return ve.arrive&&ve.doubt&&ve.open&&ve.free&&ve.released&&!ve.tamed&&i.seen("goGate")&&ne("\u6211","\u5916\u9762\u662F\u684C\u9762\uFF0C\u79BB\u5730\u592A\u9AD8\u4E86\u3002",2.982,1,"line"),!1}function Mt(ve,ye,Ue){m()&&Ue==="player"&&(ue("paper","paperBulb"+(ve-1),.683,1.413),S()&&p().arrive||Ge("lamp"))}function St(ve,ye){let Ue=e.time,$e=Ue-ye.start;if(ye.called===null){$e>.644&&!ye.dizzy&&(ye.dizzy=!0,ne("\u6211","\u5988\uFF1F",1.828,3,"lonely"),ue("tick","keyInMini",1.1,.981)),$e>2.929&&!ye.newHome&&(ye.newHome=!0,ne("\u5988","\u5C0F\u6EE1\uFF0C\u4F60\u4E0A\u54EA\u513F\u53BB\u4E86\uFF1F",2.684,2,"lonely"),ue("stepOut","realGate",1.861,.826)),$e>6.016&&!ye.answer&&(ye.answer=!0,ne("\u6211","\u6211\u5728\u684C\u4E0A\uFF01\u5988\uFF0C\u6211\u5728\u7EB8\u623F\u5B50\u91CC\uFF01",3.448,2,"lonely")),$e>11.72&&!ye.lamp&&(ye.lamp=!0,ne("\u6211","\u5979\u542C\u4E0D\u89C1\u3002\u8BD5\u8BD5\u684C\u4E0A\u7684\u706F\u3002",3.418,1,"lonely"));return}let ct=Ue-ye.called;if(!ye.arrive&&ct>=5.765&&(e.gate<.638?((!ye.atDoor||Ue-ye.atDoor>13.951)&&(ye.atDoor=Ue,ue("door","realKnob",1.667,.688),ue("metalRun","realKnob",1.837,.73,.393),ne("\u5988",e.latched?"\u95E8\u95E9\u63D2\u4E0A\u4E86\u3002\u5C0F\u6EE1\uFF0C\u5F00\u95E8\u554A\u3002":"\u5C0F\u6EE1\uFF1F\u4F60\u5728\u95E8\u540E\u9762\u5417\uFF1F",3.37,2,"call"),!e.latched&&ct>7.77&&(e.gate=1.32,ue("hinge","realKnob",1.39))),!e.latched&&ct>=7.37&&(e.gate=1.373)):(ye.arrive=Ue+2.28,i.checkpoint("\u5988\u56DE\u5230\u5C4B\u91CC\u4E86"),ue("stepOut","realGate",1.837,.678),i.kick(.141),i.after(1.065,()=>{m()&&(ue("cloth",l.ma.position,.98,.821),ne("\u5988","\u2026\u2026\u4F60\u5728\u8FD9\u513F\u3002",2.716,2,"call"))},"come"))),!ye.arrive)return;let xt=Ue-ye.arrive;xt>1.164&&!ye.sentBack&&(ye.sentBack=Ue-.812),xt>2.172&&!ye.seenPalm&&(ye.seenPalm=!0,ue("cloth","homePalm",1.093,.681),i.kick(.09),!ye.free&&!ye.open?ne("\u5988","\u6CBF\u7740\u624B\u6307\u8D70\u4E0A\u6765\u3002\u73B0\u5728\u8F6E\u5230\u6211\u63A5\u4F60\u4E86\u3002",3.448,2,"call"):ye.free&&ne("\u5988","\u90FD\u5E26\u4E0A\u4E86\uFF1F\u8E29\u7A33\uFF0C\u6211\u63A5\u4F60\u3002",3.107,2,"call"))}function Tt(){let ve=p();if(!ve.seenPalm||H||!ve.free&&ve.doubt&&e.time-ve.doubt<5.773)return;if(!ve.free&&ve.doubt){!ve.open&&e.time-ve.doubt>9.328?je():ne("\u5988","\u522B\u786C\u62FD\u3002\u628A\u624B\u5957\u4E00\u8D77\u62FF\u6765\u3002",2.419,2);return}i.silent(),i.ui.hint(""),n.stop(),n.unzoom(!0),i.safeHands=!0,ve.heldAt=e.time;let ye=()=>Rt(l.rescue,-.003,.103,.029),Ue=()=>Rt(l.rescue,.006,.135,.128),$e=()=>B().lerpVectors(v().clone().add(B(.035,-.236,-.014)),v(),Z(.08,.931,I));return n.inspect("rise",Ue,$e,67,{lock:!0,orbit:!1,speed:5.37,focus:.435}),ue("cloth",ye(),1.201,.743),{type:"stand",verb:"\u6293\u4F4F\u5979",cancelOnWalk:!0,tick(ct,xt){return I=xt.progress=Pe(xt.time/(ve.free?1.577:1.316)),k=Z(.217,1,I),I>.43&&!xt.sound&&(xt.sound=!0,ue("pulse",null,1.21,.736)),!ve.free&&I>.801&&!xt.taut&&(xt.taut=!0,ue("string","atSeam",1.608,.826),ue("hinge","atSeam",.917,.766,.129),i.kick(.182)),I>=1},release(ct,xt){n.unzoom(!0),i.safeHands=!1,k=0,I=0,ue("cloth",Qf,.984),ct||a.hint("\u6309\u4F4F\u5979\u7684\u624B\u6307\uFF0C\u7B49\u5979\u6258\u4F60\u8D77\u6765\u3002",2.827)},done(){if(ve.free&&i.ride){i.ride.start("hand");return}if(ve.free){n.unzoom(!0),i.safeHands=!1,k=0,I=0;return}i.noSave=!0,w=1,ve.doubt=e.time,ie=e.time,ve.looked=!0,i.blockTouch=!0,ue("string",Qf,1.656,.548),ue("tear","smallKnobR",1.06,.576,.237),ne("\u5988","\u54CE\uFF01\u522B\u6525\u7740\u7EBF\uFF01",1.737,3,"tug")}}}function Lt(ve,ye){if(!w)return;let Ue=e.time-ie;k=1-Z(.06,.653,Ue),I=1-Z(.037,.61,Ue),Y=j(ze*Z(0,.602,Ue));let $e=n.zoom();Ue>.154&&$e?.id==="rise"&&n.inspect("fall",()=>{let ct=Z(.172,1.091,e.time-ie);return B().lerpVectors(Rt(l.rescue,.007,.119,.113),oi(-1.474,.527,.038),ct)},()=>A().clone().add(B(.106,-.068,.019)),69.3,{lock:!0,orbit:!1,focus:.239,speed:9.937}),Ue>.872&&w===1&&(w=2,ue("paper",null,1.417,.73),i.kick(.383)),Ue>1.297&&(n.unzoom(!0),n.snap(-1.412,.046,1.893,-.164,1.17),i.noSave=!1,i.blockTouch=!1,i.safeHands=!1,k=0,I=0,w=0,Y=0,ne("\u6211",ye.open?"\u90A3\u53EA\u624B\u5957\u8FD8\u7F20\u7740\u6211\u3002":"\u5367\u5BA4\u7684\u8863\u67DC\u2026\u2026\u7EBF\u4ECE\u90A3\u8FB9\u62C9\u7740\u6211\u3002",3.159,2,"tug"),i.checkpoint("\u677E\u4E0D\u5F00\u7684\u624B"))}function Ye(){let ve=p();if(!(ve.unlock||ve.open)){if(!ve.key){ue("metalRun","smallKeyhole",1.299,1.074),ue("pulse","needMark",.821,.675,.62),ve.tried=e.time,ve.looked=!0,ne("\u6211","\u8863\u67DC\u9501\u7740\u3002\u684C\u4E0A\u6709\u628A\u5C0F\u94A5\u5319\u3002",3.017,2,"box"),ue("brass","keyInMini",1.727,1.039,1.638);return}ve.unlock=!0,ve.openAt=e.time,ue("tag","smallKeyhole",1.268,1.072),ue("latch","atSeam",.764,1.26,.21),ue("hinge","smallWoodR",1.161,.837,.516),ue("paper","smallWoodL",1.147,.744,.772),i.safeHands=!0,i.silent("pin"),i.silent("tug"),i.checkpoint("\u67DC\u91CC\u6709\u4E1C\u897F")}}function De(ve,ye){if(!ye.unlock)return;let Ue=e.time-ye.openAt;if(!ye.open&&Ue>.794&&(ye.open=!0,ue("breath","cubby",1.3,.746),i.kick(.129)),!ye.released&&Ue>1.328){let $e=e.store.coat?.mode==="locked"||e.trapped;ye.released=e.time,ye.fettered=!!$e;let ct=$e?5.031:2.068;i.threat.reset([-3.961,1.692],ze-.423,ct),e.hunt.noise={x:-.377,z:.722,at:e.time+ct},e.hunt.grace=e.time+ct+1.903,i.safeHands=!1,ue("cloth","onPeg",1.54,.596),$e?(ue("metalRun","onPeg",1,.748,.318),ne("\u6211","\u90A3\u6761\u8896\u5B50\u8FD8\u5939\u5728\u95E8\u7F1D\u91CC\u3002\u5B83\u4E5F\u5728\u8FD9\u8FB9\u3002",3.516,2,"box")):(ue("stepOut","atSeam",1.264,.648,.176),ne("\u6211","\u67DC\u5B50\u91CC\u9762\u2026\u2026\u600E\u4E48\u662F\u8FD9\u4EF6\u5927\u8863\uFF1F",3.175,2,"box")),i.checkpoint("\u8863\u67DC\u91CC\u4E5F\u6709\u5B83")}ye.released&&!ye.found&&!ye.tamed&&Ue>5.93&&(!ye.vist&&Ue>8.01&&mt(i.threat.pos,wh)>1.164&&(ye.vist=!0,ue("string","needMark",1.571,.693),ne("\u6211","\u5B83\u8D70\u5F00\u4E86\u3002\u67DC\u5B50\u91CC\u8FD8\u6302\u7740\u4E00\u53EA\u7EA2\u624B\u5957\u3002",3.364,1,"box")),!ye.retry&&Ue>18.172&&mt(i.threat.pos,wh)<1.41&&(ye.retry=!0,ne("\u5988","\u8981\u5B83\u8D70\uFF1F\u70B9\u4EAE\u522B\u7684\u5C4B\uFF0C\u6211\u5E2E\u4F60\u3002",2.887,1,"box")))}let Oe=()=>p()?.cut?"\u6211\u526A\u65AD\u4E86\u8896\u53E3\u3002\u7EBF\u5934\u4E5F\u7126\u4E86\u3002":"\u8FD9\u8FD8\u662F\u6211\u4ECE\u4F60\u8896\u53E3\u89E3\u4E0B\u6765\u7684\u90A3\u6839\u7EBF\u3002";function ut(ve){if(!m()||ve!=="carried")return;let ye=p();ye.carried=e.time,ue("ash",null,1.163,.592),ye.warm||(ye.warm=e.time,ne("\u6211","\u5B83\u4E00\u76F4\u6342\u7740\u6211\u7684\u5934\u3002\u5C31\u50CF\u7740\u706B\u90A3\u5929\u3002",3.244,3,"old"),i.after(3.457,()=>{!m()||!ye.called||ne("\u5988","\u697C\u68AF\u4E0A\u90FD\u662F\u706B\u3002\u6211\u628A\u5927\u8863\u6D78\u6E7F\u4E86\uFF0C\u88F9\u7740\u4F60\u4E0B\u53BB\u3002",4.103,2,"old")},"old"))}function At(){let ve=p();if(!(ve.free||!ve.open||!ve.released)){if(!E()){ve.found=ve.found||e.time,i.silent("box"),n.inspect("mitten",oi(-3.716,1.188,1.57),()=>o.mittenBloom.point,36.1,{focus:.053,speed:6.77}),ue("snap","needMark",.872,.696),ue("breath","mittenBloom",1.071,.949,.145),ae("wool",()=>ne("\u6211",e.sawBloom?"\u8896\u53E3\u90A3\u6735\u82B1\uFF0C\u6211\u7684\u624B\u5957\u4E0A\u4E5F\u6709\u3002\u8FDE\u7F3A\u7684\u90A3\u534A\u74E3\u90FD\u4E00\u6837\u3002":"\u6211\u5C0F\u5B66\u7684\u624B\u5957\u3002\u6307\u5934\u70E7\u5F97\u5168\u9ECF\u5728\u4E00\u5757\u513F\u4E86\u3002",3.613,2,"old")),i.checkpoint("\u5C0F\u6EE1\u7684\u7EA2\u624B\u5957");return}return bt(!1)}}function bt(ve){let ye=p(),Ue=0;return i.silent("box"),ue("rustle","mittenBloom",1.127,.886),{type:ve?"rip":"liftGlove",verb:ve?"\u626F\u65AD\u6B7B\u7ED3":"\u4ECE\u94A9\u4E0A\u9000\u4E0B\u6765",cancelOnWalk:!0,tick($e,ct){let xt=ct.progress=Pe(ct.time/(ve?.809:2.553));return N=Z(0,.78,xt),U=Z(.134,.989,xt),xt>.32&&Ue===0&&(Ue=1,ue("string","needMark",1.359,.916),ue("drip","mittenBurn",1.138,.642,.214)),xt>.62&&Ue===1&&(Ue=2,ue("ash","mittenBurn",1.143,.647),i.kick(.094)),xt>=1},release($e,ct){$e||a.hint("\u6309\u4F4F\u7EA2\u624B\u5957\u53D6\u4E0B\u5B83\u3002\u4E5F\u53EF\u4EE5\u76F4\u63A5\u626F\u65AD\u7EBF\u5934\u3002",3.071)},done(){ye.free=!0,ye.ripped=ve,ye.snap=e.time,ye.cutMemory=ye.cut||ve,ye.mended=!ye.cut&&!ve,i.safeHands=!0,ye.called||Ge("door"),ue(ve?"snap":"release","mittenLoop",1.315,ve?.75:1.073),ue("ash","mittenBurn",1.261,.77,.368),ue("pulse",null,1.136,.854,.61),i.kick(.205),n.unzoom(!0),i.silent(),ne("\u6211","\u6211\u8BB0\u5F97\u2026\u2026\u4F60\u5C31\u662F\u8FD9\u6837\u63B0\u5F00\u4E86\u6211\u7684\u624B\u3002",3.941,3,"old"),i.after(4.127,()=>{m()&&ne("\u6211","\u6211\u5728\u697C\u68AF\u4E0A\u7B49\u4E86\u4F60\u597D\u4E45\u3002\u4F60\u6CA1\u4E0B\u6765\u3002",3.585,2,"old")},"old"),i.checkpoint("\u5E26\u8D70\u624B\u5957")}}}let Qe=new qt(0,0,0,"YXZ"),J=new ft;function be(ve,ye,Ue){let $e=p(),ct=e.time;if(!$e)return!1;let xt=E();if((i.ride?.active||!1)&&i.ride.hands)return i.ride.hands(ve,ye,Ue);let zt=$e.pulled?Z(.486,0,ct-$e.pulled):0,_t=Math.tan(h.fov*ze/360),Ut=.428*_t,Pt=st(1.94,h.aspect),gt=$e.free?Z(5.35,1.51,ct-$e.snap):0,vt=1-Pe(1.64*I)-Y;Te=Le(Te,xt?0:vt,7.8,ve);let di=Z(2.11,14.52,f())*($e.looked?.019:.007),mn=-Ut*Pt*(.413-.251*gt)-.013*zt,gn=-Ut*(.692-.309*gt)+.0068*Ie(ct*1.957)-di*(1-gt);mn+=.002*j(2.345*ct),gn+=.018*zt+.032*N-.178*(1-Te);let Pi=-.385+.068*gt-.018*N;ye.scale.setScalar(Qt),ye.position.set(mn,gn,Pi).multiplyScalar(Qt).applyQuaternion(h.quaternion).add(h.position),Qe.set(-1.268+.208*gt+.04*Ie(ct*2.11)-.233*di,-.326+.155*gt+.047*j(1.355*ct),-.067+.047*Ie(ct*1.905)+.357*zt,"YXZ"),ye.quaternion.setFromEuler(Qe).premultiply(h.quaternion);let ki=.128+.037*gt+.614*I+.239*zt+.031*N;return Ue(Pe(ki)),ye.updateMatrixWorld(!0),me.copy(Rt(ye,-.017,-.009,.016)),G.copy(Rt(ye,-.002,.067,.014)),!0}function Re(ve,ye){if(!l.reach.visible||ye.free||i.ride?.active){et.mesh.visible=!1;return}et.mesh.visible=!0;let Ue=n.worldOf(me),$e=e.time,ct=n.p,xt=Ue,wt=[me.clone()],zt=.037+.141*I,_t=ye.open?o.mittenLoop.point:A(),Ut=ye.pulled?Z(1.241,0,$e-ye.pulled):0,Pt=Ue.x,gt=Ue.y,vt=Ue.z,di=B(Pt-.061,.023,vt+.121),mn=Math.abs(Pt+.25)<.792&&Math.abs(vt-.061)<.412;mn&&(di.x=Pe(Pt,-.896,.384),di.y=.823);let gn=ct.z<-.317?-1:1,Pi=.538*gn+.08,ki=Be(.073,(.426*I+.208*Ut)*gt),nr=Pt>-1.121;en(Ue)&&ye.open?wt.push(oi(Pt-.041,gt-.086,vt+.164),oi(it(Pt,-3.732,.38),st(gt-.093,1.06),it(vt,2.112,.44))):(wt.push(oi(Pt-.043,gt-.108+.021*Ut,vt+.052)),wt.push(oi(Pt-.073,Be(.178,di.y+.23,.377*gt)+ki*.51,vt+.085)),wt.push(n.sceneOf(di)),ct.x>2.126&&wt.push(oi(2.441,.026,.161),oi(2.063,.018,.163),oi(1.628,.025,.142)),nr&&((Pt>.362||mn)&&wt.push(oi(st(.646,Pt-.037),mn?.816:zt,Pi)),wt.push(oi(st(-.746,Pt-.102),zt,Pi+.074*gn)),wt.push(oi(-1.218,.029,Pi*.781))),ct.x>-2.294&&wt.push(oi(-1.711,.031,.227),oi(-2.076,.015,.211),oi(-2.38,.036,.242)),Pt>-3.498&&wt.push(oi(-2.862,.031,.429)),wt.push(oi(-3.385,.046,.759),oi(-3.582,.032,1.297)),wt.push(oi(-3.661,.121+.143*Ut,1.707),oi(-3.709,.601+.23*Ut,1.783))),ye.open&&wt.push(_t.clone().add(B(-.0085,-.013,.006)),_t.clone().add(B(-.006,-.0018,.004))),wt.push(_t),et.through(wt,kn=>56e-5-29e-5*Z(.69,.935,kn),Jf);function en(kn){return kn.x<-3.021&&kn.z>.476&&kn.z<2.072}}function ke(ve,ye){let Ue=e.time,$e=l.mitten,ct=.105,xt=o.needMark.point;$e.scale.setScalar(ct),$e.visible=!!ye.open;let wt=.131*(.31+.69*Z(4.971,.861,Ue-ye.openAt))*j(Ue*7.15),zt=Z(.04,.438,U);$e.rotation.set(-.072+.206*U,.12*j(3.3*Ue),ze+wt-.307*U,"YXZ"),$e.position.copy(xt).add(B(23e-5*j(3.43*Ue),-.0024+.0046*zt-.008*Z(.61,.98,U),.013*U));let _t=i.ride?.active;if(ye.free){let Pt=Z(.03,.855,Ue-ye.snap);$e.position.lerp(Rt(l.reach,-.002,.008,.023),Pt),Qe.set(.276,-.041,.015,"YXZ"),J.setFromEuler(Qe).premultiply(l.reach.quaternion),$e.quaternion.slerp(J,Pt),_t&&($e.visible=!1)}$e.updateMatrixWorld(!0);let Ut=o.mittenLoop.point;if(re.mesh.visible=!!ye.open&&!ye.free,re.mesh.visible&&re.through([Ut,xt.clone().add(B(.0012,.0023,6e-4)),xt.clone().add(B(-.0013,.0018,3e-4)),Ut.clone().add(B(-.001,0,.0011))],32e-5,Jf),We.mesh.visible=!!ye.free&&!_t&&e.time-ye.snap<5.704,We.mesh.visible){let Pt=ye.ripped?.012:.021;We.through([me,me.clone().add(B(-6e-4,-.003,2e-4)),me.clone().add(B(-.0024+.0016*Ie(Ue*5.314),-Pt*.53,.00167)),me.clone().add(B(.00321*j(5.17*Ue),-Pt,.0027))],337e-6)}}function Ee(ve,ye=!1){if(!y()||!p())return;let Ue=p(),$e=e.time;if(i.ride?.active){i.ride.pose(ve);return}let ct=Ue.unlock?$e-Ue.openAt:-1;for(let wt of[-1,1]){let zt=l[wt<0?"smallLeafL":"smallLeafR"],_t=Z(.264+(wt<0?.168:0),1.733+(wt<0?.146:0),ct),Pt=(Ue.tried?.061*Z(.894,0,$e-Ue.tried):0)*j(31.761*$e)+.021*j($e*3.171)*Z(.32,1.22,ct);zt.rotation.y=c[zt.name].r.y+wt*((wt>0?1.455:1.318)*_t+Pt)}l.knotAtDoor.visible=ct<.467;let xt=Z(.006,.251,$e-Ue.keyTime);l.milkKey.visible=!Ue.key||xt<1,l.milkKey.position.copy(c.milkKey.p),Ue.key&&(l.milkKey.position.y+=.214*xt),ke(ve,Ue),Re(ve,Ue)}function He(ve){let ye=p();if(i.ride?.active){i.ride.update(ve);return}let Ue=e.time;Ue-ye.start<1.426?s.u.black.value=1-Z(.134,1.295,Ue-ye.start):s.u.black.value=0,St(ve,ye),Lt(ve,ye),De(ve,ye),g()!=="liftGlove"&&g()!=="rip"&&(U=Le(U,0,7.17,ve),N=Le(N,0,9.63,ve));let $e=Z(4.916,.531,Ue-(ye.snap||-99)),ct=Z(2.616,.474,Ue-(ye.carried||-99));i.embers=Le(i.embers||0,Be(.825*$e,.734*ct,.611*N),6.276,ve),ye.free&&(Ue-ye.snap>2.117&&!w&&g()!=="stand"&&(i.safeHands=!1),Ue-ye.snap>8.842&&ye.seenPalm&&!ye.motherCalled&&(ye.motherCalled=!0,ne("\u5988","\u5C0F\u6EE1\uFF0C\u6211\u5728\u684C\u8FB9\u7B49\u4F60\u3002",2.986,2,"call"))),ye.seenPalm&&!ye.atWrist&&jt(n.p)===0&&n.p.z<-1.1&&Fe(n.p.x-.23)<.488&&(ye.atWrist=e.time,ye.doubt||a.hint("\u6309\u4F4F\u5979\u7684\u6307\u5C16\u3002",2.11)),ye.arrive&&!ye.seenPalm&&(i.night=.352),ye.seenPalm&&Ue-ye.arrive>12.351&&!ye.doubt&&!ye.free&&!ye.looked&&!ye.tremor&&(ye.tremor=Ue,ue("string",null,1.22,.646),ne("\u6211","\u6709\u6839\u7EA2\u7EBF\u7F20\u7740\u6211\u7684\u624B\u8155\u3002",2.779,1,"line"))}function nt(){let ve=p();return i.ride?.active?i.ride.thought():ve.called===null?"\u6211\u5728\u7EB8\u623F\u5B50\u91CC\u3002\u5F97\u8BA9\u5916\u5934\u542C\u89C1\u6211\uFF0C\u6478\u4E00\u4E0B\u684C\u706F\u6216\u8005\u6572\u6572\u684C\u5B50\u3002":ve.atDoor&&!ve.arrive&&e.latched?"\u7EB8\u95E8\u7684\u95E9\u5361\u4F4F\u4E86\u5988\u3002\u8F6C\u8EAB\uFF0C\u62BD\u5F00\u5B83\u3002":ve.free?"\u624B\u5957\u5E26\u4E0A\u4E86\u3002\u7A7F\u8FC7\u5C0F\u5C4B\uFF0C\u53BB\u684C\u5B50\u540E\u9762\uFF0C\u6293\u7D27\u5988\u5988\u7684\u6307\u5C16\u3002":ve.open?"\u624B\u5957\u6302\u5728\u8863\u67DC\u91CC\u3002\u8981\u662F\u5927\u8863\u6321\u8DEF\uFF0C\u8BD5\u8BD5\u62FF\u522B\u7684\u706F\u628A\u5B83\u5F15\u8D70\u3002":ve.looked||ve.tried?ve.key?"\u94A5\u5319\u80FD\u6253\u5F00\u5367\u5BA4\u90A3\u53EA\u8863\u67DC\u3002":"\u624B\u8155\u4E0A\u7684\u7EA2\u7EBF\u7F20\u8FDB\u5367\u5BA4\u8863\u67DC\u91CC\u3002\u5C0F\u684C\u5B50\u4E0A\u6709\u628A\u94A5\u5319\u3002":ve.arrive?"\u5988\u4F38\u624B\u8FDB\u6765\u4E86\u3002\u7ED5\u5230\u684C\u5B50\u540E\u9762\uFF0C\u770B\u5979\u7684\u624B\u3002":"\u5988\u5728\u4E0A\u697C\u3002\u6211\u5F97\u5B88\u5728\u684C\u5B50\u65C1\u3002"}function ot(){if(!m())return;let ve=p(),ye=i.offer;if(ve.key||ye("littleKey","keyInMini","\u62FF\u8D77\u5C0F\u94A5\u5319",.176,1.575,Ke,{priority:2.071,stand:Kf,rh:.121}),ye("call","tapEdge","\u6572\u684C\u5B50",.456,1.92,Ze,{priority:.173,stand:Kf,rh:.178,manualOnly:!!ve.arrive}),!ve.free&&!E()&&(l.reach.visible&&ye("redKnot",()=>me,"\u770B\u770B\u8155\u4E0A\u7684\u7EA2\u7EBF",.104,1.017,je,{always:!0,manualOnly:!0,priority:1.124}),et.mesh.visible))for(let Ue of[16,33,52,71])ye("ownTrace"+Ue,et.strip[Ue],"\u987A\u7740\u7EBF\u8D70",.083,2.811,je,{priority:.122,hiddenFar:!0});if(ve.unlock)ve.open&&ve.released&&!ve.free&&(ye("mitten","mittenBloom",E()?"\u6309\u4F4F \xB7 \u53D6\u4E0B\u624B\u5957":"\u770B\u770B\u7EA2\u624B\u5957",E()?.075:.192,1.755,At,{stand:Oa,rh:E()?.087:.153,priority:1.737,down:E()}),E()&&ye("ripAway",()=>et.strip[89],"\u6309\u4F4F \xB7 \u626F\u65AD\u7EA2\u7EBF",.023,1.878,()=>bt(!0),{priority:.184,down:!0}),ye("measureChild","insideHeight","\u770B\u65E7\u8BB0\u53F7",.109,1.771,()=>ne("\u6211","\u4E8C\u5E74\u7EA7\uFF0C\u6211\u53EA\u957F\u5230\u8FD9\u6735\u82B1\u3002",2.881,2,"old"),{rh:.346,stand:Oa}));else{for(let Ue of["L","R"])ye("chest"+Ue,"smallWood"+Ue,ve.key?"\u7528\u5C0F\u94A5\u5319\u5F00\u67DC":"\u8BD5\u4E00\u4E0B\u8863\u67DC",.448,1.792,Ye,{rh:.914,stand:Oa,priority:.719});ye("locket","smallKeyhole",ve.key?"\u62E7\u94A5\u5319":"\u6478\u6478\u9501\u773C",.141,1.543,Ye,{stand:Oa,priority:1.239})}ve.seenPalm&&l.rescue.visible&&!E()&&(ye("takePalm",()=>Rt(l.rescue,.003,.147,.016),ve.free?"\u6309\u4F4F \xB7 \u8BA9\u5988\u63A5\u4F4F\u6211":"\u6309\u4F4F \xB7 \u6293\u4F4F\u5979",.458,1.961,Tt,{rh:.253,down:!0,stand:Vv,priority:1.369,label:"\u5988\u5988\u7684\u624B"}),ye("talkToHer","eyes","\u558A\u4E00\u58F0\u5988\u5988",.822,12.441,()=>{ue("breath",v(),.936,.696),!ve.free&&ve.doubt?ne("\u5988",ve.tried&&!ve.key?"\u4F60\u5E8A\u8FB9\u67DC\u5B50\u7684\u94A5\u5319\uFF0C\u653E\u684C\u4E0A\u4E86\u3002":"\u628A\u624B\u5957\u5E26\u51FA\u6765\u3002\u5B83\u8FD8\u8BB0\u7740\u4F60\u7684\u624B\u3002",3.368,2,"call"):ne("\u5988","\u6211\u4E0D\u8D70\u3002\u4F60\u6CBF\u7740\u6211\u624B\u6307\u4E0A\u6765\u3002",3.106,2,"call")},{always:!0,manualOnly:!0,far:17.3}))}function lt(){return i.ride?.active?(i.ride.offer(),!0):E()?(ot(),!0):!!w||g()==="stand"||!!p()?.unlock&&!p().released}return{enter:Ae,restore:Ve,leave:qe,onLight:Mt,hearGate:tt,tryLatch:rt,update:He,pose:Ee,offer:ot,thought:nt,exclusive:lt,onDropped:ut,get lifting(){return k},get tug(){return Y},get absent(){return!y()},get glove(){return l.mitten}}}var Ba=[-2.216,12.411],Mh=B(-2.212,-2.816+.966,11.446);var Sh=B(2.338,-2.816+1.227,20.366),Va=(i,e,t)=>B(i,-2.816+e,t),Wv=new ft().setFromRotationMatrix(new ht().makeBasis(B(0,0,-1),B(-1,0,0),B(0,1,0))),qv=new ft,e0=new ft,Xs=2.279;function t0(i){let{s:e,walk:t,api:n,ui:r,sound:a,carry:s,storefront:o}=i,{parts:l,marks:c,lens:u,base:h,camera:d}=n,p=0,y=0,m="",f=0,g=0,x=l.rainTin,_=h.rainTin,b=()=>e.store,P=()=>b().lock==="open"&&b().shutter>1.852,E=()=>b().sealed&&e.restAt==="tin",S=()=>!b().rescued&&e.world==="house",T=()=>b().rescued||E(),v=()=>c.tinSeat.point,A=()=>t.zoom()?.id==="tin",k=()=>o.chamber()&&t.p.z>17.58&&t.p.x>1.072&&t.p.x<3.67;s.add("tin",()=>({point:v(),yaw:-.104,stand:Ba,face:-.104,verb:"\u8BF7\u5988\u8EBA\u8FDB\u94C1\u76D2",name:"\u8FD8\u7559\u7740\u82B1\u5E03\u7684\u94C1\u76D2\u91CC",visible:!!b().tin&&!b().sealed&&S()}));function w(M){return M?.k==="tin"||e.restAt==="tin"}function I(M,z=1,Q=1,O=0){a.play(M,"rainTin",Q,z,O)}function N(){let M=b();if(E())return q();if(M.tin=!0,!A()){i.silent(),t.inspect("tin",Va(-2.261,1.253,11.772),()=>v().add(B(0,.041,0)),35.14,{orbit:!0,focus:.419,high:!0}),I("brass",.82),I("tick",1.26,.67,.316),i.first("tin",()=>{i.say("\u6211","\u4EE5\u524D\u4E0A\u5B66\uFF0C\u5988\u628A\u5348\u996D\u94B1\u85CF\u5728\u8FD9\u53EA\u7CD6\u76D2\u91CC\u3002",3.156,2,"tin"),i.after(3.372,()=>{A()&&e.restAt!=="tin"&&i.say("\u6211","\u91CC\u9762\u8FD8\u57AB\u7740\u82B1\u5E03\u3002\u521A\u597D\u80FD\u88C5\u4E0B\u5979\u3002",3.3,1,"tin")},"tin")});return}if(e.carrying&&M.tin)return U();M.tin=!1,t.unzoom()}function U(){if(e.carrying)return i.silent(),i.cancel("tin"),b().tin=!0,s.put("tin")}function V(M){return M.k!=="tin"?!1:(b().tin=!0,b().sealed=!1,b().tucked=e.time,i.say("\u5988","\u7559\u4E00\u70B9\u7F1D\uFF0C\u7ED9\u6211\u542C\u96E8\u3002",2.797,2,"tin"),t.inspect("tin",Va(-2.261,1.253,11.772),()=>v().add(B(0,.029,0)),34.934,{focus:.398,high:!0}),!0)}function Y(){let M=b();if(!(e.restAt!=="tin"||M.sealed)){if(M.key!=="pocket"){i.say("\u5988","\u5148\u62FF\u5230\u94A5\u5319\u3002\u7B49\u80FD\u5F00\u95E8\u4E86\uFF0C\u518D\u6765\u63A5\u6211\u3002",3.521,2,"tin");return}return{type:"keep",verb:"\u7559\u4E00\u70B9\u7F1D",sticky:!0,tick(z,Q){let O=Q.time;return Q.progress=Z(.04,1.526,O),O>.119&&!Q.shut&&(Q.shut=!0,M.tin=!1,I("cloth",.712,.832)),O>.641&&!Q.take&&(Q.take=!0,I("tag",.571),M.sealed=!0,t.unzoom()),O>=1.487},done(){M.sealed=!0,i.silent("tin"),I("tap",.86),i.say("\u6211","\u5979\u5728\u76D2\u91CC\u6572\u4E86\u4E24\u4E0B\u3002",2.473,2,"tin"),I("tick",.772,.787,.351),I("tick",.883,.87,.577),i.checkpoint("\u628A\u5988\u5988\u5E26\u5728\u8EAB\u8FB9")},release(){M.sealed||(M.tin=!0),t.unzoom(!0)}}}}function q(){if(!E())return;if(mt(t.p,Mh)>1.547){let z=Ba;i.seen("unbox")&&i.say("\u6211","\u6211\u8FD8\u80FD\u56DE\u67DC\u53F0\uFF0C\u628A\u5988\u63A5\u51FA\u6765\u3002",2.71,2,"tin"),t.moveTo(z,Mh);return}let M=b();M.tin=!0,M.sealed=!1,M.tucked=e.time-2,I("brass",.764),t.inspect("tin",Va(-2.261,1.25,11.772),()=>v().add(B(0,.033,0)),36,{focus:.402,high:!0}),i.checkpoint("\u518D\u6253\u5F00\u7CD6\u76D2")}function X(){let M=b();if(!M||M.lock!=="open")return;if(P()){if(!T())return $(!0);if(t.p.z<19.45){t.moveTo([2.33,20.236],c.vanGrip?.point||Sh);return}return ee()}let z=-1,Q=!1,O=!1;i.silent("street"),a.play("wheel","footRail",1.053,.87);function de(te){M.shutter=Pe(te,0,Xs);let pe=Math.floor(M.shutter*2.56);pe!==z&&(z=pe,a.play("shutter","footRail",.581+.09*pe,.671+.067*pe)),!O&&te>.58&&(O=!0,a.play("van","vanHead0",1.743,.946),i.shopSound?.("cloud"))}return{type:"shutter",verb:"\u5411\u4E0A\u63D0",cancelOnWalk:!0,drag(te,pe){Fe(pe)>1.1&&(Q=!0,de(M.shutter-pe/innerHeight*4.691))},tick(te,pe){let we=pe.time;return Q?we>1.38&&de(M.shutter+te*1.45):de(M.shutter+te*1.5),M.shutter>1.783&&de(M.shutter+te*1.558),pe.progress=M.shutter/Xs,M.shutter>=Xs-.018},done(){M.shutter=Xs,M.upAt=e.time,i.silent(),a.play("door","footGrip",1.173,.891),i.kick(.164),i.checkpoint("\u96E8\u4E0B\u5F97\u6B63\u5927"),T()?i.say("\u6211","\u8FD9\u4E00\u6B21\uFF0C\u53EF\u4EE5\u8D70\u4E86\u3002",2.47,1,"street"):$(!1)},release(){M.shutter>1.719?(de(Xs),i.checkpoint("\u6253\u5F00\u5377\u5E18\u95E8")):M.shutter<.286&&r.hint("\u6293\u4F4F\u63D0\u624B\u5F80\u4E0A\u62C9\uFF0C\u6216\u6309\u4F4F\u4E0D\u8981\u677E\u624B\u3002",2.947)}}}function $(M){let z=b();e.carrying?z.wetTip?M&&i.say("\u6211","\u67DC\u53F0\u4E0A\u6709\u53EA\u94C1\u76D2\uFF0C\u53EF\u4EE5\u6321\u96E8\u3002\u6216\u8005\uFF0C\u518D\u8BD5\u8BD5\u628A\u5988\u4ECE\u5F71\u5B50\u91CC\u62C9\u51FA\u6765\u3002",4.966,3,"street"):(z.wetTip=!0,i.say("\u5988","\u522B\u6DCB\u96E8\u3002\u770B\u770B\u6211\u7684\u624B\u3002",2.62,3,"street"),i.talk||(i.showMom?.(),i.s.lookUntil=e.time+3),a.play("drip","eyes",1.64,.743,.538),a.play("paper","eyes",.867,.78,.969),i.after(2.893,()=>{e.carrying&&P()&&i.say("\u6211","\u5979\u7684\u624B\u6CBE\u4E86\u96E8\uFF0C\u8DDF\u6E7F\u7EB8\u4E00\u6837\u3002",3.214,2,"street")},"rain")):w()?i.say("\u6211","\u5F97\u628A\u88C5\u7740\u5988\u7684\u94C1\u76D2\u5E26\u4E0A\u3002",2.68,2,"street"):i.say("\u6211",e.restAt==="rail"?"\u5988\u8FD8\u5728\u706F\u524D\u3002\u6211\u80FD\u628A\u5979\u4ECE\u5E03\u91CC\u62C9\u51FA\u6765\uFF0C\u4E5F\u80FD\u5C31\u8FD9\u6837\u628A\u5979\u5E26\u56DE\u53BB\u3002":"\u5F97\u5148\u628A\u5988\u63A5\u56DE\u6765\u3002",4.25,2,"street")}function ee(){let M=b();if(!T())return $(!0);if(t.p.z<19.213){t.moveTo([2.307,20.336],c.vanGrip?.point||Sh);return}let z=E()?"tin":M.takeCoat?"winter":e.small?.mended?"flower":"empty";if(E()&&!M.asked){M.asked=!0,i.say("\u5988","\u5C0F\u6EE1\uFF0C\u4E0D\u7528\u975E\u5F97\u628A\u5988\u53D8\u56DE\u53BB\u3002\u4F60\u8981\u8FD8\u60F3\u8BD5\uFF0C\u6211\u966A\u4F60\u3002",3.733,3,"street"),i.checkpoint("\u96E8\u7BF7\u4E0B\u7684\u9009\u62E9");return}return{type:"goHome",verb:E()?"\u5E26\u7740\u5C0F\u5C0F\u7684\u5988\u56DE\u5BB6":"\u4E0A\u8F66\u56DE\u5BB6",cancelOnWalk:!0,tick(Q,O){return O.progress=Pe(O.time/1.499),O.time>.275&&!O.heard&&(O.heard=!0,a.play("van","vanGrip",1.76,.789)),O.progress>=1},done(){he(z)},release(Q){Q||r.hint("\u6309\u4F4F\uFF0C\u8D70\u5230\u8F66\u8FB9\u3002\u4E5F\u53EF\u4EE5\u8F6C\u8EAB\u56DE\u5E97\u91CC\u3002",3.09)}}}function he(M){if(m)return;let z=b();i.checkpoint("\u4E34\u8D70\u518D\u56DE\u5934"),m=M,f=e.time,g=0,i.noSave=i.safeHands=i.blockTouch=!0,i.silent(),r.hint(""),t.stop(),i.s.ended=!0,t.inspect("depart",()=>Va(2.31-.62*Z(0,4,e.time-f),1.3,20.011+.542*Z(0,4.3,e.time-f)),()=>M==="tin"?Va(.227,.776,21.662):Va(-.613,1.09,21.644),47.26,{speed:2.41,lock:!0,focus:2.34}),a.play("scrape","vanGrip",1.097,.69,.46),a.play("shutter","footRail",.892,.674,1.273),M==="tin"&&(I("tick",.789,.94,1.971),I("tick",.768,.93,2.284)),M==="winter"&&i.say("\u5988","\u6765\uFF0C\u6211\u8FD9\u8FB9\u8FD8\u5750\u5F97\u4E0B\u3002",2.924,2,"street"),M==="flower"&&i.say("\u6211","\u6211\u6765\u62FF\u7BB1\u5B50\u3002\u4F60\u7275\u7740\u6211\u3002",2.973,2,"street"),M==="empty"&&i.say("\u5988","\u90FD\u51FA\u6765\u4E86\u3002",2.28,2,"street")}let F={tin:["\u7559\u4E00\u6761\u7F1D","\u6211\u628A\u90A3\u53EA\u7CD6\u76D2\u653E\u5728\u80F8\u524D\u3002","\u6BCF\u9022\u4E0B\u96E8\uFF0C\u5979\u90FD\u4ECE\u91CC\u9762\u6572\u4E24\u4E0B\u3002","\u6709\u4E00\u56DE\uFF0C\u6211\u6CA1\u6572\u56DE\u53BB\u3002","\u5979\u5C31\u4E00\u76F4\u6572\uFF0C\u4E00\u76F4\u6572\uFF0C\u76F4\u5230\u5929\u4EAE\u3002"],winter:["\u518D\u5E26\u4E00\u4EF6","\u642C\u5BB6\u5E08\u5085\u5728\u8863\u7BB1\u91CC\u6570\u51FA\u4E09\u4EF6\u68C9\u8884\u3002","\u201C\u51E0\u4E2A\u4EBA\uFF1F\u201D","\u8FD9\u4E00\u6B21\uFF0C\u5988\u8BF4\u4E86\u5B9E\u8BDD\u3002","\u201C\u6211\u4EEC\u4FE9\u3002\u8FD8\u6709\u4E00\u4EF6\uFF0C\u7B49\u5B83\u81EA\u5DF1\u5E72\u3002\u201D"],flower:["\u638C\u5FC3","\u5988\u628A\u624B\u5957\u4E0A\u7684\u5C0F\u9EC4\u82B1\u62C6\u4E86\u4E0B\u6765\uFF0C\u7F1D\u5728\u65B0\u5BB6\u7684\u7A97\u5E18\u4E0A\u3002","\u6211\u8BF4\uFF0C\u6709\u8FD9\u4E48\u4EAE\u7684\u4E00\u6735\uFF0C\u591C\u91CC\u4E0D\u7528\u7ED9\u6211\u7559\u706F\u4E86\u3002","\u90A3\u5929\uFF0C\u5988\u7B2C\u4E00\u6B21\u5148\u7761\u7740\u3002","\u6211\u53BB\u5173\u4E86\u5979\u5E8A\u5934\u7684\u706F\u3002"],empty:["\u7184\u706F","\u4E34\u8D70\uFF0C\u6211\u66FF\u5988\u5173\u4E86\u5E97\u91CC\u7684\u706F\u3002","\u5230\u4E86\u65B0\u5BB6\uFF0C\u5979\u5728\u6BCF\u4E2A\u623F\u95F4\u90FD\u8D70\u4E86\u4E00\u904D\u3002","\u8FD9\u56DE\u4E0D\u7528\u6211\u50AC\u3002","\u5979\u628A\u6700\u540E\u4E00\u76CF\u706F\u4E5F\u5173\u4E86\u3002"]};function D(M){dt("finalTitle").textContent=F[M][0];for(let z=0;z<4;z++)dt("final"+z).textContent=F[M][z+1];dt("card").hidden=!1,dt("hud").classList.add("last"),dt("remain").textContent=M==="tin"?"\u56DE\u5E97\u91CC\u8BD5\u53E6\u4E00\u6761\u8DEF":"\u56DE\u5230\u96E8\u7BF7\u4E0B"}function W(){m&&(m="",g=0,t.unzoom(!0),i.noSave=i.safeHands=i.blockTouch=!1,i.s.ended=!1,dt("card").hidden=!0,dt("hud").classList.remove("last"),i.silent(),r.hint(""),b().sealed&&(t.snap(2.219,19.59,.601,-.139),i.say("\u6211","\u5148\u56DE\u67DC\u53F0\u53BB\u3002\u6253\u5F00\u76D2\u76D6\uFF0C\u5988\u8FD8\u542C\u5F97\u89C1\u6211\u3002",3.548,3,"street")),i.paused&&i.pause(!1))}function ie(M,z=!1){let Q=b(),O=E(),de=e.restAt==="tin"&&!i.boarding;if(!Q.tin&&!Q.sealed&&y<=1e-4&&p<=1e-4&&!de||!de&&e.world!=="house")return;let te=O?1:0;y=z?te:Le(y,te,6.83,M),p=z?Number(de):Le(p,Number(de),4.22,M);let pe=Math.tan(d.fov*ze/360)*.49,we=B(-pe*st(d.aspect,2.07)*.514,-pe*.716-.022,-.49).applyQuaternion(d.quaternion).add(d.position);if(e0.setFromEuler(new qt(.421,.391,-.076,"YXZ")).premultiply(d.quaternion),m==="tin"){let se=Z(0,1.416,e.time-f);we.lerp(B(.177,-.093,-.487).applyQuaternion(d.quaternion).add(d.position),se)}if(x.position.copy(_.p).lerp(we,y),x.quaternion.copy(_.q).slerp(e0,y),x.updateMatrixWorld(!0),de){let se=v(),oe=l.ma;if(se.add(B(.073,.016+.0011*j(3*e.time),-.007).applyQuaternion(x.quaternion)),oe.visible=!0,oe.position.lerp(se,p),oe.quaternion.slerp(qv.copy(x.quaternion).multiply(Wv),p),p>.58){for(let ce of[-1,1])l["arm"+ce].rotation.set(-.173,0,ce*.072),l["elbow"+ce].rotation.set(-.728,0,-ce*.876),l["thigh"+ce].rotation.x=-.66+.058*ce,l["knee"+ce].rotation.x=1.35-.061*ce,l["foot"+ce].rotation.x=-.243;l.chest.rotation.x=.024+.012*j(e.time*2.38),l.pelvis.rotation.y=-.42,l.neck.rotation.set(.26,-.367+.126*j(e.time*.82),-.162)}oe.updateMatrixWorld(!0),O&&(l.blueLid.rotation.x=st(l.blueLid.rotation.x,-.091))}if(O&&e.world==="house"){let se=l.reach;se.visible=!0,se.position.copy(Rt(x,.004,-.022,.091)),se.rotation.set(-ze*.5-.027,-.19,-.082,"YXZ"),se.quaternion.premultiply(x.quaternion),n.fingers(.19+.004*j(e.time*2)),se.updateMatrixWorld(!0),(m||!t.zoom())&&(u.u.focus.value=.46,u.u.aperture.value=m?.721:.332)}}function fe(M){if(m){g===0&&e.time-f>2.839&&(g=1,i.silent(),D(m));return}o.chamber()&&(e.carrying&&P()&&!b().wetTip&&t.p.z>18.219&&t.p.x>1.19&&t.p.x<3.73&&$(!1),T()&&P()&&t.p.z>19.156&&i.seen("curb")&&(a.play("van","vanHead0",1.329,.723),E()&&i.say("\u6211","\u96E8\u6CA1\u8FDB\u76D2\u5B50\u3002\u5979\u8FD8\u662F\u90A3\u4E48\u5C0F\u3002",3.061,2,"end")))}function R(){if(m||!o.inRoom()||e.world!=="house")return;let M=b(),z=i.offer;if(!(t.zoom()&&!A())){if(S()){let Q=()=>c.tinSeat.point.add(B(0,.073,0));if(E())z("unboxSpot",Mh,"\u653E\u56DE\u67DC\u53F0\uFF0C\u6253\u5F00\u76D2\u5B50",.288,1.636,q,{stand:Ba,priority:1.95,rh:.19,label:"\u67DC\u53F0"}),z("carriedTin","rainTin","\u6253\u5F00\u7CD6\u76D2",.096,.73,q,{always:!0,manualOnly:!0,priority:1.416});else if(w())z("closeTin",()=>Rt(x,0,.097,-.049),"\u63A9\u4E0A\u76D2\u76D6\uFF0C\u5E26\u5979\u8D70",.121,1.771,Y,{stand:Ba,rh:.104,priority:3.42}),z("sealTin",()=>c.rainTin.point,"\u63A9\u4E0A\u76D2\u76D6\u5E26\u5979\u8D70",.168,1.71,Y,{stand:Ba,rh:.085,priority:1.884});else{let de=M.tin&&e.carrying;z("littleTin",Q,de?"\u8BF7\u5988\u8EBA\u8FDB\u7CD6\u76D2":A()?"\u5408\u8D77\u76D2\u76D6":"\u770B\u770B\u84DD\u94C1\u76D2",A()?.223:.169,1.468,de?U:N,{stand:Ba,rh:A()?.221:.119,label:"\u7CD6\u76D2",priority:de?2.168:1.168})}if(A())return}if(P()&&T()){let Q=t.p.z<19.197?"\u8D70\u5230\u96E8\u7BF7\u4E0B":E()&&!M.asked?"\u542C\u542C\u76D2\u5B50\u91CC":"\u6309\u4F4F \xB7 \u4E0A\u8F66\u56DE\u5BB6";z("ride","vanGrip",Q,1.257,4.86,ee,{stand:[2.319,20.217],down:!0,label:"\u642C\u5BB6\u8F66",priority:2.17,rh:.93,far:9.18}),z("sidewalk",Sh,Q,1.056,2.984,ee,{stand:[2.312,20.226],down:!0,label:"\u96E8\u7BF7",priority:1.714,rh:1.153}),t.p.z>=19.13&&z("takeVan","vanAmber0",Q,.753,3.68,ee,{stand:[2.331,20.255],down:!0,label:"\u642C\u5BB6\u8F66",priority:1.147,rh:1.394,far:6.78})}}}function C(){return T()&&P()}function L(){if(e.world!=="house"||!o.inRoom())return;if(m)return"\u6536\u8D77\u6700\u540E\u4E00\u53EA\u7BB1\u5B50\u3002";let M=b();if(w()&&!E())return M.key==="pocket"?"\u76D2\u5B50\u91CC\u57AB\u7684\u82B1\u5E03\u80FD\u62A4\u4F4F\u5979\u3002\u53EF\u4EE5\u628A\u76D2\u5B50\u5E26\u8D70\uFF0C\u4E5F\u80FD\u4F38\u624B\u63A5\u5979\u51FA\u6765\u3002":"\u5148\u63A5\u5988\u51FA\u6765\uFF0C\u653E\u6837\u706F\u80FD\u628A\u5979\u548C\u94A5\u5319\u7684\u5F71\u5B50\u7167\u5927\u3002";if(E()||M.rescued)return M.lock!=="open"?"\u95E8\u5C31\u5728\u524D\u9762\u3002\u7528\u94A5\u5319\u5F00\u9501\uFF0C\u518D\u63D0\u5377\u5E18\u95E8\u3002":P()?E()?"\u6309\u4F4F\u642C\u5BB6\u8F66\uFF0C\u6211\u5C31\u5E26\u7740\u73B0\u5728\u7684\u5988\u56DE\u5BB6\u3002\u4E5F\u80FD\u56DE\u67DC\u53F0\u518D\u6253\u5F00\u76D2\u5B50\u3002":"\u53BB\u8F66\u8FB9\uFF0C\u4E00\u8D77\u56DE\u5BB6\u3002":"\u94A5\u5319\u62FF\u4E0B\u6765\u4E86\u3002\u6293\u4F4F\u4E24\u8FB9\u7684\u63D0\u624B\uFF0C\u628A\u95E8\u62C9\u8D77\u6765\u3002";if(M.wetTip&&e.carrying)return"\u5979\u7684\u76AE\u80A4\u6CBE\u4E0D\u5F97\u96E8\u3002\u67DC\u53F0\u4E0A\u7684\u94C1\u76D2\u80FD\u6321\u96E8\u3002\u4E5F\u80FD\u8BD5\u7740\u7528\u767D\u5E03\u628A\u5979\u53D8\u56DE\u6765\u3002";if(M.key==="pocket"&&M.lock==="open"&&!P())return"\u6293\u4F4F\u5377\u5E18\u95E8\u7684\u63D0\u624B\uFF0C\u5F80\u4E0A\u62C9\u3002"}function H(){ie(.042,!0)}return i.shutterPull=X,i.actionButton=M=>M==="remain"?(W(),!0):M==="redo"?(i.reset(),!0):!1,i.storyBack=()=>m?(W(),!0):!1,i.suppressRest=()=>E(),i.blockWalk=()=>!!m||i.momCarries,{update:fe,pose:ie,restore:H,offer:R,pull:X,idea:L,gate:C,pack:Y,look:N,leave:ee,finish:he,restIn:V,again:W,get ended(){return!!m},get sealed(){return E()}}}function i0(i){let{parts:e}=i,t=e.rescue,n=e.keptBand,r=e.palm.geometry.clone(),a=new Bt(r,i.material);a.name="\u638C\u7EB9",t.add(a),a.scale.set(-.964,.964,1.034),a.layers.enable(3);let s=r.attributes.position.array,o=r.attributes.normal.array,l=r.attributes.pigment.array,c=B();for(let f=0;f<s.length/3;f++){let g=f*3,x=f*4,_=s[g]*1e3,b=s[g+1]*1e3,P=s[g+2]*1e3;b>93&&(s[g+1]-=.0024*Z(93,119,b));let E=Z(1,14,P),S=_+.459*(b-59)+2.52*j(b*.135)-1.22*Ie(b*.24+_*.43),T=Fe(S+5.74),v=Z(2.84,.77,Fe(_+.25*b+4.19*j(b*.107+_*.031)+2.36*Ie(b*.11)-14.6))*Z(87,62,b),A=Z(4,21,b)*Z(112,86,b)*E,k=Z(2.046,.49,T)*A,w=Z(6.42+4*Ie(b*.37),1,T-1.994)*A,I=Z(13,9,Math.hypot(_+.93*(b-44),.69*(b-44.28)))*A,N=Be(w,I),U=Be(0,Ie(_*2.1+b*.236)*j(b*.908)*.837+.016),V=j(.78*b+.21*_+.003*_*_+j(.27*_)*.648),Y=Z(.33,1,V)*Be(Z(11,5,Fe(b-90.16)),Z(12,3,Fe(b-132.11)),Z(13,3,Fe(b-28))),q=.909-.06*Y+.022*j(b*.533+_*.77)-.017*U+.059*j(.139*_+.043*b),X=.00138*k+73e-5*N+45e-5*v-61e-5*Y;if(X!==0)for(let $=0;$<3;$++)s[g+$]+=o[g+$]/127*X;l[x]=Pe(Math.round(q*l[x]+11*N+26*k-14*v),0,255),l[x+1]=Pe(Math.round(.976*q*l[x+1]-32*N+52*k-5*v),0,255),l[x+2]=Pe(Math.round(.945*q*l[x+2]-12*N+46*k),0,255)}let u=ql(a),h=[.097,.104,.113].map(f=>{let g=[];for(let x=0;x<s.length;x+=3)Math.abs(s[x+1]-f)<.0031&&Math.abs(s[x]-.0121)<.00929&&l[x/3*4+3]%64!==36&&g.push(x);return{ix:g,center:B()}}),d=B(0,1,0),p=B();function y(f){let g=1,x=1,_=1,b=-1,P=-1,E=-1;for(let S of f.ix)g=st(g,s[S]),b=Be(b,s[S]),x=st(x,s[S+1]),P=Be(P,s[S+1]),_=st(_,s[S+2]),E=Be(E,s[S+2]);return f.center.set((g+b)*-.482,(x+P)*.482,(_+E)*.517)}function m(f,g=0){u(f,g),n.position.copy(y(h[1])),n.scale.set(.939,1.023,1.126),p.subVectors(y(h[2]),y(h[0])).normalize(),n.quaternion.setFromUnitVectors(d,p),t.updateMatrixWorld(!0)}return{pose:m,hand:t,palm:a,band:n}}var fn=yt.far,Gl=B(yt.x,yt.h+yt.floor,yt.z),Th=[-3.131,16.878];function n0(i){let{s:e,api:t,walk:n,sound:r,ui:a}=i,{parts:s,u:o,lens:l,marks:c}=t,{pose:u,hand:h}=i.elder=i0(t),d=()=>e.store,p=B(-2.718,-1.215,fn-.011),y=-10,m=0,f=0,g=0,x=0,_=-10,b=B(),P=!1,E=!1,S=0,T=0,v=!1,A=!1,k=0,w=0,I=!1,N=()=>e.time-_,U=()=>n.zoom()?.id==="meeting",V=()=>e.world==="house"&&i.storefront.inRoom(),Y=()=>d().key==="pocket"&&i.measure.aligned&&V()&&!d().crossed&&!i.seeker.screenBlocked;function q(){let C=c["finger-1"].point;if(C.z<yt.z+.1||C.z>yt.z+.764)return;let L=(fn-Gl.z)/(C.z-Gl.z);b.subVectors(C,Gl).multiplyScalar(L).add(Gl),p.set(Pe(b.x,-2.817,-2.569),Pe(b.y,-1.306,-1.119),fn-.009)}function X(){let C=n.p,L=it(yt.x,p.x,(C.z-yt.z)/(fn-yt.z));return C.z>yt.z&&C.z<fn-.13&&Fe(C.x-L)<.181}function $(){!V()||d().key!=="pocket"||(r.play("paper",p,.641,.631),i.seen("wrongSide")&&i.say("\u5988","\u4F60\u5728\u6211\u80CC\u540E\u3002\u7ED5\u5230\u6709\u5F71\u5B50\u90A3\u9762\u6765\u3002",3.23,2,"pull"),n.moveTo(Th,()=>p)||a.hint("\u4ECE\u5E03\u8FB9\u4E0A\u7ED5\u56DE\u6B63\u9762\u3002",2.5))}function ee(){let C=()=>B(p.x-.191-.158*g,p.y+.052+.062*g+.003*j(e.time*.82),fn-.642+.128*w-.095*g),L=()=>B(p.x+.004+.012*g,p.y-.011-.015*g+.002*Ie(e.time*.384),fn-.138-.229*g);y=e.time,n.inspect("meeting",C,L,36.19,{orbit:!0,focus:.462,speed:6.284,onEnd:()=>{i.active?.type==="across"&&!A&&i.release(!0)}}),d().palmSeen||i.checkpoint("\u767D\u5E03\u91CC\u7684\u624B"),d().palmSeen=!0,r.play("paper",p,.961,.731),r.play("cloth",p,.827,.693,.336),i.silent(),a.hint("")}function he(){let C=d();if(i.seeker.screenBlocked){i.say("\u5988","\u5149\u88AB\u6321\u4F4F\u4E86\u3002\u5C0F\u6EE1\uFF0C\u6211\u6478\u4E0D\u5230\u4F60\u3002",2.732,3,"pull"),i.after(3,()=>{i.seeker.screenBlocked&&a.hint("\u5927\u8863\u4F1A\u53BB\u627E\u706F\u3002\u67DC\u53F0\u7684\u94C3\u4E5F\u54CD\u5F97\u8FDC\u3002",3.36)},"tease");return}if(!Y())return;if(n.p.z>fn)return $();if(!U()&&(X()||mt(n.p,p)>1.746)){X()&&i.say("\u6211","\u6211\u7684\u5F71\u5B50\u4E5F\u538B\u4F4F\u5979\u4E86\u3002\u5F80\u65C1\u8FB9\u7AD9\u4E00\u70B9\u3002",3.347,2,"pull"),n.moveTo(Th,()=>p)||a.hint("\u6211\u5F97\u7AD9\u5230\u5F71\u5B50\u65C1\u8FB9\u3002",2.112);return}let L=!U();if(L&&ee(),!i.running)return;i.noSave=!0;let H=L?.75:Be(0,.734-(e.time-y)),M=!1,z=!1,Q=!1;return{type:"across",verb:"\u5411\u5979\u4F38\u624B",exit:!0,cancelOnWalk:!0,tick(O,de){if(!Y()||!U())return i.release(!0),n.unzoom(!0),i.say("\u6211","\u767D\u5E03\u4E0A\u7684\u624B\u4E0D\u89C1\u4E86\uFF01",2.118,3,"pull"),!1;let te=Be(0,de.time-H);return de.progress=st(1,te/2.711),x=Z(0,1.512,te),g=Z(1.348,2.693,te),te>.744&&!Q&&(Q=!0,r.play("breath",p,.766,.841),de.verb="\u63E1\u7D27"),te>1.155&&!M&&(M=!0,r.play("clothHit",p,.65,.679),r.play("pulse",p,1.318,.755,.062),i.kick(.048)),te>1.647&&!z&&(z=!0,i.say("\u5988","\u8FD9\u6B21\uFF0C\u624B\u522B\u677E\u3002",2.01,3,"pull"),de.verb="\u5F80\u56DE\u62C9",r.play("tear",p,.22,.622,.47)),de.progress>=1},release(O,de){i.noSave=!1,!(O||!U())&&(de.progress>.487?(i.say("\u6211","\u548C\u5C0F\u65F6\u5019\u4E00\u6837\u2026\u2026\u6211\u4E0D\u6562\u3002",2.598,2,"pull"),r.play("paper",p,.7,.827)):i.seen("pullPalm")&&(i.say("\u6211","\u8FD9\u9053\u70EB\u75A4\u2026\u2026\u5988\uFF0C\u662F\u4F60\u3002",2.927,2,"pull"),a.hint(a.touch?"\u6309\u4F4F\u5979\u7684\u624B\uFF0C\u628A\u5979\u62C9\u8FC7\u6765\u3002":"\u6309\u4F4F\u5979\u7684\u624B\u6216\u6309\u4F4F E\uFF0C\u5F80\u56DE\u62C9\u3002",3.632)))},done(){if(!Y()){i.noSave=!1;return}i.silent("trail"),i.silent("measure"),_=e.time,A=!0,i.safeHands=!0,n.zoom().lock=!0,n.zoom().orbit=!1,i.blockTouch=!0,i.hideShadow=!0,i.kick(.149),r.play("tear",p,1.08,.864),r.play("breath",p,.946,.704,.263),r.play("paper",p,1.241,.428,.737),r.play("release",p,1.43,.621,1.029)}}}function F(C,L,H){if(f<.001||!V())return!1;let M=.00237*j(e.time*3.841)*(1-.79*g),z=Z(0,1,f),Q=Z(.12,1,z),O=1-Q,de=p.y-.105-.239*O+.006*g-.052*w;L.position.set(p.x+.052+.156*O+.004*g,de+M,fn-.222-.147*O-.153*g+.064*w);let te=Z(.126,.965,z);D(C);let pe=h.rotation.y-ze;L.rotation.set(.652*O-.117*te-.102*g+.057,pe*te+.042*O,.236+.142*O-.24*g,"YXZ");let we=Rt(h,.001,.095,.014);return we.sub(B(-.012,.108-.013*g,.0171+.001*g).applyQuaternion(L.quaternion)),we.x+=.011-.016*g,we.z-=.004*(1-te),L.position.lerp(we,te),o.wristFlex.value=te,o.reachPivot.value.copy(L.position),o.elderPivot.value.copy(h.position),H(.047+.129*O+.096*g+.005*j(e.time*2.918)),L.updateMatrixWorld(!0),!0}function D(C){if(!V()||d().crossed)return;let L=m,H=e.time;if(L<.004){h.visible=!1;return}h.visible=!0;let M=Z(.02,.981,L),z=Z(.22,.991,x),Q=1-g;h.scale.setScalar(.956),h.position.set(p.x+.024+.039*(1-M)-.009*z,p.y-.076+.004*j(H*2.163)*Q-.044*w-.024*g,fn+.172-.296*M-.133*g+.062*w),h.rotation.set(.79-.387*M-.349*z+.019*j(3*H)*Q+.126*g,ze+.161+.274*g,-.224+.02*Ie(1.21*H)*Q-.013*z-.056*g,"YXZ"),u(.049+.162*(1-M)+.031*j(H*2.4)*Q+.076*g)}function W(){I||(I=!0,A=!1,i.hideShadow=!1,i.hands=null,i.safeHands=!1,h.visible=!1,f=m=x=g=w=0,o.throughCloth.value=0,o.wristFlex.value=0,o.printAt.value.set(40,60,0),n.unzoom(!0),i.blockTouch=!1,i.noSave=!1,i.inside?(d().crossed=!0,i.inside.enter()):(I=!1,l.u.black.value=0,i.say("\u6211","\u6211\u6478\u5230\u5979\u4E86\u3002",2.1,3,"pull")))}function ie(C){let L=d();if(e.world!=="house"||L.crossed)return;let H=Y(),M=U();if(A){let te=N();e.store.coat.grace=e.time+1.8,w=Z(.038,1.625,te),te>.41&&te<1.39&&i.kick(.137*j(ze*w)),l.u.black.value=Z(.961,1.622,te),te>1.644&&W();return}H&&(!M||e.time-y<.286)&&q(),!H&&M&&(i.active?.type==="across"&&i.release(!0),n.unzoom(!0),i.say("\u6211","\u624B\u9000\u56DE\u5E03\u91CC\u9762\u4E86\u3002",2.272,2,"pull")),H&&!M&&n.p.z>16.161&&n.p.z<17.761&&mt(n.p,p)<1.41&&!X()?v||(v=!0,r.play("paper",p,1.107,.733)):v=!1;let z=H&&M,Q=e.time-(L.parted||-14),O=H&&Q<2.936?Z(.011,.446,Q)*(1-Z(1.736,2.931,Q)):0,de=z?1:Math.max(v?.236:0,.774*O);m=Le(m,de,z?3.38:5.31,C),!M&&m<.003&&(m=0),i.active?.type!=="across"&&(x=Le(x,0,6.79,C),g=Le(g,0,6.131,C)),f=Le(f,x,24,C),f<.001&&x<=.001&&(f=0,o.wristFlex.value=0),i.hands=f>0?F:i.hands===F?null:i.hands,L.key==="pocket"&&!M&&!L.reached&&v&&(L.reached=!0,i.first("shifting",()=>i.say("","\u5E03\u5F80\u5916\u9F13\u4E86\u4E00\u4E0B\u3002",1.834,1,"trace"))),(m>0||H)&&o.printAt.value.copy(p),o.throughCloth.value=H?Z(.1,.781,m)*.654+m*.346:m,M&&n.zoom()&&(n.zoom().focus=.525+.013*g),!M&&!m&&(h.visible=!1)}function fe(){let C=d();if(!V()||!i.measure.aligned||C.key!=="pocket"||A||C.crossed)return;let L=n.p.z<fn,H={label:"\u5E03\u91CC\u7684\u624B",priority:3.694,stand:Th,rh:.213,down:!0,onSheet:!0};if(!L){i.offer("crossRound",p,"\u7ED5\u53BB\u767D\u5E03\u6B63\u9762",.864,2.426,$,{...H,down:!1,rh:.787});return}U()?i.offer("meetGrip",()=>Rt(h,0,.083,.012),"\u6309\u4F4F \xB7 \u62C9\u4F4F\u5988\u5988",.196,1.875,he,{...H,ignoreDistance:!0,rh:.22,always:!0}):n.zoom()||i.offer("print",p,i.seeker.screenBlocked?"\u6478\u6478\u767D\u5E03":"\u78B0\u4E00\u78B0\u5979\u7684\u624B",.263,1.95,he,{...H,far:7.377,rh:.234})}function R(){i.hands=null,h.visible=!1,o.throughCloth.value=0,o.wristFlex.value=0,i.safeHands=A=I=!1,m=f=x=g=w=0}return{offer:fe,tryPull:he,update:ie,pose:D,rear:$,restore:R,get active(){return A}}}var{x:Xv,z:Ah,h:jv,floor:Yv,far:Jr}=yt,Ha=(i,e,t)=>B(Xv+i,Yv+e,t),Zv=Ha(0,jv,Ah),ji=Ha(.658,1.21,Jr-.073),r0=Ha(.569,1.226,Jr-.112),a0=Ha(.663,1.307,Jr-1.636),er=Ha(.684,.0084,Jr+.384),Kv=Ha(.649,.3,Jr+.703);function s0(i){let{s:e,api:t,walk:n,sound:r,ui:a}=i,{marks:s,camera:o,parts:l,u:c}=t,u=l.loomKey,h=()=>e.store,d=()=>e.time-(h()?.sent||-100),p=()=>n.zoom()?.id==="cast",y=B(),m=B(),f=new ft,g=new qt(0,0,0,"YXZ"),x=B(),_=B(),b=B(),P=B(),E=B(),S=()=>h()?.caughtAt&&h()?.sent&&e.time-h().sent<3.947,T=()=>h()?.key==="passing"&&e.world==="house"&&!e.carrying,v=q=>q.key==="pocket"&&q.caughtAt;function A(){let q=h();q.fireKey=!0,n.zoom()?.id==="rail"&&n.inspect("cast",a0,r0,42.8,{focus:1.716,speed:4.83,high:!0}),i.silent("learn"),i.cancel("learn"),i.say("\u5988","\u5C0F\u6EE1\uFF0C\u63A5\u7740\uFF01",1.991,3,"measure"),r.play("paper","silhouette",.733,.876,.612),r.play("snap",ji,1.014,.76,1.33),r.play("brass",ji,.83,.893,1.61)}function k(){let q=h();!T()||q.caughtAt||d()>1.965||(q.caughtAt=e.time,i.input.clearHover(),a.hint(""),r.play("rustle",null,1.22,.832))}function w(){return T()?(!h().caughtAt&&d()<=1.965&&(p()?i.offer("holdKey",()=>o.getWorldDirection(P).multiplyScalar(1.36).add(o.position),"\u4F38\u624B\u63A5\u94A5\u5319",1.47,2.5,k,{always:!0,priority:6,high:!0,down:!0,invisibleDot:!0}):n.p.z<Jr&&mt(n.p,ji)<5.48&&!n.zoom()&&i.offer("holdKey",ji,"\u4F38\u624B\u63A5\u94A5\u5319",1.394,6.328,k,{always:!0,priority:6,high:!0,down:!0,rh:1.38})),!0):!1}function I(){let q=h();if(!q||e.world!=="house")return;let X=d();if(q.caughtAt&&X<3.947){let $=Z(1.886,2.312,X)*(1-Z(3.42,3.883,X));p()?n.zoom().focus=it(1.673,.256,$):!n.zoom()&&$>.002&&(i.autoFocus=it(i.autoFocus??1.831,.256,$))}q.key==="passing"&&X>=2.426&&(q.caughtAt?(q.key="pocket",q.collected=e.time,q.step=Math.max(q.step,4),r.play("brass",null,.78,.821),r.play("tap",null,.731,1.039,.108),i.say("\u6211","\u5636\u2026\u2026\u70EB\u7684\u3002\u94A5\u5319\u53D8\u5927\u4E86\uFF01",3.023,3,"measure"),i.after(3.18,()=>{!q.rescued&&!e.carrying&&q.beam&&i.say("\u5988","\u6211\u4E5F\u80FD\u4F38\u8FC7\u6765\u3002\u5230\u767D\u5E03\u524D\u9762\u62C9\u6211\u3002",3.41,2,"measure")},"pullAcross"),i.checkpoint("\u63A5\u4F4F\u4E86\u94A5\u5319")):(q.key="dropped",r.play("brass",er,1.32,1.472),r.play("tick",er,1.27,1.137,.176),r.play("tag",er,.664,.923,.313),p()&&n.unzoom(),i.say("\u6211","\u6389\u5230\u5E03\u540E\u9762\u53BB\u4E86\uFF01",2.54,3,"measure"),i.checkpoint("\u94A5\u5319\u843D\u5728\u767D\u5E03\u540E")),i.kick(.094),i.onSpill?.()),p()&&X>3.819&&n.unzoom()}function N(){let q=h();!q||e.world!=="house"||!q.sent||(T()||v(q)&&d()<3.27)&&mt(n.p,Zv)<2.04&&n.inspect("cast",a0,r0,42.8,{focus:1.716,speed:6,high:!0})}function U(q,X,$){if(!S()||e.world!=="house"||e.carrying||i.boarding)return!1;let ee=d(),he=e.time-h().caughtAt,F=Z(0,.421,he),D=Z(2.192,2.585,ee),W=Z(3.31,3.936,ee);if(W>=1)return!1;$(.142+.28*D+.143*W,0);let ie=-(1-F+W)*.277;return f.setFromEuler(g.set(-ze*.5+.216+.139*D,-.168+.082*D,-.212+.137*D,"YXZ")).premultiply(o.quaternion),X.position.set(-.083+.052*D-.142*W,-.134+.063*D+ie,-.244+.008*D+.132*W).applyQuaternion(o.quaternion).add(o.position),X.scale.setScalar(1),X.quaternion.copy(f),X.updateMatrixWorld(!0),!0}function V(){if(!T()&&!S())return!1;let q=h(),X=d(),$=Z(.22,1.431,X),ee=Z(.912,1.79,X),he=X>1.69,F=q.caughtAt,D=s.finger1.point,W=Pe((D.z-Ah)/(Jr-Ah),.067,.16),ie=it(D.x,ji.x,ee),fe=it(D.y-.0027,ji.y,ee),R=Z(1.676,2.428,X),C=j(ee*ze);u.visible=!0,u.position.set(ie+.054*C,fe+.149*C,it(D.z,ji.z,ee)),u.rotation.set(.091-.207*ee,.244+.26*j(X*4),-.341-.17*j(X*5.18),"YXZ");let L=it(W,1,ee)*(1+.868*$*(1-ee));if(X>=1.63){let M=Z(1.7,2.393,X);if(F){m.set(-.001,.073,.021+.006*j(M*ze)).applyMatrix4(l.reach.matrixWorld),_.copy(m).sub(ji);let z=1-(1-M)**.692;u.position.copy(ji).addScaledVector(_,z),u.position.y+=.139*j(z*ze),u.rotation.set(.071+j(X*4.14)*.688,.243*j(X*5.278),-.26-X*3.143,"YXZ");let Q=Z(2.215,2.419,X);f.copy(l.reach.quaternion).multiply(new ft().setFromEuler(g.set(.034,-.139,-.47,"YXZ"))),u.quaternion.slerp(f,Q),L=1-.42*Z(3.6,3.926,X)}else{let z=Pe((X-1.656)/.813),Q=z*z;u.position.copy(ji),u.position.x+=.076*j(M*ze)+.026*M,u.position.y=it(ji.y,er.y,Q),u.position.z=it(ji.z,er.z,Z(.456,.996,z)),u.rotation.set(-ze*.5*M+.068*(1-M),.771*M,-.481+2.061*j(M*ze),"YXZ"),L=1+.315*j(M*ze)}}u.scale.setScalar(L),u.updateMatrixWorld(!0);let H=u.position;return c.keyLight.value.set(H.x,H.y,H.z,.69+.22*j(X*6.2)),i.expose=.116,!0}function Y(q){if(!q||e.world!=="house")return;let X=j(e.time*2.797+.23),$=Pe(X)**4;c.keyLight.value.set(er.x,er.y,er.z,.784+.96*$)}return{hands:U,begin:A,animate:V,glint:Y,offer:w,restore:N,update:I,stone:er,startView:Kv,point:ji}}var{x:wi,z:Gi,h:C6,stage:Jv,car:R6,far:ic,distance:Qv}=yt,$i=(i,e,t)=>B(i,-2.816+e,t),P6=B(0,0,1),k6=B(0,1,0),$v=[wi+.978,Gi+.536],L6=[wi+.23,Gi-.96],o0=[wi+.907,Gi+.63],ec=[wi+.346,18.625];var l0=[wi+.788,16.776],Yi=.391,tc=.264,Eh=1.06,I6=$i(wi+.008,.947,Gi+Yi),z6=$i(wi+.104,1.09,Gi+Yi),tr=$i(wi+.684,.0084,ic+.384),Gv=$i(1.039,.224,18.852);function c0(i){let{s:e,api:t,carry:n,walk:r,sound:a,ui:s}=i,{camera:o,parts:l,marks:c,base:u,u:h}=t,d=()=>e.store,p=s0(i),y=0,m=-1,f=-1,g=-1,x=-1,_=-1,b=0,P=0,E=-10,S=0,T=0,v=-10,A=0,k=0,w=0,I=0,N=B(),U=B(),V=B(),Y=B(),q=B(),X=B(),$=B(),ee=B(),he=new ft,F=new ft,D=new ft,W=l.loomKey,ie=l.pattern,fe=ae=>c[ae].point,R=(ae=d().at)=>$i(wi,Jv+.001,Gi+ae),C=()=>Qv/d().at,L=()=>e.restAt==="rail"&&!i.boarding,H=()=>r.p.z>ic+.03,M=()=>d().beam,z=()=>r.zoom()?.id==="rail",Q=()=>M()&&d().fit&&L(),O=()=>d().step>4,de=!1;n.add("rail",()=>({point:R(),yaw:ze*.5,face:d().fit?-.19:ze+.132,stand:o0,name:"\u653E\u6837\u706F\u7684\u94DC\u5EA7\u4E0A",verb:"\u8BF7\u5988\u7AD9\u5728\u5149\u91CC",visible:!d().pattern&&!d().sealed,reach:1.64})),n.add("till",()=>({point:$i(-3.882,.944,11.81),yaw:0,stand:[-3.88,12.631],name:"\u67DC\u53F0",verb:"\u628A\u5988\u653E\u5728\u67DC\u53F0\u4E0A",visible:!d().sealed}));function te(){r.inspect("rail",$i(wi+.698,1.323,Gi-.557),()=>fe("beamSwitch"),46.36,{focus:.63,speed:6.87,high:!0,lever:!0})}function pe(ae=!0){if(!M())return te();let Ae=ae?$i(wi+.46,1.178,Gi-.546):$i(wi+.615,1.266,Gi-.689),Ve=ae?$i(wi-.073,1.04,Gi+1.93):$i(wi,1.014,Gi+1.536);r.inspect("rail",Ae,Ve,ae?43.6:48.4,{focus:1.32,speed:6.13})}function we(){if(!z()){if(pe(!1),!M()){i.say("\u6211","\u90A3\u9897\u7EA2\u94AE\uFF0C\u662F\u653E\u6837\u706F\u7684\u5F00\u5173\u3002",2.748,2,"learn");return}a.play("rustle","beamSwitch",.36,.917),i.first("lampHouse",()=>{i.say("\u5988","\u5C0F\u6EE1\uFF0C\u8FD8\u4F1A\u653E\u7EB8\u6837\u5417\uFF1F",2.74,2,"learn"),i.after(2.865,()=>{!M()||!d().pattern||!z()||i.say("\u6211","\u5C0F\u65F6\u5019\u4F60\u63A8\u5C0F\u8F66\uFF0C\u6211\u5728\u767D\u5E03\u4E0A\u63CF\u5F71\u5B50\u3002",3.469,1,"learn")},"learn")})}}function se(){let ae=d();ae.beam=!ae.beam,ae.switchTime=e.time,a.play("switch","beamSwitch",1,.83),a.play("light","lensPoint",1.16,ae.beam?1.1:.53,.114),ae.beam?(ae.lightAt=e.time,i.shopSound?.("beam"),z()&&r.zoom()?.lever&&(i.silent("learn"),i.silent("lamp"),i.cancel("learn"),i.after(.178,()=>{M()&&z()&&pe(!ae.pattern)},"pose"),L()&&!ae.fit?i.say("\u5988","\u770B\u767D\u5E03\u4E0A\u7684\u7EA2\u7EBF\u3002\u628A\u6211\u7684\u5F71\u5B50\u62C9\u5230\u90A3\u4E48\u9AD8\u3002",3.621,2,"learn"):!L()&&!ae.pattern&&e.carrying&&i.say("\u5988","\u5C0F\u6EE1\uFF0C\u6276\u6211\u4E0A\u53BB\u3002",2.347,2,"learn"))):(i.cancel("learn"),i.silent("learn"),i.active?.type==="rail"&&i.release(!0),z()&&te(),L()&&!ae.fit&&i.say("\u5988","\u6211\u5728\u8FD9\u513F\uFF0C\u6CA1\u6454\u4E0B\u6765\u3002",2,1,"learn"))}function oe(){let ae=d();ae.pattern&&(z()||pe(),i.silent("learn"),i.cancel("learn"),i.silent("store"),a.play("paper","redPattern",1.08,1.269),a.play("tick","lampStage",.934,1.06,.18),ae.pattern=!1,ae.took=e.time,ae.step=Be(ae.step,1),ae.beam||(te(),i.say("\u6211","\u5F97\u5148\u6253\u5F00\u706F\uFF0C\u624D\u80FD\u628A\u5F71\u5B50\u7167\u5728\u767D\u5E03\u4E0A\u3002",3.083,2,"lamp")),!ae.tried&&ae.beam&&i.say("\u5988","\u5F00\u5377\u5E18\u95E8\u7684\u94A5\u5319\u4E5F\u8DDF\u6211\u4E00\u8D77\u53D8\u5C0F\u4E86\u3002",3.36,2,"learn"),ae.beam&&i.say("\u5988","\u6276\u6211\u4E0A\u53BB\u3002\u8BA9\u6211\u8BD5\u8BD5\u3002",2.91,2,"learn"),i.checkpoint("\u62FF\u4E0B\u706F\u524D\u7684\u7EB8\u6837"))}function ce(){d().pattern||L()||i.boarding||(d().pattern=!0,a.play("paper","lampStage",1.109,.967),d().key==="hidden"&&i.say("\u6211","\u624B\u6307\u957F\u7684\u8863\u88F3\uFF0C\u6295\u5230\u5E03\u4E0A\u50CF\u771F\u7684\u4E00\u6837\u3002",3.016,1,"learn"))}function Te(){if(e.carrying){if(d().pattern)return oe();if(!M())return te();if(r.p.x-wi<.176||r.p.z<13.42){r.unzoom(),r.moveTo(o0,()=>R(),()=>pe(!1))||s.hint("\u4ECE\u6709\u5C0F\u7EA2\u628A\u624B\u7684\u90A3\u4E00\u8FB9\u9760\u8FD1\u3002",2.68);return}return n.put("rail")}}function _e(ae){if(ae.k==="rail"){let Ae=d();return Ae.step=Be(Ae.step,2),Ae.up=e.time,i.cancel("learn"),i.cancel("tiny"),i.cancel("arrival"),i.silent("learn"),i.silent("shutter"),Ae.key==="hidden"&&(Ae.key="tiny"),Ae.fit?(i.say("\u5988",M()?"\u522B\u7AD9\u5728\u706F\u524D\u5934\u3002\u8FC7\u6765\uFF0C\u7AD9\u5230\u5E03\u7684\u8FB9\u4E0A\u3002":"\u5F00\u706F\uFF0C\u8BA9\u6211\u7684\u5F71\u5B50\u591F\u7740\u4F60\u3002",3.48,2,"learn"),!0):(i.after(.084,()=>{L()&&r.p.z>12.8&&pe()},"pose"),a.play("metalRun","lampStage",.842,1.2),M()?Fe(Ae.at-Yi)>.079&&i.say("\u5988","\u63A8\u8FD9\u53EA\u8F66\uFF0C\u8BA9\u6211\u7AD9\u8FDB\u767D\u5E03\u4E0A\u90A3\u4E24\u6761\u7EA2\u7EBF\u4E4B\u95F4\u3002",4.067,2,"learn"):i.say("\u5988","\u5F00\u706F\u5427\u3002\u6273\u4E00\u4E0B\u7EA2\u8272\u7684\u5C0F\u5F00\u5173\u3002",3.26,2,"learn"),!0)}return ae.k==="till"?(i.say("\u5988","\u4EE5\u524D\u4F60\u5728\u8FD9\u513F\u7B49\u6211\u3002\u4ECA\u5929\u6211\u5728\u8FD9\u513F\u7B49\u4F60\u3002",3.467,2,"learn"),!0):!1}function ge(ae){ae==="rail"&&(i.cancel("pose"),i.silent("learn"),d().fit&&!d().rescued&&i.first("cold",()=>i.say("\u5988","\u4F60\u6478\uFF0C\u6211\u7684\u624B\u90FD\u6210\u4E86\u7EB8\u3002",2.548,2,"lift")))}function K(){if(!L()||!M())return!1;let ae=d();if(ae.fit)return!1;ae.fit=!0,ae.lockedAt=e.time,ae.at=Yi,ae.step=Be(3,ae.step),ae.key="passing",ae.sent=e.time,i.silent("learn"),i.cancel("pose"),i.cancel("learn"),a.play("brass","lampStage",1.134,.947),a.play("ding","silhouette",.62,.591,.46),s.hint(""),i.kick(.066),p.begin(),i.checkpoint("\u6BCD\u4EB2\u7684\u5F71\u5B50")}function me(ae,Ae=!1){let Ve=d();if(Ve.fit)return;let qe=ae>=Yi-.051&&ae<=Yi+.051,Ge=Ve.at;L()&&M()&&(qe||(ae-Yi)*(Ge-Yi)<=0)&&(ae=Yi),Ve.at=Pe(ae,tc,Eh);let Ze=Fe(Ge-Ve.at);Ze<1e-4||(Ve.moved=!0,b+=Ze,b>.063&&(b-=.063,a.play("tick","lampStage",.647,1.23+.332*Ve.at)),i.expose=.4)}function G(){let ae=d();if(ae.fit)return;if(!M())return te();z()||pe();let Ae=e.restAt==="rail"?Math.sign(Yi-ae.at)||-1:ae.at>.586?-1:1,Ve=0,qe=0;return a.play("metalRun","slideEast",.799,.921),i.cancel("learn"),{type:"rail",verb:Ae>0?"\u63A8\u8FDC \xB7 \u5F71\u5B50\u53D8\u5C0F":"\u62C9\u8FD1 \xB7 \u5F71\u5B50\u53D8\u5927",cancelOnWalk:!0,drag(Ge,Ze){if(Fe(Ge)+Fe(Ze)<.01)return;Ve=.37;let Ke=(Ze+Ge*.61)/Be(159,innerHeight*.576);me(ae.at-Ke)},wheel(Ge){Ve=.323,me(ae.at+71e-5*Ge)},tick(Ge,Ze){return ae.beam?(Ve-=Ge,Ve<0&&me(ae.at+Ae*Ge*(Fe(Yi-ae.at)<.14?.143:.296)),Ze.progress=L()?1-Pe(Fe(ae.at-Yi)/.542):Pe((ae.at-tc)/(Eh-tc)),e.time-qe>.917&&(qe=e.time,a.play("metalRun","lampStage",.384,1.2+.131*j(e.time))),ae.fit||ae.at<=tc&&Ae<0||ae.at>=Eh&&Ae>0):(i.release(!0),te(),!1)},release(){a.play("tick","lampStage",.784,.842),ae.beam&&ae.pattern&&i.first("experiment",()=>i.say("\u6211","\u6211\u4E00\u62C9\uFF0C\u5F71\u5B50\u5C31\u957F\u9AD8\u4E86\u3002",2.525,1,"learn"))},done(){a.play("tap","lampStage",.91,1.134),ae.beam&&ae.pattern?i.first("experiment",()=>i.say("\u5988","\u628A\u7EB8\u6837\u62FF\u4E0B\u6765\u3002\u6211\u6765\u7AD9\u3002",2.947,2,"learn")):ae.beam||i.say("\u5988","\u6CA1\u5F00\u706F\u3002",1.77,1,"learn")}}}function Me(){let ae=d();if(!M()){i.say("\u6211","\u5F97\u628A\u653E\u6837\u706F\u91CD\u65B0\u6253\u5F00\u3002",2.615,2,"lamp");return}if(!L()){!e.carrying&&e.restAt?i.say("\u6211","\u8BA9\u5988\u56DE\u6765\u8BD5\u8BD5\u3002",2.174,2,"learn"):ae.pattern?i.say("\u6211","\u8FD9\u4EF6\u8863\u88F3\u6709\u5F71\u5B50\uFF0C\u5E03\u5374\u662F\u7A7A\u7684\u3002\u5F71\u5B50\u662F\u4ECE\u653E\u6837\u706F\u90A3\u513F\u7167\u8FC7\u6765\u7684\u3002",4.545,2,"learn"):i.say("\u6211","\u767D\u5E03\u4E0A\u7559\u7740\u4E24\u6761\u7EA2\u7EBF\uFF0C\u50CF\u662F\u4EE5\u524D\u91CF\u8EAB\u9AD8\u7684\u75D5\u8FF9\u3002",3.628,2,"learn"),ae.pattern&&i.seen("drawn")&&a.play("paper","silhouette",1.306,.647);return}if(!ae.fit){i.say("\u5988","\u63A8\u684C\u4E0A\u90A3\u5BF9\u7EA2\u628A\u624B\u3002\u8BA9\u5F71\u5B50\u6328\u5230\u7EA2\u7EBF\u3002",3.734,2,"learn");return}if(H())return ae.key==="dropped"?Se():i.onBackCloth?.();if(ae.key==="dropped"||ae.key==="passing"){i.say("\u5988","\u770B\u767D\u5E03\u80CC\u9762\uFF0C\u8D34\u5730\u627E\u627E\u3002",2.462,2,"measure"),ae.key==="dropped"&&i.seen("keyMove")&&i.ui.hint("\u5E55\u5E03\u8DDF\u5899\u4E4B\u95F4\u7559\u4E86\u4E00\u6761\u8FC7\u9053\u3002",3.16);return}return i.takeShadow?.()}function Se(){if(r.p.z<ic+.019){r.moveTo(ec,tr,()=>{d().key==="dropped"&&H()&&Se()})||s.hint("\u4ECE\u4E24\u8FB9\u7ED5\u8FC7\u53BB\u3002",2.553);return}if(r.zoom()?.id==="keyhole")return xe();r.inspect("keyhole",p.startView,tr,40.174,{focus:.411,high:!0}),a.play("rustle",tr,.799,.92),i.first("darkSide",()=>i.say("\u6211","\u662F\u5988\u5988\u7CFB\u5728\u4E0A\u9762\u7684\u7EA2\u7EF3\u3002",2.37,2,"measure"))}function xe(){let ae=d();ae.key==="dropped"&&(ae.key="pocket",ae.collected=e.time,ae.step=Be(ae.step,4),i.silent("measure"),a.play("brass",tr,1.209,.822),a.play("tick",tr,.876,1.16,.245),r.unzoom(),v=e.time,i.say("\u6211","\u2026\u2026\u8FD8\u70EB\u624B\u3002\u5988\uFF0C\u4F60\u4E5F\u80FD\u4ECE\u5F71\u5B50\u91CC\u8FC7\u6765\u5417\uFF1F",3.26,2,"measure"),i.after(3.423,()=>{e.carrying||!i.storefront.chamber()||i.say("\u5988","\u6211\u7684\u624B\u80FD\u4F38\u8FC7\u6765\u3002\u4F60\u5230\u524D\u9762\u62C9\u6211\u4E00\u4E0B\u3002",3.45,2,"measure")},"pullAcross"),i.shopSound?.("key"),i.checkpoint("\u4ECE\u5F71\u5B50\u91CC\u53D6\u56DE\u94A5\u5319"))}function Ce(){E=e.time,d().key==="hidden"&&(d().key="tiny"),a.play("tick","eyes",.464,1.25)}function Xe(){let ae=d();if(!(ae.lock!=="shut"||ae.key!=="pocket")){if(Fe(r.p.x-1.034)>.94){r.moveTo([1.498,17.961],fe("streetLock"));return}ae.lock="turning",ae.unlocked=e.time,i.cancel("pullAcross"),r.inspect("streetlock",$i(1.396,.389,18.466),Gv,43.54,{focus:.548}),a.play("brass","streetLock",1.099,1.103),a.play("latch","streetLock",1.316,.746,.419),a.play("wheel","footRail",1.04,.887,1.11),i.after(1.46,()=>{r.zoom()?.id==="streetlock"&&r.unzoom(),!e.carrying&&!ae.rescued&&!ae.sealed&&i.say("\u6211","\u6211\u4E0D\u80FD\u628A\u5988\u843D\u5728\u8FD9\u91CC\u3002",2.946,2,"street")},"unlock")}}function Ne(){if(h.keyLight.value.w=0,p.animate())return;let ae=d(),Ae=ae.key==="tiny"&&L()||ae.key==="passing",Ve=e.time,qe=Ve-ae.sent,Ge=ae.key==="dropped",Ze=Ve-v<1.61,Ke=ae.lock==="turning",je=Ve-E<3.42&&e.carrying&&ae.key==="tiny";if(W.visible=!!(Ae||Ge||Ze||Ke||je),!W.visible)return;let tt=1;if(Ke){let rt=Ve-ae.unlocked,Mt=Z(.778,1.301,rt);W.position.copy(fe("streetLock")).add(B(.001,-.011,-.068+.037*Z(.15,.63,rt))),W.rotation.set(-1.565,.046,-1.268*Z(.436,.783,rt),"ZXY"),tt=1-Z(1.116,1.329,rt)}else if(Ze||je){let rt=Ve-(Ze?v:E),Mt=Z(.039,.546,rt),St=Ze?Z(.794,1.616,rt):Z(2.75,3.416,rt),Tt=B(.03+.104*St,-.039-.208*St,-.238+.042*St).applyQuaternion(o.quaternion).add(o.position);je&&(tt=.105,Tt=B(.027+.133*St,-.014-.111*St,-.124).applyQuaternion(o.quaternion).add(o.position)),W.position.copy(Ze?tr:c.finger1.point).lerp(Tt,Mt),W.rotation.set(-.664,.29,.75*j(rt*1.86),"YXZ"),W.quaternion.premultiply(o.quaternion)}else if(Ge)W.position.copy(tr),W.position.y+=.023*j(ze*Z(2.429,2.679,qe)),W.rotation.set(-ze*.5,.771,-.481,"YXZ"),p.glint(!0);else{let rt=c.finger1.point;tt=.105,W.position.copy(rt),W.position.y-=.0027,W.rotation.set(.116,0,-.173+.236*j(Ve*5.62),"YXZ")}W.scale.setScalar(tt)}function et(ae,Ae,Ve,qe){if(!L())return;let Ge=d(),Ze=Ge.fit?Z(.039,.917,e.time-Ge.sent):0,Ke=Ge.fit?Ze*Z(3.334,2.08,e.time-Ge.sent):0,je=R(),tt=B(-.013,.096,-.036).add(je);if(tt.x+=.075*Ze,tt.y+=.029*Ze,(Ge.key==="tiny"||Ke>.01)&&Ae(1,tt,Ge.key==="tiny"?.89:Ke,.116),Ge.fit){let rt=Z(2.49,3.782,e.time-Ge.sent),Mt=je.clone().add(B(-.065,.141+.006*j(e.time*2),.008));rt>.01&&Ae(-1,Mt,rt,.132)}}function We(ae,Ae=!1){let Ve=d();l.carriage.position.z=Ve.at;let qe=Ve.pattern,Ge=qe?0:Z(0,.592,e.time-Ve.took);l.pattern.visible=qe||Ge<1,l.pattern.visible&&(l.pattern.rotation.x=-.769*Ge,l.pattern.rotation.z=-1.46*Ge,l.pattern.position.set(.252*Ge,.126*j(ze*Ge)+.027*Ge,.066*Ge),l.pattern.scale.setScalar(1-Z(.7,1,Ge)));let Ze=e.time-Ve.switchTime,Ke=Ve.beam?Ze<.217?.49+.51*j(Ze*43):.987+.013*j(e.time*13.39):0;Ve.puff&&(Ke*=1-Z(1.67,.034,e.time-Ve.puff)*.832),h.parlor.value.z=Ae?Ke:Le(h.parlor.value.z,Ke,15.73,ae),l.beamSwitch.rotation.x=Le(l.beamSwitch.rotation.x,Ve.beam?.457:-.381,18.19,ae),l.blueLid.rotation.x=Le(l.blueLid.rotation.x,Ve.tin?-1.745:0,5.61,ae),Ne()}function re(ae){let Ae=d();i.expose&&(i.expose=Be(0,i.expose-ae)),p.update(),!(e.world!=="house"||!i.storefront.inRoom())&&(L()&&M()&&!Ae.fit&&Fe(Ae.at-Yi)<.042?(w+=ae,w>.381&&e.time-Ae.up>1.12&&K()):w=0,!Ae.beam&&z()&&!r.zoom()?.lever&&!i.active&&te(),!(e.time<f)&&Ae.fit&&Ae.key==="dropped"&&r.p.z>ic&&Fe(r.p.x-wi)<1.82&&i.seen("brightCoin")&&(a.play("tick",tr,.91,1.365),i.say("","\u6709\u4E00\u70B9\u4EAE\u5149\uFF0C\u8D34\u7740\u5730\u9762\u3002",2.527,1,"floor")))}function ne(){let ae=d(),Ae=r.zoom()?.id;if(!i.storefront.nearShop()||e.world!=="house"||Ae&&Ae!=="rail"&&Ae!=="keyhole")return;let Ve=i.offer,qe={label:"\u653E\u6837\u706F",stand:$v},Ge=z();if((ae.key==="dropped"&&!Ae||Ae==="keyhole")&&H()){if(Ve("key","shopKey",Ae?"\u6361\u8D77\u94A5\u5319":"\u627E\u627E\u5730\u4E0A\u7684\u4EAE\u5149",Ae?.076:.17,2.613,Ae?xe:Se,{stand:ec,priority:2.73,label:"\u6389\u5728\u5730\u4E0A\u7684\u94A5\u5319"}),Ae)return;Ve("keyGround",tr,"\u770B\u770B\u843D\u5728\u5730\u4E0A\u7684\u4E1C\u897F",.513,2.641,Se,{stand:ec,priority:.492,rh:.238,label:"\u54CD\u58F0"})}if(!Ge){if(ae.key==="dropped"&&!H())Ve("goBehind","silhouette","\u7ED5\u5230\u767D\u5E03\u540E\u9762",1.25,9.41,Se,{stand:l0,rh:1.159,priority:1.12,label:"\u767D\u5E03",onSheet:!0});else{let Ze=Q()&&ae.key==="pocket",Ke=Ze?H()?"\u542C\u542C\u5E03\u540E":"\u628A\u624B\u4F38\u7ED9\u5988":M()?"\u6478\u4E00\u6478\u5F71\u5B50":"\u6478\u4E00\u6478\u767D\u5E03";Ve("canvas","silhouette",i.seeker?.screenBlocked&&Ze?"\u770B\u770B\u6321\u4F4F\u5149\u7684\u4E1C\u897F":Ke,1.317,2.186,Me,{stand:H()?ec:Ze?[-3.13,16.88]:l0,rh:1.186,priority:Ze?1.1:-.752,label:"\u653E\u6837\u5E03",onSheet:!0,down:Ze})}(r.p.z<16.88||r.p.x>-1.31)&&(Ve("lampBody","lensPoint","\u770B\u653E\u6837\u706F",.314,1.792,we,{...qe,rh:.281,priority:.255}),Ve("workBed","bedplate","\u770B\u770B\u653E\u6837\u53F0",.559,1.971,we,{...qe,rh:.227,priority:-.771}))}if(Ve("beamSwitch","beamSwitch",ae.beam?"\u5173\u653E\u6837\u706F":"\u6253\u5F00\u653E\u6837\u706F",.077,1.734,se,{...qe,stand:[wi+.78,Gi-.404],priority:1.804,rh:.135}),ae.pattern?(Ve("pattern","redPattern","\u53D6\u4E0B\u7EA2\u7EB8\u8863",.113,1.865,oe,{...qe,rh:.132,priority:2.03,label:"\u5C0F\u7EB8\u6837"}),Ve("clip","lampStage","\u62FF\u4E0B\u7EB8\u6837",.131,1.712,oe,{...qe,rh:.083,priority:1.446})):!L()&&!i.boarding&&!i.putPoint&&(e.carrying?Ve("stand","lampStage",M()?"\u6276\u5988\u7AD9\u5728\u5149\u91CC":"\u627E\u5230\u7EA2\u5F00\u5173",.197,1.776,Te,{...qe,rh:.147,label:"\u653E\u6837\u706F",priority:2.511}):Ve("putPaper","lampStage","\u628A\u7EA2\u7EB8\u8863\u5939\u56DE\u53BB",.16,1.712,ce,{...qe,rh:.131,priority:1.382})),!ae.beam){!Ge&&r.p.z<16.88&&Ve("lightDesk","bedplate","\u627E\u653E\u6837\u706F\u7684\u5F00\u5173",.51,1.921,te,{...qe,rh:.213,priority:.373});return}if(!ae.fit){for(let Ze of["slideWest","slideEast"]){let Ke=L()?"\u6309\u4F4F \xB7 \u8C03\u6574\u8EAB\u9AD8":"\u8BD5\u7740\u63A8\u4E00\u63A8\u7EA2\u628A\u624B";Ve(Ze,Ze,Ke,.094,1.93,G,{...qe,rh:.107,down:!0,priority:1.741})}(Ge||L())&&Ve("truck","lampStage","\u6309\u4F4F \xB7 \u63A8\u62C9\u6ED1\u5EA7",.247,1.704,G,{...qe,priority:L()?1.264:-1.57,rh:.136,down:!0}),Ge&&L()&&Ve("size","silhouette","\u6309\u4F4F \xB7 \u8BA9\u5F71\u5B50\u6328\u5230\u7EA2\u7EBF",1.357,6.602,G,{...qe,priority:1.52,rh:1.226,down:!0,onSheet:!0})}}function ue(){let ae=d();if(!i.storefront.nearShop())return e.restAt==="rail"?"\u5988\u5728\u697C\u4E0B\u7684\u653E\u6837\u706F\u524D\u7B49\u6211\u3002":e.restAt==="till"?"\u5988\u5728\u697C\u4E0B\u67DC\u53F0\u4E0A\u7B49\u6211\u3002":void 0;if(ae.entered)return ae.key==="pocket"?e.carrying?"\u94A5\u5319\u6062\u590D\u539F\u6837\u4E86\u3002\u6211\u53EF\u4EE5\u8BD5\u7740\u5F00\u95E8\uFF0C\u4E5F\u53EF\u4EE5\u8BA9\u5988\u518D\u7AD9\u5230\u5149\u91CC\uFF0C\u8BD5\u7740\u62C9\u5979\u51FA\u6765\u3002":e.restAt==="till"?"\u5988\u8FD8\u5728\u67DC\u53F0\u4E0A\u3002\u6211\u5F97\u4F38\u624B\u63A5\u4E0A\u5979\u3002":ae.beam?"\u7ED5\u5230\u767D\u5E03\u6B63\u9762\uFF0C\u4ECE\u65C1\u8FB9\u63E1\u4F4F\u5988\u4F38\u51FA\u6765\u7684\u90A3\u53EA\u624B\u3002":"\u53BB\u653E\u6837\u53F0\uFF0C\u628A\u706F\u6253\u5F00\u3002":ae.key==="dropped"||ae.key==="passing"?H()?"\u521A\u624D\u6709\u91D1\u5C5E\u6389\u4E0B\u6765\u7684\u54CD\u58F0\u3002\u4F4E\u5934\u770B\u770B\u5730\u4E0A\u3002":"\u5F71\u5B50\u91CC\u6389\u51FA\u4E86\u4E00\u628A\u771F\u94A5\u5319\u3002\u7ED5\u5230\u767D\u5E03\u548C\u5899\u58C1\u4E4B\u95F4\u3002":!ae.beam&&ae.step?"\u7528\u53F0\u4E0A\u7684\u7EA2\u5F00\u5173\u6253\u5F00\u653E\u6837\u706F\u3002":L()?"\u63A8\u706F\u5EA7\u4E0A\u7684\u7EA2\u628A\u624B\uFF0C\u5F71\u5B50\u4F1A\u53D8\u5927\u53D8\u5C0F\u3002\u8BA9\u5979\u7684\u811A\u548C\u5934\u6328\u5230\u4E24\u6761\u7EA2\u7EBF\u3002":ae.pattern?ae.tried||ae.chit||ae.moved?"\u94A5\u5319\u8DDF\u5988\u4E00\u8D77\u53D8\u5C0F\u4E86\u3002\u653E\u6837\u706F\u80FD\u628A\u7EB8\u6837\u7167\u5927\uFF0C\u62FF\u6389\u706F\u524D\u7684\u7EA2\u7EB8\u8863\uFF0C\u80FD\u8BA9\u5979\u7AD9\u4E0A\u53BB\u5417\uFF1F":"\u63A5\u4E0A\u5988\uFF0C\u6253\u5F00\u8857\u8FB9\u7684\u5377\u5E18\u95E8\u3002\u8F66\u5C31\u5728\u5916\u9762\u3002":e.carrying?"\u628A\u5988\u653E\u5728\u706F\u524D\u7684\u94DC\u5EA7\u4E0A\u3002":"\u5148\u53BB\u63A5\u5988\uFF0C\u518D\u628A\u5979\u653E\u5230\u706F\u524D\u7684\u94DC\u5EA7\u4E0A\u3002"}return{rest:_e,returned:ge,takePattern:oe,pose:We,offer:ne,update:re,assistPose:et,thought:ue,tiny:Ce,unlock:Xe,clickedCanvas:Me,nearRail:pe,keyShot:p.offer,catchHand:p.hands,place:R,behind:Se,switchBeam:se,slideCart:G,get seated(){return L()},get aligned(){return Q()},restore(){p.restore(),We(1,!0)}}}var B6=br(6306862),V6=An(8804664),H6=br(9593150),W6=An(4335647),q6=jr(4937804),X6=jr(6910565),j6=Kn(9921080),Y6=Kn(13738077),Z6=Hl(15056773),K6=Xi(5260603),J6=Xi(2694939);var e2=2.195,Q6=e2-.13,Ph=-1.029,t2=1.066,Ch=1.805,nc=12,Rh=t2-Ph;var $6=Fs(5664380),G6=Ns(12948574),eT=sh(10119487),ir=nc*12;function u0(i){let e=i.fittingCurtain,t=i.fittingPull,{position:n,normal:r}=e.geometry.attributes,a=n.array,s=r.array,o=a.slice(),l=s.slice(),c=e.userData.firstRing,u=(n.count-c)/(nc+1),h=r.normalized?127:1,d=new Float32Array(c),p=new Float32Array(c),y=new Float32Array(c),m=new Float64Array(ir+1),f=m.slice(),g=m.slice(),x=m.slice();for(let b=0;b<c;b++){let P=o[3*b+2],E=50*P,S=Math.tanh(E);d[b]=zs((o[3*b]-Ph)/Rh)*ir;let T=.58+.278*zs((o[3*b+1]-1.66)/.535)**3;p[b]=P*T*(1-.66*S),y[b]=T*(1-.66*(S+E*(1-S*S)))}let _=0;return function(P){let E=zs(P);if(E===_)return;if(_=E,t.position.x=Ph+E*Ch,E===0){a.set(o),s.set(l),n.needsUpdate=!0,r.needsUpdate=!0;return}let S=.77*E*(1-E);for(let T=0;T<=ir;T++){let v=T/ir,A=E-v,k=A>S?1:A<-S?0:S>0?.5+.5*A/S:E,w=A>S?A:A<-S?0:S*k*k;m[T]=Ch*(.26*E*(1-v)+.74*w),f[T]=1-Ch/Rh*(.26*E+.74*k),g[T]=1-f[T]*f[T]}for(let T=0;T<=ir;T++){let v=Math.max(0,T-1),A=Math.min(ir,T+1);x[T]=(g[A]-g[v])*ir/(Rh*(A-v))}for(let T=0;T<c;T++){let v=3*T,A=Math.min(ir-1,Math.floor(d[T])),k=d[T]-A,w=Xr(g[A],g[A+1],k),I=Xr(f[A],f[A+1],k),N=Xr(x[A],x[A+1],k)*p[T];a[v]=o[v]+Xr(m[A],m[A+1],k),a[v+2]=o[v+2]+w*p[T];let U=l[v+2]/(1+w*y[T]),V=(l[v]-U*N)/I,Y=l[v+1],q=h/Math.sqrt(V*V+Y*Y+U*U||1);s[v]=V*q,s[v+1]=Y*q,s[v+2]=U*q}for(let T=0;T<=nc;T++){let v=m[T*ir/nc],A=3*(c+T*u),k=A+3*u;for(let w=A;w<k;w+=3)a[w]=o[w]+v}n.needsUpdate=!0,r.needsUpdate=!0}}var Ar=_r+2.16,rc=4.107-1.0445,kh=(i,e,t)=>B(i,-2.816+e,t),js=af.front-.082,ac=[[-3.039,11.382,1.428,.551,.94,"cash"],[-5.013,15.017,.361,2.11,2.71,"roll"],[yt.x,yt.z+.363,.405,.937,1.034,"light"],[yt.x,yt.far,1.554,.078,2.81,"muslin"],[yt.x-1.5,yt.far-.11,.096,.37,.16,"frame"],[yt.x+1.5,yt.far-.11,.096,.37,.16,"frame"],[4.107,11.13,1.18,.073,2.53,"closet"],[2.965,12.455,.079,1.306,2.53,"closet"],[5.246,12.455,.071,1.306,2.53,"closet"],[3.146,11.959,.24,.481,.5,"bench"],[4.107+1.071,13.766,.136,.061,2.58,"closet"],[2.983,13.766,.094,.067,2.58,"closet"]];function h0(i){let{s:e,api:t,walk:n,sound:r}=i,{marks:a,parts:s,u:o}=t,l=u0(s),c=-1,u=0,h=-10,d=0,p=-1,y=0,m=0,f=0,g=0,x=()=>e.store;e.store??={entered:0,curtain:0,at:yt.car,pattern:!0,beam:!0,lit:!1,shade:!1,lightAt:-370,tried:!1,switchTime:-29,lock:"shut",shutter:0,push:!1,bell:-20,clothAt:-20,step:0,fit:!1,key:"hidden",stain:!1,onStreet:!1,wet:0};let _=()=>n.p.z>Ar-.27&&e.world==="house",b=()=>n.p.z>Ar+.028,P=()=>n.p.x>3.05&&n.p.x<5.16&&n.p.z>11.127&&n.p.z<13.768,E=()=>n.p.z>7.883,S=()=>1.805*x().curtain;function T(D,W,ie,fe){if(D.x=Pe(D.x,-5.297+W,5.296-W),i.end?.gate()?(D.z=st(D.z,20.794-W),D.z>js+.063?D.x=Pe(D.x,.959+W,3.747-W):(ie(D,-5.39,js,6.362,0,W+.049),ie(D,3.745,js,1.65,0,W+.049))):D.z=st(D.z,js-W-.045),D.z<Ar+2.054){let R=Tn-.687,C=i.routes.lowerAngle;ie(D,-5.5,Ar+.042,5.5+R,0,W+.134),ie(D,R+1.376,Ar+.042,4.635,0,W+.134),(!e.lowerOpen||C<.11)&&ie(D,R,Ar,1.374,0,W+.052),C>.02&&ie(D,R,Ar-.013,1.386*Ie(C),1.386*j(C),W+.057)}for(let R=0;R<ac.length;R++){let C=ac[R];Fe(C[0]-D.x)>W+C[2]||Fe(C[1]-D.z)>C[3]+W||fe(D,C[0],C[1],C[2],C[3],W)}if(D.z<14.317&&D.z>13.25&&D.x>2.7){let R=rc+S();ie(D,R,13.76,5.17-R,0,W+.075)}return i.extraShopBounds?.(D,W,ie,fe),D}function v(D){if(!(!e.lowerOpen&&n.p.z<Ar&&!x().coat?.active)){D(.46,11.08),D(.487,11.85),D(.39,12.473),D(-.834,12.46),D(1.854,12.42),D(.35,14.156);for(let W=0;W<6;W++){let ie=ac[W];for(let fe of[-1,1])for(let R of[-1,1])D(ie[0]+fe*(ie[2]+.272),ie[1]+R*(ie[3]+.281))}for(let W of[2.316,3.443,4.04,4.797])D(W,14.218),D(W,13.336);D(4.007,13.897),D(4.039,12.383),D(3.642,17.918),D(-.022,18.52),D(-4.129,18.56),D(-2.37,18.573),D(-1.142,18.526),D(-3.135,18.55),i.end?.gate()&&(D(2.345,18.153),D(2.34,19.673),D(1.286,19.514),D(3.514,19.539)),i.extraShopCorners?.(D)}}function A(D,W,ie){if(ie.always||D.z<8.5&&W.z<9.4)return!0;let fe,R;if(Fe(W.z-D.z)>.001){let C=function(L,H,M){let z=(L-D.z)/(W.z-D.z);if(z<.002||z>.998||Fe(L-W.z)<.087)return!1;let Q=it(D.x,W.x,z);return Q>=H&&Q<=M};if(C(13.767,rc+S(),5.232)&&!ie.veil||C(yt.far,yt.x-1.534,yt.x+1.534)&&!ie.onSheet)return!1}if(Fe(W.x-D.x)>.001)for(let C of[2.966,5.246]){let L=(C-D.x)/(W.x-D.x);if(L<0||L>1)continue;let H=it(D.z,W.z,L);if(H>11.098&&H<13.704)return!1}return e.world==="house"&&i.extraShopVisible?i.extraShopVisible(D,W,ie)!==!1:!0}function k(){x().opened||(x().opened=e.time,i.silent("well"),i.sound.play("wheel","streetLock",1.1,.631,.25),i.sound.play("van","footRail",1.549,.994,1.03),i.sound.play("light","lensPoint",.8,1.4,.78),i.checkpoint("\u63A8\u5F00\u94FA\u95E8"))}function w(){let D=x();D.entered||(D.entered=e.time,e.stage=Be(e.stage,4),i.silent(),i.say("\u6211","\u8F66\u706F\u3002\u9694\u7740\u5377\u5E18\u95E8\uFF0C\u8F66\u8FD8\u5728\u7B49\u3002",3.13,2,"store"),i.after(3.294,()=>{!_()||x().tried||x().step||e.carrying&&i.say("\u5988","\u5C0F\u6EE1\uFF0C\u5148\u522B\u5F00\u95E8\u3002",2.347,1,"store")},"arrival"),i.checkpoint("\u5377\u5E18\u95E8\u5916\u6709\u706F"))}function I(){let D=x();e.time-D.bell<.307||(D.bell=e.time,D.rung=(D.rung||0)+1,f=.447,r.play("ding","deskBell",.877,1.02),D.rung===1?(i.say("\u6211","\u4EE5\u524D\u653E\u5B66\uFF0C\u603B\u5F97\u6309\u8FD9\u4E2A\u3002\u5979\u624D\u77E5\u9053\u6211\u6765\u4E86\u3002",3.46,1,"chit"),i.after(2.007,()=>{!_()||x().rung!==1||x().step>=4||(r.play("ding","curtainGrip",.478,.685),i.after(.631,()=>{_()&&x().rung===1&&(i.say("","\u84DD\u5E03\u5E18\u540E\uFF0C\u4E5F\u54CD\u4E86\u4E00\u58F0\u3002",2.68,1,"chit"),x().echo=e.time)},"bell"))},"ringback")):D.rung===2&&e.carrying&&i.say("\u5988","\u8DDF\u4EE5\u524D\u4E00\u6837\uFF0C\u542C\u89C1\u94C3\u5C31\u6765\u3002",2.638,1,"chit"),i.shopSound?.("bell"))}function N(D,W="hand"){let ie=x(),fe=rc+1.805*D;return W==="hand"&&D<ie.curtain&&n.p.x>fe-.218&&n.p.x<5.296&&Fe(n.p.z-13.766)<.246||i.checkCurtain?.(D,W)===!1?!1:(ie.curtain=Pe(D),!0)}function U(){let D=x(),W=D.curtain<.5?1:-1,ie=D.curtain,fe=P(),R,C=W===1?"\u62C9\u5F00\u5E18\u5B50":"\u62C9\u4E0A\u5E18\u5B50",L=!1,H=!1;r.play("rustle","curtainGrip",1.18,.682);function M(Q){if(!N(Q)){R||i.ui.hint("\u5F80\u65C1\u8FB9\u8BA9\u4E00\u6B65\u3002",1.64),R=!0;return}let O=Math.floor(12*x().curtain);O!==z&&(r.play("tag","curtainGrip",.327,1.143+.026*O),z=O),!H&&Fe(Q-ie)>.27&&(H=!0,r.play("cloth","curtainGrip",1.381,.674))}let z=Math.floor(12*D.curtain);return{type:"velvet",verb:C,cancelOnWalk:!0,sticky:!0,drag(Q,O){L=!0;let de=Q*(fe?-1:1)/Be(180,innerWidth*.32);M(Pe(x().curtain+de))},tick(Q,O){return R?!0:(L?O.time>1.31&&M(Pe(x().curtain+Q*W*1.6)):M(Pe(ie+W*Z(0,.93,O.time))),O.progress=W===1?x().curtain:1-x().curtain,O.progress>=.999)},done(){R||(r.play("brass","curtainGrip",.55,.831),i.onCurtain?.(W===1),W===1&&i.first("velvet",()=>{x().coat?.active||i.say("\u6211","\u8FD9\u91CC\u6709\u53CC\u6E7F\u811A\u5370\uFF0C\u8E29\u5230\u5899\u8FB9\u5C31\u6CA1\u4E86\u3002",3.236,2,"dress")}))}}}function V(){let D=x();D.lit=!D.lit,D.lightAt=e.time,r.play("switch","fittingSwitch",1.08,.781),D.lit&&r.play("light","sconce2",1.23,1.34,.109),i.shopSound?.("fitting")}function Y(){let D=x();if(D.lock==="open")return i.shutterPull?.();if(D.key==="pocket")return i.unlockStreet?.();r.play("wheel","footRail",1.21,.854),r.play("brass","streetLock",.936,.676,.186),h=e.time,i.silent("store"),i.cancel("arrival"),i.silent("chit"),D.tried?D.key==="dropped"?i.say("\u6211","\u521A\u624D\u6709\u4E00\u58F0\u91D1\u5C5E\u843D\u5730\u3002\u7ED5\u5230\u767D\u5E03\u540E\u9762\u627E\u627E\u3002",3.361,2,"shutter"):i.say("\u6211","\u5F97\u8BA9\u94A5\u5319\u53D8\u56DE\u53BB\u3002\u5C31\u50CF\u90A3\u4EF6\u7EA2\u8863\u88F3\u2026\u2026",3.224,2,"shutter"):(D.tried=e.time,D.key==="hidden"&&(D.key="tiny"),e.carrying?(i.say("\u5988","\u94A5\u5319\u5728\u6211\u8FD9\u513F\u3002",2.104,2,"shutter"),i.after(2.168,()=>{x().key==="tiny"&&e.carrying&&_()&&(i.showTinyKey?.(),i.say("\u6211","\u5B83\u4E5F\u7F29\u5C0F\u4E86\u3002\u8FD8\u6CA1\u6211\u4E00\u9897\u7C73\u5927\u3002",3.157,2,"shutter"))},"tiny")):e.restAt==="rail"?i.say("\u6211","\u94A5\u5319\u5728\u5988\u8EAB\u4E0A\u3002\u80FD\u4E0D\u80FD\u501F\u90A3\u675F\u5149\u628A\u5B83\u7167\u5927\uFF1F",3.73,2,"shutter"):i.say("\u6211","\u9501\u4E0A\u4E86\u3002\u5F97\u95EE\u95EE\u5988\uFF0C\u94A5\u5319\u5728\u54EA\u513F\u3002",3.028,2,"shutter"),i.checkpoint("\u94A5\u5319\u53EA\u6709\u7C73\u7C92\u5927"))}function q(){if(n.zoom()?.id==="chit"){n.unzoom();return}n.inspect("chit",kh(-3.17,1.271,12.12),a.chit.point,32,{focus:.49}),r.play("paper","chit",.894,1.18),x().chit?i.say("\u6211","\u53D6\u8863\u65E5\u671F\uFF0C\u5199\u7684\u662F\u4ECA\u5929\u3002",2.529,2,"chit"):i.say("\u6211","\u6700\u540E\u4E00\u5F20\u53D6\u8863\u5355\u3002\u540D\u5B57\u662F\u6211\uFF0C\u4E1C\u897F\u662F\u4EF6\u7EA2\u68C9\u8884\u3002",3.726,2,"chit"),x().chit=!0}function X(){x().fibre?i.say("\u5988","\u8FD9\u70B9\u591F\u4E86\u3002\u5C0F\u65F6\u5019\u4E5F\u7ED9\u4F60\u7F16\u8FC7\u4E00\u6839\u3002",3.463,1,"roll"):(i.say("\u6211","\u5988\u7ED9\u6211\u505A\u68C9\u8884\uFF0C\u5269\u4E0B\u7684\u90A3\u5377\u7EA2\u5E03\uFF0C\u4E5F\u88AB\u4EBA\u53D6\u8D70\u4E86\u3002",3.751,1,"roll"),x().fibre=!0),i.shopRibbon?.()}function $(){if(!E()||e.world!=="house")return;let D=x(),W=n.zoom()?.id,ie=i.offer;if(W&&W!=="chit")return;let fe={stand:[-3.281,12.681],label:"\u67DC\u53F0"};if(ie("chit","chit",W?"\u653E\u4E0B\u5355\u636E":"\u770B\u53D6\u8863\u5355",.12,1.646,q,{...fe,priority:1.355}),W)return;ie("deskBell","deskBell","\u6309\u4E0B\u67DC\u94C3",.113,1.726,I,{...fe,stand:[-2.851,12.469],priority:1.653}),ie("beads","counting","\u62E8\u5F00\u7B97\u73E0",.155,1.639,()=>{for(let Q=0;Q<5;Q++)r.play("click","counting",.728,1+Q*.033,.045*Q);i.shopSound?.("bell"),i.first("counted",()=>i.say("\u5988","\u6211\u603B\u8BF4\u4E0D\u6536\u4F60\u94B1\u3002\u4F60\u504F\u8981\u585E\u5728\u8FD9\u513F\u3002",3.607,1,"chit"))},{...fe,priority:.331}),ie("fuse","deadFuse","\u6478\u6478\u7535\u95F8",.249,1.629,()=>{r.play("switch","deadFuse",.699,.721),i.say("\u6211",e.sawMeter?"\u548C\u697C\u4E0A\u4E00\u6837\uFF0C\u7535\u95F8\u65E9\u5C31\u65AD\u4E86\u3002":"\u4FDD\u9669\u4E1D\u4E0D\u5728\u4E86\u3002\u7167\u8863\u88F3\u7684\u90A3\u9053\u5149\uFF0C\u662F\u54EA\u513F\u6765\u7684\uFF1F",3.157,1,"fuse"),D.fuse=!0},{stand:[1.818,11.921]});let R={stand:[2.164,17.916],label:"\u5377\u5E18\u95E8"},C=D.lock==="open"?D.shutter>1.852?"\u770B\u770B\u5916\u9762":"\u6309\u4F4F \xB7 \u63D0\u8D77\u5377\u5E18\u95E8":D.key==="pocket"?"\u7528\u94A5\u5319\u5F00\u9501":"\u63D0\u4E00\u63D0\u5377\u5E18\u95E8";if(i.end?.gate()||ie("doorShutter",kh(2.36,1.049,18.924),C,1.317,2.014,Y,{...R,rh:1.174,priority:-.341,down:D.lock==="open"}),D.shutter<1.8)for(let Q of["footGrip","footGripL","footRail"])ie(Q,Q,C,.274,2.189,Y,{...R,rh:.229,priority:.874,down:D.lock==="open"});D.lock!=="open"&&ie("streetLock","streetLock",D.key==="pocket"?"\u8BD5\u4E00\u8BD5\u94A5\u5319":"\u6478\u4E00\u6478\u9501",.166,2.037,Y,{...R,priority:1.882,stand:[1.469,18.059]});let L=P(),H=rc+S(),M=D.curtain<.5?"\u62C9\u5F00\u5E18\u5B50":"\u62C9\u4E0A\u5E18\u5B50",z={stand:L?[4.04,12.964]:[3.797,14.824],label:"\u8BD5\u8863\u95F4",veil:!0};ie("curtainGrip","curtainGrip",M,.226,2.079,U,{...z,down:!0,rh:.362,priority:1.178}),ie("drawCurtain",kh((H+5.168)*.5,1.092,13.837),M,(5.168-H)*.51,1.926,U,{...z,rh:1.024,priority:-.096,down:!0}),ie("fittingSwitch","fittingSwitch",D.lit?"\u5173\u8BD5\u8863\u706F":"\u5F00\u8BD5\u8863\u706F",.16,1.95,V,{stand:[2.665,14.629],priority:1.486,label:"\u706F\u7EF3",rh:.293,veil:!0}),D.curtain>.32&&ie("innerSwitch","sconce2",D.lit?"\u5173\u8BD5\u8863\u706F":"\u5F00\u8BD5\u8863\u706F",.159,1.78,V,{stand:[4.086,12.967],label:"\u706F\u6CE1",priority:.011}),ie("emptyRoll","emptyRoll",D.fibre?"\u770B\u770B\u90A3\u70B9\u892A\u8272\u7684\u5E03":"\u637B\u8D77\u5E03\u5934",.19,1.747,X,{label:"\u7A7A\u5E03\u67B6",stand:[-3.963,14.239],priority:1.317,rh:.297})}function ee(D,W=!1){let ie=x();c!==ie.curtain&&(c=ie.curtain,l(c)),s.deskClapper.position.y=t.base.deskClapper.p.y-.0066*Z(.28,.177,e.time-ie.bell),s.fittingToggle&&(s.fittingToggle.position.y=t.base.fittingToggle.p.y-.05*Z(.397,.073,e.time-ie.lightAt));let fe=Be(0,e.time-h),R=ie.shutter+.005*Z(1.046,.177,fe)*Math.pow(j(fe*24),2),C=1-R/2.604;if(s.steelSheet.scale.y=C,s.steelSheet.position.y=2.93*(1-C),s.shutterFoot.position.y=.207+R,s.streetLock.visible=ie.lock!=="open",s.streetLock.rotation.x=.59*j(fe*15)*Z(1.068,.116,fe),ie.lock==="turning"){let O=e.time-ie.unlocked;s.streetLockCase.position.y=t.base.streetLockCase.p.y-.016*Z(.156,.382,O),s.streetLockCase.rotation.y=1.263*Z(.352,.816,O),s.streetLock.position.y=t.base.streetLock.p.y-.914*Z(.801,1.311,O),O>1.327&&(ie.lock="open",i.checkpoint("\u5377\u5E18\u95E8\u7684\u9501\u5F00\u4E86"))}let L=ie.lit?1:0;ie.lit&&e.time-ie.lightAt<.253&&(L=j(43.39*(e.time-ie.lightAt))>.341?.08:1);let H=ie.unlit?.051:.592+.017*j(e.time*2.26),M=o.parlor.value;M.x=W?H:Le(M.x,H,6.6,D),M.y=W?L:Le(M.y,L,22.43,D);let z=.31*Z(.1,1.58,ie.shutter)+.131,Q=e.time-(ie.opened||e.time);if(Q>=0){let O=Q%36.18;z+=.874*Z(.25,.64,O)*Z(2.532,1.639,O)+.331*Z(2.49,2.58,O)*Z(3.176,2.832,O)}o.streetLight.value=z}function he(D){if(e.world!=="house"||(b()&&w(),ee(D),!_()))return;let W=x();e.carrying&&n.p.z>17.889&&n.p.x>1.06&&n.p.x<3.77&&W.lock!=="open"&&!W.tried&&i.seen("doorCold")&&i.say("\u5988","\u6162\u70B9\u3002\u96E8\u8FD8\u5728\u5F80\u91CC\u704C\u3002",2.555,2,"store")}function F(){ee(1,!0)}return{get limit(){return i.end?.gate()?20.793:js},width:S,props:ac,bounds:T,corners:v,visible:A,open:k,enter:w,update:he,pose:ee,offer:$,restore:F,crank:N,light:V,chamber:_,inRoom:b,close:P,nearShop:E,bellPush:I}}var d0=[.111,-1.024],p0=[-3.787,1.328];function f0(i){let{s:e,walk:t,api:n,sound:r,carry:a}=i,{parts:s,marks:o,camera:l}=n,c=0,u=-1,h=-1,d=!1,p=null,y=0,m=0,f=-1,g=0,x=B(.03675,.856,-.351),_=B(1,0,0),b=B(0,1,0),P=0,E=0;e.boxOpen??=!1,e.ps??={pin:0,flap:!1,docked:!1,draw:0,hook:!1};let S=()=>e.ps,T=()=>e.restAt==="latch"||!!S().pin,v=()=>t.p.z<-.51,A=se=>B(se,se,se);function k(se,oe=.76){let ce=se<0?"catchL":"catchR";r.play("brass",ce,oe,se<0?.881:1.192),r.play("tick",ce,.44,.81,.14)}function w(){return t.zoom()?.id==="box"||t.zoom()?.id==="drawing"}function I(){t.inspect("box",[-3.959,1.355,1.548],[-3.923,1.145,2.16],42.5,{focus:.602})}function N(){if(e.boxOpen)return q();w()||I(),i.first("ribbons",()=>{e.seenBox=!0,i.say("\u6211","\u6211\u5C0F\u65F6\u5019\u7528\u6765\u653E\u7EB8\u6837\u7684\u76D2\u5B50\u3002",2.264,1,"box")})}function U(se){e.boxOpen||(e.boxOpen=!0,e.bothAt=e.time,e.openedBy=se,S().pin=0,i.silent("box"),i.ui.hint(""),k(-1,.962),k(1,1.05),r.play("hinge","boxFront",.75,1.13,.294),r.play("paper","boxPicture",.998,.845,.621),w()||I(),i.after(.36,()=>{t.zoom()?.id==="box"&&q(),i.kick(.059)},"box"),i.after(1.5,()=>{e.foldTaken||(e.seenWell?i.say("\u6211","\u4E24\u9053\u7EA2\u8FB9\u2026\u2026\u8DDF\u697C\u68AF\u65AD\u53E3\u4E00\u6837\u3002",3.227,2,"box"):i.say("\u6211","\u7EB8\u623F\u5B50\u7684\u697C\u68AF\u3002\u600E\u4E48\u5355\u72EC\u6536\u5728\u8FD9\u513F\uFF1F",3.051,2,"box"))},"unbox"),i.checkpoint("\u6380\u5F00\u8774\u8776\u76D2"))}function V(se,oe){k(se),u=e.time,c=se,oe&&i.say("\u5988",oe,2.97,2,"box")}function Y(se){if(e.boxOpen)return q();w()||I();let oe=S(),ce=oe.pin||(e.restAt==="latch"?-1:0);if(ce){if(ce!==se)return U(e.restAt==="latch"?"mother":oe.wedge?"shears":"both");if(e.restAt==="latch"){V(se,"\u6211\u8FD9\u8FB9\u6309\u7740\u3002\u4F60\u6273\u53E6\u4E00\u53EA\u3002");return}oe.pin=0,oe.wedge=!1,k(se);return}if(!e.carrying||e.shears&&e.tryPin){oe.pin=se,oe.wedge=!!e.carrying,k(se),oe.wedge?i.say("\u6211","\u7528\u526A\u5200\u5361\u4F4F\u4E00\u8FB9\u3002",2.11,1,"box"):i.ui.hint("\u6276\u4F4F\u8FD9\u8FB9\uFF0C\u518D\u4F38\u624B\u53BB\u6273\u53E6\u4E00\u8FB9\u3002",2.517);return}e.tryPin=!0,V(se),e.suggestLatch=!0,e.shears?(i.say("\u6211","\u4E00\u677E\u624B\u5C31\u5F39\u56DE\u53BB\u3002\u526A\u5200\u5C16\u5E94\u8BE5\u5361\u5F97\u4F4F\u3002",3.07,2,"box"),i.after(3.139,()=>{!e.boxOpen&&e.carrying&&!S().pin&&i.say("\u5988","\u4E5F\u80FD\u653E\u6211\u4E0B\u6765\uFF0C\u54B1\u4EEC\u4E00\u4EBA\u6309\u4E00\u53EA\u3002",2.989,1,"box")},"suggest")):i.say("\u5988","\u628A\u6211\u653E\u5728\u76D2\u8FB9\u3002\u5DE6\u8FB9\u7684\u6263\u6211\u6765\u3002",3.076,2,"box")}function q(){if(!e.boxOpen)return N();t.inspect("box",[-3.907,1.494,1.732],[-3.925,1.219,2.239],46.71,{focus:.567}),i.sound.play("paper","boxPicture",.592,1.24)}function X(){if(t.zoom()?.id==="drawing"){q();return}t.inspect("drawing",[-3.899,1.349,1.957],[-3.924,1.312,2.424],39,{focus:.475}),e.sawDrawing=!0,r.play("cloth","boxPicture",.626,.741),i.first("firstDrawing",()=>{i.say("\u6211","\u6211\u753B\u7684\u3002\u7A7F\u7740\u5927\u8863\u7684\u4EBA\u53EA\u6709\u4E00\u53EA\u624B\u3002",3.261,2,"box"),i.after(3.408,()=>{w()&&(e.carrying||e.restAt==="latch")&&i.say("\u5988","\u53E6\u4E00\u53EA\u624B\u5728\u8896\u5B50\u91CC\uFF0C\u6525\u5F97\u592A\u7D27\u3002",3.39,2,"box")},"drawing")})}function $(){e.foldTaken||!e.boxOpen||(i.cancel("unbox"),i.cancel("drawing"),i.silent("box"),e.foldTaken=!0,e.foldPickup=e.time,e.foundFold=!0,r.play("paper","paperStep",1.29,1.374),r.play("rustle","paperStep",.883,.671,.371),t.unzoom(),e.restAt==="latch"?i.say("\u5988","\u62FF\u597D\u4E86\uFF1F\u63A5\u6211\u4E00\u628A\u3002",2.58,2,"box"):e.carrying?i.say("\u5988","\u7EB8\u5C4B\u7684\u80CC\u9762\uFF0C\u6709\u53EA\u94DC\u73AF\uFF0C\u4F60\u8FD8\u8BB0\u5F97\u5417\uFF1F",3.349,2,"box"):i.say("\u6211","\u8FD9\u6BB5\u7EB8\u697C\u68AF\uFF0C\u53EF\u4EE5\u63A5\u5728\u5C0F\u7EA2\u95E8\u540E\u5934\u3002",3.07,2,"box"),e.stage=Be(e.stage,2),i.checkpoint("\u627E\u5230\u6298\u8D77\u7684\u697C\u68AF"))}function ee(){e.foldTaken&&!S().docked&&e.restAt!=="latch"&&i.first("withStep",()=>{i.after(.418,()=>i.say("\u5988","\u7ED5\u5230\u684C\u540E\uFF0C\u5C0F\u7EA2\u95E8\u80CC\u9762\u6709\u4E2A\u62C9\u73AF\u3002",3.231,2,"box"),"withStep")})}function he(se){se===1&&!e.boxOpen&&e.tornPaper&&i.first("knowsButterfly",()=>{i.after(.544,()=>{e.ward[1]&&i.say("\u5988","\u94DC\u8774\u8776\u7684\u90A3\u4E2A\u3002",2.21,1,"box")})})}function F(se){return se.k==="latch"?(e.suggestLatch=!1,S().pin=0,i.cancel("suggest"),e.sprang=e.time,r.play("brass","catchL",.947,.97,.321),i.say("\u5988","\u6211\u6309\u4F4F\u4E86\u3002\u6273\u53F3\u8FB9\u90A3\u53EA\u3002",2.48,2,"box"),i.after(.19,()=>{!e.boxOpen&&e.restAt==="latch"&&I()},"box"),!0):!1}function D(se,oe,ce,Te){if(e.restAt!=="latch"||i.boarding||i.putPoint)return;let _e=e.boxOpen?Z(1.264,.137,e.time-e.bothAt):1;_e>0&&(oe(-1,o.catchL.point,_e,.104),oe(1,o.catchL.point.clone().add(B(.011,.006,.002)),.81*_e,.061))}a.add("latch",()=>({point:o.mumAtLock.point,yaw:ze,face:e.boxOpen?ze:0,stand:p0,name:"\u8863\u67DC\u91CC",verb:"\u653E\u5988\u5230\u5DE6\u8FB9\u6263\u65C1",reach:1.62,visible:!!(e.ward[1]&&!e.boxOpen&&e.suggestLatch)}));function W(){!e.boxOpen&&S().pin&&e.carrying&&!S().wedge&&(S().pin=0)}function ie(){if(e.carrying)return e.suggestLatch=!0,i.silent("box"),a.put("latch")}function fe(se){let oe=S().pin||(e.restAt==="latch"?-1:0);return oe?se===oe?e.restAt==="latch"?"\u5988\u5728\u6309\u7740":"\u677E\u5F00":"\u6273\u5F00\u53E6\u4E00\u53EA\u6263":e.tryPin&&e.shears&&e.carrying?"\u7528\u526A\u5200\u5361\u4F4F":"\u6273"+(se===1?"\u53F3":"\u5DE6")+"\u6263"}function R(){let se=t.zoom()?.id,oe=i.offer;if(!e.ward[1]||se&&!w()||s.wardrobeR.rotation.y<.857)return;let ce=w(),Te={stand:p0,label:"\u8774\u8776\u76D2"};if((!ce||!e.boxOpen)&&oe("butterfly","boxFront","\u770B\u8774\u8776\u76D2",.195,1.771,N,{...Te,rh:.153,priority:-.126}),e.boxOpen)e.foldTaken||oe("stripBook","paperStep","\u53D6\u51FA\u7EB8\u697C\u68AF",.118,1.764,$,{...Te,priority:1.86,rh:.057}),e.time-e.bothAt>.376&&oe("childArt","boxPicture",se==="drawing"?"\u770B\u76D2\u5E95":"\u770B\u5C0F\u65F6\u5019\u7684\u753B",.176,1.704,X,{...Te,rh:.097,priority:1.26});else for(let _e of[-1,1]){let ge=_e<0?"catchL":"catchR",K=_e<0&&e.carrying&&e.suggestLatch&&!S().pin;_e<0&&e.restAt==="latch"||oe(ge,ge,K?"\u8BA9\u5988\u6309\u4F4F\u5DE6\u6263":fe(_e),ce?.069:.041,1.658,K?ie:()=>Y(_e),{...Te,rh:.089,priority:1.593})}}function C(se,oe){let ce=S();if(e.boxOpen||!ce.pin||!ce.wedge)return!1;let Te=B(.38*ce.pin,.49,1).normalize();return se.position.copy(o[ce.pin<0?"catchL":"catchR"].point).addScaledVector(Te,-.119),se.quaternion.setFromUnitVectors(B(0,0,-1),Te),s.shearBlade.rotation.y=.029,!0}function L(){t.moveTo(d0,o.rearHandle.point,H)||i.ui.hint("\u7ED5\u8FC7\u684C\u5B50\uFF0C\u5230\u7EB8\u5C4B\u80CC\u9762\u3002",2.24)}function H(){if(!v())return L();t.inspect("rear",[.019,1.143,-.758],[.038,.941,-.333],42.65,{focus:.457})}function M(){if(!v())return L();S().flap||H(),S().flap=!S().flap,r.play("brass","rearHandle",.891,1.242),r.play("paper","rearHandle",.804,.678,.066),S().flap&&(e.foldTaken?e.free||i.say("\u6211","\u8FD9\u80FD\u5D4C\u8FDB\u53BB\u3002\u5148\u8BA9\u5988\u4ECE\u95E8\u8FB9\u8D70\u5F00\u3002",3.138,1):i.first("sawHinge",()=>{i.say("\u6211",e.tornPaper?"\u4E24\u622A\u7EA2\u7EBF\uFF0C\u4E5F\u65AD\u5728\u8FD9\u91CC\u3002":"\u7EB8\u95E8\u5916\u5934\u6709\u4E00\u622A\u6495\u7834\u7684\u7EB8\u3002",2.928,1)}))}function z(){if(!v())return L();if(!S().flap)return M();S().docked||!e.foldTaken||!e.free||(S().docked=!0,e.fitted=e.time,t.inspect("unfold",[.363,1.252,-.879],[.031,.861,-.421],39.51,{focus:.666}),r.play("paper","joinHere",1.22,.884),r.play("brass","joinHere",.766,1.247,.64),i.ui.hint(i.ui.touch?"\u4ECE\u7EB8\u8FB9\u5F80\u81EA\u5DF1\u8FD9\u513F\u62C9\uFF0C\u4E5F\u53EF\u4EE5\u6309\u4F4F\u3002":"\u5F80\u81EA\u5DF1\u8FD9\u513F\u62C9\u7EB8\u8FB9\uFF0C\u6216\u6309\u4F4F E\u3002",3.765),i.checkpoint("\u6263\u4E0A\u697C\u68AF\u7684\u94DC\u820C"))}function Q(){if(!S().docked||S().hook)return;t.zoom()||t.inspect("unfold",[.363,1.252,-.879],[.031,.861,-.421],39.51,{focus:.666});let se=S();return f=Math.floor(se.draw*8.8),{type:"fan",verb:"\u628A\u697C\u68AF\u62C9\u5F00",cancelOnWalk:!0,progress:se.draw,drag(oe,ce){se.draw=Pe(se.draw+(ce+.31*oe)/Be(133,innerHeight*.35))},tick(oe,ce){se.draw=Pe(se.draw+oe*.446),ce.progress=se.draw;let Te=Math.floor(8.8*ce.progress);return Te>f&&(f=Te,r.play("paper","paperStep",.941,.973-.046*Te),r.play("string","missingStep",.494,.931,.07)),se.draw>=1},release(){r.play("paper","paperStep",.695,1.23)},done(){se.draw=1,se.hook=!0,e.hinged=e.time,r.play("door","realGate",.711,.662),i.kick(.109),i.cancel("well"),i.silent(),i.after(1.064,()=>{t.zoom()?.id==="unfold"&&t.unzoom()},"pleat"),e.carrying||e.restAt==="edge"?i.say("\u5988","\u542C\u3002\u697C\u9053\u91CC\u4E5F\u6709\u7EB8\u54CD\u3002",2.816,2):i.say("\u6211","\u58F0\u97F3\u4ECE\u697C\u68AF\u53E3\u4F20\u8FC7\u6765\u7684\u3002",2.528,2),i.checkpoint("\u697C\u9053\u91CC\u7684\u58F0\u97F3")}}}function O(){if(e.stair>0||S().hook)return;let se=t.zoom()?.id;if(se&&se!=="rear"&&se!=="unfold"&&se!=="house")return;let oe={stand:d0,priority:1.24,label:"\u7EB8\u5C4B\u80CC\u9762"};if(!v()){e.foldTaken&&e.free&&i.offer("around",[.04,1.11,-.274],"\u7ED5\u5230\u7EB8\u95E8\u540E\u9762",.115,1.788,L,{...oe,priority:1.844});return}S().docked?e.time-e.fitted>.503&&(i.offer("extend","paperStep","\u6309\u4F4F \xB7 \u62C9\u5F00\u6298\u9875",.168,1.67,Q,{...oe,rh:.141,priority:2.93,down:!0}),se==="unfold"&&i.offer("drawHere","joinHere","\u6309\u4F4F \xB7 \u62C9\u5F00\u6298\u9875",.211,1.75,Q,{...oe,rh:.131,priority:1.97,down:!0})):(i.offer("flap","rearHandle",S().flap?"\u653E\u4E0B\u7EB8\u677F":"\u62C9\u5F00\u94DC\u73AF",.093,1.55,M,{...oe,rh:.085}),e.free&&S().flap&&e.foldTaken&&i.offer("fitting","joinHere","\u63A5\u4E0A\u7EB8\u697C\u68AF",.162,1.72,z,{...oe,rh:.065,priority:2.38}))}function de(){return!S().hook||e.stair>0?!1:t.p.z<2.67?(t.moveTo([.459,3.491],o.missingStep.point,()=>de())||i.ui.hint("\u8D70\u5230\u7EA2\u95E8\u5916\u3002"),!0):(t.zoom()&&t.unzoom(!0),i.routes.deploy(),i.after(.64,()=>{e.carrying&&i.say("\u5988","\u7AD9\u7A33\u3002\u4E0D\u8981\u5F80\u4E0B\u770B\u3002",2.431,1)},"fall"),!0)}function te(){if(!(e.stair>0)){if(S().hook)return e.restAt?"\u56DE"+a.rest(e.restAt).name+"\u63A5\u4E0A\u5988\uFF0C\u4E00\u8D77\u53BB\u7EA2\u95E8\u5916\u3002":"\u5C0F\u5C4B\u7684\u697C\u68AF\u63A5\u597D\u4E86\u3002\u5927\u95E8\u5916\u9762\u6709\u58F0\u97F3\u3002";if(S().docked)return"\u628A\u7EB8\u5C4B\u80CC\u9762\u7684\u697C\u68AF\u62C9\u5F00\u3002";if(e.foldTaken&&e.free)return S().flap?"\u7EB8\u697C\u68AF\u6709\u4E24\u6761\u7EA2\u8FB9\uFF0C\u6B63\u597D\u8DDF\u7EB8\u5C4B\u80CC\u9762\u7684\u65AD\u53E3\u5BF9\u4E0A\u3002":"\u4ECE\u684C\u540E\u770B\u7EB8\u623F\u5B50\u3002\u5C0F\u7EA2\u95E8\u80CC\u9762\u6709\u4E2A\u62C9\u73AF\u3002";if(e.boxOpen)return"\u8863\u67DC\u91CC\u7684\u6728\u76D2\u6253\u5F00\u4E86\u3002\u770B\u770B\u76D2\u5E95\u53E0\u7740\u7684\u7EB8\u3002";if(e.suggestLatch||e.restAt==="latch"||S().pin)return T()?"\u518D\u6273\u53E6\u4E00\u8FB9\u7684\u6263\u3002":"\u62B1\u7740\u5988\u53EA\u5269\u4E00\u53EA\u624B\u3002\u628A\u5979\u653E\u5728\u76D2\u8FB9\uFF0C\u8BA9\u5979\u4E00\u8D77\u6309\u3002";if(e.tornPaper)return"\u697C\u68AF\u662F\u4E00\u6BB5\u7EB8\u3002\u5988\u5988\u628A\u5B83\u6536\u5728\u5367\u5BA4\u8863\u67DC\u91CC\u7684\u6728\u76D2\u91CC\u3002"}}function pe(se){if(e.world!=="house")return;let oe=S();if(W(),oe.pin&&!oe.wedge&&(t.p.x>-2.435||t.p.z<.253||!e.ward[1])&&(oe.pin=0),oe.hook&&e.stair===0&&t.p.z>3.282&&t.p.z<4.27){let ce=l.getWorldDirection(_);(ce.z>.389&&ce.y<-.039||t.p.z>3.86)&&de()}}function we(se,oe=!1){let ce=S(),Te=e.time;n.u.boxLit.value=Z(.156,1.449,s.wardrobeR.rotation.y);for(let Ne of[-1,1]){let et=s[Ne<0?"fastenerL":"fastenerR"],We=0;ce.pin===Ne||e.boxOpen||Ne<0&&e.restAt==="latch"?We=1:Ne===c&&u>0&&Te-u<.64&&(We=j(ze*Z(0,.59,Te-u))),et.rotation.x=oe?We*2.587:Le(et.rotation.x,2.587*We,22.781,se)}let _e=e.boxOpen?Z(.225,1.124,Te-e.bothAt):0;s.letterLid.rotation.x=-1.674*_e,g=oe?Number(ce.flap):Le(g,Number(ce.flap),7.461,se),s.flap.rotation.x=1.801*g,s.joinStick.visible=!ce.docked;let ge=s.concertina;if(!e.foldTaken){ge.visible=!0;return}ge.parent!==n.scene&&(n.scene.attach(ge),p={p:ge.position.clone(),q:ge.quaternion.clone()});let K=Te-e.foldPickup;if(!ce.docked&&K>1.631){ge.visible=!1;return}ge.visible=!0;let me=Z(0,.624,K),G=ce.docked?0:Z(.846,1.628,K),Me=B(.109+.067*G,-.114-.255*G,-.423+.092*G).applyQuaternion(l.quaternion).add(l.position),Se=new ft().setFromEuler(new qt(.521-.152*G,-.25,-.07,"YXZ")).premultiply(l.quaternion);if(ge.position.copy(p.p).lerp(Me,me),ge.position.y+=.179*j(ze*me),ge.quaternion.copy(p.q).slerp(Se,me),!ce.docked)return;let xe=Z(.046,.684,Te-e.fitted);ge.position.lerp(x,xe),ge.position.y+=.072*j(ze*xe),ge.quaternion.slerp(Se.setFromAxisAngle(b,ze),xe);let Ce=ce.draw*8,Xe=.03349;for(let Ne=0;Ne<9;Ne++){let et=s["pleat"+Ne],We=Pe(Ce-(Ne-1)),re=st(Ne,Ce),ne=j(We*ze),ue=.03+.064*st(2,re)+.05409*Be(0,re-2)+.0099*Z(7,8,re);et.position.set(0,.006*(Ne-re)-Xe*(Be(0,re-2.5)+.181*Z(7,8,re))+ne*.021,ue*xe),et.rotation.x=.557*Z(2,3,re)-.734*ne}}return{offer(){R(),O()},update:pe,pose:we,wake:de,thought:te,assistPose:D,onRest:F,onWard:he,returned:ee,pinPosition:C,restore(){we(1,!0)}}}var Mi=_r+2.16;function m0(i){let{api:e,s:t,walk:n,sound:r}=i,{parts:a,marks:s}=e,o=0,l=0,c=0,u=-1,h=-1,d=0,p=0;t.stair??=0,t.lowerOpen??=!1;let y=()=>t.world==="house"&&n.p.z>2.68,m=()=>t.stair<1?4.142-.061:!t.lowerOpen&&n.p.z<=Mi?Mi-.109:i.storefront?.limit||Mi;function f(w,I,N,U){let V=En-Yr*.5,Y=En+Yr*.5;if(w.z>_i){if(w.z>Mi&&i.storefront){i.storefront.bounds(w,I,N,U);return}w.x=Pe(w.x,Tn-Gu+I+.093,Tn+Gu-I-.093),w.z=st((t.lowerOpen?m():Mi-.109)-I,w.z),w.z>Mi-.49&&(N(w,-2,Mi,En-.691+2,0,I+.062),N(w,En+.691,Mi,1.68,0,I+.062),N(w,Tn-.686,Mi-.013,1.386*Ie(c),1.386*j(c),I+.047))}else w.x=Pe(w.x,-Jn+I+.063,Jn-I-.063),w.z=Be(w.z,-_i+I+.056);return N(w,-Jn,_i,Jn+V,0,.079+I),N(w,Y,_i,Jn-Y,0,.079+I),i.doors.gate<.16&&N(w,V,_i,Yr,0,.067+I),w}function g(w){if(i.doors.gate>.261||y()){for(let I of[1.58,2.192,2.746,3.309])w(.482,I);w(-.247,3.318),w(1.003,3.432),w(.276,3.727)}t.stair>=1&&(w(.35,7.342),w(.351,9.414),w(.351,10.412),i.storefront?.corners(w))}function x(w){if(w.z>19.18)return-2.816-.067*Z(19.18,19.38,w.z);let I=Pe((w.z-4.142)/.277,0,16),N=Math.floor(I);return-.176*(N+Z(.393,1,I-N))}function _(w,I,N){if(N.id==="realGate"||N.id==="realLatch")return!0;if((w.z-_i)*(I.z-_i)<0&&Fe(I.z-_i)>.018){let U=(_i-w.z)/(I.z-w.z),V=it(w.x,I.x,U),Y=it(w.y,I.y,U);if(Fe(V-En)>.536||i.doors.gate<.239||Y>2.185)return!1}if((w.z-Mi)*(I.z-Mi)<0&&Fe(I.z-Mi)>.14){let U=(Mi-w.z)/(I.z-w.z),V=it(w.x,I.x,U),Y=it(w.y,I.y,U);if(Fe(V-Tn)>.694||c<.29||Y>-2.816+2.133)return!1}return!0}function b(w){t.world==="house"&&(t.stair>=1||t.seenWell||(t.seenWell=!0,t.wellAt=t.time,r.play("stepOut","missingStep",1.391,.615),r.play("spook","missingStep",.84,.612,.424),r.play("paper","stairs",1.11,.747,.721),i.kick(.109),i.say("\u6211","\u6211\u521A\u624D\u5C31\u662F\u4ECE\u8FD9\u513F\u4E0A\u6765\u7684\u3002\u697C\u68AF\u5462\uFF1F",3.195,3,"well"),i.after(3.24,()=>{t.stair>0||(t.carrying?i.say("\u5988","\u770B\u65AD\u53E3\uFF0C\u6728\u5934\u5E95\u4E0B\u9732\u51FA\u6765\u7684\u3002",2.831,2,"well"):t.free||i.say("\u6211","\u5148\u628A\u5988\u4ECE\u7EB8\u5C4B\u63A5\u51FA\u6765\u3002",2.54,1))},"well")))}function P(){if(!(t.stair>0)&&!i.book?.wake()){if(n.p.z<2.71){n.moveTo([.485,3.446],s.missingStep.point,()=>P())||i.ui.hint("\u5148\u6253\u5F00\u5927\u95E8\u3002");return}b(!0),n.inspect("tear",[.217,.581,3.776],[.352,.016,4.171],48.31,{focus:.67}),t.tornPaper=!0,i.cancel("well"),i.sound.play("paper","missingStep",1.184,.746),!t.smoothStep&&(t.foundFold?i.say("\u6211","\u63A5\u7F1D\u4E00\u6837\u3002\u5230\u684C\u4E0A\u628A\u697C\u68AF\u88C5\u56DE\u7EB8\u5C4B\u8BD5\u8BD5\u3002",3.57,2,"well"):(i.say("\u6211","\u53F0\u9636\u662F\u4E00\u5F20\u7EB8\u3002\u8C01\u628A\u5B83\u6495\u4E0B\u6765\u4E86\uFF1F",3.36,2,"well"),t.carrying&&i.after(3.324,()=>{!t.foundFold&&t.stair===0&&(i.say("\u5988","\u6211\u6536\u7684\u3002\u85CF\u5728\u5367\u5BA4\u8863\u67DC\u7684\u6728\u76D2\u91CC\u3002",3.489,2,"well"),i.after(3.67,()=>{!t.foundFold&&t.carrying&&t.stair===0&&!i.active&&i.danger<.572&&(i.say("\u5988","\u6628\u665A\u6211\u542C\u89C1\uFF0C\u5B83\u5728\u697C\u4E0B\u4E00\u6237\u4E00\u6237\u5730\u6572\u95E8\u3002",3.638,2,"well"),i.sound.play("push","missingStep",.521,.681,2.527),i.sound.play("push","missingStep",.431,.717,2.869),t.knocking=!0)},"heard"))},"well")),i.checkpoint("\u697C\u68AF\u88AB\u6495\u4E0B\u6765\u4E86"))}}function E(){t.stair>0||(i.silent("well"),i.cancel("well"),t.stair=1e-4,t.stairAt=t.time,h=-1,t.stage=Be(3,t.stage),i.sound.play("paper","realGate",1.57,.62),i.sound.play("spook","realGate",.986,.843,.111),i.sound.play("scrape","realGate",1.34,.676,.897),i.kick(.209),i.checkpoint("\u7EB8\u697C\u68AF\u5C55\u5F00"))}function S(w){u!==w&&(u=w,Bp(u,(I,N,U,V,Y,q)=>{let X=a["stride"+I],$=a["rise"+I];X.position.set(Tn,N,U),X.rotation.x=V,$.position.set(Tn,Y,q)}),a.tornLip.visible=w<.53)}function T(){let w=t.store;if(!w?.entered&&!w?.opened&&!w?.rescued&&!t.carrying&&!t.lowerOpen&&t.world==="house"&&n.p.z<Mi){let N=t.restAt&&i.resting(t.restAt)?.name;i.say("\u6211",N?"\u5F97\u56DE"+N+"\u63A5\u5979\u3002":"\u6211\u4E0D\u80FD\u628A\u5988\u7559\u5728\u4E0A\u9762\u3002",2.519,2);return}if(!i.storefront){i.silent(),i.sound.play("brass","lowerKnob",1.076,.745),i.say("","\u300A\u638C\u5FC3\u300B\u7B2C\u4E00\u6BB5\u5230\u8FD9\u91CC\u3002\u4F60\u53EF\u4EE5\u56DE\u5230\u697C\u4E0A\u7EE7\u7EED\u63A2\u7D22\u3002",5.56,3),i.checkpoint("\u62B5\u8FBE\u88C1\u7F1D\u94FA");return}if(!i.lowerOverride?.()){if(t.lowerOpen&&n.p.z>Mi-.43&&n.p.z<Mi+1.562){i.ui.hint("\u5148\u79BB\u5F00\u95E8\u53E3\u3002");return}t.lowerOpen=!t.lowerOpen,i.sound.play("open","lowerKnob",1.37,.68),i.sound.play("brass","lowerKnob",.932,.719,.218),t.lowerOpen&&i.onLower?.()}}function v(){if(t.world!=="house"||t.ended)return;let w=n.zoom()?.id,I=i.offer;if(!(w&&w!=="tear")){if(t.stair===0&&(y()||i.doors.gate>.423)){let N={label:"\u697C\u68AF\u53E3",stand:[.481,3.463],priority:1.88,approachLabel:"\u8D70\u5230\u697C\u68AF\u53E3"};I("torn","missingStep",t.ps?.hook?"\u5C55\u5F00\u697C\u68AF":"\u67E5\u770B\u6495\u53E3",.223,1.88,P,N),w||I("stairs","stairs","\u770B\u770B\u697C\u68AF",.511,1.583,P,{...N,priority:-1.377,rh:.391})}else t.stair===1&&n.p.z<8.18&&n.p.z>2.83&&I("walkDown",[.35,-1.288,6.42],"\u6CBF\u7740\u697C\u68AF\u4E0B\u53BB",.61,4.51,()=>{n.moveTo([.384,9.392],s.lowerKnob.point)},{stand:[.351,9.307],label:"\u697C\u68AF",rh:.82,priority:-1.06});if(!(!y()||w)&&(n.p.z<5.2&&(I("meter","oldMeter","\u770B\u770B\u65E7\u7535\u8868",.207,1.55,()=>{i.sound.play("tick","oldMeter",.832,.724),i.say("\u6211",t.sawMeter?"\u8868\u9488\u6CA1\u8F6C\u3002\u5C4B\u91CC\u90A3\u4E9B\u706F\uFF0C\u5374\u8FD8\u4EAE\u7740\u3002":"\u642C\u5BB6\u524D\u5C31\u62C9\u8FC7\u95F8\u4E86\u3002",2.98),t.sawMeter=!0},{stand:[.842,3.281],priority:.15,rh:.278}),I("number","floorNumber","\u770B\u697C\u5C42\u724C",.202,1.592,()=>{i.say("\u6211","\u4E09\u697C\u662F\u5BB6\u3002\u518D\u5F80\u4E0B\u534A\u5C42\uFF0C\u662F\u5979\u7684\u94FA\u9762\u3002",3.351),t.ground=!0},{stand:[-.119,3.337]})),t.stair>=1&&n.p.z>5.3))for(let N of["lowerKnob","lowerLeaf"])I(N,N,t.lowerOpen?"\u63A9\u4E0A\u94FA\u95E8":"\u63A8\u5F00\u94FA\u95E8",N==="lowerKnob"?.18:.637,2.309,T,{rh:N==="lowerKnob"?.24:1,stand:n.p.z>Mi?[.519,12.573]:[.357,9.644],priority:.283,label:"\u88C1\u7F1D\u94FA"})}}function A(w){let I=n.p;if(t.world==="house"){if(t.stair>0&&t.stair<1){t.stair=Pe((t.time-t.stairAt)/3.86,1e-4);let N=Math.floor(t.stair*16);if(N>h){h=N;let U=Math.min(15,N);r.play("tap",[Tn,-.176*U,4.142+.277*U],.821,1.18-.033*N),N%4===0&&r.play("stepOut","stairs",.69,.86)}if(t.stair===1){if(i.kick(.154),r.play("door","stairs",1.18,.716),i.onUnfold?.(),t.carrying&&!t.store?.rescued){let U=t.trapped&&!t.open[t.trapped<0?0:1]||i.snag?.caught;i.say("\u5988",U?"\u5B83\u8FD8\u5173\u5728\u91CC\u9762\u3002\u54B1\u4EEC\u8D70\u3002":t.knocking?"\u697C\u68AF\u63A5\u597D\u4E86\u3002\u5B83\u4E5F\u80FD\u4E0B\u6765\u4E86\u3002":"\u522B\u843D\u4E0B\u4E1C\u897F\u3002\u697C\u4E0B\u5C31\u662F\u94FA\u5B50\u3002",2.836,2,"well")}i.checkpoint("\u697C\u9053\u901A\u4E86")}}S(t.stair),c=Le(c,t.lowerOpen?1.465:0,4.34,w),a.lowerDoor.rotation.y=-c,y()&&(I.z>3.413&&!t.seenWell&&t.stair===0&&b(),I.z>4.057&&t.stair>0&&!t.crossed&&(t.crossed=!0,t.carrying&&i.say("\u5988","\u90A3\u5E74\u4F60\u4E5F\u662F\u4ECE\u8FD9\u91CC\u5F80\u4E0B\u8DD1\u7684\u3002",3.068,2),i.checkpoint("\u4E0B\u697C")),I.z>6.067&&t.stair>=1&&!t.smelled&&(t.smelled=!0,i.sound.play("spook","lowerKnob",.629,.735),i.say("\u6211","\u2026\u2026\u7126\u7CCA\u5473\u3002",2.319,1)))}}function k(w){return t.world!=="house"||w.z<2.66?!1:(w.z<4.142||w.z>_r?i.sound.play("step",null,.88,.891):(i.sound.play("paper",null,.691,.689),i.sound.play("step",null,.861,.714,.026)),!0)}return{floor:x,end:m,bounds:f,corners:g,canSee:_,update:A,offer:v,deploy:E,inspect:P,outside:y,footfall:k,restore(){S(t.stair),c=t.lowerOpen?1.465:0,a.lowerDoor.rotation.y=-c},get lowerAngle(){return c}}}var i2={case:{point:[.041,.797,.409],yaw:0,stand:[.011,.942],name:"\u6728\u5323\u524D\u9762",verb:"\u628A\u5988\u653E\u5728\u5323\u524D"},edge:{point:[.725,.796,-.141],yaw:1.92,stand:[1.363,-.451],name:"\u6728\u5323\u80CC\u9762",verb:"\u8BA9\u5988\u53BB\u770B\u5C4B\u540E"},cup:{point:[.924,.871,-2.163],yaw:0,stand:[1.045,-1.574],name:"\u8336\u67DC",verb:"\u5750\u5728\u8336\u67DC\u4E0A"},shoes:{point:[-.832,.911,2.29],yaw:ze,stand:[-.809,1.563],name:"\u978B\u67DC",verb:"\u8BA9\u5988\u5728\u95E8\u53E3\u7B49"},bench:{point:[3.36,.911,2.112],yaw:ze,stand:[3.386,1.531],name:"\u88C1\u8863\u53F0",verb:"\u8BF7\u5988\u770B\u770B\u53F0\u9762"},bed:{point:[-3.046,.526,-.623],yaw:.45,stand:[-2.997,.103],name:"\u5E8A\u6CBF",verb:"\u8BA9\u5988\u5728\u5E8A\u8FB9\u6B47\u4F1A\u513F"}};function g0(i){let{api:e,s:t,walk:n}=i,{parts:r,camera:a}=e,s={...i2},o=0,l=!1,c=0,u=-1,h=_=>{let b=s[_];if(!b)return;let P=typeof b=="function"?b():b;return{...P,k:_,point:hn(P.point).clone()}};function d(_){let b=_.point.clone(),P=_.yaw,E=B(Ie(P),0,-j(P)),S=B(j(P),0,Ie(P)),T=b.clone().addScaledVector(S,.495).addScaledVector(E,.069);T.y+=.272;let v=b.clone().addScaledVector(S,.047);v.y+=.115;let A=b.clone().addScaledVector(S,_.k==="rail"?.191:.154);return A.y+=_.k==="rail"?.049:.019,_.k==="rail"&&(T.addScaledVector(S,.153),T.y+=.057,v.addScaledVector(S,.072)),{from:T,to:v,fov:41,offset:A,yaw:P}}function p(_=t.restAt){let b=h(_);if(!(!b||t.carrying||i.putPoint||!t.restAt)&&i.beforeTake?.(b)!==!1)return i.openPalm(b.point,_,d(b))}function y(_){if(t.restAt=_.k,t.carrying=!1,t.rested??={},t.rested[_.k]=(t.rested[_.k]||0)+1,i.putPoint=null,i.sound.play("tap",_.point,.46,1.26),n.unzoom(!0),!i.onRest?.(_)&&t.rested[_.k]===1){let b={shoes:"\u6162\u70B9\u5F00\u95E8\uFF0C\u522B\u78B0\u7740\u6211\u7684\u811A\u3002",case:"\u4F60\u7AD9\u90A3\u5934\uFF0C\u6211\u5728\u8FD9\u5934\u6276\u7740\u3002",cup:"\u522B\u628A\u8FD9\u4E24\u53EA\u676F\u5B50\u5206\u5F00\u88C5\u3002",bench:"\u773C\u955C\u76D2\u7559\u5728\u8FD9\u513F\u597D\u51E0\u5929\u4E86\u3002",edge:"\u6211\u77A7\u77A7\u94F0\u94FE\u8FD8\u5728\u4E0D\u5728\u3002",bed:"\u6211\u5750\u4E00\u4F1A\u513F\u3002\u4F60\u53BB\u5427\u3002"};i.say("\u5988",b[_.k]||"\u6211\u5728\u8FD9\u513F\u3002",2.59,1,"rest")}i.checkpoint("\u5988\u5988\u5728"+_.name)}function m(_){if(!t.carrying||i.putPoint||i.boarding||i.active)return;let b=h(_);if(!b||i.beforeRest?.(b)===!1)return;let P=d(b);if(j(b.yaw)*(n.p.x-b.point.x)+Ie(b.yaw)*(n.p.z-b.point.z)<.01&&b.stand){n.moveTo(b.stand,b.point)||i.ui.hint("\u5148\u4ECE\u53E6\u4E00\u8FB9\u7ED5\u8FC7\u53BB\u3002");return}if(i.threat.state==="reach"||i.threat.state==="snatch"){i.say("\u5988","\u5148\u79BB\u5B83\u8FDC\u4E00\u70B9\u3002",1.87,2,"rest");return}return l=!1,i.silent("rest"),i.putPoint={point:b.point,progress:0,...P},n.inspect("place",P.from,P.to,P.fov,{orbit:!1,lock:!0,focus:.471}),i.sound.play("cloth",b.point,.74,.907),{type:"place",verb:"\u6276\u5979\u7AD9\u7A33",sticky:!0,tick(S,T){let v=Pe(T.time/1.778);return i.putPoint&&(i.putPoint.progress=Zn(v)),T.progress=v,v>.674&&!T.sound&&(i.sound.play("rustle",b.point,.61),T.sound=!0),v>=1},done(){y(b)},release(){i.putPoint=null,n.unzoom(!0)}}}function f(){if(i.active||!t.carrying)return;if(l=!l,!l){u=-1;return}if(u=t.time+6.33,t.lookUntil=u,i.talkTo?.())return;let _;t.metEyes?t.found.boot?_="\u4F60\u8FD8\u8BB0\u5F97\u90A3\u53CC\u5C0F\u7EA2\u978B\u5417\uFF1F":t.gate<.2&&i.threat.state==="barred"?_="\u628A\u95E8\u95E9\u62D4\u4E86\u3002\u6211\u4EEC\u8D70\u3002":t.wet?_="\u6E7F\u68C9\u8884\u5F88\u6C89\u3002\u90A3\u5E74\u6211\u5DEE\u70B9\u62B1\u4E0D\u52A8\u4F60\u3002":_="\u4F60\u5C0F\u65F6\u5019\u6015\u9ED1\uFF0C\u8D70\u5230\u54EA\u513F\uFF0C\u90FD\u8981\u634F\u7740\u6211\u7684\u624B\u3002":_="\u8BA9\u5988\u770B\u770B\u4F60\u3002\u624B\u8155\u4E0A\u8FD9\u6839\u7EBF\uFF0C\u8FD8\u6234\u7740\u5462\u3002",i.say("\u5988",_,void 0,2,"mother"),t.metEyes=!0}function g(){if(!(t.world!=="house"||i.boarding||i.putPoint)){if(t.restAt&&!t.carrying){let _=h(t.restAt);_&&!i.suppressRest?.()&&i.offer("bring",()=>Rt(r.ma,0,.888,.013),"\u6309\u4F4F \xB7 \u63A5\u56DE\u638C\u5FC3",.098,1.72,()=>p(_.k),{stand:_.stand,priority:2.64,rh:.116,down:!0,label:"\u5988\u5988"});return}if(!(!t.carrying||n.zoom())){i.offer("whisper","eyes",l?"\u653E\u4F4E\u624B\u638C":"\u770B\u770B\u5988\u5988",l?.126:.049,.738,f,{manualOnly:!0,priority:3.348,rh:l?.176:.063,always:!0});for(let _ of Object.keys(s)){let b=h(_);!b||i.hidePlace?.(b)||b.visible===!1||_==="case"&&n.p.z<.34||_==="edge"&&n.p.z>.48||_==="bed"&&n.p.x>-2.1||i.offer("put"+_,b.point,i.placeVerb?.(b)||b.verb,.141,b.reach||1.425,()=>m(_),{priority:.711,stand:b.stand,label:b.name,hiddenFar:!0,rh:.087})}}}}function x(_){l&&(!t.carrying||t.time>u||i.active||n.zoom()||n.v.lengthSq()>.25)&&(l=!1),i.talk=Le(i.talk||0,l?1:0,5.21,_)}return i.resting=h,i.showMom=()=>{l||(l=!0,u=t.time+3.018)},{add:(_,b)=>s[_]=b,rest:h,put:m,pickup:p,heart:f,offer:g,update:x,shoot:d}}var sc=[-2.417,-1.061],Lh=[-3.491,.874],n2=[1.24,-1.373],r2=[3.74,1.615],a2=[-.951,1.704];function v0(i){let{s:e,walk:t,api:n,sound:r}=i,{parts:a,base:s,marks:o,camera:l}=n,c=-2,u=null,h=null,d=0,p=0;e.draw??=.34,e.ward??=[0,0];function y(){let k=e.draw>.69;r.play("push","nightGrip",.78,k?.85:1.34),r.play("brass","nightGrip",.64,1.061,.32),e.draw=k?0:1,k&&t.zoom()?.id==="drawer"&&t.unzoom(),!k&&!e.shears&&(t.inspect("drawer",[-2.38,1.177,-1.322],[-2.38,.661,-1.546],42,{focus:.567}),i.first("foundTool",()=>i.after(.559,()=>{t.zoom()?.id==="drawer"&&!e.shears&&!e.free&&i.say("\u6211","\u5979\u8FDE\u526A\u5200\u628A\u4E5F\u8981\u7528\u5E03\u88F9\u4E00\u5708\u3002",2.764,1,"shears")},"hearMetal")))}function m(){e.shears||(i.silent("shears"),i.cancel("hearMetal"),e.shears=!0,c=e.time,e.draw=1,u=a.shears.getWorldPosition(B()),r.play("brass","shearGrip",.9,.941),r.play("cloth","shearGrip",.51,.98,.175),i.after(.416,()=>{t.zoom()?.id==="drawer"&&t.unzoom()},"toolAway"),e.free?i.say("\u6211","\u8FD8\u662F\u5E26\u7740\u5427\u3002",1.677):(i.say("\u6211","\u526A\u5F00\u7EA2\u7EBF\uFF0C\u5979\u5C31\u80FD\u51FA\u6765\u4E86\u3002",2.766,2,"shears"),i.after(2.852,()=>{e.free||i.say("\u5988","\u5C0F\u6EE1\uFF0C\u7559\u5F97\u4F4F\u7EBF\uFF0C\u5C31\u7559\u7740\u3002",2.512,1,"snag")},"saveThread")),i.checkpoint("\u62FF\u5230\u5988\u5988\u7684\u526A\u5200"))}function f(k){let w=k?"R":"L",I=e.ward[k]===0;if(!I&&k===1&&e.restAt==="latch"){i.say("\u5988","\u54CE\uFF01\u5148\u8BA9\u6211\u51FA\u6765\u3002",2.094,2);return}let N=t.p.x-(k?-4.327:-2.66),U=t.p.z-1.978;if(I&&Math.hypot(N,U)<1.057&&t.p.z>.91){if(t.moveTo(Lh,o["knob"+w].point,()=>f(k)))return;i.ui.hint("\u5F80\u540E\u9000\u4E00\u70B9\uFF0C\u8BA9\u67DC\u95E8\u6253\u5F00\u3002");return}e.ward[k]=I?1:0,r.play(I?"open":"hinge","knob"+w,1.16,k?.961:.79),r.play(I?"tap":"door","knob"+w,.578,.91,.354),I&&i.onWard?.(k)}function g(){r.play("tag","bareHanger",.69,.739),i.say("\u6211",e.held&&i.threat.state!=="stuck"?"\u522B\u7684\u8863\u67B6\u4E0A\u90FD\u6CA1\u6C34\uFF0C\u53EA\u6709\u8FD9\u53EA\u5728\u6EF4\u3002":"\u6E7F\u7684\u3002\u5988\u4ECA\u5929\u51FA\u53BB\u8FC7\uFF1F",3.27),e.wet=!0}function x(){d>0||i.useTea?.()||(d=2.679,e.tea=!0,r.play("brass","cupLip",.76,.73),e.carrying?(i.say("\u5988","\u6162\u70B9\uFF0C\u70EB\u3002",1.497,2),i.after(1.677,()=>i.say("\u6211","\u5988\uFF0C\u4F60\u5012\u4E86\u4E24\u676F\u3002",2.31,1))):i.say("\u6211","\u8FD8\u662F\u70ED\u7684\u3002\u5979\u77E5\u9053\u6211\u8981\u6765\u3002",2.867,1),i.after(2.29,()=>r.play("tap","cupLip",.69,.857)))}function _(){i.useIron?.()||p>0||(p=1.03,e.iron=!0,r.play("scrape","ironGrip",.397,1.2),r.play("step","ironGrip",.604,.831,.35),i.say("\u6211","\u8FD8\u8FD9\u4E48\u6C89\u3002\u6211\u5C0F\u65F6\u5019\u4E24\u53EA\u624B\u624D\u63D0\u5F97\u8D77\u6765\u3002",2.743,1,"iron"))}function b(){r.play("cloth","pillow",.84,.893),!e.shears&&!e.free?(i.say("\u6211","\u6795\u5957\u8865\u8FC7\uFF0C\u9488\u7EBF\u653E\u5728\u5E8A\u5934\u67DC\u4E86\u3002",3.189),e.snipHint=!0):e.carrying?i.say("\u5988","\u4F60\u90A3\u53EA\u6795\u5934\uFF0C\u6211\u6CA1\u6536\u3002",2.56):i.say("\u6211","\u5979\u603B\u7761\u5DE6\u8FB9\uFF0C\u53F3\u8FB9\u662F\u7559\u7ED9\u6211\u7684\u3002",2.886)}function P(){r.play("paper",[-1.551,1.131,2.209],.783,.804),e.sealed?i.say("\u6211","\u9001\u4E0B\u697C\u7684\u90FD\u5C01\u597D\u4E86\u3002",1.981):(e.sealed=!0,i.say("\u6211","\u7BB1\u5B50\u90FD\u88C5\u597D\u4E86\u3002\u53EA\u5269\u90A3\u5EA7\u7EB8\u623F\u5B50\u3002",2.923,1),!e.shears&&!e.free&&i.after(3.151,()=>{!e.shears&&!e.free&&i.say("\u6211","\u526A\u5200\u6CA1\u88C5\u7BB1\u3002\u6628\u665A\u5979\u5728\u5E8A\u8FB9\u8865\u8896\u5B50\u3002",3.21)}))}function E(){if(e.world!=="house")return;let k=i.offer,w=t.zoom()?.id;if(w&&w!=="drawer")return;let I=e.draw>.691;if(k("drawerNight","nightGrip",I?"\u63A8\u56DE\u62BD\u5C49":"\u62C9\u5F00\u5E8A\u5934\u67DC",.177,1.633,y,{rh:.147,stand:sc,label:"\u5E8A\u5934\u67DC",priority:1.16}),!e.shears&&I&&a.nightDrawer.position.z>-1.51?(k("shears","shearGrip","\u62FF\u8D77\u88C1\u8863\u526A",.115,1.601,m,{stand:sc,label:"\u88C1\u8863\u526A",priority:2.7}),k("blades","shearPoint","\u62FF\u8D77\u88C1\u8863\u526A",.096,1.606,m,{stand:sc,priority:1.923})):!I&&!e.shears&&k("peek","shearGrip","\u62C9\u5F00\u62BD\u5C49\u770B\u770B",.101,1.634,y,{stand:sc,label:"\u5E8A\u5934\u67DC",priority:1.31}),!w){for(let N=0;N<2;N++){let U=N?"R":"L",V=N?1:-1,Y=e.ward[N]?"\u5408\u4E0A\u8863\u67DC":"\u62C9\u5F00\u8863\u67DC";k("openCabinet"+U,"knob"+U,Y,.147,2.141,()=>f(N),{stand:Lh,label:"\u8001\u8863\u67DC",rh:.31,priority:.946}),k("panels"+U,()=>Rt(a["wardrobe"+U],V*.4,1.094,-.036),Y,.33,2.061,()=>f(N),{stand:Lh,label:"\u8001\u8863\u67DC",rh:.774,priority:-.238})}e.ward[0]&&k("hanger","bareHanger","\u6478\u4E00\u6478\u8863\u67B6",.171,1.91,g,{stand:[-3.276,1.365],priority:1.618,label:"\u7A7A\u8863\u67B6"}),k("pillow","pillow","\u6478\u6478\u6795\u5934",.276,2.274,b,{stand:[-3.321,-.112],rh:.211,label:"\u7761\u75D5",priority:-1.173}),!e.cupHeld&&d<=0&&k("drink","cupLip",i.teaVerb?.()||"\u8BD5\u8BD5\u8336\u6E29",.133,1.447,x,{stand:n2,label:"\u4E24\u676F\u8336",priority:.616}),e.ironHeld||k("pressIron","ironGrip",i.ironVerb?.()||"\u62AC\u8D77\u71A8\u6597",.139,1.6,_,{stand:r2,label:"\u71A8\u6597",priority:.461}),k("movingBox",[-1.592,1.047,2.33],"\u770B\u642C\u5BB6\u7BB1",.226,1.86,P,{stand:a2,label:"\u642C\u5BB6\u7BB1",priority:-.443})}}function S(k,w,I){a.shearBlade.rotation.y=I*.289,a.shears.quaternion.copy(k),a.shears.position.copy(w),a.shears.updateMatrixWorld(!0)}function T(k){if(e.shears){let w=a.shears,I=e.time-c,N=i.active?.type==="snip"?i.active:null;w.parent!==n.scene&&(n.scene.attach(w),u=w.position.clone(),h=w.quaternion.clone());let U=new ft,V=new qt;if(i.pinPosition?.(w,U))w.visible=!0;else if(N){w.visible=!0;let Y=N.target.id==="ma"||N.target.id==="trace0"?o.wrist1.point:N.target.point,q=Z(0,.41,N.progress),X=1-Z(.48,1,N.progress),$=B(.129,-.092,-.177).applyQuaternion(l.quaternion).add(l.position),ee=Y.clone().sub($).normalize(),he=Y.clone().addScaledVector(ee,-.13);U.setFromUnitVectors(B(0,0,-1),ee),U.multiply(new ft().setFromAxisAngle(B(0,0,1),-.42)),S(U,$.lerp(he,q),X)}else if(I<1.538&&c>0){w.visible=!0;let Y=Z(0,.58,I),q=Z(.757,1.538,I),X=B(.064+.132*q,-.088-.213*q,-.327+.179*q).applyQuaternion(l.quaternion).add(l.position),$=u||X;U.setFromEuler(V.set(.349,.564+.136*Y,-.773,"YXZ")).premultiply(l.quaternion);let ee=$.clone().lerp(X,Y);ee.y+=.041*j(Y*ze),h&&U.copy(h.clone().slerp(U,Y)),S(U,ee,.089+.391*Y)}else w.visible=!1}if(d>0&&!e.cupHeld){let w=2.679-d,I=a.teaCup,N=B(.038,-.148,-.334).applyQuaternion(l.quaternion).add(l.position),U=Z(.09,.87,w)*(1-Z(1.626,2.611,w));I.position.copy(s.teaCup.p).lerp(N,U),I.position.y+=.11*j(U*ze),I.rotation.y=s.teaCup.r.y+U*(t.angle()-.196)}else e.cupHeld||(a.teaCup.position.copy(s.teaCup.p),a.teaCup.quaternion.copy(s.teaCup.q));if(!e.ironHeld&&(a.iron.position.copy(s.iron.p),p>0)){let w=j(p/1.03*ze);a.iron.position.y+=w*.069,a.iron.position.x+=w*.041}}function v(k){d=Be(0,d-k),p=Be(0,p-k);let w=-1.746+e.draw*.35;a.nightDrawer.position.z=Le(a.nightDrawer.position.z,w,7.872,k);for(let I=0;I<2;I++){let N=a["wardrobe"+(I?"R":"L")];N.rotation.y=Le(N.rotation.y,e.ward[I]*(I?1.651:-1.651),5.87,k)}}function A(k,w,I,N){if(e.world!=="inside"){for(let U=0;U<2;U++){let V=a["wardrobe"+(U?"R":"L")];if(Fe(V.rotation.y)<.168)continue;let Y=U?.833:-.833;N(k,U?-4.341:-2.653,1.978,Y*Ie(V.rotation.y),-Y*j(V.rotation.y),w+.029)}a.nightDrawer.position.z>-1.564&&N(k,-2.576,a.nightDrawer.position.z+.032,.39,0,w+.017)}}return{offer:E,update:v,pose:T,coll:A,pullDrawer:y,take:m,robeDoor:f,restore(){v(1),c=-2,d=0}}}function y0(i){let{s:e,walk:t,sound:n,ui:r}=i,a=()=>e.snag,s=()=>e.time-(a()?.start??1e9),o=()=>e.world==="house"&&!e.huge&&e.hunt.phase==="stuck"&&e.held&&e.latched,l=Array.from({length:7},()=>B()),c=l.map(()=>B()),u=B(),h=B(),d=B(),p=B(),y=B(),m=new ft,f=new ht,g=B(-.036,.164,.006),x=B(-.009,.112,.014),_=B(),b=B(),P=0,E=0,S=0,T=0,v=0,A=!1,k=0,w=0,I=0,N=B(.524,.078,2.579),U=[[.524,.021,2.705],[.524,.029,2.527],[.154,.078,1.663],[-.299,.092,.986],[-.604,.394,.702],[-.721,.896,.54],[-.745,.922,.124]],V=()=>!!a()&&a().stop==null&&o()&&!a().caught,Y=()=>V()?s():-1;function q(C){a()||!o()||e.free||(e.snag={start:e.time,reason:C,stop:null,pressed:0,caught:!1},n.play("scrape","realRim",1.23,.67,.27),n.play("drip","miniRim",.86,.892,.48))}function X(){if(!V())return;let C=a();C.pressed||(C.stop=e.time)}function $(){let C=a();C&&(C.stop==null&&(C.stop=e.time),i.active?.type==="wedge"&&i.release(!0),C.caught&&(C.caught=!1,C.loose=e.time,n.play("tear","miniRim",.841,.831),n.play("clothHit","realRim",1.051,.548,.111),i.kick(.136)))}let ee=()=>o()&&a()?.caught;function he(C){return!o()||!a()?!1:a().caught||V()&&a().pressed?!0:V()&&s()<4.918&&C!=="gate"&&C!=="ceiling"?(e.hunt.pending=C,(C==="machine"||C==="loose")&&X(),!0):!1}function F(C,L){if(V()&&(C===1&&!L||C!==1&&L)){let H=a();H.pressed||(X(),H.bait=C-1,n.play("cloth","miniRim",.912,.776),s()>1.39&&i.first("decoy",()=>i.say("\u6211",C===1?"\u706F\u4E00\u706D\uFF0C\u5B83\u5C31\u7F29\u56DE\u53BB\u4E86\u3002":"\u5B83\u5F80\u4EAE\u5904\u53BB\u4E86\u3002",2.517,2,"fear")))}}function D(C){if(!V()||P<.052)return;let L=a();return L.pressed=e.time,L.probe=Math.min(Y(),6.83),A=C,S=0,C?t.inspect("snag",[.172,1.185,.064],[.059,.893,-.177],39.7,{speed:8.92,orbit:!1,lock:!0,focus:.394}):t.inspect("snag",()=>{let H=l[6];return _.set(H.x-.309,.645+H.y*.45,H.z-.488)},()=>{let H=l[6];return b.set(H.x-.034,.103+H.y*.689,H.z+.089)},51.4,{speed:9.472,orbit:!1,lock:!0}),i.cancel("pin"),i.silent("snag"),i.silent("fear"),r.hint(""),n.play("cloth",C?"miniRim":"realRim",1.23,.668),{type:"wedge",verb:"\u585E\u8FDB\u95E8\u5E95",cancelOnWalk:!0,tick(H,M){return V()?(M.progress=Pe(M.time/1.317),M.time>.542&&!M.heavy&&(M.heavy=!0,n.play("rustle","miniRim",1.351,.566),n.play("clothHit","realRim",1.27,.476,.124),i.kick(.104)),M.progress===1):(i.release(!0),!1)},release(H,M){L.pressed=0,t.zoom()?.id==="snag"&&t.unzoom(!0),!H&&M.time<1.203&&r.hint("\u6309\u4F4F\uFF0C\u76F4\u5230\u8896\u53E3\u54AC\u8FDB\u95E8\u7F1D\u3002",2.69),L.start=e.time-Math.min(6.14,L.probe)},done(){L.pressed=0,L.caught=e.time,L.stop=e.time,e.hunt.pending=!1,L.lastFacing=C,C||(e.sawBloom=!0,i.wet?.(l[6],.67)),i.after(.625,()=>{t.zoom()?.id==="snag"&&t.unzoom(!0)},"wedgeLift"),n.play("latch","realKnob",1.063,.546),n.play("scrape","realRim",1.572,.476,.081),i.kick(.217),i.say("\u5988","\u5361\u4F4F\u4E86\u3002\u5148\u522B\u62D4\u95E8\u95E9\u3002",2.869,3,"fear"),C||i.after(.873,()=>{ee()&&!e.free&&!e.traced&&Math.cos(t.pose()[2])<-.41&&!t.zoom()&&!t.approach()&&r.hint(r.touch?"\u70B9\u56DE\u5934\uFF0C\u770B\u770B\u7EB8\u5C4B\u3002":"\u7A7A\u683C\u3000\u8F6C\u56DE\u7EB8\u5C4B",3.38)},"turnDesk"),i.after(2.93,()=>{ee()&&!e.free&&!t.approach()&&!i.active&&(!C&&!e.traced?(i.say("\u6211","\u90A3\u6735\u82B1\u2026\u2026\u5988\uFF0C\u4F60\u7ED9\u5B83\u8865\u8FC7\u8896\u53E3\uFF1F",3.091,1,"snag"),i.after(3.179,()=>{!e.free&&!t.zoom()&&!e.traced&&i.say("\u5988","\u5148\u5E2E\u5988\u677E\u5F00\u8FD9\u6839\u7EBF\u3002",2.328,1,"snag")},"threadHint")):i.say("\u6211","\u5148\u677E\u5F00\u5979\u7684\u8896\u7EBF\u3002",2.35,1,"snag"))},"return"),i.checkpoint("\u5927\u8863\u5939\u5728\u95E8\u5E95")}}}function W(C){!a()&&o()&&!e.free&&e.time-e.helpAt>=3.769&&e.time-e.helpAt<12.641&&t.p.z<1.49&&Math.abs(t.p.x)<1.891&&q("slip");let L=a();if(!L)return;let H=L.pressed?L.probe:s(),M=H>=0&&L.stop==null;!o()&&(M||L.caught)&&$();let z=i.active?.type==="wedge"&&V();L.pressed&&!z&&(L.pressed=0),H>1.386&&!L.heard&&V()&&!z&&(L.heard=e.time,n.play("rustle","realRim",1.47,.464),n.play("drip","miniRim",1.021,.847,.422),Math.abs(t.p.x)<1.24&&t.p.z<1.496&&!t.zoom()&&i.say("\u5988","\u522B\u52A8\u3002\u4F60\u811A\u540E\u9762\u3002",2.442,3,"fear")),V()&&H>3.39&&!L.extended&&!z&&(L.extended=e.time,n.play("scrape","realRim",1.481,.546),n.play("stepOut",[.59,.11,1.114],.84,.623,.276),n.play("breath",[.262,.149,.613],.723,.654,.496),i.wet?.(l[3],-.59),i.wet?.(l[5],-1.23)),V()&&H>8.975&&!z&&(e.l[1]&&i.threat.choose()===1&&(i.power.toggle(1,!1,"coat"),n.play("switch","glow0",1.061,.711),n.play("clothHit","miniRim",.9,.721,.153),i.kick(.127),L.dark=!0,mt(t.p,{x:0,z:0})<2.48&&i.say("\u6211","\u5B83\u5728\u627E\u90A3\u76CF\u706F\u3002",2.471,2,"fear")),X());let Q=Z(.025,1.426,H),O=Z(2.986,5.412,H),de=Z(6.408,8.991,H),te=L.stop==null?0:Z(.031,1.273,e.time-L.stop),pe=z?i.active.progress:0;L.caught&&(pe=1),S=Le(S,pe,13.47,C);let we=Z(.41,.968,S),se=1-te;if(v=L.caught?1-Z(.103,.58,e.time-L.caught):0,k=z?Z(.106,.394,pe):v,w=we,P=Be(.139*+!!L.caught,Q*se),E=O*se*(1-we),I=de*se*(1-we),T=Le(T,V()?Z(.311,2.49,H)*(1-we):0,5.53,C),P<.002&&!k)return;let oe=E,ce=I,Te=P*(1-we),_e=j(H*2.69)*.089+j(H*7.43)*.041;for(let ge=0;ge<7;ge++){let K=ge/6,me=Z(.024,.237,K),G=l[ge];G.copy(N),G.x+=.134*K*P+_e*Te*K*K+.212*j(ze*K)*oe,G.z-=K*(.659*Te+.064+.931*oe),G.y=.024+.074*Te*me+.026*oe*j(K*ze*3+H*1.6)+.246*Te*K**4*(.66+.34*j(H*3.91));let Me=U[ge],Se=Z(.021+.138*K,.631+.357*K,ce);G.x=it(G.x,Me[0]+.037*j(H*3.15+2*K)*K,Se),G.y=it(G.y,Me[1]+.037*j(H*4.7)*K*K,Se),G.z=it(G.z,Me[2],Se*Z(.083,.853,ce)),L.bait&&(G.x+=L.bait*te*1.745*K*(1-te)),ge===0&&(G.y=.026,G.z=2.709),ge===1&&(G.z=2.522),L.caught&&(G.x+=.031*Ie(K*3.26),G.z=2.549+.079*Ie(K*ze),G.y=.027+.009*j(K*ze)),c[ge].set(G.x*Qt,Cn+G.y*Qt,Rn-G.z*Qt)}}function ie(C){return P<.002||!o()?!1:(C.sneak(l,c,w,P),!0)}function fe(C,L,H){return k<.003||!o()?!1:(A?H(.652+.071*k,1):H(.073+.222*k-.16*w,0),A?(y.copy(c[6]),y.y+=.009,y.z+=.011,y.x-=.143*(1-k),y.z+=.28*(1-k),y.y+=.242*(1-k),u.set(.392,-1.093,-.357).normalize(),p.set(-.12,-.185,-1)):(y.copy(l[6]),y.x+=.013,y.z+=.069-.111*w,y.y+=.098-.063*w,y.x+=.268*(1-k),y.z-=.531*(1-k),u.set(-.464,-.731+.532*w,.961).normalize(),p.set(.061,-1,-.169)),d.crossVectors(u,p).normalize(),p.crossVectors(d,u).normalize(),m.setFromRotationMatrix(f.makeBasis(d,u,p)),L.quaternion.copy(m),L.position.copy(y).sub(h.copy(A?g:x).applyQuaternion(m)),L.scale.setScalar(1),L.updateMatrixWorld(!0),!0)}function R(){if(!V()||P<.36||e.shears&&t.zoom()?.id==="drawer")return;let C="\u6309\u4F4F \xB7 \u628A\u8896\u53E3\u538B\u56DE\u53BB";i.offer("crease",()=>c[6],C,.039,1.49,()=>D(!0),{down:!0,high:!0,priority:2.76,rh:.054,hiddenFar:!0}),i.offer("stem",()=>c[4],C,.052,1.49,()=>D(!0),{down:!0,high:!0,priority:1.97,rh:.043,hiddenFar:!0}),I<.24&&i.offer("wetCuff",()=>l[6],C,.299,2.678,()=>D(!1),{down:!0,high:!0,priority:2.69,rh:.327,hiddenFar:!0})}return{start:q,wind:X,update:W,pose:ie,hands:fe,release:$,offer:R,deflect:F,delayed:he,get caught(){return!!ee()},get hush(){return T},get phase(){return Y()},get tip(){return c[6]},get wet(){return l[6]}}}var x0=Yt(15978879,14),Ih=Yt(15247683,14),_0=Yt(11362849,9),zh=Yt(7701850,9),s2=Yt(12224854,14),o2=Yt(7557186,9),l2=Yt(15116649,9),b0=Yt(10171938,9),c2=Yt(4796451,13),u2=Yt(11763782,5);function w0(i,e,t,n){let r=[],a=[],s=[],o=[],l=[];function c(k,w,I,N,U,V,Y){let q=Pe(w/789,.002,.9998),X=(k/514+1)%1,$=st(t-1,Math.floor(q*t)),ee=st(n-1,Math.floor(X*n)),he=(n+1)*$+ee,F=he+1,D=he+n+1,W=D+1,ie=X*n-ee,fe=q*t-$;s.push(3*he,3*(ie<fe?D:F),3*W,1-Be(ie,fe),Math.abs(ie-fe),st(ie,fe),I*.001,3*F,3*D),a.push(N,U,V),l.push(k*.001,w*.001),r.push(Y)}function u(k,w,I){for(let N=0;N<I;N++){let U=k+N,V=k+(N+1)%I;o.push(w+N,w+(N+1)%I,V,w+N,V,U)}}function h(k,w,I,N=4){let U;for(let V=0;V<k.length;V++){let[Y,q,X]=k[V],$=r.length,ee=k[Be(0,V-1)],he=k[st(V+1,k.length-1)],F=Math.atan2(he[1]-ee[1],he[0]-ee[0]),D=.87+.13*j(V*2.16+q*.273);for(let W=0;W<N;W++){let ie=W*xi/N,fe=Ie(ie),R=j(ie),C=j(F)*fe,L=-Ie(F)*fe;c(Y+w*C,q+w*L,X+w*R,C,L,R,qi(I,D*(.82+.18*R)))}V>0&&u($,U,N),U=$}}function d(k,w,I,N,U,V,Y,q,X=5){let $=[];for(let ee=0;ee<=X;ee++){let he=ee*xi/X,F=I*Ie(he),D=N*j(he);$.push([k+F*Ie(U)-D*j(U),w+F*j(U)+D*Ie(U),V+.35*j(3*he)])}h($,Y,q,4)}for(let k of[739,778]){let w=[];for(let I=0;I<=n;I++)w.push([I*514/n,k+.9*j(I*.628),.83]);h(w,1.263,k>760?s2:o2,5)}for(let k=0;k<30;k++){if(k===4||k===22)continue;let w=k*514/30,I=756+2.17*j(k*.916);h([[w,I,-.52],[w+1,I+.849,1.346],[w+9.6,I+.19,1.399],[w+11,I-.453,-.81]],1.128,k===3||k===21?b0:l2,4)}let p=26,y=688;for(let k=0;k<8;k++){let w=k*xi/8+.266+.093*j(k*2.17),I=Ie(w),N=j(w),U=[24.1,24.9,21.7,24.6,23.6,26.22,17.1,25.8][k],V=k===6?_0:k%3?x0:Ih,Y=(X,$,ee)=>[p+X*I-$*N,y+X*N+$*I,ee],q=[Y(2,0,-.67),Y(7,-1.83,1.53),Y(U*.71,-3.3,2.416),Y(U,-.063,2.223),Y(U*.76,3.52,2.28),Y(6,1.76,1.53),Y(2,-.19,-.79)];h(q,1.82,V,5),h([Y(3,0,-.64),Y(U*.53,0,1.81),Y(U*.95,0,2.37),Y(U+2.1,0,-.64)],1.27,k%2?Ih:x0)}d(p,y,4.7,4.5,0,2.16,2.116,_0,10),d(p,y,2.47,2.19,.7,3.94,1.91,Ih,7),h([[28,683,0],[30,674,1.7],[30,658,1.45],[23,645,1.84],[27,631,-.4]],1.74,zh,5),d(20,650,9,3,.67,1.64,1.83,zh),d(36,654,11,2.7,.97,1.44,1.46,zh);for(let k=0;k<2;k++){let w=k?-41:-38,I=k?667:714,N=[[12,0],[13,2],[12,5],[10.54,5.6],[9,3.3],[7.6,3.2],[6.1,4.1],[.1,4.28]],U=0;for(let V=0;V<N.length;V++){let Y=r.length,[q,X]=N[V];for(let $=0;$<16;$++){let ee=$*xi/16,he=Ie(ee),F=j(ee),D=V<2?.913:.271;c(w+he*q,I+F*q,X,he*D,F*D,V<2?.21:.949,V===2||V===3?u2:c2)}V&&u(Y,U,16),U=Y}for(let V of[-1,1])h([[w-4,I-3*V,2.7],[w-3,I-2*V,5.1],[w+3,I+2*V,6.06],[w+4,I+3*V,2.61]],1.049,b0)}let m=vh(i,r.length,o,k=>r[k]);m.uv.set(l),m.mesh.visible=!1;let f=new Float32Array(s),g=new Float32Array(a),x=e.pos,_=e.nrm,b=B(),P=B(),E=B(),S=B(),T=B(),v=B();function A(k){m.mesh.visible=!0;for(let w=0,I=0;w<f.length;w+=9,I+=3){let N=f[w],U=f[w+1],V=f[w+2],Y=f[w+3],q=f[w+4],X=f[w+5];T.fromArray(_,N).multiplyScalar(Y).addScaledVector(P.fromArray(_,U),q).addScaledVector(P.fromArray(_,V),X).normalize(),v.fromArray(x,N).multiplyScalar(Y).addScaledVector(P.fromArray(x,U),q).addScaledVector(P.fromArray(x,V),X),v.addScaledVector(T,f[w+6]*k).toArray(m.pos,I),E.fromArray(x,f[w+7]).sub(P.fromArray(x,N)).normalize(),S.crossVectors(T,E).normalize(),b.copy(E).multiplyScalar(g[I]).addScaledVector(S,g[I+1]).addScaledVector(T,g[I+2]).normalize().toArray(m.nrm,I)}m.dirty()}return{render:A,mesh:m.mesh}}var M0=Yt(2765870,25),Dh=Yt(3682858,9),S0=Yt(10846286,9),h2=Yt(4006168,14),d2=Yt(1248778,25),Uh=B(0,1,0),d5=B(0,0,1),p2=B(1,0,0);function Nh(i,e=!1){let t=e?32:54,n=e?20:44,r=bi(i,t,n,.093,(fe,R)=>{let C=Math.round(fe*t),L=Math.round(R*n),H=C===t||C===t-5?Dh:(C===t-1||C===t-4)&&L%3!==0?S0:C>=t-7?Dh:M0;return qi(H,.88+.098*Ie(R*xi*11-fe*2.42)+.109*j(fe*34+R*xi*2))},{len:.968,circ:.6,cast:e}),a=bi(i,11,n,.089,(fe,R)=>qi(fe<.51?d2:h2,.317+.428*fe+.089*Ie(8*R*ze)),{len:.53,circ:.53}),s=bi(i,4,n,.089,(fe,R)=>qi(Dh,.73+.25*j(R*6.28*6+1.24)),{len:.035,circ:.6,cast:e}),o=!e&&w0(i,r,t,n),l=bi(i,t,4,.0024,Yt(5329219,9),{len:.87}),c=[];if(!e)for(let fe=0;fe<4;fe++)c.push(bi(i,8,4,.00167,fe===2?S0:M0,{len:.095}));let u=[r,a,s,l,...c].map(fe=>fe.mesh),h=B(),d=B(),p=B(),y=B(),m=B(),f=B(),g=B(),x=B(),_=B(),b=B(),P=B(),E=B(),S=B(),T=B(),v=!1,A=1,k=0,w=0,I=B(),N=1,U=0,V=new gr([],!1,"centripetal"),Y=new Float32Array((t+1)*(n+1)*6),q=0,X=1,$=1,ee=1;for(let fe=0;fe<=t;fe++){let R=fe/t,C=Z(.837,.921,R),L=.913-.047*C;for(let H=0;H<=n;H++){let M=(fe*(n+1)+H)*6,z=xi*H/n,Q=R*61+3.09*j(z*5.3+R*7.8);Y[M]=1+(.081*j(z*7+R*11.3)+.034*j(z*11-R*9.9))*L+.05*Ie(R*31+z*2),Y[M+1]=.063*j(Q)*L,Y[M+2]=.063*Ie(Q)*L,Y[M+3]=.075*Ie(4*z+R*2.4)*(1-C*.36),Y[M+4]=(.169*j(z*7+R*11.3+ze*.5)-.129*j(z*12-R*9.9))*(1-C),Y[M+5]=.086*Ie(R*21+z*3)}}function he(fe,R,C,L,H,M,z,Q,O,de,te,pe,we){if(!we){let Te=Z(.837,.921,te),_e=1-k*(1-Z(.08,.41,te))*.932;$=v?_e*(.81+.19*Te):1,ee=(v?1:_e)*(.76+.15*Te+.061*j(te*ze+w))}let se=(pe*(n+1)+we)*6,oe=O*(Y[se]+Y[se+1]*X+Y[se+2]*q),ce=Y[se+4];fe.copy(C).addScaledVector(M,oe*L*$).addScaledVector(z,oe*H*ee).addScaledVector(Q,Y[se+3]*O),R.copy(M).multiplyScalar((L+H*ce)/$).addScaledVector(z,(H-L*ce)/ee).addScaledVector(Q,Y[se+5]).normalize(),pe===t&&we===0&&(p.copy(M),y.copy(z),T.copy(C),I.copy(Q),N=O)}function F(fe){let R=Z(.81,.911,fe),C=Z(.9,.941,fe),L=.111-.037*fe+.011*R+.003*C+.005*Ie(43*fe+w)+.013*j(13.7*fe)*j(fe*ze);return A*L}function D(fe,R){let C=Math.min(n,Math.round(fe*n)),L=(t*(n+1)+C)*3;return R.fromArray(r.pos,L)}function W(fe,R,C=1,L=0,H=!1){v=H,A=C,k=L,w=R*.83,q=j(w),X=Ie(w),V.points=fe,r.update((M,z)=>V.getPoint(M,z),F,Uh,he),s.update((M,z)=>z.copy(T),.1,p,(M,z,Q,O,de,te,pe,we,se,oe,ce)=>{D(oe,g).sub(T),M.copy(T).addScaledVector(g,1-.106*ce).addScaledVector(I,j(ce*ze)*.006*A),z.copy(I).multiplyScalar(.28+j(ce*ze)).addScaledVector(g,Ie(ce*ze)/N).normalize()}),a.update((M,z)=>V.getPoint(.708+.292*M,z),.092,Uh,(M,z,Q,O,de,te,pe,we,se,oe,ce)=>{D(1-oe,g).sub(T);let Te=Be(.07,.894*(ce<.13?Zn(ce/.13):1));M.copy(Q).addScaledVector(g,Te),z.copy(g).normalize().negate()}),l.update((M,z,Q)=>{let O=(Q*(n+1)+Math.floor(n*.754))*3;z.fromArray(r.pos,O)},.00243*A),o&&(i.api.camera.position.distanceToSquared(T)<5.847&&A>.334?o.render(A):o.mesh.visible=!1);for(let M=0;M<c.length;M++)D(.31+M*.101,_),c[M].update((z,Q)=>Q.copy(_).addScaledVector(Uh,-A*z*(.043+M*.021)).addScaledVector(I,A*z*(.018+.016*j(3*z+M))).addScaledVector(p2,.008*A*z*j(R*2.7+z*4.2+M)),z=>A*(.00173-z*.0011))}function ie(fe){for(let R of u)R.visible=fe;!fe&&o&&(o.mesh.visible=!1)}return{render:W,show:ie,cloth:r,meshes:u,get point(){return T},get normal(){return I}}}function T0(i){let{api:e}=i,{u:t,parts:n,marks:r}=e,a=n.guardian,s=[Nh(i),Nh(i)],o=Nh(i,!0),l=new ui,c=a.clone(!1);l.add(c),l.position.set(0,.849,-.021),l.scale.set(.105,.105,-.105);for(let q of s)for(let X of q.meshes.slice(0,4)){X.layers.enable(7),X.layers.enable(9);let $=X.clone(!1);$.layers.disable(7),$.layers.disable(9),$.visible=!0,l.add($)}l.traverse(q=>{q.isMesh&&q.layers.enable(3)}),l.visible=!1,e.scene.add(l),a.layers.enable(9);let u=new Float32Array(a.geometry.attributes.position.array),h=a.geometry.attributes.position,d=-1,p=0,y=0,m=B(),f=0,g=0,x=B(),_=B(),b=B(),P=B(),E=B(),S=B(),T=Array.from({length:7},()=>B()),v=Array.from({length:7},()=>B()),A=0,k=0,w=!1;t.coatAt.value.set(30,30,30),t.clothRim.value.set(30,30,30);function I(q,X=0,$=0){let ee=i.s,he=q,F=i.running?Z(.071,1.638,ee.time):.13,D=.825,W=.951+.142*j(1.55*g)+.127*j(.47*g),ie=2.547,fe=ee.held?1-Z(0,1.33,Be(0,g-ee.helpAt)):1,R=Z(.43,.03,he),C=Pe(.36+F*.73),L=.014*j(g*3),H=j(g*1.451)*.091+X*.21,M=.86-.16*j(g*1.84),z=ee.held?.91:W;T[0].set(D+.015,z+.18,2.732),T[1].set(D+.018,z+.019,2.556),T[2].set(D-.074,z-.046,2.396),T[3].set(D-.156-.108*fe,z-.222+.13*fe,2.237-L),T[4].set(D-.101-.303*fe+.164*j(g*1.564),z-.391+.41*fe,2.214-.314*fe),T[5].set(D-.247-.27*fe+.136*j(g*1.791),z-.478+.573*fe,2.113-.33*fe),T[6].set(D-.34-.31*fe+.232*j(g*1.218),z-.49+.639*fe,2.162-.473*fe);for(let O=2;O<7;O++){let de=T[O],te=O/6;de.x+=.029*Ie(3.1*te+2*g)+H*te,de.y+=.027*j(g*3.1+te*5),X>0&&de.lerp(B(.15+.079*j(g+te),.64+.22*te,2.417-1.32*te),X)}for(let O=2;O<T.length;O++){let de=O/6;T[O].lerp(B(.843-.012*j(de*6+g*3),.9-.22*de,2.543-.102*de),$*.944)}s[0].show(!0),s[0].render(T,g,.993-.529*$,R),s[1].show(!1),t.clothRim.value.copy(T[6]),t.coatAt.value.set(30,30,30),a.visible=!1;let Q=!ee.held||g-ee.helpAt<.94;if(o.show(Q),Q){let O=F*(1-Z(1.92,2.42,g)),de=.856-.077*j(he);for(let te=0;te<v.length;te++){let pe=te/6,we=ee.held?Be(0,1-(g-ee.helpAt)*1.2):1;v[te].set(de+.188*j(4*pe)+(.263+.371*O)*pe,.887+.19*j(4*pe+g*2)+.044*O,-2.69+pe*(.627+O)*we),v[te].multiplyScalar(.105),v[te].z-=.021,v[te].y+=.849}o.render(v,g,.147,R)}}let N=new Float32Array(u.length/3*15);for(let q=0,X=0;q<u.length;q+=3,X+=15){let $=u[q],ee=u[q+1],he=u[q+2],F=Pe((1.332-ee)*.943);N[X]=F,N[X+1]=j($*22+he*16),N[X+2]=Ie($*22+he*16),N[X+3]=.054*F*j(ee*5.56),N[X+4]=.054*F*Ie(ee*5.56),N[X+5]=-.004*j(ee*7),N[X+6]=.004*Ie(ee*7),N[X+7]=.024*.66*F*Ie($*11),N[X+8]=-.024*.66*F*j($*11),N[X+9]=.012*j($*10),N[X+10]=.012*Ie($*10),N[X+11]=.068*F*j($*5.646-ee*4.43),N[X+12]=.068*F*Ie($*5.646-ee*4.43),N[X+13]=-.016*F*Ie(.133+ee*3),N[X+14]=.016*F*j(.133+ee*3)}function U(q,X,$){let ee=Ie(2.93*q),he=-j(2.93*q),F=Ie(q*1.366),D=j(q*1.366),W=Ie(q*2.09)*X,ie=j(q*2.09)*X,fe=Ie(q*.87),R=j(q*.87),C=Ie(q*2)*$,L=j(q*2)*$,H=Ie(q*1.512),M=j(q*1.512),z=Ie(q),Q=j(q),O=h.array,de=N,te=y*.113,pe=X*.144;for(let we=0,se=0;we<u.length;we+=3,se+=15){let oe=de[se],ce=(de[se+1]*ee+de[se+2]*he)*oe;O[we]=u[we]+te*oe+.026*ce+de[se+3]*F+de[se+4]*D+de[se+5]*W+de[se+6]*ie,O[we+1]=u[we+1]+.024*ce+de[se+7]*fe+de[se+8]*R+de[se+9]*C+de[se+10]*L,O[we+2]=u[we+2]-pe*oe+de[se+11]*H+de[se+12]*M+de[se+13]*z+de[se+14]*Q}h.needsUpdate=!0}function V(q,X){t.crawl.value.w=0,t.reachOut.value.w=0,g=i.s.time||g+q;let $=i.s;if(l.visible=!1,!X){a.visible=!1,s[0].show(!1),s[1].show(!1),o.show(!1),t.coatAt.value.set(30,30,30),t.clothRim.value.set(30,30,30);return}if(X.wedge){I(i.doors.gate,X.creep||0,X.fold||0);return}let{pos:ee,yaw:he,reach:F,point:D,rate:W=0,emerge:ie=1,arch:fe=0,shrink:R=1}=X;o.show(!1),a.visible=!0;let C=Z(0,.96,ie),L=j(g*2.486+ee.x)*.018,H=Ie(g*.74)*.017;a.position.copy(ee),a.position.y+=R*(L+.046*j(g*1.396)+.033-.268*fe),a.rotation.set(.038+.238*fe+.048*W+H,he,.056*j(g*1.98)+.063*W,"YXZ"),a.scale.set(R*(.281+.719*C),R*(.39+.61*C),R*(.02+.98*C)),a.updateMatrixWorld(!0),$.world==="house"&&e.camera.position.lengthSq()<14.9&&(l.visible=c.visible=!0,c.position.copy(a.position),c.quaternion.copy(a.quaternion),c.scale.copy(a.scale),l.updateMatrixWorld(!0)),y=Le(y,Pe((he-p)*4,-1,1),3.73,q),p=he,Fe(g-d)>.034&&(U(g,W,fe),d=g),t.coatAt.value.copy(ee);for(let M of[-1,1]){let z=s[M>0?1:0],Q=Rt(a,.296*M,1.431,-.002),O=Rt(a,M*(.453+.092*j(M*g*1.94)),.66+.216*j(g*1.4+M),.164+W*.126),de=F*(M<0?1:Z(.55,1,F)*.82);D&&O.lerp(D,de);let te=Rt(a,M*(.439+.064*Ie(g*.991)),1.07+.136*de,.086+de*.232),pe=O.clone().lerp(te,.49);pe.y-=.071*R,pe.x+=.057*j(g*1.07+M)*R;let we=O.clone().lerp(pe,.23);we.z+=j(g*1.35)*.027*R,z.show(!0),z.render([Q,te,pe,we,O],g+M,R*(.27+.73*C),1-C),M<0&&t.clothRim.value.copy(O)}}function Y(q,X,$,ee){let he=(.591+.514*ee)*(1-.479*$),F=i.s.time;a.visible=!1,l.visible=!1,s[0].show(!0),s[1].show(!1),o.show(!0),s[0].render(q,F,he,.986,!0),o.render(X,F,he*.105,.986,!0),t.coatAt.value.set(30,30,30),t.clothRim.value.copy(q[6]);let D=q[6],W=n.reach;t.crawl.value.set(D.x,D.y,D.z,Math.min(1,ee*4)),t.reachOut.value.set(W.position.x,W.position.y,W.position.z,W.visible?1:0)}return{pose:V,torso:a,arm:s,wedge:I,twin:l,sneak:Y}}function A0(i){let{walk:e,s:t,api:n}=i,{parts:r,marks:a,lens:s}=n,o=T0(i),l=()=>t.hunt,c=()=>({x:.713,z:2.172,yaw:-2.565,phase:"stuck",since:t.time,goal:null,room:1,at:0,dwell:0,grace:0,noise:null,stumble:0,wall:0,notice:null,search:0,quiet:0,doze:-1,turned:-3,pending:!1});t.hunt??=c();let u=B(.713,0,2.172),h=B(),d=B(),p=[],y=B(),m=B(),f="",g="",x=-1,_=!1,b=B(),P=0,E=0,S=0,T=0,v=0,A=0,k=0,w=-8,I=0,N=0,U=0,V=0,Y=0,q=!1,X=0,$=0,ee=-1,he=null,F=()=>[B(-2.48,0,-1.083),B(-.744,0,.827),B(3.155,0,-.911)],D=[[-3.604,.931],[1.349,.795],[-1.361,-.657],[.659,-1.569],[2.819,.899],[-.168,1.651]],W=()=>e.p,ie=()=>t.world==="inside"?.105:1,fe=ne=>e.sceneOf(ne),R=(ne,ue=1,ae=1,Ae=0,Ve=u)=>i.sound.play(ne,fe(Ve).clone(),ue,ae,Ae);function C(){return t.time-l().since}function L(ne){let ue=l();ue.phase=ne,ue.since=t.time,p=[],ue.dwell=0,f="",_=!1,x=-1}function H(ne,ue){if(Fe(ne.x-ue.x)<.01)return!0;for(let ae of[-1,1]){let Ae=(Kt*ae-ne.x)/(ue.x-ne.x);if(!(Ae<=.002||Ae>=.998)&&Fe(it(ne.z,ue.z,Ae)-ri)>i.doors.gap(ae)-.02)return!1}return!0}function M(ne){let ue=l();if(!(ue.phase!=="stuck"||!t.held)&&!i.snag?.delayed(ne)){if(t.time-t.helpAt<1.55){ue.pending=ne;return}ue.pending=!1,ue.x=t.gate>.28?.56:.722,ue.z=t.gate>.28?2.18:2.402,u.set(ue.x,0,ue.z),ue.yaw=-2.741,ue.notice=ne,L("slip"),ue.grace=t.time+6.66,ue.turned=t.time,i.sound.play("tear","realEdge",1.24,.665),i.sound.play("scrape","realEdge",1.31,.857,.391),i.sound.play("spook","realGate",.92,.8,.61),i.kick(.202),i.first("in",()=>{i.after(.64,()=>{t.world!=="house"||i.boarding||i.say("\u5988",t.gate>.3?"\u8EB2\u5F00\uFF01\u5B83\u987A\u7740\u95E8\u8FDB\u6765\u4E86\u3002":"\u95E8\u8FD8\u95E9\u7740\u2026\u2026\u90A3\u4EF6\u5927\u8863\u6324\u8FDB\u6765\u4E86\u3002",3.08,2,"coat")},"in")})}}function z(ne){let ue=l();if(!(ue.phase==="gone"||q||t.world!=="house")&&(ne==="needle"&&i.snag?.start("needle"),(ne==="loose"||ne==="gate"||ne==="ceiling"&&t.overhead||ne==="machine")&&M(ne),ne==="needle"||ne==="grab"||ne==="machine")){let ae=ne==="grab"?B(0,0,.868):B(3.03,0,.423);ue.noise={x:ae.x,z:ae.z,at:t.time},(ue.phase==="blind"||ue.phase==="nose")&&(ue.dwell=.13)}}function Q(ne,ue,ae){let Ae=l();if(!(ae==="coat"||q||Ae.phase==="gone")){if(Ae.phase==="stuck"){i.snag?.deflect(ne,ue),t.held&&ue&&ne!==1&&(Ae.notice="lamp",i.sound.play("cloth","realKnob",1,.712,.19));return}if((ne===1&&!ue||ne!==1&&ue)&&Ae.room===1&&["press","sweep"].includes(Ae.phase)&&t.world==="house"){let Ve=ne!==1?ne-1:u.x<0?-1:1;Ae.retreat={t:t.time,x:d.x,y:d.y,z:d.z,side:Ve},Ae.grace=Be(Ae.grace,t.time+1.847),R("cloth",1.462,.736),i.sound.play("rustle","homePalm",.972,1.236,.379)}ue?(Ae.turned=t.time,Ae.quiet=0,Ae.phase==="snatch"?_e("light"):["search","sweep","nose","blind","track","press","reach","barred"].includes(Ae.phase)&&(L("track"),R("rustle",1.373,.69),ne!==1&&i.first("turned",()=>i.after(.81,()=>{!t.carrying&&t.world==="house"&&i.say("\u6211","\u6211\u4E00\u5F00\u706F\uFF0C\u5B83\u5C31\u8F6C\u8EAB\u4E86\u3002",2.91,1,"coat")},"turn")))):(["press","reach","sweep","track"].includes(Ae.phase)&&L("track"),Ae.phase==="snatch"&&jt(W())===ne-1&&_e("light"))}}function O(ne,ue,ae){let Ae=l();if(f="",x=-1,!(Ae.phase==="stuck"||Ae.phase==="gone"||Ae.phase==="slip"||Ae.phase==="sleep")){if(!ue&&Fe(u.x-ne*Kt)<.248&&Fe(u.z-ri)<.84){let Ve=Math.sign(u.x-ne*Kt)||ne;Fe(W().x-ne*Kt)>.51&&Ve===Math.sign(W().x-ne*Kt)&&(Ve=-Ve),u.x=Kt*ne+Ve*.344,Ae.x=u.x,i.kick(.15),R("clothHit",.81,.8)}!ue&&jt(u)===ne&&jt(W())!==ne?(Ae.phase==="snatch"&&_e("door"),Ae.wall=t.time,t.trapped=ne,t.traps=(t.traps||0)+1,i.first("firstCatch",()=>i.after(.89,()=>{!t.open[ne>0?1:0]&&t.world==="house"&&i.say("\u6211",t.carrying?"\u5B83\u51FA\u4E0D\u6765\u4E86\u3002":"\u5173\u4F4F\u4E86\u3002\u8D81\u73B0\u5728\u3002",2,1,"coat")},"hear"))):t.trapped===ne&&ue&&(t.trapped=0),Ae.phase==="barred"&&L("track")}}function de(){let ne=l(),ue=-1,ae=-1/0;for(let Ae=0;Ae<3;Ae++)t.l[Ae]&&t.lampAt[Ae]>ae&&(ue=Ae,ae=t.lampAt[Ae]);return t.overhead&&(t.highAt??-5)>ae&&t.world==="house"&&(ue=3),ue}function te(ne,ue,ae){let Ae=l(),Ve=t.open.join()+Math.round(t.gate*3);if(Ve!==g&&(g=Ve,f=""),ae===f&&Fe(y.x-ne)+Fe(y.z-ue)<.251&&t.time<x)return;y.set(ne,0,ue),f=ae;let qe=jt(u),Ge=jt(y);if(_=!1,qe!==Ge){let Ke=qe&&(!t.open[qe<0?0:1]||i.doors.gap(qe)<.193)?qe:Ge&&(!t.open[Ge<0?0:1]||i.doors.gap(Ge)<.193)?Ge:0;Ke&&(_=!0,y.set(Ke*(Kt+(Ke===qe?.33:-.33)),0,ri))}let Ze=.132;e.collision(u,Ze,!0),p=e.route(u,y,Ze,!0),x=t.time+(_?.45:3.751),p.length||(_=!0,x=t.time+.47)}function pe(ne,ue=1,ae=.03){let Ae=l();for(;p.length>1&&mt(p[0],u)<.081;)p.shift();let Ve=p[0];if(!Ve)return!0;let qe=mt(u,Ve);if(p.length===1&&qe<ae+.019)return!0;let Ge=Vt(Ve.x-u.x,Ve.z-u.z),Ze=ue*ne*(1-.691*Pe(Fe(Ri(Ae.yaw,Ge))*.51));return Ze=st(Ze,qe),Ae.yaw=ai(Ae.yaw,Ge,5.3,ne),u.x+=j(Ge)*Ze,u.z+=Ie(Ge)*Ze,e.collision(u,.131,!0),E=Le(E,Ze/ne*.9,6,ne),A+=Ze,A>.67+.11*j(t.time*.58)&&(A=0,R("cloth",.84,.685),R("stepOut",.32,.75,.21),i.wet?.(u,Ae.yaw)),!1}function we(ne,ue,ae=4.3){let Ae=l();Ae.yaw=ai(Ae.yaw,Vt(ue.x-u.x,ue.z-u.z),ae,ne)}function se(ne){return ne===3?B(.17,2.142,-.23):t.world==="inside"?e.worldOf(a["paperBulb"+(ne-1)].point):a["glow"+(ne-1)]?.point||[B(-2.492,1.2,-1.919),B(-.674,1.31,.07),B(3.596,1.291,-.63)][ne]}function oe(ne){return ne===3?B(1.113,0,-.011):F()[ne]}function ce(ne,ue,ae=.96,Ae=.5){we(ne,ue),d.lerp(ue,1-Math.exp(-ne*19.04)),T=Le(T,ae,8.64,ne),S=Le(S,Ae,5.71,ne)}function Te(){let ne=l();i.caught?.(u)||((i.boarding||i.active)&&i.release(!0),e.unzoom(!0),e.stop(),i.kick(.421),L("snatch"),ne.grace=t.time+6.814,t.timesCaught=(t.timesCaught||0)+1,X=.98,R("clothHit",1.44,.801),R("breath",1.48,.804,.504),i.say("\u6211","\u5B83\u5728\u62FD\u6211\u5F80\u95E8\u5916\u8D70\u3002",2.16,3,"coat"),i.ui.hint(t.shears?"\u70B9\u8896\u53E3\u526A\u5F00\uFF0C\u6216\u5411\u540E\u6323\u5F00\u3002":i.ui.touch?"\u5F80\u540E\u9000\uFF0C\u6323\u5F00\u8896\u53E3\u3002":"\u540E\u9000\u6323\u5F00\uFF0C\u4E5F\u53EF\u4EE5\u6309 E \u626F\u5F00\u8896\u53E3\u3002",3.28))}function _e(ne){let ue=l();if(ue.grace=t.time+11.86,ue.quiet=t.time+2.83,ue.phase==="snatch"){i.ui.hint(""),i.silent("coat"),ne==="carried"?(t.world==="house"&&i.first("carried",()=>i.say("\u5988","\u4F60\u6478\u5230\u6CA1\u6709\uFF1F\u8863\u88F3\u91CC\u9762\u662F\u6E7F\u7684\u3002",3.16,2)),t.wet=!0):ne==="cut"?(i.sound.play("snap",null,1.09),t.torn=!0):R("tear",.91,1.108);let ae=jt(u)+1;t.l[ae]&&i.power.toggle(ae,!1,"coat"),i.kick(.274)}else ne==="hand"&&(i.kick(.217),R("clothHit",1.042),ue.grace=t.time+6.492);L("nose"),ue.noise=null,ue.dwell=2.981,ue.stumble=t.time+1.768,i.onDropped?.(ne),i.after(.38,()=>R("rustle",1.14,.738))}function ge(ne){let ue=l(),ae=ue.room,Ae=C(),Ve=W(),qe=ae===1?.555:.36,Ge=se(ae);ae===1&&t.world==="house"&&(Ge.x+=.719*Z(.13,2.107,Ae),Ge.z+=.119*j(Ae*1.11),Ge.y-=.334*Z(.14,1.69,Ae)),Ge.x+=j(Ae*1.6)*.088,Ge.y-=.122*Z(.1,1.98,Ae),ce(ne,Ge,.923,qe),Ae>2.632&&(L("track"),ue.noise=null,ue.quiet=t.time+1.104)}function K(ne){let ue=C(),ae=l();if(ue>ae.dwell||de()>=0&&t.time>ae.quiet){L("track");return}let Ae=Z(0,.33,ue)*Z(ae.dwell,ae.dwell-.611,ue);ae.yaw+=ne*.67*Ie(ue*1.724);let Ve=B(u.x+j(ae.yaw)*.783,.417+.26*j(ue*2),u.z+Ie(ae.yaw)*.781);ce(ne,Ve,.69*Ae,.87*Ae),k<0&&(k=.84,R("rustle",.88,.783))}function me(){if(i.boarding&&i.boarding.phase>.68)return!1;let ne=l(),ue=mt(u,W());if(t.time<ne.grace||t.time<ne.quiet||i.safeHands||!H(u,W())||ue>1.264)return!1;let ae=jt(W())+1,Ae=de();return Ae!==-1&&Ae!==ae&&Ae!==3||!t.l[ae]&&!t.overhead&&e.v.lengthSq()<.633&&!i.active||e.crouch&&!t.l[ae]&&ue>.433?!1:ue<.73||Fe(Ri(ne.yaw,Vt(W().x-u.x,W().z-u.z)))<1.36}function G(ne){let ue=C(),ae=l(),Ae=W(),Ve=mt(u,Ae),qe=de(),Ge=H(u,Ae);if(v=Z(3.52,.52,Ve)*(Ge?1:.32),ae.phase==="slip"){let Ze=Z(0,2.016,ue);ae.yaw=ai(ae.yaw,qe===2?2.129:qe===0?-2.079:-2.537,2.09,ne),u.z-=.236*Ze*ne,u.x-=.078*Ze*ne,T=Le(T,.691,5,ne),S=Le(S,.62*(1-Ze),6,ne),d.set(.376+.21*j(ue*2),.565+Ze*.78,1.81-.381*Ze),ue>1.326&&!ae.peek&&(ae.peek=!0,R("cloth",1.12,.644),i.power.lightning(.48)),ue>2.39&&(L("track"),ae.turned=t.time);return}if(ae.phase==="snatch"){let Ze=jt(Ae),Ke=B(.344,0,1.838);Ze!==0&&!t.open[Ze>0?1:0]&&Ke.set(Ze*2.535,0,ri),te(Ke.x,Ke.z,"carry");let je=pe(ne,.577,.29),tt=B(u.x-Ae.x,0,u.z-Ae.z).normalize();Ve>.408&&e.nudge(tt.x*.773*ne,tt.z*.773*ne);let rt=e.worldOf(n.camera.position).clone();rt.y-=.294,ce(ne,rt,.992,.23),v=1,X=1,!Ge||e.moveY<-.478&&ue>.521||Ve>1.52||ue>1.14&&e.v.lengthSq()>.962?_e("back"):(ue>3.26||je&&ue>1.29)&&_e("carried");return}if(ae.phase==="reach"){let Ze=B(Ae.x,1.12+.056*j(t.time*3),Ae.z);ce(ne,Ze,.381+.604*Z(.15,1.376,ue),.42),v=Be(.84,v);let Ke=jt(Ae)+1;if(!Ge||Ve>1.613||!t.l[Ke]&&!t.overhead&&e.v.lengthSq()<.11&&ue>.451){ae.grace=t.time+2.166,L("track");return}ue>(t.timesCaught?1.138:1.714)&&Te();return}if(ae.retreat){let Ze=ae.retreat,Ke=Z(.013,.837,t.time-Ze.t);if(Ke<1){let je=B(u.x+.196*Ze.side,1.163,u.z+.214),tt=B(Ze.x,Ze.y,Ze.z).lerp(je,Ke);tt.y+=.337*j(Ke*ze),tt.x+=.113*Ze.side*j(Ke*ze),qe>=0&&we(ne,oe(qe),3.268),d.copy(tt),T=it(.926,.221,Ke),S=.312*(1-Ke);return}delete ae.retreat}if(me()){L("reach"),R("scrape",1.009,.629),i.first("swing",()=>i.say("\u5988","\u5F80\u540E\u9000\uFF01",1.33,2,"coat")),e.zoom()&&!e.zoom().lock&&(e.unzoom(!0),i.active&&i.release(!0));return}if(ae.phase==="nose"){K(ne);return}if(ae.phase==="sweep"){ge(ne);return}if(ae.phase==="press"){if(qe!==ae.room){L("track");return}let Ze=se(qe),Ke=Z(.628,2.98,ue),je=qe===3?0:qe===1?.29:.467;ce(ne,Ze,.227+.772*Ke,je*Ke),ue>1.1&&k<=0&&(k=2.36,R("cloth",.993,.661)),ue>3.33&&(qe===3?(t.overhead=!1,i.sound.play("switch",Ze,1,.78)):i.power.toggle(qe,!1,"coat"),R("clothHit",.68,.832),i.kick(.11),i.first("putOut",()=>{t.world==="house"&&i.say("\u5988","\u5B83\u627E\u7684\u662F\u4EAE\u706F\u7684\u5C4B\u3002",2.316,1,"coat")}),L("sweep"),ae.grace=Be(ae.grace,t.time+.479));return}if(ae.phase==="barred"){let Ze=ae.bump,Ke=jt(u)===Ze,je=B(Ze*Kt,1.102+.461*j(ue*1.17),ri+.251*j(ue*.94));ce(ne,je,.921,.197),k<=0&&(k=2.84+2.65*j(.27*t.time)**2,R("push",.81,.48),R("tap",.842,.56,.71)),(t.open[Ze>0?1:0]||qe!==ae.room||ue>9.66)&&L("track");return}if(!(t.time<ae.quiet))if(qe>=0){let Ze=oe(qe);if(te(Ze.x,Ze.z,"lamp"+qe),ae.room=qe,t.time-ae.turned<.76){we(ne,Ze);return}if(pe(ne,.827+.081*j(ue*2.16),.085))if(_){let Ke=jt(u)||jt(Ze);Ke!==0&&!t.open[Ke>0?1:0]?(L("barred"),ae.bump=Ke,k=.071):(L("nose"),ae.dwell=.62)}else L("press"),k=.801,R("breath",.47,.668)}else{e.v.lengthSq()>.78&&!e.crouch&&t.time>(ae.noise?.at||-20)+2.61&&(ae.noise={x:Ae.x,z:Ae.z,at:t.time});let Ze=ae.noise&&ae.noise.at+6.78>t.time,[Ke,je]=Ze?[ae.noise.x,ae.noise.z]:D[ae.search%D.length];if(jt(u)!==0&&!t.open[jt(u)>0?1:0]&&(Ke=jt(u)*1.42,je=ri),te(Ke,je,"room"+ae.search),pe(ne,Ze?.681:.368,Ze?.528:.209)){let tt=jt(u)||Math.sign(Ke);_&&tt&&t.open[tt>0?1:0]===!1?(L("barred"),ae.bump=tt,ae.room=qe,ae.search++,k=.138):(L("nose"),ae.dwell=2.856+(Ze?1.06:0),ae.noise=null,ae.search++)}}}function Me(ne){if(q||["stuck","sleep","gone"].includes(l().phase)||!H(u,e.p))return;let ue=u.clone().sub(e.p);ue.y=0;let ae=ue.length(),Ae=l().phase==="snatch"?.506:e.crouch?.391:.532;if(ae>=Ae)return;ae<.001?ue.set(0,0,-1):ue.multiplyScalar(1/ae);let Ve=B(ue.z,0,-ue.x),qe=p[0]?p[0].clone().sub(u).dot(Ve):0;Math.abs(qe)<.035&&(qe=1);let Ge=u.clone();u.addScaledVector(ue,Ae-ae),E>.04&&u.addScaledVector(Ve,Math.sign(qe)*ne*.612),e.collision(u,.13,!0);let Ze=mt(u,e.p);if(Ze<Ae-.056){let Ke=e.p.clone().addScaledVector(ue,-(Ae-Ze));e.collision(Ke,.188),mt(Ke,e.p)>1e-4&&e.p.lerp(Ke,Pe(ne*6.29))}}function Se(ne,ue,ae){if(q||["stuck","gone","sleep"].includes(l().phase)||["coat","escape","shake"].includes(ae.id))return!1;let Ae=ue.x-ne.x,Ve=ue.z-ne.z,qe=Ae*Ae+Ve*Ve;if(qe<.05)return!1;let Ge=((u.x-ne.x)*Ae+(u.z-ne.z)*Ve)/qe;if(Ge<=0||Ge>=.97)return!1;let Ze=it(ne.y,ue.y,Ge);return Ze<.377||Ze>1.64?!1:(ne.x+Ae*Ge-u.x)**2+(ne.z+Ve*Ge-u.z)**2<.089}function xe(){let ne=l();return!q&&ne.retreat&&t.time-ne.retreat.t<.573?!0:!q&&ne.phase!=="stuck"&&ne.phase!=="gone"&&ne.phase!=="sleep"&&jt(u)===0&&(ne.phase==="snatch"||ne.phase==="reach"||ne.phase==="slip"&&de()===1||(ne.phase==="press"||ne.phase==="sweep")&&ne.room===1||mt(u,{x:0,z:.757})<1.19&&(de()===1||de()===3)&&t.time>ne.quiet)}function Ce(){let ne=l();return Math.max(0,t.time-ne.since)}function Xe(){let ne=t.hunt??=c();u.set(ne.x,0,ne.z),(ne.phase==="snatch"||ne.phase==="reach")&&(ne.grace=t.time+6.432,L("track")),f="",x=-1,p.length=0}function Ne(ne,ue=0,ae=0){t.hunt={...c(),x:ne[0],z:ne.at(-1),phase:"track",yaw:ue,quiet:t.time+ae,grace:t.time+ae+5},q=!1,Xe(),T=0,E=0,S=0}function et(ne){let ue=l(),ae=ue.phase,Ae=t.time;v=0,k-=ne,I-=ne,N-=ne,X=Le(X,0,3.51,ne),E=Le(E,0,7,ne),S=Le(S,0,3.7,ne),T=Le(T,0,2.46,ne),$=Le($,0,6.13,ne),q||(ue.phase==="stuck"?(t.held&&(ue.pending||t.gate>.611||t.free&&Ae-t.freeAt>.896||ue.notice==="lamp"&&Ae-t.helpAt>4.61?M(ue.pending||ue.notice||"gate"):Ae-t.helpAt>19.6&&i.seen("breaching")&&(i.sound.play("rustle","realGate",1.31,.66),i.sound.play("tag","realGate",1.164,.46,.366))),v=(t.held?.103:.186)*Z(1.46,.3,mt(e.p,u))):ue.phase!=="gone"&&ue.phase!=="sleep"&&G(ne),Me(ne),ue.x=u.x,ue.z=u.z),v>.266&&I<=0&&(R("pulse",.517+v*.312,1+v*.283),I=1.16-.55*v,$=v),v>.473&&w<Ae&&(R("breath",.421+.26*v,.674),w=Ae+4.751),i.danger=Le(i.danger,Be(v*.9,X),6.2,ne),s.u.pulse.value=i.danger*.345+$*.213+X*.344,s.u.heat.value=Le(s.u.heat.value,i.embers??X*.352,7.19,ne),s.u.shade.value=Le(s.u.shade.value,X*.547,6.11,ne),i.danger>.72&&i.kick(.057*i.danger)}function We(ne){let ue=l();if(q||ue.phase==="sleep"||ue.phase==="gone"){o.pose(ne,null);return}if(ue.phase==="stuck"){if(i.snag?.pose(o))return;let qe=t.held?Z(.31,2.632,t.time-t.helpAt):0;o.pose(ne,{wedge:!0,fold:qe});return}if(ue.phase==="slip"&&C()<.342){o.pose(ne,{wedge:!0,fold:1-Z(.051,.343,C())});return}let ae=ue.phase==="slip"?Z(.24,1.987,C()):1,Ae=t.world==="inside"?ze-ue.yaw:ue.yaw,Ve=fe(u).clone();Ve.y-=.29*ie()*Z(0,1,ue.stumble-t.time),o.pose(ne,{pos:Ve,yaw:Ae,point:fe(d),rate:E,arch:S,emerge:ae,reach:T,shrink:ie()})}function re(){if(q)return;let ne=l(),ue=ne.phase,ae=ue==="snatch",Ae=ue==="reach";if((ae||Ae)&&(i.offer("escape",()=>n.u.clothRim.value,ae?t.shears?"\u526A\u5F00\u8896\u53E3":"\u7529\u5F00\u8896\u5B50":"\u63A8\u5F00\u8896\u5B50",.2,2.26,()=>_e(ae&&t.shears?"cut":"hand"),{always:!0,priority:3.3}),ae&&i.offer("shake",()=>n.camera.getWorldDirection(B()).multiplyScalar(.44*ie()).add(n.camera.position),"\u6323\u5F00",.14,1.88,()=>_e(t.shears?"cut":"hand"),{always:!0,priority:2.644})),ue==="stuck"&&t.held)i.snag?.offer(),i.snag?.phase>=0||i.snag?.caught||i.offer("cuff",()=>n.u.clothRim.value,"\u78B0\u4E00\u78B0\u8863\u8896",.13,1.45,()=>{M("hand"),i.say("\u6211","\u8896\u7BA1\u91CC\u9762\u662F\u7A7A\u7684\u3002",2.76,2)},{hiddenFar:!0,priority:.85});else if(!ae&&!Ae&&!["sleep","gone","slip","stuck"].includes(ue)){let Ve=fe(u.clone().add(B(0,1.28,0)));i.offer("coat",Ve,"\u770B\u4E00\u773C\u8863\u9886",.252,2.014,()=>{if(ue==="barred"||ue==="press"||ue==="sweep"){if(i.takeClue?.(u,ne))return;i.say("\u6211","\u540E\u9886\u8865\u4E86\u5757\u5E03\uFF0C\u662F\u5988\u7684\u9488\u811A\u3002",2.367,2,"coat"),t.seenPatch=!0,ne.quiet=t.time+.741}else t.shears?i.say("\u6211","\u8863\u9886\u91CC\u597D\u50CF\u8FD8\u7F1D\u4E86\u4E1C\u897F\u3002",2.066,2,"coat"):i.say("\u6211","\u6CA1\u4EBA\u7A7F\uFF0C\u8863\u670D\u91CC\u9762\u90FD\u6E7F\u900F\u4E86\u3002",2.866,2,"coat"),t.wet=!0,ne.noise={x:e.p.x,z:e.p.z,at:t.time}},{hiddenFar:!0,priority:-1.147,manualOnly:!0})}}return{update:et,pose:We,notice:z,light:Q,panel:O,wake:M,offer:re,restore:Xe,reset:Ne,drop:_e,actor:o,pos:u,choose:de,openBetween:H,phase:L,occludes:Se,freeze(ne=!0){q=ne},get hidden(){return q},get blockedPalm(){return xe()},get leaving(){return!q&&l().retreat&&t.time-l().retreat.t<.887},get nearPaper(){let ne=l();return q||t.world!=="house"||ne.room!==1?0:ne.retreat?1-Z(.112,.91,t.time-ne.retreat.t):ne.phase==="press"?Z(.2,2.16,C()):ne.phase==="sweep"?1:0},get state(){return l().phase},duration:Ce}}var E0=Yt(14098707,37),f2=Yt(10425622,37);function C0(i){let{u:e,parts:t,marks:n}=i.api,r=bi(i,89,7,.0041,(E,S)=>qi(E0,.91+.15*Ie(6.28*S)),{len:3.67}),a=bi(i,58,7,925e-6,E0,{len:.457,cast:!0}),s=bi(i,38,6,.0011,f2,{len:.14,cast:!0}),o=B(.521,.975,-.026),l=n.clothPin.point,c=Array.from({length:7},()=>B()),u=Array.from({length:12},()=>B()),h=0,d=-100,p=!1,y=B(),m=B(),f=B(),g=B(),x=B(),_=B();function b(E){let S=i.s,T=S.time,v=S.free?Z(0,2.16,T-S.freeAt):0,A=(S.tugUntil??-1)-T,k=Pe(A),w=k*j(T*67)+Be(0,1-Fe(T-(S.helpAt+3.1))*2)*j(T*54),I=i.machine?.pressure||0,N=Pe(k+.37*I),U=i.s.held&&!S.free?.6+.22*j(T*3.31):.08;e.threadGlow.value=Pe(U+N+i.people.pull*.08),h=Le(h,S.free?1:i.machine?.loose||0,6.83,E);let V=S.world==="house";s.mesh.visible=V&&(!S.free||S.cut)&&!S.large,a.mesh.visible=V&&(!S.free||v<1),r.mesh.visible=!S.free||v<1||V&&!S.cut;let Y=t.hand1;if(s.mesh.visible&&s.update((W,ie)=>{let fe=.0047+5e-4*j(ze*W),R=W*xi*3.24+.6;return ie.set(fe*Ie(R)*10,.014+W*.031,fe*j(R)*10),Y.localToWorld(ie)},626e-6),a.mesh.visible){let W=S.free&&S.cut?Z(0,.56,T-S.freeAt):v,ie=Y.localToWorld(B(.036,.036,0));if(c[0].copy(ie),c[1].copy(ie).lerp(B(.225,.938,-.028),.57),c[1].y-=.0016+.032*h+.004*w,c[2].set(.208,.945,-.023),c[3].set(.312,.938-.071*h+.003*w,-.026),c[4].set(.402,.947,-.038),c[5].set(.431,.95,-.023),c[6].copy(o),W>0)for(let fe=0;fe<c.length;fe++){let R=Z(fe*.057,.71+fe*.044,W),C=c[fe];C.lerp(B(.512,.858,-.038),R),C.y+=.074*j(R*ze)}a.through(c)}if(!r.mesh.visible||T===d&&!S.free)return;d=T,y.copy(l),S.free&&y.copy(Rt(t.remnant,.006,.004,.069));let q=i.doors.gap(1),X=h,$=Z(.23,.012,q),ee=(.23+.62*N)*Pe(1-$),he=.076+.62*ee+.042*j(T*1.813)-.149*X,F=Be(.034,he),D=v;if(u[0].copy(o),u[1].set(.581,.939-.054*D,.034+.008*w),u[2].set(.795,.833-.024*D,.069+.034*D),u[3].set(.941,.812,.085),u[4].set(1.015,Be(.041,.645+.154*ee-.537*X),.074),u[5].set(1.422,Be(.027,F+.084-.16*X),.053+.087*j(T*2.178)*N),u[6].set(2.035,it(F,.023,$),.14),u[7].set(2.641,Be(.053,F+.136-.19*X),.178+.049*w),u[8].set(3.316,.618+.193*ee-.55*X,.151),u[9].set(3.574,.783,.031),u[10].set(3.741,.803,-.103),u[11].copy(y),S.free)if(S.cut)for(let W=0;W<=11;W++){let ie=Z(W*.034,.551+W*.04,D);u[W].lerp(y,ie),u[W].y+=j(ze*ie)*(.26+.28*j(W))}else for(let W=0;W<=11;W++){let ie=Z((11-W)*.024,.724+(11-W)*.024,D),fe=.094*(1-.54*ie),R=W*2.17;u[W].lerp(B(.707+Ie(R)*fe*1.39,.799+.002*j(W),.268+j(R)*.058),ie),u[W].y+=j(ze*ie)*(.24+.11*j(W))}v===1&&!S.cut?r.update((W,ie)=>{let fe=.063-.034*W,R=W*xi*2.5;ie.set(.712+fe*Ie(R)*1.49,.799+.0012*j(25*W),.221+fe*j(R))},.00167):r.through(u,W=>.00163+.00117*j(W*ze)+39e-5*N)}function P(){i.s.held&&(i.s.time-i.s.helpAt>1.48&&i.snag?.start("thread"),i.s.traced=!0,i.s.tugUntil=i.s.time+1.08,i.sound.play("string","wrist1",1.19),i.sound.play("tick","needle",1.78,.79,.13))}return{pose:b,tug:P,run:r,little:a,get slack(){return h},get eye(){return o}}}var m2=[3.14,.565];function R0(i){let{api:e,walk:t,ui:n}=i,r=i.s,{parts:a,marks:s,base:o}=e,l=0,c=0,u=0,h=0,d=0,p=0,y=0,m=0,f=0;r.revolution??=0,r.footUp??=!1,r.heldCloth??=!1;let g=0,x=a.remnant.geometry,_=x.attributes.position,b=new Float32Array(_.array);function P(X){let $=j(.17),ee=Ie(.17);for(let he=0;he<_.count;he++){let F=he*3,D=b[F],W=b[F+2],ie=(W+.051)/.384,fe=-.28+D-.028*X,R=.078+W+.211*X,C=.032,L=$*fe+ee*R+.042-.403,H=Be(0,L),M=st(ze/2,H/C),z=C*j(M)-H,Q=fe+$*z,O=R+ee*z,de=C*(1-Ie(M))+Be(0,H-C*ze*.5),te=.00166*j(D*139+5*ie)*Z(.04,.44,ie)+.0024*Ie(D*83-ie*4),pe=1-Z(.138,.205,R),we=.0051*j(X*ze)*Ie(ie*12),se=.0062+.058*pe+.0026*Z(.09,.16,R)-de+(te+we)*Ie(M);_.setXYZ(he,Q+.28,se-.062,O-.078+j(M)*te)}_.needsUpdate=!0,x.computeVertexNormals(),x.computeBoundingSphere()}x.deleteAttribute("normal"),P(0);let E=()=>Pe(r.revolution),S=()=>E()>.897;function T(){t.zoom()?.id!=="machine"&&(t.inspect("machine",[3.275,1.303,.616],[3.959,1.021,.079],42.5,{focus:.91}),i.first("loom",()=>{i.say("\u6211","\u8896\u53E3\u7684\u5E03\u5361\u5728\u538B\u811A\u5E95\u4E0B\u3002\u4E0A\u9762\u8FD8\u624E\u7740\u9488\u3002",3.62,2,"snag"),r.l[2]||i.after(4.1,()=>{t.zoom()?.id==="machine"&&!r.l[2]&&n.hint("\u673A\u53F0\u5DE6\u8FB9\u6709\u76CF\u706F\u3002",2.7)},"darkDesk")}))}function v(X){r.free||(i.thread.tug(),c=.59,i.kick(.049),r.held&&i.first("strain",()=>{r.threatens=!0,i.threat?.notice("needle"),i.after(.395,()=>i.sound.play("scrape","realEdge",.97,.841),"pull")}))}function A(){i.sound.play("step","pedal",1.27,.7),i.sound.play("needle","needle",1.3,1,.05),i.sound.play("needle","needle",1,.94,.21),r.revolution=Be(0,r.revolution-.32),y=.695,c=.9,r.free?i.sound.play("cloth","needle"):(v(),i.say("\u5988","\u522B\u8E29\uFF01\u8D8A\u8E29\u7EBF\u8D8A\u7D27\u3002",2.88,3,"snag"),i.after(1.772,()=>{r.free||n.hint("\u8BD5\u8BD5\u673A\u5934\u53F3\u8FB9\u7684\u624B\u8F6E\u3002",3.4)}))}function k(X=!1){r.free||(r.free=!0,r.cut=X,r.freeAt=r.time,r.traced=!0,r.tugUntil=0,i.cancel("snag"),i.silent("snag"),i.silent("shears"),i.cancel("saveThread"),i.cancel("darkDesk"),t.unzoom(),i.sound.play(X?"snap":"cloth","wrist1",1.41,1.05),i.sound.play("string","wrist1",1.11,1.243,.124),i.kick(.076),r.held?(i.say("\u5988",X?"\u65AD\u4E86\u3002\u5C0F\u6EE1\uFF0C\u624B\u7ED9\u6211\uFF0C\u5FEB\u3002":"\u677E\u4E86\uFF01\u5C0F\u6EE1\uFF0C\u644A\u5F00\u624B\u7ED9\u6211\u3002",3.19,3),i.after(1.47,()=>{i.threat?.notice("loose"),i.sound.play("rustle","homePalm",.8)},"escape")):i.say("\u5988","\u7EBF\u677E\u4E86\uFF01\u53EF\u95E8\u8FD8\u6CA1\u95E9\uFF0C\u6211\u4E00\u677E\u624B\u5B83\u5C31\u8FDB\u6765\u3002",4.21,3),i.checkpoint(X?"\u526A\u65AD\u4E86\u7EBF":"\u62BD\u56DE\u8896\u53E3"))}function w(){if(!r.free){if(r.shears&&(!r.footUp||!S()))return I();if(!S()||!r.footUp){i.sound.play("string","needle"),v(),!r.footUp&&!S()?i.say("\u6211","\u4E00\u626F\uFF0C\u9488\u548C\u538B\u811A\u90FD\u8DDF\u7740\u52A8\u3002",2.74,2,"snag"):S()?i.say("\u6211","\u9488\u9000\u51FA\u6765\u4E86\u3002\u8FD8\u6709\u53EA\u94C1\u811A\u538B\u7740\u5E03\u3002",3.04,2,"snag"):i.say("\u6211","\u5E03\u80FD\u52A8\u4E86\uFF0C\u9488\u8FD8\u624E\u5728\u91CC\u5934\u3002",2.87,2,"snag"),i.seen("fingersAtNeedle")&&n.hint("\u4E5F\u8BB8\u80FD\u7528\u526A\u5200\u526A\u5F00\u3002",2.56),T();return}i.sound.play("cloth","scrap",1.25),r.heldCloth=!0,f=.231,i.after(.44,()=>k(!1),"clothOut")}}function I(){if(!r.shears||r.free)return;let X=0;return{type:"snip",verb:"\u6309\u4F4F \xB7 \u526A\u65AD\u7EA2\u7EBF",cancelOnWalk:!0,tick($,ee){return X+=$,ee.progress=st(1,X/.73),ee.progress>.36&&!ee.first&&(ee.first=!0,i.sound.play("brass","needle",.84)),ee.progress===1},done(){k(!0)},release($,ee){!$&&ee.progress<1&&(i.sound.play("brass","needle",.47),n.hint("\u957F\u6309\u518D\u526A\u3002\u677E\u624B\u5C31\u4F1A\u6536\u56DE\u526A\u5200\u3002",2.66))}}}function N(){if(S()&&!r.free){i.sound.play("tick","needle",.47),i.say("\u6211","\u9488\u5DF2\u7ECF\u62AC\u5230\u5934\u4E86\u3002",1.99,1,"snag");return}if(r.free){i.sound.play("needle","needle",.73),y=.63;return}let X=0,$=0,ee=!1,he=!1,F=0;return r.traced=!0,!r.l[2]&&i.seen("wheelInDark")&&i.ui.hint("\u53F0\u706F\u7684\u5F00\u5173\u5728\u5E95\u5EA7\u4E0A\u3002",2.29),i.sound.play("tick","flywheel",.74),{type:"wheel",verb:"\u5F80\u56DE\u8F6C\uFF0C\u76EF\u4F4F\u673A\u9488",progress:r.revolution,cancelOnWalk:!0,drag(D,W,ie,fe){let R=s.flywheel.point.project(e.camera),C=(R.x+1)*innerWidth*.5,L=(1-R.y)*innerHeight*.5,H=Be(18,Math.hypot(ie-C,fe-L)),M=((ie-C)*W-(fe-L)*D)/(H*H),z=Pe(M*.53,-.28,.28);Fe(D)+Fe(W)>2&&(X=.324,ee=!0,F=z),$+=z},tick(D,W){X-=D;let ie=X>0?$:D*.553;if($=0,ie<-.003&&!he&&(he=!0,i.sound.play("string","needle"),n.hint("\u7EA2\u7EBF\u5F80\u91CC\u5403\u4E86\uFF0C\u6362\u4E2A\u65B9\u5411\u3002",2.11),v()),r.revolution=Pe(r.revolution+ie),W.progress=r.revolution,r.revolution>.924)return r.revolution=1,W.progress=1,!0},release(D,W){D||!ee&&W.time<.27&&(r.revolution=st(1,r.revolution+.291),r.revolution>.9?(r.revolution=1,U()):n.hint("\u6309\u4F4F\u624B\u8F6E\u6162\u6162\u56DE\u8F6C\uFF0C\u4E5F\u53EF\u4EE5\u6CBF\u8F6E\u7F18\u62D6\u3002",2.73))},done:U}}function U(){i.sound.play("brass","needle",1.16,.822),r.footUp?i.say("\u6211","\u5E03\u677E\u4E86\u3002",1.54,2,"snag"):i.say("\u6211","\u9488\u4E0A\u53BB\u4E86\uFF0C\u538B\u811A\u8FD8\u54AC\u7740\u5E03\u3002",2.62,2,"snag"),i.threat?.notice("machine")}function V(){r.footUp=!r.footUp,i.sound.play("latch","lever",.784,1.44),r.free||(r.footUp&&!S()?i.say("\u6211","\u538B\u811A\u677E\u4E86\u3002\u9488\u8FD8\u7A7F\u5728\u8896\u53E3\u91CC\u3002",2.9,2,"snag"):r.footUp?i.say("\u6211","\u8FD9\u56DE\u53EF\u4EE5\u62BD\u51FA\u6765\u4E86\u3002",2.18,2,"snag"):i.sound.play("string","needle"))}function Y(){if(r.world!=="house")return;let X=t.zoom()?.id==="machine",$=X?1.812:1.469;if(t.zoom()?.id&&!X)return;let he=i.offer,F={stand:m2,label:"\u7F1D\u7EAB\u673A"};if(X||(he("loom","machine","\u4FEF\u8EAB\u770B\u7F1D\u7EAB\u673A",.36,1.676,T,{...F,rh:.233,priority:-1.514}),he("pedal","pedal","\u8BD5\u4E00\u4E0B\u8E0F\u677F",.229,1.851,A,{...F,rh:.133,priority:-1.62})),he("balance","flywheel",r.free?"\u8F6C\u52A8\u624B\u8F6E":S()?"\u624B\u8F6E\u5DF2\u5230\u9876":"\u6309\u4F4F\u56DE\u8F6C\u624B\u8F6E",.149,$,N,{...F,down:!0,drag:!0,priority:1.492}),he("clasp","lever",r.footUp?"\u653E\u4E0B\u538B\u811A":"\u62AC\u8D77\u538B\u811A",.066,$+.107,V,{...F,priority:1.89}),!r.free){let D=r.shears&&(!S()||!r.footUp)?"\u6309\u4F4F\u526A\u7EBF":S()&&r.footUp?"\u62BD\u51FA\u8896\u53E3":"\u8BD5\u7740\u62BD\u5E03";he("strip","scrap",D,.101,$+.084,w,{...F,rh:.077,down:!!r.shears,priority:1.801}),he("eye","needle","\u67E5\u770B\u673A\u9488",.039,$,()=>{T(),r.footUp&&S()&&w()},{...F,priority:.31})}he("tin","pins","\u770B\u770B\u9488\u63D2",.082,1.343,()=>{i.sound.play("brass","pins",.71),i.say("\u6211",r.shears?"\u8FD8\u5C11\u4E00\u679A\u9876\u9488\u3002":"\u526A\u5200\u4E0D\u5728\u3002\u5979\u6628\u665A\u5728\u5E8A\u8FB9\u7ED9\u6211\u8865\u8896\u53E3\u3002",3.15),r.snipHint=!0},{stand:[3.217,.743],label:"\u9488\u7EBF"})}function q(X){let $=i.active?.type==="wheel"?1:0;l=Le(l,$,10,X),c=Le(c,0,2.46,X);let ee=u;u=Le(u,r.revolution,17,X);let he=u*ze+y*j(30*r.time);y=Le(y,0,4.42,X),f=Be(0,f-X);let F=(1-Ie(he))*.5;Fe(u-ee)>1e-4&&Math.floor(u*7)!==p&&(i.sound.play("tick","needle",.696,.9+.31*u),p=Math.floor(u*7)),a.balanceWheel.rotation.x=he,a.pulley.rotation.x=.621*he,a.tread.rotation.x=.143+.157*Ie(he)+.17*c,a.needle.position.y=o.needle.p.y+.057*F,a.footLever.rotation.z=Le(a.footLever.rotation.z,r.footUp?-.592:0,12,X),a.presser.position.y=Le(a.presser.position.y,o.presser.p.y+(r.footUp?.023:0),14,X),!r.cut&&(r.heldCloth||r.free)&&g<1&&(g=st(1,g+X/.579),P(Z(0,1,g)))}return{update:q,offer:Y,focus:T,snip:I,releaseThread:k,get loose(){return r.footUp?.36:0},get pressure(){return c+l}}}function P0(i){let{parts:e,marks:t,camera:n}=i.api,r=i.s,a=!1,s=!0,o=0,l=B(),c=B(),u=B(),h=B(),d=B(),p=B(),y=B(),m=B(),f=B(),g=new ft,x=new ht,_=1,b=0,P=0,E=e.palm.geometry.attributes.position.array,S=[];for(let w=0;w<E.length;w+=3)E[w+1]>.16441&&E[w]<-.023&&S.push(w);function T(){a=!1,o=0,b=0,P=0}function v(w){if(s=w,u.copy(i.walk.p),s&&(u.z<.5||u.z>1.381||Math.abs(u.x)>.75))return!1;let I=i.walk.zoom();if(I&&I.id!=="house")return!1;let N=s?t.miniLatch:t.realLatch;return d.copy(N.point).project(n),Math.abs(d.x)>.99||Math.abs(d.y)>1.11||d.z>1?!1:(_=1,a=!0,!0)}function A(w,I,N){if(!a)return!1;let U=r.time-r.helpAt,V=s,Y=Z(.026,.496,U),q=Z(.763,1.499,U);if(U>1.533||!r.latched||r.world!=="house"||r.carrying||i.boarding||u.distanceToSquared(i.walk.p)>.108||i.walk.zoom()&&i.walk.zoom().id!=="house")return T(),!1;l.copy(V?t.miniLatch.point:t.realLatch.point);let X=Z(.384,.694,U)*(1-Z(.938,1.345,U)),$=j(ze*q);if(o=Y*(1-q),o<.001)return!1;N(V?.682+.061*X+.11*q:.325+.14*X,1),c.set(0,0,0);for(let ee of S)c.x+=E[ee],c.y+=E[ee+1],c.z+=E[ee+2];return S.length?c.multiplyScalar(1/S.length):c.set(-.036,.165,.008),V?(l.x+=-.0074-.242*(1-o)-.019*$,l.y+=.0015+.009*(1-o)+.025*$,l.z+=.0043+.577*(1-Y)+.482*q+.006*j(U*14)*(1-X),y.set(.794+.102*(1-X),-.123+.081*X,-.656),m.set(.171,-.957,.498-.151*X)):(l.x+=.027+.278*(1-o)+.007*$,l.y-=.083+.456*(1-o),l.z-=.026+.55*(1-o),y.set(-.481,.337,.918),m.set(-.484,-1,.089)),y.normalize(),f.crossVectors(y,m).normalize(),m.crossVectors(f,y).normalize(),g.setFromRotationMatrix(x.makeBasis(f,y,m)),I.position.copy(l).sub(c.applyQuaternion(g)),I.scale.setScalar(_),I.quaternion.copy(g),I.updateMatrixWorld(!0),h.copy(l),h.x+=.006,h.y+=.004,h.z+=.006,b=s?Z(.415,.718,U)*(1-Z(.912,1.237,U)):0,!0}function k(w,I,N){if(!a||b<.02||!s)return;N.updateMatrixWorld(!0);let U=e["arm-1"].getWorldPosition(d).distanceToSquared(h),V=e.arm1.getWorldPosition(p).distanceToSquared(h);I(V<U?1:-1,h,b,.055)}return{begin:v,hands:A,guide:k,end:T,get active(){return a}}}var oc=["\u5E8A\u5934\u706F","\u684C\u706F","\u5DE5\u4F5C\u706F"],g2=[[-2.648,-1.277],[-.698,.774],[3.212,-.709]];function k0(i){let{parts:e,marks:t,u:n}=i.api,r=i.s,a=0,s=1,o=0,l=0,c=0,u=27.82,h=[0,1,0],d=0;r.lampAt??=[-18,-7,-17],r.power??=!0;function p(x,_,b="player"){let P=r.l[x],E=_??!P;P!==E&&(r.l[x]=E,r.lampAt[x]=E?r.time:-1e3,b==="player"?i.sound.play("switch",ka[[3,1,2][x]].p,1.14):i.sound.play("switch",ka[[3,1,2][x]].p,.904,.706),E&&(l=.27,c=x),i.onLight?.(x,E,b))}function y(){r.overhead=!r.overhead,r.highAt=r.overhead?r.time:-999,i.sound.play("switch",[1.185,1.37,2.463],1.18,.847),r.overhead&&i.sound.play("tick",[.185,2.16,-.221],1.001,.684,.24),i.threat?.notice("ceiling")}function m(){let x=r.world==="inside",_=i.offer;for(let b=0;b<3;b++){let P=b-1,E=(r.l[b]?"\u5173":"\u5F00")+oc[b],S=x&&b===0?[-2.357,-1.119]:g2[b];if(!x&&t["switch"+P]&&(_("lamp"+P,"switch"+P,E,.102,1.407,()=>p(b),{stand:S,label:oc[b],priority:1.72}),_("shade"+P,"glow"+P,E,.158,1.563,()=>p(b),{stand:S,label:oc[b],priority:1.21})),i.walk.zoom()?.id==="machine")continue;let T=x?S:[P*.368,.775];_("bulb"+P,"paperBulb"+P,E,x?.235:.029,x?1.88:1.471,()=>{i.sound.play("tap","paperBulb"+P,1.21,1.357),p(b),x||i.first("twinSwitch",()=>i.say("\u6211","\u5C4B\u91CC\u7684\u706F\u4E5F\u8DDF\u7740\u52A8\u4E86\u3002",2.042,0))},{stand:T,label:"\u7EB8\u5C4B\u7684"+oc[b],priority:.417})}!x&&!i.walk.zoom()&&(_("ceiling",[.17,2.144,-.23],r.overhead?"\u5173\u540A\u706F":"\u5F00\u540A\u706F",.233,2.161,y,{stand:[.756,.786],label:"\u540A\u706F",priority:-1}),t.ceilingSwitch&&_("switchCeiling","ceilingSwitch",r.overhead?"\u5173\u540A\u706F":"\u5F00\u540A\u706F",.138,1.52,y,{stand:[1.169,1.873],label:"\u540A\u706F\u5F00\u5173"}))}function f(x=1){o=.82*x,i.sound.play("thunder",null,x,.85,1.3)}function g(x){let _=r.time;e.ceilingButton&&(e.ceilingButton.rotation.x=Le(e.ceilingButton.rotation.x,r.overhead?.205:-.205,18.1,x)),l>0&&(l-=x),u>0&&(u-=x),u<=0&&r.held&&(f(.37),u=40+29*Math.random()),o=Le(o,0,7.09,x),n.flash.value=o;let b=r.power?1:.07,P=i.night??.465,E=i.danger||0,S=1-Pe(E-.5)*.69*(.5+.5*j(_*22.3));for(let v=0;v<3;v++){let A=c===v&&l>0?1-.38*Math.pow(Math.cos(l*57),4):1,k=b*(r.l[v]?A:0);h[v]=Le(h[v],k,k>.04?21:14,x)}n.switches.value.set(h[0]*S,h[1]*S,h[2]*S),n.big.value=Le(n.big.value,r.overhead?.705*b*S:0,18,x),n.night.value=Le(n.night.value,P,2.764,x);let T=1-.6*Number(r.overhead)-.29*h[1]-.15*h[0]-.16*h[2];n.exposure.value=Le(n.exposure.value,Pe(1.117+T*.187,.927,1.363),1.96,x)}return{update:g,offer:m,toggle:p,lightning:f,pressRoom:y,light:h}}function L0(i){let{api:e,ui:t,walk:n}=i,{parts:r,marks:a}=e,s=i.s,o=i.firstHand=P0(i),l=[.116,.818],c=[3.19,.61],u=i.thread=C0(i),h=i.machine=R0(i),d=i.power=k0(i);i.snag=y0(i);let p=i.threat=A0(i),y=i.home=v0(i),m=i.carry=g0(i),f=i.routes=m0(i),g=i.book=f0(i),x=i.storefront=h0(i),_=i.measure=c0(i),b=Vp(i);i.wet=b.trail;let P=i.seeker=Rf(i),E=i.embrace=n0(i),S=i.end=t0(i),T=i.inside=Gf(i),v=i.ride=jf(i);i.takeShadow=E.tryPull,i.onBackCloth=E.rear,i.onSpill=P.begin,i.checkCurtain=P.canSlide,i.onCurtain=P.onCurtain,i.shopSound=P.provoke,i.onPickup=F=>{x.nearShop()?_.returned(F):g.returned(F)},i.onRest=F=>S.restIn(F)||_.rest(F)||g.onRest(F),i.assistPose=(F,D,W,ie)=>{o.guide(F,D,W),g.assistPose(F,D,W,ie),_.assistPose(F,D,W,ie),i.poseExtra?.(F,D,W,ie)},i.onLower=()=>{x.open(),P.gate()},i.visibility=x.visible,i.unlockStreet=_.unlock,i.showTinyKey=_.tiny,i.onWard=g.onWard,i.pinPosition=g.pinPosition,i.onPanel=p.panel,i.onLight=(...F)=>{p.light(...F),T.onLight(...F)},i.onGate=F=>{F&&p.notice("gate"),T.hearGate()},i.onLatch=F=>{F||i.snag.release(),T.hearGate()},i.gateOverride=T.tryLatch,i.onDropped=T.onDropped;let A=0,k=0,w=0,I=0;function N(){i.say("\u6211","\u5988\uFF0C\u642C\u5BB6\u7684\u8F66\u5230\u697C\u4E0B\u4E86\u3002",2,1,"opening"),i.sound.play("hinge","realGate",1.06,.794,.49)}function U(F=null,D="home",W=null){if(!(!s.free||!s.held||s.carrying||i.boarding)){if(D==="home"&&s.time-s.freeAt<1.72){i.say("\u5988","\u6211\u7ED5\u8FC7\u6765\u3002",1.5);return}if(D==="home"&&n.p.z<.46){t.hint("\u7ED5\u5230\u6728\u5323\u5F00\u53E3\u7684\u8FD9\u4E00\u8FB9\u3002",2.46),n.moveTo(l,a.homePalm.point);return}if(D==="home"&&i.threat?.blockedPalm&&!i.threat.leaving){i.seen("hotPalm")?i.say("\u5988","\u4E0D\u884C\uFF01\u8896\u5B50\u6B63\u5F80\u8FD9\u5F20\u684C\u5B50\u6478\u3002",3,3):i.say("\u6211","\u5F97\u628A\u5B83\u5F15\u5F00\uFF0C\u6216\u8005\u628A\u5B83\u5173\u5728\u522B\u5904\u3002",3.161,3),i.threat?.notice("grab");return}return i.boarding={phase:0,from:F||r.ma.position.clone(),outside:D!=="home",yaw:W?.yaw||0,palmPoint:W?.offset},n.inspect("palm",W?.from||[.167,1.155,.579],W?.to||[.018,.981,.21],W?.fov||41.5,{orbit:!1,lock:!0,focus:.45}),i.sound.play("cloth","homePalm",.6),{type:"board",verb:"\u522B\u677E\u624B",cancelOnWalk:!0,tick(ie,fe){return D==="home"&&i.threat?.leaving&&i.threat?.blockedPalm?(fe.verb="\u7B49\u5B83\u7F29\u624B",!1):(fe.verb="\u522B\u677E\u624B",fe.progress=st(1,fe.progress+ie/(W?1.48:2.41)),i.boarding&&(i.boarding.phase=fe.progress),fe.progress>.46&&!fe.s&&(fe.s=!0,i.sound.play("rustle","heel",.74,1.41)),D==="home"&&i.threat?.blockedPalm&&fe.progress<.68?(i.release(!0),i.say("\u5988","\u5FEB\u7F29\u624B\uFF01",1.37,3),!1):fe.progress===1)},release(ie,fe){i.boarding=null,n.unzoom(!0),i.sound.play("cloth","heel",.71),ie||(s.lookUntil=s.time+2.632,t.hint(t.touch?"\u624B\u638C\u6309\u4F4F\u522B\u677E\uFF0C\u7B49\u5988\u5988\u5750\u7A33\u3002":"\u6309\u4F4F E \u6216\u6309\u4F4F\u5979\uFF0C\u7B49\u5979\u8DE8\u4E0A\u6765\u3002",3.39),fe.progress>.39&&i.say("\u5988","\u7B49\u6211\u7AD9\u7A33\u3002",1.67,2))},done(){if(s.carrying=!0,s.restAt=null,i.boarding=null,n.unzoom(!0),i.silent(),i.sound.play("cloth","heel",1.013),D!=="home"){i.sound.play("rustle","heel",.47),i.onPickup?.(D),i.checkpoint("\u63A5\u56DE\u5988\u5988");return}i.say("\u5988","\u4F60\u624B\u600E\u4E48\u8FD9\u4E48\u51C9\u3002",2.38,2),s.stage=Be(1,s.stage),s.firstLift=s.time,i.after(2.46,()=>{s.carrying&&i.say("\u6211",s.seenWell?"\u5988\uFF0C\u95E8\u5916\u8FDE\u4E00\u7EA7\u53F0\u9636\u90FD\u6CA1\u6709\u3002":"\u6211\u5E26\u4F60\u4E0B\u697C\u3002\u54B1\u4FE9\u4E00\u8D77\u3002",2.83,2)},"down"),i.after(5.57,()=>{!s.seenWell&&s.carrying&&!s.unbolted&&s.world==="house"&&n.p.z<2.44&&i.danger<.356&&!n.zoom()&&(i.say("\u6211","\u4E0A\u56DE\u4F60\u8BA9\u6211\u5728\u697C\u4E0B\u7B49\u3002\u6211\u7B49\u5230\u5929\u4EAE\u3002",3.417,2,"recall"),i.after(3.47,()=>{!s.seenWell&&s.carrying&&n.p.z<2.44&&i.danger<.356&&!n.zoom()&&i.say("\u5988","\u2026\u2026\u4F60\u8FD8\u8BB0\u7740\u5462\u3002",2.693,1,"recall")},"answer"))},"remind"),i.onPickup?.(D),i.checkpoint("\u628A\u5988\u5988\u63A5\u5230\u638C\u5FC3")}}}}function V(){if(!s.held)return i.doors.hold(!0);if(s.lookUntil=s.time+3.08,s.free)return U();if(s.traced=!0,u.tug(),s.shears)return h.snip();n.zoom()||n.inspect("sleeve",[.215,1.077,.281],[.103,.979,-.008],41.34,{focus:.304}),i.say("\u5988","\u522B\u62FD\u3002\u7EBF\u7684\u53E6\u4E00\u5934\u8FD8\u538B\u5728\u7F1D\u7EAB\u673A\u5E95\u4E0B\u3002",3.33,3,"snag")}function Y(){if(!(s.free||!s.held)){if(s.traced=!0,u.tug(),s.shears)return h.snip();i.say("\u6211","\u7EBF\u7EF7\u5411\u53F3\u624B\u8FB9\u7684\u88C1\u7F1D\u95F4\u3002",2.72,2,"snag"),s.open[1]?n.moveTo(c,a.needle.point):i.ui.hint("\u90A3\u6247\u63A8\u62C9\u95E8\u5173\u4E0A\u4E86\u3002",2.2)}}function q(){if(s.store?.rescued){v.offer(),f.offer(),x.nearShop()?(x.offer(),S.offer()):d.offer();return}if(s.world==="inside"){if(p.offer(),!p.hidden&&p.state==="snatch")return;d.offer(),T.offer();return}if(p.offer(),!P.active&&p.state==="snatch"||P.offer())return;if(s.world!=="house"){d.offer();return}let F=n.zoom()?.id;if(!s.carrying&&!s.restAt&&F!=="machine"){let D=s.held?s.free?"\u6309\u4F4F \xB7 \u63A5\u5988\u4E0A\u6765":s.shears?"\u6309\u4F4F \xB7 \u526A\u5F00\u8896\u7EBF":"\u67E5\u770B\u8896\u53E3":"\u5E2E\u5988\u9876\u4F4F\u95E8";i.offer("ma",()=>Rt(r.ma,0,.983,.013),D,.056,1.788,V,{down:s.free||s.shears,rh:.095,stand:l,priority:s.held?2.56:1.87,label:"\u5988\u5988"}),s.free&&s.held&&i.offer("palm","homePalm",D,.119,1.473,V,{down:!0,rh:.064,stand:l,priority:1.047})}if(!F&&!s.carrying&&!s.free&&i.offer("look","homePalm","\u4FEF\u8EAB\u770B\u7EB8\u5C4B",.174,1.41,()=>n.inspect("house",[.073,1.227,.614],[.054,.987,-.073],41),{stand:l,priority:-3.1,label:"\u7EB8\u623F\u5B50",rh:.082}),!s.free&&s.held&&(!F||F==="sleeve")){let D=s.shears?"\u6309\u4F4F \xB7 \u526A\u65AD\u7EA2\u7EBF":"\u987A\u7EA2\u7EBF\u627E\u8FC7\u53BB";for(let[W,ie]of[[0,u.eye],[1,[.784,.856,.066]],[2,[1.01,.692,.088]],[3,[1.594,.222,.13]],[4,[2.382,.287,.171]],[5,[3.364,.677,.09]]])i.offer("trace"+W,ie,D,W===0?.072:.152,2.36,Y,{down:s.shears,priority:.069,hiddenFar:!0})}if(m.offer(),f.offer(),x.nearShop()){x.offer(),_.offer(),E.offer(),S.offer();return}h.offer(),d.offer(),y.offer(),g.offer()}function X(){if(v.active)return v.thought();if(s.store?.rescued)return v.thought()||"\u5988\u548C\u6211\u90FD\u51FA\u6765\u4E86\u3002\u8F66\u8FD8\u5728\u7B49\u6211\u4EEC\u3002";if(s.world==="inside")return T.thought();if(!s.held)return"\u6211\u6765\u63A5\u5988\u642C\u5BB6\u3002\u5979\u5728\u684C\u4E0A\u7684\u5C0F\u5C4B\u91CC\uFF0C\u6B63\u66FF\u6211\u9876\u7740\u80CC\u540E\u90A3\u6247\u95E8\u3002";if(!s.free)return i.snag.phase>1&&Math.abs(n.p.x)<1.75?"\u90A3\u622A\u8896\u5B50\u53C8\u94BB\u8FDB\u6765\u4E86\u3002\u8D81\u5B83\u6CA1\u591F\u5230\u706F\uFF0C\u6309\u4F4F\u8896\u53E3\uFF0C\u628A\u5B83\u585E\u56DE\u95E8\u5E95\u3002":s.shears?"\u6211\u62FF\u5230\u4E86\u526A\u5200\u3002\u8D34\u7740\u6BCD\u4EB2\u7684\u8896\u53E3\u6216\u7F1D\u7EAB\u673A\u4E0A\u7684\u5E03\u526A\uFF0C\u5C31\u80FD\u8BA9\u5979\u8131\u8EAB\u3002":s.revolution>.89&&s.footUp?"\u9488\u548C\u538B\u811A\u90FD\u62AC\u8D77\u6765\u4E86\u3002\u62BD\u6389\u90A3\u622A\u7EA2\u5E03\uFF0C\u5988\u5C31\u80FD\u8D70\u4E86\u3002":s.revolution>.89?"\u9488\u9000\u51FA\u6765\u4E86\u3002\u538B\u811A\u8FD8\u538B\u7740\u5E03\uFF0C\u6211\u6478\u5230\u673A\u5934\u5DE6\u8FB9\u6709\u6839\u5C0F\u6273\u624B\u3002":s.footUp?"\u5E03\u80FD\u52A8\uFF0C\u9488\u8FD8\u5728\u91CC\u9762\u3002\u673A\u5934\u53F3\u8FB9\u662F\u624B\u8F6E\uFF0C\u53EF\u4EE5\u8BD5\u7740\u56DE\u8F6C\u3002":"\u5988\u7684\u8896\u53E3\u88AB\u7EBF\u7F1D\u5728\u7EB8\u5C4B\u91CC\u3002\u7EA2\u7EBF\u7A7F\u8FC7\u63A8\u62C9\u95E8\uFF0C\u4E00\u76F4\u7EF7\u5230\u88C1\u7F1D\u95F4\u7684\u673A\u9488\u4E0B\u3002";if(s.store?.coat?.mode==="grab")return"\u6E7F\u8896\u5B50\u628A\u6211\u5377\u8FDB\u53BB\u4E86\u3002\u53EF\u4EE5\u5F80\u540E\u6323\u8131\uFF0C\u6216\u8BA9\u5B83\u5E26\u6211\u8D70\u3002";if(x.inRoom()&&P.screenBlocked)return"\u5927\u8863\u6321\u4F4F\u5149\u4E86\u3002\u8BD5\u8863\u95F4\u7684\u706F\u3001\u67DC\u53F0\u7684\u94C3\u90FD\u80FD\u628A\u5B83\u5F15\u8D70\u3002";if(S.idea())return S.idea();if(s.stair===1&&_.thought())return _.thought();if(s.stair===1)return s.carrying?"\u4E0B\u697C\uFF0C\u63A8\u5F00\u88C1\u7F1D\u94FA\u7684\u683C\u5B50\u95E8\u3002":"\u5148\u56DE\u53BB\u63A5\u5988\u3002";let F=g.thought();return F||(s.seenWell&&!s.tornPaper?"\u697C\u9053\u91CC\u53EA\u5269\u6276\u624B\u3002\u770B\u770B\u697C\u68AF\u539F\u6765\u63A5\u4E0A\u7684\u5730\u65B9\u3002":s.restAt?"\u5988\u5728"+m.rest(s.restAt)?.name+"\u7B49\u6211\u3002\u6211\u80FD\u63A5\u5979\u56DE\u6765\u3002":s.carrying?"\u5988\u5988\u5728\u6211\u624B\u91CC\u3002\u53BB\u7EA2\u95E8\u5916\uFF0C\u770B\u770B\u697C\u68AF\u3002":i.threat?.blockedPalm?"\u90A3\u4EF6\u7A7A\u5927\u8863\u5B88\u7740\u684C\u5B50\u3002\u5B83\u603B\u5148\u6251\u5411\u4EAE\u5904\u3002":"\u56DE\u684C\u524D\u4F38\u624B\u3002\u7B49\u5988\u5988\u5750\u7A33\uFF0C\u518D\u5E26\u5979\u51FA\u95E8\u3002")}i.thought=X;function $(F){if(P.reset(),v.active){v.update(F);return}if(s.store?.rescued){b.update(),f.update(F),x.update(F),_.update(F),y.update(F),d.update(F),v.update(F),S.update(F);return}if(s.world==="inside"){d.update(F),p.update(F),T.update(F);return}b.update(),g.update(F),f.update(F),x.update(F),_.update(F),y.update(F),m.update(F),h.update(F),d.update(F),i.snag.update(F),p.update(F),P.update(F),E.update(F),S.update(F);let D=jt(n.p);D!==0&&!s.visited[D]&&(s.visited[D]=s.time),t.quiet>6.68&&i.idle()>12.61&&t.idle>12&&s.time>A&&(A=s.time+26,s.held?!s.free&&!s.traced?i.say("\u6211","\u5148\u627E\u627E\u8FD9\u6839\u7EBF\u901A\u5411\u54EA\u513F\u3002",2.37):!s.free&&i.seen("tipLine")&&t.hint("\u53EF\u4EE5\u987A\u7740\u7EA2\u7EBF\u8D70\u3002\u70B9\u53F3\u4E0A\u89D2\u300C\u60F3\u4E00\u60F3\u300D\u56DE\u5FC6\u521A\u624D\u7684\u4E8B\u3002",4.6):i.say("\u5988","\u7EB8\u95E8\u4E0A\u7684\u94DC\u95E9\uFF01\u5F80\u95E8\u6846\u91CC\u63A8\uFF01",2.621,1,"opening"))}function ee(F){if(v.active){u.pose(F),v.pose(F);return}if(s.store?.rescued){y.pose(F),g.pose(F),_.pose(F),u.pose(F),v.pose(F),S.pose(F);return}if(s.world==="inside"){u.pose(F),p.pose(F),T.pose(F);return}y.pose(F),g.pose(F),_.pose(F),u.pose(F),p.pose(F),P.pose(F),E.pose(F),S.pose(F)}function he(){f.restore(),g.restore(),x.restore(),_.restore(),y.restore(),s.heldCloth&&!s.free&&h.releaseThread(!1),h.update(1),d.update(1),p.restore(),P.restore(),E.restore(),S.restore(),T.restore(),v.restore()}return i.openPalm=U,{begin:N,offer:q,update:$,pose:ee,restore:he,exclusive:()=>v.active?(v.offer(),!0):_.keyShot()?!0:s.world==="inside"&&T.exclusive()}}var lc="palm.house.remake.6",D0=3;function I0(){return{version:D0,world:"house",time:0,walked:0,gate:.476,latched:!1,open:[!0,!0],l:[!1,!0,!1],overhead:!1,held:!1,helpAt:0,free:!1,freeAt:0,traced:!1,carrying:!1,restAt:null,lookUntil:0,tugUntil:0,visited:{},found:{},known:{},notes:[],dawn:0,events:{},stage:0}}function z0(i=lc){try{let e=JSON.parse(localStorage.getItem(i));if(e?.version===D0&&Array.isArray(e.view)&&!e.ended)return e}catch{}return null}function v2(i){let e=i.ui.touch,t=0,n=1,r=0,a=0,s=0,o=["\u81EA\u52A8","\u7CBE\u7EC6","\u6D41\u7545"];function l(d,p){let y=t===0?st(devicePixelRatio,e?1.69:1.66):t===1?st(2.5,Be(devicePixelRatio,1)):1,m=(e?[1245e3,204e4,573e3]:[238e4,55e5,105e4])[t];return st(1,Math.sqrt(m/(d*p*y*y)))*y*(t===0?n:1)}function c(){i.api.resize()}function u(d){if(!i.running||i.paused||t!==0||document.hidden||d>.45||d<=.002)return;if(s>0){s-=d;return}if(r++,a+=d,a<2.43)return;let p=r/a,y=n;r=a=0,p<24?n=Be(.63,n*.82):p>52&&(n=st(1,n+.045)),Fe(y-n)>.04&&(s=4.66,c())}function h(){t=(t+1)%o.length,n=1,i.api.lens.u.full.value=t===2?0:1,i.api.lens.samples=t===2?0:Math.min(4,i.api.renderer.capabilities.maxSamples||4),c()}return{ratio:l,record:u,next:h,get name(){return o[t]},get tier(){return t},get factor(){return n}}}function U0(i){let e=lc,t=z0(),n=z0(lc+".floor"),r=Op(),a=0,s=0,o=-1,l=0,c=0,u=0,h=0,d=0,p=0,y=0,m={api:i,s:I0(),active:null,running:!1,paused:!1,danger:0,trying:!1,boarded:!1,boarding:null,hands:null,shiver:0,blockTouch:!1};i.game=m,m.ui=yf(m),m.sound=Sf(m),m.walk=bf(m),m.quality=v2(m),m.after=r.after,m.cancel=r.cancel,m.say=m.ui.say,m.silent=m.ui.silent,m.kick=v=>m.shiver=Be(m.shiver,v),m.pop=(v,A="tap")=>m.sound.play(A,v),m.interact=()=>{d=0},m.seen=v=>m.s.known[v]?!1:(m.s.known[v]=!0,!0),m.first=(v,A)=>{m.seen(v)&&A()},m.checkpoint=x,m.idle=()=>d,m.doors=Tf(m),m.people=Af(m);let f=wf(m);m.input=xf(m),m.recall=()=>{m.say("\u6211",m.thought(),4.5,3),m.s.lookUntil=m.s.time+2.17,d=0},m.chapter=()=>m.s.world==="old"?"\u65E7\u51AC":m.s.world==="carried"?"\u56DE\u58F0":m.s.store?.rescued?"\u96E8\u505C\u4EE5\u524D":m.s.world==="inside"?"\u7EB8\u91CC":m.walk.p.z>10.88?"\u653E\u6837":m.s.carrying?"\u638C\u5FC3":"\u4EA4\u623F\u65E5",m.thought=()=>m.s.held?m.s.free?"\u4F38\u624B\u63A5\u5979\u51FA\u6765\u3002":"\u8896\u53E3\u7684\u7EA2\u7EBF\u52D2\u7740\u5988\u3002\u6211\u5F97\u628A\u7EBF\u677E\u5F00\uFF0C\u624D\u80FD\u63A5\u5979\u51FA\u6765\u3002":"\u5988\u7F29\u5728\u684C\u4E0A\u90A3\u95F4\u5C0F\u5C4B\u91CC\uFF0C\u6B63\u62FC\u547D\u66FF\u6211\u9876\u7740\u95E8\u3002",m.miss=()=>{m.walk.zoom()||m.ui.hint(m.ui.touch?"\u9760\u8FD1\u4E00\u70B9\uFF0C\u70B9\u4F60\u60F3\u78B0\u7684\u4E1C\u897F\u3002":"\u9760\u8FD1\u4E00\u70B9\uFF0C\u5BF9\u51C6\u7269\u4EF6\u6216\u76F4\u63A5\u70B9\u51FB\u3002",1.78)},m.pause=b,m.back=P,m.start=_,m.reset=E;let g=L0(m);m.targets=()=>{g.exclusive?.()||(m.doors.offer(),g.offer())};function x(v){if(!m.running||m.s.ended||m.boarding||m.putPoint||m.noSave)return;let A={...m.s,view:m.walk.pose(),label:v||m.s.label||"\u5C4B\u91CC"};v&&(m.s.label=v);try{localStorage.setItem(e,JSON.stringify(A))}catch{}y=m.s.time}function _(v=!1){if(!m.running){if(m.running=!0,m.ui.ready(),m.sound.init(),m.sound.pause(!1),v==="floor"&&(e=lc+".floor"),v&&(v==="floor"||t)){let A=v==="floor"?n||Ef():t;Object.assign(m.s,I0(),A),m.walk.fixtures(),m.doors.update(.1,!0),m.walk.restore(A.view),g.restore?.(),m.people.update(.2,!0),v==="floor"&&!n?(m.say("\u6211","\u5988\uFF0C\u697C\u68AF\u63A5\u4E0A\u4E86\u3002\u8FC7\u4E86\u5E97\u95E8\u5C31\u662F\u8F66\u3002",3.3,2),m.sound.play("door","lowerKnob",.72,.85),m.checkpoint("\u88C1\u7F1D\u94FA\u95E8\u53E3")):m.recall()}else{try{localStorage.removeItem(e)}catch{}g.begin()}d=0,s=performance.now(),o=-1,f.refresh()}}function b(v=!0){!m.running||m.paused===v||(m.input.cancel(),m.paused=v,v&&x(),m.ui.pause(v),m.sound.pause(v),s=performance.now(),o=-1)}function P(){if(m.paused){b(!1);return}if(!m.storyBack?.()){if(m.active){m.release(!0);return}if(!(m.walk.zoom()&&m.walk.unzoom())){if(m.walk.approach()){m.walk.stop();return}b(!0)}}}function E(){m.noSave=!0;try{localStorage.removeItem(e)}catch{}location.reload()}function S(v){let A=m.s;c+=v,i.u.time.value=c,m.running&&!m.paused?(A.time+=v,d+=v,m.shiver=Le(m.shiver,0,4.46,v),r.tick(v),f.advance(v),m.doors.update(v),m.walk.update(v),g.update(v),m.walk.view(v),m.people.update(v),g.pose(v),f.tick(v),m.ui.update(v),m.sound.update(v),A.time>y+14&&A.held&&x()):m.running||(m.doors.update(v),m.walk.view(v),m.people.update(v),g.pose(v))}function T(v){if(a=requestAnimationFrame(T),document.hidden||m.paused||o>0&&v-o<(m.running?1e3/74:1e3/24)-.65)return;let A=s?(v-s)*.001:1/60;if(A<=0)return;s=v,o=v,m.quality.record(A);let k=Pe(A,.001,.147);for(let w=0;w<(k>.088?2:1);w++)S(k>.088?k*.5:k);i.lens.render(),p++}return m.tick=S,m.draw=()=>i.lens.render(),m.frame=()=>p,i.resize(),dt("resume").hidden=!t,m.hasStory=!!t,t&&(dt("fromHome").classList.add("saved"),dt("resume").textContent="\u7EE7\u7EED\u6E38\u620F \xB7 "+(t.label||"\u8001\u5C4B"),dt("begin").textContent="\u4ECE\u5934\u5F00\u59CB"),n&&(dt("floor").textContent="\u7EED\u73A9\u697C\u4E0B \xB7 "+(n.label||"\u8001\u5E97")),m.doors.update(.2,!0),m.walk.view(1,!0),m.people.update(.2,!0),g.pose(.016),i.lens.render(),s=performance.now(),a=requestAnimationFrame(T),addEventListener("pagehide",()=>{x(),m.sound.pause(!0)}),addEventListener("resize",()=>{o=-1,m.paused&&i.lens.render()}),m}async function y2(){let i=document.querySelector("#room"),e=new zl({canvas:i,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});e.setClearColor(10203314);let t=new Hn,n=new ti(60,1,.012,75);n.rotation.order="YXZ";let r=await Wp(),{material:a,u:s}=of(r),o=qp(await r.get("world"),r.meta,a);t.add(o.root);let l={canvas:i,renderer:e,camera:n,scene:t,R:r,material:a,u:s,...o,aim:y};l.fingers=ql(o.parts.palm),l.cast=Hp(l),l.shadows=vf(l),l.enlarger=gf(l);let c=l.weather=hf(l),u=l.lens=df(l,1),h,d;function p(){h=innerWidth,d=innerHeight,n.aspect=h/d,n.updateProjectionMatrix();let m=l.game?.quality?.ratio(h,d)??1,f=Math.max(2,Math.round(h*m)),g=Math.max(2,Math.round(d*m));e.setSize(f,g,!1),c.resize(f,g),u.resize(f,g)}l.resize=p,p(),addEventListener("resize",p);function y(m=[0,1.59,2.34],f=[.04,1.07,0],g=58){n.fov=g,n.position.set(...m),n.lookAt(...f),n.updateProjectionMatrix(),u.render()}U0(l),document.querySelector("#loading").classList.add("hidden")}y2().catch(i=>{document.querySelector("#loading").innerText="\u5C4B\u5B50\u6CA1\u80FD\u6253\u5F00\u3002\u8BF7\u6362\u7528\u65B0\u7248 Safari \u6216 Chrome \u518D\u8BD5\u3002",console.error(i)});})();
