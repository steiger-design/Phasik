/*! Phasik Player 0.1.0-beta.1 · © 2026 Arne Steiger · MIT · https://github.com/steiger-design/Phasik
 * Enthält three.js:
 * The MIT License
 * 
 * Copyright © 2010-2021 three.js authors
 * 
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE.
 */
var Jm="128";var Fv=0,Pp=1,Iv=2;var Km=1,kv=2,Eo=3,zc=0,fi=1,Cr=2,$m=1;var Ar=0,To=1,Dp=2,zp=3,Fp=4,Pr=5,Tr=100,Hv=101,bf=102,Ip=103,kp=104,Bv=200,Nn=201,Nv=202,Fc=203,Qm=204,mi=205,Gv=206,jo=207,_f=208,Ov=209,Uv=210,Vv=0,Wv=1,qv=2,oh=3,Xv=4,Yv=5,Zv=6,jv=7,Ic=0,Jv=1,Kv=2,Ao=0,$v=1,Qv=2,ex=3,tx=4,nx=5,e0=300,Ef=301,Sf=302,Hp=303,Bp=304,Tf=306,Af=307,lh=1e3,Vi=1001,ch=1002,ai=1003,Np=1004;var Gp=1005;var Bn=1006,ix=1007;var Rf=1008;var Yr=1009,rx=1010,sx=1011,ec=1012,ax=1013,$l=1014,gr=1015,tc=1016,ox=1017,lx=1018,cx=1019,Ro=1020,ux=1021,Ps=1022,Jn=1023,hx=1024,fx=1025;var Ra=1026,zo=1027,dx=1028,px=1029,mx=1030,gx=1031,vx=1032,xx=1033,Op=33776,Up=33777,Vp=33778,Wp=33779,qp=35840,Xp=35841,Yp=35842,Zp=35843,yx=36196,jp=37492,Jp=37496,wx=37808,Mx=37809,bx=37810,_x=37811,Ex=37812,Sx=37813,Tx=37814,Ax=37815,Rx=37816,Lx=37817,Cx=37818,Px=37819,Dx=37820,zx=37821,Fx=36492,Ix=37840,kx=37841,Hx=37842,Bx=37843,Nx=37844,Gx=37845,Ox=37846,Ux=37847,Vx=37848,Wx=37849,qx=37850,Xx=37851,Yx=37852,Zx=37853,jx=2200,Jx=2201,Kx=2202,nc=2300,ic=2301,Tu=2302,Sa=2400,Ta=2401,rc=2402,Lf=2500,t0=2501,$x=0;var Va=3e3,Cf=3001,n0=3007,i0=3002,Qx=3003,r0=3004,s0=3005,a0=3006,ey=3200,ty=3201,Wa=0,ny=1;var Au=7680;var iy=519,Fo=35044,sc=35048;var Kp="300 es",Vr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},gi=[];for(let r=0;r<256;r++)gi[r]=(r<16?"0":"")+r.toString(16);var Ru=Math.PI/180,uh=180/Math.PI;function vr(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gi[r&255]+gi[r>>8&255]+gi[r>>16&255]+gi[r>>24&255]+"-"+gi[e&255]+gi[e>>8&255]+"-"+gi[e>>16&15|64]+gi[e>>24&255]+"-"+gi[t&63|128]+gi[t>>8&255]+"-"+gi[t>>16&255]+gi[t>>24&255]+gi[n&255]+gi[n>>8&255]+gi[n>>16&255]+gi[n>>24&255]).toUpperCase()}function Oi(r,e,t){return Math.max(e,Math.min(t,r))}function ry(r,e){return(r%e+e)%e}function Lu(r,e,t){return(1-t)*r+t*e}function $p(r){return(r&r-1)===0&&r!==0}function sy(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function ay(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}var be=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector2: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this)}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector2: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this)}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector2: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}};be.prototype.isVector2=!0;var ni=class{constructor(){this.elements=[1,0,0,0,1,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix3: the constructor no longer reads arguments. use .set() instead.")}set(e,t,n,i,s,a,o,c,u){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],u=n[1],h=n[4],d=n[7],m=n[2],v=n[5],y=n[8],x=i[0],A=i[3],M=i[6],f=i[1],H=i[4],F=i[7],D=i[2],E=i[5],G=i[8];return s[0]=a*x+o*f+c*D,s[3]=a*A+o*H+c*E,s[6]=a*M+o*F+c*G,s[1]=u*x+h*f+d*D,s[4]=u*A+h*H+d*E,s[7]=u*M+h*F+d*G,s[2]=m*x+v*f+y*D,s[5]=m*A+v*H+y*E,s[8]=m*M+v*F+y*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],u=e[7],h=e[8];return t*a*h-t*o*u-n*s*h+n*o*c+i*s*u-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],u=e[7],h=e[8],d=h*a-o*u,m=o*c-h*s,v=u*s-a*c,y=t*d+n*m+i*v;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/y;return e[0]=d*x,e[1]=(i*u-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=m*x,e[4]=(h*t-i*c)*x,e[5]=(i*s-o*t)*x,e[6]=v*x,e[7]=(n*c-u*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),u=Math.sin(s);return this.set(n*c,n*u,-n*(c*a+u*o)+a+e,-i*u,i*c,-i*(-u*a+c*o)+o+t,0,0,1),this}scale(e,t){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=t,n[4]*=t,n[7]*=t,this}rotate(e){let t=Math.cos(e),n=Math.sin(e),i=this.elements,s=i[0],a=i[3],o=i[6],c=i[1],u=i[4],h=i[7];return i[0]=t*s+n*c,i[3]=t*a+n*u,i[6]=t*o+n*h,i[1]=-n*s+t*c,i[4]=-n*a+t*u,i[7]=-n*o+t*h,this}translate(e,t){let n=this.elements;return n[0]+=e*n[2],n[3]+=e*n[5],n[6]+=e*n[8],n[1]+=t*n[2],n[4]+=t*n[5],n[7]+=t*n[8],this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ni.prototype.isMatrix3=!0;var oa,ps=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{oa===void 0&&(oa=document.createElementNS("http://www.w3.org/1999/xhtml","canvas")),oa.width=e.width,oa.height=e.height;let n=oa.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=oa}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}},oy=0,Ei=class r extends Vr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Vi,i=Vi,s=Bn,a=Rf,o=Jn,c=Yr,u=1,h=Va){super(),Object.defineProperty(this,"id",{value:oy++}),this.uuid=vr(),this.name="",this.image=e,this.mipmaps=[],this.mapping=t,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ni,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=h,this.version=0,this.onUpdate=null}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.image=e.image,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(this.image!==void 0){let i=this.image;if(i.uuid===void 0&&(i.uuid=vr()),!t&&e.images[i.uuid]===void 0){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Cu(i[a].image)):s.push(Cu(i[a]))}else s=Cu(i);e.images[i.uuid]={uuid:i.uuid,url:s}}n.image=i.uuid}return t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==e0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lh:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case ch:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lh:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case ch:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&this.version++}};Ei.DEFAULT_IMAGE=void 0;Ei.DEFAULT_MAPPING=e0;Ei.prototype.isTexture=!0;function Cu(r){return typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&r instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&r instanceof ImageBitmap?ps.getDataURL(r):r.data?{data:Array.prototype.slice.call(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bt=class{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector4: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector4: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,u=c[0],h=c[4],d=c[8],m=c[1],v=c[5],y=c[9],x=c[2],A=c[6],M=c[10];if(Math.abs(h-m)<.01&&Math.abs(d-x)<.01&&Math.abs(y-A)<.01){if(Math.abs(h+m)<.1&&Math.abs(d+x)<.1&&Math.abs(y+A)<.1&&Math.abs(u+v+M-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let H=(u+1)/2,F=(v+1)/2,D=(M+1)/2,E=(h+m)/4,G=(d+x)/4,J=(y+A)/4;return H>F&&H>D?H<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(H),i=E/n,s=G/n):F>D?F<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(F),n=E/i,s=J/i):D<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(D),n=G/s,i=J/s),this.set(n,i,s,t),this}let f=Math.sqrt((A-y)*(A-y)+(d-x)*(d-x)+(m-h)*(m-h));return Math.abs(f)<.001&&(f=1),this.x=(A-y)/f,this.y=(d-x)/f,this.z=(m-h)/f,this.w=Math.acos((u+v+M-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector4: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}};Bt.prototype.isVector4=!0;var vi=class extends Vr{constructor(e,t,n){super(),this.width=e,this.height=t,this.depth=1,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),n=n||{},this.texture=new Ei(void 0,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.image={},this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Bn,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null}setTexture(e){e.image={width:this.width,height:this.height,depth:this.depth},this.texture=e}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.depthTexture=e.depthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}};vi.prototype.isWebGLRenderTarget=!0;var hh=class extends vi{constructor(e,t,n){super(e,t,n),this.samples=4}copy(e){return super.copy.call(this,e),this.samples=e.samples,this}};hh.prototype.isWebGLMultisampleRenderTarget=!0;var Sn=class{constructor(e=0,t=0,n=0,i=1){this._x=e,this._y=t,this._z=n,this._w=i}static slerp(e,t,n,i){return console.warn("THREE.Quaternion: Static .slerp() has been deprecated. Use qm.slerpQuaternions( qa, qb, t ) instead."),n.slerpQuaternions(e,t,i)}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],u=n[i+1],h=n[i+2],d=n[i+3],m=s[a+0],v=s[a+1],y=s[a+2],x=s[a+3];if(o===0){e[t+0]=c,e[t+1]=u,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=m,e[t+1]=v,e[t+2]=y,e[t+3]=x;return}if(d!==x||c!==m||u!==v||h!==y){let A=1-o,M=c*m+u*v+h*y+d*x,f=M>=0?1:-1,H=1-M*M;if(H>Number.EPSILON){let D=Math.sqrt(H),E=Math.atan2(D,M*f);A=Math.sin(A*E)/D,o=Math.sin(o*E)/D}let F=o*f;if(c=c*A+m*F,u=u*A+v*F,h=h*A+y*F,d=d*A+x*F,A===1-o){let D=1/Math.sqrt(c*c+u*u+h*h+d*d);c*=D,u*=D,h*=D,d*=D}}e[t]=c,e[t+1]=u,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],u=n[i+2],h=n[i+3],d=s[a],m=s[a+1],v=s[a+2],y=s[a+3];return e[t]=o*y+h*d+c*v-u*m,e[t+1]=c*y+h*m+u*d-o*v,e[t+2]=u*y+h*v+o*m-c*d,e[t+3]=h*y-o*d-c*m-u*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){if(!(e&&e.isEuler))throw new Error("THREE.Quaternion: .setFromEuler() now expects an Euler rotation rather than a Vector3 and order.");let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,u=o(n/2),h=o(i/2),d=o(s/2),m=c(n/2),v=c(i/2),y=c(s/2);switch(a){case"XYZ":this._x=m*h*d+u*v*y,this._y=u*v*d-m*h*y,this._z=u*h*y+m*v*d,this._w=u*h*d-m*v*y;break;case"YXZ":this._x=m*h*d+u*v*y,this._y=u*v*d-m*h*y,this._z=u*h*y-m*v*d,this._w=u*h*d+m*v*y;break;case"ZXY":this._x=m*h*d-u*v*y,this._y=u*v*d+m*h*y,this._z=u*h*y+m*v*d,this._w=u*h*d-m*v*y;break;case"ZYX":this._x=m*h*d-u*v*y,this._y=u*v*d+m*h*y,this._z=u*h*y-m*v*d,this._w=u*h*d+m*v*y;break;case"YZX":this._x=m*h*d+u*v*y,this._y=u*v*d+m*h*y,this._z=u*h*y-m*v*d,this._w=u*h*d-m*v*y;break;case"XZY":this._x=m*h*d-u*v*y,this._y=u*v*d-m*h*y,this._z=u*h*y+m*v*d,this._w=u*h*d+m*v*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],u=t[2],h=t[6],d=t[10],m=n+o+d;if(m>0){let v=.5/Math.sqrt(m+1);this._w=.25/v,this._x=(h-c)*v,this._y=(s-u)*v,this._z=(a-i)*v}else if(n>o&&n>d){let v=2*Math.sqrt(1+n-o-d);this._w=(h-c)/v,this._x=.25*v,this._y=(i+a)/v,this._z=(s+u)/v}else if(o>d){let v=2*Math.sqrt(1+o-n-d);this._w=(s-u)/v,this._x=(i+a)/v,this._y=.25*v,this._z=(c+h)/v}else{let v=2*Math.sqrt(1+d-n-o);this._w=(a-i)/v,this._x=(s+u)/v,this._y=(c+h)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Oi(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e,t){return t!==void 0?(console.warn("THREE.Quaternion: .multiply() now only accepts one argument. Use .multiplyQuaternions( a, b ) instead."),this.multiplyQuaternions(e,t)):this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,u=t._z,h=t._w;return this._x=n*h+a*o+i*u-s*c,this._y=i*h+a*c+s*o-n*u,this._z=s*h+a*u+n*c-i*o,this._w=a*h-n*o-i*c-s*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let v=1-t;return this._w=v*a+t*this._w,this._x=v*n+t*this._x,this._y=v*i+t*this._y,this._z=v*s+t*this._z,this.normalize(),this._onChangeCallback(),this}let u=Math.sqrt(c),h=Math.atan2(u,o),d=Math.sin((1-t)*h)/u,m=Math.sin(t*h)/u;return this._w=a*d+this._w*m,this._x=n*d+this._x*m,this._y=i*d+this._y*m,this._z=s*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){this.copy(e).slerp(t,n)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}};Sn.prototype.isQuaternion=!0;var C=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Vector3: .multiply() now only accepts one argument. Use .multiplyVectors( a, b ) instead."),this.multiplyVectors(e,t)):(this.x*=e.x,this.y*=e.y,this.z*=e.z,this)}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return e&&e.isEuler||console.error("THREE.Vector3: .applyEuler() now expects an Euler rotation rather than a Vector3 and order."),this.applyQuaternion(Qp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,u=c*t+a*i-o*n,h=c*n+o*t-s*i,d=c*i+s*n-a*t,m=-s*t-a*n-o*i;return this.x=u*c+m*-s+h*-o-d*-a,this.y=h*c+m*-a+d*-s-u*-o,this.z=d*c+m*-o+u*-a-h*-s,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e,t){return t!==void 0?(console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."),this.crossVectors(e,t)):this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pu.copy(this).projectOnVector(e),this.sub(Pu)}reflect(e){return this.sub(Pu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Oi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector3: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}};C.prototype.isVector3=!0;var Pu=new C,Qp=new Sn,Wi=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,n=1/0,i=1/0,s=-1/0,a=-1/0,o=-1/0;for(let c=0,u=e.length;c<u;c+=3){let h=e[c],d=e[c+1],m=e[c+2];h<t&&(t=h),d<n&&(n=d),m<i&&(i=m),h>s&&(s=h),d>a&&(a=d),m>o&&(o=m)}return this.min.set(t,n,i),this.max.set(s,a,o),this}setFromBufferAttribute(e){let t=1/0,n=1/0,i=1/0,s=-1/0,a=-1/0,o=-1/0;for(let c=0,u=e.count;c<u;c++){let h=e.getX(c),d=e.getY(c),m=e.getZ(c);h<t&&(t=h),d<n&&(n=d),m<i&&(i=m),h>s&&(s=h),d>a&&(a=d),m>o&&(o=m)}return this.min.set(t,n,i),this.max.set(s,a,o),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=po.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e){return this.makeEmpty(),this.expandByObject(e)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return e===void 0&&(console.warn("THREE.Box3: .getCenter() target is now required"),e=new C),this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return e===void 0&&(console.warn("THREE.Box3: .getSize() target is now required"),e=new C),this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e){e.updateWorldMatrix(!1,!1);let t=e.geometry;t!==void 0&&(t.boundingBox===null&&t.computeBoundingBox(),Du.copy(t.boundingBox),Du.applyMatrix4(e.matrixWorld),this.union(Du));let n=e.children;for(let i=0,s=n.length;i<s;i++)this.expandByObject(n[i]);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t===void 0&&(console.warn("THREE.Box3: .getParameter() target is now required"),t=new C),t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,po),po.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mo),bl.subVectors(this.max,mo),la.subVectors(e.a,mo),ca.subVectors(e.b,mo),ua.subVectors(e.c,mo),rs.subVectors(ca,la),ss.subVectors(ua,ca),Rs.subVectors(la,ua);let t=[0,-rs.z,rs.y,0,-ss.z,ss.y,0,-Rs.z,Rs.y,rs.z,0,-rs.x,ss.z,0,-ss.x,Rs.z,0,-Rs.x,-rs.y,rs.x,0,-ss.y,ss.x,0,-Rs.y,Rs.x,0];return!zu(t,la,ca,ua,bl)||(t=[1,0,0,0,1,0,0,0,1],!zu(t,la,ca,ua,bl))?!1:(_l.crossVectors(rs,ss),t=[_l.x,_l.y,_l.z],zu(t,la,ca,ua,bl))}clampPoint(e,t){return t===void 0&&(console.warn("THREE.Box3: .clampPoint() target is now required"),t=new C),t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return po.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return e===void 0&&console.error("THREE.Box3: .getBoundingSphere() target is now required"),this.getCenter(e.center),e.radius=this.getSize(po).length()*.5,e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};Wi.prototype.isBox3=!0;var kr=[new C,new C,new C,new C,new C,new C,new C,new C],po=new C,Du=new Wi,la=new C,ca=new C,ua=new C,rs=new C,ss=new C,Rs=new C,mo=new C,bl=new C,_l=new C,Ls=new C;function zu(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Ls.fromArray(r,s);let o=i.x*Math.abs(Ls.x)+i.y*Math.abs(Ls.y)+i.z*Math.abs(Ls.z),c=e.dot(Ls),u=t.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(c,u,h),Math.min(c,u,h))>o)return!1}return!0}var ly=new Wi,em=new C,Fu=new C,Iu=new C,ms=class{constructor(e=new C,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ly.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t===void 0&&(console.warn("THREE.Sphere: .clampPoint() target is now required"),t=new C),t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return e===void 0&&(console.warn("THREE.Sphere: .getBoundingBox() target is now required"),e=new Wi),this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){Iu.subVectors(e,this.center);let t=Iu.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.add(Iu.multiplyScalar(i/n)),this.radius+=i}return this}union(e){return Fu.subVectors(e.center,this.center).normalize().multiplyScalar(e.radius),this.expandByPoint(em.copy(e.center).add(Fu)),this.expandByPoint(em.copy(e.center).sub(Fu)),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hr=new C,ku=new C,El=new C,as=new C,Hu=new C,Sl=new C,Bu=new C,Wr=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t===void 0&&(console.warn("THREE.Ray: .at() target is now required"),t=new C),t.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hr)),this}closestPointToPoint(e,t){t===void 0&&(console.warn("THREE.Ray: .closestPointToPoint() target is now required"),t=new C),t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hr.copy(this.direction).multiplyScalar(t).add(this.origin),Hr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ku.copy(e).add(t).multiplyScalar(.5),El.copy(t).sub(e).normalize(),as.copy(this.origin).sub(ku);let s=e.distanceTo(t)*.5,a=-this.direction.dot(El),o=as.dot(this.direction),c=-as.dot(El),u=as.lengthSq(),h=Math.abs(1-a*a),d,m,v,y;if(h>0)if(d=a*c-o,m=a*o-c,y=s*h,d>=0)if(m>=-y)if(m<=y){let x=1/h;d*=x,m*=x,v=d*(d+a*m+2*o)+m*(a*d+m+2*c)+u}else m=s,d=Math.max(0,-(a*m+o)),v=-d*d+m*(m+2*c)+u;else m=-s,d=Math.max(0,-(a*m+o)),v=-d*d+m*(m+2*c)+u;else m<=-y?(d=Math.max(0,-(-a*s+o)),m=d>0?-s:Math.min(Math.max(-s,-c),s),v=-d*d+m*(m+2*c)+u):m<=y?(d=0,m=Math.min(Math.max(-s,-c),s),v=m*(m+2*c)+u):(d=Math.max(0,-(a*s+o)),m=d>0?s:Math.min(Math.max(-s,-c),s),v=-d*d+m*(m+2*c)+u);else m=a>0?-s:s,d=Math.max(0,-(a*m+o)),v=-d*d+m*(m+2*c)+u;return n&&n.copy(this.direction).multiplyScalar(d).add(this.origin),i&&i.copy(El).multiplyScalar(m).add(ku),v}intersectSphere(e,t){Hr.subVectors(e.center,this.origin);let n=Hr.dot(this.direction),i=Hr.dot(Hr)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return o<0&&c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,u=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,m=this.origin;return u>=0?(n=(e.min.x-m.x)*u,i=(e.max.x-m.x)*u):(n=(e.max.x-m.x)*u,i=(e.min.x-m.x)*u),h>=0?(s=(e.min.y-m.y)*h,a=(e.max.y-m.y)*h):(s=(e.max.y-m.y)*h,a=(e.min.y-m.y)*h),n>a||s>i||((s>n||n!==n)&&(n=s),(a<i||i!==i)&&(i=a),d>=0?(o=(e.min.z-m.z)*d,c=(e.max.z-m.z)*d):(o=(e.max.z-m.z)*d,c=(e.min.z-m.z)*d),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Hr)!==null}intersectTriangle(e,t,n,i,s){Hu.subVectors(t,e),Sl.subVectors(n,e),Bu.crossVectors(Hu,Sl);let a=this.direction.dot(Bu),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;as.subVectors(this.origin,e);let c=o*this.direction.dot(Sl.crossVectors(as,Sl));if(c<0)return null;let u=o*this.direction.dot(Hu.cross(as));if(u<0||c+u>a)return null;let h=-o*as.dot(Bu);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class r{constructor(){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix4: the constructor no longer reads arguments. use .set() instead.")}set(e,t,n,i,s,a,o,c,u,h,d,m,v,y,x,A){let M=this.elements;return M[0]=e,M[4]=t,M[8]=n,M[12]=i,M[1]=s,M[5]=a,M[9]=o,M[13]=c,M[2]=u,M[6]=h,M[10]=d,M[14]=m,M[3]=v,M[7]=y,M[11]=x,M[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ha.setFromMatrixColumn(e,0).length(),s=1/ha.setFromMatrixColumn(e,1).length(),a=1/ha.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){e&&e.isEuler||console.error("THREE.Matrix4: .makeRotationFromEuler() now expects a Euler rotation rather than a Vector3 and order.");let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),u=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let m=a*h,v=a*d,y=o*h,x=o*d;t[0]=c*h,t[4]=-c*d,t[8]=u,t[1]=v+y*u,t[5]=m-x*u,t[9]=-o*c,t[2]=x-m*u,t[6]=y+v*u,t[10]=a*c}else if(e.order==="YXZ"){let m=c*h,v=c*d,y=u*h,x=u*d;t[0]=m+x*o,t[4]=y*o-v,t[8]=a*u,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=v*o-y,t[6]=x+m*o,t[10]=a*c}else if(e.order==="ZXY"){let m=c*h,v=c*d,y=u*h,x=u*d;t[0]=m-x*o,t[4]=-a*d,t[8]=y+v*o,t[1]=v+y*o,t[5]=a*h,t[9]=x-m*o,t[2]=-a*u,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let m=a*h,v=a*d,y=o*h,x=o*d;t[0]=c*h,t[4]=y*u-v,t[8]=m*u+x,t[1]=c*d,t[5]=x*u+m,t[9]=v*u-y,t[2]=-u,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let m=a*c,v=a*u,y=o*c,x=o*u;t[0]=c*h,t[4]=x-m*d,t[8]=y*d+v,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-u*h,t[6]=v*d+y,t[10]=m-x*d}else if(e.order==="XZY"){let m=a*c,v=a*u,y=o*c,x=o*u;t[0]=c*h,t[4]=-d,t[8]=u*h,t[1]=m*d+x,t[5]=a*h,t[9]=v*d-y,t[2]=y*d-v,t[6]=o*h,t[10]=x*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cy,e,uy)}lookAt(e,t,n){let i=this.elements;return ji.subVectors(e,t),ji.lengthSq()===0&&(ji.z=1),ji.normalize(),os.crossVectors(n,ji),os.lengthSq()===0&&(Math.abs(n.z)===1?ji.x+=1e-4:ji.z+=1e-4,ji.normalize(),os.crossVectors(n,ji)),os.normalize(),Tl.crossVectors(ji,os),i[0]=os.x,i[4]=Tl.x,i[8]=ji.x,i[1]=os.y,i[5]=Tl.y,i[9]=ji.y,i[2]=os.z,i[6]=Tl.z,i[10]=ji.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Matrix4: .multiply() now only accepts one argument. Use .multiplyMatrices( a, b ) instead."),this.multiplyMatrices(e,t)):this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],u=n[12],h=n[1],d=n[5],m=n[9],v=n[13],y=n[2],x=n[6],A=n[10],M=n[14],f=n[3],H=n[7],F=n[11],D=n[15],E=i[0],G=i[4],J=i[8],ee=i[12],te=i[1],ne=i[5],ie=i[9],W=i[13],Z=i[2],j=i[6],O=i[10],de=i[14],ge=i[3],Me=i[7],ae=i[11],ke=i[15];return s[0]=a*E+o*te+c*Z+u*ge,s[4]=a*G+o*ne+c*j+u*Me,s[8]=a*J+o*ie+c*O+u*ae,s[12]=a*ee+o*W+c*de+u*ke,s[1]=h*E+d*te+m*Z+v*ge,s[5]=h*G+d*ne+m*j+v*Me,s[9]=h*J+d*ie+m*O+v*ae,s[13]=h*ee+d*W+m*de+v*ke,s[2]=y*E+x*te+A*Z+M*ge,s[6]=y*G+x*ne+A*j+M*Me,s[10]=y*J+x*ie+A*O+M*ae,s[14]=y*ee+x*W+A*de+M*ke,s[3]=f*E+H*te+F*Z+D*ge,s[7]=f*G+H*ne+F*j+D*Me,s[11]=f*J+H*ie+F*O+D*ae,s[15]=f*ee+H*W+F*de+D*ke,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],u=e[13],h=e[2],d=e[6],m=e[10],v=e[14],y=e[3],x=e[7],A=e[11],M=e[15];return y*(+s*c*d-i*u*d-s*o*m+n*u*m+i*o*v-n*c*v)+x*(+t*c*v-t*u*m+s*a*m-i*a*v+i*u*h-s*c*h)+A*(+t*u*d-t*o*v-s*a*d+n*a*v+s*o*h-n*u*h)+M*(-i*o*h-t*c*d+t*o*m+i*a*d-n*a*m+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],u=e[7],h=e[8],d=e[9],m=e[10],v=e[11],y=e[12],x=e[13],A=e[14],M=e[15],f=d*A*u-x*m*u+x*c*v-o*A*v-d*c*M+o*m*M,H=y*m*u-h*A*u-y*c*v+a*A*v+h*c*M-a*m*M,F=h*x*u-y*d*u+y*o*v-a*x*v-h*o*M+a*d*M,D=y*d*c-h*x*c-y*o*m+a*x*m+h*o*A-a*d*A,E=t*f+n*H+i*F+s*D;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/E;return e[0]=f*G,e[1]=(x*m*s-d*A*s-x*i*v+n*A*v+d*i*M-n*m*M)*G,e[2]=(o*A*s-x*c*s+x*i*u-n*A*u-o*i*M+n*c*M)*G,e[3]=(d*c*s-o*m*s-d*i*u+n*m*u+o*i*v-n*c*v)*G,e[4]=H*G,e[5]=(h*A*s-y*m*s+y*i*v-t*A*v-h*i*M+t*m*M)*G,e[6]=(y*c*s-a*A*s-y*i*u+t*A*u+a*i*M-t*c*M)*G,e[7]=(a*m*s-h*c*s+h*i*u-t*m*u-a*i*v+t*c*v)*G,e[8]=F*G,e[9]=(y*d*s-h*x*s-y*n*v+t*x*v+h*n*M-t*d*M)*G,e[10]=(a*x*s-y*o*s+y*n*u-t*x*u-a*n*M+t*o*M)*G,e[11]=(h*o*s-a*d*s-h*n*u+t*d*u+a*n*v-t*o*v)*G,e[12]=D*G,e[13]=(h*x*i-y*d*i+y*n*m-t*x*m-h*n*A+t*d*A)*G,e[14]=(y*o*i-a*x*i-y*n*c+t*x*c+a*n*A-t*o*A)*G,e[15]=(a*d*i-h*o*i+h*n*c-t*d*c-a*n*m+t*o*m)*G,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,u=s*a,h=s*o;return this.set(u*a+n,u*o-i*c,u*c+i*o,0,u*o+i*c,h*o+n,h*c-i*a,0,u*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n){return this.set(1,t,n,0,e,1,n,0,e,t,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,u=s+s,h=a+a,d=o+o,m=s*u,v=s*h,y=s*d,x=a*h,A=a*d,M=o*d,f=c*u,H=c*h,F=c*d,D=n.x,E=n.y,G=n.z;return i[0]=(1-(x+M))*D,i[1]=(v+F)*D,i[2]=(y-H)*D,i[3]=0,i[4]=(v-F)*E,i[5]=(1-(m+M))*E,i[6]=(A+f)*E,i[7]=0,i[8]=(y+H)*G,i[9]=(A-f)*G,i[10]=(1-(m+x))*G,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=ha.set(i[0],i[1],i[2]).length(),a=ha.set(i[4],i[5],i[6]).length(),o=ha.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],fr.copy(this);let u=1/s,h=1/a,d=1/o;return fr.elements[0]*=u,fr.elements[1]*=u,fr.elements[2]*=u,fr.elements[4]*=h,fr.elements[5]*=h,fr.elements[6]*=h,fr.elements[8]*=d,fr.elements[9]*=d,fr.elements[10]*=d,t.setFromRotationMatrix(fr),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a){a===void 0&&console.warn("THREE.Matrix4: .makePerspective() has been redefined and has a new signature. Please check the docs.");let o=this.elements,c=2*s/(t-e),u=2*s/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),m=-(a+s)/(a-s),v=-2*a*s/(a-s);return o[0]=c,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=u,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=m,o[14]=v,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,i,s,a){let o=this.elements,c=1/(t-e),u=1/(n-i),h=1/(a-s),d=(t+e)*c,m=(n+i)*u,v=(a+s)*h;return o[0]=2*c,o[4]=0,o[8]=0,o[12]=-d,o[1]=0,o[5]=2*u,o[9]=0,o[13]=-m,o[2]=0,o[6]=0,o[10]=-2*h,o[14]=-v,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};st.prototype.isMatrix4=!0;var ha=new C,fr=new st,cy=new C(0,0,0),uy=new C(1,1,1),os=new C,Tl=new C,ji=new C,tm=new st,nm=new Sn,qr=class r{constructor(e=0,t=0,n=0,i=r.DefaultOrder){this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._order=i||this._order,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t,n){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],u=i[5],h=i[9],d=i[2],m=i[6],v=i[10];switch(t=t||this._order,t){case"XYZ":this._y=Math.asin(Oi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,v),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Oi(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,v),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Oi(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,v),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Oi(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,v),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Oi(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,v));break;case"XZY":this._z=Math.asin(-Oi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,v),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n!==!1&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tm,t,n)}setFromVector3(e,t){return this.set(e.x,e.y,e.z,t||this._order)}reorder(e){return nm.setFromEuler(this),this.setFromQuaternion(nm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}toVector3(e){return e?e.set(this._x,this._y,this._z):new C(this._x,this._y,this._z)}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}};qr.prototype.isEuler=!0;qr.DefaultOrder="XYZ";qr.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];var ac=class{constructor(){this.mask=1}set(e){this.mask=1<<e|0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}},hy=0,im=new C,fa=new Sn,Br=new st,Al=new C,go=new C,fy=new C,dy=new Sn,rm=new C(1,0,0),sm=new C(0,1,0),am=new C(0,0,1),py={type:"added"},om={type:"removed"},Tn=class r extends Vr{constructor(){super(),Object.defineProperty(this,"id",{value:hy++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DefaultUp.clone();let e=new C,t=new qr,n=new Sn,i=new C(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new st},normalMatrix:{value:new ni}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=r.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.layers=new ac,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fa.setFromAxisAngle(e,t),this.quaternion.multiply(fa),this}rotateOnWorldAxis(e,t){return fa.setFromAxisAngle(e,t),this.quaternion.premultiply(fa),this}rotateX(e){return this.rotateOnAxis(rm,e)}rotateY(e){return this.rotateOnAxis(sm,e)}rotateZ(e){return this.rotateOnAxis(am,e)}translateOnAxis(e,t){return im.copy(e).applyQuaternion(this.quaternion),this.position.add(im.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rm,e)}translateY(e){return this.translateOnAxis(sm,e)}translateZ(e){return this.translateOnAxis(am,e)}localToWorld(e){return e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return e.applyMatrix4(Br.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Al.copy(e):Al.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Br.lookAt(go,Al,this.up):Br.lookAt(Al,go,this.up),this.quaternion.setFromRotationMatrix(Br),i&&(Br.extractRotation(i.matrixWorld),fa.setFromRotationMatrix(Br),this.quaternion.premultiply(fa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(py)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(om)),this}clear(){for(let e=0;e<this.children.length;e++){let t=this.children[e];t.parent=null,t.dispatchEvent(om)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),Br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Br.multiply(e.parent.matrixWorld)),e.applyMatrix4(Br),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getWorldPosition(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldPosition() target is now required"),e=new C),this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldQuaternion() target is now required"),e=new Sn),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,e,fy),e}getWorldScale(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldScale() target is now required"),e=new C),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,dy,e),e}getWorldDirection(e){e===void 0&&(console.warn("THREE.Object3D: .getWorldDirection() target is now required"),e=new C),this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),JSON.stringify(this.userData)!=="{}"&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let u=0,h=c.length;u<h;u++){let d=c[u];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),u=a(e.textures),h=a(e.images),d=a(e.shapes),m=a(e.skeletons),v=a(e.animations);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),v.length>0&&(n.animations=v)}return n.object=i,n;function a(o){let c=[];for(let u in o){let h=o[u];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Tn.DefaultUp=new C(0,1,0);Tn.DefaultMatrixAutoUpdate=!0;Tn.prototype.isObject3D=!0;var Nu=new C,my=new C,gy=new ni,Ui=class{constructor(e=new C(1,0,0),t=0){this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Nu.subVectors(n,t).cross(my.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t===void 0&&(console.warn("THREE.Plane: .projectPoint() target is now required"),t=new C),t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,t){t===void 0&&(console.warn("THREE.Plane: .intersectLine() target is now required"),t=new C);let n=e.delta(Nu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(n).multiplyScalar(s).add(e.start)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e===void 0&&(console.warn("THREE.Plane: .coplanarPoint() target is now required"),e=new C),e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gy.getNormalMatrix(e),i=this.coplanarPoint(Nu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};Ui.prototype.isPlane=!0;var dr=new C,Nr=new C,Gu=new C,Gr=new C,da=new C,pa=new C,lm=new C,Ou=new C,Uu=new C,Vu=new C,_i=class r{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i===void 0&&(console.warn("THREE.Triangle: .getNormal() target is now required"),i=new C),i.subVectors(n,t),dr.subVectors(e,t),i.cross(dr);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){dr.subVectors(i,t),Nr.subVectors(n,t),Gu.subVectors(e,t);let a=dr.dot(dr),o=dr.dot(Nr),c=dr.dot(Gu),u=Nr.dot(Nr),h=Nr.dot(Gu),d=a*u-o*o;if(s===void 0&&(console.warn("THREE.Triangle: .getBarycoord() target is now required"),s=new C),d===0)return s.set(-2,-1,-1);let m=1/d,v=(u*c-o*h)*m,y=(a*h-o*c)*m;return s.set(1-v-y,y,v)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Gr),Gr.x>=0&&Gr.y>=0&&Gr.x+Gr.y<=1}static getUV(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,Gr),c.set(0,0),c.addScaledVector(s,Gr.x),c.addScaledVector(a,Gr.y),c.addScaledVector(o,Gr.z),c}static isFrontFacing(e,t,n,i){return dr.subVectors(n,t),Nr.subVectors(e,t),dr.cross(Nr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dr.subVectors(this.c,this.b),Nr.subVectors(this.a,this.b),dr.cross(Nr).length()*.5}getMidpoint(e){return e===void 0&&(console.warn("THREE.Triangle: .getMidpoint() target is now required"),e=new C),e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e===void 0&&(console.warn("THREE.Triangle: .getPlane() target is now required"),e=new Ui),e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return r.getUV(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){t===void 0&&(console.warn("THREE.Triangle: .closestPointToPoint() target is now required"),t=new C);let n=this.a,i=this.b,s=this.c,a,o;da.subVectors(i,n),pa.subVectors(s,n),Ou.subVectors(e,n);let c=da.dot(Ou),u=pa.dot(Ou);if(c<=0&&u<=0)return t.copy(n);Uu.subVectors(e,i);let h=da.dot(Uu),d=pa.dot(Uu);if(h>=0&&d<=h)return t.copy(i);let m=c*d-h*u;if(m<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(da,a);Vu.subVectors(e,s);let v=da.dot(Vu),y=pa.dot(Vu);if(y>=0&&v<=y)return t.copy(s);let x=v*u-c*y;if(x<=0&&u>=0&&y<=0)return o=u/(u-y),t.copy(n).addScaledVector(pa,o);let A=h*y-v*d;if(A<=0&&d-h>=0&&v-y>=0)return lm.subVectors(s,i),o=(d-h)/(d-h+(v-y)),t.copy(i).addScaledVector(lm,o);let M=1/(A+x+m);return a=x*M,o=m*M,t.copy(n).addScaledVector(da,a).addScaledVector(pa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vy=0;function pi(){Object.defineProperty(this,"id",{value:vy++}),this.uuid=vr(),this.name="",this.type="Material",this.fog=!0,this.blending=To,this.side=zc,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Qm,this.blendDst=mi,this.blendEquation=Tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=oh,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Au,this.stencilZFail=Au,this.stencilZPass=Au,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaTest=0,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0}pi.prototype=Object.assign(Object.create(Vr.prototype),{constructor:pi,isMaterial:!0,onBuild:function(){},onBeforeCompile:function(){},customProgramCacheKey:function(){return this.onBeforeCompile.toString()},setValues:function(r){if(r!==void 0)for(let e in r){let t=r[e];if(t===void 0){console.warn("THREE.Material: '"+e+"' parameter is undefined.");continue}if(e==="shading"){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=t===$m;continue}let n=this[e];if(n===void 0){console.warn("THREE."+this.type+": '"+e+"' is not a property of this material.");continue}n&&n.isColor?n.set(t):n&&n.isVector3&&t&&t.isVector3?n.copy(t):this[e]=t}},toJSON:function(r){let e=r===void 0||typeof r=="string";e&&(r={textures:{},images:{}});let t={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen&&this.sheen.isColor&&(t.sheen=this.sheen.getHex()),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(r).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(r).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(r).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(r).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(r).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(r).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(r).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(r).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(r).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(r).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(r).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(r).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(r).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(r).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(r).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(r).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(r).uuid),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==To&&(t.blending=this.blending),this.side!==zc&&(t.side=this.side),this.vertexColors&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=this.transparent),t.depthFunc=this.depthFunc,t.depthTest=this.depthTest,t.depthWrite=this.depthWrite,t.colorWrite=this.colorWrite,t.stencilWrite=this.stencilWrite,t.stencilWriteMask=this.stencilWriteMask,t.stencilFunc=this.stencilFunc,t.stencilRef=this.stencilRef,t.stencilFuncMask=this.stencilFuncMask,t.stencilFail=this.stencilFail,t.stencilZFail=this.stencilZFail,t.stencilZPass=this.stencilZPass,this.rotation&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(t.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=this.premultipliedAlpha),this.wireframe===!0&&(t.wireframe=this.wireframe),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.morphTargets===!0&&(t.morphTargets=!0),this.morphNormals===!0&&(t.morphNormals=!0),this.skinning===!0&&(t.skinning=!0),this.flatShading===!0&&(t.flatShading=this.flatShading),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),JSON.stringify(this.userData)!=="{}"&&(t.userData=this.userData);function n(i){let s=[];for(let a in i){let o=i[a];delete o.metadata,s.push(o)}return s}if(e){let i=n(r.textures),s=n(r.images);i.length>0&&(t.textures=i),s.length>0&&(t.images=s)}return t},clone:function(){return new this.constructor().copy(this)},copy:function(r){this.name=r.name,this.fog=r.fog,this.blending=r.blending,this.side=r.side,this.vertexColors=r.vertexColors,this.opacity=r.opacity,this.transparent=r.transparent,this.blendSrc=r.blendSrc,this.blendDst=r.blendDst,this.blendEquation=r.blendEquation,this.blendSrcAlpha=r.blendSrcAlpha,this.blendDstAlpha=r.blendDstAlpha,this.blendEquationAlpha=r.blendEquationAlpha,this.depthFunc=r.depthFunc,this.depthTest=r.depthTest,this.depthWrite=r.depthWrite,this.stencilWriteMask=r.stencilWriteMask,this.stencilFunc=r.stencilFunc,this.stencilRef=r.stencilRef,this.stencilFuncMask=r.stencilFuncMask,this.stencilFail=r.stencilFail,this.stencilZFail=r.stencilZFail,this.stencilZPass=r.stencilZPass,this.stencilWrite=r.stencilWrite;let e=r.clippingPlanes,t=null;if(e!==null){let n=e.length;t=new Array(n);for(let i=0;i!==n;++i)t[i]=e[i].clone()}return this.clippingPlanes=t,this.clipIntersection=r.clipIntersection,this.clipShadows=r.clipShadows,this.shadowSide=r.shadowSide,this.colorWrite=r.colorWrite,this.precision=r.precision,this.polygonOffset=r.polygonOffset,this.polygonOffsetFactor=r.polygonOffsetFactor,this.polygonOffsetUnits=r.polygonOffsetUnits,this.dithering=r.dithering,this.alphaTest=r.alphaTest,this.alphaToCoverage=r.alphaToCoverage,this.premultipliedAlpha=r.premultipliedAlpha,this.visible=r.visible,this.toneMapped=r.toneMapped,this.userData=JSON.parse(JSON.stringify(r.userData)),this},dispose:function(){this.dispatchEvent({type:"dispose"})}});Object.defineProperty(pi.prototype,"needsUpdate",{set:function(r){r===!0&&this.version++}});var o0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},Rl={h:0,s:0,l:0};function Wu(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}function qu(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Xu(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ye=class{constructor(e,t,n){return t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,this}setRGB(e,t,n){return this.r=e,this.g=t,this.b=n,this}setHSL(e,t,n){if(e=ry(e,1),t=Oi(t,0,1),n=Oi(n,0,1),t===0)this.r=this.g=this.b=n;else{let i=n<=.5?n*(1+t):n+t-n*t,s=2*n-i;this.r=Wu(s,i,e+1/3),this.g=Wu(s,i,e),this.b=Wu(s,i,e-1/3)}return this}setStyle(e){function t(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let i,s=n[1],a=n[2];switch(s){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(255,parseInt(i[1],10))/255,this.g=Math.min(255,parseInt(i[2],10))/255,this.b=Math.min(255,parseInt(i[3],10))/255,t(i[4]),this;if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(100,parseInt(i[1],10))/100,this.g=Math.min(100,parseInt(i[2],10))/100,this.b=Math.min(100,parseInt(i[3],10))/100,t(i[4]),this;break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)){let o=parseFloat(i[1])/360,c=parseInt(i[2],10)/100,u=parseInt(i[3],10)/100;return t(i[4]),this.setHSL(o,c,u)}break}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let i=n[1],s=i.length;if(s===3)return this.r=parseInt(i.charAt(0)+i.charAt(0),16)/255,this.g=parseInt(i.charAt(1)+i.charAt(1),16)/255,this.b=parseInt(i.charAt(2)+i.charAt(2),16)/255,this;if(s===6)return this.r=parseInt(i.charAt(0)+i.charAt(1),16)/255,this.g=parseInt(i.charAt(2)+i.charAt(3),16)/255,this.b=parseInt(i.charAt(4)+i.charAt(5),16)/255,this}return e&&e.length>0?this.setColorName(e):this}setColorName(e){let t=o0[e.toLowerCase()];return t!==void 0?this.setHex(t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copyGammaToLinear(e,t=2){return this.r=Math.pow(e.r,t),this.g=Math.pow(e.g,t),this.b=Math.pow(e.b,t),this}copyLinearToGamma(e,t=2){let n=t>0?1/t:1;return this.r=Math.pow(e.r,n),this.g=Math.pow(e.g,n),this.b=Math.pow(e.b,n),this}convertGammaToLinear(e){return this.copyGammaToLinear(this,e),this}convertLinearToGamma(e){return this.copyLinearToGamma(this,e),this}copySRGBToLinear(e){return this.r=qu(e.r),this.g=qu(e.g),this.b=qu(e.b),this}copyLinearToSRGB(e){return this.r=Xu(e.r),this.g=Xu(e.g),this.b=Xu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(){return this.r*255<<16^this.g*255<<8^this.b*255<<0}getHexString(){return("000000"+this.getHex().toString(16)).slice(-6)}getHSL(e){e===void 0&&(console.warn("THREE.Color: .getHSL() target is now required"),e={h:0,s:0,l:0});let t=this.r,n=this.g,i=this.b,s=Math.max(t,n,i),a=Math.min(t,n,i),o,c,u=(a+s)/2;if(a===s)o=0,c=0;else{let h=s-a;switch(c=u<=.5?h/(s+a):h/(2-s-a),s){case t:o=(n-i)/h+(n<i?6:0);break;case n:o=(i-t)/h+2;break;case i:o=(t-n)/h+4;break}o/=6}return e.h=o,e.s=c,e.l=u,e}getStyle(){return"rgb("+(this.r*255|0)+","+(this.g*255|0)+","+(this.b*255|0)+")"}offsetHSL(e,t,n){return this.getHSL(pr),pr.h+=e,pr.s+=t,pr.l+=n,this.setHSL(pr.h,pr.s,pr.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pr),e.getHSL(Rl);let n=Lu(pr.h,Rl.h,t),i=Lu(pr.s,Rl.s,t),s=Lu(pr.l,Rl.l,t);return this.setHSL(n,i,s),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),e.normalized===!0&&(this.r/=255,this.g/=255,this.b/=255),this}toJSON(){return this.getHex()}};Ye.NAMES=o0;Ye.prototype.isColor=!0;Ye.prototype.r=1;Ye.prototype.g=1;Ye.prototype.b=1;var Io=class extends pi{constructor(e){super(),this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this}};Io.prototype.isMeshBasicMaterial=!0;var On=new C,Ll=new be,kt=class{constructor(e,t,n){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n===!0,this.usage=Fo,this.updateRange={offset:0,count:-1},this.version=0,this.onUploadCallback=function(){}}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}copyColorsArray(e){let t=this.array,n=0;for(let i=0,s=e.length;i<s;i++){let a=e[i];a===void 0&&(console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined",i),a=new Ye),t[n++]=a.r,t[n++]=a.g,t[n++]=a.b}return this}copyVector2sArray(e){let t=this.array,n=0;for(let i=0,s=e.length;i<s;i++){let a=e[i];a===void 0&&(console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined",i),a=new be),t[n++]=a.x,t[n++]=a.y}return this}copyVector3sArray(e){let t=this.array,n=0;for(let i=0,s=e.length;i<s;i++){let a=e[i];a===void 0&&(console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined",i),a=new C),t[n++]=a.x,t[n++]=a.y,t[n++]=a.z}return this}copyVector4sArray(e){let t=this.array,n=0;for(let i=0,s=e.length;i<s;i++){let a=e[i];a===void 0&&(console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined",i),a=new Bt),t[n++]=a.x,t[n++]=a.y,t[n++]=a.z,t[n++]=a.w}return this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ll.fromBufferAttribute(this,t),Ll.applyMatrix3(e),this.setXY(t,Ll.x,Ll.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyMatrix3(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)On.x=this.getX(t),On.y=this.getY(t),On.z=this.getZ(t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)On.x=this.getX(t),On.y=this.getY(t),On.z=this.getZ(t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)On.x=this.getX(t),On.y=this.getY(t),On.z=this.getZ(t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){return this.array[e*this.itemSize]}setX(e,t){return this.array[e*this.itemSize]=t,this}getY(e){return this.array[e*this.itemSize+1]}setY(e,t){return this.array[e*this.itemSize+1]=t,this}getZ(e){return this.array[e*this.itemSize+2]}setZ(e,t){return this.array[e*this.itemSize+2]=t,this}getW(e){return this.array[e*this.itemSize+3]}setW(e,t){return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.prototype.slice.call(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fo&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}};kt.prototype.isBufferAttribute=!0;var oc=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lc=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},fh=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};fh.prototype.isFloat16BufferAttribute=!0;var oi=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}};function l0(r){if(r.length===0)return-1/0;let e=r[0];for(let t=1,n=r.length;t<n;++t)r[t]>e&&(e=r[t]);return e}var xy=0,Er=new st,Yu=new Tn,ma=new C,Ji=new Wi,vo=new Wi,hi=new C,An=class r extends Vr{constructor(){super(),Object.defineProperty(this,"id",{value:xy++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(l0(e)>65535?lc:oc)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ni().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}rotateX(e){return Er.makeRotationX(e),this.applyMatrix4(Er),this}rotateY(e){return Er.makeRotationY(e),this.applyMatrix4(Er),this}rotateZ(e){return Er.makeRotationZ(e),this.applyMatrix4(Er),this}translate(e,t,n){return Er.makeTranslation(e,t,n),this.applyMatrix4(Er),this}scale(e,t,n){return Er.makeScale(e,t,n),this.applyMatrix4(Er),this}lookAt(e){return Yu.lookAt(e),Yu.updateMatrix(),this.applyMatrix4(Yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ma).negate(),this.translate(ma.x,ma.y,ma.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new oi(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Ji.setFromBufferAttribute(s),this.morphTargetsRelative?(hi.addVectors(this.boundingBox.min,Ji.min),this.boundingBox.expandByPoint(hi),hi.addVectors(this.boundingBox.max,Ji.max),this.boundingBox.expandByPoint(hi)):(this.boundingBox.expandByPoint(Ji.min),this.boundingBox.expandByPoint(Ji.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Ji.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];vo.setFromBufferAttribute(o),this.morphTargetsRelative?(hi.addVectors(Ji.min,vo.min),Ji.expandByPoint(hi),hi.addVectors(Ji.max,vo.max),Ji.expandByPoint(hi)):(Ji.expandByPoint(vo.min),Ji.expandByPoint(vo.max))}Ji.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)hi.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(hi));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)hi.fromBufferAttribute(o,u),c&&(ma.fromBufferAttribute(e,u),hi.add(ma)),i=Math.max(i,n.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeFaceNormals(){}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,s=t.normal.array,a=t.uv.array,o=i.length/3;t.tangent===void 0&&this.setAttribute("tangent",new kt(new Float32Array(4*o),4));let c=t.tangent.array,u=[],h=[];for(let te=0;te<o;te++)u[te]=new C,h[te]=new C;let d=new C,m=new C,v=new C,y=new be,x=new be,A=new be,M=new C,f=new C;function H(te,ne,ie){d.fromArray(i,te*3),m.fromArray(i,ne*3),v.fromArray(i,ie*3),y.fromArray(a,te*2),x.fromArray(a,ne*2),A.fromArray(a,ie*2),m.sub(d),v.sub(d),x.sub(y),A.sub(y);let W=1/(x.x*A.y-A.x*x.y);isFinite(W)&&(M.copy(m).multiplyScalar(A.y).addScaledVector(v,-x.y).multiplyScalar(W),f.copy(v).multiplyScalar(x.x).addScaledVector(m,-A.x).multiplyScalar(W),u[te].add(M),u[ne].add(M),u[ie].add(M),h[te].add(f),h[ne].add(f),h[ie].add(f))}let F=this.groups;F.length===0&&(F=[{start:0,count:n.length}]);for(let te=0,ne=F.length;te<ne;++te){let ie=F[te],W=ie.start,Z=ie.count;for(let j=W,O=W+Z;j<O;j+=3)H(n[j+0],n[j+1],n[j+2])}let D=new C,E=new C,G=new C,J=new C;function ee(te){G.fromArray(s,te*3),J.copy(G);let ne=u[te];D.copy(ne),D.sub(G.multiplyScalar(G.dot(ne))).normalize(),E.crossVectors(J,ne);let W=E.dot(h[te])<0?-1:1;c[te*4]=D.x,c[te*4+1]=D.y,c[te*4+2]=D.z,c[te*4+3]=W}for(let te=0,ne=F.length;te<ne;++te){let ie=F[te],W=ie.start,Z=ie.count;for(let j=W,O=W+Z;j<O;j+=3)ee(n[j+0]),ee(n[j+1]),ee(n[j+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,v=n.count;m<v;m++)n.setXYZ(m,0,0,0);let i=new C,s=new C,a=new C,o=new C,c=new C,u=new C,h=new C,d=new C;if(e)for(let m=0,v=e.count;m<v;m+=3){let y=e.getX(m+0),x=e.getX(m+1),A=e.getX(m+2);i.fromBufferAttribute(t,y),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,A),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,y),c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,A),o.add(h),c.add(h),u.add(h),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(A,u.x,u.y,u.z)}else for(let m=0,v=t.count;m<v;m+=3)i.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(e,t){if(!(e&&e.isBufferGeometry)){console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.",e);return}t===void 0&&(t=0,console.warn("THREE.BufferGeometry.merge(): Overwriting original geometry, starting at offset=0. Use BufferGeometryUtils.mergeBufferGeometries() for lossless merge."));let n=this.attributes;for(let i in n){if(e.attributes[i]===void 0)continue;let a=n[i].array,o=e.attributes[i],c=o.array,u=o.itemSize*t,h=Math.min(c.length,a.length-u);for(let d=0,m=u;d<h;d++,m++)a[m]=c[d]}return this}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hi.fromBufferAttribute(e,t),hi.normalize(),e.setXYZ(t,hi.x,hi.y,hi.z)}toNonIndexed(){function e(o,c){let u=o.array,h=o.itemSize,d=o.normalized,m=new u.constructor(c.length*h),v=0,y=0;for(let x=0,A=c.length;x<A;x++){v=c[x]*h;for(let M=0;M<h;M++)m[y++]=u[v++]}return new kt(m,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],u=e(c,n);t.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let c=[],u=s[o];for(let h=0,d=u.length;h<d;h++){let m=u[h],v=e(m,n);c.push(v)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let u=n[c];e.data.attributes[c]=u.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],h=[];for(let d=0,m=u.length;d<m;d++){let v=u[d];h.push(v.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new r().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let u in i){let h=i[u];this.setAttribute(u,h.clone(t))}let s=e.morphAttributes;for(let u in s){let h=[],d=s[u];for(let m=0,v=d.length;m<v;m++)h.push(d[m].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};An.prototype.isBufferGeometry=!0;var cm=new st,ga=new Wr,Zu=new ms,ls=new C,cs=new C,us=new C,ju=new C,Ju=new C,Ku=new C,Cl=new C,Pl=new C,Dl=new C,zl=new be,Fl=new be,Il=new be,$u=new C,kl=new C,Xn=class extends Tn{constructor(e=new An,t=new Io){super(),this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry;if(e.isBufferGeometry){let t=e.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}else{let t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Mesh.updateMorphTargets() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),Zu.copy(n.boundingSphere),Zu.applyMatrix4(s),e.ray.intersectsSphere(Zu)===!1)||(cm.copy(s).invert(),ga.copy(e.ray).applyMatrix4(cm),n.boundingBox!==null&&ga.intersectsBox(n.boundingBox)===!1))return;let a;if(n.isBufferGeometry){let o=n.index,c=n.attributes.position,u=n.morphAttributes.position,h=n.morphTargetsRelative,d=n.attributes.uv,m=n.attributes.uv2,v=n.groups,y=n.drawRange;if(o!==null)if(Array.isArray(i))for(let x=0,A=v.length;x<A;x++){let M=v[x],f=i[M.materialIndex],H=Math.max(M.start,y.start),F=Math.min(M.start+M.count,y.start+y.count);for(let D=H,E=F;D<E;D+=3){let G=o.getX(D),J=o.getX(D+1),ee=o.getX(D+2);a=Hl(this,f,e,ga,c,u,h,d,m,G,J,ee),a&&(a.faceIndex=Math.floor(D/3),a.face.materialIndex=M.materialIndex,t.push(a))}}else{let x=Math.max(0,y.start),A=Math.min(o.count,y.start+y.count);for(let M=x,f=A;M<f;M+=3){let H=o.getX(M),F=o.getX(M+1),D=o.getX(M+2);a=Hl(this,i,e,ga,c,u,h,d,m,H,F,D),a&&(a.faceIndex=Math.floor(M/3),t.push(a))}}else if(c!==void 0)if(Array.isArray(i))for(let x=0,A=v.length;x<A;x++){let M=v[x],f=i[M.materialIndex],H=Math.max(M.start,y.start),F=Math.min(M.start+M.count,y.start+y.count);for(let D=H,E=F;D<E;D+=3){let G=D,J=D+1,ee=D+2;a=Hl(this,f,e,ga,c,u,h,d,m,G,J,ee),a&&(a.faceIndex=Math.floor(D/3),a.face.materialIndex=M.materialIndex,t.push(a))}}else{let x=Math.max(0,y.start),A=Math.min(c.count,y.start+y.count);for(let M=x,f=A;M<f;M+=3){let H=M,F=M+1,D=M+2;a=Hl(this,i,e,ga,c,u,h,d,m,H,F,D),a&&(a.faceIndex=Math.floor(M/3),t.push(a))}}}else n.isGeometry&&console.error("THREE.Mesh.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}};Xn.prototype.isMesh=!0;function yy(r,e,t,n,i,s,a,o){let c;if(e.side===fi?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,e.side!==Cr,o),c===null)return null;kl.copy(o),kl.applyMatrix4(r.matrixWorld);let u=t.ray.origin.distanceTo(kl);return u<t.near||u>t.far?null:{distance:u,point:kl.clone(),object:r}}function Hl(r,e,t,n,i,s,a,o,c,u,h,d){ls.fromBufferAttribute(i,u),cs.fromBufferAttribute(i,h),us.fromBufferAttribute(i,d);let m=r.morphTargetInfluences;if(e.morphTargets&&s&&m){Cl.set(0,0,0),Pl.set(0,0,0),Dl.set(0,0,0);for(let y=0,x=s.length;y<x;y++){let A=m[y],M=s[y];A!==0&&(ju.fromBufferAttribute(M,u),Ju.fromBufferAttribute(M,h),Ku.fromBufferAttribute(M,d),a?(Cl.addScaledVector(ju,A),Pl.addScaledVector(Ju,A),Dl.addScaledVector(Ku,A)):(Cl.addScaledVector(ju.sub(ls),A),Pl.addScaledVector(Ju.sub(cs),A),Dl.addScaledVector(Ku.sub(us),A)))}ls.add(Cl),cs.add(Pl),us.add(Dl)}r.isSkinnedMesh&&e.skinning&&(r.boneTransform(u,ls),r.boneTransform(h,cs),r.boneTransform(d,us));let v=yy(r,e,t,n,ls,cs,us,$u);if(v){o&&(zl.fromBufferAttribute(o,u),Fl.fromBufferAttribute(o,h),Il.fromBufferAttribute(o,d),v.uv=_i.getUV($u,ls,cs,us,zl,Fl,Il,new be)),c&&(zl.fromBufferAttribute(c,u),Fl.fromBufferAttribute(c,h),Il.fromBufferAttribute(c,d),v.uv2=_i.getUV($u,ls,cs,us,zl,Fl,Il,new be));let y={a:u,b:h,c:d,normal:new C,materialIndex:0};_i.getNormal(ls,cs,us,y.normal),v.face=y}return v}var ko=class extends An{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],u=[],h=[],d=[],m=0,v=0;y("z","y","x",-1,-1,n,t,e,a,s,0),y("z","y","x",1,-1,n,t,-e,a,s,1),y("x","z","y",1,1,e,n,t,i,a,2),y("x","z","y",1,-1,e,n,-t,i,a,3),y("x","y","z",1,-1,e,t,n,i,s,4),y("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new oi(u,3)),this.setAttribute("normal",new oi(h,3)),this.setAttribute("uv",new oi(d,2));function y(x,A,M,f,H,F,D,E,G,J,ee){let te=F/G,ne=D/J,ie=F/2,W=D/2,Z=E/2,j=G+1,O=J+1,de=0,ge=0,Me=new C;for(let ae=0;ae<O;ae++){let ke=ae*ne-W;for(let Ke=0;Ke<j;Ke++){let yt=Ke*te-ie;Me[x]=yt*f,Me[A]=ke*H,Me[M]=Z,u.push(Me.x,Me.y,Me.z),Me[x]=0,Me[A]=0,Me[M]=E>0?1:-1,h.push(Me.x,Me.y,Me.z),d.push(Ke/G),d.push(1-ae/J),de+=1}}for(let ae=0;ae<J;ae++)for(let ke=0;ke<G;ke++){let Ke=m+ke+j*ae,yt=m+ke+j*(ae+1),he=m+(ke+1)+j*(ae+1),Te=m+(ke+1)+j*ae;c.push(Ke,yt,Te),c.push(yt,he,Te),ge+=6}o.addGroup(v,ge,ee),v+=ge,m+=de}}};function La(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function bi(r){let e={};for(let t=0;t<r.length;t++){let n=La(r[t]);for(let i in n)e[i]=n[i]}return e}var wy={clone:La,merge:bi},My=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,by=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends pi{constructor(e){super(),this.type="ShaderMaterial",this.defines={},this.uniforms={},this.vertexShader=My,this.fragmentShader=by,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&(e.attributes!==void 0&&console.error("THREE.ShaderMaterial: attributes should now be defined in THREE.BufferGeometry instead."),this.setValues(e))}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=La(e.uniforms),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.lights=e.lights,this.clipping=e.clipping,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}};Yn.prototype.isShaderMaterial=!0;var Ds=class extends Tn{constructor(){super(),this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){e===void 0&&(console.warn("THREE.Camera: .getWorldDirection() target is now required"),e=new C),this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};Ds.prototype.isCamera=!0;var di=class extends Ds{constructor(e=50,t=1,n=.1,i=2e3){super(),this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=uh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ru*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uh*2*Math.atan(Math.tan(Ru*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ru*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,u=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/u,i*=a.width/c,n*=a.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};di.prototype.isPerspectiveCamera=!0;var va=90,xa=1,Ho=class extends Tn{constructor(e,t,n){if(super(),this.type="CubeCamera",n.isWebGLCubeRenderTarget!==!0){console.error("THREE.CubeCamera: The constructor now expects an instance of WebGLCubeRenderTarget as third parameter.");return}this.renderTarget=n;let i=new di(va,xa,e,t);i.layers=this.layers,i.up.set(0,-1,0),i.lookAt(new C(1,0,0)),this.add(i);let s=new di(va,xa,e,t);s.layers=this.layers,s.up.set(0,-1,0),s.lookAt(new C(-1,0,0)),this.add(s);let a=new di(va,xa,e,t);a.layers=this.layers,a.up.set(0,0,1),a.lookAt(new C(0,1,0)),this.add(a);let o=new di(va,xa,e,t);o.layers=this.layers,o.up.set(0,0,-1),o.lookAt(new C(0,-1,0)),this.add(o);let c=new di(va,xa,e,t);c.layers=this.layers,c.up.set(0,-1,0),c.lookAt(new C(0,0,1)),this.add(c);let u=new di(va,xa,e,t);u.layers=this.layers,u.up.set(0,-1,0),u.lookAt(new C(0,0,-1)),this.add(u)}update(e,t){this.parent===null&&this.updateMatrixWorld();let n=this.renderTarget,[i,s,a,o,c,u]=this.children,h=e.xr.enabled,d=e.getRenderTarget();e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,i),e.setRenderTarget(n,1),e.render(t,s),e.setRenderTarget(n,2),e.render(t,a),e.setRenderTarget(n,3),e.render(t,o),e.setRenderTarget(n,4),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5),e.render(t,u),e.setRenderTarget(d),e.xr.enabled=h}},Ca=class extends Ei{constructor(e,t,n,i,s,a,o,c,u,h){e=e!==void 0?e:[],t=t!==void 0?t:Ef,o=o!==void 0?o:Ps,super(e,t,n,i,s,a,o,c,u,h),this._needsFlipEnvMap=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};Ca.prototype.isCubeTexture=!0;var cc=class extends vi{constructor(e,t,n){Number.isInteger(t)&&(console.warn("THREE.WebGLCubeRenderTarget: constructor signature is now WebGLCubeRenderTarget( size, options )"),t=n),super(e,e,t),t=t||{},this.texture=new Ca(void 0,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Bn,this.texture._needsFlipEnvMap=!1}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.format=Jn,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ko(5,5,5),s=new Yn({name:"CubemapFromEquirect",uniforms:La(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fi,blending:Ar});s.uniforms.tEquirect.value=t;let a=new Xn(i,s),o=t.minFilter;return t.minFilter===Rf&&(t.minFilter=Bn),new Ho(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}};cc.prototype.isWebGLCubeRenderTarget=!0;var nr=class extends Ei{constructor(e,t,n,i,s,a,o,c,u,h,d,m){super(null,a,o,c,u,h,i,s,d,m),this.image={data:e||null,width:t||1,height:n||1},this.magFilter=u!==void 0?u:ai,this.minFilter=h!==void 0?h:ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}};nr.prototype.isDataTexture=!0;var ya=new ms,Bl=new C,Pa=class{constructor(e=new Ui,t=new Ui,n=new Ui,i=new Ui,s=new Ui,a=new Ui){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){let t=this.planes,n=e.elements,i=n[0],s=n[1],a=n[2],o=n[3],c=n[4],u=n[5],h=n[6],d=n[7],m=n[8],v=n[9],y=n[10],x=n[11],A=n[12],M=n[13],f=n[14],H=n[15];return t[0].setComponents(o-i,d-c,x-m,H-A).normalize(),t[1].setComponents(o+i,d+c,x+m,H+A).normalize(),t[2].setComponents(o+s,d+u,x+v,H+M).normalize(),t[3].setComponents(o-s,d-u,x-v,H-M).normalize(),t[4].setComponents(o-a,d-h,x-y,H-f).normalize(),t[5].setComponents(o+a,d+h,x+y,H+f).normalize(),this}intersectsObject(e){let t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),ya.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(ya)}intersectsSprite(e){return ya.center.set(0,0,0),ya.radius=.7071067811865476,ya.applyMatrix4(e.matrixWorld),this.intersectsSphere(ya)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Bl.x=i.normal.x>0?e.max.x:e.min.x,Bl.y=i.normal.y>0?e.max.y:e.min.y,Bl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Bl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function c0(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function _y(r,e){let t=e.isWebGL2,n=new WeakMap;function i(u,h){let d=u.array,m=u.usage,v=r.createBuffer();r.bindBuffer(h,v),r.bufferData(h,d,m),u.onUploadCallback();let y=5126;return d instanceof Float32Array?y=5126:d instanceof Float64Array?console.warn("THREE.WebGLAttributes: Unsupported data buffer format: Float64Array."):d instanceof Uint16Array?u.isFloat16BufferAttribute?t?y=5131:console.warn("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2."):y=5123:d instanceof Int16Array?y=5122:d instanceof Uint32Array?y=5125:d instanceof Int32Array?y=5124:d instanceof Int8Array?y=5120:d instanceof Uint8Array&&(y=5121),{buffer:v,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:u.version}}function s(u,h,d){let m=h.array,v=h.updateRange;r.bindBuffer(d,u),v.count===-1?r.bufferSubData(d,0,m):(t?r.bufferSubData(d,v.offset*m.BYTES_PER_ELEMENT,m,v.offset,v.count):r.bufferSubData(d,v.offset*m.BYTES_PER_ELEMENT,m.subarray(v.offset,v.offset+v.count)),v.count=-1)}function a(u){return u.isInterleavedBufferAttribute&&(u=u.data),n.get(u)}function o(u){u.isInterleavedBufferAttribute&&(u=u.data);let h=n.get(u);h&&(r.deleteBuffer(h.buffer),n.delete(u))}function c(u,h){if(u.isGLBufferAttribute){let m=n.get(u);(!m||m.version<u.version)&&n.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}u.isInterleavedBufferAttribute&&(u=u.data);let d=n.get(u);d===void 0?n.set(u,i(u,h)):d.version<u.version&&(s(d.buffer,u,h),d.version=u.version)}return{get:a,remove:o,update:c}}var Da=class extends An{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),u=o+1,h=c+1,d=e/o,m=t/c,v=[],y=[],x=[],A=[];for(let M=0;M<h;M++){let f=M*m-a;for(let H=0;H<u;H++){let F=H*d-s;y.push(F,-f,0),x.push(0,0,1),A.push(H/o),A.push(1-M/c)}}for(let M=0;M<c;M++)for(let f=0;f<o;f++){let H=f+u*M,F=f+u*(M+1),D=f+1+u*(M+1),E=f+1+u*M;v.push(H,F,E),v.push(F,D,E)}this.setIndex(v),this.setAttribute("position",new oi(y,3)),this.setAttribute("normal",new oi(x,3)),this.setAttribute("uv",new oi(A,2))}},Ey=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,Sy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ty=`#ifdef ALPHATEST
	if ( diffuseColor.a < ALPHATEST ) discard;
#endif`,Ay=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.specularRoughness );
	#endif
#endif`,Ry=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ly="vec3 transformed = vec3( position );",Cy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Py=`vec2 integrateSpecularBRDF( const in float dotNV, const in float roughness ) {
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	return vec2( -1.04, 1.04 ) * a004 + r.zw;
}
float punctualLightIntensityToIrradianceFactor( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
#if defined ( PHYSICALLY_CORRECT_LIGHTS )
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
#else
	if( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
		return pow( saturate( -lightDistance / cutoffDistance + 1.0 ), decayExponent );
	}
	return 1.0;
#endif
}
vec3 BRDF_Diffuse_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 specularColor, const in float dotLH ) {
	float fresnel = exp2( ( -5.55473 * dotLH - 6.98316 ) * dotLH );
	return ( 1.0 - specularColor ) * fresnel + specularColor;
}
vec3 F_Schlick_RoughnessDependent( const in vec3 F0, const in float dotNV, const in float roughness ) {
	float fresnel = exp2( ( -5.55473 * dotNV - 6.98316 ) * dotNV );
	vec3 Fr = max( vec3( 1.0 - roughness ), F0 ) - F0;
	return Fr * fresnel + F0;
}
float G_GGX_Smith( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gl = dotNL + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	float gv = dotNV + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	return 1.0 / ( gl * gv );
}
float G_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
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
vec3 BRDF_Specular_GGX( const in IncidentLight incidentLight, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( incidentLight.direction + viewDir );
	float dotNL = saturate( dot( normal, incidentLight.direction ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );
	vec3 F = F_Schlick( specularColor, dotLH );
	float G = G_GGX_SmithCorrelated( alpha, dotNL, dotNV );
	float D = D_GGX( alpha, dotNH );
	return F * ( G * D );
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
vec3 BRDF_Specular_GGX_Environment( const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );
	return specularColor * brdf.x + brdf.y;
}
void BRDF_Specular_Multiscattering_Environment( const in GeometricContext geometry, const in vec3 specularColor, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
	float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
	vec3 F = F_Schlick_RoughnessDependent( specularColor, dotNV, roughness );
	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );
	vec3 FssEss = F * brdf.x + brdf.y;
	float Ess = brdf.x + brdf.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = specularColor + ( 1.0 - specularColor ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_Specular_BlinnPhong( const in IncidentLight incidentLight, const in GeometricContext geometry, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( incidentLight.direction + geometry.viewDir );
	float dotNH = saturate( dot( geometry.normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );
	vec3 F = F_Schlick( specularColor, dotLH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
}
float GGXRoughnessToBlinnExponent( const in float ggxRoughness ) {
	return ( 2.0 / pow2( ggxRoughness + 0.0001 ) - 2.0 );
}
float BlinnExponentToGGXRoughness( const in float blinnExponent ) {
	return sqrt( 2.0 / ( blinnExponent + 2.0 ) );
}
#if defined( USE_SHEEN )
float D_Charlie(float roughness, float NoH) {
	float invAlpha = 1.0 / roughness;
	float cos2h = NoH * NoH;
	float sin2h = max(1.0 - cos2h, 0.0078125);	return (2.0 + invAlpha) * pow(sin2h, invAlpha * 0.5) / (2.0 * PI);
}
float V_Neubelt(float NoV, float NoL) {
	return saturate(1.0 / (4.0 * (NoL + NoV - NoL * NoV)));
}
vec3 BRDF_Specular_Sheen( const in float roughness, const in vec3 L, const in GeometricContext geometry, vec3 specularColor ) {
	vec3 N = geometry.normal;
	vec3 V = geometry.viewDir;
	vec3 H = normalize( V + L );
	float dotNH = saturate( dot( N, H ) );
	return specularColor * D_Charlie( roughness, dotNH ) * V_Neubelt( dot(N, V), dot(N, L) );
}
#endif`,Dy=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );
		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = vec3( dFdx( surf_pos.x ), dFdx( surf_pos.y ), dFdx( surf_pos.z ) );
		vec3 vSigmaY = vec3( dFdy( surf_pos.x ), dFdy( surf_pos.y ), dFdy( surf_pos.z ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ky=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,By=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ny=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Gy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Oy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate(a) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement(a) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float average( const in vec3 color ) { return dot( color, vec3( 0.3333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract(sin(sn) * c);
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float max3( vec3 v ) { return max( max( v.x, v.y ), v.z ); }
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
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
vec3 projectOnPlane(in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {
	float distance = dot( planeNormal, point - pointOnPlane );
	return - distance * planeNormal + point;
}
float sideOfPlane( in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {
	return sign( dot( point - pointOnPlane, planeNormal ) );
}
vec3 linePlaneIntersect( in vec3 pointOnLine, in vec3 lineDirection, in vec3 pointOnPlane, in vec3 planeNormal ) {
	return lineDirection * ( dot( planeNormal, pointOnPlane - pointOnLine ) / dot( planeNormal, lineDirection ) ) + pointOnLine;
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float linearToRelativeLuminance( const in vec3 color ) {
	vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
	return dot( weights, color.rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}`,Uy=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_maxMipLevel 8.0
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_maxTileSize 256.0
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
		float texelSize = 1.0 / ( 3.0 * cubeUV_maxTileSize );
		vec2 uv = getUV( direction, face ) * ( faceSize - 1.0 );
		vec2 f = fract( uv );
		uv += 0.5 - f;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		if ( mipInt < cubeUV_maxMipLevel ) {
			uv.y += 2.0 * cubeUV_maxTileSize;
		}
		uv.y += filterInt * 2.0 * cubeUV_minTileSize;
		uv.x += 3.0 * max( 0.0, cubeUV_maxTileSize - 2.0 * faceSize );
		uv *= texelSize;
		vec3 tl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.x += texelSize;
		vec3 tr = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.y += texelSize;
		vec3 br = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.x -= texelSize;
		vec3 bl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		vec3 tm = mix( tl, tr, f.x );
		vec3 bm = mix( bl, br, f.x );
		return mix( tm, bm, f.y );
	}
	#define r0 1.0
	#define v0 0.339
	#define m0 - 2.0
	#define r1 0.8
	#define v1 0.276
	#define m1 - 1.0
	#define r4 0.4
	#define v4 0.046
	#define m4 2.0
	#define r5 0.305
	#define v5 0.016
	#define m5 3.0
	#define r6 0.21
	#define v6 0.0038
	#define m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= r1 ) {
			mip = ( r0 - roughness ) * ( m1 - m0 ) / ( r0 - r1 ) + m0;
		} else if ( roughness >= r4 ) {
			mip = ( r1 - roughness ) * ( m4 - m1 ) / ( r1 - r4 ) + m1;
		} else if ( roughness >= r5 ) {
			mip = ( r4 - roughness ) * ( m5 - m4 ) / ( r4 - r5 ) + m4;
		} else if ( roughness >= r6 ) {
			mip = ( r5 - roughness ) * ( m6 - m5 ) / ( r5 - r6 ) + m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), m0, cubeUV_maxMipLevel );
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
#endif`,Vy=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,Xy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	emissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zy="gl_FragColor = linearToOutputTexel( gl_FragColor );",jy=`
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 GammaToLinear( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( gammaFactor ) ), value.a );
}
vec4 LinearToGamma( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( 1.0 / gammaFactor ) ), value.a );
}
vec4 sRGBToLinear( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 RGBEToLinear( in vec4 value ) {
	return vec4( value.rgb * exp2( value.a * 255.0 - 128.0 ), 1.0 );
}
vec4 LinearToRGBE( in vec4 value ) {
	float maxComponent = max( max( value.r, value.g ), value.b );
	float fExp = clamp( ceil( log2( maxComponent ) ), -128.0, 127.0 );
	return vec4( value.rgb / exp2( fExp ), ( fExp + 128.0 ) / 255.0 );
}
vec4 RGBMToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * value.a * maxRange, 1.0 );
}
vec4 LinearToRGBM( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float M = clamp( maxRGB / maxRange, 0.0, 1.0 );
	M = ceil( M * 255.0 ) / 255.0;
	return vec4( value.rgb / ( M * maxRange ), M );
}
vec4 RGBDToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * ( ( maxRange / 255.0 ) / value.a ), 1.0 );
}
vec4 LinearToRGBD( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float D = max( maxRange / maxRGB, 1.0 );
	D = clamp( floor( D ) / 255.0, 0.0, 1.0 );
	return vec4( value.rgb * ( D * ( 255.0 / maxRange ) ), D );
}
const mat3 cLogLuvM = mat3( 0.2209, 0.3390, 0.4184, 0.1138, 0.6780, 0.7319, 0.0102, 0.1130, 0.2969 );
vec4 LinearToLogLuv( in vec4 value ) {
	vec3 Xp_Y_XYZp = cLogLuvM * value.rgb;
	Xp_Y_XYZp = max( Xp_Y_XYZp, vec3( 1e-6, 1e-6, 1e-6 ) );
	vec4 vResult;
	vResult.xy = Xp_Y_XYZp.xy / Xp_Y_XYZp.z;
	float Le = 2.0 * log2(Xp_Y_XYZp.y) + 127.0;
	vResult.w = fract( Le );
	vResult.z = ( Le - ( floor( vResult.w * 255.0 ) ) / 255.0 ) / 255.0;
	return vResult;
}
const mat3 cLogLuvInverseM = mat3( 6.0014, -2.7008, -1.7996, -1.3320, 3.1029, -5.7721, 0.3008, -1.0882, 5.6268 );
vec4 LogLuvToLinear( in vec4 value ) {
	float Le = value.z * 255.0 + value.w;
	vec3 Xp_Y_XYZp;
	Xp_Y_XYZp.y = exp2( ( Le - 127.0 ) / 2.0 );
	Xp_Y_XYZp.z = Xp_Y_XYZp.y / value.y;
	Xp_Y_XYZp.x = value.x * Xp_Y_XYZp.z;
	vec3 vRGB = cLogLuvInverseM * Xp_Y_XYZp.rgb;
	return vec4( max( vRGB, 0.0 ), 1.0 );
}`,Jy=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 envColor = textureCubeUV( envMap, reflectVec, 0.0 );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifndef ENVMAP_TYPE_CUBE_UV
		envColor = envMapTexelToLinear( envColor );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ky=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform int maxMipLevel;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$y=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Qy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) ||defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_FOG
	fogDepth = - mvPosition.z;
#endif`,n1=`#ifdef USE_FOG
	varying float fogDepth;
#endif`,i1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, fogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float fogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return texture2D( gradientMap, coord ).rgb;
	#else
		return ( coord.x < 0.7 ) ? vec3( 0.7 ) : vec3( 1.0 );
	#endif
}`,a1=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel= texture2D( lightMap, vUv2 );
	reflectedLight.indirectDiffuse += PI * lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
#endif`,o1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l1=`vec3 diffuse = vec3( 1.0 );
GeometricContext geometry;
geometry.position = mvPosition.xyz;
geometry.normal = normalize( transformedNormal );
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( -mvPosition.xyz );
GeometricContext backGeometry;
backGeometry.position = geometry.position;
backGeometry.normal = -geometry.normal;
backGeometry.viewDir = geometry.viewDir;
vLightFront = vec3( 0.0 );
vIndirectFront = vec3( 0.0 );
#ifdef DOUBLE_SIDED
	vLightBack = vec3( 0.0 );
	vIndirectBack = vec3( 0.0 );
#endif
IncidentLight directLight;
float dotNL;
vec3 directLightColor_Diffuse;
vIndirectFront += getAmbientLightIrradiance( ambientLightColor );
vIndirectFront += getLightProbeIrradiance( lightProbe, geometry );
#ifdef DOUBLE_SIDED
	vIndirectBack += getAmbientLightIrradiance( ambientLightColor );
	vIndirectBack += getLightProbeIrradiance( lightProbe, backGeometry );
#endif
#if NUM_POINT_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		getPointDirectLightIrradiance( pointLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_SPOT_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		getSpotDirectLightIrradiance( spotLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_DIR_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		getDirectionalDirectLightIrradiance( directionalLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_HEMI_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
		vIndirectFront += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );
		#ifdef DOUBLE_SIDED
			vIndirectBack += getHemisphereLightIrradiance( hemisphereLights[ i ], backGeometry );
		#endif
	}
	#pragma unroll_loop_end
#endif`,c1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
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
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in GeometricContext geometry ) {
	vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	return irradiance;
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalDirectLightIrradiance( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		directLight.color = directionalLight.color;
		directLight.direction = directionalLight.direction;
		directLight.visible = true;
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
	void getPointDirectLightIrradiance( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		vec3 lVector = pointLight.position - geometry.position;
		directLight.direction = normalize( lVector );
		float lightDistance = length( lVector );
		directLight.color = pointLight.color;
		directLight.color *= punctualLightIntensityToIrradianceFactor( lightDistance, pointLight.distance, pointLight.decay );
		directLight.visible = ( directLight.color != vec3( 0.0 ) );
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
	void getSpotDirectLightIrradiance( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		vec3 lVector = spotLight.position - geometry.position;
		directLight.direction = normalize( lVector );
		float lightDistance = length( lVector );
		float angleCos = dot( directLight.direction, spotLight.direction );
		if ( angleCos > spotLight.coneCos ) {
			float spotEffect = smoothstep( spotLight.coneCos, spotLight.penumbraCos, angleCos );
			directLight.color = spotLight.color;
			directLight.color *= spotEffect * punctualLightIntensityToIrradianceFactor( lightDistance, spotLight.distance, spotLight.decay );
			directLight.visible = true;
		} else {
			directLight.color = vec3( 0.0 );
			directLight.visible = false;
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
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in GeometricContext geometry ) {
		float dotNL = dot( geometry.normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			irradiance *= PI;
		#endif
		return irradiance;
	}
#endif`,u1=`#if defined( USE_ENVMAP )
	#ifdef ENVMAP_MODE_REFRACTION
		uniform float refractionRatio;
	#endif
	vec3 getLightProbeIndirectIrradiance( const in GeometricContext geometry, const in int maxMIPLevel ) {
		vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );
		#ifdef ENVMAP_TYPE_CUBE
			vec3 queryVec = vec3( flipEnvMap * worldNormal.x, worldNormal.yz );
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = textureCubeLodEXT( envMap, queryVec, float( maxMIPLevel ) );
			#else
				vec4 envMapColor = textureCube( envMap, queryVec, float( maxMIPLevel ) );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#elif defined( ENVMAP_TYPE_CUBE_UV )
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
		#else
			vec4 envMapColor = vec4( 0.0 );
		#endif
		return PI * envMapColor.rgb * envMapIntensity;
	}
	float getSpecularMIPLevel( const in float roughness, const in int maxMIPLevel ) {
		float maxMIPLevelScalar = float( maxMIPLevel );
		float sigma = PI * roughness * roughness / ( 1.0 + roughness );
		float desiredMIPLevel = maxMIPLevelScalar + log2( sigma );
		return clamp( desiredMIPLevel, 0.0, maxMIPLevelScalar );
	}
	vec3 getLightProbeIndirectRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in int maxMIPLevel ) {
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( -viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
		#else
			vec3 reflectVec = refract( -viewDir, normal, refractionRatio );
		#endif
		reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
		float specularMIPLevel = getSpecularMIPLevel( roughness, maxMIPLevel );
		#ifdef ENVMAP_TYPE_CUBE
			vec3 queryReflectVec = vec3( flipEnvMap * reflectVec.x, reflectVec.yz );
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = textureCubeLodEXT( envMap, queryReflectVec, specularMIPLevel );
			#else
				vec4 envMapColor = textureCube( envMap, queryReflectVec, specularMIPLevel );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#elif defined( ENVMAP_TYPE_CUBE_UV )
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
		#endif
		return envMapColor.rgb * envMapIntensity;
	}
#endif`,h1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f1=`varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
#define Material_LightProbeLOD( material )	(0)`,d1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p1=`varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_Specular_BlinnPhong( directLight, geometry, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
#define Material_LightProbeLOD( material )	(0)`,m1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.specularRoughness = max( roughnessFactor, 0.0525 );material.specularRoughness += geometryRoughness;
material.specularRoughness = min( material.specularRoughness, 1.0 );
#ifdef REFLECTIVITY
	material.specularColor = mix( vec3( MAXIMUM_SPECULAR_COEFFICIENT * pow2( reflectivity ) ), diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( DEFAULT_SPECULAR_COEFFICIENT ), diffuseColor.rgb, metalnessFactor );
#endif
#ifdef CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheen;
#endif`,g1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float specularRoughness;
	vec3 specularColor;
#ifdef CLEARCOAT
	float clearcoat;
	float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
	vec3 sheenColor;
#endif
};
#define MAXIMUM_SPECULAR_COEFFICIENT 0.16
#define DEFAULT_SPECULAR_COEFFICIENT 0.04
float clearcoatDHRApprox( const in float roughness, const in float dotNL ) {
	return DEFAULT_SPECULAR_COEFFICIENT + ( 1.0 - DEFAULT_SPECULAR_COEFFICIENT ) * ( pow( 1.0 - dotNL, 5.0 ) * pow( 1.0 - roughness, 2.0 ) );
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.specularRoughness;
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
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	#ifdef CLEARCOAT
		float ccDotNL = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = ccDotNL * directLight.color;
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			ccIrradiance *= PI;
		#endif
		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );
		reflectedLight.directSpecular += ccIrradiance * material.clearcoat * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );
	#else
		float clearcoatDHR = 0.0;
	#endif
	#ifdef USE_SHEEN
		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_Sheen(
			material.specularRoughness,
			directLight.direction,
			geometry,
			material.sheenColor
		);
	#else
		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.normal, material.specularColor, material.specularRoughness);
	#endif
	reflectedLight.directDiffuse += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef CLEARCOAT
		float ccDotNV = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		reflectedLight.indirectSpecular += clearcoatRadiance * material.clearcoat * BRDF_Specular_GGX_Environment( geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );
		float ccDotNL = ccDotNV;
		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );
	#else
		float clearcoatDHR = 0.0;
	#endif
	float clearcoatInv = 1.0 - clearcoatDHR;
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	BRDF_Specular_Multiscattering_Environment( geometry, material.specularColor, material.specularRoughness, singleScattering, multiScattering );
	vec3 diffuse = material.diffuseColor * ( 1.0 - ( singleScattering + multiScattering ) );
	reflectedLight.indirectSpecular += clearcoatInv * radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,v1=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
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
		getPointDirectLightIrradiance( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotDirectLightIrradiance( spotLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,x1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel= texture2D( lightMap, vUv2 );
		vec3 lightMapIrradiance = lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			lightMapIrradiance *= PI;
		#endif
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getLightProbeIndirectIrradiance( geometry, maxMipLevel );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.normal, material.specularRoughness, maxMipLevel );
	#ifdef CLEARCOAT
		clearcoatRadiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness, maxMipLevel );
	#endif
#endif`,y1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,w1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,_1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,E1=`#ifdef USE_MAP
	vec4 texelColor = texture2D( map, vUv );
	texelColor = mapTexelToLinear( texelColor );
	diffuseColor *= texelColor;
#endif`,S1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	vec4 mapTexel = texture2D( map, uv );
	diffuseColor *= mapTexelToLinear( mapTexel );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,A1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
	objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
	objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
	objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
#endif`,P1=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifndef USE_MORPHNORMALS
		uniform float morphTargetInfluences[ 8 ];
	#else
		uniform float morphTargetInfluences[ 4 ];
	#endif
#endif`,D1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	transformed += morphTarget0 * morphTargetInfluences[ 0 ];
	transformed += morphTarget1 * morphTargetInfluences[ 1 ];
	transformed += morphTarget2 * morphTargetInfluences[ 2 ];
	transformed += morphTarget3 * morphTargetInfluences[ 3 ];
	#ifndef USE_MORPHNORMALS
		transformed += morphTarget4 * morphTargetInfluences[ 4 ];
		transformed += morphTarget5 * morphTargetInfluences[ 5 ];
		transformed += morphTarget6 * morphTargetInfluences[ 6 ];
		transformed += morphTarget7 * morphTargetInfluences[ 7 ];
	#endif
#endif`,z1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = vec3( dFdx( vViewPosition.x ), dFdx( vViewPosition.y ), dFdx( vViewPosition.z ) );
	vec3 fdy = vec3( dFdy( vViewPosition.x ), dFdy( vViewPosition.y ), dFdy( vViewPosition.z ) );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	#ifdef USE_TANGENT
		vec3 tangent = normalize( vTangent );
		vec3 bitangent = normalize( vBitangent );
		#ifdef DOUBLE_SIDED
			tangent = tangent * faceDirection;
			bitangent = bitangent * faceDirection;
		#endif
		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )
			mat3 vTBN = mat3( tangent, bitangent, normal );
		#endif
	#endif
#endif
vec3 geometryNormal = normal;`,F1=`#ifdef OBJECTSPACE_NORMALMAP
	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( TANGENTSPACE_NORMALMAP )
	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	#ifdef USE_TANGENT
		normal = normalize( vTBN * mapN );
	#else
		normal = perturbNormal2Arb( -vViewPosition, normal, mapN, faceDirection );
	#endif
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( -vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,I1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef OBJECTSPACE_NORMALMAP
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {
		vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
		vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );
		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );
	}
#endif`,k1=`#ifdef CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,H1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,B1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,N1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ));
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w);
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
	return linearClipZ * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return (( near + viewZ ) * far ) / (( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * invClipZ - far );
}`,G1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X1=`#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bvec4 inFrustumVec = bvec4 ( shadowCoord.x >= 0.0, shadowCoord.x <= 1.0, shadowCoord.y >= 0.0, shadowCoord.y <= 1.0 );
		bool inFrustum = all( inFrustumVec );
		bvec2 frustumTestVec = bvec2( inFrustum, shadowCoord.z <= 1.0 );
		bool frustumTest = all( frustumTestVec );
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Y1=`#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform mat4 spotShadowMatrix[ NUM_SPOT_LIGHT_SHADOWS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Z1=`#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SPOT_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		vec4 shadowWorldPosition;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
		vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias, 0 );
		vSpotShadowCoord[ i ] = spotShadowMatrix[ i ] * shadowWorldPosition;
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
#endif`,j1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,J1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	#ifdef BONE_TEXTURE
		uniform highp sampler2D boneTexture;
		uniform int boneTextureSize;
		mat4 getBoneMatrix( const in float i ) {
			float j = i * 4.0;
			float x = mod( j, float( boneTextureSize ) );
			float y = floor( j / float( boneTextureSize ) );
			float dx = 1.0 / float( boneTextureSize );
			float dy = 1.0 / float( boneTextureSize );
			y = dy * ( y + 0.5 );
			vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
			vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
			vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
			vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
			mat4 bone = mat4( v1, v2, v3, v4 );
			return bone;
		}
	#else
		uniform mat4 boneMatrices[ MAX_BONES ];
		mat4 getBoneMatrix( const in float i ) {
			mat4 bone = boneMatrices[ int(i) ];
			return bone;
		}
	#endif
#endif`,$1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,ew=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iw=`#ifndef saturate
#define saturate(a) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rw=`#ifdef USE_TRANSMISSIONMAP
	totalTransmission *= texture2D( transmissionMap, vUv ).r;
#endif`,sw=`#ifdef USE_TRANSMISSIONMAP
	uniform sampler2D transmissionMap;
#endif`,aw=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,ow=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,lw=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,cw=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,uw=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,hw=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,fw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP )
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dw=`uniform sampler2D t2D;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,pw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mw=`#include <envmap_common_pars_fragment>
uniform float opacity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	vec3 vReflect = vWorldDirection;
	#include <envmap_fragment>
	gl_FragColor = envColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,gw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vw=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,xw=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,yw=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ww=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,Mw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	vec4 texColor = texture2D( tEquirect, sampleUV );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,bw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_w=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ew=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <color_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sw=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
	
		vec4 lightMapTexel= texture2D( lightMap, vUv2 );
		reflectedLight.indirectDiffuse += lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tw=`#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <skinbase_vertex>
	#ifdef USE_ENVMAP
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Aw=`uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
varying vec3 vLightFront;
varying vec3 vIndirectFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <fog_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	#include <emissivemap_fragment>
	#ifdef DOUBLE_SIDED
		reflectedLight.indirectDiffuse += ( gl_FrontFacing ) ? vIndirectFront : vIndirectBack;
	#else
		reflectedLight.indirectDiffuse += vIndirectFront;
	#endif
	#include <lightmap_fragment>
	reflectedLight.indirectDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb );
	#ifdef DOUBLE_SIDED
		reflectedLight.directDiffuse = ( gl_FrontFacing ) ? vLightFront : vLightBack;
	#else
		reflectedLight.directDiffuse = vLightFront;
	#endif
	reflectedLight.directDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb ) * getShadowMask();
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rw=`#define LAMBERT
varying vec3 vLightFront;
varying vec3 vIndirectFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <bsdfs>
#include <lights_pars_begin>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <lights_lambert_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lw=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <fog_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
		matcapColor = matcapTexelToLinear( matcapColor );
	#else
		vec4 matcapColor = vec4( 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cw=`#define MATCAP
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#ifndef FLAT_SHADED
		vNormal = normalize( transformedNormal );
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Pw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dw=`#define TOON
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
#endif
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
}`,zw=`#define PHONG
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
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fw=`#define PHONG
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
#endif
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
}`,Iw=`#define STANDARD
#ifdef PHYSICAL
	#define REFLECTIVITY
	#define CLEARCOAT
	#define TRANSMISSION
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef TRANSMISSION
	uniform float transmission;
#endif
#ifdef REFLECTIVITY
	uniform float reflectivity;
#endif
#ifdef CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <transmissionmap_pars_fragment>
#include <bsdfs>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#ifdef TRANSMISSION
		float totalTransmission = transmission;
	#endif
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <transmissionmap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#ifdef TRANSMISSION
		diffuseColor.a *= mix( saturate( 1. - totalTransmission + linearToRelativeLuminance( reflectedLight.directSpecular + reflectedLight.indirectSpecular ) ), 1.0, metalness );
	#endif
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kw=`#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif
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
}`,Hw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <packing>
#include <uv_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
}`,Bw=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Nw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gw=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <color_vertex>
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
}`,Ow=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,Uw=`#include <common>
#include <fog_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <begin_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,Ww=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,jt={alphamap_fragment:Ey,alphamap_pars_fragment:Sy,alphatest_fragment:Ty,aomap_fragment:Ay,aomap_pars_fragment:Ry,begin_vertex:Ly,beginnormal_vertex:Cy,bsdfs:Py,bumpmap_pars_fragment:Dy,clipping_planes_fragment:zy,clipping_planes_pars_fragment:Fy,clipping_planes_pars_vertex:Iy,clipping_planes_vertex:ky,color_fragment:Hy,color_pars_fragment:By,color_pars_vertex:Ny,color_vertex:Gy,common:Oy,cube_uv_reflection_fragment:Uy,defaultnormal_vertex:Vy,displacementmap_pars_vertex:Wy,displacementmap_vertex:qy,emissivemap_fragment:Xy,emissivemap_pars_fragment:Yy,encodings_fragment:Zy,encodings_pars_fragment:jy,envmap_fragment:Jy,envmap_common_pars_fragment:Ky,envmap_pars_fragment:$y,envmap_pars_vertex:Qy,envmap_physical_pars_fragment:u1,envmap_vertex:e1,fog_vertex:t1,fog_pars_vertex:n1,fog_fragment:i1,fog_pars_fragment:r1,gradientmap_pars_fragment:s1,lightmap_fragment:a1,lightmap_pars_fragment:o1,lights_lambert_vertex:l1,lights_pars_begin:c1,lights_toon_fragment:h1,lights_toon_pars_fragment:f1,lights_phong_fragment:d1,lights_phong_pars_fragment:p1,lights_physical_fragment:m1,lights_physical_pars_fragment:g1,lights_fragment_begin:v1,lights_fragment_maps:x1,lights_fragment_end:y1,logdepthbuf_fragment:w1,logdepthbuf_pars_fragment:M1,logdepthbuf_pars_vertex:b1,logdepthbuf_vertex:_1,map_fragment:E1,map_pars_fragment:S1,map_particle_fragment:T1,map_particle_pars_fragment:A1,metalnessmap_fragment:R1,metalnessmap_pars_fragment:L1,morphnormal_vertex:C1,morphtarget_pars_vertex:P1,morphtarget_vertex:D1,normal_fragment_begin:z1,normal_fragment_maps:F1,normalmap_pars_fragment:I1,clearcoat_normal_fragment_begin:k1,clearcoat_normal_fragment_maps:H1,clearcoat_pars_fragment:B1,packing:N1,premultiplied_alpha_fragment:G1,project_vertex:O1,dithering_fragment:U1,dithering_pars_fragment:V1,roughnessmap_fragment:W1,roughnessmap_pars_fragment:q1,shadowmap_pars_fragment:X1,shadowmap_pars_vertex:Y1,shadowmap_vertex:Z1,shadowmask_pars_fragment:j1,skinbase_vertex:J1,skinning_pars_vertex:K1,skinning_vertex:$1,skinnormal_vertex:Q1,specularmap_fragment:ew,specularmap_pars_fragment:tw,tonemapping_fragment:nw,tonemapping_pars_fragment:iw,transmissionmap_fragment:rw,transmissionmap_pars_fragment:sw,uv_pars_fragment:aw,uv_pars_vertex:ow,uv_vertex:lw,uv2_pars_fragment:cw,uv2_pars_vertex:uw,uv2_vertex:hw,worldpos_vertex:fw,background_frag:dw,background_vert:pw,cube_frag:mw,cube_vert:gw,depth_frag:vw,depth_vert:xw,distanceRGBA_frag:yw,distanceRGBA_vert:ww,equirect_frag:Mw,equirect_vert:bw,linedashed_frag:_w,linedashed_vert:Ew,meshbasic_frag:Sw,meshbasic_vert:Tw,meshlambert_frag:Aw,meshlambert_vert:Rw,meshmatcap_frag:Lw,meshmatcap_vert:Cw,meshtoon_frag:Pw,meshtoon_vert:Dw,meshphong_frag:zw,meshphong_vert:Fw,meshphysical_frag:Iw,meshphysical_vert:kw,normal_frag:Hw,normal_vert:Bw,points_frag:Nw,points_vert:Gw,shadow_frag:Ow,shadow_vert:Uw,sprite_frag:Vw,sprite_vert:Ww},Ve={common:{diffuse:{value:new Ye(15658734)},opacity:{value:1},map:{value:null},uvTransform:{value:new ni},uv2Transform:{value:new ni},alphaMap:{value:null}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},refractionRatio:{value:.98},maxMipLevel:{value:0}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotShadowMap:{value:[]},spotShadowMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(15658734)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},uvTransform:{value:new ni}},sprite:{diffuse:{value:new Ye(15658734)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},uvTransform:{value:new ni}}},Sr={basic:{uniforms:bi([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:bi([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.fog,Ve.lights,{emissive:{value:new Ye(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:bi([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:bi([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:bi([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Ye(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:bi([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:bi([Ve.points,Ve.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:bi([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:bi([Ve.common,Ve.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:bi([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:jt.normal_vert,fragmentShader:jt.normal_frag},sprite:{uniforms:bi([Ve.sprite,Ve.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new ni},t2D:{value:null}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},cube:{uniforms:bi([Ve.envmap,{opacity:{value:1}}]),vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:bi([Ve.common,Ve.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:bi([Ve.lights,Ve.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Sr.physical={uniforms:bi([Sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new be(1,1)},clearcoatNormalMap:{value:null},sheen:{value:new Ye(0)},transmission:{value:0},transmissionMap:{value:null}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};function qw(r,e,t,n,i){let s=new Ye(0),a=0,o,c,u=null,h=0,d=null;function m(y,x,A,M){let f=x.isScene===!0?x.background:null;f&&f.isTexture&&(f=e.get(f));let H=r.xr,F=H.getSession&&H.getSession();F&&F.environmentBlendMode==="additive"&&(f=null),f===null?v(s,a):f&&f.isColor&&(v(f,1),M=!0),(r.autoClear||M)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),f&&(f.isCubeTexture||f.mapping===Tf)?(c===void 0&&(c=new Xn(new ko(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:La(Sr.cube.uniforms),vertexShader:Sr.cube.vertexShader,fragmentShader:Sr.cube.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,E,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.flipEnvMap.value=f.isCubeTexture&&f._needsFlipEnvMap?-1:1,(u!==f||h!==f.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=f,h=f.version,d=r.toneMapping),y.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new Xn(new Da(2,2),new Yn({name:"BackgroundMaterial",uniforms:La(Sr.background.uniforms),vertexShader:Sr.background.vertexShader,fragmentShader:Sr.background.fragmentShader,side:zc,depthTest:!1,depthWrite:!1,fog:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=f,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||h!==f.version||d!==r.toneMapping)&&(o.material.needsUpdate=!0,u=f,h=f.version,d=r.toneMapping),y.unshift(o,o.geometry,o.material,0,0,null))}function v(y,x){t.buffers.color.setClear(y.r,y.g,y.b,x,i)}return{getClearColor:function(){return s},setClearColor:function(y,x=1){s.set(y),a=x,v(s,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,v(s,a)},render:m}}function Xw(r,e,t,n){let i=r.getParameter(34921),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,o={},c=x(null),u=c;function h(W,Z,j,O,de){let ge=!1;if(a){let Me=y(O,j,Z);u!==Me&&(u=Me,m(u.object)),ge=A(O,de),ge&&M(O,de)}else{let Me=Z.wireframe===!0;(u.geometry!==O.id||u.program!==j.id||u.wireframe!==Me)&&(u.geometry=O.id,u.program=j.id,u.wireframe=Me,ge=!0)}W.isInstancedMesh===!0&&(ge=!0),de!==null&&t.update(de,34963),ge&&(G(W,Z,j,O),de!==null&&r.bindBuffer(34963,t.get(de).buffer))}function d(){return n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()}function m(W){return n.isWebGL2?r.bindVertexArray(W):s.bindVertexArrayOES(W)}function v(W){return n.isWebGL2?r.deleteVertexArray(W):s.deleteVertexArrayOES(W)}function y(W,Z,j){let O=j.wireframe===!0,de=o[W.id];de===void 0&&(de={},o[W.id]=de);let ge=de[Z.id];ge===void 0&&(ge={},de[Z.id]=ge);let Me=ge[O];return Me===void 0&&(Me=x(d()),ge[O]=Me),Me}function x(W){let Z=[],j=[],O=[];for(let de=0;de<i;de++)Z[de]=0,j[de]=0,O[de]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:j,attributeDivisors:O,object:W,attributes:{},index:null}}function A(W,Z){let j=u.attributes,O=W.attributes,de=0;for(let ge in O){let Me=j[ge],ae=O[ge];if(Me===void 0||Me.attribute!==ae||Me.data!==ae.data)return!0;de++}return u.attributesNum!==de||u.index!==Z}function M(W,Z){let j={},O=W.attributes,de=0;for(let ge in O){let Me=O[ge],ae={};ae.attribute=Me,Me.data&&(ae.data=Me.data),j[ge]=ae,de++}u.attributes=j,u.attributesNum=de,u.index=Z}function f(){let W=u.newAttributes;for(let Z=0,j=W.length;Z<j;Z++)W[Z]=0}function H(W){F(W,0)}function F(W,Z){let j=u.newAttributes,O=u.enabledAttributes,de=u.attributeDivisors;j[W]=1,O[W]===0&&(r.enableVertexAttribArray(W),O[W]=1),de[W]!==Z&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](W,Z),de[W]=Z)}function D(){let W=u.newAttributes,Z=u.enabledAttributes;for(let j=0,O=Z.length;j<O;j++)Z[j]!==W[j]&&(r.disableVertexAttribArray(j),Z[j]=0)}function E(W,Z,j,O,de,ge){n.isWebGL2===!0&&(j===5124||j===5125)?r.vertexAttribIPointer(W,Z,j,de,ge):r.vertexAttribPointer(W,Z,j,O,de,ge)}function G(W,Z,j,O){if(n.isWebGL2===!1&&(W.isInstancedMesh||O.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let de=O.attributes,ge=j.getAttributes(),Me=Z.defaultAttributeValues;for(let ae in ge){let ke=ge[ae];if(ke>=0){let Ke=de[ae];if(Ke!==void 0){let yt=Ke.normalized,he=Ke.itemSize,Te=t.get(Ke);if(Te===void 0)continue;let Je=Te.buffer,Re=Te.type,Se=Te.bytesPerElement;if(Ke.isInterleavedBufferAttribute){let Oe=Ke.data,et=Oe.stride,zt=Ke.offset;Oe&&Oe.isInstancedInterleavedBuffer?(F(ke,Oe.meshPerAttribute),O._maxInstanceCount===void 0&&(O._maxInstanceCount=Oe.meshPerAttribute*Oe.count)):H(ke),r.bindBuffer(34962,Je),E(ke,he,Re,yt,et*Se,zt*Se)}else Ke.isInstancedBufferAttribute?(F(ke,Ke.meshPerAttribute),O._maxInstanceCount===void 0&&(O._maxInstanceCount=Ke.meshPerAttribute*Ke.count)):H(ke),r.bindBuffer(34962,Je),E(ke,he,Re,yt,0,0)}else if(ae==="instanceMatrix"){let yt=t.get(W.instanceMatrix);if(yt===void 0)continue;let he=yt.buffer,Te=yt.type;F(ke+0,1),F(ke+1,1),F(ke+2,1),F(ke+3,1),r.bindBuffer(34962,he),r.vertexAttribPointer(ke+0,4,Te,!1,64,0),r.vertexAttribPointer(ke+1,4,Te,!1,64,16),r.vertexAttribPointer(ke+2,4,Te,!1,64,32),r.vertexAttribPointer(ke+3,4,Te,!1,64,48)}else if(ae==="instanceColor"){let yt=t.get(W.instanceColor);if(yt===void 0)continue;let he=yt.buffer,Te=yt.type;F(ke,1),r.bindBuffer(34962,he),r.vertexAttribPointer(ke,3,Te,!1,12,0)}else if(Me!==void 0){let yt=Me[ae];if(yt!==void 0)switch(yt.length){case 2:r.vertexAttrib2fv(ke,yt);break;case 3:r.vertexAttrib3fv(ke,yt);break;case 4:r.vertexAttrib4fv(ke,yt);break;default:r.vertexAttrib1fv(ke,yt)}}}}D()}function J(){ne();for(let W in o){let Z=o[W];for(let j in Z){let O=Z[j];for(let de in O)v(O[de].object),delete O[de];delete Z[j]}delete o[W]}}function ee(W){if(o[W.id]===void 0)return;let Z=o[W.id];for(let j in Z){let O=Z[j];for(let de in O)v(O[de].object),delete O[de];delete Z[j]}delete o[W.id]}function te(W){for(let Z in o){let j=o[Z];if(j[W.id]===void 0)continue;let O=j[W.id];for(let de in O)v(O[de].object),delete O[de];delete j[W.id]}}function ne(){ie(),u!==c&&(u=c,m(u.object))}function ie(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:ne,resetDefaultState:ie,dispose:J,releaseStatesOfGeometry:ee,releaseStatesOfProgram:te,initAttributes:f,enableAttribute:H,disableUnusedAttributes:D}}function Yw(r,e,t,n){let i=n.isWebGL2,s;function a(u){s=u}function o(u,h){r.drawArrays(s,u,h),t.update(h,s,1)}function c(u,h,d){if(d===0)return;let m,v;if(i)m=r,v="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),v="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[v](s,u,h,d),t.update(h,s,d)}this.setMode=a,this.render=o,this.renderInstances=c}function Zw(r,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(E){if(E==="highp"){if(r.getShaderPrecisionFormat(35633,36338).precision>0&&r.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(35633,36337).precision>0&&r.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&r instanceof WebGL2RenderingContext||typeof WebGL2ComputeRenderingContext!="undefined"&&r instanceof WebGL2ComputeRenderingContext,o=t.precision!==void 0?t.precision:"highp",c=s(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let u=t.logarithmicDepthBuffer===!0,h=r.getParameter(34930),d=r.getParameter(35660),m=r.getParameter(3379),v=r.getParameter(34076),y=r.getParameter(34921),x=r.getParameter(36347),A=r.getParameter(36348),M=r.getParameter(36349),f=d>0,H=a||e.has("OES_texture_float"),F=f&&H,D=a?r.getParameter(36183):0;return{isWebGL2:a,getMaxAnisotropy:i,getMaxPrecision:s,precision:o,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:v,maxAttributes:y,maxVertexUniforms:x,maxVaryings:A,maxFragmentUniforms:M,vertexTextures:f,floatFragmentTextures:H,floatVertexTextures:F,maxSamples:D}}function jw(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Ui,o=new ni,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m,v){let y=d.length!==0||m||n!==0||i;return i=m,t=h(d,v,0),n=d.length,y},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1,u()},this.setState=function(d,m,v){let y=d.clippingPlanes,x=d.clipIntersection,A=d.clipShadows,M=r.get(d);if(!i||y===null||y.length===0||s&&!A)s?h(null):u();else{let f=s?0:n,H=f*4,F=M.clippingState||null;c.value=F,F=h(y,m,H,v);for(let D=0;D!==H;++D)F[D]=t[D];M.clippingState=F,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=f}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,m,v,y){let x=d!==null?d.length:0,A=null;if(x!==0){if(A=c.value,y!==!0||A===null){let M=v+x*4,f=m.matrixWorldInverse;o.getNormalMatrix(f),(A===null||A.length<M)&&(A=new Float32Array(M));for(let H=0,F=v;H!==x;++H,F+=4)a.copy(d[H]).applyMatrix4(f,o),a.normal.toArray(A,F),A[F+3]=a.constant}c.value=A,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,A}}function Jw(r){let e=new WeakMap;function t(a,o){return o===Hp?a.mapping=Ef:o===Bp&&(a.mapping=Sf),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Hp||o===Bp)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let u=r.getRenderTarget(),h=new cc(c.height/2);return h.fromEquirectangularTexture(r,a),e.set(a,h),r.setRenderTarget(u),a.addEventListener("dispose",i),t(h.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}function Kw(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function $w(r,e,t,n){let i={},s=new WeakMap;function a(d){let m=d.target;m.index!==null&&e.remove(m.index);for(let y in m.attributes)e.remove(m.attributes[y]);m.removeEventListener("dispose",a),delete i[m.id];let v=s.get(m);v&&(e.remove(v),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function o(d,m){return i[m.id]===!0||(m.addEventListener("dispose",a),i[m.id]=!0,t.memory.geometries++),m}function c(d){let m=d.attributes;for(let y in m)e.update(m[y],34962);let v=d.morphAttributes;for(let y in v){let x=v[y];for(let A=0,M=x.length;A<M;A++)e.update(x[A],34962)}}function u(d){let m=[],v=d.index,y=d.attributes.position,x=0;if(v!==null){let f=v.array;x=v.version;for(let H=0,F=f.length;H<F;H+=3){let D=f[H+0],E=f[H+1],G=f[H+2];m.push(D,E,E,G,G,D)}}else{let f=y.array;x=y.version;for(let H=0,F=f.length/3-1;H<F;H+=3){let D=H+0,E=H+1,G=H+2;m.push(D,E,E,G,G,D)}}let A=new(l0(m)>65535?lc:oc)(m,1);A.version=x;let M=s.get(d);M&&e.remove(M),s.set(d,A)}function h(d){let m=s.get(d);if(m){let v=d.index;v!==null&&m.version<v.version&&u(d)}else u(d);return s.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function Qw(r,e,t,n){let i=n.isWebGL2,s;function a(m){s=m}let o,c;function u(m){o=m.type,c=m.bytesPerElement}function h(m,v){r.drawElements(s,v,o,m*c),t.update(v,s,1)}function d(m,v,y){if(y===0)return;let x,A;if(i)x=r,A="drawElementsInstanced";else if(x=e.get("ANGLE_instanced_arrays"),A="drawElementsInstancedANGLE",x===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}x[A](s,v,o,m*c,y),t.update(v,s,y)}this.setMode=a,this.setIndex=u,this.render=h,this.renderInstances=d}function eM(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case 4:t.triangles+=o*(s/3);break;case 1:t.lines+=o*(s/2);break;case 3:t.lines+=o*(s-1);break;case 2:t.lines+=o*s;break;case 0:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function tM(r,e){return r[0]-e[0]}function nM(r,e){return Math.abs(e[1])-Math.abs(r[1])}function iM(r){let e={},t=new Float32Array(8),n=[];for(let s=0;s<8;s++)n[s]=[s,0];function i(s,a,o,c){let u=s.morphTargetInfluences,h=u===void 0?0:u.length,d=e[a.id];if(d===void 0){d=[];for(let A=0;A<h;A++)d[A]=[A,0];e[a.id]=d}for(let A=0;A<h;A++){let M=d[A];M[0]=A,M[1]=u[A]}d.sort(nM);for(let A=0;A<8;A++)A<h&&d[A][1]?(n[A][0]=d[A][0],n[A][1]=d[A][1]):(n[A][0]=Number.MAX_SAFE_INTEGER,n[A][1]=0);n.sort(tM);let m=o.morphTargets&&a.morphAttributes.position,v=o.morphNormals&&a.morphAttributes.normal,y=0;for(let A=0;A<8;A++){let M=n[A],f=M[0],H=M[1];f!==Number.MAX_SAFE_INTEGER&&H?(m&&a.getAttribute("morphTarget"+A)!==m[f]&&a.setAttribute("morphTarget"+A,m[f]),v&&a.getAttribute("morphNormal"+A)!==v[f]&&a.setAttribute("morphNormal"+A,v[f]),t[A]=H,y+=H):(m&&a.hasAttribute("morphTarget"+A)===!0&&a.deleteAttribute("morphTarget"+A),v&&a.hasAttribute("morphNormal"+A)===!0&&a.deleteAttribute("morphNormal"+A),t[A]=0)}let x=a.morphTargetsRelative?1:1-y;c.getUniforms().setValue(r,"morphTargetBaseInfluence",x),c.getUniforms().setValue(r,"morphTargetInfluences",t)}return{update:i}}function rM(r,e,t,n){let i=new WeakMap;function s(c){let u=n.render.frame,h=c.geometry,d=e.get(c,h);return i.get(d)!==u&&(e.update(d),i.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),t.update(c.instanceMatrix,34962),c.instanceColor!==null&&t.update(c.instanceColor,34962)),d}function a(){i=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:a}}var uc=class extends Ei{constructor(e=null,t=1,n=1,i=1){super(null),this.image={data:e,width:t,height:n,depth:i},this.magFilter=ai,this.minFilter=ai,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}};uc.prototype.isDataTexture2DArray=!0;var hc=class extends Ei{constructor(e=null,t=1,n=1,i=1){super(null),this.image={data:e,width:t,height:n,depth:i},this.magFilter=ai,this.minFilter=ai,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}};hc.prototype.isDataTexture3D=!0;var u0=new Ei,sM=new uc,aM=new hc,h0=new Ca,um=[],hm=[],fm=new Float32Array(16),dm=new Float32Array(9),pm=new Float32Array(4);function qa(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=um[i];if(s===void 0&&(s=new Float32Array(i),um[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function zi(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Si(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function f0(r,e){let t=hm[e];t===void 0&&(t=new Int32Array(e),hm[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function oM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function lM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zi(t,e))return;r.uniform2fv(this.addr,e),Si(t,e)}}function cM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zi(t,e))return;r.uniform3fv(this.addr,e),Si(t,e)}}function uM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zi(t,e))return;r.uniform4fv(this.addr,e),Si(t,e)}}function hM(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(zi(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Si(t,e)}else{if(zi(t,n))return;pm.set(n),r.uniformMatrix2fv(this.addr,!1,pm),Si(t,n)}}function fM(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(zi(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Si(t,e)}else{if(zi(t,n))return;dm.set(n),r.uniformMatrix3fv(this.addr,!1,dm),Si(t,n)}}function dM(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(zi(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Si(t,e)}else{if(zi(t,n))return;fm.set(n),r.uniformMatrix4fv(this.addr,!1,fm),Si(t,n)}}function pM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function mM(r,e){let t=this.cache;zi(t,e)||(r.uniform2iv(this.addr,e),Si(t,e))}function gM(r,e){let t=this.cache;zi(t,e)||(r.uniform3iv(this.addr,e),Si(t,e))}function vM(r,e){let t=this.cache;zi(t,e)||(r.uniform4iv(this.addr,e),Si(t,e))}function xM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function yM(r,e){let t=this.cache;zi(t,e)||(r.uniform2uiv(this.addr,e),Si(t,e))}function wM(r,e){let t=this.cache;zi(t,e)||(r.uniform3uiv(this.addr,e),Si(t,e))}function MM(r,e){let t=this.cache;zi(t,e)||(r.uniform4uiv(this.addr,e),Si(t,e))}function bM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.safeSetTexture2D(e||u0,i)}function _M(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||aM,i)}function EM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.safeSetTextureCube(e||h0,i)}function SM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||sM,i)}function TM(r){switch(r){case 5126:return oM;case 35664:return lM;case 35665:return cM;case 35666:return uM;case 35674:return hM;case 35675:return fM;case 35676:return dM;case 5124:case 35670:return pM;case 35667:case 35671:return mM;case 35668:case 35672:return gM;case 35669:case 35673:return vM;case 5125:return xM;case 36294:return yM;case 36295:return wM;case 36296:return MM;case 35678:case 36198:case 36298:case 36306:case 35682:return bM;case 35679:case 36299:case 36307:return _M;case 35680:case 36300:case 36308:case 36293:return EM;case 36289:case 36303:case 36311:case 36292:return SM}}function AM(r,e){r.uniform1fv(this.addr,e)}function RM(r,e){let t=qa(e,this.size,2);r.uniform2fv(this.addr,t)}function LM(r,e){let t=qa(e,this.size,3);r.uniform3fv(this.addr,t)}function CM(r,e){let t=qa(e,this.size,4);r.uniform4fv(this.addr,t)}function PM(r,e){let t=qa(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function DM(r,e){let t=qa(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function zM(r,e){let t=qa(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function FM(r,e){r.uniform1iv(this.addr,e)}function IM(r,e){r.uniform2iv(this.addr,e)}function kM(r,e){r.uniform3iv(this.addr,e)}function HM(r,e){r.uniform4iv(this.addr,e)}function BM(r,e){r.uniform1uiv(this.addr,e)}function NM(r,e){r.uniform2uiv(this.addr,e)}function GM(r,e){r.uniform3uiv(this.addr,e)}function OM(r,e){r.uniform4uiv(this.addr,e)}function UM(r,e,t){let n=e.length,i=f0(t,n);r.uniform1iv(this.addr,i);for(let s=0;s!==n;++s)t.safeSetTexture2D(e[s]||u0,i[s])}function VM(r,e,t){let n=e.length,i=f0(t,n);r.uniform1iv(this.addr,i);for(let s=0;s!==n;++s)t.safeSetTextureCube(e[s]||h0,i[s])}function WM(r){switch(r){case 5126:return AM;case 35664:return RM;case 35665:return LM;case 35666:return CM;case 35674:return PM;case 35675:return DM;case 35676:return zM;case 5124:case 35670:return FM;case 35667:case 35671:return IM;case 35668:case 35672:return kM;case 35669:case 35673:return HM;case 5125:return BM;case 36294:return NM;case 36295:return GM;case 36296:return OM;case 35678:case 36198:case 36298:case 36306:case 35682:return UM;case 35680:case 36300:case 36308:case 36293:return VM}}function qM(r,e,t){this.id=r,this.addr=t,this.cache=[],this.setValue=TM(e.type)}function d0(r,e,t){this.id=r,this.addr=t,this.cache=[],this.size=e.size,this.setValue=WM(e.type)}d0.prototype.updateCache=function(r){let e=this.cache;r instanceof Float32Array&&e.length!==r.length&&(this.cache=new Float32Array(r.length)),Si(e,r)};function p0(r){this.id=r,this.seq=[],this.map={}}p0.prototype.setValue=function(r,e,t){let n=this.seq;for(let i=0,s=n.length;i!==s;++i){let a=n[i];a.setValue(r,e[a.id],t)}};var Qu=/(\w+)(\])?(\[|\.)?/g;function mm(r,e){r.seq.push(e),r.map[e.id]=e}function XM(r,e,t){let n=r.name,i=n.length;for(Qu.lastIndex=0;;){let s=Qu.exec(n),a=Qu.lastIndex,o=s[1],c=s[2]==="]",u=s[3];if(c&&(o=o|0),u===void 0||u==="["&&a+2===i){mm(t,u===void 0?new qM(o,r,e):new d0(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new p0(o),mm(t,d)),t=d}}}function fs(r,e){this.seq=[],this.map={};let t=r.getProgramParameter(e,35718);for(let n=0;n<t;++n){let i=r.getActiveUniform(e,n),s=r.getUniformLocation(e,i.name);XM(i,s,this)}}fs.prototype.setValue=function(r,e,t,n){let i=this.map[e];i!==void 0&&i.setValue(r,t,n)};fs.prototype.setOptional=function(r,e,t){let n=e[t];n!==void 0&&this.setValue(r,t,n)};fs.upload=function(r,e,t,n){for(let i=0,s=e.length;i!==s;++i){let a=e[i],o=t[a.id];o.needsUpdate!==!1&&a.setValue(r,o.value,n)}};fs.seqWithValue=function(r,e){let t=[];for(let n=0,i=r.length;n!==i;++n){let s=r[n];s.id in e&&t.push(s)}return t};function gm(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var YM=0;function ZM(r){let e=r.split(`
`);for(let t=0;t<e.length;t++)e[t]=t+1+": "+e[t];return e.join(`
`)}function m0(r){switch(r){case Va:return["Linear","( value )"];case Cf:return["sRGB","( value )"];case i0:return["RGBE","( value )"];case r0:return["RGBM","( value, 7.0 )"];case s0:return["RGBM","( value, 16.0 )"];case a0:return["RGBD","( value, 256.0 )"];case n0:return["Gamma","( value, float( GAMMA_FACTOR ) )"];case Qx:return["LogLuv","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",r),["Linear","( value )"]}}function vm(r,e,t){let n=r.getShaderParameter(e,35713),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=r.getShaderSource(e);return"THREE.WebGLShader: gl.getShaderInfoLog() "+t+`
`+i+ZM(s)}function xo(r,e){let t=m0(e);return"vec4 "+r+"( vec4 value ) { return "+t[0]+"ToLinear"+t[1]+"; }"}function jM(r,e){let t=m0(e);return"vec4 "+r+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function JM(r,e){let t;switch(e){case $v:t="Linear";break;case Qv:t="Reinhard";break;case ex:t="OptimizedCineon";break;case tx:t="ACESFilmic";break;case nx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function KM(r){return[r.extensionDerivatives||r.envMapCubeUV||r.bumpMap||r.tangentSpaceNormalMap||r.clearcoatNormalMap||r.flatShading||r.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(So).join(`
`)}function $M(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function QM(r,e){let t={},n=r.getProgramParameter(e,35721);for(let i=0;i<n;i++){let a=r.getActiveAttrib(e,i).name;t[a]=r.getAttribLocation(e,a)}return t}function So(r){return r!==""}function xm(r,e){return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ym(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var eb=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(r){return r.replace(eb,tb)}function tb(r,e){let t=jt[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return dh(t)}var nb=/#pragma unroll_loop[\s]+?for \( int i \= (\d+)\; i < (\d+)\; i \+\+ \) \{([\s\S]+?)(?=\})\}/g,ib=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wm(r){return r.replace(ib,g0).replace(nb,rb)}function rb(r,e,t,n){return console.warn("WebGLProgram: #pragma unroll_loop shader syntax is deprecated. Please use #pragma unroll_loop_start syntax instead."),g0(r,e,t,n)}function g0(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Mm(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function sb(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Km?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===kv?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Eo&&(e="SHADOWMAP_TYPE_VSM"),e}function ab(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ef:case Sf:e="ENVMAP_TYPE_CUBE";break;case Tf:case Af:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ob(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Sf:case Af:e="ENVMAP_MODE_REFRACTION";break}return e}function lb(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Ic:e="ENVMAP_BLENDING_MULTIPLY";break;case Jv:e="ENVMAP_BLENDING_MIX";break;case Kv:e="ENVMAP_BLENDING_ADD";break}return e}function cb(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=sb(t),u=ab(t),h=ob(t),d=lb(t),m=r.gammaFactor>0?r.gammaFactor:1,v=t.isWebGL2?"":KM(t),y=$M(s),x=i.createProgram(),A,M,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=[y].filter(So).join(`
`),A.length>0&&(A+=`
`),M=[v,y].filter(So).join(`
`),M.length>0&&(M+=`
`)):(A=[Mm(t),"#define SHADER_NAME "+t.shaderName,y,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"","#define GAMMA_FACTOR "+m,"#define MAX_BONES "+t.maxBones,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.useVertexTexture?"#define BONE_TEXTURE":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_MORPHTARGETS","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),M=[v,Mm(t),"#define SHADER_NAME "+t.shaderName,y,t.alphaTest?"#define ALPHATEST "+t.alphaTest+(t.alphaTest%1?"":".0"):"","#define GAMMA_FACTOR "+m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.sheen?"#define USE_SHEEN":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"",(t.extensionShaderTextureLOD||t.envMap)&&t.rendererExtensionShaderTextureLod?"#define TEXTURE_LOD_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ao?"#define TONE_MAPPING":"",t.toneMapping!==Ao?jt.tonemapping_pars_fragment:"",t.toneMapping!==Ao?JM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",jt.encodings_pars_fragment,t.map?xo("mapTexelToLinear",t.mapEncoding):"",t.matcap?xo("matcapTexelToLinear",t.matcapEncoding):"",t.envMap?xo("envMapTexelToLinear",t.envMapEncoding):"",t.emissiveMap?xo("emissiveMapTexelToLinear",t.emissiveMapEncoding):"",t.lightMap?xo("lightMapTexelToLinear",t.lightMapEncoding):"",jM("linearToOutputTexel",t.outputEncoding),t.depthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(So).join(`
`)),a=dh(a),a=xm(a,t),a=ym(a,t),o=dh(o),o=xm(o,t),o=ym(o,t),a=wm(a),o=wm(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,A=["#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,M=["#define varying in",t.glslVersion===Kp?"":"out highp vec4 pc_fragColor;",t.glslVersion===Kp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let H=f+A+a,F=f+M+o,D=gm(i,35633,H),E=gm(i,35632,F);if(i.attachShader(x,D),i.attachShader(x,E),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x),r.debug.checkShaderErrors){let ee=i.getProgramInfoLog(x).trim(),te=i.getShaderInfoLog(D).trim(),ne=i.getShaderInfoLog(E).trim(),ie=!0,W=!0;if(i.getProgramParameter(x,35714)===!1){ie=!1;let Z=vm(i,D,"vertex"),j=vm(i,E,"fragment");console.error("THREE.WebGLProgram: shader error: ",i.getError(),"35715",i.getProgramParameter(x,35715),"gl.getProgramInfoLog",ee,Z,j)}else ee!==""?console.warn("THREE.WebGLProgram: gl.getProgramInfoLog()",ee):(te===""||ne==="")&&(W=!1);W&&(this.diagnostics={runnable:ie,programLog:ee,vertexShader:{log:te,prefix:A},fragmentShader:{log:ne,prefix:M}})}i.deleteShader(D),i.deleteShader(E);let G;this.getUniforms=function(){return G===void 0&&(G=new fs(i,x)),G};let J;return this.getAttributes=function(){return J===void 0&&(J=QM(i,x)),J},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.name=t.shaderName,this.id=YM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=D,this.fragmentShader=E,this}function ub(r,e,t,n,i,s){let a=[],o=n.isWebGL2,c=n.logarithmicDepthBuffer,u=n.floatVertexTextures,h=n.maxVertexUniforms,d=n.vertexTextures,m=n.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"},y=["precision","isWebGL2","supportsVertexTextures","outputEncoding","instancing","instancingColor","map","mapEncoding","matcap","matcapEncoding","envMap","envMapMode","envMapEncoding","envMapCubeUV","lightMap","lightMapEncoding","aoMap","emissiveMap","emissiveMapEncoding","bumpMap","normalMap","objectSpaceNormalMap","tangentSpaceNormalMap","clearcoatMap","clearcoatRoughnessMap","clearcoatNormalMap","displacementMap","specularMap","roughnessMap","metalnessMap","gradientMap","alphaMap","combine","vertexColors","vertexAlphas","vertexTangents","vertexUvs","uvsVertexOnly","fog","useFog","fogExp2","flatShading","sizeAttenuation","logarithmicDepthBuffer","skinning","maxBones","useVertexTexture","morphTargets","morphNormals","premultipliedAlpha","numDirLights","numPointLights","numSpotLights","numHemiLights","numRectAreaLights","numDirLightShadows","numPointLightShadows","numSpotLightShadows","shadowMapEnabled","shadowMapType","toneMapping","physicallyCorrectLights","alphaTest","doubleSided","flipSided","numClippingPlanes","numClipIntersection","depthPacking","dithering","sheen","transmissionMap"];function x(E){let J=E.skeleton.bones;if(u)return 1024;{let te=Math.floor((h-20)/4),ne=Math.min(te,J.length);return ne<J.length?(console.warn("THREE.WebGLRenderer: Skeleton has "+J.length+" bones. This GPU supports "+ne+"."),0):ne}}function A(E){let G;return E&&E.isTexture?G=E.encoding:E&&E.isWebGLRenderTarget?(console.warn("THREE.WebGLPrograms.getTextureEncodingFromMap: don't use render targets as textures. Use their .texture property instead."),G=E.texture.encoding):G=Va,G}function M(E,G,J,ee,te){let ne=ee.fog,ie=E.isMeshStandardMaterial?ee.environment:null,W=e.get(E.envMap||ie),Z=v[E.type],j=te.isSkinnedMesh?x(te):0;E.precision!==null&&(m=n.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));let O,de;if(Z){let ae=Sr[Z];O=ae.vertexShader,de=ae.fragmentShader}else O=E.vertexShader,de=E.fragmentShader;let ge=r.getRenderTarget();return{isWebGL2:o,shaderID:Z,shaderName:E.type,vertexShader:O,fragmentShader:de,defines:E.defines,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,instancing:te.isInstancedMesh===!0,instancingColor:te.isInstancedMesh===!0&&te.instanceColor!==null,supportsVertexTextures:d,outputEncoding:ge!==null?A(ge.texture):r.outputEncoding,map:!!E.map,mapEncoding:A(E.map),matcap:!!E.matcap,matcapEncoding:A(E.matcap),envMap:!!W,envMapMode:W&&W.mapping,envMapEncoding:A(W),envMapCubeUV:!!W&&(W.mapping===Tf||W.mapping===Af),lightMap:!!E.lightMap,lightMapEncoding:A(E.lightMap),aoMap:!!E.aoMap,emissiveMap:!!E.emissiveMap,emissiveMapEncoding:A(E.emissiveMap),bumpMap:!!E.bumpMap,normalMap:!!E.normalMap,objectSpaceNormalMap:E.normalMapType===ny,tangentSpaceNormalMap:E.normalMapType===Wa,clearcoatMap:!!E.clearcoatMap,clearcoatRoughnessMap:!!E.clearcoatRoughnessMap,clearcoatNormalMap:!!E.clearcoatNormalMap,displacementMap:!!E.displacementMap,roughnessMap:!!E.roughnessMap,metalnessMap:!!E.metalnessMap,specularMap:!!E.specularMap,alphaMap:!!E.alphaMap,gradientMap:!!E.gradientMap,sheen:!!E.sheen,transmissionMap:!!E.transmissionMap,combine:E.combine,vertexTangents:E.normalMap&&E.vertexTangents,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&te.geometry&&te.geometry.attributes.color&&te.geometry.attributes.color.itemSize===4,vertexUvs:!!E.map||!!E.bumpMap||!!E.normalMap||!!E.specularMap||!!E.alphaMap||!!E.emissiveMap||!!E.roughnessMap||!!E.metalnessMap||!!E.clearcoatMap||!!E.clearcoatRoughnessMap||!!E.clearcoatNormalMap||!!E.displacementMap||!!E.transmissionMap,uvsVertexOnly:!(E.map||E.bumpMap||E.normalMap||E.specularMap||E.alphaMap||E.emissiveMap||E.roughnessMap||E.metalnessMap||E.clearcoatNormalMap||E.transmissionMap)&&!!E.displacementMap,fog:!!ne,useFog:E.fog,fogExp2:ne&&ne.isFogExp2,flatShading:!!E.flatShading,sizeAttenuation:E.sizeAttenuation,logarithmicDepthBuffer:c,skinning:E.skinning&&j>0,maxBones:j,useVertexTexture:u,morphTargets:E.morphTargets,morphNormals:E.morphNormals,numDirLights:G.directional.length,numPointLights:G.point.length,numSpotLights:G.spot.length,numRectAreaLights:G.rectArea.length,numHemiLights:G.hemi.length,numDirLightShadows:G.directionalShadowMap.length,numPointLightShadows:G.pointShadowMap.length,numSpotLightShadows:G.spotShadowMap.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:E.dithering,shadowMapEnabled:r.shadowMap.enabled&&J.length>0,shadowMapType:r.shadowMap.type,toneMapping:E.toneMapped?r.toneMapping:Ao,physicallyCorrectLights:r.physicallyCorrectLights,premultipliedAlpha:E.premultipliedAlpha,alphaTest:E.alphaTest,doubleSided:E.side===Cr,flipSided:E.side===fi,depthPacking:E.depthPacking!==void 0?E.depthPacking:!1,index0AttributeName:E.index0AttributeName,extensionDerivatives:E.extensions&&E.extensions.derivatives,extensionFragDepth:E.extensions&&E.extensions.fragDepth,extensionDrawBuffers:E.extensions&&E.extensions.drawBuffers,extensionShaderTextureLOD:E.extensions&&E.extensions.shaderTextureLOD,rendererExtensionFragDepth:o||t.has("EXT_frag_depth"),rendererExtensionDrawBuffers:o||t.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:o||t.has("EXT_shader_texture_lod"),customProgramCacheKey:E.customProgramCacheKey()}}function f(E){let G=[];if(E.shaderID?G.push(E.shaderID):(G.push(E.fragmentShader),G.push(E.vertexShader)),E.defines!==void 0)for(let J in E.defines)G.push(J),G.push(E.defines[J]);if(E.isRawShaderMaterial===!1){for(let J=0;J<y.length;J++)G.push(E[y[J]]);G.push(r.outputEncoding),G.push(r.gammaFactor)}return G.push(E.customProgramCacheKey),G.join()}function H(E){let G=v[E.type],J;if(G){let ee=Sr[G];J=wy.clone(ee.uniforms)}else J=E.uniforms;return J}function F(E,G){let J;for(let ee=0,te=a.length;ee<te;ee++){let ne=a[ee];if(ne.cacheKey===G){J=ne,++J.usedTimes;break}}return J===void 0&&(J=new cb(r,G,E,i),a.push(J)),J}function D(E){if(--E.usedTimes===0){let G=a.indexOf(E);a[G]=a[a.length-1],a.pop(),E.destroy()}}return{getParameters:M,getProgramCacheKey:f,getUniforms:H,acquireProgram:F,releaseProgram:D,programs:a}}function hb(){let r=new WeakMap;function e(s){let a=r.get(s);return a===void 0&&(a={},r.set(s,a)),a}function t(s){r.delete(s)}function n(s,a,o){r.get(s)[a]=o}function i(){r=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function fb(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.program!==e.program?r.program.id-e.program.id:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function db(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function bm(r){let e=[],t=0,n=[],i=[],s={id:-1};function a(){t=0,n.length=0,i.length=0}function o(m,v,y,x,A,M){let f=e[t],H=r.get(y);return f===void 0?(f={id:m.id,object:m,geometry:v,material:y,program:H.program||s,groupOrder:x,renderOrder:m.renderOrder,z:A,group:M},e[t]=f):(f.id=m.id,f.object=m,f.geometry=v,f.material=y,f.program=H.program||s,f.groupOrder=x,f.renderOrder=m.renderOrder,f.z=A,f.group=M),t++,f}function c(m,v,y,x,A,M){let f=o(m,v,y,x,A,M);(y.transparent===!0?i:n).push(f)}function u(m,v,y,x,A,M){let f=o(m,v,y,x,A,M);(y.transparent===!0?i:n).unshift(f)}function h(m,v){n.length>1&&n.sort(m||fb),i.length>1&&i.sort(v||db)}function d(){for(let m=t,v=e.length;m<v;m++){let y=e[m];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.program=null,y.group=null}}return{opaque:n,transparent:i,init:a,push:c,unshift:u,finish:d,sort:h}}function pb(r){let e=new WeakMap;function t(i,s){let a;return e.has(i)===!1?(a=new bm(r),e.set(i,[a])):s>=e.get(i).length?(a=new bm(r),e.get(i).push(a)):a=e.get(i)[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function mb(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ye};break;case"SpotLight":t={position:new C,direction:new C,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new C,halfWidth:new C,halfHeight:new C};break}return r[e.id]=t,t}}}function gb(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var vb=0;function xb(r,e){return(e.castShadow?1:0)-(r.castShadow?1:0)}function yb(r,e){let t=new mb,n=gb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotShadow:[],spotShadowMap:[],spotShadowMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[]};for(let h=0;h<9;h++)i.probe.push(new C);let s=new C,a=new st,o=new st;function c(h){let d=0,m=0,v=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let y=0,x=0,A=0,M=0,f=0,H=0,F=0,D=0;h.sort(xb);for(let G=0,J=h.length;G<J;G++){let ee=h[G],te=ee.color,ne=ee.intensity,ie=ee.distance,W=ee.shadow&&ee.shadow.map?ee.shadow.map.texture:null;if(ee.isAmbientLight)d+=te.r*ne,m+=te.g*ne,v+=te.b*ne;else if(ee.isLightProbe)for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(ee.sh.coefficients[Z],ne);else if(ee.isDirectionalLight){let Z=t.get(ee);if(Z.color.copy(ee.color).multiplyScalar(ee.intensity),ee.castShadow){let j=ee.shadow,O=n.get(ee);O.shadowBias=j.bias,O.shadowNormalBias=j.normalBias,O.shadowRadius=j.radius,O.shadowMapSize=j.mapSize,i.directionalShadow[y]=O,i.directionalShadowMap[y]=W,i.directionalShadowMatrix[y]=ee.shadow.matrix,H++}i.directional[y]=Z,y++}else if(ee.isSpotLight){let Z=t.get(ee);if(Z.position.setFromMatrixPosition(ee.matrixWorld),Z.color.copy(te).multiplyScalar(ne),Z.distance=ie,Z.coneCos=Math.cos(ee.angle),Z.penumbraCos=Math.cos(ee.angle*(1-ee.penumbra)),Z.decay=ee.decay,ee.castShadow){let j=ee.shadow,O=n.get(ee);O.shadowBias=j.bias,O.shadowNormalBias=j.normalBias,O.shadowRadius=j.radius,O.shadowMapSize=j.mapSize,i.spotShadow[A]=O,i.spotShadowMap[A]=W,i.spotShadowMatrix[A]=ee.shadow.matrix,D++}i.spot[A]=Z,A++}else if(ee.isRectAreaLight){let Z=t.get(ee);Z.color.copy(te).multiplyScalar(ne),Z.halfWidth.set(ee.width*.5,0,0),Z.halfHeight.set(0,ee.height*.5,0),i.rectArea[M]=Z,M++}else if(ee.isPointLight){let Z=t.get(ee);if(Z.color.copy(ee.color).multiplyScalar(ee.intensity),Z.distance=ee.distance,Z.decay=ee.decay,ee.castShadow){let j=ee.shadow,O=n.get(ee);O.shadowBias=j.bias,O.shadowNormalBias=j.normalBias,O.shadowRadius=j.radius,O.shadowMapSize=j.mapSize,O.shadowCameraNear=j.camera.near,O.shadowCameraFar=j.camera.far,i.pointShadow[x]=O,i.pointShadowMap[x]=W,i.pointShadowMatrix[x]=ee.shadow.matrix,F++}i.point[x]=Z,x++}else if(ee.isHemisphereLight){let Z=t.get(ee);Z.skyColor.copy(ee.color).multiplyScalar(ne),Z.groundColor.copy(ee.groundColor).multiplyScalar(ne),i.hemi[f]=Z,f++}}M>0&&(e.isWebGL2||r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ve.LTC_FLOAT_1,i.rectAreaLTC2=Ve.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Ve.LTC_HALF_1,i.rectAreaLTC2=Ve.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=m,i.ambient[2]=v;let E=i.hash;(E.directionalLength!==y||E.pointLength!==x||E.spotLength!==A||E.rectAreaLength!==M||E.hemiLength!==f||E.numDirectionalShadows!==H||E.numPointShadows!==F||E.numSpotShadows!==D)&&(i.directional.length=y,i.spot.length=A,i.rectArea.length=M,i.point.length=x,i.hemi.length=f,i.directionalShadow.length=H,i.directionalShadowMap.length=H,i.pointShadow.length=F,i.pointShadowMap.length=F,i.spotShadow.length=D,i.spotShadowMap.length=D,i.directionalShadowMatrix.length=H,i.pointShadowMatrix.length=F,i.spotShadowMatrix.length=D,E.directionalLength=y,E.pointLength=x,E.spotLength=A,E.rectAreaLength=M,E.hemiLength=f,E.numDirectionalShadows=H,E.numPointShadows=F,E.numSpotShadows=D,i.version=vb++)}function u(h,d){let m=0,v=0,y=0,x=0,A=0,M=d.matrixWorldInverse;for(let f=0,H=h.length;f<H;f++){let F=h[f];if(F.isDirectionalLight){let D=i.directional[m];D.direction.setFromMatrixPosition(F.matrixWorld),s.setFromMatrixPosition(F.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(M),m++}else if(F.isSpotLight){let D=i.spot[y];D.position.setFromMatrixPosition(F.matrixWorld),D.position.applyMatrix4(M),D.direction.setFromMatrixPosition(F.matrixWorld),s.setFromMatrixPosition(F.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(M),y++}else if(F.isRectAreaLight){let D=i.rectArea[x];D.position.setFromMatrixPosition(F.matrixWorld),D.position.applyMatrix4(M),o.identity(),a.copy(F.matrixWorld),a.premultiply(M),o.extractRotation(a),D.halfWidth.set(F.width*.5,0,0),D.halfHeight.set(0,F.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),x++}else if(F.isPointLight){let D=i.point[v];D.position.setFromMatrixPosition(F.matrixWorld),D.position.applyMatrix4(M),v++}else if(F.isHemisphereLight){let D=i.hemi[A];D.direction.setFromMatrixPosition(F.matrixWorld),D.direction.transformDirection(M),D.direction.normalize(),A++}}}return{setup:c,setupView:u,state:i}}function _m(r,e){let t=new yb(r,e),n=[],i=[];function s(){n.length=0,i.length=0}function a(d){n.push(d)}function o(d){i.push(d)}function c(){t.setup(n)}function u(d){t.setupView(n,d)}return{init:s,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o}}function wb(r,e){let t=new WeakMap;function n(s,a=0){let o;return t.has(s)===!1?(o=new _m(r,e),t.set(s,[o])):a>=t.get(s).length?(o=new _m(r,e),t.get(s).push(o)):o=t.get(s)[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var fc=class extends pi{constructor(e){super(),this.type="MeshDepthMaterial",this.depthPacking=ey,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};fc.prototype.isMeshDepthMaterial=!0;var dc=class extends pi{constructor(e){super(),this.type="MeshDistanceMaterial",this.referencePosition=new C,this.nearDistance=1,this.farDistance=1e3,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};dc.prototype.isMeshDistanceMaterial=!0;var Mb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	float mean = 0.0;
	float squared_mean = 0.0;
	float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy ) / resolution ) );
	for ( float i = -1.0; i < 1.0 ; i += SAMPLE_RATE) {
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( i, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, i ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean * HALF_SAMPLE_RATE;
	squared_mean = squared_mean * HALF_SAMPLE_RATE;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`,bb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`;function v0(r,e,t){let n=new Pa,i=new be,s=new be,a=new Bt,o=[],c=[],u={},h=t.maxTextureSize,d={0:fi,1:zc,2:Cr},m=new Yn({defines:{SAMPLE_RATE:2/8,HALF_SAMPLE_RATE:1/8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:bb,fragmentShader:Mb}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new An;y.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xn(y,m),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Km,this.render=function(E,G,J){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||E.length===0)return;let ee=r.getRenderTarget(),te=r.getActiveCubeFace(),ne=r.getActiveMipmapLevel(),ie=r.state;ie.setBlending(Ar),ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);for(let W=0,Z=E.length;W<Z;W++){let j=E[W],O=j.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let de=O.getFrameExtents();if(i.multiply(de),s.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/de.x),i.x=s.x*de.x,O.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/de.y),i.y=s.y*de.y,O.mapSize.y=s.y)),O.map===null&&!O.isPointLightShadow&&this.type===Eo){let Me={minFilter:Bn,magFilter:Bn,format:Jn};O.map=new vi(i.x,i.y,Me),O.map.texture.name=j.name+".shadowMap",O.mapPass=new vi(i.x,i.y,Me),O.camera.updateProjectionMatrix()}if(O.map===null){let Me={minFilter:ai,magFilter:ai,format:Jn};O.map=new vi(i.x,i.y,Me),O.map.texture.name=j.name+".shadowMap",O.camera.updateProjectionMatrix()}r.setRenderTarget(O.map),r.clear();let ge=O.getViewportCount();for(let Me=0;Me<ge;Me++){let ae=O.getViewport(Me);a.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),ie.viewport(a),O.updateMatrices(j,Me),n=O.getFrustum(),D(G,J,O.camera,j,this.type)}!O.isPointLightShadow&&this.type===Eo&&M(O,J),O.needsUpdate=!1}A.needsUpdate=!1,r.setRenderTarget(ee,te,ne)};function M(E,G){let J=e.update(x);m.uniforms.shadow_pass.value=E.map.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(G,null,J,m,x,null),v.uniforms.shadow_pass.value=E.mapPass.texture,v.uniforms.resolution.value=E.mapSize,v.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(G,null,J,v,x,null)}function f(E,G,J){let ee=E<<0|G<<1|J<<2,te=o[ee];return te===void 0&&(te=new fc({depthPacking:ty,morphTargets:E,skinning:G}),o[ee]=te),te}function H(E,G,J){let ee=E<<0|G<<1|J<<2,te=c[ee];return te===void 0&&(te=new dc({morphTargets:E,skinning:G}),c[ee]=te),te}function F(E,G,J,ee,te,ne,ie){let W=null,Z=f,j=E.customDepthMaterial;if(ee.isPointLight===!0&&(Z=H,j=E.customDistanceMaterial),j===void 0){let O=!1;J.morphTargets===!0&&(O=G.morphAttributes&&G.morphAttributes.position&&G.morphAttributes.position.length>0);let de=!1;E.isSkinnedMesh===!0&&(J.skinning===!0?de=!0:console.warn("THREE.WebGLShadowMap: THREE.SkinnedMesh with material.skinning set to false:",E));let ge=E.isInstancedMesh===!0;W=Z(O,de,ge)}else W=j;if(r.localClippingEnabled&&J.clipShadows===!0&&J.clippingPlanes.length!==0){let O=W.uuid,de=J.uuid,ge=u[O];ge===void 0&&(ge={},u[O]=ge);let Me=ge[de];Me===void 0&&(Me=W.clone(),ge[de]=Me),W=Me}return W.visible=J.visible,W.wireframe=J.wireframe,ie===Eo?W.side=J.shadowSide!==null?J.shadowSide:J.side:W.side=J.shadowSide!==null?J.shadowSide:d[J.side],W.clipShadows=J.clipShadows,W.clippingPlanes=J.clippingPlanes,W.clipIntersection=J.clipIntersection,W.wireframeLinewidth=J.wireframeLinewidth,W.linewidth=J.linewidth,ee.isPointLight===!0&&W.isMeshDistanceMaterial===!0&&(W.referencePosition.setFromMatrixPosition(ee.matrixWorld),W.nearDistance=te,W.farDistance=ne),W}function D(E,G,J,ee,te){if(E.visible===!1)return;if(E.layers.test(G.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&te===Eo)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld);let W=e.update(E),Z=E.material;if(Array.isArray(Z)){let j=W.groups;for(let O=0,de=j.length;O<de;O++){let ge=j[O],Me=Z[ge.materialIndex];if(Me&&Me.visible){let ae=F(E,W,Me,ee,J.near,J.far,te);r.renderBufferDirect(J,null,W,ae,E,ge)}}}else if(Z.visible){let j=F(E,W,Z,ee,J.near,J.far,te);r.renderBufferDirect(J,null,W,j,E,null)}}let ie=E.children;for(let W=0,Z=ie.length;W<Z;W++)D(ie[W],G,J,ee,te)}}function _b(r,e,t){let n=t.isWebGL2;function i(){let Y=!1,Ie=new Bt,Ge=null,dt=new Bt(0,0,0,0);return{setMask:function(xe){Ge!==xe&&!Y&&(r.colorMask(xe,xe,xe,xe),Ge=xe)},setLocked:function(xe){Y=xe},setClear:function(xe,At,_t,Zn,Kn){Kn===!0&&(xe*=Zn,At*=Zn,_t*=Zn),Ie.set(xe,At,_t,Zn),dt.equals(Ie)===!1&&(r.clearColor(xe,At,_t,Zn),dt.copy(Ie))},reset:function(){Y=!1,Ge=null,dt.set(-1,0,0,0)}}}function s(){let Y=!1,Ie=null,Ge=null,dt=null;return{setTest:function(xe){xe?Ke(2929):yt(2929)},setMask:function(xe){Ie!==xe&&!Y&&(r.depthMask(xe),Ie=xe)},setFunc:function(xe){if(Ge!==xe){if(xe)switch(xe){case Vv:r.depthFunc(512);break;case Wv:r.depthFunc(519);break;case qv:r.depthFunc(513);break;case oh:r.depthFunc(515);break;case Xv:r.depthFunc(514);break;case Yv:r.depthFunc(518);break;case Zv:r.depthFunc(516);break;case jv:r.depthFunc(517);break;default:r.depthFunc(515)}else r.depthFunc(515);Ge=xe}},setLocked:function(xe){Y=xe},setClear:function(xe){dt!==xe&&(r.clearDepth(xe),dt=xe)},reset:function(){Y=!1,Ie=null,Ge=null,dt=null}}}function a(){let Y=!1,Ie=null,Ge=null,dt=null,xe=null,At=null,_t=null,Zn=null,Kn=null;return{setTest:function(Mn){Y||(Mn?Ke(2960):yt(2960))},setMask:function(Mn){Ie!==Mn&&!Y&&(r.stencilMask(Mn),Ie=Mn)},setFunc:function(Mn,Fi,Xi){(Ge!==Mn||dt!==Fi||xe!==Xi)&&(r.stencilFunc(Mn,Fi,Xi),Ge=Mn,dt=Fi,xe=Xi)},setOp:function(Mn,Fi,Xi){(At!==Mn||_t!==Fi||Zn!==Xi)&&(r.stencilOp(Mn,Fi,Xi),At=Mn,_t=Fi,Zn=Xi)},setLocked:function(Mn){Y=Mn},setClear:function(Mn){Kn!==Mn&&(r.clearStencil(Mn),Kn=Mn)},reset:function(){Y=!1,Ie=null,Ge=null,dt=null,xe=null,At=null,_t=null,Zn=null,Kn=null}}}let o=new i,c=new s,u=new a,h={},d=null,m={},v=null,y=!1,x=null,A=null,M=null,f=null,H=null,F=null,D=null,E=!1,G=null,J=null,ee=null,te=null,ne=null,ie=r.getParameter(35661),W=!1,Z=0,j=r.getParameter(7938);j.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(j)[1]),W=Z>=1):j.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),W=Z>=2);let O=null,de={},ge=new Bt(0,0,r.canvas.width,r.canvas.height),Me=new Bt(0,0,r.canvas.width,r.canvas.height);function ae(Y,Ie,Ge){let dt=new Uint8Array(4),xe=r.createTexture();r.bindTexture(Y,xe),r.texParameteri(Y,10241,9728),r.texParameteri(Y,10240,9728);for(let At=0;At<Ge;At++)r.texImage2D(Ie+At,0,6408,1,1,0,6408,5121,dt);return xe}let ke={};ke[3553]=ae(3553,3553,1),ke[34067]=ae(34067,34069,6),o.setClear(0,0,0,1),c.setClear(1),u.setClear(0),Ke(2929),c.setFunc(oh),zt(!1),le(Pp),Ke(2884),Oe(Ar);function Ke(Y){h[Y]!==!0&&(r.enable(Y),h[Y]=!0)}function yt(Y){h[Y]!==!1&&(r.disable(Y),h[Y]=!1)}function he(Y){Y!==d&&(r.bindFramebuffer(36160,Y),d=Y)}function Te(Y,Ie){Ie===null&&d!==null&&(Ie=d),m[Y]!==Ie&&(r.bindFramebuffer(Y,Ie),m[Y]=Ie,n&&(Y===36009&&(m[36160]=Ie),Y===36160&&(m[36009]=Ie)))}function Je(Y){return v!==Y?(r.useProgram(Y),v=Y,!0):!1}let Re={[Tr]:32774,[Hv]:32778,[bf]:32779};if(n)Re[Ip]=32775,Re[kp]=32776;else{let Y=e.get("EXT_blend_minmax");Y!==null&&(Re[Ip]=Y.MIN_EXT,Re[kp]=Y.MAX_EXT)}let Se={[Bv]:0,[Nn]:1,[Nv]:768,[Qm]:770,[Uv]:776,[_f]:774,[Gv]:772,[Fc]:769,[mi]:771,[Ov]:775,[jo]:773};function Oe(Y,Ie,Ge,dt,xe,At,_t,Zn){if(Y===Ar){y===!0&&(yt(3042),y=!1);return}if(y===!1&&(Ke(3042),y=!0),Y!==Pr){if(Y!==x||Zn!==E){if((A!==Tr||H!==Tr)&&(r.blendEquation(32774),A=Tr,H=Tr),Zn)switch(Y){case To:r.blendFuncSeparate(1,771,1,771);break;case Dp:r.blendFunc(1,1);break;case zp:r.blendFuncSeparate(0,0,769,771);break;case Fp:r.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case To:r.blendFuncSeparate(770,771,1,771);break;case Dp:r.blendFunc(770,1);break;case zp:r.blendFunc(0,769);break;case Fp:r.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}M=null,f=null,F=null,D=null,x=Y,E=Zn}return}xe=xe||Ie,At=At||Ge,_t=_t||dt,(Ie!==A||xe!==H)&&(r.blendEquationSeparate(Re[Ie],Re[xe]),A=Ie,H=xe),(Ge!==M||dt!==f||At!==F||_t!==D)&&(r.blendFuncSeparate(Se[Ge],Se[dt],Se[At],Se[_t]),M=Ge,f=dt,F=At,D=_t),x=Y,E=null}function et(Y,Ie){Y.side===Cr?yt(2884):Ke(2884);let Ge=Y.side===fi;Ie&&(Ge=!Ge),zt(Ge),Y.blending===To&&Y.transparent===!1?Oe(Ar):Oe(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.premultipliedAlpha),c.setFunc(Y.depthFunc),c.setTest(Y.depthTest),c.setMask(Y.depthWrite),o.setMask(Y.colorWrite);let dt=Y.stencilWrite;u.setTest(dt),dt&&(u.setMask(Y.stencilWriteMask),u.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),u.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Ce(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Ke(32926):yt(32926)}function zt(Y){G!==Y&&(Y?r.frontFace(2304):r.frontFace(2305),G=Y)}function le(Y){Y!==Fv?(Ke(2884),Y!==J&&(Y===Pp?r.cullFace(1029):Y===Iv?r.cullFace(1028):r.cullFace(1032))):yt(2884),J=Y}function ze(Y){Y!==ee&&(W&&r.lineWidth(Y),ee=Y)}function Ce(Y,Ie,Ge){Y?(Ke(32823),(te!==Ie||ne!==Ge)&&(r.polygonOffset(Ie,Ge),te=Ie,ne=Ge)):yt(32823)}function tt(Y){Y?Ke(3089):yt(3089)}function Pe(Y){Y===void 0&&(Y=33984+ie-1),O!==Y&&(r.activeTexture(Y),O=Y)}function k(Y,Ie){O===null&&Pe();let Ge=de[O];Ge===void 0&&(Ge={type:void 0,texture:void 0},de[O]=Ge),(Ge.type!==Y||Ge.texture!==Ie)&&(r.bindTexture(Y,Ie||ke[Y]),Ge.type=Y,Ge.texture=Ie)}function P(){let Y=de[O];Y!==void 0&&Y.type!==void 0&&(r.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function ve(){try{r.compressedTexImage2D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function we(){try{r.texImage2D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ne(){try{r.texImage3D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function nt(Y){ge.equals(Y)===!1&&(r.scissor(Y.x,Y.y,Y.z,Y.w),ge.copy(Y))}function Qt(Y){Me.equals(Y)===!1&&(r.viewport(Y.x,Y.y,Y.z,Y.w),Me.copy(Y))}function Pt(){r.disable(3042),r.disable(2884),r.disable(2929),r.disable(32823),r.disable(3089),r.disable(2960),r.disable(32926),r.blendEquation(32774),r.blendFunc(1,0),r.blendFuncSeparate(1,0,1,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(513),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(519,0,4294967295),r.stencilOp(7680,7680,7680),r.clearStencil(0),r.cullFace(1029),r.frontFace(2305),r.polygonOffset(0,0),r.activeTexture(33984),r.bindFramebuffer(36160,null),n===!0&&(r.bindFramebuffer(36009,null),r.bindFramebuffer(36008,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},O=null,de={},d=null,m={},v=null,y=!1,x=null,A=null,M=null,f=null,H=null,F=null,D=null,E=!1,G=null,J=null,ee=null,te=null,ne=null,ge.set(0,0,r.canvas.width,r.canvas.height),Me.set(0,0,r.canvas.width,r.canvas.height),o.reset(),c.reset(),u.reset()}return{buffers:{color:o,depth:c,stencil:u},enable:Ke,disable:yt,bindFramebuffer:Te,bindXRFramebuffer:he,useProgram:Je,setBlending:Oe,setMaterial:et,setFlipSided:zt,setCullFace:le,setLineWidth:ze,setPolygonOffset:Ce,setScissorTest:tt,activeTexture:Pe,bindTexture:k,unbindTexture:P,compressedTexImage2D:ve,texImage2D:we,texImage3D:Ne,scissor:nt,viewport:Qt,reset:Pt}}function Eb(r,e,t,n,i,s,a){let o=i.isWebGL2,c=i.maxTextures,u=i.maxCubemapSize,h=i.maxTextureSize,d=i.maxSamples,m=new WeakMap,v,y=!1;try{y=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(k,P){return y?new OffscreenCanvas(k,P):document.createElementNS("http://www.w3.org/1999/xhtml","canvas")}function A(k,P,ve,we){let Ne=1;if((k.width>we||k.height>we)&&(Ne=we/Math.max(k.width,k.height)),Ne<1||P===!0)if(typeof HTMLImageElement!="undefined"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&k instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&k instanceof ImageBitmap){let nt=P?ay:Math.floor,Qt=nt(Ne*k.width),Pt=nt(Ne*k.height);v===void 0&&(v=x(Qt,Pt));let Y=ve?x(Qt,Pt):v;return Y.width=Qt,Y.height=Pt,Y.getContext("2d").drawImage(k,0,0,Qt,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+Qt+"x"+Pt+")."),Y}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),k;return k}function M(k){return $p(k.width)&&$p(k.height)}function f(k){return o?!1:k.wrapS!==Vi||k.wrapT!==Vi||k.minFilter!==ai&&k.minFilter!==Bn}function H(k,P){return k.generateMipmaps&&P&&k.minFilter!==ai&&k.minFilter!==Bn}function F(k,P,ve,we){r.generateMipmap(k);let Ne=n.get(P);Ne.__maxMipLevel=Math.log2(Math.max(ve,we))}function D(k,P,ve){if(o===!1)return P;if(k!==null){if(r[k]!==void 0)return r[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let we=P;return P===6403&&(ve===5126&&(we=33326),ve===5131&&(we=33325),ve===5121&&(we=33321)),P===6407&&(ve===5126&&(we=34837),ve===5131&&(we=34843),ve===5121&&(we=32849)),P===6408&&(ve===5126&&(we=34836),ve===5131&&(we=34842),ve===5121&&(we=32856)),(we===33325||we===33326||we===34842||we===34836)&&e.get("EXT_color_buffer_float"),we}function E(k){return k===ai||k===Np||k===Gp?9728:9729}function G(k){let P=k.target;P.removeEventListener("dispose",G),ee(P),P.isVideoTexture&&m.delete(P),a.memory.textures--}function J(k){let P=k.target;P.removeEventListener("dispose",J),te(P),a.memory.textures--}function ee(k){let P=n.get(k);P.__webglInit!==void 0&&(r.deleteTexture(P.__webglTexture),n.remove(k))}function te(k){let P=k.texture,ve=n.get(k),we=n.get(P);if(k){if(we.__webglTexture!==void 0&&r.deleteTexture(we.__webglTexture),k.depthTexture&&k.depthTexture.dispose(),k.isWebGLCubeRenderTarget)for(let Ne=0;Ne<6;Ne++)r.deleteFramebuffer(ve.__webglFramebuffer[Ne]),ve.__webglDepthbuffer&&r.deleteRenderbuffer(ve.__webglDepthbuffer[Ne]);else r.deleteFramebuffer(ve.__webglFramebuffer),ve.__webglDepthbuffer&&r.deleteRenderbuffer(ve.__webglDepthbuffer),ve.__webglMultisampledFramebuffer&&r.deleteFramebuffer(ve.__webglMultisampledFramebuffer),ve.__webglColorRenderbuffer&&r.deleteRenderbuffer(ve.__webglColorRenderbuffer),ve.__webglDepthRenderbuffer&&r.deleteRenderbuffer(ve.__webglDepthRenderbuffer);n.remove(P),n.remove(k)}}let ne=0;function ie(){ne=0}function W(){let k=ne;return k>=c&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+c),ne+=1,k}function Z(k,P){let ve=n.get(k);if(k.isVideoTexture&&le(k),k.version>0&&ve.__version!==k.version){let we=k.image;if(we===void 0)console.warn("THREE.WebGLRenderer: Texture marked for update but image is undefined");else if(we.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ke(ve,k,P);return}}t.activeTexture(33984+P),t.bindTexture(3553,ve.__webglTexture)}function j(k,P){let ve=n.get(k);if(k.version>0&&ve.__version!==k.version){Ke(ve,k,P);return}t.activeTexture(33984+P),t.bindTexture(35866,ve.__webglTexture)}function O(k,P){let ve=n.get(k);if(k.version>0&&ve.__version!==k.version){Ke(ve,k,P);return}t.activeTexture(33984+P),t.bindTexture(32879,ve.__webglTexture)}function de(k,P){let ve=n.get(k);if(k.version>0&&ve.__version!==k.version){yt(ve,k,P);return}t.activeTexture(33984+P),t.bindTexture(34067,ve.__webglTexture)}let ge={[lh]:10497,[Vi]:33071,[ch]:33648},Me={[ai]:9728,[Np]:9984,[Gp]:9986,[Bn]:9729,[ix]:9985,[Rf]:9987};function ae(k,P,ve){if(ve?(r.texParameteri(k,10242,ge[P.wrapS]),r.texParameteri(k,10243,ge[P.wrapT]),(k===32879||k===35866)&&r.texParameteri(k,32882,ge[P.wrapR]),r.texParameteri(k,10240,Me[P.magFilter]),r.texParameteri(k,10241,Me[P.minFilter])):(r.texParameteri(k,10242,33071),r.texParameteri(k,10243,33071),(k===32879||k===35866)&&r.texParameteri(k,32882,33071),(P.wrapS!==Vi||P.wrapT!==Vi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(k,10240,E(P.magFilter)),r.texParameteri(k,10241,E(P.minFilter)),P.minFilter!==ai&&P.minFilter!==Bn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){let we=e.get("EXT_texture_filter_anisotropic");if(P.type===gr&&e.has("OES_texture_float_linear")===!1||o===!1&&P.type===tc&&e.has("OES_texture_half_float_linear")===!1)return;(P.anisotropy>1||n.get(P).__currentAnisotropy)&&(r.texParameterf(k,we.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,i.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy)}}function ke(k,P){k.__webglInit===void 0&&(k.__webglInit=!0,P.addEventListener("dispose",G),k.__webglTexture=r.createTexture(),a.memory.textures++)}function Ke(k,P,ve){let we=3553;P.isDataTexture2DArray&&(we=35866),P.isDataTexture3D&&(we=32879),ke(k,P),t.activeTexture(33984+ve),t.bindTexture(we,k.__webglTexture),r.pixelStorei(37440,P.flipY),r.pixelStorei(37441,P.premultiplyAlpha),r.pixelStorei(3317,P.unpackAlignment),r.pixelStorei(37443,0);let Ne=f(P)&&M(P.image)===!1,nt=A(P.image,Ne,!1,h),Qt=M(nt)||o,Pt=s.convert(P.format),Y=s.convert(P.type),Ie=D(P.internalFormat,Pt,Y);ae(we,P,Qt);let Ge,dt=P.mipmaps;if(P.isDepthTexture)Ie=6402,o?P.type===gr?Ie=36012:P.type===$l?Ie=33190:P.type===Ro?Ie=35056:Ie=33189:P.type===gr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),P.format===Ra&&Ie===6402&&P.type!==ec&&P.type!==$l&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),P.type=ec,Y=s.convert(P.type)),P.format===zo&&Ie===6402&&(Ie=34041,P.type!==Ro&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),P.type=Ro,Y=s.convert(P.type))),t.texImage2D(3553,0,Ie,nt.width,nt.height,0,Pt,Y,null);else if(P.isDataTexture)if(dt.length>0&&Qt){for(let xe=0,At=dt.length;xe<At;xe++)Ge=dt[xe],t.texImage2D(3553,xe,Ie,Ge.width,Ge.height,0,Pt,Y,Ge.data);P.generateMipmaps=!1,k.__maxMipLevel=dt.length-1}else t.texImage2D(3553,0,Ie,nt.width,nt.height,0,Pt,Y,nt.data),k.__maxMipLevel=0;else if(P.isCompressedTexture){for(let xe=0,At=dt.length;xe<At;xe++)Ge=dt[xe],P.format!==Jn&&P.format!==Ps?Pt!==null?t.compressedTexImage2D(3553,xe,Ie,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):t.texImage2D(3553,xe,Ie,Ge.width,Ge.height,0,Pt,Y,Ge.data);k.__maxMipLevel=dt.length-1}else if(P.isDataTexture2DArray)t.texImage3D(35866,0,Ie,nt.width,nt.height,nt.depth,0,Pt,Y,nt.data),k.__maxMipLevel=0;else if(P.isDataTexture3D)t.texImage3D(32879,0,Ie,nt.width,nt.height,nt.depth,0,Pt,Y,nt.data),k.__maxMipLevel=0;else if(dt.length>0&&Qt){for(let xe=0,At=dt.length;xe<At;xe++)Ge=dt[xe],t.texImage2D(3553,xe,Ie,Pt,Y,Ge);P.generateMipmaps=!1,k.__maxMipLevel=dt.length-1}else t.texImage2D(3553,0,Ie,Pt,Y,nt),k.__maxMipLevel=0;H(P,Qt)&&F(we,P,nt.width,nt.height),k.__version=P.version,P.onUpdate&&P.onUpdate(P)}function yt(k,P,ve){if(P.image.length!==6)return;ke(k,P),t.activeTexture(33984+ve),t.bindTexture(34067,k.__webglTexture),r.pixelStorei(37440,P.flipY),r.pixelStorei(37441,P.premultiplyAlpha),r.pixelStorei(3317,P.unpackAlignment),r.pixelStorei(37443,0);let we=P&&(P.isCompressedTexture||P.image[0].isCompressedTexture),Ne=P.image[0]&&P.image[0].isDataTexture,nt=[];for(let xe=0;xe<6;xe++)!we&&!Ne?nt[xe]=A(P.image[xe],!1,!0,u):nt[xe]=Ne?P.image[xe].image:P.image[xe];let Qt=nt[0],Pt=M(Qt)||o,Y=s.convert(P.format),Ie=s.convert(P.type),Ge=D(P.internalFormat,Y,Ie);ae(34067,P,Pt);let dt;if(we){for(let xe=0;xe<6;xe++){dt=nt[xe].mipmaps;for(let At=0;At<dt.length;At++){let _t=dt[At];P.format!==Jn&&P.format!==Ps?Y!==null?t.compressedTexImage2D(34069+xe,At,Ge,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):t.texImage2D(34069+xe,At,Ge,_t.width,_t.height,0,Y,Ie,_t.data)}}k.__maxMipLevel=dt.length-1}else{dt=P.mipmaps;for(let xe=0;xe<6;xe++)if(Ne){t.texImage2D(34069+xe,0,Ge,nt[xe].width,nt[xe].height,0,Y,Ie,nt[xe].data);for(let At=0;At<dt.length;At++){let Zn=dt[At].image[xe].image;t.texImage2D(34069+xe,At+1,Ge,Zn.width,Zn.height,0,Y,Ie,Zn.data)}}else{t.texImage2D(34069+xe,0,Ge,Y,Ie,nt[xe]);for(let At=0;At<dt.length;At++){let _t=dt[At];t.texImage2D(34069+xe,At+1,Ge,Y,Ie,_t.image[xe])}}k.__maxMipLevel=dt.length}H(P,Pt)&&F(34067,P,Qt.width,Qt.height),k.__version=P.version,P.onUpdate&&P.onUpdate(P)}function he(k,P,ve,we){let Ne=P.texture,nt=s.convert(Ne.format),Qt=s.convert(Ne.type),Pt=D(Ne.internalFormat,nt,Qt);we===32879||we===35866?t.texImage3D(we,0,Pt,P.width,P.height,P.depth,0,nt,Qt,null):t.texImage2D(we,0,Pt,P.width,P.height,0,nt,Qt,null),t.bindFramebuffer(36160,k),r.framebufferTexture2D(36160,ve,we,n.get(Ne).__webglTexture,0),t.bindFramebuffer(36160,null)}function Te(k,P,ve){if(r.bindRenderbuffer(36161,k),P.depthBuffer&&!P.stencilBuffer){let we=33189;if(ve){let Ne=P.depthTexture;Ne&&Ne.isDepthTexture&&(Ne.type===gr?we=36012:Ne.type===$l&&(we=33190));let nt=zt(P);r.renderbufferStorageMultisample(36161,nt,we,P.width,P.height)}else r.renderbufferStorage(36161,we,P.width,P.height);r.framebufferRenderbuffer(36160,36096,36161,k)}else if(P.depthBuffer&&P.stencilBuffer){if(ve){let we=zt(P);r.renderbufferStorageMultisample(36161,we,35056,P.width,P.height)}else r.renderbufferStorage(36161,34041,P.width,P.height);r.framebufferRenderbuffer(36160,33306,36161,k)}else{let we=P.texture,Ne=s.convert(we.format),nt=s.convert(we.type),Qt=D(we.internalFormat,Ne,nt);if(ve){let Pt=zt(P);r.renderbufferStorageMultisample(36161,Pt,Qt,P.width,P.height)}else r.renderbufferStorage(36161,Qt,P.width,P.height)}r.bindRenderbuffer(36161,null)}function Je(k,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,k),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(P.depthTexture).__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),Z(P.depthTexture,0);let we=n.get(P.depthTexture).__webglTexture;if(P.depthTexture.format===Ra)r.framebufferTexture2D(36160,36096,3553,we,0);else if(P.depthTexture.format===zo)r.framebufferTexture2D(36160,33306,3553,we,0);else throw new Error("Unknown depthTexture format")}function Re(k){let P=n.get(k),ve=k.isWebGLCubeRenderTarget===!0;if(k.depthTexture){if(ve)throw new Error("target.depthTexture not supported in Cube render targets");Je(P.__webglFramebuffer,k)}else if(ve){P.__webglDepthbuffer=[];for(let we=0;we<6;we++)t.bindFramebuffer(36160,P.__webglFramebuffer[we]),P.__webglDepthbuffer[we]=r.createRenderbuffer(),Te(P.__webglDepthbuffer[we],k,!1)}else t.bindFramebuffer(36160,P.__webglFramebuffer),P.__webglDepthbuffer=r.createRenderbuffer(),Te(P.__webglDepthbuffer,k,!1);t.bindFramebuffer(36160,null)}function Se(k){let P=k.texture,ve=n.get(k),we=n.get(P);k.addEventListener("dispose",J),we.__webglTexture=r.createTexture(),we.__version=P.version,a.memory.textures++;let Ne=k.isWebGLCubeRenderTarget===!0,nt=k.isWebGLMultisampleRenderTarget===!0,Qt=P.isDataTexture3D||P.isDataTexture2DArray,Pt=M(k)||o;if(o&&P.format===Ps&&(P.type===gr||P.type===tc)&&(P.format=Jn,console.warn("THREE.WebGLRenderer: Rendering to textures with RGB format is not supported. Using RGBA format instead.")),Ne){ve.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)ve.__webglFramebuffer[Y]=r.createFramebuffer()}else if(ve.__webglFramebuffer=r.createFramebuffer(),nt)if(o){ve.__webglMultisampledFramebuffer=r.createFramebuffer(),ve.__webglColorRenderbuffer=r.createRenderbuffer(),r.bindRenderbuffer(36161,ve.__webglColorRenderbuffer);let Y=s.convert(P.format),Ie=s.convert(P.type),Ge=D(P.internalFormat,Y,Ie),dt=zt(k);r.renderbufferStorageMultisample(36161,dt,Ge,k.width,k.height),t.bindFramebuffer(36160,ve.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(36160,36064,36161,ve.__webglColorRenderbuffer),r.bindRenderbuffer(36161,null),k.depthBuffer&&(ve.__webglDepthRenderbuffer=r.createRenderbuffer(),Te(ve.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(36160,null)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");if(Ne){t.bindTexture(34067,we.__webglTexture),ae(34067,P,Pt);for(let Y=0;Y<6;Y++)he(ve.__webglFramebuffer[Y],k,36064,34069+Y);H(P,Pt)&&F(34067,P,k.width,k.height),t.bindTexture(34067,null)}else{let Y=3553;Qt&&(o?Y=P.isDataTexture3D?32879:35866:console.warn("THREE.DataTexture3D and THREE.DataTexture2DArray only supported with WebGL2.")),t.bindTexture(Y,we.__webglTexture),ae(Y,P,Pt),he(ve.__webglFramebuffer,k,36064,Y),H(P,Pt)&&F(3553,P,k.width,k.height),t.bindTexture(3553,null)}k.depthBuffer&&Re(k)}function Oe(k){let P=k.texture,ve=M(k)||o;if(H(P,ve)){let we=k.isWebGLCubeRenderTarget?34067:3553,Ne=n.get(P).__webglTexture;t.bindTexture(we,Ne),F(we,P,k.width,k.height),t.bindTexture(we,null)}}function et(k){if(k.isWebGLMultisampleRenderTarget)if(o){let P=k.width,ve=k.height,we=16384;k.depthBuffer&&(we|=256),k.stencilBuffer&&(we|=1024);let Ne=n.get(k);t.bindFramebuffer(36008,Ne.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,Ne.__webglFramebuffer),r.blitFramebuffer(0,0,P,ve,0,0,P,ve,we,9728),t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,Ne.__webglMultisampledFramebuffer)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.")}function zt(k){return o&&k.isWebGLMultisampleRenderTarget?Math.min(d,k.samples):0}function le(k){let P=a.render.frame;m.get(k)!==P&&(m.set(k,P),k.update())}let ze=!1,Ce=!1;function tt(k,P){k&&k.isWebGLRenderTarget&&(ze===!1&&(console.warn("THREE.WebGLTextures.safeSetTexture2D: don't use render targets as textures. Use their .texture property instead."),ze=!0),k=k.texture),Z(k,P)}function Pe(k,P){k&&k.isWebGLCubeRenderTarget&&(Ce===!1&&(console.warn("THREE.WebGLTextures.safeSetTextureCube: don't use cube render targets as textures. Use their .texture property instead."),Ce=!0),k=k.texture),de(k,P)}this.allocateTextureUnit=W,this.resetTextureUnits=ie,this.setTexture2D=Z,this.setTexture2DArray=j,this.setTexture3D=O,this.setTextureCube=de,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=et,this.safeSetTexture2D=tt,this.safeSetTextureCube=Pe}function Sb(r,e,t){let n=t.isWebGL2;function i(s){let a;if(s===Yr)return 5121;if(s===ox)return 32819;if(s===lx)return 32820;if(s===cx)return 33635;if(s===rx)return 5120;if(s===sx)return 5122;if(s===ec)return 5123;if(s===ax)return 5124;if(s===$l)return 5125;if(s===gr)return 5126;if(s===tc)return n?5131:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===ux)return 6406;if(s===Ps)return 6407;if(s===Jn)return 6408;if(s===hx)return 6409;if(s===fx)return 6410;if(s===Ra)return 6402;if(s===zo)return 34041;if(s===dx)return 6403;if(s===px)return 36244;if(s===mx)return 33319;if(s===gx)return 33320;if(s===vx)return 36248;if(s===xx)return 36249;if(s===Op||s===Up||s===Vp||s===Wp)if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===Op)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Up)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Vp)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Wp)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===qp||s===Xp||s===Yp||s===Zp)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===qp)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Xp)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Yp)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Zp)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===yx)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if((s===jp||s===Jp)&&(a=e.get("WEBGL_compressed_texture_etc"),a!==null)){if(s===jp)return a.COMPRESSED_RGB8_ETC2;if(s===Jp)return a.COMPRESSED_RGBA8_ETC2_EAC}if(s===wx||s===Mx||s===bx||s===_x||s===Ex||s===Sx||s===Tx||s===Ax||s===Rx||s===Lx||s===Cx||s===Px||s===Dx||s===zx||s===Ix||s===kx||s===Hx||s===Bx||s===Nx||s===Gx||s===Ox||s===Ux||s===Vx||s===Wx||s===qx||s===Xx||s===Yx||s===Zx)return a=e.get("WEBGL_compressed_texture_astc"),a!==null?s:null;if(s===Fx)return a=e.get("EXT_texture_compression_bptc"),a!==null?s:null;if(s===Ro)return n?34042:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null)}return{convert:i}}var pc=class extends di{constructor(e=[]){super(),this.cameras=e}};pc.prototype.isArrayCamera=!0;var Or=class extends Tn{constructor(){super(),this.type="Group"}};Or.prototype.isGroup=!0;var Tb={type:"move"},Lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Or,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Or,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Or,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred")if(o!==null&&(i=t.getPose(e.targetRaySpace,n),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tb))),u&&e.hand){a=!0;for(let x of e.hand.values()){let A=t.getJointPose(x,n);if(u.joints[x.jointName]===void 0){let f=new Or;f.matrixAutoUpdate=!1,f.visible=!1,u.joints[x.jointName]=f,u.add(f)}let M=u.joints[x.jointName];A!==null&&(M.matrix.fromArray(A.transform.matrix),M.matrix.decompose(M.position,M.rotation,M.scale),M.jointRadius=A.radius),M.visible=A!==null}let h=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],m=h.position.distanceTo(d.position),v=.02,y=.005;u.inputState.pinching&&m>v+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&m<=v-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=a!==null),this}},ph=class extends Vr{constructor(e,t){super();let n=this,i=e.state,s=null,a=1,o=null,c="local-floor",u=null,h=[],d=new Map,m=new di;m.layers.enable(1),m.viewport=new Bt;let v=new di;v.layers.enable(2),v.viewport=new Bt;let y=[m,v],x=new pc;x.layers.enable(1),x.layers.enable(2);let A=null,M=null;this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let W=h[ie];return W===void 0&&(W=new Lo,h[ie]=W),W.getTargetRaySpace()},this.getControllerGrip=function(ie){let W=h[ie];return W===void 0&&(W=new Lo,h[ie]=W),W.getGripSpace()},this.getHand=function(ie){let W=h[ie];return W===void 0&&(W=new Lo,h[ie]=W),W.getHandSpace()};function f(ie){let W=d.get(ie.inputSource);W&&W.dispatchEvent({type:ie.type,data:ie.inputSource})}function H(){d.forEach(function(ie,W){ie.disconnect(W)}),d.clear(),A=null,M=null,i.bindXRFramebuffer(null),e.setRenderTarget(e.getRenderTarget()),ne.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){a=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){c=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){s.addEventListener("select",f),s.addEventListener("selectstart",f),s.addEventListener("selectend",f),s.addEventListener("squeeze",f),s.addEventListener("squeezestart",f),s.addEventListener("squeezeend",f),s.addEventListener("end",H),s.addEventListener("inputsourceschange",F);let W=t.getContextAttributes();W.xrCompatible!==!0&&await t.makeXRCompatible();let Z={antialias:W.antialias,alpha:W.alpha,depth:W.depth,stencil:W.stencil,framebufferScaleFactor:a},j=new XRWebGLLayer(s,t,Z);s.updateRenderState({baseLayer:j}),o=await s.requestReferenceSpace(c),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function F(ie){let W=s.inputSources;for(let Z=0;Z<h.length;Z++)d.set(W[Z],h[Z]);for(let Z=0;Z<ie.removed.length;Z++){let j=ie.removed[Z],O=d.get(j);O&&(O.dispatchEvent({type:"disconnected",data:j}),d.delete(j))}for(let Z=0;Z<ie.added.length;Z++){let j=ie.added[Z],O=d.get(j);O&&O.dispatchEvent({type:"connected",data:j})}}let D=new C,E=new C;function G(ie,W,Z){D.setFromMatrixPosition(W.matrixWorld),E.setFromMatrixPosition(Z.matrixWorld);let j=D.distanceTo(E),O=W.projectionMatrix.elements,de=Z.projectionMatrix.elements,ge=O[14]/(O[10]-1),Me=O[14]/(O[10]+1),ae=(O[9]+1)/O[5],ke=(O[9]-1)/O[5],Ke=(O[8]-1)/O[0],yt=(de[8]+1)/de[0],he=ge*Ke,Te=ge*yt,Je=j/(-Ke+yt),Re=Je*-Ke;W.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(Re),ie.translateZ(Je),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert();let Se=ge+Je,Oe=Me+Je,et=he-Re,zt=Te+(j-Re),le=ae*Me/Oe*Se,ze=ke*Me/Oe*Se;ie.projectionMatrix.makePerspective(et,zt,le,ze,Se,Oe)}function J(ie,W){W===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(W.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.getCamera=function(ie){x.near=v.near=m.near=ie.near,x.far=v.far=m.far=ie.far,(A!==x.near||M!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),A=x.near,M=x.far);let W=ie.parent,Z=x.cameras;J(x,W);for(let O=0;O<Z.length;O++)J(Z[O],W);ie.matrixWorld.copy(x.matrixWorld),ie.matrix.copy(x.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale);let j=ie.children;for(let O=0,de=j.length;O<de;O++)j[O].updateMatrixWorld(!0);return Z.length===2?G(x,m,v):x.projectionMatrix.copy(m.projectionMatrix),x};let ee=null;function te(ie,W){if(u=W.getViewerPose(o),u!==null){let j=u.views,O=s.renderState.baseLayer;i.bindXRFramebuffer(O.framebuffer);let de=!1;j.length!==x.cameras.length&&(x.cameras.length=0,de=!0);for(let ge=0;ge<j.length;ge++){let Me=j[ge],ae=O.getViewport(Me),ke=y[ge];ke.matrix.fromArray(Me.transform.matrix),ke.projectionMatrix.fromArray(Me.projectionMatrix),ke.viewport.set(ae.x,ae.y,ae.width,ae.height),ge===0&&x.matrix.copy(ke.matrix),de===!0&&x.cameras.push(ke)}}let Z=s.inputSources;for(let j=0;j<h.length;j++){let O=h[j],de=Z[j];O.update(de,W,o)}ee&&ee(ie,W)}let ne=new c0;ne.setAnimationLoop(te),this.setAnimationLoop=function(ie){ee=ie},this.dispose=function(){}}};function Ab(r){function e(M,f){M.fogColor.value.copy(f.color),f.isFog?(M.fogNear.value=f.near,M.fogFar.value=f.far):f.isFogExp2&&(M.fogDensity.value=f.density)}function t(M,f,H,F){f.isMeshBasicMaterial?n(M,f):f.isMeshLambertMaterial?(n(M,f),c(M,f)):f.isMeshToonMaterial?(n(M,f),h(M,f)):f.isMeshPhongMaterial?(n(M,f),u(M,f)):f.isMeshStandardMaterial?(n(M,f),f.isMeshPhysicalMaterial?m(M,f):d(M,f)):f.isMeshMatcapMaterial?(n(M,f),v(M,f)):f.isMeshDepthMaterial?(n(M,f),y(M,f)):f.isMeshDistanceMaterial?(n(M,f),x(M,f)):f.isMeshNormalMaterial?(n(M,f),A(M,f)):f.isLineBasicMaterial?(i(M,f),f.isLineDashedMaterial&&s(M,f)):f.isPointsMaterial?a(M,f,H,F):f.isSpriteMaterial?o(M,f):f.isShadowMaterial?(M.color.value.copy(f.color),M.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(M,f){M.opacity.value=f.opacity,f.color&&M.diffuse.value.copy(f.color),f.emissive&&M.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(M.map.value=f.map),f.alphaMap&&(M.alphaMap.value=f.alphaMap),f.specularMap&&(M.specularMap.value=f.specularMap);let H=r.get(f).envMap;if(H){M.envMap.value=H,M.flipEnvMap.value=H.isCubeTexture&&H._needsFlipEnvMap?-1:1,M.reflectivity.value=f.reflectivity,M.refractionRatio.value=f.refractionRatio;let E=r.get(H).__maxMipLevel;E!==void 0&&(M.maxMipLevel.value=E)}f.lightMap&&(M.lightMap.value=f.lightMap,M.lightMapIntensity.value=f.lightMapIntensity),f.aoMap&&(M.aoMap.value=f.aoMap,M.aoMapIntensity.value=f.aoMapIntensity);let F;f.map?F=f.map:f.specularMap?F=f.specularMap:f.displacementMap?F=f.displacementMap:f.normalMap?F=f.normalMap:f.bumpMap?F=f.bumpMap:f.roughnessMap?F=f.roughnessMap:f.metalnessMap?F=f.metalnessMap:f.alphaMap?F=f.alphaMap:f.emissiveMap?F=f.emissiveMap:f.clearcoatMap?F=f.clearcoatMap:f.clearcoatNormalMap?F=f.clearcoatNormalMap:f.clearcoatRoughnessMap&&(F=f.clearcoatRoughnessMap),F!==void 0&&(F.isWebGLRenderTarget&&(F=F.texture),F.matrixAutoUpdate===!0&&F.updateMatrix(),M.uvTransform.value.copy(F.matrix));let D;f.aoMap?D=f.aoMap:f.lightMap&&(D=f.lightMap),D!==void 0&&(D.isWebGLRenderTarget&&(D=D.texture),D.matrixAutoUpdate===!0&&D.updateMatrix(),M.uv2Transform.value.copy(D.matrix))}function i(M,f){M.diffuse.value.copy(f.color),M.opacity.value=f.opacity}function s(M,f){M.dashSize.value=f.dashSize,M.totalSize.value=f.dashSize+f.gapSize,M.scale.value=f.scale}function a(M,f,H,F){M.diffuse.value.copy(f.color),M.opacity.value=f.opacity,M.size.value=f.size*H,M.scale.value=F*.5,f.map&&(M.map.value=f.map),f.alphaMap&&(M.alphaMap.value=f.alphaMap);let D;f.map?D=f.map:f.alphaMap&&(D=f.alphaMap),D!==void 0&&(D.matrixAutoUpdate===!0&&D.updateMatrix(),M.uvTransform.value.copy(D.matrix))}function o(M,f){M.diffuse.value.copy(f.color),M.opacity.value=f.opacity,M.rotation.value=f.rotation,f.map&&(M.map.value=f.map),f.alphaMap&&(M.alphaMap.value=f.alphaMap);let H;f.map?H=f.map:f.alphaMap&&(H=f.alphaMap),H!==void 0&&(H.matrixAutoUpdate===!0&&H.updateMatrix(),M.uvTransform.value.copy(H.matrix))}function c(M,f){f.emissiveMap&&(M.emissiveMap.value=f.emissiveMap)}function u(M,f){M.specular.value.copy(f.specular),M.shininess.value=Math.max(f.shininess,1e-4),f.emissiveMap&&(M.emissiveMap.value=f.emissiveMap),f.bumpMap&&(M.bumpMap.value=f.bumpMap,M.bumpScale.value=f.bumpScale,f.side===fi&&(M.bumpScale.value*=-1)),f.normalMap&&(M.normalMap.value=f.normalMap,M.normalScale.value.copy(f.normalScale),f.side===fi&&M.normalScale.value.negate()),f.displacementMap&&(M.displacementMap.value=f.displacementMap,M.displacementScale.value=f.displacementScale,M.displacementBias.value=f.displacementBias)}function h(M,f){f.gradientMap&&(M.gradientMap.value=f.gradientMap),f.emissiveMap&&(M.emissiveMap.value=f.emissiveMap),f.bumpMap&&(M.bumpMap.value=f.bumpMap,M.bumpScale.value=f.bumpScale,f.side===fi&&(M.bumpScale.value*=-1)),f.normalMap&&(M.normalMap.value=f.normalMap,M.normalScale.value.copy(f.normalScale),f.side===fi&&M.normalScale.value.negate()),f.displacementMap&&(M.displacementMap.value=f.displacementMap,M.displacementScale.value=f.displacementScale,M.displacementBias.value=f.displacementBias)}function d(M,f){M.roughness.value=f.roughness,M.metalness.value=f.metalness,f.roughnessMap&&(M.roughnessMap.value=f.roughnessMap),f.metalnessMap&&(M.metalnessMap.value=f.metalnessMap),f.emissiveMap&&(M.emissiveMap.value=f.emissiveMap),f.bumpMap&&(M.bumpMap.value=f.bumpMap,M.bumpScale.value=f.bumpScale,f.side===fi&&(M.bumpScale.value*=-1)),f.normalMap&&(M.normalMap.value=f.normalMap,M.normalScale.value.copy(f.normalScale),f.side===fi&&M.normalScale.value.negate()),f.displacementMap&&(M.displacementMap.value=f.displacementMap,M.displacementScale.value=f.displacementScale,M.displacementBias.value=f.displacementBias),r.get(f).envMap&&(M.envMapIntensity.value=f.envMapIntensity)}function m(M,f){d(M,f),M.reflectivity.value=f.reflectivity,M.clearcoat.value=f.clearcoat,M.clearcoatRoughness.value=f.clearcoatRoughness,f.sheen&&M.sheen.value.copy(f.sheen),f.clearcoatMap&&(M.clearcoatMap.value=f.clearcoatMap),f.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap),f.clearcoatNormalMap&&(M.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),M.clearcoatNormalMap.value=f.clearcoatNormalMap,f.side===fi&&M.clearcoatNormalScale.value.negate()),M.transmission.value=f.transmission,f.transmissionMap&&(M.transmissionMap.value=f.transmissionMap)}function v(M,f){f.matcap&&(M.matcap.value=f.matcap),f.bumpMap&&(M.bumpMap.value=f.bumpMap,M.bumpScale.value=f.bumpScale,f.side===fi&&(M.bumpScale.value*=-1)),f.normalMap&&(M.normalMap.value=f.normalMap,M.normalScale.value.copy(f.normalScale),f.side===fi&&M.normalScale.value.negate()),f.displacementMap&&(M.displacementMap.value=f.displacementMap,M.displacementScale.value=f.displacementScale,M.displacementBias.value=f.displacementBias)}function y(M,f){f.displacementMap&&(M.displacementMap.value=f.displacementMap,M.displacementScale.value=f.displacementScale,M.displacementBias.value=f.displacementBias)}function x(M,f){f.displacementMap&&(M.displacementMap.value=f.displacementMap,M.displacementScale.value=f.displacementScale,M.displacementBias.value=f.displacementBias),M.referencePosition.value.copy(f.referencePosition),M.nearDistance.value=f.nearDistance,M.farDistance.value=f.farDistance}function A(M,f){f.bumpMap&&(M.bumpMap.value=f.bumpMap,M.bumpScale.value=f.bumpScale,f.side===fi&&(M.bumpScale.value*=-1)),f.normalMap&&(M.normalMap.value=f.normalMap,M.normalScale.value.copy(f.normalScale),f.side===fi&&M.normalScale.value.negate()),f.displacementMap&&(M.displacementMap.value=f.displacementMap,M.displacementScale.value=f.displacementScale,M.displacementBias.value=f.displacementBias)}return{refreshFogUniforms:e,refreshMaterialUniforms:t}}function Rb(){let r=document.createElementNS("http://www.w3.org/1999/xhtml","canvas");return r.style.display="block",r}function Rn(r){r=r||{};let e=r.canvas!==void 0?r.canvas:Rb(),t=r.context!==void 0?r.context:null,n=r.alpha!==void 0?r.alpha:!1,i=r.depth!==void 0?r.depth:!0,s=r.stencil!==void 0?r.stencil:!0,a=r.antialias!==void 0?r.antialias:!1,o=r.premultipliedAlpha!==void 0?r.premultipliedAlpha:!0,c=r.preserveDrawingBuffer!==void 0?r.preserveDrawingBuffer:!1,u=r.powerPreference!==void 0?r.powerPreference:"default",h=r.failIfMajorPerformanceCaveat!==void 0?r.failIfMajorPerformanceCaveat:!1,d=null,m=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.gammaFactor=2,this.outputEncoding=Va,this.physicallyCorrectLights=!1,this.toneMapping=Ao,this.toneMappingExposure=1;let x=this,A=!1,M=0,f=0,H=null,F=-1,D=null,E=new Bt,G=new Bt,J=null,ee=e.width,te=e.height,ne=1,ie=null,W=null,Z=new Bt(0,0,ee,te),j=new Bt(0,0,ee,te),O=!1,de=new Pa,ge=!1,Me=!1,ae=new st,ke=new C,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function yt(){return H===null?ne:1}let he=t;function Te(L,oe){for(let $=0;$<L.length;$++){let fe=L[$],He=e.getContext(fe,oe);if(He!==null)return He}return null}try{let L={alpha:n,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if(e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",_t,!1),he===null){let oe=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&oe.shift(),he=Te(oe,L),he===null)throw Te(oe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}he.getShaderPrecisionFormat===void 0&&(he.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Je,Re,Se,Oe,et,zt,le,ze,Ce,tt,Pe,k,P,ve,we,Ne,nt,Qt,Pt,Y,Ie,Ge;function dt(){Je=new Kw(he),Re=new Zw(he,Je,r),Je.init(Re),Ie=new Sb(he,Je,Re),Se=new _b(he,Je,Re),Oe=new eM(he),et=new hb,zt=new Eb(he,Je,Se,et,Re,Ie,Oe),le=new Jw(x),ze=new _y(he,Re),Ge=new Xw(he,Je,ze,Re),Ce=new $w(he,ze,Oe,Ge),tt=new rM(he,Ce,ze,Oe),Qt=new iM(he),we=new jw(et),Pe=new ub(x,le,Je,Re,Ge,we),k=new Ab(et),P=new pb(et),ve=new wb(Je,Re),nt=new qw(x,le,Se,tt,o),Ne=new v0(x,tt,Re),Pt=new Yw(he,Je,Oe,Re),Y=new Qw(he,Je,Oe,Re),Oe.programs=Pe.programs,x.capabilities=Re,x.extensions=Je,x.properties=et,x.renderLists=P,x.shadowMap=Ne,x.state=Se,x.info=Oe}dt();let xe=new ph(x,he);this.xr=xe,this.getContext=function(){return he},this.getContextAttributes=function(){return he.getContextAttributes()},this.forceContextLoss=function(){let L=Je.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Je.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(L){L!==void 0&&(ne=L,this.setSize(ee,te,!1))},this.getSize=function(L){return L===void 0&&(console.warn("WebGLRenderer: .getsize() now requires a Vector2 as an argument"),L=new be),L.set(ee,te)},this.setSize=function(L,oe,$){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ee=L,te=oe,e.width=Math.floor(L*ne),e.height=Math.floor(oe*ne),$!==!1&&(e.style.width=L+"px",e.style.height=oe+"px"),this.setViewport(0,0,L,oe)},this.getDrawingBufferSize=function(L){return L===void 0&&(console.warn("WebGLRenderer: .getdrawingBufferSize() now requires a Vector2 as an argument"),L=new be),L.set(ee*ne,te*ne).floor()},this.setDrawingBufferSize=function(L,oe,$){ee=L,te=oe,ne=$,e.width=Math.floor(L*$),e.height=Math.floor(oe*$),this.setViewport(0,0,L,oe)},this.getCurrentViewport=function(L){return L===void 0&&(console.warn("WebGLRenderer: .getCurrentViewport() now requires a Vector4 as an argument"),L=new Bt),L.copy(E)},this.getViewport=function(L){return L.copy(Z)},this.setViewport=function(L,oe,$,fe){L.isVector4?Z.set(L.x,L.y,L.z,L.w):Z.set(L,oe,$,fe),Se.viewport(E.copy(Z).multiplyScalar(ne).floor())},this.getScissor=function(L){return L.copy(j)},this.setScissor=function(L,oe,$,fe){L.isVector4?j.set(L.x,L.y,L.z,L.w):j.set(L,oe,$,fe),Se.scissor(G.copy(j).multiplyScalar(ne).floor())},this.getScissorTest=function(){return O},this.setScissorTest=function(L){Se.setScissorTest(O=L)},this.setOpaqueSort=function(L){ie=L},this.setTransparentSort=function(L){W=L},this.getClearColor=function(L){return L===void 0&&(console.warn("WebGLRenderer: .getClearColor() now requires a Color as an argument"),L=new Ye),L.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(L,oe,$){let fe=0;(L===void 0||L)&&(fe|=16384),(oe===void 0||oe)&&(fe|=256),($===void 0||$)&&(fe|=1024),he.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",_t,!1),P.dispose(),ve.dispose(),et.dispose(),le.dispose(),tt.dispose(),Ge.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Bs),xe.removeEventListener("sessionend",Ns),sr.stop()};function At(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let L=Oe.autoReset,oe=Ne.enabled,$=Ne.autoUpdate,fe=Ne.needsUpdate,He=Ne.type;dt(),Oe.autoReset=L,Ne.enabled=oe,Ne.autoUpdate=$,Ne.needsUpdate=fe,Ne.type=He}function Zn(L){let oe=L.target;oe.removeEventListener("dispose",Zn),Kn(oe)}function Kn(L){Mn(L),et.remove(L)}function Mn(L){let oe=et.get(L).programs;oe!==void 0&&oe.forEach(function($){Pe.releaseProgram($)})}function Fi(L,oe){L.render(function($){x.renderBufferImmediate($,oe)})}this.renderBufferImmediate=function(L,oe){Ge.initAttributes();let $=et.get(L);L.hasPositions&&!$.position&&($.position=he.createBuffer()),L.hasNormals&&!$.normal&&($.normal=he.createBuffer()),L.hasUvs&&!$.uv&&($.uv=he.createBuffer()),L.hasColors&&!$.color&&($.color=he.createBuffer());let fe=oe.getAttributes();L.hasPositions&&(he.bindBuffer(34962,$.position),he.bufferData(34962,L.positionArray,35048),Ge.enableAttribute(fe.position),he.vertexAttribPointer(fe.position,3,5126,!1,0,0)),L.hasNormals&&(he.bindBuffer(34962,$.normal),he.bufferData(34962,L.normalArray,35048),Ge.enableAttribute(fe.normal),he.vertexAttribPointer(fe.normal,3,5126,!1,0,0)),L.hasUvs&&(he.bindBuffer(34962,$.uv),he.bufferData(34962,L.uvArray,35048),Ge.enableAttribute(fe.uv),he.vertexAttribPointer(fe.uv,2,5126,!1,0,0)),L.hasColors&&(he.bindBuffer(34962,$.color),he.bufferData(34962,L.colorArray,35048),Ge.enableAttribute(fe.color),he.vertexAttribPointer(fe.color,3,5126,!1,0,0)),Ge.disableUnusedAttributes(),he.drawArrays(4,0,L.count),L.count=0},this.renderBufferDirect=function(L,oe,$,fe,He,Ot){oe===null&&(oe=Ke);let it=He.isMesh&&He.matrixWorld.determinant()<0,Dt=Ln(L,oe,fe,He);Se.setMaterial(fe,it);let Et=$.index,Rt=$.attributes.position;if(Et===null){if(Rt===void 0||Rt.count===0)return}else if(Et.count===0)return;let Nt=1;fe.wireframe===!0&&(Et=Ce.getWireframeAttribute($),Nt=2),(fe.morphTargets||fe.morphNormals)&&Qt.update(He,$,fe,Dt),Ge.setup(He,fe,Dt,$,Et);let mt,rn=Pt;Et!==null&&(mt=ze.get(Et),rn=Y,rn.setIndex(mt));let Ii=Et!==null?Et.count:Rt.count,Cn=$.drawRange.start*Nt,li=$.drawRange.count*Nt,Gn=Ot!==null?Ot.start*Nt:0,ki=Ot!==null?Ot.count*Nt:1/0,Pn=Math.max(Cn,Gn),Os=Math.min(Ii,Cn+li,Gn+ki)-1,qt=Math.max(0,Os-Pn+1);if(qt!==0){if(He.isMesh)fe.wireframe===!0?(Se.setLineWidth(fe.wireframeLinewidth*yt()),rn.setMode(1)):rn.setMode(4);else if(He.isLine){let ar=fe.linewidth;ar===void 0&&(ar=1),Se.setLineWidth(ar*yt()),He.isLineSegments?rn.setMode(1):He.isLineLoop?rn.setMode(2):rn.setMode(3)}else He.isPoints?rn.setMode(0):He.isSprite&&rn.setMode(4);if(He.isInstancedMesh)rn.renderInstances(Pn,qt,He.count);else if($.isInstancedBufferGeometry){let ar=Math.min($.instanceCount,$._maxInstanceCount);rn.renderInstances(Pn,qt,ar)}else rn.render(Pn,qt)}},this.compile=function(L,oe){m=ve.get(L),m.init(),L.traverseVisible(function($){$.isLight&&$.layers.test(oe.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights(),L.traverse(function($){let fe=$.material;if(fe)if(Array.isArray(fe))for(let He=0;He<fe.length;He++){let Ot=fe[He];Wt(Ot,L,$)}else Wt(fe,L,$)})};let Xi=null;function el(L){Xi&&Xi(L)}function Bs(){sr.stop()}function Ns(){sr.start()}let sr=new c0;sr.setAnimationLoop(el),typeof window!="undefined"&&sr.setContext(window),this.setAnimationLoop=function(L){Xi=L,xe.setAnimationLoop(L),L===null?sr.stop():sr.start()},xe.addEventListener("sessionstart",Bs),xe.addEventListener("sessionend",Ns),this.render=function(L,oe){let $,fe;if(arguments[2]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the renderTarget argument has been removed. Use .setRenderTarget() instead."),$=arguments[2]),arguments[3]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the forceClear argument has been removed. Use .clear() instead."),fe=arguments[3]),oe!==void 0&&oe.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;L.autoUpdate===!0&&L.updateMatrixWorld(),oe.parent===null&&oe.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(oe=xe.getCamera(oe)),L.isScene===!0&&L.onBeforeRender(x,L,oe,$||H),m=ve.get(L,y.length),m.init(),y.push(m),ae.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),de.setFromProjectionMatrix(ae),Me=this.localClippingEnabled,ge=we.init(this.clippingPlanes,Me,oe),d=P.get(L,v.length),d.init(),v.push(d),Ya(L,oe,0,x.sortObjects),d.finish(),x.sortObjects===!0&&d.sort(ie,W),ge===!0&&we.beginShadows();let He=m.state.shadowsArray;Ne.render(He,L,oe),m.setupLights(),m.setupLightsView(oe),ge===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset(),$!==void 0&&this.setRenderTarget($),nt.render(d,L,oe,fe);let Ot=d.opaque,it=d.transparent;Ot.length>0&&Ai(Ot,L,oe),it.length>0&&Ai(it,L,oe),H!==null&&(zt.updateRenderTargetMipmap(H),zt.updateMultisampleRenderTarget(H)),L.isScene===!0&&L.onAfterRender(x,L,oe),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1),Ge.resetDefaultState(),F=-1,D=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,v.pop(),v.length>0?d=v[v.length-1]:d=null};function Ya(L,oe,$,fe){if(L.visible===!1)return;if(L.layers.test(oe.layers)){if(L.isGroup)$=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(oe);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||de.intersectsSprite(L)){fe&&ke.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ae);let it=tt.update(L),Dt=L.material;Dt.visible&&d.push(L,it,Dt,$,ke.z,null)}}else if(L.isImmediateRenderObject)fe&&ke.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ae),d.push(L,null,L.material,$,ke.z,null);else if((L.isMesh||L.isLine||L.isPoints)&&(L.isSkinnedMesh&&L.skeleton.frame!==Oe.render.frame&&(L.skeleton.update(),L.skeleton.frame=Oe.render.frame),!L.frustumCulled||de.intersectsObject(L))){fe&&ke.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ae);let it=tt.update(L),Dt=L.material;if(Array.isArray(Dt)){let Et=it.groups;for(let Rt=0,Nt=Et.length;Rt<Nt;Rt++){let mt=Et[Rt],rn=Dt[mt.materialIndex];rn&&rn.visible&&d.push(L,it,rn,$,ke.z,mt)}}else Dt.visible&&d.push(L,it,Dt,$,ke.z,null)}}let Ot=L.children;for(let it=0,Dt=Ot.length;it<Dt;it++)Ya(Ot[it],oe,$,fe)}function Ai(L,oe,$){let fe=oe.isScene===!0?oe.overrideMaterial:null;for(let He=0,Ot=L.length;He<Ot;He++){let it=L[He],Dt=it.object,Et=it.geometry,Rt=fe===null?it.material:fe,Nt=it.group;if($.isArrayCamera){let mt=$.cameras;for(let rn=0,Ii=mt.length;rn<Ii;rn++){let Cn=mt[rn];Dt.layers.test(Cn.layers)&&(Se.viewport(E.copy(Cn.viewport)),m.setupLightsView(Cn),fn(Dt,oe,Cn,Et,Rt,Nt))}}else fn(Dt,oe,$,Et,Rt,Nt)}}function fn(L,oe,$,fe,He,Ot){if(L.onBeforeRender(x,oe,$,fe,He,Ot),L.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),L.isImmediateRenderObject){let it=Ln($,oe,He,L);Se.setMaterial(He),Ge.reset(),Fi(L,it)}else x.renderBufferDirect($,oe,fe,He,L,Ot);L.onAfterRender(x,oe,$,fe,He,Ot)}function Wt(L,oe,$){oe.isScene!==!0&&(oe=Ke);let fe=et.get(L),He=m.state.lights,Ot=m.state.shadowsArray,it=He.state.version,Dt=Pe.getParameters(L,He.state,Ot,oe,$),Et=Pe.getProgramCacheKey(Dt),Rt=fe.programs;fe.environment=L.isMeshStandardMaterial?oe.environment:null,fe.fog=oe.fog,fe.envMap=le.get(L.envMap||fe.environment),Rt===void 0&&(L.addEventListener("dispose",Zn),Rt=new Map,fe.programs=Rt);let Nt=Rt.get(Et);if(Nt!==void 0){if(fe.currentProgram===Nt&&fe.lightsStateVersion===it)return xr(L,Dt),Nt}else Dt.uniforms=Pe.getUniforms(L),L.onBuild(Dt,x),L.onBeforeCompile(Dt,x),Nt=Pe.acquireProgram(Dt,Et),Rt.set(Et,Nt),fe.uniforms=Dt.uniforms;let mt=fe.uniforms;(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(mt.clippingPlanes=we.uniform),xr(L,Dt),fe.needsLights=Gs(L),fe.lightsStateVersion=it,fe.needsLights&&(mt.ambientLightColor.value=He.state.ambient,mt.lightProbe.value=He.state.probe,mt.directionalLights.value=He.state.directional,mt.directionalLightShadows.value=He.state.directionalShadow,mt.spotLights.value=He.state.spot,mt.spotLightShadows.value=He.state.spotShadow,mt.rectAreaLights.value=He.state.rectArea,mt.ltc_1.value=He.state.rectAreaLTC1,mt.ltc_2.value=He.state.rectAreaLTC2,mt.pointLights.value=He.state.point,mt.pointLightShadows.value=He.state.pointShadow,mt.hemisphereLights.value=He.state.hemi,mt.directionalShadowMap.value=He.state.directionalShadowMap,mt.directionalShadowMatrix.value=He.state.directionalShadowMatrix,mt.spotShadowMap.value=He.state.spotShadowMap,mt.spotShadowMatrix.value=He.state.spotShadowMatrix,mt.pointShadowMap.value=He.state.pointShadowMap,mt.pointShadowMatrix.value=He.state.pointShadowMatrix);let rn=Nt.getUniforms(),Ii=fs.seqWithValue(rn.seq,mt);return fe.currentProgram=Nt,fe.uniformsList=Ii,Nt}function xr(L,oe){let $=et.get(L);$.outputEncoding=oe.outputEncoding,$.instancing=oe.instancing,$.numClippingPlanes=oe.numClippingPlanes,$.numIntersection=oe.numClipIntersection,$.vertexAlphas=oe.vertexAlphas}function Ln(L,oe,$,fe){oe.isScene!==!0&&(oe=Ke),zt.resetTextureUnits();let He=oe.fog,Ot=$.isMeshStandardMaterial?oe.environment:null,it=H===null?x.outputEncoding:H.texture.encoding,Dt=le.get($.envMap||Ot),Et=$.vertexColors===!0&&fe.geometry&&fe.geometry.attributes.color&&fe.geometry.attributes.color.itemSize===4,Rt=et.get($),Nt=m.state.lights;if(ge===!0&&(Me===!0||L!==D)){let Pn=L===D&&$.id===F;we.setState($,L,Pn)}let mt=!1;$.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Nt.state.version||Rt.outputEncoding!==it||fe.isInstancedMesh&&Rt.instancing===!1||!fe.isInstancedMesh&&Rt.instancing===!0||Rt.envMap!==Dt||$.fog&&Rt.fog!==He||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==we.numPlanes||Rt.numIntersection!==we.numIntersection)||Rt.vertexAlphas!==Et)&&(mt=!0):(mt=!0,Rt.__version=$.version);let rn=Rt.currentProgram;mt===!0&&(rn=Wt($,oe,fe));let Ii=!1,Cn=!1,li=!1,Gn=rn.getUniforms(),ki=Rt.uniforms;if(Se.useProgram(rn.program)&&(Ii=!0,Cn=!0,li=!0),$.id!==F&&(F=$.id,Cn=!0),Ii||D!==L){if(Gn.setValue(he,"projectionMatrix",L.projectionMatrix),Re.logarithmicDepthBuffer&&Gn.setValue(he,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),D!==L&&(D=L,Cn=!0,li=!0),$.isShaderMaterial||$.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshStandardMaterial||$.envMap){let Pn=Gn.map.cameraPosition;Pn!==void 0&&Pn.setValue(he,ke.setFromMatrixPosition(L.matrixWorld))}($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Gn.setValue(he,"isOrthographic",L.isOrthographicCamera===!0),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial||$.isShadowMaterial||$.skinning)&&Gn.setValue(he,"viewMatrix",L.matrixWorldInverse)}if($.skinning){Gn.setOptional(he,fe,"bindMatrix"),Gn.setOptional(he,fe,"bindMatrixInverse");let Pn=fe.skeleton;if(Pn){let Os=Pn.bones;if(Re.floatVertexTextures){if(Pn.boneTexture===null){let qt=Math.sqrt(Os.length*4);qt=sy(qt),qt=Math.max(qt,4);let ar=new Float32Array(qt*qt*4);ar.set(Pn.boneMatrices);let Za=new nr(ar,qt,qt,Jn,gr);Pn.boneMatrices=ar,Pn.boneTexture=Za,Pn.boneTextureSize=qt}Gn.setValue(he,"boneTexture",Pn.boneTexture,zt),Gn.setValue(he,"boneTextureSize",Pn.boneTextureSize)}else Gn.setOptional(he,Pn,"boneMatrices")}}return(Cn||Rt.receiveShadow!==fe.receiveShadow)&&(Rt.receiveShadow=fe.receiveShadow,Gn.setValue(he,"receiveShadow",fe.receiveShadow)),Cn&&(Gn.setValue(he,"toneMappingExposure",x.toneMappingExposure),Rt.needsLights&&Dr(ki,li),He&&$.fog&&k.refreshFogUniforms(ki,He),k.refreshMaterialUniforms(ki,$,ne,te),fs.upload(he,Rt.uniformsList,ki,zt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(fs.upload(he,Rt.uniformsList,ki,zt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Gn.setValue(he,"center",fe.center),Gn.setValue(he,"modelViewMatrix",fe.modelViewMatrix),Gn.setValue(he,"normalMatrix",fe.normalMatrix),Gn.setValue(he,"modelMatrix",fe.matrixWorld),rn}function Dr(L,oe){L.ambientLightColor.needsUpdate=oe,L.lightProbe.needsUpdate=oe,L.directionalLights.needsUpdate=oe,L.directionalLightShadows.needsUpdate=oe,L.pointLights.needsUpdate=oe,L.pointLightShadows.needsUpdate=oe,L.spotLights.needsUpdate=oe,L.spotLightShadows.needsUpdate=oe,L.rectAreaLights.needsUpdate=oe,L.hemisphereLights.needsUpdate=oe}function Gs(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return f},this.getRenderTarget=function(){return H},this.setRenderTarget=function(L,oe=0,$=0){H=L,M=oe,f=$,L&&et.get(L).__webglFramebuffer===void 0&&zt.setupRenderTarget(L);let fe=null,He=!1,Ot=!1;if(L){let it=L.texture;(it.isDataTexture3D||it.isDataTexture2DArray)&&(Ot=!0);let Dt=et.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(fe=Dt[oe],He=!0):L.isWebGLMultisampleRenderTarget?fe=et.get(L).__webglMultisampledFramebuffer:fe=Dt,E.copy(L.viewport),G.copy(L.scissor),J=L.scissorTest}else E.copy(Z).multiplyScalar(ne).floor(),G.copy(j).multiplyScalar(ne).floor(),J=O;if(Se.bindFramebuffer(36160,fe),Se.viewport(E),Se.scissor(G),Se.setScissorTest(J),He){let it=et.get(L.texture);he.framebufferTexture2D(36160,36064,34069+oe,it.__webglTexture,$)}else if(Ot){let it=et.get(L.texture),Dt=oe||0;he.framebufferTextureLayer(36160,36064,it.__webglTexture,$||0,Dt)}},this.readRenderTargetPixels=function(L,oe,$,fe,He,Ot,it){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=et.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&it!==void 0&&(Dt=Dt[it]),Dt){Se.bindFramebuffer(36160,Dt);try{let Et=L.texture,Rt=Et.format,Nt=Et.type;if(Rt!==Jn&&Ie.convert(Rt)!==he.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let mt=Nt===tc&&(Je.has("EXT_color_buffer_half_float")||Re.isWebGL2&&Je.has("EXT_color_buffer_float"));if(Nt!==Yr&&Ie.convert(Nt)!==he.getParameter(35738)&&!(Nt===gr&&(Re.isWebGL2||Je.has("OES_texture_float")||Je.has("WEBGL_color_buffer_float")))&&!mt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}he.checkFramebufferStatus(36160)===36053?oe>=0&&oe<=L.width-fe&&$>=0&&$<=L.height-He&&he.readPixels(oe,$,fe,He,Ie.convert(Rt),Ie.convert(Nt),Ot):console.error("THREE.WebGLRenderer.readRenderTargetPixels: readPixels from renderTarget failed. Framebuffer not complete.")}finally{let Et=H!==null?et.get(H).__webglFramebuffer:null;Se.bindFramebuffer(36160,Et)}}},this.copyFramebufferToTexture=function(L,oe,$=0){let fe=Math.pow(2,-$),He=Math.floor(oe.image.width*fe),Ot=Math.floor(oe.image.height*fe),it=Ie.convert(oe.format);zt.setTexture2D(oe,0),he.copyTexImage2D(3553,$,it,L.x,L.y,He,Ot,0),Se.unbindTexture()},this.copyTextureToTexture=function(L,oe,$,fe=0){let He=oe.image.width,Ot=oe.image.height,it=Ie.convert($.format),Dt=Ie.convert($.type);zt.setTexture2D($,0),he.pixelStorei(37440,$.flipY),he.pixelStorei(37441,$.premultiplyAlpha),he.pixelStorei(3317,$.unpackAlignment),oe.isDataTexture?he.texSubImage2D(3553,fe,L.x,L.y,He,Ot,it,Dt,oe.image.data):oe.isCompressedTexture?he.compressedTexSubImage2D(3553,fe,L.x,L.y,oe.mipmaps[0].width,oe.mipmaps[0].height,it,oe.mipmaps[0].data):he.texSubImage2D(3553,fe,L.x,L.y,it,Dt,oe.image),fe===0&&$.generateMipmaps&&he.generateMipmap(3553),Se.unbindTexture()},this.copyTextureToTexture3D=function(L,oe,$,fe,He=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let{width:Ot,height:it,data:Dt}=$.image,Et=Ie.convert(fe.format),Rt=Ie.convert(fe.type),Nt;if(fe.isDataTexture3D)zt.setTexture3D(fe,0),Nt=32879;else if(fe.isDataTexture2DArray)zt.setTexture2DArray(fe,0),Nt=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}he.pixelStorei(37440,fe.flipY),he.pixelStorei(37441,fe.premultiplyAlpha),he.pixelStorei(3317,fe.unpackAlignment);let mt=he.getParameter(3314),rn=he.getParameter(32878),Ii=he.getParameter(3316),Cn=he.getParameter(3315),li=he.getParameter(32877);he.pixelStorei(3314,Ot),he.pixelStorei(32878,it),he.pixelStorei(3316,L.min.x),he.pixelStorei(3315,L.min.y),he.pixelStorei(32877,L.min.z),he.texSubImage3D(Nt,He,oe.x,oe.y,oe.z,L.max.x-L.min.x+1,L.max.y-L.min.y+1,L.max.z-L.min.z+1,Et,Rt,Dt),he.pixelStorei(3314,mt),he.pixelStorei(32878,rn),he.pixelStorei(3316,Ii),he.pixelStorei(3315,Cn),he.pixelStorei(32877,li),He===0&&fe.generateMipmaps&&he.generateMipmap(Nt),Se.unbindTexture()},this.initTexture=function(L){zt.setTexture2D(L,0),Se.unbindTexture()},this.resetState=function(){M=0,f=0,H=null,Se.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}var mh=class extends Rn{};mh.prototype.isWebGL1Renderer=!0;var gh=class r{constructor(e,t=25e-5){this.name="",this.color=new Ye(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",color:this.color.getHex(),density:this.density}}};gh.prototype.isFogExp2=!0;var vh=class r{constructor(e,t=1,n=1e3){this.name="",this.color=new Ye(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",color:this.color.getHex(),near:this.near,far:this.far}}};vh.prototype.isFog=!0;var Ti=class extends Tn{constructor(){super(),this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.overrideMaterial=null,this.autoUpdate=!0,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.autoUpdate=e.autoUpdate,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.background!==null&&(t.object.background=this.background.toJSON(e)),this.environment!==null&&(t.object.environment=this.environment.toJSON(e)),this.fog!==null&&(t.object.fog=this.fog.toJSON()),t}};Ti.prototype.isScene=!0;var zs=class r{constructor(e,t){this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fo,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=vr(),this.onUploadCallback=function(){}}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new r(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.prototype.slice.call(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}};zs.prototype.isInterleavedBuffer=!0;var ti=new C,Bo=class r{constructor(e,t,n,i){this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i===!0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ti.x=this.getX(t),ti.y=this.getY(t),ti.z=this.getZ(t),ti.applyMatrix4(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ti.x=this.getX(t),ti.y=this.getY(t),ti.z=this.getZ(t),ti.applyNormalMatrix(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ti.x=this.getX(t),ti.y=this.getY(t),ti.z=this.getZ(t),ti.transformDirection(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}setX(e,t){return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){return this.data.array[e*this.data.stride+this.offset]}getY(e){return this.data.array[e*this.data.stride+this.offset+1]}getZ(e){return this.data.array[e*this.data.stride+this.offset+2]}getW(e){return this.data.array[e*this.data.stride+this.offset+3]}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interlaved buffer attribute will deinterleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interlaved buffer attribute will deinterleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};Bo.prototype.isInterleavedBufferAttribute=!0;var mc=class extends pi{constructor(e){super(),this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this}};mc.prototype.isSpriteMaterial=!0;var wa,yo=new C,Ma=new C,ba=new C,_a=new be,wo=new be,x0=new st,Nl=new C,Mo=new C,Gl=new C,Em=new be,eh=new be,Sm=new be,xh=class extends Tn{constructor(e){if(super(),this.type="Sprite",wa===void 0){wa=new An;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zs(t,5);wa.setIndex([0,1,2,0,2,3]),wa.setAttribute("position",new Bo(n,3,0,!1)),wa.setAttribute("uv",new Bo(n,2,3,!1))}this.geometry=wa,this.material=e!==void 0?e:new mc,this.center=new be(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ma.setFromMatrixScale(this.matrixWorld),x0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ba.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ma.multiplyScalar(-ba.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;Ol(Nl.set(-.5,-.5,0),ba,a,Ma,i,s),Ol(Mo.set(.5,-.5,0),ba,a,Ma,i,s),Ol(Gl.set(.5,.5,0),ba,a,Ma,i,s),Em.set(0,0),eh.set(1,0),Sm.set(1,1);let o=e.ray.intersectTriangle(Nl,Mo,Gl,!1,yo);if(o===null&&(Ol(Mo.set(-.5,.5,0),ba,a,Ma,i,s),eh.set(0,1),o=e.ray.intersectTriangle(Nl,Gl,Mo,!1,yo),o===null))return;let c=e.ray.origin.distanceTo(yo);c<e.near||c>e.far||t.push({distance:c,point:yo.clone(),uv:_i.getUV(yo,Nl,Mo,Gl,Em,eh,Sm,new be),face:null,object:this})}copy(e){return super.copy(e),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};xh.prototype.isSprite=!0;function Ol(r,e,t,n,i,s){_a.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(wo.x=s*_a.x-i*_a.y,wo.y=i*_a.x+s*_a.y):wo.copy(_a),r.copy(e),r.x+=wo.x,r.y+=wo.y,r.applyMatrix4(x0)}var Tm=new C,Am=new Bt,Rm=new Bt,Lb=new C,Lm=new st,gc=class extends Xn{constructor(e,t){super(e,t),this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new st,this.bindMatrixInverse=new st}copy(e){return super.copy(e),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Bt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.x=t.getX(n),e.y=t.getY(n),e.z=t.getZ(n),e.w=t.getW(n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}boneTransform(e,t){let n=this.skeleton,i=this.geometry;Am.fromBufferAttribute(i.attributes.skinIndex,e),Rm.fromBufferAttribute(i.attributes.skinWeight,e),Tm.fromBufferAttribute(i.attributes.position,e).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Rm.getComponent(s);if(a!==0){let o=Am.getComponent(s);Lm.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Lb.copy(Tm).applyMatrix4(Lm),a)}}return t.applyMatrix4(this.bindMatrixInverse)}};gc.prototype.isSkinnedMesh=!0;var yh=class extends Tn{constructor(){super(),this.type="Bone"}};yh.prototype.isBone=!0;var Cm=new st,Pm=new st,Ul=[],bo=new Xn,wh=class extends Xn{constructor(e,t,n){super(e,t),this.instanceMatrix=new kt(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.frustumCulled=!1}copy(e){return super.copy(e),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0)for(let s=0;s<i;s++){this.getMatrixAt(s,Cm),Pm.multiplyMatrices(n,Cm),bo.matrixWorld=Pm,bo.raycast(e,Ul);for(let a=0,o=Ul.length;a<o;a++){let c=Ul[a];c.instanceId=s,c.object=this,t.push(c)}Ul.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new kt(new Float32Array(this.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};wh.prototype.isInstancedMesh=!0;var Fs=class extends pi{constructor(e){super(),this.type="LineBasicMaterial",this.color=new Ye(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.morphTargets=e.morphTargets,this}};Fs.prototype.isLineBasicMaterial=!0;var Dm=new C,zm=new C,Fm=new st,th=new Wr,Vl=new ms,No=class extends Tn{constructor(e=new An,t=new Fs){super(),this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.isBufferGeometry)if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Dm.fromBufferAttribute(t,i-1),zm.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Dm.distanceTo(zm);e.setAttribute("lineDistance",new oi(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.Line.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(i),Vl.radius+=s,e.ray.intersectsSphere(Vl)===!1)return;Fm.copy(i).invert(),th.copy(e.ray).applyMatrix4(Fm);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,u=new C,h=new C,d=new C,m=new C,v=this.isLineSegments?2:1;if(n.isBufferGeometry){let y=n.index,A=n.attributes.position;if(y!==null){let M=Math.max(0,a.start),f=Math.min(y.count,a.start+a.count);for(let H=M,F=f-1;H<F;H+=v){let D=y.getX(H),E=y.getX(H+1);if(u.fromBufferAttribute(A,D),h.fromBufferAttribute(A,E),th.distanceSqToSegment(u,h,m,d)>c)continue;m.applyMatrix4(this.matrixWorld);let J=e.ray.origin.distanceTo(m);J<e.near||J>e.far||t.push({distance:J,point:d.clone().applyMatrix4(this.matrixWorld),index:H,face:null,faceIndex:null,object:this})}}else{let M=Math.max(0,a.start),f=Math.min(A.count,a.start+a.count);for(let H=M,F=f-1;H<F;H+=v){if(u.fromBufferAttribute(A,H),h.fromBufferAttribute(A,H+1),th.distanceSqToSegment(u,h,m,d)>c)continue;m.applyMatrix4(this.matrixWorld);let E=e.ray.origin.distanceTo(m);E<e.near||E>e.far||t.push({distance:E,point:d.clone().applyMatrix4(this.matrixWorld),index:H,face:null,faceIndex:null,object:this})}}}else n.isGeometry&&console.error("THREE.Line.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){let e=this.geometry;if(e.isBufferGeometry){let t=e.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}else{let t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Line.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}};No.prototype.isLine=!0;var Im=new C,km=new C,Go=class extends No{constructor(e,t){super(e,t),this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.isBufferGeometry)if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Im.fromBufferAttribute(t,i),km.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Im.distanceTo(km);e.setAttribute("lineDistance",new oi(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.LineSegments.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}};Go.prototype.isLineSegments=!0;var Mh=class extends No{constructor(e,t){super(e,t),this.type="LineLoop"}};Mh.prototype.isLineLoop=!0;var vc=class extends pi{constructor(e){super(),this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.morphTargets=e.morphTargets,this}};vc.prototype.isPointsMaterial=!0;var Hm=new st,bh=new Wr,Wl=new ms,ql=new C,Xr=class extends Tn{constructor(e=new An,t=new vc){super(),this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wl.copy(n.boundingSphere),Wl.applyMatrix4(i),Wl.radius+=s,e.ray.intersectsSphere(Wl)===!1)return;Hm.copy(i).invert(),bh.copy(e.ray).applyMatrix4(Hm);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o;if(n.isBufferGeometry){let u=n.index,d=n.attributes.position;if(u!==null){let m=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let y=m,x=v;y<x;y++){let A=u.getX(y);ql.fromBufferAttribute(d,A),Bm(ql,A,c,i,e,t,this)}}else{let m=Math.max(0,a.start),v=Math.min(d.count,a.start+a.count);for(let y=m,x=v;y<x;y++)ql.fromBufferAttribute(d,y),Bm(ql,y,c,i,e,t,this)}}else console.error("THREE.Points.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){let e=this.geometry;if(e.isBufferGeometry){let t=e.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}else{let t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Points.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}};Xr.prototype.isPoints=!0;function Bm(r,e,t,n,i,s,a){let o=bh.distanceSqToPoint(r);if(o<t){let c=new C;bh.closestPointToPoint(r,c),c.applyMatrix4(n);let u=i.ray.origin.distanceTo(c);if(u<i.near||u>i.far)return;s.push({distance:u,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,object:a})}}var _h=class extends Ei{constructor(e,t,n,i,s,a,o,c,u){super(e,t,n,i,s,a,o,c,u),this.format=o!==void 0?o:Ps,this.minFilter=a!==void 0?a:Bn,this.magFilter=s!==void 0?s:Bn,this.generateMipmaps=!1;let h=this;function d(){h.needsUpdate=!0,e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(d)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};_h.prototype.isVideoTexture=!0;var Eh=class extends Ei{constructor(e,t,n,i,s,a,o,c,u,h,d,m){super(null,a,o,c,u,h,i,s,d,m),this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};Eh.prototype.isCompressedTexture=!0;var za=class extends Ei{constructor(e,t,n,i,s,a,o,c,u){super(e,t,n,i,s,a,o,c,u),this.needsUpdate=!0}};za.prototype.isCanvasTexture=!0;var Sh=class extends Ei{constructor(e,t,n,i,s,a,o,c,u,h){if(h=h!==void 0?h:Ra,h!==Ra&&h!==zo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ra&&(n=ec),n===void 0&&h===zo&&(n=Ro),super(null,i,s,a,o,c,h,n,u),this.image={width:e,height:t},this.magFilter=o!==void 0?o:ai,this.minFilter=c!==void 0?c:ai,this.flipY=!1,this.generateMipmaps=!1}};Sh.prototype.isDepthTexture=!0;var Y_=new C,Z_=new C,j_=new C,J_=new _i;var Cb={triangulate:function(r,e,t){t=t||2;let n=e&&e.length,i=n?e[0]*t:r.length,s=y0(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,u,h,d,m,v;if(n&&(s=Ib(r,e,s,t)),r.length>80*t){o=u=r[0],c=h=r[1];for(let y=t;y<i;y+=t)d=r[y],m=r[y+1],d<o&&(o=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m);v=Math.max(u-o,h-c),v=v!==0?1/v:0}return Oo(s,a,t,o,c,v),a}};function y0(r,e,t,n,i){let s,a;if(i===Xb(r,e,t,n)>0)for(s=e;s<t;s+=n)a=Nm(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=Nm(s,r[s],r[s+1],a);return a&&kc(a,a.next)&&(Vo(a),a=a.next),a}function gs(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(kc(t,t.next)||jn(t.prev,t,t.next)===0)){if(Vo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Oo(r,e,t,n,i,s,a){if(!r)return;!a&&s&&Gb(r,n,i,s);let o=r,c,u;for(;r.prev!==r.next;){if(c=r.prev,u=r.next,s?Db(r,n,i,s):Pb(r)){e.push(c.i/t),e.push(r.i/t),e.push(u.i/t),Vo(r),r=u.next,o=u.next;continue}if(r=u,r===o){a?a===1?(r=zb(gs(r),e,t),Oo(r,e,t,n,i,s,2)):a===2&&Fb(r,e,t,n,i,s):Oo(gs(r),e,t,n,i,s,1);break}}}function Pb(r){let e=r.prev,t=r,n=r.next;if(jn(e,t,n)>=0)return!1;let i=r.next.next;for(;i!==r.prev;){if(Aa(e.x,e.y,t.x,t.y,n.x,n.y,i.x,i.y)&&jn(i.prev,i,i.next)>=0)return!1;i=i.next}return!0}function Db(r,e,t,n){let i=r.prev,s=r,a=r.next;if(jn(i,s,a)>=0)return!1;let o=i.x<s.x?i.x<a.x?i.x:a.x:s.x<a.x?s.x:a.x,c=i.y<s.y?i.y<a.y?i.y:a.y:s.y<a.y?s.y:a.y,u=i.x>s.x?i.x>a.x?i.x:a.x:s.x>a.x?s.x:a.x,h=i.y>s.y?i.y>a.y?i.y:a.y:s.y>a.y?s.y:a.y,d=Th(o,c,e,t,n),m=Th(u,h,e,t,n),v=r.prevZ,y=r.nextZ;for(;v&&v.z>=d&&y&&y.z<=m;){if(v!==r.prev&&v!==r.next&&Aa(i.x,i.y,s.x,s.y,a.x,a.y,v.x,v.y)&&jn(v.prev,v,v.next)>=0||(v=v.prevZ,y!==r.prev&&y!==r.next&&Aa(i.x,i.y,s.x,s.y,a.x,a.y,y.x,y.y)&&jn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=d;){if(v!==r.prev&&v!==r.next&&Aa(i.x,i.y,s.x,s.y,a.x,a.y,v.x,v.y)&&jn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=m;){if(y!==r.prev&&y!==r.next&&Aa(i.x,i.y,s.x,s.y,a.x,a.y,y.x,y.y)&&jn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function zb(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!kc(i,s)&&w0(i,n,n.next,s)&&Uo(i,s)&&Uo(s,i)&&(e.push(i.i/t),e.push(n.i/t),e.push(s.i/t),Vo(n),Vo(n.next),n=r=s),n=n.next}while(n!==r);return gs(n)}function Fb(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vb(a,o)){let c=M0(a,o);a=gs(a,a.next),c=gs(c,c.next),Oo(a,e,t,n,i,s),Oo(c,e,t,n,i,s);return}o=o.next}a=a.next}while(a!==r)}function Ib(r,e,t,n){let i=[],s,a,o,c,u;for(s=0,a=e.length;s<a;s++)o=e[s]*n,c=s<a-1?e[s+1]*n:r.length,u=y0(r,o,c,n,!1),u===u.next&&(u.steiner=!0),i.push(Ub(u));for(i.sort(kb),s=0;s<i.length;s++)Hb(i[s],t),t=gs(t,t.next);return t}function kb(r,e){return r.x-e.x}function Hb(r,e){if(e=Bb(r,e),e){let t=M0(e,r);gs(e,e.next),gs(t,t.next)}}function Bb(r,e){let t=e,n=r.x,i=r.y,s=-1/0,a;do{if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let m=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=n&&m>s){if(s=m,m===n){if(i===t.y)return t;if(i===t.next.y)return t.next}a=t.x<t.next.x?t:t.next}}t=t.next}while(t!==e);if(!a)return null;if(n===s)return a;let o=a,c=a.x,u=a.y,h=1/0,d;t=a;do n>=t.x&&t.x>=c&&n!==t.x&&Aa(i<u?n:s,i,c,u,i<u?s:n,i,t.x,t.y)&&(d=Math.abs(i-t.y)/(n-t.x),Uo(t,r)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Nb(a,t)))&&(a=t,h=d)),t=t.next;while(t!==o);return a}function Nb(r,e){return jn(r.prev,r,e.prev)<0&&jn(e.next,r,r.next)<0}function Gb(r,e,t,n){let i=r;do i.z===null&&(i.z=Th(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Ob(i)}function Ob(r){let e,t,n,i,s,a,o,c,u=1;do{for(t=r,r=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<u&&(o++,n=n.nextZ,!!n);e++);for(c=u;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,o--):(i=n,n=n.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;t=n}s.nextZ=null,u*=2}while(a>1);return r}function Th(r,e,t,n,i){return r=32767*(r-t)*i,e=32767*(e-n)*i,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function Ub(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Aa(r,e,t,n,i,s,a,o){return(i-a)*(e-o)-(r-a)*(s-o)>=0&&(r-a)*(n-o)-(t-a)*(e-o)>=0&&(t-a)*(s-o)-(i-a)*(n-o)>=0}function Vb(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!Wb(r,e)&&(Uo(r,e)&&Uo(e,r)&&qb(r,e)&&(jn(r.prev,r,e.prev)||jn(r,e.prev,e))||kc(r,e)&&jn(r.prev,r,r.next)>0&&jn(e.prev,e,e.next)>0)}function jn(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function kc(r,e){return r.x===e.x&&r.y===e.y}function w0(r,e,t,n){let i=Yl(jn(r,e,t)),s=Yl(jn(r,e,n)),a=Yl(jn(t,n,r)),o=Yl(jn(t,n,e));return!!(i!==s&&a!==o||i===0&&Xl(r,t,e)||s===0&&Xl(r,n,e)||a===0&&Xl(t,r,n)||o===0&&Xl(t,e,n))}function Xl(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Yl(r){return r>0?1:r<0?-1:0}function Wb(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&w0(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Uo(r,e){return jn(r.prev,r,r.next)<0?jn(r,e,r.next)>=0&&jn(r,r.prev,e)>=0:jn(r,e,r.prev)<0||jn(r,r.next,e)<0}function qb(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function M0(r,e){let t=new Ah(r.i,r.x,r.y),n=new Ah(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Nm(r,e,t,n){let i=new Ah(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Vo(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Ah(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=null,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Xb(r,e,t,n){let i=0;for(let s=e,a=t-n;s<t;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}var Ur=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Gm(e),Om(n,e);let a=e.length;t.forEach(Gm);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,Om(n,t[c]);let o=Cb.triangulate(n,i);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function Gm(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Om(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Fa=class extends An{constructor(e,t){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,c=e.length;o<c;o++){let u=e[o];a(u)}this.setAttribute("position",new oi(i,3)),this.setAttribute("uv",new oi(s,2)),this.computeVertexNormals();function a(o){let c=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:100,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,v=t.bevelThickness!==void 0?t.bevelThickness:6,y=t.bevelSize!==void 0?t.bevelSize:v-2,x=t.bevelOffset!==void 0?t.bevelOffset:0,A=t.bevelSegments!==void 0?t.bevelSegments:3,M=t.extrudePath,f=t.UVGenerator!==void 0?t.UVGenerator:Yb;t.amount!==void 0&&(console.warn("THREE.ExtrudeBufferGeometry: amount has been renamed to depth."),d=t.amount);let H,F=!1,D,E,G,J;M&&(H=M.getSpacedPoints(h),F=!0,m=!1,D=M.computeFrenetFrames(h,!1),E=new C,G=new C,J=new C),m||(A=0,v=0,y=0,x=0);let ee=o.extractPoints(u),te=ee.shape,ne=ee.holes;if(!Ur.isClockWise(te)){te=te.reverse();for(let le=0,ze=ne.length;le<ze;le++){let Ce=ne[le];Ur.isClockWise(Ce)&&(ne[le]=Ce.reverse())}}let W=Ur.triangulateShape(te,ne),Z=te;for(let le=0,ze=ne.length;le<ze;le++){let Ce=ne[le];te=te.concat(Ce)}function j(le,ze,Ce){return ze||console.error("THREE.ExtrudeGeometry: vec does not exist"),ze.clone().multiplyScalar(Ce).add(le)}let O=te.length,de=W.length;function ge(le,ze,Ce){let tt,Pe,k,P=le.x-ze.x,ve=le.y-ze.y,we=Ce.x-le.x,Ne=Ce.y-le.y,nt=P*P+ve*ve,Qt=P*Ne-ve*we;if(Math.abs(Qt)>Number.EPSILON){let Pt=Math.sqrt(nt),Y=Math.sqrt(we*we+Ne*Ne),Ie=ze.x-ve/Pt,Ge=ze.y+P/Pt,dt=Ce.x-Ne/Y,xe=Ce.y+we/Y,At=((dt-Ie)*Ne-(xe-Ge)*we)/(P*Ne-ve*we);tt=Ie+P*At-le.x,Pe=Ge+ve*At-le.y;let _t=tt*tt+Pe*Pe;if(_t<=2)return new be(tt,Pe);k=Math.sqrt(_t/2)}else{let Pt=!1;P>Number.EPSILON?we>Number.EPSILON&&(Pt=!0):P<-Number.EPSILON?we<-Number.EPSILON&&(Pt=!0):Math.sign(ve)===Math.sign(Ne)&&(Pt=!0),Pt?(tt=-ve,Pe=P,k=Math.sqrt(nt)):(tt=P,Pe=ve,k=Math.sqrt(nt/2))}return new be(tt/k,Pe/k)}let Me=[];for(let le=0,ze=Z.length,Ce=ze-1,tt=le+1;le<ze;le++,Ce++,tt++)Ce===ze&&(Ce=0),tt===ze&&(tt=0),Me[le]=ge(Z[le],Z[Ce],Z[tt]);let ae=[],ke,Ke=Me.concat();for(let le=0,ze=ne.length;le<ze;le++){let Ce=ne[le];ke=[];for(let tt=0,Pe=Ce.length,k=Pe-1,P=tt+1;tt<Pe;tt++,k++,P++)k===Pe&&(k=0),P===Pe&&(P=0),ke[tt]=ge(Ce[tt],Ce[k],Ce[P]);ae.push(ke),Ke=Ke.concat(ke)}for(let le=0;le<A;le++){let ze=le/A,Ce=v*Math.cos(ze*Math.PI/2),tt=y*Math.sin(ze*Math.PI/2)+x;for(let Pe=0,k=Z.length;Pe<k;Pe++){let P=j(Z[Pe],Me[Pe],tt);Re(P.x,P.y,-Ce)}for(let Pe=0,k=ne.length;Pe<k;Pe++){let P=ne[Pe];ke=ae[Pe];for(let ve=0,we=P.length;ve<we;ve++){let Ne=j(P[ve],ke[ve],tt);Re(Ne.x,Ne.y,-Ce)}}}let yt=y+x;for(let le=0;le<O;le++){let ze=m?j(te[le],Ke[le],yt):te[le];F?(G.copy(D.normals[0]).multiplyScalar(ze.x),E.copy(D.binormals[0]).multiplyScalar(ze.y),J.copy(H[0]).add(G).add(E),Re(J.x,J.y,J.z)):Re(ze.x,ze.y,0)}for(let le=1;le<=h;le++)for(let ze=0;ze<O;ze++){let Ce=m?j(te[ze],Ke[ze],yt):te[ze];F?(G.copy(D.normals[le]).multiplyScalar(Ce.x),E.copy(D.binormals[le]).multiplyScalar(Ce.y),J.copy(H[le]).add(G).add(E),Re(J.x,J.y,J.z)):Re(Ce.x,Ce.y,d/h*le)}for(let le=A-1;le>=0;le--){let ze=le/A,Ce=v*Math.cos(ze*Math.PI/2),tt=y*Math.sin(ze*Math.PI/2)+x;for(let Pe=0,k=Z.length;Pe<k;Pe++){let P=j(Z[Pe],Me[Pe],tt);Re(P.x,P.y,d+Ce)}for(let Pe=0,k=ne.length;Pe<k;Pe++){let P=ne[Pe];ke=ae[Pe];for(let ve=0,we=P.length;ve<we;ve++){let Ne=j(P[ve],ke[ve],tt);F?Re(Ne.x,Ne.y+H[h-1].y,H[h-1].x+Ce):Re(Ne.x,Ne.y,d+Ce)}}}he(),Te();function he(){let le=i.length/3;if(m){let ze=0,Ce=O*ze;for(let tt=0;tt<de;tt++){let Pe=W[tt];Se(Pe[2]+Ce,Pe[1]+Ce,Pe[0]+Ce)}ze=h+A*2,Ce=O*ze;for(let tt=0;tt<de;tt++){let Pe=W[tt];Se(Pe[0]+Ce,Pe[1]+Ce,Pe[2]+Ce)}}else{for(let ze=0;ze<de;ze++){let Ce=W[ze];Se(Ce[2],Ce[1],Ce[0])}for(let ze=0;ze<de;ze++){let Ce=W[ze];Se(Ce[0]+O*h,Ce[1]+O*h,Ce[2]+O*h)}}n.addGroup(le,i.length/3-le,0)}function Te(){let le=i.length/3,ze=0;Je(Z,ze),ze+=Z.length;for(let Ce=0,tt=ne.length;Ce<tt;Ce++){let Pe=ne[Ce];Je(Pe,ze),ze+=Pe.length}n.addGroup(le,i.length/3-le,1)}function Je(le,ze){let Ce=le.length;for(;--Ce>=0;){let tt=Ce,Pe=Ce-1;Pe<0&&(Pe=le.length-1);for(let k=0,P=h+A*2;k<P;k++){let ve=O*k,we=O*(k+1),Ne=ze+tt+ve,nt=ze+Pe+ve,Qt=ze+Pe+we,Pt=ze+tt+we;Oe(Ne,nt,Qt,Pt)}}}function Re(le,ze,Ce){c.push(le),c.push(ze),c.push(Ce)}function Se(le,ze,Ce){et(le),et(ze),et(Ce);let tt=i.length/3,Pe=f.generateTopUV(n,i,tt-3,tt-2,tt-1);zt(Pe[0]),zt(Pe[1]),zt(Pe[2])}function Oe(le,ze,Ce,tt){et(le),et(ze),et(tt),et(ze),et(Ce),et(tt);let Pe=i.length/3,k=f.generateSideWallUV(n,i,Pe-6,Pe-3,Pe-2,Pe-1);zt(k[0]),zt(k[1]),zt(k[3]),zt(k[1]),zt(k[2]),zt(k[3])}function et(le){i.push(c[le*3+0]),i.push(c[le*3+1]),i.push(c[le*3+2])}function zt(le){s.push(le.x),s.push(le.y)}}}toJSON(){let e=An.prototype.toJSON.call(this),t=this.parameters.shapes,n=this.parameters.options;return Zb(t,n,e)}},Yb={generateTopUV:function(r,e,t,n,i){let s=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],u=e[i*3],h=e[i*3+1];return[new be(s,a),new be(o,c),new be(u,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],u=e[n*3],h=e[n*3+1],d=e[n*3+2],m=e[i*3],v=e[i*3+1],y=e[i*3+2],x=e[s*3],A=e[s*3+1],M=e[s*3+2];return Math.abs(o-h)<.01?[new be(a,1-c),new be(u,1-d),new be(m,1-y),new be(x,1-M)]:[new be(o,1-c),new be(h,1-d),new be(v,1-y),new be(A,1-M)]}};function Zb(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Rh=class extends An{constructor(e,t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)u(e);else for(let h=0;h<e.length;h++)u(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new oi(i,3)),this.setAttribute("normal",new oi(s,3)),this.setAttribute("uv",new oi(a,2));function u(h){let d=i.length/3,m=h.extractPoints(t),v=m.shape,y=m.holes;Ur.isClockWise(v)===!1&&(v=v.reverse());for(let A=0,M=y.length;A<M;A++){let f=y[A];Ur.isClockWise(f)===!0&&(y[A]=f.reverse())}let x=Ur.triangulateShape(v,y);for(let A=0,M=y.length;A<M;A++){let f=y[A];v=v.concat(f)}for(let A=0,M=v.length;A<M;A++){let f=v[A];i.push(f.x,f.y,0),s.push(0,0,1),a.push(f.x,f.y)}for(let A=0,M=x.length;A<M;A++){let f=x[A],H=f[0]+d,F=f[1]+d,D=f[2]+d;n.push(H,F,D),c+=3}}}toJSON(){let e=An.prototype.toJSON.call(this),t=this.parameters.shapes;return jb(t,e)}};function jb(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){let i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}var Lh=class extends pi{constructor(e){super(),this.type="ShadowMaterial",this.color=new Ye(0),this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this}};Lh.prototype.isShadowMaterial=!0;var Ch=class extends Yn{constructor(e){super(e),this.type="RawShaderMaterial"}};Ch.prototype.isRawShaderMaterial=!0;var xc=class extends pi{constructor(e){super(),this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.vertexTangents=!1,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this.vertexTangents=e.vertexTangents,this}};xc.prototype.isMeshStandardMaterial=!0;var Ph=class extends xc{constructor(e){super(),this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoat=0,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.reflectivity=.5,Object.defineProperty(this,"ior",{get:function(){return(1+.4*this.reflectivity)/(1-.4*this.reflectivity)},set:function(t){this.reflectivity=Oi(2.5*(t-1)/(t+1),0,1)}}),this.sheen=null,this.transmission=0,this.transmissionMap=null,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.reflectivity=e.reflectivity,e.sheen?this.sheen=(this.sheen||new Ye).copy(e.sheen):this.sheen=null,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this}};Ph.prototype.isMeshPhysicalMaterial=!0;var Dh=class extends pi{constructor(e){super(),this.type="MeshPhongMaterial",this.color=new Ye(16777215),this.specular=new Ye(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}};Dh.prototype.isMeshPhongMaterial=!0;var zh=class extends pi{constructor(e){super(),this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ye(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this}};zh.prototype.isMeshToonMaterial=!0;var Fh=class extends pi{constructor(e){super(),this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}};Fh.prototype.isMeshNormalMaterial=!0;var Ih=class extends pi{constructor(e){super(),this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this}};Ih.prototype.isMeshLambertMaterial=!0;var kh=class extends pi{constructor(e){super(),this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ye(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}};kh.prototype.isMeshMatcapMaterial=!0;var Hh=class extends Fs{constructor(e){super(),this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};Hh.prototype.isLineDashedMaterial=!0;var qn={arraySlice:function(r,e,t){return qn.isTypedArray(r)?new r.constructor(r.subarray(e,t!==void 0?t:r.length)):r.slice(e,t)},convertArray:function(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)},isTypedArray:function(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)},getKeyframeOrder:function(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n},sortedArray:function(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)i[a++]=r[o+c]}return i},flattenJSON:function(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)},subclip:function(r,e,t,n,i=30){let s=r.clone();s.name=e;let a=[];for(let c=0;c<s.tracks.length;++c){let u=s.tracks[c],h=u.getValueSize(),d=[],m=[];for(let v=0;v<u.times.length;++v){let y=u.times[v]*i;if(!(y<t||y>=n)){d.push(u.times[v]);for(let x=0;x<h;++x)m.push(u.values[v*h+x])}}d.length!==0&&(u.times=qn.convertArray(d,u.times.constructor),u.values=qn.convertArray(m,u.values.constructor),a.push(u))}s.tracks=a;let o=1/0;for(let c=0;c<s.tracks.length;++c)o>s.tracks[c].times[0]&&(o=s.tracks[c].times[0]);for(let c=0;c<s.tracks.length;++c)s.tracks[c].shift(-1*o);return s.resetDuration(),s},makeClipAdditive:function(r,e=0,t=r,n=30){n<=0&&(n=30);let i=t.tracks.length,s=e/n;for(let a=0;a<i;++a){let o=t.tracks[a],c=o.ValueTypeName;if(c==="bool"||c==="string")continue;let u=r.tracks.find(function(M){return M.name===o.name&&M.ValueTypeName===c});if(u===void 0)continue;let h=0,d=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=d/3);let m=0,v=u.getValueSize();u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(m=v/3);let y=o.times.length-1,x;if(s<=o.times[0]){let M=h,f=d-h;x=qn.arraySlice(o.values,M,f)}else if(s>=o.times[y]){let M=y*d+h,f=M+d-h;x=qn.arraySlice(o.values,M,f)}else{let M=o.createInterpolant(),f=h,H=d-h;M.evaluate(s),x=qn.arraySlice(M.resultBuffer,f,H)}c==="quaternion"&&new Sn().fromArray(x).normalize().conjugate().toArray(x);let A=u.times.length;for(let M=0;M<A;++M){let f=M*v+m;if(c==="quaternion")Sn.multiplyQuaternionsFlat(u.values,f,x,0,u.values,f);else{let H=v-m*2;for(let F=0;F<H;++F)u.values[f+F]-=x[F]}}}return r.blendMode=t0,r}},Rr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.afterEnd_(n-1,e,s)}if(n===o)break;if(s=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,i);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,i);if(i===void 0)return n=t.length,this._cachedIndex=n,this.afterEnd_(n-1,s,e)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}};Rr.prototype.beforeStart_=Rr.prototype.copySampleValue_;Rr.prototype.afterEnd_=Rr.prototype.copySampleValue_;var Bh=class extends Rr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sa,endingEnd:Sa}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ta:s=e,o=2*t-n;break;case rc:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ta:a=e,c=2*n-t;break;case rc:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,u=c-o,h=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,v=this._weightNext,y=(n-t)/(i-t),x=y*y,A=x*y,M=-m*A+2*m*x-m*y,f=(1+m)*A+(-1.5-2*m)*x+(-.5+m)*y+1,H=(-1-v)*A+(1.5+v)*x+.5*y,F=v*A-v*x;for(let D=0;D!==o;++D)s[D]=M*a[h+D]+f*a[u+D]+H*a[c+D]+F*a[d+D];return s}},yc=class extends Rr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,u=c-o,h=(n-t)/(i-t),d=1-h;for(let m=0;m!==o;++m)s[m]=a[u+m]*d+a[c+m]*h;return s}},Nh=class extends Rr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ir=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qn.convertArray(t,this.TimeBufferType),this.values=qn.convertArray(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qn.convertArray(e.times,Array),values:qn.convertArray(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case nc:t=this.InterpolantFactoryMethodDiscrete;break;case ic:t=this.InterpolantFactoryMethodLinear;break;case Tu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nc;case this.InterpolantFactoryMethodLinear:return ic;case this.InterpolantFactoryMethodSmooth:return Tu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=qn.arraySlice(n,s,a),this.values=qn.arraySlice(this.values,s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&qn.isTypedArray(i))for(let o=0,c=i.length;o!==c;++o){let u=i[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=qn.arraySlice(this.times),t=qn.arraySlice(this.values),n=this.getValueSize(),i=this.getInterpolation()===Tu,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,u=e[o],h=e[o+1];if(u!==h&&(o!==1||u!==e[0]))if(i)c=!0;else{let d=o*n,m=d-n,v=d+n;for(let y=0;y!==n;++y){let x=t[d+y];if(x!==t[m+y]||x!==t[v+y]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,m=a*n;for(let v=0;v!==n;++v)t[m+v]=t[d+v]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,u=0;u!==n;++u)t[c+u]=t[o+u];++a}return a!==e.length?(this.times=qn.arraySlice(e,0,a),this.values=qn.arraySlice(t,0,a*n)):(this.times=e,this.values=t),this}clone(){let e=qn.arraySlice(this.times,0),t=qn.arraySlice(this.values,0),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ir.prototype.TimeBufferType=Float32Array;ir.prototype.ValueBufferType=Float32Array;ir.prototype.DefaultInterpolation=ic;var vs=class extends ir{};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=nc;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends ir{};wc.prototype.ValueTypeName="color";var Ia=class extends ir{};Ia.prototype.ValueTypeName="number";var Gh=class extends Rr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),u=e*o;for(let h=u+o;u!==h;u+=4)Sn.slerpFlat(s,0,a,u-o,a,u,c);return s}},Is=class extends ir{InterpolantFactoryMethodLinear(e){return new Gh(this.times,this.values,this.getValueSize(),e)}};Is.prototype.ValueTypeName="quaternion";Is.prototype.DefaultInterpolation=ic;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends ir{};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=nc;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends ir{};ka.prototype.ValueTypeName="vector";var Mc=class{constructor(e,t=-1,n,i=Lf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=vr(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Kb(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(ir.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],u=[];c.push((o+s-1)%s,o,(o+1)%s),u.push(0,1,0);let h=qn.getKeyframeOrder(c);c=qn.sortedArray(c,1,h),u=qn.sortedArray(u,1,h),!i&&c[0]===0&&(c.push(s),u.push(u[0])),a.push(new Ia(".morphTargetInfluences["+t[o].name+"]",c,u).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let u=e[o],h=u.name.match(s);if(h&&h.length>1){let d=h[1],m=i[d];m||(i[d]=m=[]),m.push(u)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,m,v,y,x){if(v.length!==0){let A=[],M=[];qn.flattenJSON(v,A,M,y),A.length!==0&&x.push(new d(m,A,M))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,u=e.hierarchy||[];for(let d=0;d<u.length;d++){let m=u[d].keys;if(!(!m||m.length===0))if(m[0].morphTargets){let v={},y;for(y=0;y<m.length;y++)if(m[y].morphTargets)for(let x=0;x<m[y].morphTargets.length;x++)v[m[y].morphTargets[x]]=-1;for(let x in v){let A=[],M=[];for(let f=0;f!==m[y].morphTargets.length;++f){let H=m[y];A.push(H.time),M.push(H.morphTarget===x?1:0)}i.push(new Ia(".morphTargetInfluence["+x+"]",A,M))}c=v.length*(a||1)}else{let v=".bones["+t[d].name+"]";n(ka,v+".position",m,"pos",i),n(Is,v+".quaternion",m,"rot",i),n(ka,v+".scale",m,"scl",i)}}return i.length===0?null:new this(s,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Jb(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ia;case"vector":case"vector2":case"vector3":case"vector4":return ka;case"color":return wc;case"quaternion":return Is;case"bool":case"boolean":return vs;case"string":return xs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Kb(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Jb(r.type);if(r.times===void 0){let t=[],n=[];qn.flattenJSON(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Ha={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Oh=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,c,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return u.push(h,d),this},this.removeHandler=function(h){let d=u.indexOf(h);return d!==-1&&u.splice(d,2),this},this.getHandler=function(h){for(let d=0,m=u.length;d<m;d+=2){let v=u[d],y=u[d+1];if(v.global&&(v.lastIndex=0),v.test(h))return y}return null}}},$b=new Oh,Lr=class{constructor(e){this.manager=e!==void 0?e:$b,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}},mr={},Uh=class extends Lr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ha.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;if(mr[e]!==void 0){mr[e].push({onLoad:t,onProgress:n,onError:i});return}let o=/^data:(.*?)(;base64)?,(.*)$/,c=e.match(o),u;if(c){let h=c[1],d=!!c[2],m=c[3];m=decodeURIComponent(m),d&&(m=atob(m));try{let v,y=(this.responseType||"").toLowerCase();switch(y){case"arraybuffer":case"blob":let x=new Uint8Array(m.length);for(let M=0;M<m.length;M++)x[M]=m.charCodeAt(M);y==="blob"?v=new Blob([x.buffer],{type:h}):v=x.buffer;break;case"document":v=new DOMParser().parseFromString(m,h);break;case"json":v=JSON.parse(m);break;default:v=m;break}setTimeout(function(){t&&t(v),s.manager.itemEnd(e)},0)}catch(v){setTimeout(function(){i&&i(v),s.manager.itemError(e),s.manager.itemEnd(e)},0)}}else{mr[e]=[],mr[e].push({onLoad:t,onProgress:n,onError:i}),u=new XMLHttpRequest,u.open("GET",e,!0),u.addEventListener("load",function(h){let d=this.response,m=mr[e];if(delete mr[e],this.status===200||this.status===0){this.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),Ha.add(e,d);for(let v=0,y=m.length;v<y;v++){let x=m[v];x.onLoad&&x.onLoad(d)}s.manager.itemEnd(e)}else{for(let v=0,y=m.length;v<y;v++){let x=m[v];x.onError&&x.onError(h)}s.manager.itemError(e),s.manager.itemEnd(e)}},!1),u.addEventListener("progress",function(h){let d=mr[e];for(let m=0,v=d.length;m<v;m++){let y=d[m];y.onProgress&&y.onProgress(h)}},!1),u.addEventListener("error",function(h){let d=mr[e];delete mr[e];for(let m=0,v=d.length;m<v;m++){let y=d[m];y.onError&&y.onError(h)}s.manager.itemError(e),s.manager.itemEnd(e)},!1),u.addEventListener("abort",function(h){let d=mr[e];delete mr[e];for(let m=0,v=d.length;m<v;m++){let y=d[m];y.onError&&y.onError(h)}s.manager.itemError(e),s.manager.itemEnd(e)},!1),this.responseType!==void 0&&(u.responseType=this.responseType),this.withCredentials!==void 0&&(u.withCredentials=this.withCredentials),u.overrideMimeType&&u.overrideMimeType(this.mimeType!==void 0?this.mimeType:"text/plain");for(let h in this.requestHeader)u.setRequestHeader(h,this.requestHeader[h]);u.send(null)}return s.manager.itemStart(e),u}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var bc=class extends Lr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ha.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=document.createElementNS("http://www.w3.org/1999/xhtml","img");function c(){o.removeEventListener("load",c,!1),o.removeEventListener("error",u,!1),Ha.add(e,this),t&&t(this),s.manager.itemEnd(e)}function u(h){o.removeEventListener("load",c,!1),o.removeEventListener("error",u,!1),i&&i(h),s.manager.itemError(e),s.manager.itemEnd(e)}return o.addEventListener("load",c,!1),o.addEventListener("error",u,!1),e.substr(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}},Vh=class extends Lr{constructor(e){super(e)}load(e,t,n,i){let s=new Ca,a=new bc(this.manager);a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function c(u){a.load(e[u],function(h){s.images[u]=h,o++,o===6&&(s.needsUpdate=!0,t&&t(s))},void 0,i)}for(let u=0;u<e.length;++u)c(u);return s}};var Wh=class extends Lr{constructor(e){super(e)}load(e,t,n,i){let s=new Ei,a=new bc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o;let c=e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0;s.format=c?Ps:Jn,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},qi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,c=s-1,u;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),u=n[i]-a,u<0)o=i+1;else if(u>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(s-1);let h=n[i],m=n[i+1]-h,v=(a-h)/m;return(i+v)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),c=t||(a.isVector2?new be:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new C,i=[],s=[],a=[],o=new C,c=new st;for(let v=0;v<=e;v++){let y=v/e;i[v]=this.getTangentAt(y,new C),i[v].normalize()}s[0]=new C,a[0]=new C;let u=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),m=Math.abs(i[0].z);h<=u&&(u=h,n.set(1,0,0)),d<=u&&(u=d,n.set(0,1,0)),m<=u&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let v=1;v<=e;v++){if(s[v]=s[v-1].clone(),a[v]=a[v-1].clone(),o.crossVectors(i[v-1],i[v]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(Oi(i[v-1].dot(i[v]),-1,1));s[v].applyMatrix4(c.makeRotationAxis(o,y))}a[v].crossVectors(i[v],s[v])}if(t===!0){let v=Math.acos(Oi(s[0].dot(s[e]),-1,1));v/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(v=-v);for(let y=1;y<=e;y++)s[y].applyMatrix4(c.makeRotationAxis(i[y],v*y)),a[y].crossVectors(i[y],s[y])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ba=class extends qi{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let n=t||new be,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=c-this.aX,v=u-this.aY;c=m*h-v*d+this.aX,u=m*d+v*h+this.aY}return n.set(c,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}};Ba.prototype.isEllipseCurve=!0;var _c=class extends Ba{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.type="ArcCurve"}};_c.prototype.isArcCurve=!0;function Pf(){let r=0,e=0,t=0,n=0;function i(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,u){i(a,o,u*(o-s),u*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,u,h,d){let m=(a-s)/u-(o-s)/(u+h)+(o-a)/h,v=(o-a)/h-(c-a)/(h+d)+(c-o)/d;m*=h,v*=h,i(a,o,m,v)},calc:function(s){let a=s*s,o=a*s;return r+e*s+t*a+n*o}}}var Zl=new C,nh=new Pf,ih=new Pf,rh=new Pf,Ec=class extends qi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let u,h;this.closed||o>0?u=i[(o-1)%s]:(Zl.subVectors(i[0],i[1]).add(i[0]),u=Zl);let d=i[o%s],m=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Zl.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Zl),this.curveType==="centripetal"||this.curveType==="chordal"){let v=this.curveType==="chordal"?.5:.25,y=Math.pow(u.distanceToSquared(d),v),x=Math.pow(d.distanceToSquared(m),v),A=Math.pow(m.distanceToSquared(h),v);x<1e-4&&(x=1),y<1e-4&&(y=x),A<1e-4&&(A=x),nh.initNonuniformCatmullRom(u.x,d.x,m.x,h.x,y,x,A),ih.initNonuniformCatmullRom(u.y,d.y,m.y,h.y,y,x,A),rh.initNonuniformCatmullRom(u.z,d.z,m.z,h.z,y,x,A)}else this.curveType==="catmullrom"&&(nh.initCatmullRom(u.x,d.x,m.x,h.x,this.tension),ih.initCatmullRom(u.y,d.y,m.y,h.y,this.tension),rh.initCatmullRom(u.z,d.z,m.z,h.z,this.tension));return n.set(nh.calc(c),ih.calc(c),rh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ec.prototype.isCatmullRomCurve3=!0;function Um(r,e,t,n,i){let s=(n-e)*.5,a=(i-t)*.5,o=r*r,c=r*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*r+t}function Qb(r,e){let t=1-r;return t*t*e}function e_(r,e){return 2*(1-r)*r*e}function t_(r,e){return r*r*e}function Co(r,e,t,n){return Qb(r,e)+e_(r,t)+t_(r,n)}function n_(r,e){let t=1-r;return t*t*t*e}function i_(r,e){let t=1-r;return 3*t*t*r*e}function r_(r,e){return 3*(1-r)*r*r*e}function s_(r,e){return r*r*r*e}function Po(r,e,t,n,i){return n_(r,e)+i_(r,t)+r_(r,n)+s_(r,i)}var Wo=class extends qi{constructor(e=new be,t=new be,n=new be,i=new be){super(),this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new be){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Po(e,i.x,s.x,a.x,o.x),Po(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};Wo.prototype.isCubicBezierCurve=!0;var Sc=class extends qi{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Po(e,i.x,s.x,a.x,o.x),Po(e,i.y,s.y,a.y,o.y),Po(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};Sc.prototype.isCubicBezierCurve3=!0;var Na=class extends qi{constructor(e=new be,t=new be){super(),this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t){let n=t||new be;return n.copy(this.v2).sub(this.v1).normalize(),n}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};Na.prototype.isLineCurve=!0;var qh=class extends qi{constructor(e=new C,t=new C){super(),this.type="LineCurve3",this.isLineCurve3=!0,this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends qi{constructor(e=new be,t=new be,n=new be){super(),this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Co(e,i.x,s.x,a.x),Co(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};qo.prototype.isQuadraticBezierCurve=!0;var Tc=class extends qi{constructor(e=new C,t=new C,n=new C){super(),this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Co(e,i.x,s.x,a.x),Co(e,i.y,s.y,a.y),Co(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};Tc.prototype.isQuadraticBezierCurve3=!0;var Xo=class extends qi{constructor(e=[]){super(),this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,c=i[a===0?a:a-1],u=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Um(o,c.x,u.x,h.x,d.x),Um(o,c.y,u.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new be().fromArray(i))}return this}};Xo.prototype.isSplineCurve=!0;var a_=Object.freeze({__proto__:null,ArcCurve:_c,CatmullRomCurve3:Ec,CubicBezierCurve:Wo,CubicBezierCurve3:Sc,EllipseCurve:Ba,LineCurve:Na,LineCurve3:qh,QuadraticBezierCurve:qo,QuadraticBezierCurve3:Tc,SplineCurve:Xo}),Xh=class extends qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);e.equals(t)||this.curves.push(new Na(t,e))}getPoint(e){let t=e*this.getLength(),n=this.getCurveLengths(),i=0;for(;i<n.length;){if(n[i]>=t){let s=n[i]-t,a=this.curves[i],o=a.getLength(),c=o===0?0:1-s/o;return a.getPointAt(c)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a&&a.isEllipseCurve?e*2:a&&(a.isLineCurve||a.isLineCurve3)?1:a&&a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let u=0;u<c.length;u++){let h=c[u];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new a_[i.type]().fromJSON(i))}return this}},Ga=class extends Xh{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Na(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new qo(this.currentPoint.clone(),new be(e,t),new be(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Wo(this.currentPoint.clone(),new be(e,t),new be(n,i),new be(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Xo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,c){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,n,i,s,a,o,c),this}absellipse(e,t,n,i,s,a,o,c){let u=new Ba(e,t,n,i,s,a,o,c);if(this.curves.length>0){let d=u.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ds=class extends Ga{constructor(e){super(e),this.uuid=vr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ga().fromJSON(i))}return this}},rr=class extends Tn{constructor(e,t=1){super(),this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e){return super.copy(e),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};rr.prototype.isLight=!0;var Yh=class extends rr{constructor(e,t,n){super(e,n),this.type="HemisphereLight",this.position.copy(Tn.DefaultUp),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e){return rr.prototype.copy.call(this,e),this.groundColor.copy(e.groundColor),this}};Yh.prototype.isHemisphereLight=!0;var Vm=new st,Wm=new C,qm=new C,Yo=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.mapSize=new be(512,512),this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pa,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Wm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wm),qm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qm),t.updateMatrixWorld(),Vm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vm),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(t.projectionMatrix),n.multiply(t.matrixWorldInverse)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ac=class extends Yo{constructor(){super(new di(50,1,.5,500)),this.focus=1}updateMatrices(e){let t=this.camera,n=uh*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}};Ac.prototype.isSpotLightShadow=!0;var Zh=class extends rr{constructor(e,t,n=0,i=Math.PI/3,s=0,a=1){super(e,t),this.type="SpotLight",this.position.copy(Tn.DefaultUp),this.updateMatrix(),this.target=new Tn,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.shadow=new Ac}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};Zh.prototype.isSpotLight=!0;var Xm=new st,_o=new C,sh=new C,Rc=class extends Yo{constructor(){super(new di(90,1,.5,500)),this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new Bt(2,1,1,1),new Bt(0,1,1,1),new Bt(3,1,1,1),new Bt(1,1,1,1),new Bt(3,0,1,1),new Bt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),_o.setFromMatrixPosition(e.matrixWorld),n.position.copy(_o),sh.copy(n.position),sh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(sh),n.updateMatrixWorld(),i.makeTranslation(-_o.x,-_o.y,-_o.z),Xm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xm)}};Rc.prototype.isPointLightShadow=!0;var jh=class extends rr{constructor(e,t,n=0,i=1){super(e,t),this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Rc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}};jh.prototype.isPointLight=!0;var Lc=class extends Ds{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};Lc.prototype.isOrthographicCamera=!0;var Cc=class extends Yo{constructor(){super(new Lc(-5,5,5,-5,.5,500))}};Cc.prototype.isDirectionalLightShadow=!0;var Jh=class extends rr{constructor(e,t){super(e,t),this.type="DirectionalLight",this.position.copy(Tn.DefaultUp),this.updateMatrix(),this.target=new Tn,this.shadow=new Cc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};Jh.prototype.isDirectionalLight=!0;var Kh=class extends rr{constructor(e,t){super(e,t),this.type="AmbientLight"}};Kh.prototype.isAmbientLight=!0;var $h=class extends rr{constructor(e,t,n=10,i=10){super(e,t),this.type="RectAreaLight",this.width=n,this.height=i}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}};$h.prototype.isRectAreaLight=!0;var Pc=class{constructor(){this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new C)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,s=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*i),t.addScaledVector(a[2],.488603*s),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*i)),t.addScaledVector(a[5],1.092548*(i*s)),t.addScaledVector(a[6],.315392*(3*s*s-1)),t.addScaledVector(a[7],1.092548*(n*s)),t.addScaledVector(a[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,s=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*i),t.addScaledVector(a[2],2*.511664*s),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*i),t.addScaledVector(a[5],2*.429043*i*s),t.addScaledVector(a[6],.743125*s*s-.247708),t.addScaledVector(a[7],2*.429043*n*s),t.addScaledVector(a[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,s=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-i*i)}};Pc.prototype.isSphericalHarmonics3=!0;var Zo=class extends rr{constructor(e=new Pc,t=1){super(void 0,t),this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}};Zo.prototype.isLightProbe=!0;var Qh=class{static decodeText(e){if(typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.substr(0,t+1)}},Oa=class extends An{constructor(){super(),this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}clone(){return new this.constructor().copy(this)}toJSON(){let e=super.toJSON(this);return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};Oa.prototype.isInstancedBufferGeometry=!0;var Ua=class extends kt{constructor(e,t,n,i){typeof n=="number"&&(i=n,n=!1,console.error("THREE.InstancedBufferAttribute: The constructor now expects normalized as the third argument.")),super(e,t,n),this.meshPerAttribute=i||1}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};Ua.prototype.isInstancedBufferAttribute=!0;var ef=class extends Lr{constructor(e){super(e),typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ha.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){Ha.add(e,c),t&&t(c),s.manager.itemEnd(e)}).catch(function(c){i&&i(c),s.manager.itemError(e),s.manager.itemEnd(e)}),s.manager.itemStart(e)}};ef.prototype.isImageBitmapLoader=!0;var tf=class{constructor(){this.type="ShapePath",this.color=new Ye,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Ga,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,s,a){return this.currentPath.bezierCurveTo(e,t,n,i,s,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e,t){function n(f){let H=[];for(let F=0,D=f.length;F<D;F++){let E=f[F],G=new ds;G.curves=E.curves,H.push(G)}return H}function i(f,H){let F=H.length,D=!1;for(let E=F-1,G=0;G<F;E=G++){let J=H[E],ee=H[G],te=ee.x-J.x,ne=ee.y-J.y;if(Math.abs(ne)>Number.EPSILON){if(ne<0&&(J=H[G],te=-te,ee=H[E],ne=-ne),f.y<J.y||f.y>ee.y)continue;if(f.y===J.y){if(f.x===J.x)return!0}else{let ie=ne*(f.x-J.x)-te*(f.y-J.y);if(ie===0)return!0;if(ie<0)continue;D=!D}}else{if(f.y!==J.y)continue;if(ee.x<=f.x&&f.x<=J.x||J.x<=f.x&&f.x<=ee.x)return!0}}return D}let s=Ur.isClockWise,a=this.subPaths;if(a.length===0)return[];if(t===!0)return n(a);let o,c,u,h=[];if(a.length===1)return c=a[0],u=new ds,u.curves=c.curves,h.push(u),h;let d=!s(a[0].getPoints());d=e?!d:d;let m=[],v=[],y=[],x=0,A;v[x]=void 0,y[x]=[];for(let f=0,H=a.length;f<H;f++)c=a[f],A=c.getPoints(),o=s(A),o=e?!o:o,o?(!d&&v[x]&&x++,v[x]={s:new ds,p:A},v[x].s.curves=c.curves,d&&x++,y[x]=[]):y[x].push({h:c,p:A[0]});if(!v[0])return n(a);if(v.length>1){let f=!1,H=[];for(let F=0,D=v.length;F<D;F++)m[F]=[];for(let F=0,D=v.length;F<D;F++){let E=y[F];for(let G=0;G<E.length;G++){let J=E[G],ee=!0;for(let te=0;te<v.length;te++)i(J.p,v[te].p)&&(F!==te&&H.push({froms:F,tos:te,hole:G}),ee?(ee=!1,m[te].push(J)):f=!0);ee&&m[F].push(J)}}H.length>0&&(f||(y=m))}let M;for(let f=0,H=v.length;f<H;f++){u=v[f].s,h.push(u),M=y[f];for(let F=0,D=M.length;F<D;F++)u.holes.push(M[F].h)}return h}},nf=class{constructor(e){this.type="Font",this.data=e}generateShapes(e,t=100){let n=[],i=o_(e,t,this.data);for(let s=0,a=i.length;s<a;s++)Array.prototype.push.apply(n,i[s].toShapes());return n}};function o_(r,e,t){let n=Array.from(r),i=e/t.resolution,s=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*i,a=[],o=0,c=0;for(let u=0;u<n.length;u++){let h=n[u];if(h===`
`)o=0,c-=s;else{let d=l_(h,i,o,c,t);o+=d.offsetX,a.push(d.path)}}return a}function l_(r,e,t,n,i){let s=i.glyphs[r]||i.glyphs["?"];if(!s){console.error('THREE.Font: character "'+r+'" does not exists in font family '+i.familyName+".");return}let a=new tf,o,c,u,h,d,m,v,y;if(s.o){let x=s._cachedOutline||(s._cachedOutline=s.o.split(" "));for(let A=0,M=x.length;A<M;)switch(x[A++]){case"m":o=x[A++]*e+t,c=x[A++]*e+n,a.moveTo(o,c);break;case"l":o=x[A++]*e+t,c=x[A++]*e+n,a.lineTo(o,c);break;case"q":u=x[A++]*e+t,h=x[A++]*e+n,d=x[A++]*e+t,m=x[A++]*e+n,a.quadraticCurveTo(d,m,u,h);break;case"b":u=x[A++]*e+t,h=x[A++]*e+n,d=x[A++]*e+t,m=x[A++]*e+n,v=x[A++]*e+t,y=x[A++]*e+n,a.bezierCurveTo(d,m,v,y,u,h);break}}return{offsetX:s.ha*e,path:a}}nf.prototype.isFont=!0;var jl,c_={getContext:function(){return jl===void 0&&(jl=new(window.AudioContext||window.webkitAudioContext)),jl},setContext:function(r){jl=r}},rf=class extends Lr{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new Uh(this.manager);a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{let c=o.slice(0);c_.getContext().decodeAudioData(c,function(h){t(h)})}catch(c){i?i(c):console.error(c),s.manager.itemError(e)}},n,i)}},sf=class extends Zo{constructor(e,t,n=1){super(void 0,n);let i=new Ye().set(e),s=new Ye().set(t),a=new C(i.r,i.g,i.b),o=new C(s.r,s.g,s.b),c=Math.sqrt(Math.PI),u=c*Math.sqrt(.75);this.sh.coefficients[0].copy(a).add(o).multiplyScalar(c),this.sh.coefficients[1].copy(a).sub(o).multiplyScalar(u)}};sf.prototype.isHemisphereLightProbe=!0;var af=class extends Zo{constructor(e,t=1){super(void 0,t);let n=new Ye().set(e);this.sh.coefficients[0].set(n.r,n.g,n.b).multiplyScalar(2*Math.sqrt(Math.PI))}};af.prototype.isAmbientLightProbe=!0;var of=class extends Tn{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source.stop(),this.source.onended=null,this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){if(this.detune=e,this.source.detune!==void 0)return this.isPlaying===!0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}};var lf=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},cf=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,a;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,u=t+t;c!==u;++c)if(n[c]!==n[c+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,a=i;s!==a;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){Sn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let a=this._workIndex*s;Sn.multiplyQuaternionsFlat(e,a,e,t,e,n),Sn.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,s){let a=1-i;for(let o=0;o!==s;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},Df="\\[\\]\\.:\\/",u_=new RegExp("["+Df+"]","g"),zf="[^"+Df+"]",h_="[^"+Df.replace("\\.","")+"]",f_=/((?:WC+[\/:])*)/.source.replace("WC",zf),d_=/(WCOD+)?/.source.replace("WCOD",h_),p_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zf),m_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zf),g_=new RegExp("^"+f_+d_+p_+m_+"$"),v_=["material","materials","bones"],uf=class{constructor(e,t,n){let i=n||zn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zn=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName)||e,this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(u_,"")}static parseTrackName(e){let t=g_.exec(e);if(!t)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);v_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(!t||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.node[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName)||this.rootNode,this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.error("THREE.PropertyBinding: Trying to update node for track: "+this.path+" but it wasn't found.");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[i];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(e.geometry.isBufferGeometry){if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}else{console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences on THREE.Geometry. Use THREE.BufferGeometry instead.",this);return}}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zn.Composite=uf;zn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zn.prototype.GetterByBindingType=[zn.prototype._getValue_direct,zn.prototype._getValue_array,zn.prototype._getValue_arrayElement,zn.prototype._getValue_toArray];zn.prototype.SetterByBindingTypeAndVersioning=[[zn.prototype._setValue_direct,zn.prototype._setValue_direct_setNeedsUpdate,zn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zn.prototype._setValue_array,zn.prototype._setValue_array_setNeedsUpdate,zn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zn.prototype._setValue_arrayElement,zn.prototype._setValue_arrayElement_setNeedsUpdate,zn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zn.prototype._setValue_fromArray,zn.prototype._setValue_fromArray_setNeedsUpdate,zn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hf=class{constructor(){this.uuid=vr(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,s=this._bindings,a=s.length,o,c=e.length,u=this.nCachedObjects_;for(let h=0,d=arguments.length;h!==d;++h){let m=arguments[h],v=m.uuid,y=t[v];if(y===void 0){y=c++,t[v]=y,e.push(m);for(let x=0,A=a;x!==A;++x)s[x].push(new zn(m,n[x],i[x]))}else if(y<u){o=e[y];let x=--u,A=e[x];t[A.uuid]=y,e[y]=A,t[v]=x,e[x]=m;for(let M=0,f=a;M!==f;++M){let H=s[M],F=H[x],D=H[y];H[y]=F,D===void 0&&(D=new zn(m,n[M],i[M])),H[x]=D}}else e[y]!==o&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=u}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let c=arguments[a],u=c.uuid,h=t[u];if(h!==void 0&&h>=s){let d=s++,m=e[d];t[m.uuid]=h,e[h]=m,t[u]=d,e[d]=c;for(let v=0,y=i;v!==y;++v){let x=n[v],A=x[d],M=x[h];x[h]=A,x[d]=M}}}this.nCachedObjects_=s}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_,a=e.length;for(let o=0,c=arguments.length;o!==c;++o){let u=arguments[o],h=u.uuid,d=t[h];if(d!==void 0)if(delete t[h],d<s){let m=--s,v=e[m],y=--a,x=e[y];t[v.uuid]=d,e[d]=v,t[x.uuid]=m,e[m]=x,e.pop();for(let A=0,M=i;A!==M;++A){let f=n[A],H=f[m],F=f[y];f[d]=H,f[m]=F,f.pop()}}else{let m=--a,v=e[m];m>0&&(t[v.uuid]=d),e[d]=v,e.pop();for(let y=0,x=i;y!==x;++y){let A=n[y];A[d]=A[m],A.pop()}}}this.nCachedObjects_=s}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],s=this._bindings;if(i!==void 0)return s[i];let a=this._paths,o=this._parsedPaths,c=this._objects,u=c.length,h=this.nCachedObjects_,d=new Array(u);i=s.length,n[e]=i,a.push(e),o.push(t),s.push(d);for(let m=h,v=c.length;m!==v;++m){let y=c[m];d[m]=new zn(y,e,t)}return d}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,s=this._parsedPaths,a=this._bindings,o=a.length-1,c=a[o],u=e[o];t[u]=n,a[n]=c,a.pop(),s[n]=s[o],s.pop(),i[n]=i[o],i.pop()}}};hf.prototype.isAnimationObjectGroup=!0;var ff=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,a=s.length,o=new Array(a),c={endingStart:Sa,endingEnd:Sa};for(let u=0;u!==a;++u){let h=s[u].createInterpolant(null);o[u]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Jx,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,s=e._clip.duration,a=s/i,o=i/s;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,u=o.sampleValues;return c[0]=s,c[1]=s+n,u[0]=e/a,u[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let c=(e-s)*n;if(c<0||n===0)return;this._startTime=null,t=n*c}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,u=this._propertyBindings;switch(this.blendMode){case t0:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(a),u[h].accumulateAdditive(o);break;case Lf:default:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(a),u[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,a=n===Kx;if(e===0)return s===-1?i:a&&(s&1)===1?t-i:i;if(n===jx){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,s+=Math.abs(o);let c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let u=e<0;this._setEndings(u,!u,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Ta,i.endingEnd=Ta):(e?i.endingStart=this.zeroSlopeAtStart?Ta:Sa:i.endingStart=rc,t?i.endingEnd=this.zeroSlopeAtEnd?Ta:Sa:i.endingEnd=rc)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=s,c[0]=t,o[1]=s+e,c[1]=n,this}},df=class extends Vr{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,u=this._bindingsByRootAndName,h=u[c];h===void 0&&(h={},u[c]=h);for(let d=0;d!==s;++d){let m=i[d],v=m.name,y=h[v];if(y!==void 0)a[d]=y;else{if(y=a[d],y!==void 0){y._cacheIndex===null&&(++y.referenceCount,this._addInactiveBinding(y,c,v));continue}let x=t&&t._propertyBindings[d].binding.parsedPath;y=new cf(zn.create(n,v,x),m.ValueTypeName,m.getValueSize()),++y.referenceCount,this._addInactiveBinding(y,c,v),a[d]=y}o[d].resultBuffer=y.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],c=o.knownActions,u=c[c.length-1],h=e._byClipCacheIndex;u._byClipCacheIndex=h,c[h]=u,c.pop(),e._byClipCacheIndex=null;let d=o.actionByRoot,m=(e._localRoot||this._root).uuid;delete d[m],c.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[i],c=t[t.length-1],u=e._cacheIndex;c._cacheIndex=u,t[u]=c,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new yc(new Float32Array(2),new Float32Array(2),1,this._controlInterpolantsResultBuffer),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,a=typeof e=="string"?Mc.findByName(i,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],u=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Lf),c!==void 0){let d=c.actionByRoot[s];if(d!==void 0&&d.blendMode===n)return d;u=c.knownActions[0],a===null&&(a=u._clip)}if(a===null)return null;let h=new ff(this,a,t,n);return this._bindAction(h,u),this._addInactiveAction(h,o,s),h}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?Mc.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let u=0;u!==n;++u)t[u]._update(i,e,s,a);let o=this._bindings,c=this._nActiveBindings;for(let u=0;u!==c;++u)o[u].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let a=s.knownActions;for(let o=0,c=a.length;o!==c;++o){let u=a[o];this._deactivateAction(u);let h=u._cacheIndex,d=t[t.length-1];u._cacheIndex=null,u._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(u)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let a in s){let o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};df.prototype._controlInterpolantsResultBuffer=new Float32Array(1);var pf=class r{constructor(e){typeof e=="string"&&(console.warn("THREE.Uniform: Type parameter is no longer needed."),e=arguments[1]),this.value=e}clone(){return new r(this.value.clone===void 0?this.value:this.value.clone())}},mf=class extends zs{constructor(e,t,n=1){super(e,t),this.meshPerAttribute=n||1}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};mf.prototype.isInstancedInterleavedBuffer=!0;var gf=class{constructor(e,t,n,i,s){this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=s,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}};gf.prototype.isGLBufferAttribute=!0;var Dc=class{constructor(e,t,n=0,i=1/0){this.ray=new Wr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ac,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t&&t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t&&t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!1,n=[]){return vf(e,this,n,t),n.sort(Ym),n}intersectObjects(e,t=!1,n=[]){for(let i=0,s=e.length;i<s;i++)vf(e[i],this,n,t);return n.sort(Ym),n}};function Ym(r,e){return r.distance-e.distance}function vf(r,e,t,n){if(r.layers.test(e.layers)&&r.raycast(e,t),n===!0){let i=r.children;for(let s=0,a=i.length;s<a;s++)vf(i[s],e,t,!0)}}var Zm=new be,ks=class{constructor(e=new be(1/0,1/0),t=new be(-1/0,-1/0)){this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return e===void 0&&(console.warn("THREE.Box2: .getCenter() target is now required"),e=new be),this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return e===void 0&&(console.warn("THREE.Box2: .getSize() target is now required"),e=new be),this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t===void 0&&(console.warn("THREE.Box2: .getParameter() target is now required"),t=new be),t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y)}clampPoint(e,t){return t===void 0&&(console.warn("THREE.Box2: .clampPoint() target is now required"),t=new be),t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return Zm.copy(e).clamp(this.min,this.max).sub(e).length()}intersect(e){return this.min.max(e.min),this.max.min(e.max),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};ks.prototype.isBox2=!0;var jm=new C,Jl=new C,xf=class{constructor(e=new C,t=new C){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e===void 0&&(console.warn("THREE.Line3: .getCenter() target is now required"),e=new C),e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e===void 0&&(console.warn("THREE.Line3: .delta() target is now required"),e=new C),e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return t===void 0&&(console.warn("THREE.Line3: .at() target is now required"),t=new C),this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){jm.subVectors(e,this.start),Jl.subVectors(this.end,this.start);let n=Jl.dot(Jl),s=Jl.dot(jm)/n;return t&&(s=Oi(s,0,1)),s}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return n===void 0&&(console.warn("THREE.Line3: .closestPointToPoint() target is now required"),n=new C),this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},yf=class extends Tn{constructor(e){super(),this.material=e,this.render=function(){},this.hasPositions=!1,this.hasNormals=!1,this.hasColors=!1,this.hasUvs=!1,this.positionArray=null,this.normalArray=null,this.colorArray=null,this.uvArray=null,this.count=0}};yf.prototype.isImmediateRenderObject=!0;var hs=new C,Kl=new st,ah=new st,wf=class extends Go{constructor(e){let t=b0(e),n=new An,i=[],s=[],a=new Ye(0,0,1),o=new Ye(0,1,0);for(let u=0;u<t.length;u++){let h=t[u];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),s.push(a.r,a.g,a.b),s.push(o.r,o.g,o.b))}n.setAttribute("position",new oi(i,3)),n.setAttribute("color",new oi(s,3));let c=new Fs({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,c),this.type="SkeletonHelper",this.isSkeletonHelper=!0,this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");ah.copy(this.root.matrixWorld).invert();for(let s=0,a=0;s<t.length;s++){let o=t[s];o.parent&&o.parent.isBone&&(Kl.multiplyMatrices(ah,o.matrixWorld),hs.setFromMatrixPosition(Kl),i.setXYZ(a,hs.x,hs.y,hs.z),Kl.multiplyMatrices(ah,o.parent.matrixWorld),hs.setFromMatrixPosition(Kl),i.setXYZ(a+1,hs.x,hs.y,hs.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}};function b0(r){let e=[];r&&r.isBone&&e.push(r);for(let t=0;t<r.children.length;t++)e.push.apply(e,b0(r.children[t]));return e}var Mf=class extends Go{constructor(e=10,t=10,n=4473924,i=8947848){n=new Ye(n),i=new Ye(i);let s=t/2,a=e/t,o=e/2,c=[],u=[];for(let m=0,v=0,y=-o;m<=t;m++,y+=a){c.push(-o,0,y,o,0,y),c.push(y,0,-o,y,0,o);let x=m===s?n:i;x.toArray(u,v),v+=3,x.toArray(u,v),v+=3,x.toArray(u,v),v+=3,x.toArray(u,v),v+=3}let h=new An;h.setAttribute("position",new oi(c,3)),h.setAttribute("color",new oi(u,3));let d=new Fs({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}};var x_=new Float32Array(1),K_=new Int32Array(x_.buffer);var Ql=4,Do=8,$_=Math.pow(2,Do),_0=[.125,.215,.35,.446,.526,.582],y_=Do-Ql+1+_0.length;var Q_={[Va]:0,[Cf]:1,[i0]:2,[r0]:3,[s0]:4,[a0]:5,[n0]:6},w_=new Io({side:fi,depthWrite:!1,depthTest:!1}),e2=new Xn(new ko,w_);var{_lodPlanes:t2,_sizeLods:n2,_sigmas:i2}=M_();var Cs=(1+Math.sqrt(5))/2,Ea=1/Cs,r2=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,Cs,Ea),new C(0,Cs,-Ea),new C(Ea,0,Cs),new C(-Ea,0,Cs),new C(Cs,Ea,0),new C(-Cs,Ea,0)];function M_(){let r=[],e=[],t=[],n=Do;for(let i=0;i<y_;i++){let s=Math.pow(2,n);e.push(s);let a=1/s;i>Do-Ql?a=_0[i-Do+Ql-1]:i==0&&(a=0),t.push(a);let o=1/(s-1),c=-o/2,u=1+o/2,h=[c,c,u,c,u,u,c,c,u,u,c,u],d=6,m=6,v=3,y=2,x=1,A=new Float32Array(v*m*d),M=new Float32Array(y*m*d),f=new Float32Array(x*m*d);for(let F=0;F<d;F++){let D=F%3*2/3-1,E=F>2?0:-1,G=[D,E,0,D+2/3,E,0,D+2/3,E+1,0,D,E,0,D+2/3,E+1,0,D,E+1,0];A.set(G,v*m*F),M.set(h,y*m*F);let J=[F,F,F,F,F,F];f.set(J,x*m*F)}let H=new An;H.setAttribute("position",new kt(A,v)),H.setAttribute("uv",new kt(M,y)),H.setAttribute("faceIndex",new kt(f,x)),r.push(H),n>Ql&&n--}return{_lodPlanes:r,_sizeLods:e,_sigmas:t}}qi.create=function(r,e){return console.log("THREE.Curve.create() has been deprecated"),r.prototype=Object.create(qi.prototype),r.prototype.constructor=r,r.prototype.getPoint=e,r};Ga.prototype.fromPoints=function(r){return console.warn("THREE.Path: .fromPoints() has been renamed to .setFromPoints()."),this.setFromPoints(r)};Mf.prototype.setColors=function(){console.error("THREE.GridHelper: setColors() has been deprecated, pass them in the constructor instead.")};wf.prototype.update=function(){console.error("THREE.SkeletonHelper: update() no longer needs to be called.")};Lr.prototype.extractUrlBase=function(r){return console.warn("THREE.Loader: .extractUrlBase() has been deprecated. Use THREE.LoaderUtils.extractUrlBase() instead."),Qh.extractUrlBase(r)};Lr.Handlers={add:function(){console.error("THREE.Loader: Handlers.add() has been removed. Use LoadingManager.addHandler() instead.")},get:function(){console.error("THREE.Loader: Handlers.get() has been removed. Use LoadingManager.getHandler() instead.")}};ks.prototype.center=function(r){return console.warn("THREE.Box2: .center() has been renamed to .getCenter()."),this.getCenter(r)};ks.prototype.empty=function(){return console.warn("THREE.Box2: .empty() has been renamed to .isEmpty()."),this.isEmpty()};ks.prototype.isIntersectionBox=function(r){return console.warn("THREE.Box2: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(r)};ks.prototype.size=function(r){return console.warn("THREE.Box2: .size() has been renamed to .getSize()."),this.getSize(r)};Wi.prototype.center=function(r){return console.warn("THREE.Box3: .center() has been renamed to .getCenter()."),this.getCenter(r)};Wi.prototype.empty=function(){return console.warn("THREE.Box3: .empty() has been renamed to .isEmpty()."),this.isEmpty()};Wi.prototype.isIntersectionBox=function(r){return console.warn("THREE.Box3: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(r)};Wi.prototype.isIntersectionSphere=function(r){return console.warn("THREE.Box3: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(r)};Wi.prototype.size=function(r){return console.warn("THREE.Box3: .size() has been renamed to .getSize()."),this.getSize(r)};ms.prototype.empty=function(){return console.warn("THREE.Sphere: .empty() has been renamed to .isEmpty()."),this.isEmpty()};Pa.prototype.setFromMatrix=function(r){return console.warn("THREE.Frustum: .setFromMatrix() has been renamed to .setFromProjectionMatrix()."),this.setFromProjectionMatrix(r)};xf.prototype.center=function(r){return console.warn("THREE.Line3: .center() has been renamed to .getCenter()."),this.getCenter(r)};ni.prototype.flattenToArrayOffset=function(r,e){return console.warn("THREE.Matrix3: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(r,e)};ni.prototype.multiplyVector3=function(r){return console.warn("THREE.Matrix3: .multiplyVector3() has been removed. Use vector.applyMatrix3( matrix ) instead."),r.applyMatrix3(this)};ni.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix3: .multiplyVector3Array() has been removed.")};ni.prototype.applyToBufferAttribute=function(r){return console.warn("THREE.Matrix3: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix3( matrix ) instead."),r.applyMatrix3(this)};ni.prototype.applyToVector3Array=function(){console.error("THREE.Matrix3: .applyToVector3Array() has been removed.")};ni.prototype.getInverse=function(r){return console.warn("THREE.Matrix3: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(r).invert()};st.prototype.extractPosition=function(r){return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."),this.copyPosition(r)};st.prototype.flattenToArrayOffset=function(r,e){return console.warn("THREE.Matrix4: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(r,e)};st.prototype.getPosition=function(){return console.warn("THREE.Matrix4: .getPosition() has been removed. Use Vector3.setFromMatrixPosition( matrix ) instead."),new C().setFromMatrixColumn(this,3)};st.prototype.setRotationFromQuaternion=function(r){return console.warn("THREE.Matrix4: .setRotationFromQuaternion() has been renamed to .makeRotationFromQuaternion()."),this.makeRotationFromQuaternion(r)};st.prototype.multiplyToArray=function(){console.warn("THREE.Matrix4: .multiplyToArray() has been removed.")};st.prototype.multiplyVector3=function(r){return console.warn("THREE.Matrix4: .multiplyVector3() has been removed. Use vector.applyMatrix4( matrix ) instead."),r.applyMatrix4(this)};st.prototype.multiplyVector4=function(r){return console.warn("THREE.Matrix4: .multiplyVector4() has been removed. Use vector.applyMatrix4( matrix ) instead."),r.applyMatrix4(this)};st.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix4: .multiplyVector3Array() has been removed.")};st.prototype.rotateAxis=function(r){console.warn("THREE.Matrix4: .rotateAxis() has been removed. Use Vector3.transformDirection( matrix ) instead."),r.transformDirection(this)};st.prototype.crossVector=function(r){return console.warn("THREE.Matrix4: .crossVector() has been removed. Use vector.applyMatrix4( matrix ) instead."),r.applyMatrix4(this)};st.prototype.translate=function(){console.error("THREE.Matrix4: .translate() has been removed.")};st.prototype.rotateX=function(){console.error("THREE.Matrix4: .rotateX() has been removed.")};st.prototype.rotateY=function(){console.error("THREE.Matrix4: .rotateY() has been removed.")};st.prototype.rotateZ=function(){console.error("THREE.Matrix4: .rotateZ() has been removed.")};st.prototype.rotateByAxis=function(){console.error("THREE.Matrix4: .rotateByAxis() has been removed.")};st.prototype.applyToBufferAttribute=function(r){return console.warn("THREE.Matrix4: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix4( matrix ) instead."),r.applyMatrix4(this)};st.prototype.applyToVector3Array=function(){console.error("THREE.Matrix4: .applyToVector3Array() has been removed.")};st.prototype.makeFrustum=function(r,e,t,n,i,s){return console.warn("THREE.Matrix4: .makeFrustum() has been removed. Use .makePerspective( left, right, top, bottom, near, far ) instead."),this.makePerspective(r,e,n,t,i,s)};st.prototype.getInverse=function(r){return console.warn("THREE.Matrix4: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(r).invert()};Ui.prototype.isIntersectionLine=function(r){return console.warn("THREE.Plane: .isIntersectionLine() has been renamed to .intersectsLine()."),this.intersectsLine(r)};Sn.prototype.multiplyVector3=function(r){return console.warn("THREE.Quaternion: .multiplyVector3() has been removed. Use is now vector.applyQuaternion( quaternion ) instead."),r.applyQuaternion(this)};Sn.prototype.inverse=function(){return console.warn("THREE.Quaternion: .inverse() has been renamed to invert()."),this.invert()};Wr.prototype.isIntersectionBox=function(r){return console.warn("THREE.Ray: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(r)};Wr.prototype.isIntersectionPlane=function(r){return console.warn("THREE.Ray: .isIntersectionPlane() has been renamed to .intersectsPlane()."),this.intersectsPlane(r)};Wr.prototype.isIntersectionSphere=function(r){return console.warn("THREE.Ray: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(r)};_i.prototype.area=function(){return console.warn("THREE.Triangle: .area() has been renamed to .getArea()."),this.getArea()};_i.prototype.barycoordFromPoint=function(r,e){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),this.getBarycoord(r,e)};_i.prototype.midpoint=function(r){return console.warn("THREE.Triangle: .midpoint() has been renamed to .getMidpoint()."),this.getMidpoint(r)};_i.prototypenormal=function(r){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),this.getNormal(r)};_i.prototype.plane=function(r){return console.warn("THREE.Triangle: .plane() has been renamed to .getPlane()."),this.getPlane(r)};_i.barycoordFromPoint=function(r,e,t,n,i){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),_i.getBarycoord(r,e,t,n,i)};_i.normal=function(r,e,t,n){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),_i.getNormal(r,e,t,n)};ds.prototype.extractAllPoints=function(r){return console.warn("THREE.Shape: .extractAllPoints() has been removed. Use .extractPoints() instead."),this.extractPoints(r)};ds.prototype.extrude=function(r){return console.warn("THREE.Shape: .extrude() has been removed. Use ExtrudeGeometry() instead."),new Fa(this,r)};ds.prototype.makeGeometry=function(r){return console.warn("THREE.Shape: .makeGeometry() has been removed. Use ShapeGeometry() instead."),new Rh(this,r)};be.prototype.fromAttribute=function(r,e,t){return console.warn("THREE.Vector2: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(r,e,t)};be.prototype.distanceToManhattan=function(r){return console.warn("THREE.Vector2: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(r)};be.prototype.lengthManhattan=function(){return console.warn("THREE.Vector2: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};C.prototype.setEulerFromRotationMatrix=function(){console.error("THREE.Vector3: .setEulerFromRotationMatrix() has been removed. Use Euler.setFromRotationMatrix() instead.")};C.prototype.setEulerFromQuaternion=function(){console.error("THREE.Vector3: .setEulerFromQuaternion() has been removed. Use Euler.setFromQuaternion() instead.")};C.prototype.getPositionFromMatrix=function(r){return console.warn("THREE.Vector3: .getPositionFromMatrix() has been renamed to .setFromMatrixPosition()."),this.setFromMatrixPosition(r)};C.prototype.getScaleFromMatrix=function(r){return console.warn("THREE.Vector3: .getScaleFromMatrix() has been renamed to .setFromMatrixScale()."),this.setFromMatrixScale(r)};C.prototype.getColumnFromMatrix=function(r,e){return console.warn("THREE.Vector3: .getColumnFromMatrix() has been renamed to .setFromMatrixColumn()."),this.setFromMatrixColumn(e,r)};C.prototype.applyProjection=function(r){return console.warn("THREE.Vector3: .applyProjection() has been removed. Use .applyMatrix4( m ) instead."),this.applyMatrix4(r)};C.prototype.fromAttribute=function(r,e,t){return console.warn("THREE.Vector3: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(r,e,t)};C.prototype.distanceToManhattan=function(r){return console.warn("THREE.Vector3: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(r)};C.prototype.lengthManhattan=function(){return console.warn("THREE.Vector3: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};Bt.prototype.fromAttribute=function(r,e,t){return console.warn("THREE.Vector4: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(r,e,t)};Bt.prototype.lengthManhattan=function(){return console.warn("THREE.Vector4: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};Tn.prototype.getChildByName=function(r){return console.warn("THREE.Object3D: .getChildByName() has been renamed to .getObjectByName()."),this.getObjectByName(r)};Tn.prototype.renderDepth=function(){console.warn("THREE.Object3D: .renderDepth has been removed. Use .renderOrder, instead.")};Tn.prototype.translate=function(r,e){return console.warn("THREE.Object3D: .translate() has been removed. Use .translateOnAxis( axis, distance ) instead."),this.translateOnAxis(e,r)};Tn.prototype.getWorldRotation=function(){console.error("THREE.Object3D: .getWorldRotation() has been removed. Use THREE.Object3D.getWorldQuaternion( target ) instead.")};Tn.prototype.applyMatrix=function(r){return console.warn("THREE.Object3D: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(r)};Object.defineProperties(Tn.prototype,{eulerOrder:{get:function(){return console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order},set:function(r){console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order=r}},useQuaternion:{get:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")},set:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")}}});Xn.prototype.setDrawMode=function(){console.error("THREE.Mesh: .setDrawMode() has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")};Object.defineProperties(Xn.prototype,{drawMode:{get:function(){return console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode."),$x},set:function(){console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")}}});gc.prototype.initBones=function(){console.error("THREE.SkinnedMesh: initBones() has been removed.")};di.prototype.setLens=function(r,e){console.warn("THREE.PerspectiveCamera.setLens is deprecated. Use .setFocalLength and .filmGauge for a photographic setup."),e!==void 0&&(this.filmGauge=e),this.setFocalLength(r)};Object.defineProperties(rr.prototype,{onlyShadow:{set:function(){console.warn("THREE.Light: .onlyShadow has been removed.")}},shadowCameraFov:{set:function(r){console.warn("THREE.Light: .shadowCameraFov is now .shadow.camera.fov."),this.shadow.camera.fov=r}},shadowCameraLeft:{set:function(r){console.warn("THREE.Light: .shadowCameraLeft is now .shadow.camera.left."),this.shadow.camera.left=r}},shadowCameraRight:{set:function(r){console.warn("THREE.Light: .shadowCameraRight is now .shadow.camera.right."),this.shadow.camera.right=r}},shadowCameraTop:{set:function(r){console.warn("THREE.Light: .shadowCameraTop is now .shadow.camera.top."),this.shadow.camera.top=r}},shadowCameraBottom:{set:function(r){console.warn("THREE.Light: .shadowCameraBottom is now .shadow.camera.bottom."),this.shadow.camera.bottom=r}},shadowCameraNear:{set:function(r){console.warn("THREE.Light: .shadowCameraNear is now .shadow.camera.near."),this.shadow.camera.near=r}},shadowCameraFar:{set:function(r){console.warn("THREE.Light: .shadowCameraFar is now .shadow.camera.far."),this.shadow.camera.far=r}},shadowCameraVisible:{set:function(){console.warn("THREE.Light: .shadowCameraVisible has been removed. Use new THREE.CameraHelper( light.shadow.camera ) instead.")}},shadowBias:{set:function(r){console.warn("THREE.Light: .shadowBias is now .shadow.bias."),this.shadow.bias=r}},shadowDarkness:{set:function(){console.warn("THREE.Light: .shadowDarkness has been removed.")}},shadowMapWidth:{set:function(r){console.warn("THREE.Light: .shadowMapWidth is now .shadow.mapSize.width."),this.shadow.mapSize.width=r}},shadowMapHeight:{set:function(r){console.warn("THREE.Light: .shadowMapHeight is now .shadow.mapSize.height."),this.shadow.mapSize.height=r}}});Object.defineProperties(kt.prototype,{length:{get:function(){return console.warn("THREE.BufferAttribute: .length has been deprecated. Use .count instead."),this.array.length}},dynamic:{get:function(){return console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.usage===sc},set:function(){console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.setUsage(sc)}}});kt.prototype.setDynamic=function(r){return console.warn("THREE.BufferAttribute: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(r===!0?sc:Fo),this};kt.prototype.copyIndicesArray=function(){console.error("THREE.BufferAttribute: .copyIndicesArray() has been removed.")},kt.prototype.setArray=function(){console.error("THREE.BufferAttribute: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};An.prototype.addIndex=function(r){console.warn("THREE.BufferGeometry: .addIndex() has been renamed to .setIndex()."),this.setIndex(r)};An.prototype.addAttribute=function(r,e){return console.warn("THREE.BufferGeometry: .addAttribute() has been renamed to .setAttribute()."),!(e&&e.isBufferAttribute)&&!(e&&e.isInterleavedBufferAttribute)?(console.warn("THREE.BufferGeometry: .addAttribute() now expects ( name, attribute )."),this.setAttribute(r,new kt(arguments[1],arguments[2]))):r==="index"?(console.warn("THREE.BufferGeometry.addAttribute: Use .setIndex() for index attribute."),this.setIndex(e),this):this.setAttribute(r,e)};An.prototype.addDrawCall=function(r,e,t){t!==void 0&&console.warn("THREE.BufferGeometry: .addDrawCall() no longer supports indexOffset."),console.warn("THREE.BufferGeometry: .addDrawCall() is now .addGroup()."),this.addGroup(r,e)};An.prototype.clearDrawCalls=function(){console.warn("THREE.BufferGeometry: .clearDrawCalls() is now .clearGroups()."),this.clearGroups()};An.prototype.computeOffsets=function(){console.warn("THREE.BufferGeometry: .computeOffsets() has been removed.")};An.prototype.removeAttribute=function(r){return console.warn("THREE.BufferGeometry: .removeAttribute() has been renamed to .deleteAttribute()."),this.deleteAttribute(r)};An.prototype.applyMatrix=function(r){return console.warn("THREE.BufferGeometry: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(r)};Object.defineProperties(An.prototype,{drawcalls:{get:function(){return console.error("THREE.BufferGeometry: .drawcalls has been renamed to .groups."),this.groups}},offsets:{get:function(){return console.warn("THREE.BufferGeometry: .offsets has been renamed to .groups."),this.groups}}});zs.prototype.setDynamic=function(r){return console.warn("THREE.InterleavedBuffer: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(r===!0?sc:Fo),this};zs.prototype.setArray=function(){console.error("THREE.InterleavedBuffer: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};Fa.prototype.getArrays=function(){console.error("THREE.ExtrudeGeometry: .getArrays() has been removed.")};Fa.prototype.addShapeList=function(){console.error("THREE.ExtrudeGeometry: .addShapeList() has been removed.")};Fa.prototype.addShape=function(){console.error("THREE.ExtrudeGeometry: .addShape() has been removed.")};Ti.prototype.dispose=function(){console.error("THREE.Scene: .dispose() has been removed.")};pf.prototype.onUpdate=function(){return console.warn("THREE.Uniform: .onUpdate() has been removed. Use object.onBeforeRender() instead."),this};Object.defineProperties(pi.prototype,{wrapAround:{get:function(){console.warn("THREE.Material: .wrapAround has been removed.")},set:function(){console.warn("THREE.Material: .wrapAround has been removed.")}},overdraw:{get:function(){console.warn("THREE.Material: .overdraw has been removed.")},set:function(){console.warn("THREE.Material: .overdraw has been removed.")}},wrapRGB:{get:function(){return console.warn("THREE.Material: .wrapRGB has been removed."),new Ye}},shading:{get:function(){console.error("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead.")},set:function(r){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=r===$m}},stencilMask:{get:function(){return console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask},set:function(r){console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask=r}}});Object.defineProperties(Yn.prototype,{derivatives:{get:function(){return console.warn("THREE.ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives},set:function(r){console.warn("THREE. ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives=r}}});Rn.prototype.clearTarget=function(r,e,t,n){console.warn("THREE.WebGLRenderer: .clearTarget() has been deprecated. Use .setRenderTarget() and .clear() instead."),this.setRenderTarget(r),this.clear(e,t,n)};Rn.prototype.animate=function(r){console.warn("THREE.WebGLRenderer: .animate() is now .setAnimationLoop()."),this.setAnimationLoop(r)};Rn.prototype.getCurrentRenderTarget=function(){return console.warn("THREE.WebGLRenderer: .getCurrentRenderTarget() is now .getRenderTarget()."),this.getRenderTarget()};Rn.prototype.getMaxAnisotropy=function(){return console.warn("THREE.WebGLRenderer: .getMaxAnisotropy() is now .capabilities.getMaxAnisotropy()."),this.capabilities.getMaxAnisotropy()};Rn.prototype.getPrecision=function(){return console.warn("THREE.WebGLRenderer: .getPrecision() is now .capabilities.precision."),this.capabilities.precision};Rn.prototype.resetGLState=function(){return console.warn("THREE.WebGLRenderer: .resetGLState() is now .state.reset()."),this.state.reset()};Rn.prototype.supportsFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsFloatTextures() is now .extensions.get( 'OES_texture_float' )."),this.extensions.get("OES_texture_float")};Rn.prototype.supportsHalfFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsHalfFloatTextures() is now .extensions.get( 'OES_texture_half_float' )."),this.extensions.get("OES_texture_half_float")};Rn.prototype.supportsStandardDerivatives=function(){return console.warn("THREE.WebGLRenderer: .supportsStandardDerivatives() is now .extensions.get( 'OES_standard_derivatives' )."),this.extensions.get("OES_standard_derivatives")};Rn.prototype.supportsCompressedTextureS3TC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTextureS3TC() is now .extensions.get( 'WEBGL_compressed_texture_s3tc' )."),this.extensions.get("WEBGL_compressed_texture_s3tc")};Rn.prototype.supportsCompressedTexturePVRTC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTexturePVRTC() is now .extensions.get( 'WEBGL_compressed_texture_pvrtc' )."),this.extensions.get("WEBGL_compressed_texture_pvrtc")};Rn.prototype.supportsBlendMinMax=function(){return console.warn("THREE.WebGLRenderer: .supportsBlendMinMax() is now .extensions.get( 'EXT_blend_minmax' )."),this.extensions.get("EXT_blend_minmax")};Rn.prototype.supportsVertexTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsVertexTextures() is now .capabilities.vertexTextures."),this.capabilities.vertexTextures};Rn.prototype.supportsInstancedArrays=function(){return console.warn("THREE.WebGLRenderer: .supportsInstancedArrays() is now .extensions.get( 'ANGLE_instanced_arrays' )."),this.extensions.get("ANGLE_instanced_arrays")};Rn.prototype.enableScissorTest=function(r){console.warn("THREE.WebGLRenderer: .enableScissorTest() is now .setScissorTest()."),this.setScissorTest(r)};Rn.prototype.initMaterial=function(){console.warn("THREE.WebGLRenderer: .initMaterial() has been removed.")};Rn.prototype.addPrePlugin=function(){console.warn("THREE.WebGLRenderer: .addPrePlugin() has been removed.")};Rn.prototype.addPostPlugin=function(){console.warn("THREE.WebGLRenderer: .addPostPlugin() has been removed.")};Rn.prototype.updateShadowMap=function(){console.warn("THREE.WebGLRenderer: .updateShadowMap() has been removed.")};Rn.prototype.setFaceCulling=function(){console.warn("THREE.WebGLRenderer: .setFaceCulling() has been removed.")};Rn.prototype.allocTextureUnit=function(){console.warn("THREE.WebGLRenderer: .allocTextureUnit() has been removed.")};Rn.prototype.setTexture=function(){console.warn("THREE.WebGLRenderer: .setTexture() has been removed.")};Rn.prototype.setTexture2D=function(){console.warn("THREE.WebGLRenderer: .setTexture2D() has been removed.")};Rn.prototype.setTextureCube=function(){console.warn("THREE.WebGLRenderer: .setTextureCube() has been removed.")};Rn.prototype.getActiveMipMapLevel=function(){return console.warn("THREE.WebGLRenderer: .getActiveMipMapLevel() is now .getActiveMipmapLevel()."),this.getActiveMipmapLevel()};Object.defineProperties(Rn.prototype,{shadowMapEnabled:{get:function(){return this.shadowMap.enabled},set:function(r){console.warn("THREE.WebGLRenderer: .shadowMapEnabled is now .shadowMap.enabled."),this.shadowMap.enabled=r}},shadowMapType:{get:function(){return this.shadowMap.type},set:function(r){console.warn("THREE.WebGLRenderer: .shadowMapType is now .shadowMap.type."),this.shadowMap.type=r}},shadowMapCullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")}},context:{get:function(){return console.warn("THREE.WebGLRenderer: .context has been removed. Use .getContext() instead."),this.getContext()}},vr:{get:function(){return console.warn("THREE.WebGLRenderer: .vr has been renamed to .xr"),this.xr}},gammaInput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead."),!1},set:function(){console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead.")}},gammaOutput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),!1},set:function(r){console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),this.outputEncoding=r===!0?Cf:Va}},toneMappingWhitePoint:{get:function(){return console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed."),1},set:function(){console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed.")}}});Object.defineProperties(v0.prototype,{cullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")}},renderReverseSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")}},renderSingleSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")}}});Object.defineProperties(vi.prototype,{wrapS:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS},set:function(r){console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS=r}},wrapT:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT},set:function(r){console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT=r}},magFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter},set:function(r){console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter=r}},minFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter},set:function(r){console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter=r}},anisotropy:{get:function(){return console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy},set:function(r){console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy=r}},offset:{get:function(){return console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset},set:function(r){console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset=r}},repeat:{get:function(){return console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat},set:function(r){console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat=r}},format:{get:function(){return console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format},set:function(r){console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format=r}},type:{get:function(){return console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type},set:function(r){console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type=r}},generateMipmaps:{get:function(){return console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps},set:function(r){console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps=r}}});of.prototype.load=function(r){console.warn("THREE.Audio: .load has been deprecated. Use THREE.AudioLoader instead.");let e=this;return new rf().load(r,function(n){e.setBuffer(n)}),this};lf.prototype.getData=function(){return console.warn("THREE.AudioAnalyser: .getData() is now .getFrequencyData()."),this.getFrequencyData()};Ho.prototype.updateCubeMap=function(r,e){return console.warn("THREE.CubeCamera: .updateCubeMap() is now .update()."),this.update(r,e)};Ho.prototype.clear=function(r,e,t,n){return console.warn("THREE.CubeCamera: .clear() is now .renderTarget.clear()."),this.renderTarget.clear(r,e,t,n)};ps.crossOrigin=void 0;ps.loadTexture=function(r,e,t,n){console.warn("THREE.ImageUtils.loadTexture has been deprecated. Use THREE.TextureLoader() instead.");let i=new Wh;i.setCrossOrigin(this.crossOrigin);let s=i.load(r,t,void 0,n);return e&&(s.mapping=e),s};ps.loadTextureCube=function(r,e,t,n){console.warn("THREE.ImageUtils.loadTextureCube has been deprecated. Use THREE.CubeTextureLoader() instead.");let i=new Vh;i.setCrossOrigin(this.crossOrigin);let s=i.load(r,t,void 0,n);return e&&(s.mapping=e),s};ps.loadCompressedTexture=function(){console.error("THREE.ImageUtils.loadCompressedTexture has been removed. Use THREE.DDSLoader instead.")};ps.loadCompressedTextureCube=function(){console.error("THREE.ImageUtils.loadCompressedTextureCube has been removed. Use THREE.DDSLoader instead.")};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jm}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jm);var Hs=r=>{r=String(r||"#000").replace("#",""),r.length===3&&(r=r.split("").map(t=>t+t).join(""));let e=parseInt(r.slice(0,6),16)||0;return[e>>16&255,e>>8&255,e&255]},Ff=r=>"#"+r.map(e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,"0")).join("").toUpperCase(),__=(r,e,t)=>{let n=Hs(r),i=Hs(e);return Ff(n.map((s,a)=>s+(i[a]-s)*t))};function S0(r){return(Array.isArray(r.stops)&&r.stops.length>=2?r.stops:[{p:0,c:r.color},{p:1,c:r.color2}]).map(t=>({p:Math.min(1,Math.max(0,+t.p||0)),c:t.c})).sort((t,n)=>t.p-n.p)}function Hc(r,e){if(e<=r[0].p)return r[0].c;for(let t=1;t<r.length;t++)if(e<=r[t].p){let n=r[t-1],i=r[t];return __(n.c,i.c,(e-n.p)/Math.max(1e-4,i.p-n.p))}return r[r.length-1].c}var E_=r=>(r/=255,r<=.04045?r/12.92:Math.pow((r+.055)/1.055,2.4)),S_=r=>255*(r<=.0031308?12.92*r:1.055*Math.pow(r,1/2.4)-.055);function E0(r){let[e,t,n]=Hs(r).map(E_),i=Math.cbrt(.4122214708*e+.5363325363*t+.0514459929*n),s=Math.cbrt(.2119034982*e+.6806995451*t+.1073969566*n),a=Math.cbrt(.0883024619*e+.2817188376*t+.6299787005*n);return[.2104542553*i+.793617785*s-.0040720468*a,1.9779984951*i-2.428592205*s+.4505937099*a,.0259040371*i+.7827717662*s-.808675766*a]}function T_([r,e,t]){let n=(r+.3963377774*e+.2158037573*t)**3,i=(r-.1055613458*e-.0638541728*t)**3,s=(r-.0894841775*e-1.291485548*t)**3;return Ff([4.0767416621*n-3.3077115913*i+.2309699292*s,-1.2684380046*n+2.6097574011*i-.3413193965*s,-.0041960863*n-.7034186147*i+1.707614701*s].map(S_))}var A_=r=>r*r*r*(r*(r*6-15)+10);function If(r){let e=S0(r),t=Math.min(1,Math.max(0,+r.soft||0));if(t<.001)return e;let n=[{p:e[0].p,c:e[0].c}],i=16;for(let s=1;s<e.length;s++){let a=e[s-1],o=e[s],c=E0(a.c),u=E0(o.c);for(let h=1;h<=i;h++){let d=h/i,m=d+(A_(d)-d)*t;n.push({p:a.p+(o.p-a.p)*d,c:h===i?o.c:T_(c.map((v,y)=>v+(u[y]-v)*m))})}}return n}var R_=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 241.46 39.71"><g fill="#fff">
<path d="M49.98,39.71V2c0-1.1.9-2,2-2h5.95v15.88h15.88v-7.94h7.94v29.77c0,1.1-.89,2-2,2h-5.94v-15.88h-15.88v15.88H49.98Z"/>
<path d="M95.32,30.77V7.94h7.94V0h15.88v7.94h5.95c1.1,0,2,.9,2,2v29.77h-7.95v-15.88h-15.88v8.94h-5.94C96.21,32.77,95.32,31.87,95.32,30.77ZM103.26,15.88h15.88v-7.62h-15.88V15.88Z"/>
<path d="M190.62,29.8V4.97c0-2.74,2.22-4.97,4.97-4.97h0c1.64,0,2.97,1.33,2.97,2.97v24.83c0,2.74-2.23,4.97-4.97,4.97h0C191.95,32.77,190.62,31.44,190.62,29.8Z"/>
<path d="M209.69,37.71V7.94h7.94v7.94h7.94v7.95h5.95c1.1,0,2,.89,2,2v5.94h7.94v7.94h-7.94v-7.94h-5.95c-1.1,0-2-.9-2-2v-5.94h-7.94v15.88h-5.94C210.59,39.71,209.69,38.81,209.69,37.71ZM225.57,15.88v-7.94h7.95v7.94H225.57ZM233.52,7.94V0h7.94v5.94c0,1.11-.9,2-2,2H233.52Z"/>
<path d="M165.3,29.71c-3.89,0-7.78.15-11.66-.04-1.65-.08-3.57-.03-5.11-.64-1.54-.6-2.91-.67-4.54-.31-2.98.83-4.23,4.65-2.65,7.21,1.64,2.68,5.09,2.62,7.84,2.35,5.37-.5,10.72-.63,16.12-.63,2.1,0,3.81-1.7,3.81-3.81v-.31C169.11,31.42,167.4,29.71,165.3,29.71Z"/>
<path d="M175.17,21.77h-2.25c-2.1,0-3.81-1.7-3.81-3.81v-.8c0-1.84-1.49-3.33-3.34-3.33h-8.73c-2.11,0-3.82-1.71-3.82-3.81v-.32c0-2.11-1.7-3.81-3.81-3.81h-.31c-2.11,0-3.82,1.7-3.82,3.81v1.32c0,1.55,1.26,2.81,2.82,2.81h1.31c2.11,0,3.81,1.71,3.81,3.81h0c0,2.28,1.85,4.13,4.14,4.13h7.94c2.1,0,3.81,1.71,3.81,3.81v.32c0,2.11,1.71,3.81,3.81,3.81h.32c2.1,0,3.81-1.7,3.81-3.81v-2.25C177.05,22.61,176.21,21.77,175.17,21.77Z"/>
<path d="M164.77,1.3h-9.35c-1.21,0-2.2.99-2.2,2.2v.19c0,1.21.99,2.2,2.2,2.2h9.87c.93,0,1.68-.76,1.68-1.69v-.7C166.97,2.29,165.99,1.3,164.77,1.3Z"/>
<path d="M169.34,2.03h0c-.37,0-.68.31-.68.68v1.77c0,.37.31.68.68.68h1.77c.37,0,.68-.31.68-.68h0C171.79,3.13,170.69,2.03,169.34,2.03Z"/>
<path d="M0,34.63V9.18c0-2.11,1.71-3.82,3.81-3.82h16.2c2.11,0,3.82,1.71,3.82,3.82v.31c0,2.11,1.7,3.82,3.81,3.82h.31c2.11,0,3.82,1.7,3.82,3.81v.32c0,2.1-1.71,3.81-3.82,3.81h-.31c-2.11,0-3.81,1.7-3.81,3.81v.32c0,2.1-1.71,3.81-3.82,3.81h-8.26c-2.1,0-3.81,1.71-3.81,3.81v1.63c0,2.1-1.71,3.81-3.81,3.81h-.32C1.71,38.44,0,36.73,0,34.63ZM11.75,21.25h7.95c2.1,0,3.81-1.71,3.81-3.81v-.32c0-2.11-1.71-3.81-3.81-3.81h-7.95c-2.1,0-3.81,1.7-3.81,3.81v.32C7.94,19.54,9.65,21.25,11.75,21.25Z"/>
<circle cx="39.74" cy="17.44" r="3.8"/>
<circle cx="180.85" cy="17.45" r="3.8"/>
<path d="M135.55,21.24h4.44v-4.91c0-1.49-1.21-2.7-2.7-2.7h-4.91v4.44C132.38,19.82,133.8,21.24,135.55,21.24Z"/>
</g></svg>`;function ii(r){let e=document.createElement("canvas").getContext("2d");e.fillStyle="#000",e.fillStyle=r||"#000";let t=e.fillStyle;if(t[0]==="#"){let i=parseInt(t.slice(1),16);return{r:(i>>16&255)/255,g:(i>>8&255)/255,b:(i&255)/255,a:1}}let n=t.match(/[\d.]+/g)||["0","0","0","1"];return{r:+n[0]/255,g:+n[1]/255,b:+n[2]/255,a:n[3]!==void 0?+n[3]:1}}function kf(r){return r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2}var A0=`
uniform float uGradOn, uGradMode;
// 16a: Malvolumen – 64³ Voxel als 8 × 8 Kacheln (512²), R = ausgedünnt, G = Größe, B = Fell-Länge (16b/16c)
uniform sampler2D tPaint, tPaint2; uniform float uPaintOn; uniform vec3 uPaintBox; uniform vec4 uPaintInv;
// 16c: Fell malen – tPaint3 = R Fell hier · G länger · B kürzer · A dicker; tPaint2.A = dünner; tPaint4 = Fellfarbe × Deckung (vormultipliziert)
uniform sampler2D tPaint3, tPaint4; uniform float uFurOnly;
// 17b: Relief – tPaint5 R = raus · G = rein (entlang der Oberflächen-Normale) · 17c: tPaint6 = Kämmrichtung × Gewicht (vormultipliziert)
uniform sampler2D tPaint5, tPaint6; uniform float uRelief, uComb;
// 16b: tPaint = R ausgedünnt · G größer · B kleiner · A Farbdeckung; tPaint2 = Farbe × Deckung (vormultipliziert)
vec4 paintAt(sampler2D tPaint, vec3 q) {
  vec3 qn = q / (2.0 * uPaintBox) + 0.5;
  vec3 ob = max(-qn, qn - 1.0); float ov = max(ob.x, max(ob.y, ob.z));
  if (ov > 0.03) return vec4(0.0); // 26a2: außerhalb des Malbereichs nichts (weicher Saum 3 %)
  vec3 u = clamp(qn, 0.0, 1.0) * 63.0;
  float z0 = floor(u.z), z1 = min(z0 + 1.0, 63.0), fz = u.z - z0;
  vec2 a0 = (vec2(mod(z0, 8.0), floor(z0 / 8.0)) * 64.0 + u.xy + 0.5) / 512.0, a1 = (vec2(mod(z1, 8.0), floor(z1 / 8.0)) * 64.0 + u.xy + 0.5) / 512.0;
  return mix(texture2D(tPaint, a0), texture2D(tPaint, a1), fz) * (1.0 - smoothstep(0.0, 0.03, ov));
}
uniform vec3 uGradDir;
attribute vec3 aFrom;
attribute vec3 aTo;
attribute vec4 aRand;
attribute float aCore;
attribute vec3 aNormal;
uniform float uIntroStyle; // Auftritt: 0 Wolke · 1 Wachsen · 2 Einwirbeln · 3 Scanlinie
uniform float uTime, uMorph, uExplode, uSize, uPt, uScale, uWind, uWindAngle, uGust, uCue, uCamZ, uGlitch, uRadius, uPass, uFade;
uniform float uTurb, uTurbSize, uCore, uFog, uFlow, uPoints;
uniform float uLiOn, uLiHard; uniform vec3 uLiDir; // 24a: Licht (raumfest)
uniform float uDensK; // 24c
uniform float uDust, uDustR, uGlit, uGlintN, uGlintLen, uGlintOn; // 24d/e · 24i: Staubhof (Menge, Weite) · Plättchen-Glitzer
varying vec3 vNrm, vLv; varying float vSpec; // 24d: Blickraum-Normale + Licht für Kugel/Plättchen
varying float vShade; // 24a: 1 = Lichtseite, 0 = Schattenseite
uniform float uWindShow; // 23a: 0 = Wind wirkt, aber nichts löst sich ab (nur Haare/Fell bewegen sich)
uniform float uStampZ[8]; // 23a: Tiefe der Glitch-Stempel am Objekt (w = 2)
uniform vec3 uHullR;
uniform mat4 uInvModel;
uniform vec3 uGlK; // Glitch-Variante: Riss-Stärke, Kanal-Versatz, Block-Anteil
uniform vec2 uGlDir; // Richtung: x = waagerechte Risse, y = senkrechte
uniform float uGlScan, uGlNoise, uGlShape; // 19d: Scanlines, Rauschen (Zusätze), Block-Form 0 Rechteck · 1 Kreis · 2 Dreieck
uniform float uGlStr, uGlQ, uWindTilt;
uniform float uSpark, uSparkLife, uSparkCool; // Funkenflug
uniform float uCopy, uSplit; // Farbkopien: 0 = Grundbild, 1/2 = Kopie in Ebene 1/3; uSplit 1 = Grundbild bleibt Tinte
uniform vec4 uStamps[8]; // xy, Stärke, w = 1: an der Bildebene (Welt), 0: am Objekt
uniform vec4 uLights[6]; // Leuchten-Stempel: Objekt-Koordinaten + Stärke
uniform float uLightR;
uniform vec4 uEmb[8]; // 25c: Glut-Punkte beim Berühren (Objekt-Koordinaten + Hitze)
uniform float uEmbR;
uniform vec2 uTouch;
uniform float uDefOn, uDefR, uPinchK;
uniform vec3 uDefC[6], uDefD[6];
uniform vec3 uPinchC, uPinchA;
uniform vec4 uVort[6];   // xyz = Ort (raumfest), w = Stärke
uniform vec4 uVortA[6];  // xyz = Achse, w = Radius
uniform float uVortT[6]; // 0 Wirbel · 1 Kraftpunkt · 2 Strömung
uniform float uVortL[6]; // halbe Länge des Schlauchs entlang der Achse (0 = unbegrenzt)
uniform sampler2D uSdf;
uniform vec3 uSdfMin, uSdfSize;
uniform float uSdfOn;
// Distanzfeld als 2D-Kachel-Atlas (48 Scheiben à 48², 8 × 6), dreifach-linear gelesen
vec2 sdfUV(float z, vec2 xy) { float tx = mod(z, 8.0), ty = floor(z / 8.0); return vec2((tx * 48.0 + xy.x + 0.5) / 384.0, (ty * 48.0 + xy.y + 0.5) / 288.0); }
float sdfAt(vec3 q) {
  vec3 g = clamp((q - uSdfMin) / uSdfSize, 0.0, 1.0) * 47.0;
  float z0 = floor(g.z), fz = g.z - z0, z1 = min(z0 + 1.0, 47.0);
  float a = texture2D(uSdf, sdfUV(z0, g.xy)).r, b = texture2D(uSdf, sdfUV(z1, g.xy)).r;
  return mix(a, b, fz) * 1.5 - 0.5;
}
// 16d: Form als Hülle – Distanzfeld einer anderen Ebene (gleiches Atlas-Format), in deren Objektraum gelesen
uniform sampler2D uHull; uniform vec3 uHullMin, uHullSize; uniform float uHullOn, uHullSoft, uHullGap; uniform mat4 uHullInv, uHullM;
float hullRaw(vec3 q) {
  vec3 g = clamp((q - uHullMin) / uHullSize, 0.0, 1.0) * 47.0;
  float z0 = floor(g.z), fz = g.z - z0, z1 = min(z0 + 1.0, 47.0);
  float a = texture2D(uHull, sdfUV(z0, g.xy)).r, b = texture2D(uHull, sdfUV(z1, g.xy)).r;
  return mix(a, b, fz) * 1.5 - 0.5;
}
// außerhalb des Feldes: Abstand zum Feld dazurechnen, damit weit draußen nichts als „drin“ gilt
float hullAt(vec3 q) { vec3 c = clamp(q, uHullMin, uHullMin + uHullSize); return hullRaw(c) + length(q - c); }
vec3 hullGrad(vec3 q) {
  vec3 h = uHullSize / 47.0;
  return normalize(vec3(hullRaw(q + vec3(h.x, 0.0, 0.0)) - hullRaw(q - vec3(h.x, 0.0, 0.0)), hullRaw(q + vec3(0.0, h.y, 0.0)) - hullRaw(q - vec3(0.0, h.y, 0.0)), hullRaw(q + vec3(0.0, 0.0, h.z)) - hullRaw(q - vec3(0.0, 0.0, h.z))) + vec3(1e-5));
}
vec3 sdfGrad(vec3 q) {
  vec3 h = uSdfSize / 47.0;
  return normalize(vec3(sdfAt(q + vec3(h.x, 0.0, 0.0)) - sdfAt(q - vec3(h.x, 0.0, 0.0)), sdfAt(q + vec3(0.0, h.y, 0.0)) - sdfAt(q - vec3(0.0, h.y, 0.0)), sdfAt(q + vec3(0.0, 0.0, h.z)) - sdfAt(q - vec3(0.0, 0.0, h.z))) + vec3(1e-5));
}
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
// Turbulenz: drei Stromfunktionen (xy, yz, zx), analytisch rotiert → quellenfreies Wirbelfeld.
// Hängt nur von Ort und Engine-Uhr ab → Standbild, Einzelbild und SVG-Export sehen dasselbe.
vec3 swirl(vec3 p, float t) {
  vec3 v = vec3(0.0);
  float a1 = p.x * 1.1 + t * 0.31, b1 = p.y * 1.3 - t * 0.23;
  v.x += 1.3 * sin(a1) * cos(b1);  v.y -= 1.1 * cos(a1) * sin(b1);
  float a2 = p.y * 2.3 - t * 0.41, b2 = p.z * 2.1 + t * 0.37;
  v.y += 0.5 * 2.1 * sin(a2) * cos(b2);  v.z -= 0.5 * 2.3 * cos(a2) * sin(b2);
  float a3 = p.z * 1.7 + t * 0.19, b3 = p.x * 1.9 - t * 0.29;
  v.z += 0.6 * 1.9 * sin(a3) * cos(b3);  v.x -= 0.6 * 1.7 * cos(a3) * sin(b3);
  return v;
}
float ease(float t) { return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) * 0.5; }
// Kern ↔ Rand: c = 0 an der Oberfläche … 1 im Kern, < 0 = keine Angabe (Hülle)
float coreK(float c) {
  if (c < 0.0) return 1.0;
  // 11d: stärker gespreizt (vorher 0,18 Rest-Helligkeit, flache Kurve)
  float k = abs(uCore);
  return uCore >= 0.0 ? mix(1.0, 0.03 + 0.97 * pow(c, mix(0.6, 1.25, k)), k) : mix(1.0, 0.03 + 0.97 * pow(1.0 - c, mix(2.0, 3.6, k)), k);
}
// 17a: Verformer-Stapel – bis zu 6, der Reihe nach im Objektraum. A = Typ (1 Twist · 2 Bend · 3 Taper · 4 Wave · 5 Noise), Stärke, Achse (0 X · 1 Y · 2 Z), Frequenz · B.x = Tempo
uniform vec4 uDfA[6], uDfB[6]; uniform float uDfN;
// Achsen-Rahmen: x = Hauptachse, y = Richtung, in die gebogen/gewellt wird, z = dritte Achse (Tausch ist selbst-invers)
vec3 dfF(vec3 q, float ax) { return ax < 0.5 ? q : (ax < 1.5 ? q.yxz : q.zyx); }
vec3 deformAll(vec3 q) {
  for (int i = 0; i < 6; i++) {
    if (float(i) >= uDfN) break;
    vec4 A = uDfA[i]; float ty = A.x, amt = A.y, ax = A.z, fr = A.w, sp = uDfB[i].x;
    if (ty > 4.5) { // Noise: weiches Pseudo-Rauschen, mit Tempo fließend
      vec3 nq = q * fr + vec3(uTime * sp * 0.35, uTime * sp * 0.27, -uTime * sp * 0.31);
      q += (sin(nq.yzx * 1.7 + 1.3) * cos(nq.zxy * 2.3 - 0.4) + 0.5 * sin(nq * 3.1 + nq.yzx * 1.3)) * amt * 0.22;
      continue;
    }
    vec3 f = dfF(q, ax);
    float ext = max(0.05, ax < 0.5 ? uHullR.x : (ax < 1.5 ? uHullR.y : uHullR.z)), u = f.x / ext;
    float osc = sp > 0.0 ? sin(uTime * sp) : 1.0; // Twist/Bend/Taper pendeln mit Tempo
    if (ty < 1.5) { float an = amt * 3.14159 * u * osc, c = cos(an), sn = sin(an); f.yz = vec2(c * f.y - sn * f.z, sn * f.y + c * f.z); }
    else if (ty < 2.5) { float k = amt * 1.5 / ext * osc; if (abs(k) > 0.0001) { float r = 1.0 / k, th = f.x * k, rr = r - f.y; f.x = rr * sin(th); f.y = r - rr * cos(th); } }
    else if (ty < 3.5) { f.yz *= max(0.05, 1.0 + amt * u * osc); }
    else { f.y += amt * 0.3 * ext * sin(u * fr * 3.14159 + uTime * sp); }
    q = dfF(f, ax);
  }
  return q;
}
`,R0=`
  float ti = ease(clamp((uMorph - aRand.x * 0.4) / 0.6, 0.0, 1.0));
  vec3 base = mix(aFrom, aTo, ti);
  // Formen: elastischer Griff + Pinch (Objektraum → bleibt beim Drehen an der Form)
  if (uDefOn > 0.5) {
    // bis zu 6 Beulen addieren sich (je eigener Griffpunkt, gemessen an der unverformten Form)
    vec3 b0 = base;
    for (int di = 0; di < 6; di++) { vec3 dr = b0 - uDefC[di]; base += uDefD[di] * exp(-dot(dr, dr) / (uDefR * uDefR) * 2.0); }
    // Pinch dehnt/staucht die Gegend um den Griff entlang einer Achse, gemessen von der Formmitte aus
    vec3 pr = base - uPinchC;
    float pw = exp(-dot(pr, pr) / (uDefR * uDefR * 1.7) * 2.0) * uPinchK;
    base += uPinchA * dot(base, uPinchA) * pw;
  }
  vec3 sw = vec3(sin(aRand.y * 40.0 + uTime * 0.9), cos(aRand.z * 40.0 + uTime * 0.7), sin(aRand.w * 40.0 + uTime * 0.8));
  base += sw * sin(ti * 3.14159) * 0.35;

  float ei = 0.0, aIntro = 1.0;
  float e1 = 1.0 - uExplode; // 0 → 1 = Aufbau
  if (uIntroStyle < 0.5) {
    // Wolke: Partikel fliegen aus allen Richtungen zusammen
    ei = smoothstep(aRand.x * 0.35, 0.65 + aRand.x * 0.35, uExplode);
    vec3 edir = normalize(base + (aRand.xyz - 0.5) * 0.4 + vec3(0.0001));
    base += (edir * (0.3 + aRand.y * 0.95) + sw * 0.3) * ei;
    aIntro = 1.0 - ei * 0.5;
  } else if (uIntroStyle < 1.5) {
    // Wachsen: steigen aus dem Boden auf, unten zuerst – die Form baut sich wie eine Pflanze
    float h = clamp((base.y + 1.1) / 2.2, 0.0, 1.0);
    float ti = smoothstep(h * 0.55 + aRand.x * 0.08, h * 0.55 + 0.42 + aRand.x * 0.08, e1);
    vec3 st = vec3(base.x * 0.3 + (aRand.y - 0.5) * 0.35, -1.3, base.z * 0.3 + (aRand.z - 0.5) * 0.35);
    float mid = ti * (1.0 - ti) * 4.0;
    base = mix(st, base, ti) + vec3(sin(aRand.w * 30.0 + uTime * 3.0), 0.0, cos(aRand.w * 30.0 + uTime * 2.3)) * 0.1 * mid;
    ei = 1.0 - ti; aIntro = smoothstep(0.0, 0.12, ti);
  } else if (uIntroStyle < 2.5) {
    // Einwirbeln: auf einer Spirale von außen hinein, wie in einen Strudel gesaugt
    float ti = smoothstep(aRand.x * 0.45, 0.55 + aRand.x * 0.45, e1);
    float an = (1.0 - ti) * (5.0 + aRand.y * 3.0), sc = 1.0 + (1.0 - ti) * (2.2 + aRand.z * 1.6);
    float cs = cos(an), sn = sin(an);
    base = vec3((cs * base.x - sn * base.z) * sc, base.y * (1.0 + (1.0 - ti) * 0.5), (sn * base.x + cs * base.z) * sc);
    ei = 1.0 - ti; aIntro = smoothstep(0.0, 0.25, ti);
  } else {
    // Scanlinie: eine Kante fährt von oben nach unten, dahinter erscheint die Form Zeile für Zeile
    float h = clamp((1.1 - base.y) / 2.2, 0.0, 1.0);
    float front = e1 * 1.12 - 0.04;
    float ti = smoothstep(h - 0.02, h, front);
    base.x += (1.0 - ti) * (aRand.y - 0.5) * 0.06;
    ei = 1.0 - ti; aIntro = ti * (1.0 + smoothstep(0.05, 0.0, front - h) * 0.8);
  }
  float alpha = aIntro * uFade;

  vec3 p = base;
  // 16a: Dichte malen – ausgedünnte Stellen blenden einen Teil der Partikel aus (gleichmäßig verteilt, kein Flackern)
  float pSize = 1.0; vec4 pCol = vec4(0.0);
  if (uPaintOn > 0.5) {
    vec4 pv = paintAt(tPaint, p); float dens = abs(uPaintInv.x - pv.r);
    alpha *= step(dens, fract(aRand.w * 7.31 + aRand.x * 3.17) * 0.998 + 0.001);
    pSize = (1.0 + pv.g * 2.0) * (1.0 - pv.b * 0.85); // 16b: Größe malen – bis 3 × größer bzw. auf 15 %
    if (pv.a > 0.004) pCol = vec4(clamp(paintAt(tPaint2, p).rgb / pv.a, 0.0, 1.0), pv.a); // 16b: Farbe malen
  }
  vec3 pPaint = p; // 16c: Ruhelage für Fell malen
  // 17b: Relief malen – Form aufblasen/eindrücken entlang der Normale (aus dem Distanzfeld), vor den Verformern
  if (uPaintOn > 0.5 && uRelief > 0.5) {
    vec4 rv = paintAt(tPaint5, p); float rd = rv.r - rv.g;
    if (abs(rd) > 0.002) { vec3 rn = uSdfOn > 0.5 ? sdfGrad(p) : normalize(p + vec3(0.0001)); base += rn * rd * 0.3 * (uHullR.x + uHullR.y + uHullR.z) / 3.0; }
  }
  if (uDfN > 0.5) base = deformAll(base); // 17a: Verformer – Farben, Malstand, Stempel bleiben an der unverformten Form (p)
  // 13b: Partikel-Verlauf – Wert 0…1 je Partikel. Achse objektfest (dreht mit) · Achse raumfest (bleibt stehen) · Kern ↔ Rand. −1 = aus
  float gradT = -1.0;
  if (uGradOn > 0.5) {
    if (uGradMode < 1.5) {
      vec3 gq = uGradMode < 0.5 ? p : (modelMatrix * vec4(p, 1.0)).xyz;
      float ext = max(0.05, dot(abs(uGradDir), uHullR));
      gradT = clamp(dot(gq, uGradDir) / (2.0 * ext) + 0.5, 0.0, 1.0);
    } else if (uGradMode < 2.5) gradT = aCore >= 0.0 ? clamp(1.0 - aCore, 0.0, 1.0) : clamp(length(p / uHullR), 0.0, 1.0);
    else { vec3 nn = normalize(aNormal + vec3(0.0001)); gradT = smoothstep(0.2, 0.85, 1.0 - abs(nn.z)); } // 15d: Front ↔ Flanke – Vorder-/Rückseite erste Farbe, Seitenwände letzte
  }
  float g = uGlitch * smoothstep(uRadius, uRadius * 0.2, distance(p.xy, uTouch));
  vec2 pw2 = (modelMatrix * vec4(p, 1.0)).xy; // Bildebene: Glitch-Stempel bleiben stehen, die Form dreht darunter
  for (int si = 0; si < 8; si++) {
    // w 1 = Bildebene (bleibt stehen) · 2 = am Objekt in 3D (dreht mit, 23a) · 0 = alt: Objekt-xy
    float sd = uStamps[si].w > 1.5 ? distance(p, vec3(uStamps[si].xy, uStampZ[si])) : distance(uStamps[si].w > 0.5 ? pw2 : p.xy, uStamps[si].xy);
    g = max(g, uStamps[si].z * smoothstep(uRadius, uRadius * 0.2, sd));
  }
  // Leuchten-Stempel: kleben an der Form und wandern beim Drehen mit
  float lit = 0.0;
  for (int li = 0; li < 6; li++) { if (uLights[li].w > 0.0) lit = max(lit, uLights[li].w * smoothstep(uLightR, uLightR * 0.15, distance(p, uLights[li].xyz))); }
  float emb = 0.0; // 25c: Glut
  for (int ei = 0; ei < 8; ei++) { if (uEmb[ei].w > 0.0) emb = max(emb, uEmb[ei].w * smoothstep(uEmbR, uEmbR * 0.1, distance(p, uEmb[ei].xyz))); }
  g = min(1.6, g * uGlStr);
  float tick = floor(uTime * 12.0);
  // 19d: Zusätze – Scanlines (Zeilen fallen aus und versetzen sich) und digitales Rauschen (springende, flackernde Punkte)
  if (g > 0.001) {
    if (uGlScan > 0.0) { float sl = step(0.5, fract(pw2.y * 26.0 - uTime * 0.6)); alpha *= 1.0 - sl * min(1.0, g) * uGlScan * 0.85; base.x += (sl - 0.5) * 0.03 * g * uGlScan; }
    if (uGlNoise > 0.0) { float nz = h(vec2(aRand.x * 91.0 + tick, aRand.y * 37.0)); base += (vec3(h(vec2(nz, 1.3)), h(vec2(nz, 2.7)), h(vec2(nz, 4.1))) - 0.5) * 0.09 * g * uGlNoise; alpha *= mix(1.0, step(0.25, nz), min(1.0, g) * uGlNoise); }
  }
  // Risse: Bänder reißen aus – waagerecht (Zeilen verschieben sich seitlich) und/oder senkrecht (Spalten nach oben/unten)
  float band = floor(p.y * 14.0 + h(vec2(tick, 1.0)) * 3.0), rb = h(vec2(band, tick));
  base.x += step(0.55, rb) * (rb - 0.775) * 1.5 * g * uGlK.x * uGlDir.x;
  float bandV = floor(p.x * 14.0 + h(vec2(tick, 2.0)) * 3.0), rbv = h(vec2(bandV, tick + 7.0));
  base.y += step(0.55, rbv) * (rbv - 0.775) * 1.5 * g * uGlK.x * uGlDir.y;
  vec2 blk = floor(p.xy * 5.0);
  float rz = h(blk + tick * 0.37);
  float gdir = h(blk + 3.1) > 0.5 ? 1.0 : -1.0;
  // 19d: Blöcke als Formen – nur Partikel innerhalb von Kreis bzw. Dreieck je Zelle springen
  vec2 glb = fract(p.xy * 5.0) - 0.5;
  float shp = uGlShape < 0.5 ? 1.0 : (uGlShape < 1.5 ? step(length(glb), 0.42) : step(-0.4, glb.y) * step(abs(glb.x), (0.42 - glb.y) * 0.6));
  base.z += step(0.6, rz) * (rz - 0.6) * 4.0 * g * gdir * mix(0.6, 1.4, uGlK.z) * shp;
  float snapOn = step(mix(0.85, 0.35, uGlK.z), h(blk * 1.7 + tick)) * shp;
  base = mix(base, floor(base * uGlQ) / uGlQ, snapOn * min(1.0, g));
  // drei Farbebenen: Kanal 0 / Tinte / Kanal 2 gegeneinander versetzt – in Richtung der Risse
  float ch = floor(aRand.y * 3.0);
  vec2 cdir = normalize(uGlDir + vec2(0.0001));
  // Live: Grundbild in Tinte, dazu zwei versetzte Kopien (RGB-Split, volle Dichte je Farbe). Auslesung/Export: Aufteilung wie bisher
  float chv = uCopy < 0.5 ? (uSplit > 0.5 ? 1.0 : ch) : (uCopy < 1.5 ? 0.0 : 2.0);
  base += vec3((chv - 1.0) * 0.06 * uGlK.y * cdir.x, (chv - 1.0) * 0.06 * uGlK.y * cdir.y, (chv - 1.0) * 0.14) * g;

  vec4 wp = modelMatrix * vec4(base, 1.0);
  vec3 wd = vec3(cos(uWindAngle) * cos(uWindTilt), sin(uWindAngle) * cos(uWindTilt), sin(uWindTilt));
  vec3 perp = normalize(vec3(-sin(uWindAngle), cos(uWindAngle), 0.0));
  vec3 nW = normalize(mat3(modelMatrix) * aNormal + vec3(0.0001));
  float side = smoothstep(-0.5, 1.0, dot(wp.xyz, wd) / 1.2 + (aRand.z - 0.5) * 0.5);
  // Umströmen: Ablösung an der Windseite und an den Kanten statt nur im Windschatten
  float facing = -dot(nW, wd), edgeW = 1.0 - abs(dot(nW, wd));
  side = mix(side, smoothstep(0.1, 0.9, max(facing, edgeW * 0.85) + (aRand.z - 0.5) * 0.5), uFlow);
  float share = side * (0.12 + 0.55 * uWind) * (1.0 + uFlow * 0.9) * uWindShow;
  float windy = step(aRand.w, share) * step(0.001, uWind) * (1.0 - ei);
  float ph = fract(uTime * (0.07 + 0.13 * aRand.y) * (0.6 + uWind) + aRand.z * 7.0);
  float travel = ph * ph * 2.8 + ph * 0.5;
  vec3 drift = wd * travel * (0.6 + uWind)
             + perp * sin(ph * 6.0 + aRand.x * 20.0) * (0.06 + 0.3 * uGust) * ph * 2.0
             + vec3(0.0, 0.0, sin(ph * 4.0 + aRand.z * 10.0) * 0.35 * uGust);
  wp.xyz += drift * windy;
  if (uFlow > 0.0 && windy > 0.5) {
    // … und gleiten an der echten Oberfläche um die Form herum (Distanzfeld), statt durch sie hindurch
    vec3 q = (uInvModel * wp).xyz;
    if (uSdfOn > 0.5) {
      float d = sdfAt(q), mg = 0.05 + uFlow * 0.1;
      if (d < mg) { q += sdfGrad(q) * (mg - d) * uFlow; wp = modelMatrix * vec4(q, 1.0); }
    } else {
      float e = length(q / uHullR);
      if (e < 1.0) { q = mix(q, q / max(e, 0.05), uFlow); wp = modelMatrix * vec4(q, 1.0); }
    }
  }
  // Wirbelpunkte (raumfest): drehen bzw. drücken abgelöste Partikel, Wirkung wächst mit der Flugstrecke
  if (windy > 0.5) {
    for (int vi = 0; vi < 6; vi++) {
      vec4 vt = uVort[vi];
      if (vt.w == 0.0) continue;
      // Kraftfeld im Raum: Ort xyz, Achse, Wirkung als Schlauch um die Achse (Radius quer, Länge längs)
      vec3 vax = uVortA[vi].xyz;
      vec3 rel = wp.xyz - vt.xyz;
      float hh = dot(rel, vax);
      vec3 rad = rel - vax * hh;
      float fall = exp(-dot(rad, rad) / (uVortA[vi].w * uVortA[vi].w));
      if (uVortL[vi] > 0.0) fall *= exp(-(hh * hh) / (uVortL[vi] * uVortL[vi]));
      float amt = vt.w * fall * ph;
      if (uVortT[vi] < 0.5) { float an = amt * 4.0; wp.xyz = vt.xyz + vax * hh + rad * cos(an) + cross(vax, rad) * sin(an); } // Wirbel: dreht um die Achse
      else if (uVortT[vi] < 1.5) wp.xyz = vt.xyz + vax * hh + rad * max(0.05, 1.0 + amt * 1.6); // Kraftpunkt: drückt von der Achse weg bzw. zieht hin
      else wp.xyz += vax * amt * 2.4; // Strömung: schiebt entlang der Achse
    }
  }
  float tw = uTurb * step(0.001, uWind);
  if (tw > 0.0) {
    float fq = mix(3.2, 0.55, uTurbSize);
    vec3 sv = swirl(wp.xyz * fq, uTime * (0.45 + 0.9 * uTurb));
    wp.xyz += sv * tw * (windy * ph * (0.22 + 0.4 * uTurbSize) + (1.0 - windy) * 0.016 * (0.4 + uWind));
  }
  alpha *= mix(1.0, smoothstep(0.0, 0.08, ph) * (1.0 - ph), windy);
  float gustWave = sin(uTime * 0.7 + dot(wp.xyz, wd) * 1.5) * 0.5 + 0.5;
  wp.xyz += perp * sin(uTime * 2.3 + aRand.x * 30.0 + dot(wp.xyz, wd) * 3.0) * 0.014 * uWind * uGust * (0.4 + gustWave);
  // 16d: Form als Hülle – Maske: außerhalb unsichtbar (weicher Rand) · Grenze: draußen wird an die Innenwand gelegt (staut sich, gleitet entlang)
  if (uHullOn > 0.5) {
    vec3 hq = (uHullInv * wp).xyz;
    float hd = hullAt(hq);
    if (uHullOn < 1.5) alpha *= 1.0 - smoothstep(-uHullSoft, 0.004 + uHullSoft * 0.25, hd);
    else if (hd > -uHullGap) {
      vec3 qq = clamp(hq, uHullMin, uHullMin + uHullSize);
      for (int it = 0; it < 3; it++) { float dd = hullRaw(qq); if (dd > -uHullGap) qq -= hullGrad(qq) * (dd + uHullGap); }
      wp = uHullM * vec4(qq, 1.0);
    }
  }
#ifndef PH_FUR
  // 24d: Staubhof – ein kleiner Anteil schwebt locker um die Form, nach außen dünner, treibt langsam
  if (uDust > 0.0 && windy < 0.5) {
    float dsel = fract(aRand.x * 113.17 + aRand.y * 7.31);
    if (dsel < uDust * 0.3) {
      float dt = pow(fract(aRand.y * 53.7 + aRand.x * 3.1), 3.2); // 24e: enger an der Form, weniger Ausreißer
      vec3 dr = normalize(nW + (vec3(fract(aRand.x * 17.3), fract(aRand.y * 31.1), fract(aRand.w * 7.7)) - 0.5) * 1.6);
      wp.xyz += dr * (0.03 + dt * 1.15) * mix(0.25, 1.6, uDustR) + vec3(sin(uTime * 0.31 + aRand.x * 20.0), cos(uTime * 0.23 + aRand.y * 20.0), sin(uTime * 0.27 + aRand.w * 20.0)) * 0.025;
      alpha *= mix(0.9, 0.22, dt);
    }
  }
#endif
`,Jo=A0+`
varying float vAlpha;
varying float vLit, vEmb;
varying float vBright;
varying float vChan;
varying float vG;
varying float vFog;
varying float vRot;
uniform float uSpin, uFollow, uSizeMul, uAxisAng;
uniform float uGlowPass, uGlowBase;
varying float vSparkC;
varying float vGradT;
varying float vSparkT;
uniform float uSparkGradOn;
varying vec4 vPaintC;
void main() {
`+R0+`
  vGradT = gradT;
  vPaintC = pCol;
  alpha *= uPoints * uDensK; // 24c: mehr Punkte → jeder etwas leiser, sonst wird dichte Fläche einfach weiß und das Licht verschwindet
  if (uCopy > 0.5) alpha *= smoothstep(0.03, 0.2, g); // Kopien nur, wo es glitcht
  // Partikelform-Drehung: leicht zufällig … ganz zufällig, oder entlang der Windrichtung
  float rj = aRand.x * 2.0 - 1.0;
  vRot = mix(rj * 3.14159 * uSpin, (uFollow > 1.5 ? uAxisAng : uWindAngle) + rj * 0.35 * uSpin, min(uFollow, 1.0)); // 15a: 2 = entlang einer Objektachse
  float loose = max(windy, ei);
  if (uPass > 1.5) alpha *= loose;
  else if (uPass > 0.5) alpha *= 1.0 - loose;
  // Funkenflug: abgelöste Partikel glühen auf und verglimmen auf dem Weg. Im Glow-Pass leuchten sie kräftig – bei Glow aus nur sie.
  float spark = windy * uSpark * pow(1.0 - ph, mix(2.6, 0.35, uSparkLife)) * smoothstep(0.0, 0.06, ph);
  vSparkC = clamp(spark * 2.2, 0.0, 1.0) * mix(1.0, 1.0 - ph, uSparkCool);
  vSparkT = uSparkGradOn > 0.5 ? clamp(ph * 1.25, 0.0, 1.0) : -1.0; // 13d: Glut-Verlauf entlang der Flugbahn
  float gp = step(0.5, uGlowPass);
  alpha *= mix(1.0 + spark * 0.9, uGlowBase + spark * 6.0, gp);

  vec4 mv = viewMatrix * wp;
  float rel = clamp((uCamZ + mv.z) / 1.2, -1.0, 1.0);
  float f = rel * 0.5 + 0.5;
  float sizeK = mix(1.0, 0.3 + 1.25 * f, uCue); // 11d: vorher 0,5 + 0,95 f
  sizeK *= 1.0 + spark * mix(0.3, 1.4, gp);
  sizeK *= pSize;
  vBright = mix(1.0, 0.05 + 0.95 * pow(f, 1.35), uCue) * coreK(aCore) * (1.0 + lit * 1.0 + emb * 1.2);
  vFog = uFog * pow(1.0 - f, 1.2);
  vLit = lit; vEmb = emb;

  vShade = uLiOn > 0.5 ? smoothstep(0.5 - mix(0.48, 0.03, uLiHard), 0.5 + mix(0.48, 0.03, uLiHard), dot(nW, uLiDir) * 0.5 + 0.5) : 1.0; // 24a
  vec3 nTilt = normalize(nW + (vec3(fract(aRand.x * 71.3), fract(aRand.y * 43.7), fract(aRand.w * 19.1)) - 0.5) * uGlit * 1.3); // 24e: Verkippung je Plättchen
  vNrm = normalize(mat3(viewMatrix) * nTilt); vLv = normalize(mat3(viewMatrix) * uLiDir); // 24d
  vSpec = pow(max(dot(reflect(-vLv, vNrm), vec3(0.0, 0.0, 1.0)), 0.0), mix(26.0, 60.0, uGlit)) * (1.0 + uGlit * 2.5);
  vChan = chv; vG = g; vAlpha = alpha;
  gl_Position = projectionMatrix * mv;
  gl_PointSize = alpha < 0.002 ? 0.0 : max(1.0, uPt * uSize * uSizeMul * uScale / -mv.z * sizeK * (1.0 + g * 0.6));
}
`,$o=12;function T0(r){return`#define PH_FUR
`+A0+`
attribute float aEnd;
attribute float aSide;
${r?`attribute float aHid;
uniform float uOut, uTexW, uTexH;
varying vec4 vOut;`:""}
uniform float uLen, uVar, uMode, uLagAmt, uBrush, uRootA, uDens, uWave, uWaber, uThick, uDpr, uGrow, uOutl, uTufts, uTaper;
uniform vec2 uRes;
uniform mat4 uLagM;
varying float vA;
varying float vB;
varying float vS;
varying float vW;
varying float vFogF;
varying float vT;
varying float vPh;
varying float vGT;
uniform float uCatch;
varying vec4 vFurC;
vec3 R0; vec3 D; vec3 P1; vec3 P2; vec3 BEND; float L; float PH;
vec3 curve(float t) {
  vec3 c = R0 + D * L * t + BEND * L * t * t;
  float w = sin(t * 9.0 - uTime * 2.4 + PH) * uWave * L * 0.16 * t;
  float w2 = cos(t * 7.0 - uTime * 1.9 + PH * 1.7) * uWave * L * 0.1 * t;
  vec3 swy = (P1 * sin(uTime * 0.85 + PH) + P2 * cos(uTime * 0.63 + PH * 2.3)) * uWaber * L * 0.45 * t * t;
  float curl = sin(t * 3.1 + uTime * 0.7 + PH) * uWaber * L * 0.12 * t;
  return c + P1 * (w + curl) + P2 * w2 + swy;
}
void main() {
`+R0+`
  // Wuchsrichtung: Fell = Oberflächen-Richtung (außen/innen gemischt), Gras = nach oben, Haar = hängend
  vec3 dir;
  if (uMode < 0.5) {
    float inward = step((uGrow + 1.0) * 0.5, fract(aRand.x * 57.31 + aRand.w * 11.17));
    vec3 n = normalize(aNormal + (aRand.xyz - 0.5) * 0.45 + vec3(0.0001));
    dir = normalize(mat3(modelMatrix) * n) * (1.0 - 2.0 * inward);
  } else if (uMode < 1.5) {
    dir = normalize(vec3((aRand.x - 0.5) * 0.35, 1.0, (aRand.z - 0.5) * 0.35));
  } else {
    dir = normalize(vec3((aRand.x - 0.5) * 0.25, -1.0, (aRand.z - 0.5) * 0.25));
  }
  // 17c: Kämmen – gemalte Strichrichtung (Objektraum) legt die Haare flach in diese Richtung, leicht vom Körper weg
  if (uPaintOn > 0.5 && uComb > 0.5) {
    vec4 cv = paintAt(tPaint6, pPaint);
    if (cv.a > 0.004) {
      vec3 cd = mat3(modelMatrix) * (clamp(cv.rgb / cv.a, 0.0, 1.0) * 2.0 - 1.0);
      vec3 ct = cd - dir * dot(cd, dir); float cl = length(ct);
      if (cl > 0.01) dir = normalize(mix(dir, normalize(ct / cl + dir * 0.22), clamp(cv.a * 1.15, 0.0, 0.94)));
    }
  }
  // losgerissene Haare taumeln
  dir = normalize(mix(dir, normalize(dir + wd * 1.5 + sw * 0.8), windy * ph));
  // Länge: Varianz, Ausreißer (einzelne sehr lange Haare), Büschel (Längen in Flecken, objektfest)
  float lv = 1.0 - uVar + uVar * aRand.w * 1.6;
  float outl = step(1.0 - uOutl * 0.12, fract(aRand.y * 37.13 + aRand.x * 5.31));
  lv *= 1.0 + outl * (1.8 + 2.0 * fract(aRand.z * 19.7));
  float tf = clamp((sin(aTo.x * 3.7 + 1.3) * sin(aTo.y * 3.1 + 0.4) + 0.6 * sin(aTo.z * 4.3 + aTo.x * 1.7 + 2.2)) * 0.6 + 0.5, 0.0, 1.0);
  lv *= mix(1.0, 0.12 + 1.75 * tf * tf, uTufts);
  L = uLen * lv * 0.6;
  // 16c: Fell malen – Länge (länger · kürzer bis 0 · nur wo gemalt), Dicke, Farbe
  float fLen = 1.0, fThk = 1.0; vFurC = vec4(0.0);
  if (uPaintOn > 0.5) {
    vec4 f3 = paintAt(tPaint3, pPaint), f2 = paintAt(tPaint2, pPaint), f4 = paintAt(tPaint4, pPaint);
    fLen = (1.0 + f3.g * 2.0) * (1.0 - f3.b) * (uFurOnly > 0.5 ? smoothstep(0.02, 0.6, f3.r) : 1.0);
    fThk = (1.0 + f3.a * 2.0) * (1.0 - f2.a * 0.85);
    if (f4.a > 0.004) vFurC = vec4(clamp(f4.rgb / f4.a, 0.0, 1.0), f4.a);
  } else if (uFurOnly > 0.5) fLen = 0.0;
  L *= fLen;
  R0 = wp.xyz; D = dir; PH = aRand.y * 6.2832 + aRand.z * 3.0;
  vec3 up = abs(dir.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
  P1 = normalize(cross(dir, up)); P2 = cross(dir, P1);

  vec3 bend = vec3(0.0);
  float swy2 = sin(uTime * 1.6 + dot(wp.xyz, wd) * 2.5 + aRand.y * 6.28) * 0.5 + 0.5;
  bend += wd * uWind * (0.3 + 0.55 * swy2) * (1.0 - windy) * (1.0 + uFlow * 0.6 * (edgeW - 0.5)) * (1.0 + uCatch * 2.2);
  // 17c: Windfang – Haare flattern im Wind (eigene Phase je Haar)
  bend += (P1 * sin(uTime * 6.3 + PH * 3.0) + P2 * cos(uTime * 4.7 + PH * 2.0) * 0.6) * uCatch * uWind * 0.45 * (0.5 + swy2);
  // 23a: Kraftfelder kämmen die Haare – Wirbel legt sie im Kreis, Kraftpunkt drückt/zieht, Strömung schiebt entlang der Achse
  for (int vi = 0; vi < 6; vi++) {
    vec4 vt = uVort[vi];
    if (vt.w == 0.0) continue;
    vec3 vax = uVortA[vi].xyz, rel = R0 - vt.xyz;
    float hh = dot(rel, vax); vec3 rad = rel - vax * hh;
    float fall = exp(-dot(rad, rad) / (uVortA[vi].w * uVortA[vi].w));
    if (uVortL[vi] > 0.0) fall *= exp(-(hh * hh) / (uVortL[vi] * uVortL[vi]));
    vec3 fd = uVortT[vi] < 0.5 ? normalize(cross(vax, rad) + vec3(0.0001)) : (uVortT[vi] < 1.5 ? normalize(rad + vec3(0.0001)) : vax);
    bend += fd * vt.w * fall * 1.5 * (0.8 + 0.2 * swy2) * (1.0 + uCatch);
  }
  vec3 lag = (uLagM * vec4(base, 1.0)).xyz - (modelMatrix * vec4(base, 1.0)).xyz;
  bend += lag * uLagAmt * 2.4 / max(L, 0.05);
  vec2 dd = base.xy - uTouch;
  float fo = smoothstep(uRadius, 0.0, length(dd)) * uBrush;
  bend += normalize(mat3(modelMatrix) * vec3(dd + vec2(0.0001), 0.3)) * 1.6 * fo;
  bend -= dir * dot(bend, dir);
  float bl = length(bend);
  float bmax = 1.6 + uCatch * 0.9;
  if (bl > bmax) bend *= bmax / bl;
  BEND = bend;

  float hid = step(uDens, fract(aRand.y * 91.7 + aRand.z * 13.3) - 0.0001);
  hid = max(hid, step(fLen, 0.03)); // 16c: weggemalt bzw. nicht hingemalt = kein Haar
${r?"":"  if (hid > 0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }"}
  float t = aEnd;
  vec3 p0 = curve(t);
  float tn = t < 0.999 ? t + 0.02 : t - 0.02;
  vec3 p1 = curve(tn);
  mat4 vp = projectionMatrix * viewMatrix;
  vec4 c0 = vp * vec4(p0, 1.0);
  vec4 c1 = vp * vec4(p1, 1.0);
  vec2 sd = (c1.xy / c1.w - c0.xy / c0.w) * uRes;
  if (t >= 0.999) sd = -sd;
  vec2 nn = length(sd) > 0.0001 ? normalize(vec2(-sd.y, sd.x)) : vec2(1.0, 0.0);
  // Dicke im Weltmaß (wie die Partikel): wächst mit Zoom, Ausschnitt und Ausgabegröße. 1,2 ≈ früheres Bild bei 100 %
  vec4 mvR = viewMatrix * vec4(R0, 1.0);
  float hairK = uThick * 0.009 * uScale / max(0.1, -mvR.z) * fThk;
  float wpx = hairK * (1.0 - uVar * 0.7 + uVar * 0.7 * aRand.y * 2.0) * (1.0 - t * 0.97 * uTaper);
  float wd2 = max(wpx, 1.0);
  vec4 mv = viewMatrix * vec4(p0, 1.0);
  float f = clamp((uCamZ + mv.z) / 1.2, -1.0, 1.0) * 0.5 + 0.5;
  vB = mix(1.0, 0.05 + 0.95 * pow(f, 1.35), uCue) * coreK(aCore);
  vShade = uLiOn > 0.5 ? smoothstep(0.5 - mix(0.48, 0.03, uLiHard), 0.5 + mix(0.48, 0.03, uLiHard), dot(nW, uLiDir) * 0.5 + 0.5) : 1.0; // 24a
  vGT = gradT;
  vA = alpha * uRootA * (1.0 - t * mix(0.45, 1.0, uTaper)) * min(1.0, wpx); // ohne Verjüngung bleibt die Spitze sichtbarer
  vFogF = uFog * pow(1.0 - f, 1.2);
  vS = aSide;
  vW = wd2;
  vT = t; vPh = fract(aRand.y * 7.31 + aRand.w * 3.17);
${r?`  vOut = uOut < 0.5 ? vec4(c0.xy / c0.w, wpx, c0.w) : (uOut < 1.5 ? vec4(alpha * uRootA * (1.0 - hid) * min(1.0, hairK), vB, clamp(vFogF, 0.0, 0.99) + floor(vShade * 15.0 + 0.5), gradT) : vFurC);
  float idx = aHid * ${$o+1}.0 + floor(aEnd * ${$o}.0 + 0.5);
  float px = mod(idx, uTexW), py = floor(idx / uTexW);
  gl_Position = vec4((px + 0.5) / uTexW * 2.0 - 1.0, (py + 0.5) / uTexH * 2.0 - 1.0, 0.0, 1.0);
  gl_PointSize = 1.0;`:`  c0.xy += nn * aSide * wd2 / uRes * c0.w;
  gl_Position = c0;`}
}
`}var L_=`
precision mediump float;
uniform vec3 uInk, uFogCol, uPulseCol;
uniform highp float uLiOn; uniform float uLiDepth, uLiDark, uLiTint; uniform vec3 uLiCol; varying float vShade; // 24a
uniform highp float uTime; // gleiche Genauigkeit wie im Vertex-Shader, sonst verweigert WebGL das Programm
uniform float uGlowPass, uFurGrad, uPulse, uPulseReach, uPulseSpd, uPulseW, uPulseN, uPulseRnd;
uniform vec3 uFurLit; uniform float uFurLitOn; // 17c: eigene Lichtfarbe des Fells (Puls, Schein bei „Farbe wie Partikel“)
varying float vA;
varying float vB;
varying float vS;
varying float vW;
varying float vFogF;
varying float vT;
varying float vPh;
varying float vGT;
varying vec4 vFurC;
uniform sampler2D uGradTex;
void main() {
  // satter Kern, nur ~1 px Kantenglättung – dicke Haare werden dicker, nicht bloß heller
  float aa = clamp((1.0 - abs(vS)) * vW * 0.5 + 0.5, 0.0, 1.0);
  float edge = mix(1.0, aa, clamp((vW - 1.5) / 1.5, 0.0, 1.0));
  float a = vA * vB * edge;
  // Lichtpuls: wandert die Haare entlang bis zur Reichweite
  // Wellen laufen von der Wurzel nach außen; Anzahl = Pulse gleichzeitig je Haar, Zufall = versetzter Start je Haar
  float dd = fract(vT * uPulseN / max(uPulseReach, 0.05) - uTime * uPulseSpd - vPh * uPulseRnd);
  float pulse = uPulse * exp(-pow(min(dd, 1.0 - dd) * uPulseW, 2.0)) * step(vT, uPulseReach + 0.05);
  a *= 1.0 + pulse * 1.5;
  if (uGlowPass > 0.5) {
    // Glow-Verlauf entlang des Haars: + = nur Wurzel (dickes Ende), − = Spitze
    float gr = uFurGrad >= 0.0 ? mix(1.0, 1.0 - vT, uFurGrad) : mix(1.0, vT * 1.6, -uFurGrad);
    a *= gr * (1.0 + pulse * 3.0);
  }
  a = min(a, 1.0);
  if (a < 0.003) discard;
  vec3 ink = vGT >= 0.0 ? texture2D(uGradTex, vec2(vGT, 0.5)).rgb : uInk;
  ink = mix(ink, vFurC.rgb, clamp(vFurC.a, 0.0, 1.0)); // 16c: gemalte Fellfarbe
  vec3 col = mix(ink, uFogCol, clamp(vFogF, 0.0, 1.0));
  vec3 litC = uFurLitOn > 0.5 ? uFurLit : uPulseCol;
  col = mix(col, litC, clamp(pulse, 0.0, 1.0));
  if (uGlowPass > 0.5 && uFurLitOn > 0.5) col = mix(uFurLit, litC, clamp(pulse, 0.0, 1.0));
  if (uLiOn > 0.5) { float sd = (1.0 - vShade) * uLiDepth; col = mix(col, uLiCol, vShade * vShade * uLiTint); if (uLiDark > 0.5) { col *= 1.0 - sd; a *= 1.0 - sd * 0.55; } else a *= 1.0 - vShade * uLiDepth * 0.75; } // 24a
  gl_FragColor = vec4(col * a, a);
}
`,C_=`
precision mediump float;
uniform vec3 uInk, uGlA, uGlB, uFogCol, uLitCol; uniform vec3 uEmbCol; uniform float uEmbTint; // 26a3: Glühen in eigener Farbe
uniform vec3 uSparkCol;
uniform highp float uLiOn; uniform float uLiDepth, uLiDark, uLiTint; uniform vec3 uLiCol; varying float vShade; // 24a
varying vec3 vNrm, vLv; varying float vSpec; // 24d
uniform float uSoot;
varying float vSparkC;
varying float vGradT;
varying float vSparkT;
uniform sampler2D uGradTex, uSparkTex;
uniform float uShape;
varying vec4 vPaintC;
varying float vLit, vEmb;
uniform sampler2D uAtlas;
varying float vFog;
varying float vAlpha;
varying float vBright;
varying float vChan;
varying float vG;
varying float vRot;
// Formen als Distanzfelder (gleiche Maße wie die Vektor-Formen im Export)
float sdTri(vec2 p, float r) { const float k = 1.7320508; p.y = -p.y; p.x = abs(p.x) - r; p.y = p.y + r / k; if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) / 2.0; p.x -= clamp(p.x, -2.0 * r, 0.0); return -length(p) * sign(p.y); }
float sdHex(vec2 p, float r) { const vec3 k = vec3(-0.866025404, 0.5, 0.577350269); p = abs(p); p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy; p -= vec2(clamp(p.x, -k.z * r, k.z * r), r); return length(p) * sign(p.y); }
void main() {
  if (vAlpha < 0.002) discard;
  vec2 c = gl_PointCoord - 0.5;
  float cs = cos(vRot), sn = sin(vRot);
  vec2 q = vec2(cs * c.x - sn * c.y, sn * c.x + cs * c.y);
  float soft, kSh = 1.0, kSp = 0.0;
  if (uShape > 10.5) { // 24d: Plättchen – liegt auf der Oberfläche, wird beim Kippen schmal, blitzt im Licht
    vec2 cc = vec2(c.x, -c.y), dn = normalize(vNrm.xy + vec2(1e-4, 0.0));
    float rr = length(vec2(dot(cc, dn) / max(abs(vNrm.z), 0.12), dot(cc, vec2(-dn.y, dn.x))));
    soft = 1.0 - smoothstep(0.40, 0.46, rr);
    kSh = 0.62 + 0.38 * abs(vNrm.z); kSp = min(vSpec * 1.6, 2.5);
  }
  else if (uShape > 9.5) { // 24d: Kugel – jeder Punkt eine winzige beleuchtete Kugel mit Glanzpunkt
    float r = length(c); if (r > 0.46) discard; soft = 1.0 - smoothstep(0.42, 0.46, r);
    vec3 kn = vec3(c.x / 0.46, -c.y / 0.46, 0.0); kn.z = sqrt(max(0.0, 1.0 - dot(kn.xy, kn.xy)));
    kSh = 0.38 + 0.62 * max(dot(kn, vLv), 0.0); kSp = pow(max(dot(reflect(-vLv, kn), vec3(0.0, 0.0, 1.0)), 0.0), 22.0) * 0.75;
  }
  else if (uShape < 0.5) { float r = length(c); if (r > 0.5) discard; soft = smoothstep(0.5, 0.2, r); }
  else if (uShape < 1.5) soft = 1.0 - smoothstep(0.40, 0.46, length(c));
  else if (uShape < 2.5) soft = 1.0 - smoothstep(0.30, 0.345, max(abs(q.x), abs(q.y)));
  else if (uShape < 3.5) soft = 1.0 - smoothstep(-0.02, 0.02, sdTri(q, 0.4));
  else if (uShape < 4.5) soft = 1.0 - smoothstep(-0.02, 0.02, sdHex(q, 0.4));
  else if (uShape < 5.5) soft = (1.0 - smoothstep(0.42, 0.47, abs(q.x))) * (1.0 - smoothstep(0.035, 0.08, abs(q.y)));
  else {
    vec2 uv = q + 0.5;
    if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) discard;
    soft = texture2D(uAtlas, vec2((uShape - 6.0 + uv.x) / 4.0, 1.0 - uv.y)).a;
  }
  if (soft < 0.01) discard;
  vec3 ink = vGradT >= 0.0 ? texture2D(uGradTex, vec2(vGradT, 0.5)).rgb : uInk; // 13b: Partikel-Verlauf
  ink = mix(ink, vPaintC.rgb, clamp(vPaintC.a, 0.0, 1.0)); // 16b: gemalte Farbe ersetzt die Grundfarbe
  vec3 chc = vChan < 0.5 ? uGlA : (vChan < 1.5 ? ink : uGlB);
  vec3 col = mix(ink, chc, clamp(vG * 2.2, 0.0, 1.0));
  col = mix(col, uFogCol, clamp(vFog, 0.0, 1.0)); // Tiefennebel: hinten zur Grundfarbe
  col = mix(col, uLitCol, clamp(vLit * 1.2, 0.0, 1.0)); // Leuchten-Stempel in der Glow-Farbe
  col = mix(col, vSparkT >= 0.0 ? texture2D(uSparkTex, vec2(vSparkT, 0.5)).rgb : uSparkCol, vSparkC); // Funkenflug (13d: optional als Verlauf)
  col = mix(col, vec3(0.10, 0.09, 0.085), vSparkC * uSoot * 0.92); // 14e: Ruß-Funken – auf hellem Grund dunkel statt hell
  col = col * kSh + vec3(kSp) * (uLiOn > 0.5 ? mix(vec3(1.0), uLiCol, uLiTint) : vec3(1.0)); // 24d
  // 25c: Glut – Farbe nach Hitze (dunkelrot → Signal → gelb → weiß), leuchtet unabhängig vom Licht
  float he = clamp(vEmb, 0.0, 1.3);
  vec3 hcol = he < 0.45 ? mix(vec3(0.35, 0.03, 0.0), vec3(0.91, 0.27, 0.12), he / 0.45) : (he < 0.85 ? mix(vec3(0.91, 0.27, 0.12), vec3(1.0, 0.78, 0.38), (he - 0.45) / 0.4) : mix(vec3(1.0, 0.78, 0.38), vec3(1.0, 0.97, 0.9), min(1.0, (he - 0.85) / 0.4)));
  vec3 tcol = he < 0.6 ? mix(uEmbCol * 0.22, uEmbCol, he / 0.6) : mix(uEmbCol, mix(uEmbCol, vec3(1.0), 0.85), min(1.0, (he - 0.6) / 0.7)); // 26a3: dunkel getönt → Farbe → heller Kern
  hcol = mix(hcol, tcol, uEmbTint);
  col = mix(col, hcol, clamp(vEmb * 1.5, 0.0, 1.0));
  float a = vAlpha * soft * vBright;
  if (uLiOn > 0.5) { // 24a: Licht – dunkler Grund: Schattenseite versinkt · heller Grund: Schattenseite wird dunkler Ton
    float sd = (1.0 - vShade) * uLiDepth;
    col = mix(col, uLiCol, vShade * vShade * uLiTint);
    // dunkler Grund: Schattenseite wird Ton → schwarz (sonst addieren sich dichte Stellen wieder zu Hell)
    // heller Grund: wie Bleistift – Schattenseite bleibt satt, die Lichtseite hellt sich zum Papier auf
    if (uLiDark > 0.5) { col *= 1.0 - sd; a *= 1.0 - sd * 0.55; } else a *= 1.0 - vShade * uLiDepth * 0.75;
  }
  gl_FragColor = vec4(col * a, a); // vormultipliert → funktioniert auf hellem und dunklem Grund
}
`;function Bf(r){let e=r;return()=>(e=e*16807%2147483647)/2147483647}function P_(){let r=Bf(7),e=[];for(let t=0;t<6;t++){let n=-.17+t*.068+(r()-.5)*.02,i=.022+r()*.03,s=-.47+r()*.1,a=.36+r()*.12,o=[];for(let c=0;c<=8;c++){let u=c/8,h=s+(a-s)*u;o.push([h,n-i*(1-u*.7)+Math.sin(u*6+t)*.008])}for(let c=8;c>=0;c--){let u=c/8,h=s+(a-s)*u;o.push([h,n+i*(1-u*.85)+Math.sin(u*5+t*2)*.008])}e.push(o)}return e}function D_(){let r=Bf(13),e=[];for(let n=0;n<22;n++){let i=n/22*Math.PI*2,s=.27+(r()-.5)*.09+Math.sin(i*3)*.03;e.push([Math.cos(i)*s-.04,Math.sin(i)*s])}let t=[[.33,-.18,.05],[.4,.12,.035],[.27,.3,.025]].map(([n,i,s])=>Array.from({length:10},(a,o)=>{let c=o/10*Math.PI*2;return[n+Math.cos(c)*s,i+Math.sin(c)*s]}));return[e,...t]}function z_(){let r=Bf(29),e=[];for(let t=0;t<9;t++){let n=-.36+t/8*.72+(r()-.5)*.05,i=(r()-.5)*.16,s=.05+r()*.06,a=.018+r()*.03,o=(r()-.5)*.6,c=Math.cos(o),u=Math.sin(o);e.push([[-s,-a],[s,-a],[s,a],[-s,a]].map(([h,d])=>[n+h*c-d*u,i+h*u+d*c]))}return e}var Hf={dot:{id:0,circle:.36,size:1,label:"Punkt"},circle:{id:1,circle:.44,size:.86,label:"Kreis"},korn:{id:1,circle:.44,size:.4,label:"Korn – winzig und hart, wie Filmkorn"},kugel:{id:10,circle:.44,size:1.1,label:"Kugel – jeder Punkt beleuchtet, mit Glanzpunkt"},plate:{id:11,circle:.44,size:1.25,label:"Plättchen – liegt auf der Oberfläche, kippt mit und blitzt im Licht"},square:{id:2,polys:[[[-.325,-.325],[.325,-.325],[.325,.325],[-.325,.325]]],size:1.05,label:"Quadrat"},tri:{id:3,polys:[[[0,-.462],[.4,.231],[-.4,.231]]],size:1.32,label:"Dreieck"},hex:{id:4,polys:[[[-.231,-.4],[.231,-.4],[.462,0],[.231,.4],[-.231,.4],[-.462,0]]],size:.92,label:"Sechseck"},line:{id:5,polys:[[[-.445,-.055],[.445,-.055],[.445,.055],[-.445,.055]]],size:1.9,label:"Strich"},bristle:{id:6,polys:P_(),size:2.1,label:"Pinsel"},blob:{id:7,polys:D_(),size:1.6,label:"Klecks"},chalk:{id:8,polys:z_(),size:2.1,label:"Kreide"},custom:{id:9,size:1.5,label:"Eigene"}};function F_(r){let e=new DOMParser().parseFromString(r,"image/svg+xml"),t=e.documentElement;if(!t||t.nodeName.toLowerCase()!=="svg"||e.querySelector("parsererror"))throw new Error("Kein lesbares SVG");let n=(t.getAttribute("viewBox")||"").trim().split(/[\s,]+/).map(Number);(n.length!==4||n.some(isNaN))&&(n=[0,0,parseFloat(t.getAttribute("width"))||100,parseFloat(t.getAttribute("height"))||100]);let i=t.innerHTML.replace(/<script[\s\S]*?<\/script>/gi,""),s=.92/Math.max(n[2],n[3]),a=-n[0]-n[2]/2,o=-n[1]-n[3]/2,c=(i.match(/[0-9.]+[ ,]+-?[0-9.]+/g)||[]).length;return{inner:i,transform:`scale(${s}) translate(${a} ${o})`,vb:n,nodes:c}}var Ko="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";function L0(r,e,t={}){let n={...e},i=Math.min(window.innerWidth,window.innerHeight)<700||window.matchMedia("(pointer: coarse)").matches,s=!t.fullMotion&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,a=Math.max(2e3,Math.round((t.budget||(i?12e3:24e3))*Math.min(1,t.share||1))),o=Math.min(a,i?12e3:24e3),c=1.5,u=!1,h=document.createElement("canvas");h.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;",r.appendChild(h);let d=new Rn({canvas:h,antialias:!1,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});d.autoClear=!1;let m=35,v=new di(m,1,.1,100),y=new Ti,x=new Or;y.add(x);let A=new nr(new Uint8Array(256*4).fill(255),256,1,Jn);A.magFilter=A.minFilter=Bn,A.wrapS=A.wrapT=Vi,A.needsUpdate=!0;let M=new nr(new Uint8Array(256*4).fill(255),256,1,Jn);M.magFilter=Bn,M.minFilter=Bn,M.wrapS=M.wrapT=Vi,M.needsUpdate=!0;let f={uTime:{value:0},uMorph:{value:1},uExplode:{value:0},uIntroStyle:{value:0},uSize:{value:1},uPt:{value:.0095},uScale:{value:600},uWind:{value:.5},uWindAngle:{value:0},uGust:{value:.4},uCue:{value:.7},uCamZ:{value:6},uTurb:{value:0},uTurbSize:{value:.5},uCore:{value:0},uFog:{value:0},uFogCol:{value:new Ye(15131096)},uDfA:{value:Array.from({length:6},()=>new Bt)},uDfB:{value:Array.from({length:6},()=>new Bt)},uDfN:{value:0},uDefOn:{value:0},uDefR:{value:.7},uPinchK:{value:0},uDefC:{value:Array.from({length:6},()=>new C)},uDefD:{value:Array.from({length:6},()=>new C)},uPinchC:{value:new C},uPinchA:{value:new C},uVort:{value:Array.from({length:6},()=>new Bt)},uVortT:{value:[0,0,0,0,0,0]},uVortA:{value:Array.from({length:6},()=>new Bt(0,0,1,1))},uVortL:{value:[0,0,0,0,0,0]},uSpin:{value:.35},uFollow:{value:0},uSizeMul:{value:1},uShape:{value:0},uAtlas:{value:null},uGlowPass:{value:0},uFurGrad:{value:0},uPulse:{value:0},uPulseReach:{value:1},uPulseSpd:{value:.45},uPulseW:{value:9},uPulseN:{value:1},uPulseRnd:{value:1},uPulseCol:{value:new Ye(15222302)},uSdf:{value:null},uSdfMin:{value:new C(-2,-2,-2)},uSdfSize:{value:new C(4,4,4)},uSdfOn:{value:0},uHull:{value:null},uHullMin:{value:new C},uHullSize:{value:new C(1,1,1)},uHullOn:{value:0},uHullSoft:{value:.12},uHullGap:{value:.02},uHullInv:{value:new st},uHullM:{value:new st},uFlow:{value:0},uPoints:{value:1},uWindShow:{value:1},uDust:{value:0},uDustR:{value:.5},uGlit:{value:.5},uGlintN:{value:.5},uGlintLen:{value:.5},uGlintOn:{value:0},uDensK:{value:Math.pow(Math.min(1,(i?12e3:24e3)/(t.budget||(i?12e3:24e3))),.6)},uLiOn:{value:0},uLiHard:{value:.35},uLiDir:{value:new C(-.6,.45,.65)},uLiDepth:{value:.7},uLiDark:{value:1},uLiTint:{value:0},uLiCol:{value:new Ye(1,1,1)},uStampZ:{value:new Array(8).fill(0)},uHullR:{value:new C(1.1,1.1,1.1)},uInvModel:{value:new st},uGlitch:{value:0},uRadius:{value:.6},uGlK:{value:new C(1,1,.4)},uGlDir:{value:new be(1,0)},uGlScan:{value:0},uGlNoise:{value:0},uGlShape:{value:0},uGlStr:{value:1},uGlQ:{value:16},uWindTilt:{value:0},uCopy:{value:0},uSplit:{value:1},uTouch:{value:new be},uPass:{value:0},uFade:{value:1},uStamps:{value:Array.from({length:8},()=>new Bt)},uLights:{value:Array.from({length:6},()=>new Bt(0,0,0,0))},uWave:{value:Array.from({length:4},()=>new Bt(0,0,0,-1e3))},uEmb:{value:Array.from({length:8},()=>new Bt)},uEmbR:{value:.4},uLightR:{value:.55},uLitCol:{value:new Ye(15222302)},uEmbCol:{value:new Ye(1,1,1)},uEmbTint:{value:0},uSpark:{value:0},uSparkLife:{value:.5},uSparkCool:{value:.4},uGlowBase:{value:1},uGradOn:{value:0},uGradMode:{value:0},uGradDir:{value:new C(0,1,0)},uGradTex:{value:M},uSparkGradOn:{value:0},uSparkTex:{value:A},uSparkCol:{value:new Ye(15222302)},uSoot:{value:0},uAxisAng:{value:0},tPaint:{value:null},tPaint2:{value:null},tPaint3:{value:null},tPaint4:{value:null},uFurOnly:{value:0},tPaint5:{value:null},tPaint6:{value:null},uRelief:{value:0},uComb:{value:0},uPaintOn:{value:0},uPaintBox:{value:new C(2,2,2)},uPaintInv:{value:new Bt(0,0,0,0)},uInk:{value:new Ye(15461092)},uGlA:{value:new Ye(16730716)},uGlB:{value:new Ye(6280447)}},H=document.createElement("canvas");H.width=512,H.height=128;let F=H.getContext("2d");["bristle","blob","chalk"].forEach((l,p)=>{F.save(),F.translate(p*128+64,64),F.scale(128,128),F.fillStyle="#fff";for(let g of Hf[l].polys)F.beginPath(),g.forEach(([w,_],b)=>b?F.lineTo(w,_):F.moveTo(w,_)),F.closePath(),F.fill();F.restore()});let D=new za(H);D.minFilter=Bn,D.generateMipmaps=!1,f.uAtlas.value=D;let E="";async function G(l,p){if(p!==E){if(E=p,F.clearRect(384,0,128,128),l)try{let g=F_(l),w=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-0.5 -0.5 1 1" width="128" height="128"><g transform="${g.transform}" fill="#fff" stroke="#fff">${g.inner}</g></svg>`,_=new Image;if(_.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(w),await _.decode(),p!==E)return;F.drawImage(_,384,0,128,128)}catch(g){console.warn("Phasik: eigene Form",g)}D.needsUpdate=!0}}let J=new Yn({uniforms:f,vertexShader:Jo,fragmentShader:C_,transparent:!0,depthWrite:!1,depthTest:!1});J.blending=Pr,J.blendSrc=Nn,J.blendDst=mi,J.blendSrcAlpha=Nn,J.blendDstAlpha=mi;let ee=new Da(2,2),te=new Yn({uniforms:{tPrev:{value:null},uDecay:{value:.9}},vertexShader:Ko,fragmentShader:`precision mediump float; uniform sampler2D tPrev; uniform float uDecay; varying vec2 vUv;
          void main(){ vec4 c = texture2D(tPrev, vUv) * uDecay; c = max(c - 1.6 / 255.0, 0.0); gl_FragColor = c; }`,depthTest:!1,depthWrite:!1}),ne=new Yn({uniforms:{tCur:{value:null},uBg:{value:new Bt(.043,.047,.059,1)}},vertexShader:Ko,fragmentShader:`precision mediump float; uniform sampler2D tCur; uniform vec4 uBg; varying vec2 vUv;
          void main(){ vec4 t = texture2D(tCur, vUv); vec4 bg = vec4(uBg.rgb * uBg.a, uBg.a); gl_FragColor = t + bg * (1.0 - t.a); }`,depthTest:!1,depthWrite:!1}),ie=new Ti;ie.add(new Xn(ee,te));let W=new Ti;W.add(new Xn(ee,ne));let Z=new Ds,j=null,O=null;function de(){let l=new be;d.getDrawingBufferSize(l);let p={minFilter:Bn,magFilter:Bn,format:Jn,depthBuffer:!1,stencilBuffer:!1};j&&(j.dispose(),O.dispose()),j=new vi(Math.max(1,l.x),Math.max(1,l.y),p),O=new vi(Math.max(1,l.x),Math.max(1,l.y),p),d.setClearColor(0,0),[j,O].forEach(g=>{d.setRenderTarget(g),d.clear()}),d.setRenderTarget(null)}let ge=new An,Me=new Float32Array(a*3),ae=new Float32Array(a*3),ke=new Float32Array(a*4),Ke=new Float32Array(a*3),yt=new Float32Array(a).fill(-1),he=new Float32Array(a).fill(-1),Te=new Float32Array(a*3),Je=new Float32Array(a*3);for(let l=0;l<a;l++)Te[l*3+2]=Je[l*3+2]=1;let Re=(l,p,g,w)=>{let _=Math.hypot(p,g,w)||1;Je[l*3]=p/_,Je[l*3+1]=g/_,Je[l*3+2]=w/_};for(let l=0;l<a*4;l++)ke[l]=Math.random();for(let l=0;l<a*3;l++)Ke[l]=Math.random();let Se=new Uint32Array(a);for(let l=0;l<a;l++)Se[l]=l;for(let l=a-1;l>0;l--){let p=Math.floor(Math.random()*(l+1)),g=Se[l];Se[l]=Se[p],Se[p]=g}ge.setAttribute("position",new kt(new Float32Array(a*3),3)),ge.setAttribute("aFrom",new kt(Me,3)),ge.setAttribute("aTo",new kt(ae,3)),ge.setAttribute("aRand",new kt(ke,4)),ge.setAttribute("aCore",new kt(yt,1)),ge.setAttribute("aNormal",new kt(Te,3));let Oe=new Xr(ge,J);Oe.frustumCulled=!1,x.add(Oe);let et=[1,2].map(l=>{let p=J.clone();p.uniforms={...f,uCopy:{value:l}},p.blending=J.blending,p.blendSrc=J.blendSrc,p.blendDst=J.blendDst,p.blendSrcAlpha=J.blendSrcAlpha,p.blendDstAlpha=J.blendDstAlpha;let g=new Xr(ge,p);return g.frustumCulled=!1,g.visible=!1,x.add(g),g}),zt=new C(1,1,1),le=(()=>{let l=$o,p=(l+1)*2,g=new Oa,w=new Float32Array(p),_=new Float32Array(p),b=[];for(let se=0;se<=l;se++)w[se*2]=w[se*2+1]=se/l,_[se*2]=-1,_[se*2+1]=1,se<l&&b.push(se*2,se*2+1,se*2+2,se*2+1,se*2+3,se*2+2);g.setAttribute("position",new kt(new Float32Array(p*3),3)),g.setAttribute("aEnd",new kt(w,1)),g.setAttribute("aSide",new kt(_,1)),g.setIndex(b);let S=[["aFrom",Me,3],["aTo",ae,3],["aRand",ke,4],["aCore",yt,1],["aNormal",Te,3]],T=se=>{for(let[ue,ce,re]of S)se.setAttribute(ue,new Ua(ce,re));se.instanceCount=a};T(g),g.instanceCount=o;let R={...f,uLen:{value:.45},uVar:{value:.6},uMode:{value:0},uLagAmt:{value:.7},uBrush:{value:0},uRootA:{value:.6},uDens:{value:.5},uCatch:{value:0},uFurLit:{value:new Ye(1,1,1)},uFurLitOn:{value:0},uWave:{value:.4},uWaber:{value:.4},uThick:{value:1.2},uTaper:{value:.85},uDpr:{value:1},uRes:{value:new be(1,1)},uGrow:{value:1},uOutl:{value:0},uTufts:{value:0},uLagM:{value:new st}},z=new Yn({uniforms:R,vertexShader:T0(!1),fragmentShader:L_,transparent:!0,depthWrite:!1,depthTest:!1,side:Cr});z.blending=Pr,z.blendSrc=Nn,z.blendDst=mi,z.blendSrcAlpha=Nn,z.blendDstAlpha=mi;let I=new Xn(g,z);I.frustumCulled=!1,I.renderOrder=-1,I.visible=!1,x.add(I);let K=null,B=new C,U=new C,q=new Sn,V=new Sn,Q=new Sn,X=new C;function me(se,ue,ce){var wt;K||(K=x.quaternion.clone()),q.copy(K).conjugate(),V.multiplyQuaternions(x.quaternion,q),V.w<0&&(V.x*=-1,V.y*=-1,V.z*=-1,V.w*=-1);let re=Math.min(1,V.w),_e=Math.sqrt(1-re*re),We=2*Math.acos(re);U.set(0,0,0),_e>1e-5&&U.set(V.x/_e*We,V.y/_e*We,V.z/_e*We);let rt=(wt=ue.furStiff)!=null?wt:.35,pe=14+240*rt,qe=2*Math.sqrt(pe)*(.18+.7*rt);B.x+=(U.x*pe-B.x*qe)*se,B.y+=(U.y*pe-B.y*qe)*se,B.z+=(U.z*pe-B.z*qe)*se;let Kt=B.length()*se;Kt>1e-7&&(X.copy(B).normalize(),Q.setFromAxisAngle(X,Kt),K.premultiply(Q).normalize()),R.uLagM.value.compose(x.position,K,zt),R.uLagAmt.value=1-.75*rt,R.uBrush.value+=((ce?1:0)-R.uBrush.value)*(1-Math.exp(-se*(ce?10:3)))}let Fe=null,Ze=null;function at(){for(let[se]of S)se!=="aRand"&&(g.attributes[se].needsUpdate=!0,Fe&&(Fe.attributes[se].needsUpdate=!0))}function ye(){if(Ze)return Ze;let se=$o+1,ue=new Oa,ce=new Float32Array(se),re=new Float32Array(se);for(let Fn=0;Fn<se;Fn++)ce[Fn]=Fn/$o;ue.setAttribute("position",new kt(new Float32Array(se*3),3)),ue.setAttribute("aEnd",new kt(ce,1)),ue.setAttribute("aSide",new kt(re,1)),T(ue),ue.instanceCount=o;let _e=new Float32Array(a);for(let Fn=0;Fn<a;Fn++)_e[Fn]=Fn;ue.setAttribute("aHid",new Ua(_e,1)),Fe=ue;let We=1024,rt=Math.ceil(a*se/We),pe=new Yn({uniforms:{...R,uOut:{value:0},uTexW:{value:We},uTexH:{value:rt},uCopy:{value:0},uSplit:{value:0}},vertexShader:T0(!0),fragmentShader:"precision highp float; varying vec4 vOut; void main(){ gl_FragColor = vOut; }",depthTest:!1,depthWrite:!1,blending:Ar}),qe=new Xr(ue,pe);qe.frustumCulled=!1,qe.matrixAutoUpdate=!1;let Kt=new Ti;Kt.add(qe);let wt=new vi(We,rt,{type:gr,format:Jn,minFilter:ai,magFilter:ai,depthBuffer:!1,stencilBuffer:!1});return Ze={m2:pe,pts:qe,sc:Kt,rt:wt,TWf:We,THf:rt,SN:se},Ze}return{mesh:I,U:R,tickLag:me,touch:at,ensureRB:ye,dispose(){g.dispose(),z.dispose(),Fe&&(Fe.dispose(),Ze.m2.dispose(),Ze.rt.dispose())}}})(),ze=`precision mediump float; uniform sampler2D tSrc; uniform vec2 uDir; varying vec2 vUv;
      void main(){ vec4 c = texture2D(tSrc, vUv) * 0.2270270270;
        c += texture2D(tSrc, vUv + uDir * 1.3846153846) * 0.3162162162; c += texture2D(tSrc, vUv - uDir * 1.3846153846) * 0.3162162162;
        c += texture2D(tSrc, vUv + uDir * 3.2307692308) * 0.0702702703; c += texture2D(tSrc, vUv - uDir * 3.2307692308) * 0.0702702703;
        gl_FragColor = c; }`,Ce=new Yn({uniforms:{tSrc:{value:null},uDir:{value:new be}},vertexShader:Ko,fragmentShader:ze,depthTest:!1,depthWrite:!1,blending:Ar}),tt=new Ti;tt.add(new Xn(ee,Ce));let Pe=`precision mediump float; uniform sampler2D tSrc, tOrig; uniform vec2 uDir; uniform float uAmt, uBoth, uFinal; varying vec2 vUv;
      void main(){ vec4 acc = vec4(0.0); float ws = 0.0;
        for (int i = 0; i < 14; i++) { float fi = float(i); float w = exp(-fi * 0.22); acc += texture2D(tSrc, vUv - uDir * fi) * w; if (uBoth > 0.5 && i > 0) acc += texture2D(tSrc, vUv + uDir * fi) * w; ws += uBoth > 0.5 && i > 0 ? 2.0 * w : w; }
        acc /= ws;
        if (uFinal > 0.5) { // Strahlen statt Fläche: quer zur Richtung ein ruhiges Streifenmuster (wie Licht durch Dunst)
          vec2 nd = normalize(uDir + vec2(1e-6)); float q = dot(vUv, vec2(-nd.y, nd.x)) * 90.0, i0 = floor(q), f = fract(q);
          float h0 = fract(sin(i0 * 12.9898) * 43758.5453), h1 = fract(sin((i0 + 1.0) * 12.9898) * 43758.5453);
          float ray = 0.25 + 1.1 * pow(mix(h0, h1, f * f * (3.0 - 2.0 * f)), 1.6);
          acc *= ray; }
        gl_FragColor = uFinal > 0.5 ? min(texture2D(tOrig, vUv) + acc * uAmt, vec4(1.0)) : acc; }`,k=new Yn({uniforms:{tSrc:{value:null},tOrig:{value:null},uDir:{value:new be},uAmt:{value:1},uBoth:{value:0},uFinal:{value:0}},vertexShader:Ko,fragmentShader:Pe,depthTest:!1,depthWrite:!1,blending:Ar}),P=new Ti;P.add(new Xn(ee,k));let ve=`
  float gSel = step(fract(aRand.w * 91.7 + aRand.x * 13.1), mix(0.05, 0.42, uGlintN));
  float gLitS = smoothstep(mix(0.82, 0.3, uGlintN), 1.0, vSpec / (1.0 + uGlit * 2.5));
  float gTw = pow(max(0.0, sin(uTime * (0.35 + aRand.z * 0.6) + aRand.y * 62.83)), 14.0) * step(fract(aRand.z * 37.13 + aRand.x * 5.7), 0.08); // 26a: ruhiger // ohne Glanz: nur wenige glimmen kurz auf
  float gS = uGlintOn * mix(gTw, gLitS, step(9.5, uShape)) * gSel * step(0.004, alpha) * (1.0 - loose);
  float gPx = min(900.0, mix(0.06, 0.7, uGlintLen) * uScale / -mv.z * (0.45 + 0.55 * gS));
  float gJ = (aRand.x - 0.5) * 0.25;
`,we=`precision mediump float; uniform vec3 uGlintCol; uniform float uGlintArms, uGlintAng, uGlintAmt, uGlintCore; varying float vGS, vGPx, vGJ;
      void main(){ vec2 p = gl_PointCoord * 2.0 - 1.0; p.y = -p.y; float r = length(p); if (r >= 1.0) discard;
        float n = uGlintArms, seg = 6.2831853 / n, a = atan(p.y, p.x) - uGlintAng - vGJ;
        float am = mod(a + seg * 0.5, seg) - seg * 0.5, idx = mod(floor((a + seg * 0.5) / seg), 2.0);
        float len = (n > 7.0 && idx > 0.5) ? 0.55 : 1.0; // 8 Zacken: Diagonalen kürzer
        float perp = r * abs(sin(am)), w = max(1.1 / vGPx, 0.012);
        float arm = exp(-(perp * perp) / (w * w)) * pow(max(0.0, 1.0 - r / len), 1.8) * step(0.0, cos(am));
        float core = exp(-r * r * 90.0) + 0.3 * exp(-r * r * 14.0);
        float k = clamp((arm + core) * vGS * (0.25 + 1.5 * uGlintAmt), 0.0, 1.0);
        vec3 gc = mix(uGlintCol, vec3(1.0), clamp((exp(-r * r * 60.0) + 0.25 * arm * (1.0 - r)) * uGlintCore, 0.0, 1.0)); // 26c: heller Kern, Zacken in Farbe
        gl_FragColor = vec4(gc * k, k); }`,Ne=null,nt=null,Qt=new Ti,Pt=new be;function Y(l){if(!n.glintOn||!n.glowOn||n.growHidePts)return;if(!Ne){let w=`  gl_Position = projectionMatrix * mv;
  gl_PointSize = alpha < 0.002 ? 0.0 : max(1.0, uPt * uSize * uSizeMul * uScale / -mv.z * sizeK * (1.0 + g * 0.6));`;if(Jo.indexOf(w)<0)return;let _=`uniform float uShape;
varying float vGS, vGPx, vGJ;
`+Jo.replace(w,ve+`  vGS = gS; vGPx = gPx; vGJ = gJ;
  gl_Position = projectionMatrix * mv;
  gl_PointSize = gS < 0.02 ? 0.0 : gPx;`);nt=new Yn({uniforms:{...f,uGlintCol:{value:new Ye},uGlintArms:{value:4},uGlintAng:{value:0},uGlintAmt:{value:.6},uGlintCore:{value:.85}},vertexShader:_,fragmentShader:we,transparent:!0,depthTest:!1,depthWrite:!1}),nt.blending=Pr,nt.blendSrc=nt.blendSrcAlpha=Nn,nt.blendDstAlpha=mi,Ne=new Xr(ge,nt),Ne.frustumCulled=!1,Ne.matrixAutoUpdate=!1,Qt.add(Ne)}let p=Ie(),g=nt.uniforms;g.uGlintCol.value.set(p.col),g.uGlintArms.value=p.arms,g.uGlintAng.value=p.rot,g.uGlintAmt.value=p.amt,nt.blendDst=p.add?Nn:mi,Ne.matrix.copy(x.matrixWorld),Ne.matrixWorldNeedsUpdate=!0,d.render(Qt,l)}let Ie=()=>{var g,w;let l=n.glowMode==="light",p=ii(n.glintCol||(l?n.glowColor:n.glowHot)||(l?"#ECE6DB":"#E8461E"));return{add:l,col:"#"+[p.r,p.g,p.b].map(_=>Math.round(Math.min(1,Math.max(0,_))*255).toString(16).padStart(2,"0")).join(""),arms:n.glintArms||4,rot:(n.glintRot||0)*Math.PI/180,amt:(g=n.glintAmt)!=null?g:.6,len:(w=n.glintLen)!=null?w:.5}},Ge=`uniform float uTime, uGrow, uMaxA, uSway, uThick, uPxH, uCamZ;
      uniform vec4 uEmb[8]; uniform float uEmbR; uniform vec4 uLights[6]; uniform float uLightR; // 26b: Berührung wirkt aufs Wachstum
      uniform float uImpOn, uImpFreq, uImpSpeed, uImpFlick; // 26b: Neuronen-Gewitter
      uniform float uBoltX; uniform vec4 uWave[4]; // 26c: Impuls beim Einschlag · Gewitter auf Berührung
      attribute vec4 aPrev, aNext; attribute float aSide, aA, aW, aR;
      varying float vK, vF, vSide, vEmb, vLit, vImp, vW; varying vec3 vSv, vTc;
      float gh(float x){ return fract(sin(x) * 43758.5453); }
      vec3 gdisp(vec3 p, float a){ float k = uSway * 0.09 * min(a, 1.5); return p + k * vec3(sin(uTime * 1.1 + a * 3.0 + p.y * 2.0), sin(uTime * 0.9 + a * 2.6 + p.z * 2.0 + 1.7), sin(uTime * 0.8 + a * 2.2 + p.x * 2.0 + 3.1)); }
      void main(){
        float front = uGrow * uMaxA, vis = step(aA, front + 1e-4);
        vec4 c = projectionMatrix * modelViewMatrix * vec4(gdisp(position, aA), 1.0);
        vec4 cp = projectionMatrix * modelViewMatrix * vec4(gdisp(aPrev.xyz, aPrev.w), 1.0);
        vec4 cn = projectionMatrix * modelViewMatrix * vec4(gdisp(aNext.xyz, aNext.w), 1.0);
        float asp = projectionMatrix[1][1] / projectionMatrix[0][0];
        vec2 d = cn.xy / cn.w - cp.xy / cp.w; d.x *= asp;
        d = length(d) < 1e-6 ? vec2(1.0, 0.0) : normalize(d);
        vec2 nr = vec2(-d.y, d.x); nr.x /= asp;
        float tip = smoothstep(0.0, 0.06, front - aA);
        // Impulse laufen von den Wurzeln nach außen; nicht jeder Ast feuert jede Welle; einzelne Verbindungen glimmen zufällig auf
        float per = mix(7.0, 1.0, uImpFreq), vel = mix(0.25, 2.2, uImpSpeed), L = uTime * vel - aA, cyc = floor(L / (per * vel)), dd = L - cyc * per * vel;
        float fire = step(gh(aR * 13.1 + cyc * 0.37), 0.35 + 0.65 * uImpFreq);
        float wave = fire * exp(-dd / 0.11) * step(0.0, L);
        float fc = floor(uTime * 3.0 + aR * 7.0), fl = step(1.0 - 0.08 * uImpFlick, gh(aR * 91.7 + fc)) * (0.6 + 0.4 * sin(uTime * 23.0 + aR * 40.0));
        vImp = uImpOn * max(wave, fl * uImpFlick);
        if (uBoltX >= 0.0) vImp = max(vImp, 1.3 * exp(-abs(aA / max(uMaxA, 0.001) - uBoltX) / 0.05)); // 26c: Lichtstoß läuft beim Einschlag durch die Verästelung
        for (int wi = 0; wi < 4; wi++) { float age = uTime - uWave[wi].w; if (age > 0.0 && age < 3.0) { float sp = 0.45 + 0.9 * gh(aR * 3.7 + uWave[wi].w), lag = 0.35 * gh(aR * 11.9 + uWave[wi].w * 1.7); float ag = max(0.0, age - lag); float dw = abs(distance(position, uWave[wi].xyz) * (0.8 + 0.4 * gh(aR * 5.1)) - ag * sp); vImp = max(vImp, 1.4 * exp(-dw / 0.05) * exp(-age / 1.1) * step(gh(aR * 7.3 + uWave[wi].w * 3.1), 0.6)); } } // 26c · 26d: Gewitter auf Berührung – je Strang eigenes Tempo und Verzögerung, nicht mehr kreisrund
        vW = aW;
        float w = max(aW * uThick * projectionMatrix[1][1] / c.w * tip, 1.0 / uPxH) * vis * (1.0 + 0.9 * min(1.0, vImp)); // 26b: Impuls macht den Strang kurz dicker
        c.xy += nr * w * aSide * c.w;
        vK = vis; vF = clamp((uCamZ + (modelViewMatrix * vec4(position, 1.0)).z) / 1.2, -1.0, 1.0) * 0.5 + 0.5;
        // 26b: Röhren-Normale für das Licht (quer zur Linie, zur Kamera gewölbt)
        vSide = aSide; vec3 wp = (modelMatrix * vec4(position, 1.0)).xyz;
        vec3 tw = mat3(modelMatrix) * (aNext.xyz - aPrev.xyz); tw = length(tw) < 1e-6 ? vec3(1.0, 0.0, 0.0) : normalize(tw);
        vTc = normalize(cameraPosition - wp); vec3 sv = cross(tw, vTc); vSv = length(sv) < 1e-6 ? vec3(0.0, 1.0, 0.0) : normalize(sv);
        float emb = 0.0; for (int ei = 0; ei < 8; ei++) { if (uEmb[ei].w > 0.0) emb = max(emb, uEmb[ei].w * smoothstep(uEmbR, uEmbR * 0.1, distance(position, uEmb[ei].xyz))); }
        float lit = 0.0; for (int li = 0; li < 6; li++) { if (uLights[li].w > 0.0) lit = max(lit, uLights[li].w * smoothstep(uLightR, uLightR * 0.15, distance(position, uLights[li].xyz))); }
        vEmb = emb; vLit = lit;
        gl_Position = c; }`,dt=`precision mediump float; uniform vec3 uCol; uniform float uOp; varying float vK, vF;
      uniform vec3 uLitCol, uEmbCol, uImpCol, uLiDir, uLiCol; uniform float uEmbTint, uImpBright, uLiOn, uLiHard, uLiDepth, uLiDark, uLiTint, uGrLight, uCore;
      varying float vSide, vEmb, vLit, vImp, vW; varying vec3 vSv, vTc;
      void main(){
        float a = uOp * vK * (0.55 + 0.45 * vF); vec3 col = uCol;
        if (uLiOn > 0.5 && uGrLight > 0.5) { // 26b: Licht – Schattenseite wie bei den Partikeln
          float s = clamp(vSide, -1.0, 1.0); vec3 n = normalize(vSv * s + vTc * sqrt(max(0.0, 1.0 - s * s)));
          float sh = smoothstep(0.5 - mix(0.48, 0.03, uLiHard), 0.5 + mix(0.48, 0.03, uLiHard), dot(n, uLiDir) * 0.5 + 0.5), sd = (1.0 - sh) * uLiDepth;
          col = mix(col, uLiCol, sh * sh * uLiTint);
          if (uLiDark > 0.5) col *= 1.0 - sd; else a *= 1.0 - sh * uLiDepth * 0.6;
        }
        col = mix(col, uLitCol, clamp(vLit * 1.2, 0.0, 1.0)); a = max(a, min(1.0, vLit) * vK * uOp);
        if (uCore > 0.0) { float c0 = pow(1.0 - min(1.0, abs(vSide)), 2.0) * smoothstep(0.3, 1.0, vW); col = mix(col, vec3(1.0), uCore * c0 * 0.88); } // 26c: Blitz – fast weißer Kern in den starken Kanälen
        float he = clamp(vEmb, 0.0, 1.3);
        vec3 hcol = he < 0.45 ? mix(vec3(0.35, 0.03, 0.0), vec3(0.91, 0.27, 0.12), he / 0.45) : (he < 0.85 ? mix(vec3(0.91, 0.27, 0.12), vec3(1.0, 0.78, 0.38), (he - 0.45) / 0.4) : mix(vec3(1.0, 0.78, 0.38), vec3(1.0, 0.97, 0.9), min(1.0, (he - 0.85) / 0.4)));
        vec3 tcol = he < 0.6 ? mix(uEmbCol * 0.22, uEmbCol, he / 0.6) : mix(uEmbCol, mix(uEmbCol, vec3(1.0), 0.85), min(1.0, (he - 0.6) / 0.7));
        hcol = mix(hcol, tcol, uEmbTint);
        col = mix(col, hcol, clamp(vEmb * 1.5, 0.0, 1.0)); a = max(a, min(1.0, vEmb * 1.2) * vK * uOp);
        float im = clamp(vImp * uImpBright, 0.0, 1.5);
        col = mix(col, mix(uImpCol, vec3(1.0), 0.7 * min(1.0, im)), clamp(im * 1.4, 0.0, 1.0)); a = min(1.0, a + im * vK * uOp * 0.8);
        gl_FragColor = vec4(col * a, a); }`,xe=(()=>{let l={uTime:f.uTime,uCamZ:f.uCamZ,uGrow:{value:1},uMaxA:{value:1},uSway:{value:.4},uThick:{value:.02},uCol:{value:new Ye},uOp:{value:.9},uPxH:{value:1e3},uEmb:f.uEmb,uEmbR:f.uEmbR,uLights:f.uLights,uLightR:f.uLightR,uLitCol:f.uLitCol,uEmbCol:f.uEmbCol,uEmbTint:f.uEmbTint,uLiDir:f.uLiDir,uLiOn:f.uLiOn,uLiHard:f.uLiHard,uLiDepth:f.uLiDepth,uLiDark:f.uLiDark,uLiTint:f.uLiTint,uLiCol:f.uLiCol,uGrLight:{value:1},uCore:{value:0},uBoltX:{value:-1},uWave:f.uWave,uImpOn:{value:0},uImpFreq:{value:.5},uImpSpeed:{value:.5},uImpFlick:{value:.3},uImpBright:{value:.7},uImpCol:{value:new Ye(1,1,1)}},p=new Yn({uniforms:l,vertexShader:Ge,fragmentShader:dt,transparent:!0,depthTest:!1,depthWrite:!1,side:Cr});p.blending=Pr,p.blendSrc=p.blendSrcAlpha=Nn,p.blendDst=p.blendDstAlpha=mi;let g=null,w="",_=null,b=[],S=1,T=-1e9,R=0,z="",I=0,K=Ee=>()=>{Ee|=0,Ee=Ee+1831565813|0;let De=Math.imul(Ee^Ee>>>15,1|Ee);return De=De+Math.imul(De^De>>>7,61|De)^De,((De^De>>>14)>>>0)/4294967296},B=Ee=>{let De=Math.hypot(Ee[0],Ee[1],Ee[2])||1;return[Ee[0]/De,Ee[1]/De,Ee[2]/De]},U=()=>n.growKind==="bolt",q=null,V="";function Q(Ee){let De=Ze();if(De!==V||!q){let Tt=new Map,Ht=.06,Xt=a>6e4?3:a>3e4?2:1;for(let Ft=0;Ft<a;Ft+=Xt){let Mt=Math.floor(ae[Ft*3]/Ht)*73856093^Math.floor(ae[Ft*3+1]/Ht)*19349663^Math.floor(ae[Ft*3+2]/Ht)*83492791,tn=Tt.get(Mt);tn||Tt.set(Mt,tn=[]),tn.push(Ft)}q={g:Tt,cs:Ht},V=De}let{g:ot,cs:Ue}=q,ut=Math.floor(Ee[0]/Ue),je=Math.floor(Ee[1]/Ue),Xe=Math.floor(Ee[2]/Ue),gt=-1,an=1e9;for(let Tt=-1;Tt<=1;Tt++)for(let Ht=-1;Ht<=1;Ht++)for(let Xt=-1;Xt<=1;Xt++){let Ft=ot.get((ut+Tt)*73856093^(je+Ht)*19349663^(Xe+Xt)*83492791);if(Ft)for(let Mt of Ft){let tn=(ae[Mt*3]-Ee[0])**2+(ae[Mt*3+1]-Ee[1])**2+(ae[Mt*3+2]-Ee[2])**2;tn<an&&(an=tn,gt=Mt)}}return gt<0?null:[ae[gt*3],ae[gt*3+1],ae[gt*3+2]]}function X(Ee,De,ot){var vt,It,vn,ct,pt,Gt,bn,nn;ot=ot||{};let Ue=ot.inward||!ot.out&&n.growTarget==="inside",ut=De||n.growSeeds||[],je=[],Xe=(It=(vt=ot.jag)!=null?vt:n.growJag)!=null?It:.5,gt=(ct=(vn=ot.br)!=null?vn:n.growBranch)!=null?ct:.5,an=Math.max(1,Math.min(8,Math.round((Gt=(pt=ot.ns)!=null?pt:n.growStrands)!=null?Gt:2))),Tt=(nn=ot.L)!=null?nn:.3+2.4*Math.pow((bn=n.growLen)!=null?bn:.5,1.2),Ht=24e3,Xt=(ht,Vt)=>Math.hypot(Vt[0]-ht[0],Vt[1]-ht[1],Vt[2]-ht[2]),Ft=(ht,Vt)=>{let on=B([Vt()-.5,Vt()-.5,Vt()-.5]),xn=on[0]*ht[0]+on[1]*ht[1]+on[2]*ht[2];return B([on[0]-ht[0]*xn,on[1]-ht[1]*xn,on[2]-ht[2]*xn])},Mt=(ht,Vt,on,xn,yn,xt)=>{if(Ht<=0)return;if(Ue&&on>0){let kn=Q(Vt);if(!kn)return;Vt=kn}let ft=[ht,Vt],ln=Xt(ht,Vt),cn=ln*(.12+.3*Xe),pn=B([Vt[0]-ht[0],Vt[1]-ht[1],Vt[2]-ht[2]]);for(;ln>.03&&ft.length<257;){let kn=[ft[0]];for(let mn=0;mn<ft.length-1;mn++){let wn=ft[mn],Yt=ft[mn+1],_n=B([Yt[0]-wn[0],Yt[1]-wn[1],Yt[2]-wn[2]]),ri=Ft(_n,xt),Le=(xt()-.5)*2*cn;kn.push([(wn[0]+Yt[0])/2+ri[0]*Le,(wn[1]+Yt[1])/2+ri[1]*Le,(wn[2]+Yt[2])/2+ri[2]*Le],Yt)}ft=kn,ln/=2,cn*=.5,Ue&&(ft=ft.map((mn,wn)=>{if(!wn)return mn;let Yt=Q(mn);return Yt?[mn[0]+(Yt[0]-mn[0])*.8,mn[1]+(Yt[1]-mn[1])*.8,mn[2]+(Yt[2]-mn[2])*.8]:mn}))}let In=[],Dn=xn;if(ft.forEach((kn,mn)=>{mn&&(Dn+=Xt(ft[mn-1],kn)),In.push([kn[0],kn[1],kn[2],Dn,yn*(1-.55*(mn/(ft.length-1)))])}),je.push(In),Ht-=In.length,on<3){let kn=Math.round(gt*(4-on)*(.4+xt()));for(let mn=0;mn<kn;mn++){let wn=Math.floor((.12+.7*xt())*(ft.length-1)),Yt=ft[wn],_n=Ft(pn,xt),ri=Xt(ht,Vt)*(.2+.35*xt())*(1-wn/ft.length);ri<.05||Mt(Yt,[Yt[0]+(pn[0]*.75+_n[0]*.7)*ri,Yt[1]+(pn[1]*.75+_n[1]*.7)*ri,Yt[2]+(pn[2]*.75+_n[2]*.7)*ri],on+1,In[wn][3],yn*.55,xt)}}},tn=(ht,Vt,on,xn,yn,xt,ft)=>{if(Ht<=0)return;let ln=.055,cn=Math.max(3,Math.round(on/ln)),pn=[ht],In=ht,Dn=Vt||B([ft()-.5,ft()-.5,ft()-.5]);for(let wn=0;wn<cn;wn++){Dn=B([Dn[0]+(ft()-.5)*(.6+1.6*Xe),Dn[1]+(ft()-.5)*(.6+1.6*Xe),Dn[2]+(ft()-.5)*(.6+1.6*Xe)]);let Yt=Q([In[0]+Dn[0]*ln,In[1]+Dn[1]*ln,In[2]+Dn[2]*ln]);if(!Yt)break;let _n=[Yt[0]+(ft()-.5)*.012,Yt[1]+(ft()-.5)*.012,Yt[2]+(ft()-.5)*.012];if(Xt(_n,In)<ln*.25){Dn=B([-Dn[1],Dn[0],Dn[2]+.3]);continue}Dn=B([_n[0]-In[0],_n[1]-In[1],_n[2]-In[2]]),pn.push(_n),In=_n}if(pn.length<2)return;let kn=[],mn=yn;if(pn.forEach((wn,Yt)=>{Yt&&(mn+=Xt(pn[Yt-1],wn)),kn.push([wn[0],wn[1],wn[2],mn,xt*(1-.6*(Yt/(pn.length-1)))])}),je.push(kn),Ht-=kn.length,xn<3){let wn=Math.round(gt*(4-xn)*(.5+ft()));for(let Yt=0;Yt<wn;Yt++){let _n=1+Math.floor(ft()*(pn.length-2));_n<1||_n>=pn.length||tn(pn[_n],null,on*(.25+.3*ft())*(1-_n/pn.length),xn+1,kn[_n][3],xt*.55,ft)}}},$t=!ot.out&&n.growTarget==="link"&&ut.length>1;return ut.forEach((ht,Vt)=>{let on=K(1e3+Vt*7919+Ee*104729),xn=[ht[0],ht[1],ht[2]];if($t){if(ut.length===2&&Vt===1)return;let yn=ut[(Vt+1)%ut.length];for(let xt=0;xt<Math.ceil(an/3);xt++)Mt(xn,[yn[0],yn[1],yn[2]],0,0,1,on);return}if(Ue){for(let yn=0;yn<an;yn++)tn(xn,null,Tt,0,0,1,on);return}for(let yn=0;yn<an;yn++){let xt=B([ht[3]+(on()-.5)*1.2,ht[4]+(on()-.5)*1.2,ht[5]+(on()-.5)*1.2]),ft=Tt*(.6+.4*on());Mt(xn,[xn[0]+xt[0]*ft,xn[1]+xt[1]*ft,xn[2]+xt[2]*ft],0,0,1,on)}}),je}let me=Ee=>{let De=Math.sin(Ee*127.1+311.7)*43758.5453;return De-Math.floor(De)};function Fe(Ee){var gt;if(n.growMode==="static")return{k:1+(n.growBoltSeed||0),g:1,op:1};let De=.35+3.2*(1-((gt=n.growFreq)!=null?gt:.5)),ot=Math.floor(Ee/De),Ue=me(ot)*De*.45,ut=.14+.3*me(ot+7),je=Ee-ot*De-Ue;if(je<0||je>ut)return{k:ot,g:1,op:0};let Xe=je<ut*.35?1:.5+.5*(me(Math.floor(Ee*38)+ot*3)>.35?1:.3);return{k:ot,g:Math.min(1,je/.05),op:Xe*(1-Math.max(0,(je-ut*.7)/(ut*.3))),p:je/ut}}let Ze=()=>a+":"+ae[0].toFixed(3)+":"+ae[(a*3>>1)-1].toFixed(3)+":"+ae[a*3-1].toFixed(3),at=null;function ye(){var $n,Hn,ui,Gi;let Ee=n.growSeeds||[];if(!Ee.length)return[];let De=K(4242+Ee.length*31),ot=($n=n.growVDens)!=null?$n:.7,Ue=(Hn=n.growVFine)!=null?Hn:.7,ut=(ui=n.growVReach)!=null?ui:.4,je=(Gi=n.growVSpill)!=null?Gi:.25,Xe=.04-.028*Ue,gt=Xe*(5+10*ut),an=Xe*1.7,Tt=Math.round(900+4600*ot),Ht=new Float32Array(Tt),Xt=new Float32Array(Tt),Ft=new Float32Array(Tt),Mt=new Uint8Array(Tt).fill(1);for(let Ae=0;Ae<Tt;Ae++){let lt=Math.floor(De()*a),Qe=De()<je?.03+De()*.16:0;Ht[Ae]=ae[lt*3]+Te[lt*3]*Qe,Xt[Ae]=ae[lt*3+1]+Te[lt*3+1]*Qe,Ft[Ae]=ae[lt*3+2]+Te[lt*3+2]*Qe}let tn=Xe*1.6,$t=new Set,vt=(Ae,lt,Qe)=>Math.floor(Ae/tn)*73856093^Math.floor(lt/tn)*19349663^Math.floor(Qe/tn)*83492791;for(let Ae=0;Ae<a;Ae+=a>6e4?2:1)$t.add(vt(ae[Ae*3],ae[Ae*3+1],ae[Ae*3+2]));let It=Math.round(je*2.5),vn=(Ae,lt,Qe)=>{let Zt=Math.floor(Ae/tn),Vn=Math.floor(lt/tn),un=Math.floor(Qe/tn);for(let hn=-It;hn<=It;hn++)for(let En=-It;En<=It;En++)for(let si=-It;si<=It;si++)if($t.has((Zt+hn)*73856093^(Vn+En)*19349663^(un+si)*83492791))return!0;return!1},ct=[],pt=[],Gt=[],bn=[],nn=[],ht=gt,Vt=new Map,on=(Ae,lt,Qe)=>Math.floor(Ae/ht)*73856093^Math.floor(lt/ht)*19349663^Math.floor(Qe/ht)*83492791,xn=new Map,yn=new Int32Array(Tt).fill(-1),xt=new Float32Array(Tt).fill(gt*gt);for(let Ae=0;Ae<Tt;Ae++){let lt=on(Ht[Ae],Xt[Ae],Ft[Ae]),Qe=xn.get(lt);Qe||xn.set(lt,Qe=[]),Qe.push(Ae)}let ft=Ae=>{let lt=ct[Ae],Qe=pt[Ae],Zt=Gt[Ae],Vn=Math.floor(lt/ht),un=Math.floor(Qe/ht),hn=Math.floor(Zt/ht);for(let En=-1;En<=1;En++)for(let si=-1;si<=1;si++)for(let As=-1;As<=1;As++){let aa=xn.get((Vn+En)*73856093^(un+si)*19349663^(hn+As)*83492791);if(aa)for(let hr of aa){if(!Mt[hr])continue;let fo=Ht[hr]-lt,Rp=Xt[hr]-Qe,Lp=Ft[hr]-Zt,Cp=fo*fo+Rp*Rp+Lp*Lp;Cp<xt[hr]&&(xt[hr]=Cp,yn[hr]=Ae)}}},ln=(Ae,lt,Qe,Zt,Vn)=>{let un=ct.length;ct.push(Ae),pt.push(lt),Gt.push(Qe),bn.push(Zt),nn.push(Vn);let hn=on(Ae,lt,Qe),En=Vt.get(hn);return En||Vt.set(hn,En=[]),En.push(un),ft(un),un};for(let Ae of Ee)ln(Ae[0],Ae[1],Ae[2],-1,0);let cn=0,pn=Xe*.55,In=new Set,Dn=(Ae,lt,Qe)=>Math.floor(Ae/pn)*73856093^Math.floor(lt/pn)*19349663^Math.floor(Qe/pn)*83492791,kn=3e4,mn=performance.now(),wn=new Map,Yt=0;for(;Yt<2500&&ct.length<kn&&performance.now()-mn<1400;Yt++){wn.clear();let Ae=!1;for(let lt=0;lt<Tt;lt++){if(!Mt[lt])continue;let Qe=yn[lt],Zt=xt[lt],Vn=Ht[lt],un=Xt[lt],hn=Ft[lt];if(Qe<0)continue;if(Zt<an*an){Mt[lt]=0;continue}let En=Math.sqrt(Zt),si=wn.get(Qe)||[0,0,0,0];si[0]+=(Vn-ct[Qe])/En,si[1]+=(un-pt[Qe])/En,si[2]+=(hn-Gt[Qe])/En,si[3]++,wn.set(Qe,si)}for(let[lt,Qe]of wn){let Zt=Math.hypot(Qe[0],Qe[1],Qe[2]);if(Zt<1e-4)continue;let Vn=.12,un=Qe[0]/Zt+(De()-.5)*Vn,hn=Qe[1]/Zt+(De()-.5)*Vn,En=Qe[2]/Zt+(De()-.5)*Vn,si=Math.hypot(un,hn,En);un/=si,hn/=si,En/=si;let As=ct[lt]+un*Xe,aa=pt[lt]+hn*Xe,hr=Gt[lt]+En*Xe;if(vn(As,aa,hr)){{let fo=Dn(As,aa,hr);if(In.has(fo))continue;In.add(fo)}if(ln(As,aa,hr,lt,nn[lt]+Xe),Ae=!0,ct.length>=kn)break}}if(!Ae){let lt=!1;for(let Qe=0;Qe<Ee.length;Qe++){if(bn.indexOf(Qe)>=0)continue;let Zt=-1,Vn=1e9;for(let hn=0;hn<Tt;hn++)if(Mt[hn]){let En=(Ht[hn]-ct[Qe])**2+(Xt[hn]-pt[Qe])**2+(Ft[hn]-Gt[Qe])**2;En<Vn&&(Vn=En,Zt=hn)}if(Zt<0||Vn<gt*gt)continue;let un=Math.sqrt(Vn);ln(ct[Qe]+(Ht[Zt]-ct[Qe])/un*Xe,pt[Qe]+(Xt[Zt]-pt[Qe])/un*Xe,Gt[Qe]+(Ft[Zt]-Gt[Qe])/un*Xe,Qe,nn[Qe]+Xe),lt=!0}if(!lt){let Qe=0;for(let hn=0;hn<Tt;hn++)Qe+=Mt[hn];if(Qe<Tt*.04||cn>=140)break;let Zt=-1,Vn=-1,un=1e9;for(let hn=0;hn<Tt;hn+=3)if(Mt[hn])for(let En=0;En<ct.length;En+=Math.max(1,ct.length/400|0)){let si=(Ht[hn]-ct[En])**2+(Xt[hn]-pt[En])**2+(Ft[hn]-Gt[En])**2;si<un&&(un=si,Zt=hn,Vn=En)}if(Zt<0)break;ln(Ht[Zt],Xt[Zt],Ft[Zt],-1,nn[Vn]+Math.sqrt(un)*.5),cn++,Mt[Zt]=0}}}let _n=ct.length,ri=new Float32Array(_n).fill(1),Le=Array.from({length:_n},()=>[]);at={n:_n,ms:Math.round(performance.now()-mn),capped:_n>=kn||performance.now()-mn>=1400||Yt>=2500,it:Yt,roots:cn,left:(()=>{let Ae=0;for(let lt=0;lt<Tt;lt++)Ae+=Mt[lt];return Ae/Tt})()};for(let Ae=_n-1;Ae>=0;Ae--)bn[Ae]>=0&&(ri[bn[Ae]]+=ri[Ae],Le[bn[Ae]].push(Ae));let bt=1;for(let Ae=0;Ae<_n;Ae++)bt=Math.max(bt,ri[Ae]);let Lt=Ae=>Math.min(1,.06+Math.pow(ri[Ae]/bt,.42)),Ct=Ae=>[ct[Ae],pt[Ae],Gt[Ae],nn[Ae],Lt(Ae)],Un=[],ei=[];for(let Ae=0;Ae<_n;Ae++)bn[Ae]<0&&ei.push(Ae);for(;ei.length;){let Ae=ei.pop(),lt=[Ct(Ae)];if(bn[Ae]>=0){let Qe=Ct(bn[Ae]);Qe[4]=Lt(Ae),lt.unshift(Qe)}else Le[Ae].length&&(lt[0][4]=Math.min(lt[0][4],Lt(Le[Ae].slice().sort((Qe,Zt)=>ri[Zt]-ri[Qe])[0])*.75));for(;Le[Ae].length;){let Qe=Le[Ae].slice().sort((Zt,Vn)=>ri[Vn]-ri[Zt]);for(let Zt=1;Zt<Qe.length;Zt++)ei.push(Qe[Zt]);Ae=Qe[0],lt.push(Ct(Ae))}lt.length>1&&Un.push(lt)}return Un}let se=null;function ue(){var Yt,_n,ri;let Ee=n.growSeeds||[],De=K(9157+Ee.length*17),ot=(Yt=n.growNDens)!=null?Yt:.5,Ue=(_n=n.growNMesh)!=null?_n:.6,ut=(ri=n.growNWeb)!=null?ri:.5,je=performance.now(),Xe=1e9,gt=1e9,an=1e9,Tt=-1e9,Ht=-1e9,Xt=-1e9;for(let Le=0;Le<a;Le+=7){let bt=ae[Le*3],Lt=ae[Le*3+1],Ct=ae[Le*3+2];bt<Xe&&(Xe=bt),bt>Tt&&(Tt=bt),Lt<gt&&(gt=Lt),Lt>Ht&&(Ht=Lt),Ct<an&&(an=Ct),Ct>Xt&&(Xt=Ct)}let Ft=Math.max(.2,Tt-Xe,Ht-gt),Mt=Ft*(.11-.085*ot),tn=Mt,$t=(Le,bt,Lt,Ct)=>Math.floor(Le/Ct)*73856093^Math.floor(bt/Ct)*19349663^Math.floor(Lt/Ct)*83492791,vt=[],It=[],vn=[],ct=new Map,pt=(Le,bt,Lt)=>{let Ct=Math.floor(Le/tn),Un=Math.floor(bt/tn),ei=Math.floor(Lt/tn);for(let $n=-1;$n<=1;$n++)for(let Hn=-1;Hn<=1;Hn++)for(let ui=-1;ui<=1;ui++){let Gi=ct.get((Ct+$n)*73856093^(Un+Hn)*19349663^(ei+ui)*83492791);if(Gi){for(let Ae of Gi)if((vt[Ae]-Le)**2+(It[Ae]-bt)**2+(vn[Ae]-Lt)**2<Mt*Mt)return!1}}return!0};for(let Le=0;Le<Math.min(3e4,a*2)&&vt.length<1800;Le++){let bt=Math.floor(De()*a),Lt=ae[bt*3],Ct=ae[bt*3+1],Un=ae[bt*3+2];if(!pt(Lt,Ct,Un))continue;let ei=vt.length;vt.push(Lt),It.push(Ct),vn.push(Un);let $n=$t(Lt,Ct,Un,tn),Hn=ct.get($n);Hn||ct.set($n,Hn=[]),Hn.push(ei)}let Gt=vt.length;if(Gt<2)return[];let bn=Mt*.45,nn=new Set;for(let Le=0;Le<a;Le+=a>6e4?2:1)nn.add($t(ae[Le*3],ae[Le*3+1],ae[Le*3+2],bn));let ht=(Le,bt,Lt)=>{let Ct=Math.floor(Le/bn),Un=Math.floor(bt/bn),ei=Math.floor(Lt/bn);for(let $n=-1;$n<=1;$n++)for(let Hn=-1;Hn<=1;Hn++)for(let ui=-1;ui<=1;ui++)if(nn.has((Ct+$n)*73856093^(Un+Hn)*19349663^(ei+ui)*83492791))return!0;return!1},Vt=2-Math.max(0,Math.min(1,Ue)),on=Mt*2.6,xn=on,yn=new Map;for(let Le=0;Le<Gt;Le++){let bt=$t(vt[Le],It[Le],vn[Le],xn),Lt=yn.get(bt);Lt||yn.set(bt,Lt=[]),Lt.push(Le)}let xt=(Le,bt,Lt,Ct)=>{let Un=Math.floor(Le/xn),ei=Math.floor(bt/xn),$n=Math.floor(Lt/xn);for(let Hn=-1;Hn<=1;Hn++)for(let ui=-1;ui<=1;ui++)for(let Gi=-1;Gi<=1;Gi++){let Ae=yn.get((Un+Hn)*73856093^(ei+ui)*19349663^($n+Gi)*83492791);if(Ae)for(let lt of Ae)Ct(lt)}},ft=[],ln=Array.from({length:Gt},()=>[]);for(let Le=0;Le<Gt;Le++)xt(vt[Le],It[Le],vn[Le],bt=>{if(bt<=Le)return;let Lt=vt[bt]-vt[Le],Ct=It[bt]-It[Le],Un=vn[bt]-vn[Le],ei=Math.sqrt(Lt*Lt+Ct*Ct+Un*Un);if(ei>on||ei<1e-6)return;let $n=Vt*ei/2,Hn=Vt/2,ui=vt[Le]+Lt*Hn,Gi=It[Le]+Ct*Hn,Ae=vn[Le]+Un*Hn,lt=vt[bt]-Lt*Hn,Qe=It[bt]-Ct*Hn,Zt=vn[bt]-Un*Hn,Vn=!1;if(xt((vt[Le]+vt[bt])/2,(It[Le]+It[bt])/2,(vn[Le]+vn[bt])/2,un=>{Vn||un===Le||un===bt||(vt[un]-ui)**2+(It[un]-Gi)**2+(vn[un]-Ae)**2<$n*$n&&(vt[un]-lt)**2+(It[un]-Qe)**2+(vn[un]-Zt)**2<$n*$n&&(Vn=!0)}),!Vn){for(let un of[.25,.5,.75])if(!ht(vt[Le]+Lt*un,It[Le]+Ct*un,vn[Le]+Un*un))return;ft.push([Le,bt,ei]),ln[Le].push([bt,ei]),ln[bt].push([Le,ei])}});let cn=new Float32Array(Gt).fill(1e9),pn=new Uint8Array(Gt),In=Ee.length?Ee:[[vt[0],It[0],vn[0]]];for(let Le of In){let bt=0,Lt=1e9;for(let Ct=0;Ct<Gt;Ct++){let Un=(vt[Ct]-Le[0])**2+(It[Ct]-Le[1])**2+(vn[Ct]-Le[2])**2;Un<Lt&&(Lt=Un,bt=Ct)}cn[bt]=0}for(;;){let Le=-1,bt=1e9;for(let Lt=0;Lt<Gt;Lt++)!pn[Lt]&&cn[Lt]<bt&&(bt=cn[Lt],Le=Lt);if(Le<0)break;pn[Le]=1;for(let[Lt,Ct]of ln[Le])cn[Le]+Ct<cn[Lt]&&(cn[Lt]=cn[Le]+Ct)}let Dn=0;for(let Le=0;Le<Gt;Le++)cn[Le]<1e9&&(Dn=Math.max(Dn,cn[Le]));for(let Le=0;Le<Gt;Le++)cn[Le]>=1e9&&(cn[Le]=Dn*(.7+.3*De()));let kn=.16+.4*(1-ut),mn=1.2+2.6*ut,wn=[];for(let[Le,bt,Lt]of ft){let Ct=cn[Le]<=cn[bt]?Le:bt,Un=Ct===Le?bt:Le,ei=(De()-.5)*.18*Lt,$n=De()-.5,Hn=De()-.5,ui=De()-.5,Gi=[];for(let Ae of[0,.08,.2,.35,.5,.65,.8,.92,1]){let lt=Math.sin(Math.PI*Ae)*ei,Qe=kn+(1-kn)*Math.pow(Math.abs(2*Ae-1),mn);Gi.push([vt[Ct]+(vt[Un]-vt[Ct])*Ae+$n*lt,It[Ct]+(It[Un]-It[Ct])*Ae+Hn*lt,vn[Ct]+(vn[Un]-vn[Ct])*Ae+ui*lt,cn[Ct]+Ae*Lt,Qe])}wn.push(Gi)}return se={nodes:Gt,edges:ft.length,ms:Math.round(performance.now()-je)},wn}function ce(){var Tt,Ht,Xt,Ft;if(U())return X(R);if(n.growKind==="vein")return ye();if(n.growKind==="net")return ue();let Ee=n.growSeeds||[],De=[],ot=.25+2.2*Math.pow((Tt=n.growLen)!=null?Tt:.5,1.3),Ue=.035,ut=(Ht=n.growBranch)!=null?Ht:.5,je=(Xt=n.growCurl)!=null?Xt:.5,Xe=Math.max(1,Math.min(8,Math.round((Ft=n.growStrands)!=null?Ft:3))),gt=3e4,an=(Mt,tn,$t,vt,It,vn,ct)=>{let pt=Math.max(2,Math.round($t/Ue)),Gt=ct()*100,bn=[[Mt[0],Mt[1],Mt[2],It,vn]],nn=Mt.slice(),ht=tn.slice();for(let Vt=1;Vt<=pt&&gt>0;Vt++,gt--){let on=Vt/pt;ht=B([ht[0]+(Math.sin(nn[1]*2.3+Gt)*.32+(ct()-.5)*.25)*je,ht[1]+(Math.sin(nn[2]*2.1+Gt*1.3)*.32+(ct()-.5)*.25)*je,ht[2]+(Math.sin(nn[0]*2.5+Gt*.7)*.32+(ct()-.5)*.25)*je]),nn=[nn[0]+ht[0]*Ue,nn[1]+ht[1]*Ue,nn[2]+ht[2]*Ue];let xn=vn*Math.pow(1-on,.75);if(bn.push([nn[0],nn[1],nn[2],It+Vt*Ue,xn]),vt<3&&Vt>3&&Vt<pt-3&&De.length<700&&ct()<ut*.09){let yn=B([ct()-.5,ct()-.5,ct()-.5]),xt=B([ht[1]*yn[2]-ht[2]*yn[1],ht[2]*yn[0]-ht[0]*yn[2],ht[0]*yn[1]-ht[1]*yn[0]]);an(nn,B([ht[0]*.55+xt[0]*.85,ht[1]*.55+xt[1]*.85,ht[2]*.55+xt[2]*.85]),$t*(1-on)*(.5+.35*ct()),vt+1,It+Vt*Ue,xn*.75,ct)}}bn.length>1&&De.push(bn)};return Ee.forEach((Mt,tn)=>{let $t=K(1e3+tn*7919);for(let vt=0;vt<Xe;vt++){let It=B([Mt[3]+($t()-.5)*1.1,Mt[4]+($t()-.5)*1.1,Mt[5]+($t()-.5)*1.1]);an([Mt[0],Mt[1],Mt[2]],It,ot*(.6+.4*$t()),0,0,1,$t)}}),De}function re(){b=ce(),g&&(x.remove(g),g.geometry.dispose(),g=null);let Ee=pe(b);S=Ee.maxA,Ee.g&&(g=new Xn(Ee.g,p),g.frustumCulled=!1,g.renderOrder=-1,x.add(g))}let _e=Ee=>(Ee*.6180339887%1+.0137)%1,We=Ee=>{let De=Math.sin(Ee)*43758.5453;return De-Math.floor(De)};function rt(Ee,De,ot){var tn,$t,vt;let Ue=(tn=n.growImpFreq)!=null?tn:.5,ut=7-6*Ue,je=.25+1.95*(($t=n.growImpSpeed)!=null?$t:.5),Xe=ot*je-Ee,gt=Math.floor(Xe/(ut*je)),an=Xe-gt*ut*je,Tt=We(De*13.1+gt*.37)<.35+.65*Ue?1:0,Ht=Xe>=0?Tt*Math.exp(-an/.11):0,Xt=(vt=n.growImpFlick)!=null?vt:.3,Ft=Math.floor(ot*3+De*7),Mt=(We(De*91.7+Ft)>=1-.08*Xt?1:0)*(.6+.4*Math.sin(ot*23+De*40));return Math.max(Ht,Mt*Xt)}function pe(Ee){let De=0,ot=0,Ue=.001;for(let vt of Ee){De+=vt.length*2,ot+=(vt.length-1)*6;for(let It of vt)Ue=Math.max(Ue,It[3])}if(!De)return{g:null,maxA:Ue};let ut=new Float32Array(De*3),je=new Float32Array(De*4),Xe=new Float32Array(De*4),gt=new Float32Array(De),an=new Float32Array(De),Tt=new Float32Array(De),Ht=new Float32Array(De),Xt=new Uint32Array(ot),Ft=0,Mt=0,tn=0;for(let vt of Ee){let It=Ft,vn=_e(tn++);for(let ct=0;ct<vt.length;ct++){let pt=vt[ct],Gt=vt[Math.max(0,ct-1)],bn=vt[Math.min(vt.length-1,ct+1)];for(let nn of[-1,1])ut.set([pt[0],pt[1],pt[2]],Ft*3),je.set([Gt[0],Gt[1],Gt[2],Gt[3]],Ft*4),Xe.set([bn[0],bn[1],bn[2],bn[3]],Ft*4),gt[Ft]=nn,an[Ft]=pt[3],Tt[Ft]=pt[4],Ht[Ft]=vn,Ft++;if(ct<vt.length-1){let nn=It+ct*2;Xt.set([nn,nn+1,nn+2,nn+1,nn+3,nn+2],Mt),Mt+=6}}}let $t=new An;return $t.setAttribute("position",new kt(ut,3)),$t.setAttribute("aPrev",new kt(je,4)),$t.setAttribute("aNext",new kt(Xe,4)),$t.setAttribute("aSide",new kt(gt,1)),$t.setAttribute("aA",new kt(an,1)),$t.setAttribute("aW",new kt(Tt,1)),$t.setAttribute("aR",new kt(Ht,1)),$t.setIndex(new kt(Xt,1)),{g:$t,maxA:Ue}}let qe={...l,uGrow:{value:1},uMaxA:{value:1},uSway:{value:0},uThick:{value:.01},uCol:{value:new Ye},uOp:{value:0},uCore:{value:1},uBoltX:{value:-1},uGrLight:{value:0}},Kt=new Yn({uniforms:qe,vertexShader:Ge,fragmentShader:dt,transparent:!0,depthTest:!1,depthWrite:!1,side:Cr});Kt.blending=Pr,Kt.blendSrc=Kt.blendSrcAlpha=Nn,Kt.blendDst=Kt.blendDstAlpha=mi;let wt=null,Fn=-1e9;function Pi(Ee){var Ue;let De=X(Math.floor(Math.random()*1e6),[Ee],{out:!n.touchBoltIn,inward:!!n.touchBoltIn,jag:.62,br:.6,ns:3,L:.25+1.5*Math.pow((Ue=n.touchBoltLen)!=null?Ue:.5,1.2)});wt&&(x.remove(wt),wt.geometry.dispose(),wt=null);let ot=pe(De);ot.g&&(qe.uMaxA.value=ot.maxA,wt=new Xn(ot.g,Kt),wt.frustumCulled=!1,wt.renderOrder=-1,wt.visible=!1,x.add(wt),Fn=Ut)}function Mi(){if(!wt)return 0;let Ee=Ut-Fn,De=.32;if(Ee<0||Ee>De)return wt.visible=!1,Ee>De+1&&(x.remove(wt),wt.geometry.dispose(),wt=null),0;let ot=Ee<De*.35||Math.sin(Ut*240)>-.2?1:.35,Ue=ii(n.touchBoltCol||"#BFE3FF");return qe.uCol.value.setRGB(Ue.r,Ue.g,Ue.b),qe.uOp.value=ot*(1-Math.max(0,(Ee-De*.6)/(De*.4))),qe.uGrow.value=Math.min(1,Ee/.045),qe.uThick.value=(.004+.05*Math.pow(.3,1.3))*.6,qe.uBoltX.value=Ee/De*1.5,qe.uOp.value}let Ni=()=>n.growKind==="vein"||n.growKind==="net",br=()=>{var Ee;return(6-4.8*((Ee=n.growSpeed)!=null?Ee:.5))*(Ni()?1.6:1)},_r=Ee=>1-Math.pow(1-Ee,2.2);function ts(Ee){let De=n.growMode||"reveal",ot=br();if(De==="static")return 1;if(De==="loop"){let Ue=ot*1.7+2,ut=(Ee%Ue+Ue)%Ue;return ut<ot?_r(ut/ot):ut<ot+1.5?1:ut<ot*1.7+1.5?1-_r((ut-ot-1.5)/(ot*.7)):0}return Math.min(1,Math.max(0,_r((Ee-T)/ot)))}let tr=()=>{var Ee;return(.004+.05*Math.pow((Ee=n.growThick)!=null?Ee:.35,1.3))*(n.growKind==="bolt"?.55:n.growKind==="vein"?.5:n.growKind==="net"?.8:1)},Fr=()=>n.growColor||n.particleColor||"#EBEAE4";function sa(Ee){var Ht,Xt,Ft,Mt,tn,$t;Mi();let De=!!n.growOn&&(n.growSeeds||[]).length>0,ot=JSON.stringify(n.growSeeds||[])+(De?"1":"0");if(ot!==_&&(_!==null&&De&&(T=Ut),_=ot),!De){g&&(g.visible=!1);return}let Ue=U()?Fe(Ut):null;Ue&&(R=Ue.k);let ut=JSON.stringify([n.growSeeds,n.growLen,n.growBranch,n.growStrands,n.growCurl,n.growKind,Ue?[Ue.k,n.growJag,n.growTarget]:0]),je=Ni(),Xe=n.growKind==="vein"?ut+JSON.stringify([n.growVDens,n.growVFine,n.growVReach,n.growVSpill,Ze()]):n.growKind==="net"?ut+JSON.stringify([n.growNDens,n.growNMesh,n.growNWeb,Ze()]):ut;if(Xe!==w&&(!je||!g?(w=Xe,re()):z!==Xe?(z=Xe,I=performance.now()):performance.now()-I>260&&(w=Xe,z="",re())),!g)return;{let vt=!!n.growImpOn&&Ni();l.uImpOn.value=vt?1:0,l.uImpFreq.value=(Ht=n.growImpFreq)!=null?Ht:.5,l.uImpSpeed.value=(Xt=n.growImpSpeed)!=null?Xt:.5,l.uImpFlick.value=(Ft=n.growImpFlick)!=null?Ft:.3,l.uImpBright.value=(Mt=n.growImpBright)!=null?Mt:.7;let It=ii(n.growImpColor||Fr());l.uImpCol.value.setRGB(It.r,It.g,It.b),l.uGrLight.value=n.growLight===!1||U()?0:1}l.uCore.value=U()?1:0,l.uBoltX.value=Ue&&Ue.op>0&&Ue.p!=null?Ue.p*1.5:-1;let gt=ii(Fr());l.uCol.value.setRGB(gt.r,gt.g,gt.b),l.uOp.value=((tn=n.growOpacity)!=null?tn:.9)*(Ue?Ue.op:1),l.uSway.value=Ue?0:(($t=n.growSway)!=null?$t:.4)*(Ni()?.35:1),l.uThick.value=tr();let an=f.uExplode.value,Tt=an<=.001?1:_r(Math.min(1,Math.max(0,(1-an-.2)/.8)));Ue&&(l.uOp.value*=Tt),l.uGrow.value=(Ue?Ue.g:ts(Ut))*Tt,l.uMaxA.value=S,l.uPxH.value=Ee||1e3,g.visible=(!Ue||Ue.op>0)&&Tt>.001}function ns(Ee){g&&(g.visible=!!Ee&&!!n.growOn&&(n.growSeeds||[]).length>0&&l.uOp.value>.001),wt&&(wt.visible=!!Ee&&qe.uOp.value>.001&&Ut-Fn<=.32)}let Di=new Bt;function Ir(Ee,De){let ot=[],Ue=[];for(let ut=0;ut<Ee.length;ut++){let je=Ee[Math.max(0,ut-1)],Xe=Ee[Math.min(Ee.length-1,ut+1)],gt=Xe[0]-je[0],an=Xe[1]-je[1],Tt=Math.hypot(gt,an)||1;gt/=Tt,an/=Tt;let Ht=Ee[ut][2]*De;ot.push([Ee[ut][0]-an*Ht,Ee[ut][1]+gt*Ht]),Ue.push([Ee[ut][0]+an*Ht,Ee[ut][1]-gt*Ht])}return ot.concat(Ue.reverse())}function is(Ee,De,ot,Ue){var vt,It,vn;if(!n.growOn||!g||!b.length)return null;x.updateMatrixWorld(),Ee.updateMatrixWorld();let ut=U()?Fe(Ue):null,je=(ut?ut.op>0?ut.g:1:ts(Ue))*S,Xe=ut?0:((vt=n.growSway)!=null?vt:.4)*(Ni()?.35:1),gt=tr(),an=Ee.projectionMatrix.elements[5],Tt=[],Ht=ct=>{let pt=ct[3],Gt=Xe*.09*Math.min(pt,1.5);return[ct[0]+Gt*Math.sin(Ue*1.1+pt*3+ct[1]*2),ct[1]+Gt*Math.sin(Ue*.9+pt*2.6+ct[2]*2+1.7),ct[2]+Gt*Math.sin(Ue*.8+pt*2.2+ct[0]*2+3.1)]},Xt=ct=>{let pt=Ht(ct);return Di.set(pt[0],pt[1],pt[2],1).applyMatrix4(x.matrixWorld).applyMatrix4(Ee.matrixWorldInverse).applyMatrix4(Ee.projectionMatrix),Di.w<=.01?null:[(Di.x/Di.w*.5+.5)*De,(.5-Di.y/Di.w*.5)*ot,Di.w]},Ft=[],Mt=!!n.growImpOn&&Ni()&&!ut,tn=f.uCamZ.value,$t=-1;for(let ct of b){$t++;let pt=[],Gt=_e($t),bn=[],nn=0;for(let xt=0;xt<ct.length;xt++){let ft=ct[xt];if(ft[3]>je){if(!xt)break;let In=ct[xt-1],Dn=(je-In[3])/Math.max(1e-6,ft[3]-In[3]);ft=In.map((kn,mn)=>kn+(ft[mn]-kn)*Dn),ft[3]=je}let ln=Xt(ft);if(!ln){pt.length=0;break}let cn=Math.min(1,Math.max(0,(je-ft[3])/.06)),pn=cn*cn*(3-2*cn);if(pt.push([ln[0],ln[1],Math.max(.5,ft[4]*gt*an/ln[2]*ot/2*pn)]),nn+=ln[2],Mt&&bn.push(rt(ft[3],Gt,Ue)*((It=n.growImpBright)!=null?It:.7)),ft[3]>=je)break}if(pt.length<2)continue;let ht=Math.min(1,Math.max(-1,(tn-nn/pt.length)/1.2))*.5+.5,Vt=.55+.45*ht;if(Mt){let xt=[],ft=()=>{if(xt.length>=2){let ln=xt.map(pn=>pt[pn]),cn=xt.reduce((pn,In)=>Math.max(pn,bn[In]),0);Ft.push({p:Ir(ln,1.15),a:Math.min(1,cn)})}xt=[]};for(let ln=0;ln<pt.length;ln++)bn[ln]>.12?xt.push(ln):ft();ft()}let on=[],xn=[];for(let xt=0;xt<pt.length;xt++){let ft=pt[Math.max(0,xt-1)],ln=pt[Math.min(pt.length-1,xt+1)],cn=ln[0]-ft[0],pn=ln[1]-ft[1],In=Math.hypot(cn,pn)||1;cn/=In,pn/=In;let Dn=pt[xt][2];on.push([pt[xt][0]-pn*Dn,pt[xt][1]+cn*Dn]),xn.push([pt[xt][0]+pn*Dn,pt[xt][1]-cn*Dn])}let yn=on.concat(xn.reverse());yn.k=Vt,Tt.push(yn)}return{polys:Tt,col:Fr(),a:((vn=n.growOpacity)!=null?vn:.9)*(ut&&ut.op>0?Math.max(.5,ut.op):1),hot:Ft.length?{polys:Ft,col:(()=>{let ct=ii(n.growImpColor||Fr());return"#"+[ct.r,ct.g,ct.b].map(pt=>Math.round(Math.min(1,pt+(1-pt)*.35)*255).toString(16).padStart(2,"0")).join("")})()}:null}}return{tick:sa,show:ns,exportPolys:is,strike:Pi,restart(){T=Ut},get on(){return!!g&&g.visible},get stat(){return n.growKind==="net"?se:at}}})(),At="clamp(a * 1.8 * pow(uOut, 1.4) + smoothstep(0.3, 0.95, a) * 1.3 * pow(uIn, 1.3), 0.0, 0.95)",_t=new Yn({uniforms:{tGlow:{value:null},uCol:{value:new Ye},uOut:{value:.5},uIn:{value:.3},uCurve:{value:1},uLike:{value:0},uVar:{value:0},uHot:{value:new Ye}},vertexShader:Ko,fragmentShader:`precision mediump float; uniform sampler2D tGlow; uniform vec3 uCol, uHot; uniform float uOut, uIn, uCurve, uLike, uVar; varying vec2 vUv;
          void main(){ vec4 t4 = texture2D(tGlow, vUv); float a = t4.a;
            // 13b: „wie Partikel“ = Farbe aus dem weichgezeichneten Bild selbst (Verlauf, Glitch-Farben …)
            vec3 gc = uLike > 0.5 ? t4.rgb / max(t4.a, 0.004) : uCol;
            // Kurve: 0 klassisch · 1 gedeckelt (dichte Stellen brennen nicht aus) · 2 Hof (weich und breit)
            a = uCurve < 0.5 ? a : (uCurve < 1.5 ? a / (a + 0.35) * 1.35 : pow(a, 0.55) * 0.72); float k = ${At};
            if (uVar < 0.5) { gl_FragColor = vec4(gc * k, k); return; }
            // 14e: Leuchten auf hellem Grund – liegt unter der Form, normal überblendet (wie Tusche auf Papier)
            vec3 hot = uLike > 0.5 ? gc : uHot;
            if (uVar < 1.5) { float c = smoothstep(0.3, 0.85, a); vec3 col = mix(hot, pow(hot, vec3(1.8)) * 0.5, c); float kk = max(k, c * 0.8); gl_FragColor = vec4(col * kk, kk); }
            else if (uVar < 2.5) { float r = smoothstep(0.03, 0.15, a) * (1.0 - smoothstep(0.2, 0.5, a)); vec3 col = mix(vec3(0.20, 0.18, 0.165), hot, r * 0.85); float kk = clamp(k * 0.55 + r * 0.12, 0.0, 0.6); gl_FragColor = vec4(col * kk, kk); }
            else { float ks = smoothstep(0.02, 0.55, a) * (0.14 + 0.3 * uOut); vec3 sm = mix(vec3(0.16, 0.15, 0.14), hot * 0.25, 0.2); float kc = k * 0.6; gl_FragColor = vec4(hot * kc + sm * ks * (1.0 - kc), kc + ks * (1.0 - kc)); } }`,transparent:!0,depthTest:!1,depthWrite:!1});_t.blending=Pr,_t.blendSrc=Nn,_t.blendSrcAlpha=Nn;let Zn=new Ti;Zn.add(new Xn(ee,_t));let Kn=null,Mn=null,Fi=null;function Xi(l,p){if(Kn&&Kn.width===l&&Kn.height===p)return;Kn&&(Kn.dispose(),Mn.dispose(),Fi.dispose());let g={minFilter:Bn,magFilter:Bn,format:Jn,depthBuffer:!1,stencilBuffer:!1};Kn=new vi(l,p,g),Mn=new vi(l,p,g),Fi=new vi(l,p,g)}function el(l,p,g,w){var K,B;Xi(p,g);let _=f.uScale.value,b=f.uPass.value,S=le.U.uRes.value.clone(),T=le.U.uDpr.value,R=le.mesh.visible;f.uScale.value=_*.5,f.uPass.value=0,f.uGlowPass.value=1,le.U.uRes.value.set(p,g),le.U.uDpr.value=T*.5,le.mesh.visible=!!n.furOn&&!!n.glowOn,d.setRenderTarget(Kn),d.setClearColor(0,0),d.clear(),d.render(y,l),f.uScale.value=_,f.uPass.value=b,f.uGlowPass.value=0,le.U.uRes.value.copy(S),le.U.uDpr.value=T,le.mesh.visible=R;let z=(.02+.43*Math.pow((K=n.glowRadius)!=null?K:.5,1.5))*w,I=Math.max(.5,z/5);for(let U of[1,1.9])Ce.uniforms.tSrc.value=Kn.texture,Ce.uniforms.uDir.value.set(I*U/p,0),d.setRenderTarget(Mn),d.render(tt,Z),Ce.uniforms.tSrc.value=Mn.texture,Ce.uniforms.uDir.value.set(0,I*U/g),d.setRenderTarget(Kn),d.render(tt,Z);if(n.beamOn&&(n.beamAmt||0)>0){let U=n.beamDir||[.7,-.7],q=(.04+.6*Math.pow((B=n.beamLen)!=null?B:.5,1.3))*Math.min(p,g)/1,V=q/14/14,Q=q/14,X=k.uniforms;return X.uBoth.value=n.beamBoth?1:0,X.tSrc.value=Kn.texture,X.uFinal.value=0,X.uDir.value.set(U[0]*V/p,U[1]*V/g),d.setRenderTarget(Mn),d.render(P,Z),X.tSrc.value=Mn.texture,X.tOrig.value=Kn.texture,X.uFinal.value=1,X.uAmt.value=.15+1.25*n.beamAmt,X.uDir.value.set(U[0]*Q/p,U[1]*Q/g),d.setRenderTarget(Fi),d.render(P,Z),Fi}return Kn}let Bs={x:[1,0,0],y:[0,1,0],z:[0,0,1]},Ns=new C,sr=new C;function Ya(l){let p=Bs[n.align];if(!p)return 0;Oe.updateMatrixWorld(!0),l.updateMatrixWorld(!0),Ns.set(0,0,0).applyMatrix4(Oe.matrixWorld).project(l),sr.set(p[0]*.4,p[1]*.4,p[2]*.4).applyMatrix4(Oe.matrixWorld).project(l);let g=(sr.x-Ns.x)*(l.aspect||1),w=sr.y-Ns.y;return Math.hypot(g,w)<1e-4?0:Math.atan2(w,g)}let Ai=64,fn=512,Wt=new Uint8Array(fn*fn*4),xr=new nr(Wt,fn,fn,Jn,Yr);xr.minFilter=xr.magFilter=Bn,xr.generateMipmaps=!1,xr.needsUpdate=!0,f.tPaint.value=xr;let Ln=new Uint8Array(fn*fn*4),Dr=new nr(Ln,fn,fn,Jn,Yr);Dr.minFilter=Dr.magFilter=Bn,Dr.generateMipmaps=!1,Dr.needsUpdate=!0,f.tPaint2.value=Dr;let Gs=l=>{let p=new nr(l,fn,fn,Jn,Yr);return p.minFilter=p.magFilter=Bn,p.generateMipmaps=!1,p.needsUpdate=!0,p},L=new Uint8Array(fn*fn*4),oe=Gs(L),$=new Uint8Array(fn*fn*4),fe=Gs($);f.tPaint3.value=oe,f.tPaint4.value=fe;let He=!1,Ot=!1,it=new Uint8Array(fn*fn*4),Dt=Gs(it),Et=new Uint8Array(fn*fn*4),Rt=Gs(Et);f.tPaint5.value=Dt,f.tPaint6.value=Rt;let Nt=!1,mt=!1,rn=!1,Ii=(l,p,g)=>(((g>>3)*Ai+p)*fn+(g&7)*Ai+l)*4,Cn={r:60,str:.6,hard:.5,mode:"paint",ch:0,color:"#E8461E",furColor:"#E8461E"},li=null,Gn="",ki=!1,Pn=!1,Os=0,qt=null,ar=new C,Za=new C,Vf=new C;function W0(l){Cn={...Cn,...l}}function Wf(){if(li)return li;let l=f.uHullR.value;return[Math.max(.3,l.x*1.35),Math.max(.3,l.y*1.35),Math.max(.3,l.z*1.35)]}function q0(l,p){let g=Math.max(6,Cn.r*.35),w=Math.max(1,Math.floor(a/4e4)),_=-1,b=1/0;x.updateMatrixWorld();for(let S=0;S<a;S+=w){if($r(S,St),St.z>1||St.z<-1)continue;let T=St.x-l,R=St.y-p;T*T+R*R>g*g||St.z>=b||(b=St.z,_=S)}return _<0?null:ar.set(ae[_*3],ae[_*3+1],ae[_*3+2]).clone()}function X0(l){Za.copy(l).applyMatrix4(x.matrixWorld),Vf.setFromMatrixColumn(v.matrixWorld,0).normalize().multiplyScalar(.1).add(Za);let p=Za.clone().project(v),g=Vf.clone().project(v),w=Math.hypot((g.x-p.x)*sn*.5,(g.y-p.y)*en*.5)/.1,_=new C().setFromMatrixScale(x.matrixWorld).x||1;return w>1e-6?Cn.r/w/_:.1}let Y0=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],tl=null;function Z0(l,p,g){li||(li=Wf());let w=li,_=Math.min(7,Math.max(0,Cn.ch|0)),b=Cn.mode,S=b==="erase",T=Math.min(.95,Math.max(0,Cn.hard)),R=((_===5?n.paintFurColor||Cn.furColor:n.paintColor||Cn.color)||"#E8461E").replace("#",""),z=parseInt(R.slice(0,2),16)||0,I=parseInt(R.slice(2,4),16)||0,K=parseInt(R.slice(4,6),16)||0,B=[],U=[];for(let V=0;V<3;V++){let Q=l.getComponent(V);B[V]=Math.max(0,Math.floor(((Q-p)/(2*w[V])+.5)*(Ai-1))),U[V]=Math.min(Ai-1,Math.ceil(((Q+p)/(2*w[V])+.5)*(Ai-1)))}let q=[2*w[0]/(Ai-1),2*w[1]/(Ai-1),2*w[2]/(Ai-1)];for(let V=B[2];V<=U[2];V++){let Q=-w[2]+V*q[2]-l.z;for(let X=B[1];X<=U[1];X++){let me=-w[1]+X*q[1]-l.y;for(let Fe=B[0];Fe<=U[0];Fe++){let Ze=-w[0]+Fe*q[0]-l.x,at=Math.sqrt(Ze*Ze+me*me+Q*Q)/p;if(at>=1)continue;let ye=at<=T?1:1-(at-T)/(1-T);ye=ye*ye*(3-2*ye);let se=Ii(Fe,X,V),ue=g*ye,ce=(_e,We=Wt)=>{let rt=We[se+_e];We[se+_e]=Math.min(255,Math.ceil(rt+(255-rt)*ue))},re=(_e,We)=>{let rt=_e[se+We];_e[se+We]=Math.max(0,Math.floor(rt-rt*ue-ue*2))};if(_===6){if(b==="paint")ce(0,it),re(it,1);else if(b==="shrink")ce(1,it),re(it,0);else if(b==="smooth")for(let _e=0;_e<2;_e++){let We=0;for(let[rt,pe,qe]of Y0)We+=it[Ii(Math.min(Ai-1,Math.max(0,Fe+rt)),Math.min(Ai-1,Math.max(0,X+pe)),Math.min(Ai-1,Math.max(0,V+qe)))+_e];it[se+_e]=Math.round(it[se+_e]+(We/6-it[se+_e])*Math.min(1,ue*1.6))}else re(it,0),re(it,1);Nt=!0}else if(_===7){if(S)re(Et,0),re(Et,1),re(Et,2),re(Et,3);else if(tl){let _e=ue*.85;Et[se+3]=Math.min(255,Math.round(255*_e+Et[se+3]*(1-_e)));for(let We=0;We<3;We++)Et[se+We]=Math.min(255,Math.round((tl[We]*.5+.5)*255*_e+Et[se+We]*(1-_e)));mt=!0}}else _===3?(b==="here"?ce(0,L):b==="paint"?(ce(1,L),re(L,2)):b==="shrink"?(ce(2,L),re(L,1)):(re(L,0),re(L,1),re(L,2)),He=!0):_===4?(b==="paint"?(ce(3,L),re(Ln,3)):b==="shrink"?(ce(3,Ln),re(L,3)):(re(L,3),re(Ln,3)),He=!0):_===5?(S?(re($,0),re($,1),re($,2),re($,3)):($[se+3]=Math.min(255,Math.round(255*ue+$[se+3]*(1-ue))),$[se]=Math.min(255,Math.round(z*ue+$[se]*(1-ue))),$[se+1]=Math.min(255,Math.round(I*ue+$[se+1]*(1-ue))),$[se+2]=Math.min(255,Math.round(K*ue+$[se+2]*(1-ue))),Ot=!0),He=!0):_===0?S?re(Wt,0):ce(0):_===1?b==="paint"?(ce(1),re(Wt,2)):b==="shrink"?(ce(2),re(Wt,1)):(re(Wt,1),re(Wt,2)):S?(re(Wt,3),re(Ln,0),re(Ln,1),re(Ln,2)):(Wt[se+3]=Math.min(255,Math.round(255*ue+Wt[se+3]*(1-ue))),Ln[se]=Math.min(255,Math.round(z*ue+Ln[se]*(1-ue))),Ln[se+1]=Math.min(255,Math.round(I*ue+Ln[se+1]*(1-ue))),Ln[se+2]=Math.min(255,Math.round(K*ue+Ln[se+2]*(1-ue))),rn=!0)}}}ki=!0,Pn=!0}function qf(l,p,g){let w=q0(l,p);return w?(Z0(w,X0(w),Math.min(1,Cn.str*.35*g)),!0):!1}function j0(l){let p=h.getBoundingClientRect(),g=l.clientX-p.left,w=l.clientY-p.top;qt={x:g,y:w,any:!1},tl=null,qt.any=qf(g,w,l.pointerType==="pen"?Math.max(.1,l.pressure||.5):1);try{h.setPointerCapture(l.pointerId)}catch{}}let Us=new C,Xf=new C,Yf=new Sn;function J0(l){let p=h.getBoundingClientRect(),g=l.clientX-p.left,w=l.clientY-p.top,_=Math.hypot(g-qt.x,w-qt.y),b=Math.max(2,Cn.r*.25);if(_<b)return;(Cn.ch|0)===7&&(x.updateMatrixWorld(),Us.setFromMatrixColumn(v.matrixWorld,0).normalize(),Xf.setFromMatrixColumn(v.matrixWorld,1).normalize(),Us.multiplyScalar(g-qt.x).addScaledVector(Xf,-(w-qt.y)),x.getWorldQuaternion(Yf),Us.applyQuaternion(Yf.invert()).normalize(),tl=[Us.x,Us.y,Us.z]);let S=Math.min(6,Math.floor(_/b)),T=l.pointerType==="pen"?Math.max(.1,l.pressure||.5):1;for(let R=1;R<=S;R++){let z=R/S;qf(qt.x+(g-qt.x)*z,qt.y+(w-qt.y)*z,T)&&(qt.any=!0)}qt.x=g,qt.y=w}function K0(){if(!Pn||!li)return 1;let l=li,p=f.uPaintInv.value.x,g=Math.max(1,Math.floor(a/3e3)),w=0,_=0;for(let b=0;b<a;b+=g){let S=[0,1,2].map(R=>Math.round(Math.min(1,Math.max(0,ae[b*3+R]/(2*l[R])+.5))*(Ai-1))),T=Math.abs(p-Wt[Ii(S[0],S[1],S[2])]/255);w++,T<(ke[b*4+3]*7.31+ke[b*4]*3.17)%1*.998+.001&&_++}return w?_/w:1}function Zf(){let l=qt&&qt.any;qt=null,l&&t.onPaint&&t.onPaint("end")}let Vs=Wt.length,Bc=fn,jf=fn*3,Nc=[[Wt,0],[Wt,1],[Wt,2],[Wt,3],[Ln,0],[Ln,1],[Ln,2]],Gc=Nc.concat([[Ln,3],[L,0],[L,1],[L,2],[L,3],[$,0],[$,1],[$,2],[$,3]]),Jf=fn*6,Kf=Gc.concat([[it,0],[it,1],[Et,0],[Et,1],[Et,2],[Et,3]]),$f=fn*8;function $0(){let l={dens:!1,size:!1,color:!1,fur:!!He,relief:!!Nt,comb:!!mt};for(let p=0;p<Vs&&(Wt[p]&&(l.dens=!0),Wt[p+1]|Wt[p+2]&&(l.size=!0),Wt[p+3]&&(l.color=!0),!(l.dens&&l.size&&l.color));p+=4);return l}function Qf(){let l=!1,p=!1,g=!1,w=!1;for(let S=0;S<Vs;S+=4)if(Wt[S]|Wt[S+1]|Wt[S+2]&&(l=!0),Wt[S+3]){p=!0,l=!0;break}for(let S=0;S<Vs;S+=4)if(L[S]|L[S+1]|L[S+2]|L[S+3]|Ln[S+3]&&(g=!0),$[S+3]){w=!0,g=!0;break}let _=!1,b=!1;for(let S=0;S<Vs&&(it[S]|it[S+1]&&(_=!0),Et[S+3]&&(b=!0),!(_&&b));S+=4);return Pn=l||g||_||b,rn=p,He=g,Ot=w,Nt=_,mt=b,Pn}function ed(){if(!Qf())return Gn="","";let l=Nt||mt,p=!l&&He,g=l?Kf:p?Gc:Nc,w=l?$f:p?Jf:jf,_=document.createElement("canvas");_.width=Bc,_.height=w;let b=_.getContext("2d"),S=b.createImageData(Bc,w),T=S.data,R=fn*fn;for(let z=0;z<T.length;z+=4)T[z+3]=255;return g.forEach(([z,I],K)=>{let B=Math.floor(K/3),U=K%3,q=B*R*4+U;for(let V=0;V<R;V++){let Q=z[V*4+I];T[q+V*4]=Q<4?0:Math.min(255,Q+4&248)}}),b.putImageData(S,0,0),Gn=(l?"p5:":p?"p4:":"p3:")+_.toDataURL("image/png"),Gn}async function Q0(l){let p=++Os;if(!l){Wt.fill(0),Ln.fill(0),L.fill(0),$.fill(0),it.fill(0),Et.fill(0),Pn=rn=He=Ot=Nt=mt=!1,ki=!0,Gn="";return}try{let g=l.startsWith("p5:"),w=g||l.startsWith("p4:"),_=w||l.startsWith("p3:"),b=await Zc(_?l.slice(3):l);if(p!==Os)return;let S=_?Bc:fn,T=g?$f:w?Jf:_?jf:fn,R=document.createElement("canvas");R.width=S,R.height=T;let z=R.getContext("2d",{willReadFrequently:!0});z.drawImage(b,0,0,S,T);let I=z.getImageData(0,0,S,T).data;if(L.fill(0),$.fill(0),it.fill(0),Et.fill(0),_){let K=fn*fn;Ln.fill(0),(g?Kf:w?Gc:Nc).forEach(([B,U],q)=>{let V=Math.floor(q/3),Q=q%3,X=V*K*4+Q;for(let me=0;me<K;me++)B[me*4+U]=I[X+me*4]})}else{Ln.fill(0);for(let K=0;K<Vs;K+=4)Wt[K]=I[K],Wt[K+1]=I[K+1],Wt[K+2]=I[K+2],Wt[K+3]=0}Qf(),ki=!0,Gn=l}catch{}}function eg(l){for(let p=0;p<Vs;p+=4)l===0?Wt[p]=0:l===1?(Wt[p+1]=0,Wt[p+2]=0):l===3?L[p]=L[p+1]=L[p+2]=0:l===4?(L[p+3]=0,Ln[p+3]=0):l===5?$[p]=$[p+1]=$[p+2]=$[p+3]=0:l===6?it[p]=it[p+1]=0:l===7?Et[p]=Et[p+1]=Et[p+2]=Et[p+3]=0:(Wt[p+3]=0,Ln[p]=Ln[p+1]=Ln[p+2]=0);return ki=!0,ed()}function tg(){let l=n.paintD||n.paintV1||"";!qt&&l!==Gn&&Q0(l),n.paintBox?li=n.paintBox.slice():!l&&!qt&&!Pn&&(li=null);let p=n.paintInv||[0,0,0,0];f.uPaintInv.value.set(p[0]||0,p[1]||0,p[2]||0,p[3]||0),td()}function td(){ki&&(xr.needsUpdate=!0,Dr.needsUpdate=!0,oe.needsUpdate=!0,fe.needsUpdate=!0,Dt.needsUpdate=!0,Rt.needsUpdate=!0,ki=!1),f.uRelief.value=Nt?1:0,f.uComb.value=mt?1:0,f.uFurOnly.value=n.furOnly&&!n.paintOff?1:0;let l=f.uPaintInv.value,p=!n.paintOff&&(Pn||l.x>0||!!n.furOnly);if(f.uPaintOn.value=p?1:0,p){let g=Wf();f.uPaintBox.value.set(g[0],g[1],g[2])}}let nl=new Ti,Oc=new Da(1,1,32,32),ng=1200,zr={uTime:{value:0},uWave:{value:0},uWindA:{value:0}},Uc=[],Yi=[],nd=0,il="",Ws=new Map,Vc=new C,ig=`uniform float uTime, uWave, uWindA; varying vec2 vUv;
      void main(){ vUv = uv; vec4 wp = modelMatrix * vec4(position, 1.0);
        float ph = uTime * 1.7 + uv.x * 5.0 + uv.y * 2.3;
        wp.xy += vec2(cos(uWindA), sin(uWindA)) * uWave * 0.035 * sin(ph); wp.z += uWave * 0.05 * sin(ph * 0.8 + 1.3);
        gl_Position = projectionMatrix * viewMatrix * wp; }`,rg="precision mediump float; uniform sampler2D tMap; uniform float uOp, uDim; varying vec2 vUv; void main(){ vec4 c = texture2D(tMap, vUv); gl_FragColor = vec4(c.rgb * (1.0 - uDim), c.a) * uOp; }",sg=`uniform float uTime, uWave, uWindA, uG; varying vec2 vUv;
      void main(){ float e = 1.0 + 2.0 * uG; vUv = (uv - 0.5) * e + 0.5; vec4 wp = modelMatrix * vec4(position.xy * e, position.z, 1.0);
        float ph = uTime * 1.7 + vUv.x * 5.0 + vUv.y * 2.3;
        wp.xy += vec2(cos(uWindA), sin(uWindA)) * uWave * 0.035 * sin(ph); wp.z += uWave * 0.05 * sin(ph * 0.8 + 1.3);
        gl_Position = projectionMatrix * viewMatrix * wp; }`,ag=`#ifdef GL_FRAGMENT_PRECISION_HIGH
      precision highp float;
      #else
      precision mediump float;
      #endif
      uniform sampler2D tMap; uniform float uOp, uFade, uStreak, uGlow, uWs; uniform vec2 uD, uP; varying vec2 vUv;
      float h1(float i){ return fract(sin(i * 127.1) * 43758.5453); }
      float n1(float x){ float i = floor(x), f = x - i; f = f * f * (3.0 - 2.0 * f); return mix(h1(i), h1(i + 1.0), f); }
      void main(){
        float s = dot(vUv, uP), n = n1(s) * 0.65 + n1(s * 3.7 + 11.0) * 0.35, lm = 1.0 + (0.15 + n - 1.0) * uStreak, fe = 0.4 + uFade * 3.0;
        vec4 acc = vec4(0.0); float jt = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
        for (int i = 0; i < 40; i++) { float t = (float(i) + jt) / 40.0; if (t > lm) break;
          vec2 u = vUv - uD * t; if (u.x < 0.0 || u.y < 0.0 || u.x > 1.0 || u.y > 1.0) continue;
          acc += texture2D(tMap, u) * pow(1.0 - t, fe); }
        if (acc.a < 0.0005) discard;
        float gain = 1.1 * (1.0 + (0.5 + n - 1.0) * uStreak * 0.6) / uWs, A = min(0.85, acc.a * gain);
        vec3 col = min(vec3(1.0), acc.rgb / acc.a * (1.0 + uGlow * 1.2));
        gl_FragColor = vec4(col * A, A * (1.0 - uGlow * 0.85)) * uOp; }`,Wc=new Ti,rl=new C,og=new st,id=new st;function rd(l,p,g,w,_,b){var pe;let S=(qe,Kt)=>(rl.set(qe,Kt,0).applyMatrix4(l).project(p),[rl.x*g/2,rl.y*w/2,rl.z]),T=S(0,0),R=S(.1,0),z=S(0,.1);if(Math.abs(T[2])>1)return null;let I=(R[0]-T[0])*10,K=(R[1]-T[1])*10,B=(z[0]-T[0])*10,U=(z[1]-T[1])*10,q=I*U-B*K;if(Math.abs(q)<.004*(I*I+B*B+K*K+U*U)+1e-9)return null;let V=U/q,Q=-B/q,X=-K/q,me=I/q,Fe=Math.hypot(B,U)*(640/(640+2*_.pu)),Ze=(b.angle||0)*Math.PI/180,at=((pe=b.len)!=null?pe:.5)*1.3*Fe,ye=Math.cos(Ze)*at,se=Math.sin(Ze)*at,ue=[V*ye+Q*se,X*ye+me*se],ce=-Math.sin(Ze),re=Math.cos(Ze),_e=[V*ce+Q*re,X*ce+me*re],We=_e[0]*_e[0]+_e[1]*_e[1]||1e-9,rt=70/Math.max(1,Fe);return{D:ue,Pv:[_e[0]/We*rt,_e[1]/We*rt],G:Math.min(2.5,Math.max(Math.abs(ue[0]),Math.abs(ue[1])))}}let lg=l=>{let p=.4+(l!=null?l:.5)*3,g=0;for(let w=0;w<40;w++)g+=Math.pow(1-(w+.5)/40,p);return g};function sd(l,p){let g=l.userData.L;return og.set(g.sx,0,0,g.x,0,g.sy,0,g.y,0,0,1,l.userData.zf-g.sg*p,0,0,0,1)}function ad(l,p){l.matrix.multiplyMatrices(x.matrixWorld,l.userData.Mform).multiply(sd(l,p*.6)),l.updateMatrixWorld(!0)}let qc=()=>!!(n.face&&n.face.on),od=l=>28*Math.pow(Math.max(0,l||0),1.4);async function cg(l,p,g,w){let _=p+"|"+g+"|"+w;if(Ws.has(_))return Ws.get(_);let{urls:b,W:S}=xd(l,!1),T=await Zc(b[0]),R=od(w),z=R*2.5+2,I=Math.min(ng/640,4096/(S+2*z)),K=document.createElement("canvas");K.width=Math.round(S*I),K.height=Math.round(640*I);let B=K.getContext("2d",{willReadFrequently:g==="nowhite"});if(B.drawImage(T,0,0,K.width,K.height),g==="nowhite"){let Q=B.getImageData(0,0,K.width,K.height),X=Q.data;for(let me=0;me<X.length;me+=4)X[me+3]>128&&.2126*X[me]+.7152*X[me+1]+.0722*X[me+2]>230&&(X[me+3]=0);B.putImageData(Q,0,0)}let U=document.createElement("canvas");U.width=Math.round((S+2*z)*I),U.height=Math.round((640+2*z)*I);let q=U.getContext("2d");R>0&&(q.filter=`blur(${(R*I).toFixed(2)}px)`),q.drawImage(K,z*I,z*I),q.filter="none";let V={cv:U,W640:S,pu:z,k:I};return Ws.set(_,V),Ws.size>12&&Ws.delete(Ws.keys().next().value),V}function ug(l,p){let g=(p||0)*Math.PI/180,w=Math.cos(g),_=-Math.sin(g),b=l.W640+2*l.pu,S=640+2*l.pu,T=l.W640/2,R=320,z=(Math.abs(w)*b+Math.abs(_)*S)/2;return[T-w*z,R-_*z,T+w*z,R+_*z]}function hg(l,p){if(p.mode!=="color"&&p.mode!=="grad")return{cv:l.cv,line:null};let g=document.createElement("canvas");g.width=l.cv.width,g.height=l.cv.height;let w=g.getContext("2d");w.drawImage(l.cv,0,0),w.globalCompositeOperation="source-in";let _=null;if(p.mode==="grad"){_=ug(l,p.angle);let b=T=>(T+l.pu)*l.k,S=w.createLinearGradient(b(_[0]),b(_[1]),b(_[2]),b(_[3]));(p.stops||[]).forEach(T=>S.addColorStop(Math.min(1,Math.max(0,T.p)),T.c)),w.fillStyle=S}else w.fillStyle=p.color||"#1A1816";return w.fillRect(0,0,g.width,g.height),{cv:g,line:_}}function fg(l){let p=l.R,g=l.s*l.kx,w=l.s*l.ky,_=l.s*l.kz;return new st().set(p[0]*g,p[3]*w,p[6]*_,l.px,p[1]*g,p[4]*w,p[7]*_,l.py,p[2]*g,p[5]*w,p[8]*_,l.pz,0,0,0,1)}let ld=new C,cd=new C,Xc=new st;function ud(l,p){return Xc.multiplyMatrices(x.matrixWorld,l.userData.Mform),ld.set(0,0,l.userData.zf).applyMatrix4(Xc),cd.set(0,0,0).applyMatrix4(Xc),ld.distanceTo(p.position)<=cd.distanceTo(p.position)}function Yc(){for(let l of Yi)nl.remove(l),l.material.uniforms.tMap.value.dispose(),l.material.dispose(),l.userData.sm&&(Wc.remove(l.userData.sm),l.userData.sm.material.dispose());Yi=[]}async function hd(){let l=n.face,p=++nd;if(!qc()||!Uc.length){Yc(),il="";return}let g=Uc.filter(b=>b.F.type==="svg"&&b.F.A&&b.f.svgText&&b.f.shapeMode!=="invert"),w=JSON.stringify([g.map(b=>b.f.svgKey+"|"+b.f.shapeMode),l.mode,l.color,l.stops,l.angle,l.blur]);if(w!==il){let b=[];for(let S of g){let T=await cg(S.f.svgText,S.f.svgKey||"logo",S.f.shapeMode||"all",l.blur);if(p!==nd)return;b.push({e:S,b:T,col:hg(T,l)})}Yc(),il=w;for(let{e:S,b:T,col:R}of b)for(let z of["front","back"]){let I=new za(R.cv);I.premultiplyAlpha=!0,I.minFilter=Bn,I.generateMipmaps=!1;let K=new Yn({uniforms:{tMap:{value:I},uOp:{value:1},uDim:{value:0},uTime:zr.uTime,uWave:zr.uWave,uWindA:zr.uWindA},vertexShader:ig,fragmentShader:rg,transparent:!0,depthTest:!1,depthWrite:!1,side:Cr});K.blending=Pr;let B=new Xn(Oc,K);B.matrixAutoUpdate=!1,B.frustumCulled=!1;let U=new Yn({uniforms:{tMap:{value:I},uOp:{value:1},uFade:{value:.5},uStreak:{value:.6},uGlow:{value:.5},uWs:{value:10},uD:{value:new be},uP:{value:new be},uG:{value:0},uTime:zr.uTime,uWave:zr.uWave,uWindA:zr.uWindA},vertexShader:sg,fragmentShader:ag,transparent:!0,depthTest:!1,depthWrite:!1,side:Cr});U.blending=Pr;let q=new Xn(Oc,U);q.matrixAutoUpdate=!1,q.frustumCulled=!1,q.visible=!1,Wc.add(q),B.userData={e:S,b:T,col:R,side:z,sm:q},nl.add(B),Yi.push(B)}}let _=l.place||"front";for(let b of Yi){let S=l.offset||0,{e:T,b:R,side:z}=b.userData,I=T.F.A,K=(z==="back"?-1:1)*(S>=0?T.F.hd-.01+S*.6:(T.F.hd-.01)*(1+S));b.userData.on=_==="both"||_===z,b.userData.zf=K,b.userData.Mform=fg(T.F),b.userData.L={x:(R.W640/2-I.cx)*I.s,y:-(320-I.cy)*I.s,sx:(R.W640+2*R.pu)*I.s,sy:(640+2*R.pu)*I.s,sg:z==="back"?-1:1},b.userData.Mloc=new st().makeTranslation((R.W640/2-I.cx)*I.s,-(320-I.cy)*I.s,K).multiply(new st().makeScale((R.W640+2*R.pu)*I.s,(640+2*R.pu)*I.s,1))}}function dg(l){var T,R,z,I,K;if(!Yi.length||!qc())return;let p=n.face,g=Math.min(1,Math.max(0,(T=p.opacity)!=null?T:1))*(1-f.uExplode.value);if(g<.002)return;zr.uTime.value=Ut,zr.uWave.value=s?0:(p.wave||0)*(.4+(n.wind||0)),zr.uWindA.value=n.windDirection*Math.PI/180,x.updateMatrixWorld();for(let B of Yi)B.matrix.multiplyMatrices(x.matrixWorld,B.userData.Mform).multiply(B.userData.Mloc),B.updateMatrixWorld(!0),B.material.uniforms.uOp.value=g,B.userData.over=ud(B,l);let w=Math.max(0,Math.min(1,p.depth||0)),_=w>.001?Math.min(24,Math.max(3,Math.ceil(w*24))):0,b=p.smear&&p.smear.on&&((R=p.smear.len)!=null?R:.5)>.01?p.smear:null;if(b){let B=d.domElement.width||1,U=d.domElement.height||1,q=lg(b.fade);for(let V of Yi){let Q=V.userData.sm,X=V.userData.on?rd(V.matrix,l,B,U,V.userData.b,b):null;if(V.userData.smOk=!!X,!X)continue;let me=Q.material.uniforms;Q.matrix.copy(V.matrix),Q.updateMatrixWorld(!0),me.uD.value.set(X.D[0],X.D[1]),me.uP.value.set(X.Pv[0],X.Pv[1]),me.uG.value=X.G,me.uOp.value=g,me.uFade.value=(z=b.fade)!=null?z:.5,me.uStreak.value=(I=b.streak)!=null?I:.6,me.uGlow.value=(K=b.glow)!=null?K:.5,me.uWs.value=q}}let S=B=>{let U=!1;for(let q of Yi){let V=q.userData.sm;V.visible=q.visible&&!!q.userData.smOk,U=U||V.visible;let Q=V.material;Q.blendEquation=Q.blendEquationAlpha=Tr,Q.blendSrc=Q.blendSrcAlpha=B?Nn:jo,Q.blendDst=Q.blendDstAlpha=B?mi:Nn}U&&d.render(Wc,l)};for(let B of[!1,!0]){let U=!1;for(let q of Yi){q.visible=q.userData.on&&q.userData.over===B,U=U||q.visible;let V=q.material;if(V.blendEquation=Tr,V.blendSrc=V.blendSrcAlpha=B?Nn:jo,V.blendDst=V.blendDstAlpha=B?mi:Nn,B){let Q=p.blend||"normal";Q==="multiply"?(V.blendSrc=_f,V.blendDst=mi):Q==="screen"?(V.blendSrc=Nn,V.blendDst=Fc):Q==="add"?(V.blendSrc=Nn,V.blendDst=Nn):Q==="subtract"&&(V.blendEquation=bf,V.blendSrc=Nn,V.blendDst=Nn),V.blendSrcAlpha=Nn,V.blendDstAlpha=mi,V.blendEquationAlpha=Tr}}if(U){if(b&&B&&S(B),_){for(let q=_;q>=1;q--){for(let V of Yi)V.visible&&(ad(V,q/_*w),V.material.uniforms.uDim.value=.62*q/_);d.render(nl,l)}for(let q of Yi)q.visible&&(ad(q,0),q.material.uniforms.uDim.value=0)}d.render(nl,l),b&&!B&&S(B)}}}function pg(l,p,g,w){var We,rt,pe;let _=Math.min(2.5,Math.max(Math.abs(p[0]),Math.abs(p[1]))),b=Math.min(1,420/Math.max(l.width,l.height)),S=Math.max(2,Math.round(l.width*b)),T=Math.max(2,Math.round(l.height*b)),R=document.createElement("canvas");R.width=S,R.height=T;let z=R.getContext("2d",{willReadFrequently:!0});z.drawImage(l,0,0,S,T);let I=z.getImageData(0,0,S,T).data,K=1+2*_,B=Math.round(S*K),U=Math.round(T*K),q=Math.sqrt(9e5/(B*U));q<1&&(B=Math.max(2,Math.round(B*q)),U=Math.max(2,Math.round(U*q)));let V=document.createElement("canvas");V.width=B,V.height=U;let Q=V.getContext("2d"),X=Q.createImageData(B,U),me=X.data,Fe=40,Ze=.4+((We=w.fade)!=null?We:.5)*3,at=(rt=w.streak)!=null?rt:.6,ye=(pe=w.glow)!=null?pe:.5,se=new Float32Array(Fe),ue=0;for(let qe=0;qe<Fe;qe++)se[qe]=Math.pow(1-(qe+.5)/Fe,Ze),ue+=se[qe];let ce=qe=>qe-Math.floor(qe),re=qe=>ce(Math.sin(qe*127.1)*43758.5453),_e=qe=>{let Kt=Math.floor(qe),wt=qe-Kt;return wt=wt*wt*(3-2*wt),re(Kt)+(re(Kt+1)-re(Kt))*wt};for(let qe=0;qe<U;qe++){let Kt=1-((qe+.5)/U*K-_);for(let wt=0;wt<B;wt++){let Fn=(wt+.5)/B*K-_,Pi=Fn*g[0]+Kt*g[1],Mi=_e(Pi)*.65+_e(Pi*3.7+11)*.35,Ni=1+(.15+Mi-1)*at,br=0,_r=0,ts=0,tr=0,Fr=ce(Math.sin(wt*12.9898+qe*78.233)*43758.5453);for(let Ir=0;Ir<Fe;Ir++){let is=(Ir+Fr)/Fe;if(is>Ni)break;let Ee=Fn-p[0]*is,De=Kt-p[1]*is;if(Ee<0||De<0||Ee>1||De>1)continue;let ot=(Math.min(T-1,Math.floor((1-De)*T))*S+Math.min(S-1,Math.floor(Ee*S)))*4,Ue=I[ot+3]/255*se[Ir];Ue<=0||(br+=I[ot]*Ue,_r+=I[ot+1]*Ue,ts+=I[ot+2]*Ue,tr+=Ue)}if(tr<5e-4)continue;let sa=Math.min(.85,tr*1.1*(1+(.5+Mi-1)*at*.6)/ue),ns=1+ye*1.2,Di=(qe*B+wt)*4;me[Di]=Math.min(255,br/tr*ns),me[Di+1]=Math.min(255,_r/tr*ns),me[Di+2]=Math.min(255,ts/tr*ns),me[Di+3]=sa*255}}return Q.putImageData(X,0,0),{cv:V,G:_}}function mg(l,p,g){if(!Yi.length||!qc())return null;let w=n.face;return x.updateMatrixWorld(),Yi.filter(_=>_.userData.on).map(_=>{var me,Fe,Ze;let{e:b,b:S,col:T,zf:R,Mform:z}=_.userData,I=b.F.A,K=new st().multiplyMatrices(x.matrixWorld,z),B=at=>{let ye=(pe,qe)=>(Vc.set((pe-I.cx)*I.s,-(qe-I.cy)*I.s,at).applyMatrix4(K).project(l),[(Vc.x+1)/2*p,(1-Vc.y)/2*g]),se=[[0,0],[S.W640,0],[0,640],[S.W640,640],[S.W640/2,320]].map(([pe,qe])=>[pe,qe,ye(pe,qe)]),ue=pe=>se.reduce((qe,Kt)=>qe+pe(Kt),0),ce=[[ue(pe=>pe[0]*pe[0]),ue(pe=>pe[0]*pe[1]),ue(pe=>pe[0])],[ue(pe=>pe[0]*pe[1]),ue(pe=>pe[1]*pe[1]),ue(pe=>pe[1])],[ue(pe=>pe[0]),ue(pe=>pe[1]),se.length]],re=pe=>pe[0][0]*(pe[1][1]*pe[2][2]-pe[1][2]*pe[2][1])-pe[0][1]*(pe[1][0]*pe[2][2]-pe[1][2]*pe[2][0])+pe[0][2]*(pe[1][0]*pe[2][1]-pe[1][1]*pe[2][0]),_e=pe=>{let qe=re(ce)||1e-9;return[0,1,2].map(Kt=>re(ce.map((wt,Fn)=>wt.map((Pi,Mi)=>Mi===Kt?pe[Fn]:Pi)))/qe)},We=_e([ue(pe=>pe[0]*pe[2][0]),ue(pe=>pe[1]*pe[2][0]),ue(pe=>pe[2][0])]),rt=_e([ue(pe=>pe[0]*pe[2][1]),ue(pe=>pe[1]*pe[2][1]),ue(pe=>pe[2][1])]);return[We[0],rt[0],We[1],rt[1],We[2],rt[2]]},U=Math.max(0,Math.min(1,w.depth||0)),q=U>.001?Math.min(24,Math.max(3,Math.ceil(U*24))):0,V=_.userData.L.sg,Q=[];for(let at=q;at>=1;at--)Q.push({M:B(R-V*(at/q)*U*.6),dim:.62*at/q});let X=null;if(w.smear&&w.smear.on&&((me=w.smear.len)!=null?me:.5)>.01){id.multiplyMatrices(K,sd(_,0));let at=rd(id,l,p,g,S,w.smear);at&&(X={...pg(T.cv,at.D,at.Pv,w.smear),glow:(Fe=w.smear.glow)!=null?Fe:.5})}return{slices:Q,smear:X,blend:w.blend||"normal",text:b.f.svgText,shapeMode:b.f.shapeMode||"all",mode:w.mode,color:w.color,stops:w.stops,line:T.line,canvas:T.cv,W640:S.W640,pu:S.pu,blurU:od(w.blur),opacity:Math.min(1,Math.max(0,(Ze=w.opacity)!=null?Ze:1)),place:ud(_,l)?"front":"back",M:B(R)}})}let fd=()=>{var l,p;return!!n.glowOn||((l=n.spark)!=null?l:0)>0&&((p=n.wind)!=null?p:0)>0},dd=()=>n.glowMode!=="light"&&{glut:1,russ:2,rauch:3}[n.glowLight]||0,pd=()=>ii((n.glowOn?n.glowHot:n.sparkColor)||"#E8461E");function gg(){var z,I,K;let l=dd(),p=ii((n.glowOn?n.glowColor:n.sparkColor)||"#ECE6DB"),g=pd(),w=(z=n.glowOut)!=null?z:.5,_=(I=n.glowIn)!=null?I:.3,b=(K={classic:0,capped:1,haze:2}[n.glowCurve])!=null?K:1,S=[g.r,g.g,g.b],T=[p.r,p.g,p.b],R=(B,U,q)=>{let V=Math.min(1,Math.max(0,(q-B)/(U-B)));return V*V*(3-2*V)};return(B,U)=>{let q=b===0?B:b===1?B/(B+.35)*1.35:Math.pow(B,.55)*.72,V=Math.min(.95,Math.max(0,q*1.8*Math.pow(w,1.4)+R(.3,.95,q)*1.3*Math.pow(_,1.3))),Q=U||T;if(!l)return[Q[0],Q[1],Q[2],V];let X=U||S;if(l===1){let ye=R(.3,.85,q),se=Math.max(V,ye*.8);return[0,1,2].map(ue=>X[ue]+(Math.pow(X[ue],1.8)*.5-X[ue])*ye).concat(se)}if(l===2){let ye=R(.03,.15,q)*(1-R(.2,.5,q)),se=[.2,.18,.165],ue=Math.min(.6,V*.55+ye*.12);return[0,1,2].map(ce=>se[ce]+(X[ce]-se[ce])*ye*.85).concat(ue)}let me=R(.02,.55,q)*(.14+.3*w),Fe=V*.6,Ze=[.16,.15,.14].map((ye,se)=>ye+(X[se]*.25-ye)*.2),at=Fe+me*(1-Fe);return at<1e-4?[0,0,0,0]:[0,1,2].map(ye=>(X[ye]*Fe+Ze[ye]*me*(1-Fe))/at).concat(at)}}function vg(){var _,b,S;let l=ii((n.glowOn?n.glowColor:n.sparkColor)||"#ECE6DB");_t.uniforms.uCol.value.setRGB(l.r,l.g,l.b),_t.uniforms.uOut.value=(_=n.glowOut)!=null?_:.5,_t.uniforms.uIn.value=(b=n.glowIn)!=null?b:.3,_t.uniforms.uLike.value=n.glowOn&&n.glowLike||!n.glowOn&&n.sparkGradOn?1:0;let p=n.glowBlend||"auto",g=dd(),w=pd();_t.uniforms.uVar.value=g,_t.uniforms.uHot.value.setRGB(w.r,w.g,w.b),f.uSoot.value=g===2?1:0,_t.blendSrc=_t.blendSrcAlpha=g?jo:Nn,_t.blendDst=g?Nn:p==="add"?Nn:p==="screen"?Fc:p==="normal"?mi:n.glowMode==="light"?Nn:mi,_t.uniforms.uCurve.value=(S={classic:0,capped:1,haze:2}[n.glowCurve])!=null?S:1,_t.blendDstAlpha=g?Nn:mi,_t.needsUpdate=!0}function md(l){let p=new Float32Array(a*3),g=1.05,w=Math.PI*(3-Math.sqrt(5));for(let _=0;_<a;_++){let b=Se[_],S=(Ke[_*3+2]*7919%1-.5)*1.8/Math.sqrt(a),T=Math.max(-1,Math.min(1,1-2*(b+.5)/a+S)),R=Math.sqrt(1-T*T),z=b*w+(Ke[_*3]*104729%1-.5)*2.2/Math.sqrt(a)/Math.max(.05,R),I=l?Math.cbrt(Ke[_*3+1]):1;he[_]=l?1-I:-1,Re(_,Math.cos(z)*R,T,Math.sin(z)*R),p[_*3]=Math.cos(z)*R*g*I,p[_*3+1]=T*g*I,p[_*3+2]=Math.sin(z)*R*g*I}return p}function gd(l){let p=new Float32Array(a*3),g=.82;for(let w=0;w<a;w++){let _=Ke[w*3],b=Ke[w*3+1],S=Ke[w*3+2],T=_*2-1,R=b*2-1,z=S*2-1;if(!l){let I=Math.floor(_*7919%1*6),K=I%2?1:-1,B=b*104729%1*2-1,U=S*1299709%1*2-1;I<2?(T=K,R=B,z=U):I<4?(R=K,T=B,z=U):(z=K,T=B,R=U)}he[w]=l?1-Math.max(Math.abs(T),Math.abs(R),Math.abs(z)):-1;{let I=Math.abs(T),K=Math.abs(R),B=Math.abs(z);I>=K&&I>=B?Re(w,Math.sign(T)||1,0,0):K>=B?Re(w,0,Math.sign(R)||1,0):Re(w,0,0,Math.sign(z)||1)}p[w*3]=T*g,p[w*3+1]=R*g,p[w*3+2]=z*g}return p}function vd(l){let p=new Float32Array(a*3),g=.8,w=.34,_=1.05,b=Math.cos(_),S=Math.sin(_);for(let T=0;T<a;T++){let R=Ke[T*3]*Math.PI*2,z=Ke[T*3+1]*Math.PI*2;z=z+w/g*Math.sin(z)*.9;let I=l?w*Math.sqrt(Ke[T*3+2]):w;he[T]=l?1-I/w:-1;let K=(g+I*Math.cos(z))*Math.cos(R),B=(g+I*Math.cos(z))*Math.sin(R),U=I*Math.sin(z);p[T*3]=K,p[T*3+1]=U*b-B*S,p[T*3+2]=U*S+B*b;{let q=Math.cos(z)*Math.cos(R),V=Math.cos(z)*Math.sin(R),Q=Math.sin(z);Re(T,q,Q*b-V*S,Q*S+V*b)}}return p}async function Zc(l){let p=new Image;return p.src=l,await p.decode(),p}function xd(l,p){let g=new DOMParser().parseFromString(l,"image/svg+xml"),w=g.documentElement;if(!w||w.nodeName.toLowerCase()!=="svg"||g.querySelector("parsererror"))throw new Error("Kein lesbares SVG.");let _,b,S=w.getAttribute("viewBox");if(S){let q=S.trim().split(/[\s,]+/).map(Number);_=q[2],b=q[3]}else _=parseFloat(w.getAttribute("width"))||300,b=parseFloat(w.getAttribute("height"))||300,w.setAttribute("viewBox","0 0 "+_+" "+b);let T=640,R=Math.max(8,Math.min(2e3,Math.round(T*_/b)));w.setAttribute("width",R),w.setAttribute("height",T);let z=Array.from(w.querySelectorAll("path,rect,circle,ellipse,polygon,polyline,line,text")),I=p&&z.length>1&&z.length<=24,K=new XMLSerializer,B=I?z.length:1,U=[];for(let q=0;q<B;q++)I&&z.forEach((V,Q)=>Q===q?V.removeAttribute("visibility"):V.setAttribute("visibility","hidden")),U.push("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(K.serializeToString(w)));return{urls:U,W:R,H:T}}async function yd(l,p,g){let{urls:w,W:_,H:b}=xd(l,p!=="invert"),S=w.length,T=document.createElement("canvas");T.width=_,T.height=b;let R=T.getContext("2d",{willReadFrequently:!0}),z=Math.ceil(_/g),I=Math.ceil(b/g),K=Math.floor(g/2),B=[],U=new Uint8Array(z*I);for(let q=0;q<S;q++){let V=await Zc(w[q]);R.clearRect(0,0,_,b),R.drawImage(V,0,0,_,b);let Q=R.getImageData(0,0,_,b).data,X=new Uint8Array(z*I),me=new Float32Array(z*I),Fe=0,Ze=0;for(let ce=3;ce<Q.length;ce+=64)Ze++,Q[ce]<13&&Fe++;let at=Fe/Ze>.05;for(let ce=0;ce<I;ce++)for(let re=0;re<z;re++){let _e=Math.min(_-1,re*g+K),We=Math.min(b-1,ce*g+K),rt=(We*_+_e)*4,pe=Q[rt+3]/255,qe=(.2126*Q[rt]+.7152*Q[rt+1]+.0722*Q[rt+2])/255,Kt=at?pe>.55:pe>.55&&qe<.9,wt=pe>.55;p==="nowhite"&&(wt=wt&&qe<.9),p==="invert"&&(wt=!Kt),X[ce*z+re]=wt?1:0,wt&&(U[ce*z+re]=1),me[ce*z+re]=pe>.05?qe:0}let ye=new Float32Array(z*I),se=1.4142,ue=(ce,re)=>ce<0||re<0||ce>=z||re>=I?0:ye[re*z+ce];for(let ce=0;ce<z*I;ce++)ye[ce]=X[ce]?1e9:0;for(let ce=0;ce<I;ce++)for(let re=0;re<z;re++){let _e=ce*z+re;X[_e]&&(ye[_e]=Math.min(ye[_e],ue(re-1,ce)+1,ue(re,ce-1)+1,ue(re-1,ce-1)+se,ue(re+1,ce-1)+se))}for(let ce=I-1;ce>=0;ce--)for(let re=z-1;re>=0;re--){let _e=ce*z+re;X[_e]&&(ye[_e]=Math.min(ye[_e],ue(re+1,ce)+1,ue(re,ce+1)+1,ue(re+1,ce+1)+se,ue(re-1,ce+1)+se))}for(let ce=0;ce<I;ce++)for(let re=0;re<z;re++){let _e=ce*z+re;if(!X[_e])continue;let We=re===0||ce===0||re===z-1||ce===I-1||!X[_e-1]||!X[_e+1]||!X[_e-z]||!X[_e+z],rt=ue(re+1,ce)-ue(re-1,ce),pe=ue(re,ce+1)-ue(re,ce-1),qe=Math.hypot(rt,pe)||1;B.push(re*g+K,ce*g+K,S>1?q/(S-1):.5,me[_e],We?1:0,ye[_e],-rt/qe,pe/qe)}}return{pts:B,passes:S,step:g,field:xg(U,z,I,g,K)}}function xg(l,p,g,w,_){let b=z=>{let I=new Float32Array(p*g),K=1.4142,B=(U,q)=>U<0||q<0||U>=p||q>=g?z?0:1e9:I[q*p+U];for(let U=0;U<p*g;U++)I[U]=(l[U]?1:0)==(z?1:0)?1e9:0;for(let U=0;U<g;U++)for(let q=0;q<p;q++){let V=U*p+q;I[V]&&(I[V]=Math.min(I[V],B(q-1,U)+1,B(q,U-1)+1,B(q-1,U-1)+K,B(q+1,U-1)+K))}for(let U=g-1;U>=0;U--)for(let q=p-1;q>=0;q--){let V=U*p+q;I[V]&&(I[V]=Math.min(I[V],B(q+1,U)+1,B(q,U+1)+1,B(q+1,U+1)+K,B(q-1,U+1)+K))}return I},S=b(!0),T=b(!1),R=new Float32Array(p*g);for(let z=0;z<p*g;z++)R[z]=l[z]?-(S[z]-.5):Math.min(T[z],1e4)-.5;return{gw:p,gh:g,step:w,off:_,sd:R}}let xi=8;async function yg(l,p){let g=await yd(l,p,3),w=g.pts.length/xi;if(w===0)throw new Error("Keine Form gefunden.");let _=Math.max(2,Math.ceil(3*Math.sqrt(w/(a*.45))-.15));_!==3&&(g=await yd(l,p,_),w=g.pts.length/xi);let b=g.pts,S=1/0,T=-1/0,R=1/0,z=-1/0,I=1,K=[];for(let U=0;U<w;U++){let q=b[U*xi],V=b[U*xi+1];q<S&&(S=q),q>T&&(T=q),V<R&&(R=V),V>z&&(z=V),b[U*xi+4]&&K.push(U),b[U*xi+5]>I&&(I=b[U*xi+5])}let B=Math.min(2.4/Math.max(1,z-R),3/Math.max(1,T-S));return{p:b,c:w,edges:K,sp:g.step*B,s:B,cx:(S+T)/2,cy:(R+z)/2,maxD:I,passes:g.passes,field:g.field}}let Zr=new Uint8Array(a),jc=new Uint32Array(a),qs=[0,0,0],wd="";function Md(l,p,g){let w=g===void 0?.35+.4*l:Math.min(.35+.4*l,Math.max(.1,g)),_=Math.min(p,Math.max(0,.9-w)),b=1-w-_,S=b.toFixed(4)+"|"+_.toFixed(4);if(S!==wd){wd=S,qs[0]=qs[1]=qs[2]=0;for(let T=0;T<a;T++){let R=Ke[T*3+2],z=R<b?0:R<b+_?1:2;Zr[T]=z,jc[T]=qs[z]++}}}Md(0,.2);function bd(l,p,g,w){var at;let _=new Float32Array(a*3),{p:b,c:S,edges:T,sp:R,s:z,cx:I,cy:K,maxD:B}=l,U=T.length>0,q=.5*g,V=Math.min(1,Math.max(0,n.edgeBoost||0)),Q=Math.min(.4,Math.max(0,(at=n.backShare)!=null?at:.2)),X=S*R*R,me=T.length*R*Math.max(0,g);Md(V,Q,U?me/Math.max(1e-6,me+X*(1+Q*2.5)):0);let Fe=V*.65,Ze=U?V*.45:0;for(let ye=0;ye<a;ye++){let se=Ke[ye*3],ue=Ke[ye*3+1],ce,re,_e=0,We=p&&se*7.31%1<Ze;We?(ce=T[Math.floor(se*13.7%1*T.length)],re=.5*g):p?(ce=Se[ye]%S,re=(ue-.5)*g,_e=1):Zr[ye]===0||Zr[ye]===2&&!U?(ce=Math.floor(jc[ye]*S/Math.max(1,qs[0]))%S,re=.5*g):Zr[ye]===1?(ce=Math.floor(jc[ye]*S/Math.max(1,qs[1]))%S,re=-.5*g):(ce=T[Math.floor(se*T.length)],re=ue<Fe?.5*g:(ue-.5)*g);let rt=(se*9301+ue*49297)%1-.5,pe=(ue*4973+se*233.3)%1-.5,qe,Kt;if(_e)qe=rt*R*.9,Kt=pe*R*.9;else if(We||Zr[ye]===2){let Ni=b[ce*xi+6],br=b[ce*xi+7];qe=(-br*rt*1+Ni*pe*.2)*R,Kt=(Ni*rt*1+br*pe*.2)*R}else qe=rt*R,Kt=pe*R;_[ye*3]=(b[ce*xi]-I)*z+qe,_[ye*3+1]=-(b[ce*xi+1]-K)*z+Kt,_[ye*3+2]=(b[ce*xi+2]-.5)*.6+re+(b[ce*xi+3]-.5)*w;let wt=B>1.5?Math.max(0,(b[ce*xi+5]-1)/(B-1)):0;p&&q>.05&&(wt=Math.min(wt,Math.max(0,(q-Math.abs(re))/q))),he[ye]=wt;let Fn=b[ce*xi+6],Pi=b[ce*xi+7],Mi=1-Math.min(1,wt*1.4);We?Re(ye,Fn,Pi,.3):p?Re(ye,Fn*Mi,Pi*Mi,q>.05?re/q:ue-.5):Zr[ye]===0||Zr[ye]===2&&!U?Re(ye,Fn*Mi*.9,Pi*Mi*.9,1):Zr[ye]===1?Re(ye,Fn*Mi*.9,Pi*Mi*.9,-1):Re(ye,Fn,Pi,q>.05?re/q*.5:0)}return _}let Xs=new Map;async function wg(l,p,g){let w=g+"|"+p;if(Xs.has(w))return Xs.get(w);let _=await yg(l,p);return Xs.set(w,_),Xs.size>8&&Xs.delete(Xs.keys().next().value),_}function Mg(l,p,g){let w=Math.min(l.gw-1,Math.max(0,p)),_=Math.min(l.gh-1,Math.max(0,g)),b=Math.hypot(p-w,g-_),S=Math.floor(w),T=Math.floor(_),R=Math.min(l.gw-1,S+1),z=Math.min(l.gh-1,T+1),I=w-S,K=_-T,B=l.gw;return(l.sd[T*B+S]*(1-I)+l.sd[T*B+R]*I)*(1-K)+(l.sd[z*B+S]*(1-I)+l.sd[z*B+R]*I)*K+b}let Ys={R:.8,r:.34,ct:Math.cos(1.05),st:Math.sin(1.05)};function bg(l,p,g,w){if(l.type==="sphere")return Math.hypot(p,g,w)-1.05;if(l.type==="cube"){let z=Math.abs(p)-.82,I=Math.abs(g)-.82,K=Math.abs(w)-.82;return Math.hypot(Math.max(z,0),Math.max(I,0),Math.max(K,0))+Math.min(Math.max(z,I,K),0)}if(l.type==="torus"){let R=g*Ys.ct+w*Ys.st,z=-g*Ys.st+w*Ys.ct;return Math.hypot(Math.hypot(p,z)-Ys.R,R)-Ys.r}let _=l.A,b=_.field,S=Mg(b,(p/_.s+_.cx-b.off)/b.step,(-g/_.s+_.cy-b.off)/b.step)*b.step*_.s,T=Math.abs(w)-l.hd;return Math.min(Math.max(S,T),0)+Math.hypot(Math.max(S,0),Math.max(T,0))}let Jc=Math.PI/180,_g=l=>{var p,g,w,_;return!l||!l.x&&!l.y&&!l.z&&!l.rx&&!l.ry&&!l.rz&&((p=l.s)!=null?p:1)===1&&((g=l.sx)!=null?g:1)===1&&((w=l.sy)!=null?w:1)===1&&((_=l.sz)!=null?_:1)===1};function Eg(l,p){var I,K,B,U,q;l.frame&&p&&l.frame.s>0&&(p={...p,s:l.frame.s,cx:l.frame.cx,cy:l.frame.cy,sp:p.sp/p.s*l.frame.s});let g=l.t||{},w=Math.max(.05,(I=g.s)!=null?I:1),_=Math.max(.05,(K=g.sx)!=null?K:1),b=Math.max(.05,(B=g.sy)!=null?B:1),S=Math.max(.05,(U=g.sz)!=null?U:1),T=new Sn().setFromEuler(new qr((g.rx||0)*Jc,(g.ry||0)*Jc,(g.rz||0)*Jc)),R=new ni().setFromMatrix4(new st().makeRotationFromQuaternion(T)).elements,z=(q=n.extrude)!=null?q:.5;return{type:l.type==="svg"?"svg":l.type,A:p,op:l.op||"union",s:w,kx:_,ky:b,kz:S,kmin:Math.min(_,b,S),R,px:g.x||0,py:g.y||0,pz:g.z||0,depth:z,relief:n.relief||0,hd:.5*z+(p&&p.passes>1?.3:0)+.02}}function _d(l,p,g,w){let _=p-l.px,b=g-l.py,S=w-l.pz,T=l.R,R=l.s;return bg(l,(T[0]*_+T[1]*b+T[2]*S)/(R*l.kx),(T[3]*_+T[4]*b+T[5]*S)/(R*l.ky),(T[6]*_+T[7]*b+T[8]*S)/(R*l.kz))*R*l.kmin}let jr=[],Kc=0,$c=(l,p,g)=>{if(g<=0)return Math.min(l,p);let w=Math.max(g-Math.abs(l-p),0)/g;return Math.min(l,p)-w*w*g*.25},sl=(l,p,g)=>-$c(-l,-p,g);function Jr(l,p,g){let w=_d(jr[0],l,p,g);for(let _=1;_<jr.length;_++){let b=jr[_],S=_d(b,l,p,g),T=Kc;b.op==="subtract"?w=sl(w,-S,T):b.op==="intersect"?w=sl(w,S,T):b.op==="diff"?w=sl($c(w,S,T),-sl(w,S,T),T):w=$c(w,S,T)}return w}function Ed(l,p,g,w){let b=Jr(l+.004,p-.004,g-.004),S=Jr(l-.004,p-.004,g+.004),T=Jr(l-.004,p+.004,g-.004),R=Jr(l+.004,p+.004,g+.004);w[0]=b-S-T+R,w[1]=-b-S+T+R,w[2]=-b+S-T+R;let z=Math.hypot(w[0],w[1],w[2])||1;w[0]/=z,w[1]/=z,w[2]/=z}function Sd(l,p){return l.type==="svg"?bd(l.A,p,l.depth,l.relief):l.type==="cube"?gd(p):l.type==="torus"?vd(p):md(p)}function Sg(l,p){let g=(l.kx*l.ky+l.ky*l.kz+l.kx*l.kz)/3,w=l.kx*l.ky*l.kz,_=l.s*l.s*g,b=l.s*l.s*l.s*w;if(l.type==="sphere")return p?4.85*b:13.9*_;if(l.type==="cube")return p?4.41*b:16.1*_;if(l.type==="torus")return p?1.83*b:10.7*_;let S=l.A,T=S.c*S.sp*S.sp,R=S.edges.length*S.sp;return p?T*Math.max(.05,l.depth)*b:(2*T+R*l.depth)*_}let Qc=new Uint8Array(a),eu=new Uint8Array(a);function Tg(l,p){let g=[],w=[0,0,0],_=.06+Kc*.35;jr.forEach((X,me)=>{let Fe=Sd(X,l),Ze=Sg(X,l)/a,at=X.R,ye=X.s;for(let se=0;se<a;se+=p?2:1){let ue=Fe[se*3]*ye*X.kx,ce=Fe[se*3+1]*ye*X.ky,re=Fe[se*3+2]*ye*X.kz,_e=at[0]*ue+at[3]*ce+at[6]*re+X.px,We=at[1]*ue+at[4]*ce+at[7]*re+X.py,rt=at[2]*ue+at[5]*ce+at[8]*re+X.pz,pe=Jr(_e,We,rt);if(l){pe<0&&g.push(_e,We,rt,Ze*(p?2:1),me);continue}if(!(Math.abs(pe)>_)){for(let qe=0;qe<(p?1:3)&&Math.abs(pe)>.003;qe++)Ed(_e,We,rt,w),_e-=w[0]*pe,We-=w[1]*pe,rt-=w[2]*pe,pe=Jr(_e,We,rt);Math.abs(pe)<.02&&g.push(_e,We,rt,Ze*(p?2:1),me)}}});let b=g.length/5;if(!b)return null;let S=new Uint32Array(b);for(let X=0;X<b;X++)S[X]=X;let T=1234567,R=()=>(T=T*16807%2147483647)/2147483647;for(let X=b-1;X>0;X--){let me=Math.floor(R()*(X+1)),Fe=S[X];S[X]=S[me],S[me]=Fe}let z=0;for(let X=0;X<b;X++)z+=g[X*5+3];let I=z/a,K=new Float32Array(a*3),B=R()*I,U=0,q=0;for(let X=0;U<a;X=(X+1)%b){let me=S[X];q+=g[me*5+3];let Fe=0;for(;q>=B&&U<a;){let Ze=Fe?.012:0;K[U*3]=g[me*5]+(R()-.5)*Ze,K[U*3+1]=g[me*5+1]+(R()-.5)*Ze,K[U*3+2]=g[me*5+2]+(R()-.5)*Ze,eu[U]=g[me*5+4],U++,Fe++,B+=I}}let V=1e-4,Q=new Float32Array(a);for(let X=0;X<a;X++){let me=K[X*3],Fe=K[X*3+1],Ze=K[X*3+2];Ed(me,Fe,Ze,w),Re(X,w[0],w[1],w[2]),Q[X]=-Jr(me,Fe,Ze),Q[X]>V&&(V=Q[X])}for(let X=0;X<a;X++)he[X]=l?Math.min(1,Math.max(0,Q[X]/V)):-1;return K}let Ri=48,ys=new Uint8Array(Ri*8*Ri*6*4),ja=new nr(ys,Ri*8,Ri*6,Jn,Yr);ja.minFilter=ja.magFilter=Bn,ja.generateMipmaps=!1;let Td=0,Ad=null,Rd=-1,Ld=new Uint8Array(ys.length),Zs=new nr(Ld,Ri*8,Ri*6,Jn,Yr);Zs.minFilter=Zs.magFilter=Bn,Zs.generateMipmaps=!1;function Ag(){return f.uSdfOn.value>.5?{data:ys,ver:Td,min:f.uSdfMin.value,size:f.uSdfSize.value,mw:x.matrixWorld}:null}function Rg(l,p){var g,w;if(!l||!p){f.uHullOn.value=0;return}(l.data!==Ad||l.ver!==Rd)&&(Ld.set(l.data),Zs.needsUpdate=!0,Ad=l.data,Rd=l.ver),f.uHull.value=Zs,f.uHullMin.value.copy(l.min),f.uHullSize.value.copy(l.size),f.uHullM.value.copy(l.mw),f.uHullInv.value.copy(l.mw).invert(),f.uHullOn.value=p.mode==="wall"?2:1,f.uHullSoft.value=(g=p.soft)!=null?g:.12,f.uHullGap.value=(w=p.gap)!=null?w:.02}function Lg(l){Td++;let p=1e9,g=1e9,w=1e9,_=-1e9,b=-1e9,S=-1e9;for(let B=0;B<a;B++){let U=l[B*3],q=l[B*3+1],V=l[B*3+2];U<p&&(p=U),U>_&&(_=U),q<g&&(g=q),q>b&&(b=q),V<w&&(w=V),V>S&&(S=V)}let T=.45;p-=T,g-=T,w-=T,_+=T,b+=T,S+=T;let R=_-p,z=b-g,I=S-w,K=Ri*8;for(let B=0;B<Ri;B++){let U=w+B/(Ri-1)*I,q=B%8*Ri,V=Math.floor(B/8)*Ri;for(let Q=0;Q<Ri;Q++){let X=g+Q/(Ri-1)*z;for(let me=0;me<Ri;me++){let Fe=Jr(p+me/(Ri-1)*R,X,U),Ze=Math.max(0,Math.min(255,Math.round((Fe+.5)/1.5*255))),at=((V+Q)*K+q+me)*4;ys[at]=Ze,ys[at+1]=Ze,ys[at+2]=Ze,ys[at+3]=255}}}ja.needsUpdate=!0,f.uSdf.value=ja,f.uSdfMin.value.set(p,g,w),f.uSdfSize.value.set(R,z,I),f.uSdfOn.value=1}let Cd=-1e9,Cg=1700,Pd=()=>s?1:Math.min(1,(Ut*1e3-Cd)/Cg);function Pg(l,p){if(dn&&(p="instant"),p==="instant")Me.set(l),ae.set(l);else if(p==="live")ae.set(l);else{let b=Pd();for(let S=0;S<a;S++){let T=kf(Math.min(1,Math.max(0,(b-ke[S*4]*.4)/.6)));for(let R=0;R<3;R++){let z=S*3+R;Me[z]=Me[z]+(ae[z]-Me[z])*T}}ae.set(l),Cd=Ut*1e3}ge.attributes.aFrom.needsUpdate=!0,ge.attributes.aTo.needsUpdate=!0,yt.set(he),ge.attributes.aCore.needsUpdate=!0,Te.set(Je),ge.attributes.aNormal.needsUpdate=!0,Qc.set(eu);let g=.2,w=.2,_=.12;for(let b=0;b<a;b++)g=Math.max(g,Math.abs(l[b*3])),w=Math.max(w,Math.abs(l[b*3+1])),_=Math.max(_,Math.abs(l[b*3+2]));f.uHullR.value.set(g*1.08,w*1.08,_*1.08+.08);{let b=1/0,S=1/0,T=1/0,R=-1/0,z=-1/0,I=-1/0;for(let K=0;K<a;K++){let B=l[K*3],U=l[K*3+1],q=l[K*3+2];B<b&&(b=B),B>R&&(R=B),U<S&&(S=U),U>z&&(z=U),q<T&&(T=q),q>I&&(I=q)}if(a&&isFinite(b)){let K=(b+R)/2,B=(S+z)/2,U=(T+I)/2,q=0;for(let V=0;V<a;V++){let Q=l[V*3]-K,X=l[V*3+1]-B,me=l[V*3+2]-U,Fe=Q*Q+X*X+me*me;Fe>q&&(q=Fe)}_s={cx:K,cy:B,cz:U,ex:Math.max(.05,(R-b)/2),ey:Math.max(.05,(z-S)/2),ez:Math.max(.05,(I-T)/2),r:Math.max(.05,Math.sqrt(q))}}}le&&le.touch()}let tu=0,nu=!0;async function Ja(l){var g;let p=++tu;try{let w,_=n.fill==="volume",b=n.forms&&n.forms.length?n.forms:[{type:n.source,svgText:n.svgText,svgKey:n.svgKey,shapeMode:n.shapeMode,op:"union",t:null,frame:n.svgFrame||null}],S=[];for(let R of b){let z=null;if(R.type==="svg"&&(z=await wg(R.svgText||R_,R.shapeMode||"all",R.svgKey||"logo"),p!==tu))return;S.push(Eg(R,z))}jr=S,Kc=((g=n.smooth)!=null?g:.15)*.8,Uc=b.map((R,z)=>({f:R,F:S[z]})),il="",hd();let T=l==="drag";if(jr.length===1&&_g(b[0].t)){let R=jr[0];w=R.type==="svg"?bd(R.A,_,n.extrude,n.relief||0):R.type==="cube"?gd(_):R.type==="torus"?vd(_):md(_),eu.fill(0)}else if(w=Tg(_,T),!w)throw new Error("Die Formen ergeben zusammen nichts – Operation oder Lage ändern.");if(p!==tu||u)return;T||Lg(w),Pg(w,nu?"instant":T?"live":l),t.onBuilt&&setTimeout(t.onBuilt,40),nu&&(nu=!1,n.intro&&!s&&!t.noIntro&&(iu=Ut*1e3-1150))}catch(w){console.warn("Phasik:",w),t.onError&&t.onError(w)}}let iu=-1e9;function Dg(l){if(s)return 0;let p=(l-iu)/1e3;if(p<0)return 0;if(p<.8)return kf(p/.8);if(p<1.15)return 1;let g=n.introStyle&&n.introStyle!=="cloud"?2.4:1.5;return p<1.15+g?1-kf((p-1.15)/g):0}n.intro&&!s&&(f.uExplode.value=1);let sn=0,en=0,Kr=1,al=1,Wn=null,ci={z:6.2,zoom:1,panX:0,panY:0};function ol(){!sn||!en||(v.position.z=ci.z,v.zoom=ci.zoom,v.setViewOffset(sn,en,-ci.panX,-ci.panY,sn,en),v.updateProjectionMatrix(),f.uCamZ.value=ci.z,f.uScale.value=en*Kr/(2*Math.tan(m*Math.PI/180/2))*ci.zoom)}function ll(){if(Wn)return;let l=r.clientWidth,p=r.clientHeight;if(!l||!p||l===sn&&p===en)return;sn=l,en=p;let g=Math.max(.6,Math.min(window.devicePixelRatio||1,c)*al);d.setPixelRatio(g),d.setSize(l,p,!1),v.aspect=l/p,Kr=g;{let _=new be;d.getDrawingBufferSize(_),le.U.uRes.value.copy(_),le.U.uDpr.value=g}let w=t.onResize&&t.onResize(l,p);w&&Object.assign(ci,w),ol(),de(),t.onLayout&&t.onLayout(),kd(l,p)}let Dd=new C(1,0,0),zg=new C(0,1,0),ws=new Sn().setFromAxisAngle(Dd,.12),or=ws.clone(),Zi=new C,cl=new Sn,ul=new C,zd=new Sn,Fd=new qr;function ru(l,p,g,w){w&&(ul.set(l,p,g).normalize(),cl.setFromAxisAngle(ul,w),or.premultiply(cl))}let Ki=0,Ms=1,su=-1e9,au=60,Ut=0,dn=!1,Id=0;if(t.state){let l=t.state;Ut=l.T||0,l.body&&or.copy(l.body),l.omega&&Zi.copy(l.omega),l.idle!==void 0&&(Ki=l.idle),l.wobbleAmt!==void 0&&(Ms=l.wobbleAmt)}function Fg(){return{T:Ut,body:or.clone(),omega:Zi.clone(),idle:Ki,wobbleAmt:Ms}}function Ig(){return{body:or.clone(),home:ws.clone(),idle:Ki,wobbleAmt:Ms,paused:dn,stamps:JSON.parse(JSON.stringify(Jt))}}function kg(l){l&&(mu(),Ci=null,Mr=null,wi=null,ur=null,dn!==l.paused&&Su(l.paused),or.copy(l.body),ws.copy(l.home),Zi.set(0,0,0),Ki=l.idle,Ms=l.wobbleAmt,su=-1e9,Jt.length=0,l.stamps.forEach(p=>Jt.push(p)),yi&&(clearTimeout(yi),yi=0),$e.items=[],$e.active=!1,$e.amt=0,f.uGlitch.value=0,es(),so())}let yr=document.createElement("canvas");yr.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;",r.appendChild(yr);let N=yr.getContext("2d"),Ka=1,js=1;function kd(l,p){js=Math.min(window.devicePixelRatio||1,2),yr.width=Math.round(l*js),yr.height=Math.round(p*js),$e.cleared=!1}let $e={active:!1,amt:0,fx:0,fy:0,items:[],lastSwap:0,cleared:!0,serial:1e3+Math.floor(Math.random()*9e3)},yi=0,gn=new C,St={x:0,y:0,z:0},$i=[0,0,0],Hi=[0,0,0];function Hg(l){let p=f.uDfN.value;if(!p)return l;let g=f.uTime.value,w=f.uHullR.value;$i[0]=l.x,$i[1]=l.y,$i[2]=l.z;for(let _=0;_<p;_++){let b=f.uDfA.value[_],S=b.x,T=b.y,R=b.z,z=b.w,I=f.uDfB.value[_].x;if(S>4.5){let V=[$i[0]*z+g*I*.35,$i[1]*z+g*I*.27,$i[2]*z-g*I*.31];for(let Q=0;Q<3;Q++){let X=V[(Q+1)%3],me=V[(Q+2)%3];$i[Q]+=(Math.sin(X*1.7+1.3)*Math.cos(me*2.3-.4)+.5*Math.sin(V[Q]*3.1+X*1.3))*T*.22}continue}let K=R<.5?[0,1,2]:R<1.5?[1,0,2]:[2,1,0];for(let V=0;V<3;V++)Hi[V]=$i[K[V]];let B=Math.max(.05,R<.5?w.x:R<1.5?w.y:w.z),U=Hi[0]/B,q=I>0?Math.sin(g*I):1;if(S<1.5){let V=T*Math.PI*U*q,Q=Math.cos(V),X=Math.sin(V),me=Hi[1],Fe=Hi[2];Hi[1]=Q*me-X*Fe,Hi[2]=X*me+Q*Fe}else if(S<2.5){let V=T*1.5/B*q;if(Math.abs(V)>1e-4){let Q=1/V,X=Hi[0]*V,me=Q-Hi[1];Hi[0]=me*Math.sin(X),Hi[1]=Q-me*Math.cos(X)}}else if(S<3.5){let V=Math.max(.05,1+T*U*q);Hi[1]*=V,Hi[2]*=V}else Hi[1]+=T*.3*B*Math.sin(U*z*Math.PI+g*I);for(let V=0;V<3;V++)$i[K[V]]=Hi[V]}return l.set($i[0],$i[1],$i[2])}function $r(l,p){return Hg(gn.set(ae[l*3],ae[l*3+1],ae[l*3+2])).applyMatrix4(x.matrixWorld).project(v),p.x=(gn.x*.5+.5)*sn,p.y=(-gn.y*.5+.5)*en,p.z=gn.z,p}function Bg(){let l=String(n.hudWords||"").split(",").map(p=>p.trim()).filter(Boolean);return l.length?l:["SIGNAL"]}function Ng(){let l=Math.random();if(l<.45){let p=Bg();return p[Math.floor(Math.random()*p.length)]}return l<.75?"#"+$e.serial++:"["+Math.floor(Math.random()*900+100)+","+Math.floor(Math.random()*900+100)+"]"}function Js(l,p){let g=Math.min(sn,en)*.28,w=[],_=[];for(let b=0;b<700&&w.length<l;b++){let S=Math.floor(Math.random()*a);if($r(S,St),St.z>1||!(St.x>8&&St.x<sn-8&&St.y>8&&St.y<en-8))continue;let T=Math.hypot(St.x-$e.fx,St.y-$e.fy);T<g?w.push(S):_.push([T,S])}if(!w.length&&_.length){_.sort((S,T)=>S[0]-T[0]);let b=_.slice(0,l*3);for(let S=b.length-1;S>0;S--){let T=Math.floor(Math.random()*(S+1)),R=b[S];b[S]=b[T],b[T]=R}b.slice(0,l).forEach(([,S])=>w.push(S))}return w.map(b=>({i:b,born:p+Math.random()*.12,die:-1,size:10+Math.random()*34,label:Ng(),v:Math.random()}))}function Hd(){yi=0,$e.active=!0,x.updateMatrixWorld(),$e.items=$e.items.concat(Js(Math.max(2,Math.round(n.hudCount)),av()))}function ou(){yi&&(clearTimeout(yi),yi=0),$e.active=!1}function hl(l,p,g){N.beginPath(),N.moveTo(l-g,p),N.lineTo(l-g*.4,p),N.moveTo(l+g*.4,p),N.lineTo(l+g,p),N.moveTo(l,p-g),N.lineTo(l,p-g*.4),N.moveTo(l,p+g*.4),N.lineTo(l,p+g),N.stroke()}function Bd(l,p,g){let w=g/2,_=g*.28;N.beginPath(),[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([b,S])=>{N.moveTo(l+b*w,p+S*(w-_)),N.lineTo(l+b*w,p+S*w),N.lineTo(l+b*(w-_),p+S*w)}),N.stroke()}function Nd(l,p,g,w,_){if(!(n.hudFill>0))return;let b=N.globalAlpha,S=N.globalCompositeOperation;if(n.hudFillGrad&&g!==void 0&&N.createLinearGradient){let T=N.createLinearGradient(g,w-_/2,g,w+_/2),R=n.hudFillCol2||l.slice(0,7)+"00";T.addColorStop(0,l),T.addColorStop(1,R),N.fillStyle=T}else N.fillStyle=l;n.hudFillBlend&&n.hudFillBlend!=="normal"&&(N.globalCompositeOperation=n.hudFillBlend==="plus-lighter"?"lighter":n.hudFillBlend),N.globalAlpha=p*n.hudFill,N.fill(),N.globalAlpha=b,N.globalCompositeOperation=S||"source-over"}function Ks(l,p,g,w){let _=g/2;if(N.beginPath(),w==="circle")N.arc(l,p,_,0,Math.PI*2);else if(w==="hexagon"||w==="diamond"){let b=w==="hexagon"?6:4,S=w==="hexagon"?Math.PI/6:0;for(let T=0;T<=b;T++){let R=S+T/b*Math.PI*2;T?N.lineTo(l+Math.cos(R)*_,p+Math.sin(R)*_):N.moveTo(l+Math.cos(R)*_,p+Math.sin(R)*_)}}else N.rect(l-_,p-_,g,g)}function Gd(l){return n.hudFrame!=="mix"?n.hudFrame:["square","circle","hexagon","diamond"][Math.floor(l.v*997)%4]}function Gg(l,p,g){let w=Math.floor(g*100)%4,_=3*Ka;w===0?N.fillRect(l-_,p-_,_*2,_*2):w===1?(N.beginPath(),N.arc(l,p,_,0,Math.PI*2),N.fill()):w===2?(N.beginPath(),N.moveTo(l,p-_-1),N.lineTo(l+_+1,p),N.lineTo(l,p+_+1),N.lineTo(l-_-1,p),N.closePath(),N.fill()):(N.beginPath(),N.moveTo(l-_,p-_),N.lineTo(l+_,p+_),N.moveTo(l+_,p-_),N.lineTo(l-_,p+_),N.stroke())}let $a=null,Od="";function Og(l){let p=(n.hudMarkSvg||"").length+"|"+(n.hudMarkSvg||"").slice(0,200)+"|"+l;if(p===Od)return $a&&$a.ready?$a.cv:null;Od=p,$a={ready:!1,cv:document.createElement("canvas")};let g=new Image,w=$a;return g.onload=()=>{let _=w.cv;_.width=_.height=96;let b=_.getContext("2d"),S=Math.min(96/(g.width||96),96/(g.height||96)),T=(g.width||96)*S,R=(g.height||96)*S;b.drawImage(g,(96-T)/2,(96-R)/2,T,R),b.globalCompositeOperation="source-in",b.fillStyle=l,b.fillRect(0,0,96,96),w.ready=!0},g.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(n.hudMarkSvg||""),null}function Ud(l,p,g,w){var T;let _=n.hudMark||"auto",b=3*Ka*((T=n.hudMarkSize)!=null?T:1);if(_==="auto"){let R=b/(3*Ka);if(Math.abs(R-1)<.01)return Gg(l,p,g)}let S=_==="auto"?["sq","dot","dia","x"][Math.floor(g*100)%4]:_;if(N.beginPath(),S==="sq")N.fillRect(l-b,p-b,b*2,b*2);else if(S==="dot")N.arc(l,p,b,0,Math.PI*2),N.fill();else if(S==="dia")N.moveTo(l,p-b-1),N.lineTo(l+b+1,p),N.lineTo(l,p+b+1),N.lineTo(l-b-1,p),N.closePath(),N.fill();else if(S==="x")N.moveTo(l-b,p-b),N.lineTo(l+b,p+b),N.moveTo(l+b,p-b),N.lineTo(l-b,p+b),N.stroke();else if(S==="cross"){let R=b*1.3;N.moveTo(l-R,p),N.lineTo(l+R,p),N.moveTo(l,p-R),N.lineTo(l,p+R),N.stroke()}else if(S==="tri")N.moveTo(l,p-b*1.2),N.lineTo(l+b*1.1,p+b*.8),N.lineTo(l-b*1.1,p+b*.8),N.closePath(),N.fill();else if(S==="hatch"){let R=b*1.4;N.rect(l-R,p-R,R*2,R*2),N.moveTo(l-R,p),N.lineTo(l,p-R),N.moveTo(l-R,p+R),N.lineTo(l+R,p-R),N.moveTo(l,p+R),N.lineTo(l+R,p),N.stroke()}else if(S==="svg"){let R=Og(w);if(R&&N.drawImage){let z=b*2.6;N.drawImage(R,l-z/2,p-z/2,z,z)}}}let Vd=new Map;function Ug(l){let p=(n.hudHeroImgs||[])[l];if(!p)return null;let g=Vd.get(p);if(!g){let w=new Image;g={im:w,ok:!1},w.onload=()=>g.ok=!0,w.src=p,Vd.set(p,g)}return g.ok?g.im:null}let bs=l=>!!n.hudHero&&l.hero!==void 0&&l.hero<(n.hudHeroCount||0);function lu(l){if(!n.hudHero)return;let p=n.hudHeroCount||0,g=new Set(l.filter(w=>w.hero!==void 0&&w.hero<p&&w.die<0).map(w=>w.hero));for(let w of l){if(g.size>=p)break;if(!(w.hero!==void 0&&w.hero<p||w.die>=0)){for(let _=0;_<p;_++)if(!g.has(_)){w.hero=_,g.add(_);break}}}}let Wd=l=>bs(l)&&(n.hudHeroLabels||[])[l.hero]||l.label,qd=l=>bs(l)?n.hudHeroSize||120:l.size,Vg={square:.9,circle:.7,diamond:.68,hexagon:.84};function Xd(l,p,g,w,_){var Ze;let b=Ug(l.hero);if(!b||!N.drawImage)return;let S=b.naturalWidth||b.width,T=b.naturalHeight||b.height;if(!S||!T)return;let R=l.hero,z=(n.hudHeroFits||[])[R]||"fill",I=Math.max(.2,+((Ze=(n.hudHeroZooms||[])[R])!=null?Ze:1)||1),K=+((n.hudHeroXs||[])[R]||0),B=+((n.hudHeroYs||[])[R]||0),U=_||"square",q=z==="fit"?w*(Vg[U]||.9):w,V=(z==="fit"?Math.min(q/S,q/T):Math.max(q/S,q/T))*I,Q=S*V,X=T*V,me=p+K*w*.5,Fe=g+B*w*.5;N.clip&&(N.save(),Ks(p,g,w,U),N.clip()),N.drawImage(b,me-Q/2,Fe-X/2,Q,X),N.clip&&N.restore(),z==="fill"&&n.hudStyle!=="minimal"&&n.hudStyle!=="brackets"&&(Ks(p,g,w,U),N.stroke())}let Wg=()=>!!n.hudWire&&n.hudWire!=="off"&&(n.hudWireShow!=="scan"||$e.amt>.01),_s=null;function Yd(l,p,g,w,_,b){var Fe,Ze,at;if(!n.hudWire||n.hudWire==="off")return;let S=n.hudWireShow==="scan"&&b?$e.amt:1;if(S<.01)return;x.updateMatrixWorld();let T=f.uHullR.value,R=1+Math.max(0,(Fe=n.hudWireGap)!=null?Fe:.06),z=Math.max(1,Math.round(n.hudWireDiv||4)),I=x.matrixWorld,K=_s||{cx:0,cy:0,cz:0},B=new C(K.cx,K.cy,K.cz).applyMatrix4(I).project(p).z,U=_s||{cx:0,cy:0,cz:0,ex:T.x,ey:T.y,ez:T.z,r:Math.max(T.x,T.y,T.z)},q=(ye,se,ue)=>(gn.set(ye+U.cx,se+U.cy,ue+U.cz).applyMatrix4(I).project(p),[(gn.x*.5+.5)*g,(-gn.y*.5+.5)*w,gn.z]),V=[],Q=(ye,se,ue)=>{let ce=q(ye[0],ye[1],ye[2]);for(let re=1;re<=ue;re++){let _e=re/ue,We=q(ye[0]+(se[0]-ye[0])*_e,ye[1]+(se[1]-ye[1])*_e,ye[2]+(se[2]-ye[2])*_e);V.push([ce[0],ce[1],We[0],We[1],(ce[2]+We[2])/2>B]),ce=We}};if(n.hudWire==="box"){let ye=U.ex*R,se=U.ey*R,ue=U.ez*R;for(let ce=0;ce<=z;ce++){let re=-1+2*ce/z;for(let _e of[-1,1])Q([re*ye,-se,_e*ue],[re*ye,se,_e*ue],2),Q([-ye,re*se,_e*ue],[ye,re*se,_e*ue],2),Q([_e*ye,-se,re*ue],[_e*ye,se,re*ue],2),Q([_e*ye,re*se,-ue],[_e*ye,re*se,ue],2),Q([-ye,_e*se,re*ue],[ye,_e*se,re*ue],2),Q([re*ye,_e*se,-ue],[re*ye,_e*se,ue],2)}}else{let ye=U.r*R,se=40;for(let ue=1;ue<z*2;ue++){let ce=-Math.PI/2+ue*Math.PI/(z*2),re=Math.sin(ce)*ye,_e=Math.cos(ce)*ye,We=q(_e,re,0);for(let rt=1;rt<=se;rt++){let pe=rt/se*Math.PI*2,qe=q(Math.cos(pe)*_e,re,Math.sin(pe)*_e);V.push([We[0],We[1],qe[0],qe[1],(We[2]+qe[2])/2>B]),We=qe}}for(let ue=0;ue<z*2;ue++){let ce=ue*Math.PI/(z*2),re=q(0,-ye,0);for(let _e=1;_e<=se;_e++){let We=-Math.PI/2+_e/se*Math.PI*2,rt=q(Math.cos(We)*Math.cos(ce)*ye,Math.sin(We)*ye,Math.cos(We)*Math.sin(ce)*ye);V.push([re[0],re[1],rt[0],rt[1],(re[2]+rt[2])/2>B]),re=rt}}}let X=((Ze=n.hudWireA)!=null?Ze:.6)*S,me=n.hudWireCol||n.hudColFrame||n.hudColor;l.strokeStyle=me,l.lineWidth=((at=n.hudWireW)!=null?at:1)*_;for(let ye of[!0,!1]){l.globalAlpha=ye?X*.3:X,l.beginPath();for(let se of V)se[4]===ye&&(l.moveTo(se[0],se[1]),l.lineTo(se[2],se[3]));l.stroke()}l.globalAlpha=1}function Zd(l,p,g,w,_){var T;if((n.hudMark||"auto")==="off"||w.v<1-((T=n.hudMarkShare)!=null?T:.3))return;let S=n.hudMarkWhere||"corner";S!=="center"&&Ud(l-g/2,p-g/2,w.v,_),S!=="corner"&&Ud(l,p,w.v,_)}function qg(l,p){var z;$e.amt+=(($e.active?1:0)-$e.amt)*(1-Math.exp(-p*($e.active?9:5)));let g=Math.max(2,Math.round(n.hudCount));if($e.active){let I=$e.items.filter(K=>K.die<0);I.length<g&&$e.items.push(...Js(g-I.length,l)),l-$e.lastSwap>.28&&I.length&&($e.lastSwap=l,(I.find(K=>!bs(K))||I[0]).die=l,$e.items.push(...Js(1,l)))}else $e.items.forEach(I=>{I.die<0&&(I.die=l+Math.random()*.25)});if($e.items=$e.items.filter(I=>I.die<0||l-I.die<.45),lu($e.items),N.setTransform(js,0,0,js,0,0),!$e.items.length&&$e.amt<.01&&!xp()&&!(Mu()&&Jt.length)&&!Wg()){$e.cleared||(N.clearRect(0,0,sn,en),$e.cleared=!0);return}$e.cleared=!1,N.clearRect(0,0,sn,en),Yd(N,v,sn,en,1,!0);let w=n.hudColFrame||n.hudColor,_=n.hudColLine||n.hudColor,b=n.hudColText||n.hudAccent,S=n.hudColMark||n.hudAccent,T=n.hudTextSize;N.lineWidth=n.hudStroke,N.font=T+"px "+n.hudFont,N.textBaseline="alphabetic",x.updateMatrixWorld();let R=[];for(let I of $e.items){if(l<I.born)continue;$r(I.i,St);let K=Math.min(1,(l-I.born)/.18),B=1;if(!(K<1&&Math.random()<.45)){if(I.die>=0&&l>I.die){if(B=1-Math.min(1,(l-I.die)/.4),Math.random()<.35)continue;K*=B}R.push({x:St.x,y:St.y,a:K,k:B,it:I})}}N.strokeStyle=_,N.lineWidth=(z=n.hudLineW)!=null?z:n.hudStroke,N.globalAlpha=.45*$e.amt,N.beginPath(),R.forEach((I,K)=>K?N.lineTo(I.x,I.y):N.moveTo(I.x,I.y)),N.stroke(),$e.amt>.02&&(N.globalAlpha=.3*$e.amt,N.beginPath(),R.slice(-3).forEach(I=>{N.moveTo($e.fx,$e.fy),N.lineTo(I.x,I.y)}),N.stroke()),N.lineWidth=n.hudStroke;for(let I of R){let K=I.it,B=qd(K)*(.6+.4*I.k),U=I.x,q=I.y;N.globalAlpha=I.a,N.strokeStyle=w;let V=Gd(K);n.hudStyle==="minimal"?hl(U,q,5):n.hudStyle==="brackets"?V==="square"?Bd(U,q,B):(N.setLineDash([B*.22,B*.32]),Ks(U,q,B,V),N.stroke(),N.setLineDash([])):(Ks(U,q,B,V),Nd(w,I.a,U,q,B),N.stroke()),bs(K)&&Xd(K,U,q,B,V),(n.hudStyle!=="minimal"||K.v<.35||bs(K))&&(N.fillStyle=b,N.fillText(Wd(K),U+B/2+4,q-B/2+T),n.hudStyle==="tech"&&K.v>.5&&(N.fillStyle=b,N.globalAlpha=I.a*.6,N.fillText((U/sn).toFixed(3)+" / "+(q/en).toFixed(3),U+B/2+4,q-B/2+T*2.2))),N.globalAlpha=I.a,N.fillStyle=S,N.strokeStyle=S,Zd(U,q,B,K,S)}if($e.amt>.02){let I=16+10*(1-$e.amt);N.globalAlpha=$e.amt,N.strokeStyle=S,N.beginPath(),N.arc($e.fx,$e.fy,I,0,Math.PI*2),N.stroke(),hl($e.fx,$e.fy,I+8),N.fillStyle=b,N.fillText("SCAN "+Math.floor($e.amt*100)+"%",$e.fx+I+10,$e.fy-I)}Ap(N,v,sn,en,1),N.globalAlpha=1,yv()}let jd=new ResizeObserver(ll);jd.observe(r),ll();let $s=new Dc,Qs=new be,Xg=new Ui(new C(0,0,1),0),fl=new st,cu=new C;function dl(l,p,g){let w=h.getBoundingClientRect();Qs.set((l-w.left)/w.width*2-1,-((p-w.top)/w.height)*2+1),$s.setFromCamera(Qs,v),x.updateMatrixWorld(),fl.copy(x.matrixWorld).invert(),$s.ray.clone().applyMatrix4(fl).intersectPlane(Xg,cu)&&f.uTouch.value.set(cu.x,cu.y),f.uGlitch.value=Math.max(f.uGlitch.value,g)}let Qi=!1,pl=0,ml=0,Qa=0,eo=0,to=0,uu=0,hu=0;function Jd(l){let p=h.getBoundingClientRect();$e.fx=l.clientX-p.left,$e.fy=l.clientY-p.top}let Be={tool:"rotate",radius:.7,hard:.4,grab:null,pinch:null,dents:[],k:0,kv:0,kT:0,frozen:!1},Kd=6,Yg=l=>({c:l,D:new C,V:new C,T:new C,frozen:!1}),$d=new Sn,gl=new C,wr=new C;function fu(l){return $d.copy(x.quaternion).invert(),l.applyQuaternion($d)}function ea(l,p,g){x.updateMatrixWorld();let w=[],_=1e9;for(let T=0;T<3e3;T++){let R=Math.floor(Math.random()*a);if($r(R,St),St.z>1)continue;let z=Math.hypot(St.x-l,St.y-p);z>g||(w.push([z,St.z,R]),z<_&&(_=z))}if(!w.length)return null;let b=null;for(let T of w)T[0]<_+16&&(!b||T[1]<b[1])&&(b=T);let S=b[2];return new C(ae[S*3],ae[S*3+1],ae[S*3+2])}let vl=null,er=[],ta=null,Qd=0,ep=0;function tp(l,p){let g=h.getBoundingClientRect(),w=yl(l-g.left,p-g.top);if(!w)return;let _=f.uEmbR.value,b=er.find(T=>Math.hypot(T.x-w[0],T.y-w[1],T.z-w[2])<_*.35);if(b){ta=b,b.w=Math.max(b.w,.7);return}if(er.length>=8){let T=0;er.forEach((R,z)=>{R.w<er[T].w&&(T=z)}),er.splice(T,1)}let S={x:w[0],y:w[1],z:w[2],w:.75};er.push(S),ta=S}let xl=[],np=0;function ip(l,p){let g=h.getBoundingClientRect(),w=yl(l-g.left,p-g.top);if(!w)return;for(xl.push([w[0],w[1],w[2],Ut]);xl.length>4;)xl.shift();np=performance.now();let _=f.uWave.value;for(let b=0;b<4;b++){let S=xl[b];S?_[b].set(S[0],S[1],S[2],S[3]):_[b].set(0,0,0,-1e3)}}function rp(l,p){let g=h.getBoundingClientRect(),w=yl(l-g.left,p-g.top);w&&(xe.strike(w),Qd=performance.now())}function Zg(){var _,b;let l=performance.now(),p=Math.min(.1,(l-(ep||l))/1e3);ep=l;let g=.4+4.6*((_=n.touchEmberHold)!=null?_:.5);if(f.uEmbR.value=.1+.6*((b=n.touchEmberR)!=null?b:.5),n.touchEmberCol){let S=ii(n.touchEmberCol);f.uEmbCol.value.setRGB(S.r,S.g,S.b),f.uEmbTint.value=1}else f.uEmbTint.value=0;for(let S=er.length-1;S>=0;S--){let T=er[S];T===ta?T.w=Math.min(1.3,T.w+p*1.4):T.w*=Math.exp(-p/g),T.w<.01&&(er.splice(S,1),T===ta&&(ta=null))}let w=f.uEmb.value;for(let S=0;S<8;S++){let T=er[S];T?w[S].set(T.x,T.y,T.z,T.w):w[S].set(0,0,0,0)}return er.length>0}let sp=l=>Math.round(l*1e3)/1e3;function yl(l,p){x.updateMatrixWorld();let g=null;for(let _=0;_<4e3;_++){let b=Math.floor(Math.random()*a);if($r(b,St),St.z>1)continue;let S=Math.hypot(St.x-l,St.y-p);S>40||(!g||S+St.z*60<g[0])&&(g=[S+St.z*60,b])}if(!g)return null;let w=g[1];return[ae[w*3],ae[w*3+1],ae[w*3+2],Te[w*3],Te[w*3+1],Te[w*3+2]].map(sp)}function jg(l){let p=[];for(let g=0;g<l;g++){let w=Math.floor(Math.random()*a);p.push([ae[w*3],ae[w*3+1],ae[w*3+2],Te[w*3],Te[w*3+1],Te[w*3+2]].map(sp))}return p}function Jg(l,p){let g=ea(l,p,70);if(!g)return!1;x.updateMatrixWorld();let w=g.clone().applyMatrix4(x.matrixWorld),_=w.clone().project(v);if(Be.dents.length>=Kd){let S=0;Be.dents.forEach((T,R)=>{T.D.lengthSq()<Be.dents[S].D.lengthSq()&&(S=R)}),Be.dents.splice(S,1)}let b=Yg(g);return Be.dents.push(b),Be.grab={c:g,w0:w,n0:_,fx:l,fy:p,dent:b},!0}function Kg(l,p){let g=Be.grab;g&&(gl.set(g.n0.x+(l-g.fx)*2/sn,g.n0.y-(p-g.fy)*2/en,g.n0.z).unproject(v),wr.copy(gl).sub(g.w0),fu(wr),wr.length()>1.6&&wr.setLength(1.6),g.dent.T.copy(wr))}function $g(){Be.grab&&((dn||Be.keep>=.99)&&(Be.grab.dent.frozen=!0),Be.grab=null)}function ap(l,p,g,w){let _=g===void 0,b=h.getBoundingClientRect(),S=(_?l:(l+g)/2)-b.left,T=(_?p:(p+w)/2)-b.top,R=ea(S,T,120);if(!R)return!1;x.updateMatrixWorld();let z=_?R.lengthSq()>1e-4?R.clone().normalize():new C(0,0,1):fu(new C(g-l,-(w-p),0).normalize());return Be.pinch={d0:g===void 0?1:Math.hypot(g-l,w-p)},f.uPinchC.value.copy(R),f.uPinchA.value.copy(z),Be.k=0,Be.kv=0,Be.kT=0,Be.frozen=!1,!0}function Qg(l,p,g,w){Be.pinch&&(Be.kT=Math.max(-.7,Math.min(1.6,Math.hypot(g-l,w-p)/Math.max(20,Be.pinch.d0)-1)))}function ev(l,p,g){!Be.pinch&&!ap(l,p)||(Be.kT=Math.max(-.7,Math.min(1.6,Be.kT-g*.01)),clearTimeout(Be.wt),Be.wt=setTimeout(op,260))}function op(){Be.pinch&&(Be.pinch=null,(dn||Be.keep>=.99)&&(Be.frozen=!0))}function tv(l){let p=Math.pow(1-Math.min(.99,Be.keep||0),2.2),g=(30+260*Be.hard)*p,w=2*Math.sqrt(g)*(.12+.55*Be.hard)*(1+(Be.keep||0)*1.5),_=Be.grab&&Be.grab.dent;for(let b of Be.dents)b===_?(b.D.lerp(b.T,1-Math.exp(-l*22)),b.V.set(0,0,0)):b.frozen||(b.V.x+=(-b.D.x*g-b.V.x*w)*l,b.V.y+=(-b.D.y*g-b.V.y*w)*l,b.V.z+=(-b.D.z*g-b.V.z*w)*l,b.D.addScaledVector(b.V,l));Be.dents=Be.dents.filter(b=>b===_||b.frozen||b.D.lengthSq()>1e-8||b.V.lengthSq()>1e-8);for(let b=0;b<Kd;b++){let S=Be.dents[b];S?(f.uDefC.value[b].copy(S.c),f.uDefD.value[b].copy(S.D)):f.uDefD.value[b].set(0,0,0)}Be.pinch?(Be.k+=(Be.kT-Be.k)*(1-Math.exp(-l*22)),Be.kv=0):Be.frozen||(Be.kv+=(-Be.k*g-Be.kv*w)*l,Be.k+=Be.kv*l,Be.kT=0),f.uPinchK.value=Be.k,f.uDefR.value=Be.radius,f.uDefOn.value=Be.dents.length||Math.abs(Be.k)>1e-4||Be.grab||Be.pinch?1:0}let Li=null;function nv(l,p,g){let w=_u(l,p),_=w.d<60?Qc[w.i]:-1;if(t.onArrange&&t.onArrange("pick",_),_<0)return!1;x.updateMatrixWorld();let b=new C(ae[w.i*3],ae[w.i*3+1],ae[w.i*3+2]).applyMatrix4(x.matrixWorld);return Li={fi:_,fx:l,fy:p,w0:b,n0:b.clone().project(v),rot:g},!0}function iv(l,p){if(Li){if(Li.rot){t.onArrange&&t.onArrange("rotate",Li.fi,(l-Li.fx)*.6);return}gl.set(Li.n0.x+(l-Li.fx)*2/sn,Li.n0.y-(p-Li.fy)*2/en,Li.n0.z).unproject(v),wr.copy(gl).sub(Li.w0),fu(wr),t.onArrange&&t.onArrange("move",Li.fi,{x:wr.x,y:wr.y,z:wr.z})}}function rv(l){let p=1e9,g=1e9,w=-1e9,_=-1e9,b=0;x.updateMatrixWorld();for(let B=0;B<a;B+=7)Qc[B]===l&&($r(B,St),!(St.z>1)&&(b++,St.x<p&&(p=St.x),St.x>w&&(w=St.x),St.y<g&&(g=St.y),St.y>_&&(_=St.y)));if(b>3)return{x0:p,y0:g,x1:w,y1:_};let S=jr[l];if(!S)return null;if(!S._lb)if(S.type==="svg"){let B=Sd(S,!1),U=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let q=0;q<B.length;q+=3)for(let V=0;V<3;V++)U[V]=Math.min(U[V],B[q+V]),U[V+3]=Math.max(U[V+3],B[q+V]);S._lb=U}else{let B=S.type==="cube"?.82:S.type==="torus"?1.14:1.05;S._lb=[-B,-B,-B,B,B,B]}let T=S._lb,R=S.R,z=S.s*S.kx,I=S.s*S.ky,K=S.s*S.kz;for(let B=0;B<8;B++){let U=(B&1?T[3]:T[0])*z,q=(B&2?T[4]:T[1])*I,V=(B&4?T[5]:T[2])*K;if(gn.set(R[0]*U+R[3]*q+R[6]*V+S.px,R[1]*U+R[4]*q+R[7]*V+S.py,R[2]*U+R[5]*q+R[8]*V+S.pz).applyMatrix4(x.matrixWorld).project(v),gn.z>1)continue;let Q=(gn.x*.5+.5)*sn,X=(-gn.y*.5+.5)*en;Q<p&&(p=Q),Q>w&&(w=Q),X<g&&(g=X),X>_&&(_=X)}return w>p?{x0:p,y0:g,x1:w,y1:_,inner:!0}:null}let na=[],no=[];function sv(){if(!a)return null;x.updateMatrixWorld(),na.length=0,no.length=0;let l=Math.max(1,Math.floor(a/700));for(let g=0;g<a;g+=l)$r(g,St),!(St.z>1||!isFinite(St.x))&&(na.push(St.x),no.push(St.y));if(na.length<12)return null;na.sort((g,w)=>g-w),no.sort((g,w)=>g-w);let p=(g,w)=>g[Math.min(g.length-1,Math.max(0,Math.round(w*(g.length-1))))];return{x0:p(na,.03),x1:p(na,.97),y0:p(no,.03),y1:p(no,.985)}}let du=l=>{if(vl&&!l.altKey&&(l.button===0||l.button===void 0)){let p=h.getBoundingClientRect(),g=yl(l.clientX-p.left,l.clientY-p.top);g&&vl(g);return}if(Be.tool==="paint"&&!l.altKey&&l.button===0){j0(l);return}if(Be.tool==="arrange"&&!l.altKey){let p=h.getBoundingClientRect();if(nv(l.clientX-p.left,l.clientY-p.top,l.shiftKey))try{h.setPointerCapture(l.pointerId)}catch{}return}if(Be.tool==="shape"&&!l.altKey){let p=h.getBoundingClientRect();if(Jg(l.clientX-p.left,l.clientY-p.top))try{h.setPointerCapture(l.pointerId)}catch{}return}if(dn&&!l.altKey&&!cr){let p=h.getBoundingClientRect(),g=Ep(l.clientX-p.left,l.clientY-p.top);if(g){Sp(g);return}let w=bu(l.clientX-p.left,l.clientY-p.top);if(w){Ci={st:w,item:ao,x0:l.clientX,y0:l.clientY,moved:!1},clearTimeout(yu),yu=setTimeout(()=>{Ci&&!Ci.moved&&(wi=Ci.st,t.onStamp&&t.onStamp(Jt.length,"select"))},450);try{h.setPointerCapture(l.pointerId)}catch{}return}}if(dn&&l.altKey&&!cr){let p=h.getBoundingClientRect();if(Mr=Mv(l.clientX-p.left,l.clientY-p.top),Mr)try{h.setPointerCapture(l.pointerId)}catch{}return}if(n.interactive){Qi=!0,Ki=0;try{h.setPointerCapture(l.pointerId)}catch{}pl=uu=l.clientX,ml=hu=l.clientY,Qa=performance.now(),eo=to=0,Zi.set(0,0,0),Jd(l),Id=performance.now(),oo=dn&&!cr,Mp=l.pointerType==="mouse"?8:14,n.furOn&&dl(l.clientX,l.clientY,0),!(dn||cr)&&((n.touchEffect==="both"||n.touchEffect==="glitch")&&dl(l.clientX,l.clientY,1),n.touchEmber&&tp(l.clientX,l.clientY),n.touchBolt&&rp(l.clientX,l.clientY),n.touchStorm&&ip(l.clientX,l.clientY),(n.touchEffect==="both"||n.touchEffect==="scan")&&(l.pointerType==="mouse"?Hd():yi=setTimeout(Hd,150)))}},pu=l=>{if(qt){J0(l);return}if(Li){let b=h.getBoundingClientRect();iv(l.clientX-b.left,l.clientY-b.top);return}if(Be.grab){let b=h.getBoundingClientRect();Kg(l.clientX-b.left,l.clientY-b.top);return}if(Ci){(Ci.moved||Math.hypot(l.clientX-Ci.x0,l.clientY-Ci.y0)>4)&&(Ci.moved=!0,Tp(Ci.st,l.clientX,l.clientY,!1,Ci));return}if(Mr){let b=h.getBoundingClientRect();Mr.hud.anchor=co(l.clientX-b.left,l.clientY-b.top);return}if(dn&&!Qi&&!cr&&l.pointerType==="mouse"&&l.type!=="feed"){let b=h.getBoundingClientRect(),S=l.clientX-b.left,T=l.clientY-b.top;if(Ep(S,T))h.style.cursor="pointer";else{let R=bu(S,T);ur=R,h.style.cursor=R?ao?"grab":"move":""}}else!dn&&h.style.cursor&&(h.style.cursor="");if(!Qi)return;if(oo){if(Math.hypot(l.clientX-uu,l.clientY-hu)<Mp)return;oo=!1,pl=l.clientX,ml=l.clientY,Qa=performance.now()}Jd(l),yi&&Math.hypot(l.clientX-uu,l.clientY-hu)>10&&(clearTimeout(yi),yi=0);let p=performance.now(),g=l.clientX-pl,w=l.clientY-ml,_=Math.max(8,p-Qa)/1e3;ru(0,1,0,g*.007),ru(1,0,0,w*.007),to=to*.5+g*.007/_*.5,eo=eo*.5+w*.007/_*.5,n.furOn&&dl(l.clientX,l.clientY,0),!dn&&!cr&&(n.touchEffect==="both"||n.touchEffect==="glitch")&&dl(l.clientX,l.clientY,Math.min(1,Math.hypot(g,w)/(_*1e3)*.7)),!dn&&!cr&&(n.touchEmber&&tp(l.clientX,l.clientY),n.touchBolt&&p-Qd>150&&rp(l.clientX,l.clientY),n.touchStorm&&p-np>320&&ip(l.clientX,l.clientY)),pl=l.clientX,ml=l.clientY,Qa=p},io=l=>{if(ta=null,qt){Zf();return}if(Li){Li=null,t.onArrange&&t.onArrange("end");return}if(Be.grab){$g();return}if(Ci){let p=Ci;Ci=null,clearTimeout(yu),p.moved&&l&&l.type==="pointerup"?(Tp(p.st,l.clientX,l.clientY,!0,p),t.onStamp&&t.onStamp(Jt.length,"moved")):!p.moved&&l&&l.type==="pointerup"&&(wi=p.st,t.onStamp&&t.onStamp(Jt.length,"select"));return}if(Mr){let p=h.getBoundingClientRect(),g=l.clientX-p.left,w=l.clientY-p.top;Mr.hud.anchor=Math.hypot(g-Mr.x0,w-Mr.y0)<6?Eu(g,w):co(g,w),Mr=null,es();return}ou(),dn&&!cr&&Qi&&l&&l.type==="pointerup"&&oo&&performance.now()-Id<700&&bv(l.clientX,l.clientY),oo=!1,Qi&&(Qi=!1,Ki=0,performance.now()-Qa>180&&(eo=to=0),Zi.set(eo,to,0))};h.addEventListener("pointerdown",du),h.addEventListener("pointermove",pu),h.addEventListener("pointerup",io),h.addEventListener("pointercancel",io);let ia=!0,Qn=0,Es=!1,lp=0,cp=new IntersectionObserver(l=>{ia=!!t.alwaysVisible||l[0].isIntersecting,ia&&!Es&&!Qn&&(Qr=performance.now(),Qn=requestAnimationFrame(Ss))});cp.observe(r);let Qr=performance.now();function av(){return Ut}let wl=Math.PI*2,ro=l=>{let p=Wn&&Wn.loopL;return p?Math.round(l*p/wl)*wl/p:l},ov=l=>{let p=Wn&&Wn.loopL;if(!p)return l;let g=Math.round(l*p/wl);return g>=1?g*wl/p:l};function up(l){var S;dn||(Ut+=l);let p=Ut;f.uTime.value=p,f.uMorph.value=Pd(),f.uExplode.value=Dg(Ut*1e3),dn||(f.uGlitch.value*=Math.exp(-l*2));{let T=f.uGlitch.value>.02||f.uStamps.value.some(R=>R.z>0);et.forEach(R=>R.visible=T)}if(!Qi){Ki+=l;let T=Zi.length();T>1e-4&&(ul.copy(Zi).normalize(),cl.setFromAxisAngle(ul,T*l),or.premultiply(cl),Zi.multiplyScalar(Math.exp(-l*3/Math.max(.3,n.settle)))),n.spin>0&&!s&&!dn&&Be.tool!=="arrange"&&ru(0,1,0,ov(n.spin*1.2)*l*(n.spinDir||1)),Wn&&Wn.loopL||(performance.now()-su<1400?or.slerp(ws,1-Math.exp(-l*5)):!dn&&n.returnHome&&n.spin<=0&&Ki>n.homeDelay&&Be.tool!=="arrange"&&or.slerp(ws,1-Math.exp(-l*.8)))}Ms+=((Qi||Be.tool==="arrange"?0:1)-Ms)*(1-Math.exp(-l*1.5));let g=(s?0:n.drift)*Ms;Fd.set(Math.sin(p*ro(.29)+2)*.1*g,(Math.sin(p*ro(.37))*.3+Math.sin(p*ro(.23)+1)*.12)*g,Math.sin(p*ro(.19))*.04*g),zd.setFromEuler(Fd),x.quaternion.multiplyQuaternions(or,zd),x.position.y=Math.sin(p*ro(.5))*.05*g,x.updateMatrixWorld(),f.uInvModel.value.copy(x.matrixWorld).invert(),n.furOn&&le.tickLag(l,n,Qi||!!Be.grab),tv(l),td(),Bs[n.align]&&(f.uAxisAng.value=Ya(v));let w=.6+.39*Math.pow(Math.max(0,(S=n.trails)!=null?S:.55),.5);if(d.setRenderTarget(j),f.uPass.value=2,le.mesh.visible=!1,xe.tick(d.getDrawingBufferSize(Pt).y),xe.show(!1),Oe.visible=!n.growHidePts,(Zg()||er.length)&&(Ki=0),dn){d.setClearColor(0,0),d.clear();let T=gp(w);for(let R=T;R>=1;R--)f.uTime.value=Ut-R/60,f.uFade.value=Math.pow(w,R),d.render(y,v);f.uTime.value=Ut,f.uFade.value=1,d.render(y,v)}else te.uniforms.uDecay.value=Math.pow(w,l*60),te.uniforms.tPrev.value=O.texture,d.render(ie,Z),d.render(y,v);d.setRenderTarget(null),d.setClearColor(0,0),d.clear();let _=()=>{let T=Math.max(2,Math.round(sn*Kr/2)),R=Math.max(2,Math.round(en*Kr/2)),z=el(v,T,R,R/(2*Math.tan(m*Math.PI/360)*ci.z)*ci.zoom);d.setRenderTarget(null),_t.uniforms.tGlow.value=z.texture,d.render(Zn,Z)};ne.uniforms.tCur.value=j.texture,d.render(W,Z),f.uPass.value=1,le.mesh.visible=!!n.furOn,xe.show(!0),d.render(y,v),dg(v),Y(v),fd()&&_();let b=j;if(j=O,O=b,qg(p,l),lr){(lr.width!==h.width||lr.height!==h.height)&&(lr.width=h.width,lr.height=h.height);let T=lr.getContext("2d");T.clearRect(0,0,lr.width,lr.height),T.drawImage(h,0,0)}t.onFrame&&t.onFrame(p)}let lr=null;function Ss(l){if(Qn=0,u||Wn)return;let p=1e3/(window.__phIdle?30:60)-2;if(l-Qr<p){ia&&!Es&&!document.hidden&&(Qn=requestAnimationFrame(Ss));return}let g=Math.min(.05,(l-Qr)/1e3);Qr=l,au+=(1/Math.max(.004,g)-au)*.05,up(g),ia&&!Es&&!document.hidden&&(Qn=requestAnimationFrame(Ss))}let hp=()=>{!document.hidden&&ia&&!Es&&!Qn&&(Qr=performance.now(),Qn=requestAnimationFrame(Ss))};document.addEventListener("visibilitychange",hp);function lv(l){l=!!l,l!==Es&&(Es=l,l?(lp=performance.now(),Qn&&(cancelAnimationFrame(Qn),Qn=0)):(dn||(Ut+=(performance.now()-lp)/1e3),Qr=performance.now(),ia&&!document.hidden&&!Qn&&!u&&(Qn=requestAnimationFrame(Ss))))}let fp="",dp="";function cv(){var S,T;f.uGradOn.value=n.gradOn?1:0,f.uGradMode.value=(S={object:0,space:1,core:2,flank:3}[n.gradMode])!=null?S:0;let l=((T=n.gradAngle)!=null?T:0)*Math.PI/180;f.uGradDir.value.set(Math.sin(l),Math.cos(l),0),f.uSparkGradOn.value=n.sparkGradOn?1:0;let p=Array.isArray(n.sparkStops)&&n.sparkStops.length>=2?n.sparkStops:null,g=p?JSON.stringify(p):"";if(p&&g!==dp){dp=g;let R=A.image.data;for(let z=0;z<256;z++){let I=Hs(Hc(p,z/255));R[z*4]=I[0],R[z*4+1]=I[1],R[z*4+2]=I[2],R[z*4+3]=255}A.needsUpdate=!0}let w=Array.isArray(n.gradStops)&&n.gradStops.length>=2?n.gradStops:null,_=w?JSON.stringify(w):"";if(!w||_===fp)return;fp=_;let b=M.image.data;for(let R=0;R<256;R++){let z=Hs(Hc(w,R/255));b[R*4]=z[0],b[R*4+1]=z[1],b[R*4+2]=z[2],b[R*4+3]=255}M.needsUpdate=!0}function pp(){var Q,X,me,Fe,Ze,at,ye,se,ue,ce,re,_e,We,rt,pe,qe,Kt,wt,Fn,Pi,Mi,Ni,br,_r,ts,tr,Fr,sa,ns,Di,Ir,is,Ee,De,ot,Ue,ut;cv();let l=ii(n.particleColor),p=ii(n.glitchColorA),g=ii(n.glitchColorB),w=ii(n.background);f.uInk.value.setRGB(l.r,l.g,l.b),f.uGlA.value.setRGB(p.r,p.g,p.b),f.uGlB.value.setRGB(g.r,g.g,g.b),ne.uniforms.uBg.value.set(w.r,w.g,w.b,w.a),f.uSize.value=n.particleSize,f.uWind.value=s?0:n.wind,f.uGust.value=(Q=n.gust)!=null?Q:.4,f.uTurb.value=s?0:(X=n.turb)!=null?X:0,f.uTurbSize.value=(me=n.turbSize)!=null?me:.5,f.uCue.value=(Fe=n.depthCue)!=null?Fe:.7,f.uCore.value=(Ze=n.core)!=null?Ze:0,f.uFog.value=(at=n.fog)!=null?at:0;let _=ii(n.fogColor||"#E6E1D8");f.uFogCol.value.setRGB(_.r,_.g,_.b),f.uFlow.value=(ye=n.flow)!=null?ye:0,f.uWindShow.value=n.windShow===!1?0:1,f.uDust.value=n.dust||0,f.uDustR.value=(se=n.dustR)!=null?se:.5,f.uGlit.value=(ue=n.glitter)!=null?ue:.5,f.uGlintOn.value=n.glintOn&&n.glowOn?1:0,f.uGlintN.value=(ce=n.glintN)!=null?ce:.5,f.uGlintLen.value=(re=n.glintLen)!=null?re:.5;{f.uLiOn.value=n.lightOn?1:0,f.uLiHard.value=(_e=n.lightHard)!=null?_e:.35,f.uLiDepth.value=(We=n.lightDepth)!=null?We:.7,f.uLiDark.value=n.lightDark?1:0;let je=n.lightDir||[-.72,.42,.55];f.uLiDir.value.set(je[0],je[1],je[2]).normalize();let Xe=n.lightColor&&n.lightColor!=="auto"?ii(n.lightColor):null;f.uLiTint.value=Xe?.55:0,Xe&&f.uLiCol.value.setRGB(Xe.r,Xe.g,Xe.b)}vg();let b=Hf[n.shape]||Hf.dot;f.uShape.value=b.id,f.uSizeMul.value=b.size,f.uSpin.value=(rt=n.shapeSpin)!=null?rt:.35,f.uFollow.value=Bs[n.align]?2:n.follow?1:0,n.shape==="custom"&&G(n.shapeSvg||"",n.shapeKey||""),f.uFurGrad.value=(pe=n.glowFurGrad)!=null?pe:0,f.uPulse.value=s?0:(qe=n.pulse)!=null?qe:0,f.uPulseReach.value=(Kt=n.pulseReach)!=null?Kt:1,f.uPulseSpd.value=(wt=n.pulseSpeed)!=null?wt:.45,f.uPulseW.value=22-18*((Fn=n.pulseLength)!=null?Fn:.5),f.uPulseN.value=(Pi=n.pulseCount)!=null?Pi:1,f.uPulseRnd.value=(Mi=n.pulseRandom)!=null?Mi:1;let S=ii(n.glowColor||"#E8461E");f.uPulseCol.value.setRGB(S.r,S.g,S.b);let T=ii(n.litColor||"#E8461E");f.uLitCol.value.setRGB(T.r,T.g,T.b),f.uSpark.value=s?0:(Ni=n.spark)!=null?Ni:0,f.uSparkLife.value=(br=n.sparkLife)!=null?br:.5,f.uSparkCool.value=(_r=n.sparkCool)!=null?_r:.4,f.uGlowBase.value=n.glowOn?1:0;let R=ii(n.sparkColor||"#E8461E");f.uSparkCol.value.setRGB(R.r,R.g,R.b);let z=n.vortices||[];for(let je=0;je<6;je++){let Xe=z[je];if(Xe){let gt=Array.isArray(Xe.a)&&Xe.a.length===3?Xe.a:[0,0,1],an=Math.hypot(gt[0],gt[1],gt[2])||1;f.uVort.value[je].set(Xe.x,Xe.y,Xe.z||0,Xe.s||0),f.uVortA.value[je].set(gt[0]/an,gt[1]/an,gt[2]/an,Math.max(.1,Xe.r)),f.uVortT.value[je]=Xe.type==="push"?1:Xe.type==="flow"?2:0,f.uVortL.value[je]=Xe.len>0&&Xe.len<4?Xe.len:0}else f.uVort.value[je].set(0,0,0,0)}f.uPoints.value=n.points===!1?0:1,f.uIntroStyle.value={grow:1,swirl:2,scan:3}[n.introStyle]||0;let I=le.U;I.uMode.value=n.furMode==="grass"?1:n.furMode==="hair"?2:0,I.uLen.value=(ts=n.furLen)!=null?ts:.45,I.uVar.value=(tr=n.furVar)!=null?tr:.6,I.uDens.value=(Fr=n.furShare)!=null?Fr:.5,I.uCatch.value=(sa=n.furCatch)!=null?sa:0;{let je=n.furLit;if(I.uFurLitOn.value=je?1:0,je){let Xe=ii(je);I.uFurLit.value.setRGB(Xe.r,Xe.g,Xe.b)}}I.uWave.value=(ns=n.furWave)!=null?ns:.4,I.uWaber.value=s?0:(Di=n.furWaber)!=null?Di:.4,I.uThick.value=(Ir=n.furThick)!=null?Ir:1.2,I.uTaper.value=(is=n.furTaper)!=null?is:.85,I.uGrow.value=(Ee=n.furGrow)!=null?Ee:1,I.uOutl.value=(De=n.furOutl)!=null?De:0,I.uTufts.value=(ot=n.furTufts)!=null?ot:0,f.uWindAngle.value=n.windDirection*Math.PI/180,f.uWindTilt.value=(n.windTilt||0)*Math.PI/180;let K={riss:[1.7,1.2,.35,16],kanal:[.55,3.6,.2,16],block:[.9,1,1,6]}[n.glitchLook]||[1,1,.4,16];f.uGlK.value.set(K[0],K[1],K[2]),f.uGlQ.value=K[3],f.uGlStr.value=(Ue=n.glitchStrength)!=null?Ue:1,f.uRadius.value=.6*((ut=n.glitchRadius)!=null?ut:1);let B=n.glitchDir||"h";if(f.uGlDir.value.set(B==="v"?0:1,B==="h"?0:1),B==="wind"){let je=(n.windDirection||0)*Math.PI/180;f.uGlDir.value.set(Math.abs(Math.cos(je)),Math.abs(Math.sin(je)))}f.uGlScan.value=n.glitchScan||0,f.uGlNoise.value=n.glitchNoise||0,f.uGlShape.value={circle:1,tri:2}[n.glitchShape]||0;let U={twist:1,bend:2,taper:3,wave:4,noise:5},q={x:0,y:1,z:2},V=(n.deform||[]).filter(je=>je&&je.on!==!1&&U[je.type]&&Math.abs(+je.amt||0)>.001).slice(0,6);V.forEach((je,Xe)=>{var gt;f.uDfA.value[Xe].set(U[je.type],+je.amt||0,(gt=q[je.axis])!=null?gt:1,+je.freq||2),f.uDfB.value[Xe].set(s?0:+je.speed||0,0,0,0)}),f.uDfN.value=V.length}function uv(l){let p=n;n={...l},pp(),(p.glitchOn!==n.glitchOn||p.scanOn!==n.scanOn)&&ra(),JSON.stringify(p.face||null)!==JSON.stringify(n.face||null)&&hd(),tg(),p.hudCount!==n.hudCount&&wv();let g=w=>JSON.stringify(w.forms||[])+"|"+w.smooth;p.source!==n.source||p.svgKey!==n.svgKey||p.shapeMode!==n.shapeMode||p.fill!==n.fill?Ja("morph"):g(p)!==g(n)?Ja(n.formsDragging?"drag":"live"):(p.formsDragging&&!n.formsDragging||(p.extrude!==n.extrude||p.relief!==n.relief||p.edgeBoost!==n.edgeBoost||p.backShare!==n.backShare)&&(n.source==="svg"||(n.forms||[]).some(w=>w.type==="svg")))&&Ja("live")}pp(),Ja("instant").then(()=>{!Qn&&!u&&(Qn=requestAnimationFrame(Ss))});function hv(){u=!0,Qn&&cancelAnimationFrame(Qn),jd.disconnect(),cp.disconnect(),document.removeEventListener("visibilitychange",hp),h.removeEventListener("pointerdown",du),h.removeEventListener("pointermove",pu),h.removeEventListener("pointerup",io),h.removeEventListener("pointercancel",io),Yc(),Oc.dispose(),Zs.dispose(),xr.dispose(),Dr.dispose(),oe.dispose(),fe.dispose(),Dt.dispose(),Rt.dispose(),ge.dispose(),J.dispose(),te.dispose(),ne.dispose(),ee.dispose(),le.dispose(),D.dispose(),Ce.dispose(),_t.dispose(),Kn&&(Kn.dispose(),Mn.dispose()),j&&(j.dispose(),O.dispose()),d.dispose();try{d.forceContextLoss()}catch{}h.remove(),yr.remove(),yi&&clearTimeout(yi)}function so(){j&&(d.setClearColor(0,0),[j,O].forEach(l=>{d.setRenderTarget(l),d.clear()}),d.setRenderTarget(null))}function fv(l){Object.assign(ci,l),ol(),so()}function dv(){let l=en/(2*Math.tan(m*Math.PI/360)*ci.z)*ci.zoom;return{W:sn,H:en,cx:sn/2+ci.panX,cy:en/2+ci.panY,ppu:l,cam:{...ci}}}let mp={front:[.12,0],back:[.12,Math.PI],side:[.12,-Math.PI/2],left:[.12,Math.PI/2],top:[Math.PI/2-.06,0],bottom:[-Math.PI/2+.06,0]};function pv(l){let p=mp[l]||mp.front,g=new Sn().setFromAxisAngle(Dd,p[0]),w=new Sn().setFromAxisAngle(zg,p[1]);ws.copy(g).multiply(w),Zi.set(0,0,0),Ki=0,su=performance.now()}function mv(){!s&&!dn&&(iu=Ut*1e3-1150),xe.restart()}function mu(){Qi&&(Qi=!1,Zi.set(0,0,0)),Be.grab&&(Be.grab=null),ou()}function gv(l,p,g,w,_){l.clearRect(0,0,p,g);let b=new C,S=Math.max(1,Math.floor(a/2400));if(!a)return;let T=_||p/g,R=Math.max(6.2,5.6/T),z=Math.tan(m*Math.PI/360),I=p-8,K=I/T;K>g-8&&(K=g-8,I=K*T);let B=(p-I)/2,U=(g-K)/2,q=K/2/z;l.save(),l.globalAlpha=.22,l.strokeStyle=w,l.lineWidth=1,l.setLineDash([2,2]),l.strokeRect(B+.5,U+.5,I-1,K-1),l.setLineDash([]),l.beginPath(),l.rect(B,U,I,K),l.clip(),l.fillStyle=w;let V=Math.max(1,Math.min(2,K/70));for(let Q=0;Q<a;Q+=S){b.set(ae[Q*3],ae[Q*3+1],ae[Q*3+2]).applyQuaternion(ws);let X=R-b.z;X<.2||(l.globalAlpha=.3+.6*Math.min(1,Math.max(0,(b.z+1.2)/2.4)),l.fillRect(B+I/2+b.x/X*q,U+K/2-b.y/X*q,V,V))}l.restore()}let gp=l=>Math.min(40,Math.max(1,Math.ceil(Math.log(.04)/Math.log(Math.max(.05,Math.min(.995,l)))))),vv=()=>{var l;return .6+.39*Math.pow(Math.max(0,(l=n.trails)!=null?l:.55),.5)},Jt=[],vp=()=>n.glitchOn!==!1,gu=()=>n.scanOn!==!1;function xp(){return dn&&gu()&&Jt.some(l=>l.hud)}function ra(){let l=vp()&&dn,p=dn,g=f.uStamps.value,w=Jt.filter(T=>T.glitch).slice(-8),_=f.uStampZ.value;for(let T=0;T<8;T++){let R=w[T];R&&l?(g[T].set(R.glitch.x,R.glitch.y,R.glitch.amp,R.glitch.obj?2:R.glitch.world?1:0),_[T]=R.glitch.obj&&R.glitch.z||0):(g[T].set(0,0,0,0),_[T]=0)}let b=f.uLights.value,S=Jt.filter(T=>T.light).slice(-6);for(let T=0;T<6;T++){let R=S[T];R&&p?b[T].set(R.light.x,R.light.y,R.light.z,R.light.amp):b[T].set(0,0,0,0)}}function es(){ra(),t.onStamp&&t.onStamp(Jt.length)}let vu="glitch",cr=!1,yp="image";function wp(l,p){let g=h.getBoundingClientRect();Qs.set((l-g.left)/g.width*2-1,-((p-g.top)/g.height)*2+1),$s.setFromCamera(Qs,v);let w=$s.ray,_=-w.origin.z/Math.min(-.001,w.direction.z);return{x:w.origin.x+w.direction.x*_,y:w.origin.y+w.direction.y*_}}function xu(l){if(x.updateMatrixWorld(),l.glitch&&vp()){let p=l.glitch;return gn.set(p.x,p.y,p.obj&&p.z||0),p.world||gn.applyMatrix4(x.matrixWorld),gn.project(v),{x:(gn.x*.5+.5)*sn,y:(-gn.y*.5+.5)*en}}return l.light?(gn.set(l.light.x,l.light.y,l.light.z).applyMatrix4(x.matrixWorld).project(v),{x:(gn.x*.5+.5)*sn,y:(-gn.y*.5+.5)*en}):l.hud&&gu()?uo(l.hud.anchor,v,sn,en):null}let ao=null,wi=null,ur=null,yu=0,wu=!0,oo=!1,Mp=8,bp=8,xv=6,Mu=()=>dn&&wu&&!cr;function _p(l,p){let g=l.hud?27:17;return{x:p.x-g,y:p.y-g}}function Ep(l,p){if(!Mu())return null;for(let g of[wi,ur]){if(!g||Jt.indexOf(g)<0)continue;let w=xu(g);if(!w)continue;let _=_p(g,w);if(Math.hypot(_.x-l,_.y-p)<13)return g}return null}function Sp(l){let p=Jt.indexOf(l);return p<0?!1:(Jt.splice(p,1),wi===l&&(wi=null),ur===l&&(ur=null),ra(),t.onStamp&&t.onStamp(Jt.length,"removed"),!0)}function yv(){if(!Mu())return;let l=t.signal||"#E8461E";N.save(),N.setLineDash([]),N.globalAlpha=1;for(let p of Jt){let g=xu(p);if(!g)continue;let w=p===wi||p===ur;if(p.hud?p===wi&&(N.lineWidth=1.5,N.strokeStyle=l,N.setLineDash([3,3]),N.beginPath(),N.arc(g.x,g.y,21,0,Math.PI*2),N.stroke(),N.setLineDash([])):(N.lineWidth=w?5:4,N.strokeStyle="rgba(255,255,255,.8)",N.beginPath(),N.arc(g.x,g.y,9,0,Math.PI*2),N.stroke(),N.lineWidth=w?2.4:1.4,N.strokeStyle=l,N.beginPath(),N.arc(g.x,g.y,9,0,Math.PI*2),N.stroke(),N.fillStyle=l,p.light?(N.beginPath(),N.arc(g.x,g.y,2.2,0,Math.PI*2),N.fill()):(N.fillRect(g.x-5,g.y-2.5,7,1.5),N.fillRect(g.x-2,g.y+1,7,1.5))),w){let _=_p(p,g);N.fillStyle=l,N.beginPath(),N.arc(_.x,_.y,9,0,Math.PI*2),N.fill(),N.strokeStyle="#fff",N.lineWidth=1.6,N.beginPath(),N.moveTo(_.x-3.2,_.y-3.2),N.lineTo(_.x+3.2,_.y+3.2),N.moveTo(_.x+3.2,_.y-3.2),N.lineTo(_.x-3.2,_.y+3.2),N.stroke()}}N.restore()}function bu(l,p){let g=null,w=22;ao=null;for(let _=Jt.length-1;_>=0;_--){let b=Jt[_],S=xu(b);if(S){let T=Math.hypot(S.x-l,S.y-p);T<w&&(w=T,g=b,ao=null)}if(b.hud&&gu())for(let T of b.hud.items){let R=uo(T,v,sn,en);if(R.z>1)continue;let z=Math.max(0,Math.hypot(R.x-l,R.y-p)-(T.size||12)*.4);z<Math.min(w,16)&&(w=z,g=b,ao=T)}}return g}let Ci=null;function Tp(l,p,g,w,_){let b=h.getBoundingClientRect(),S=p-b.left,T=g-b.top;if(l.glitch&&l.glitch.obj){let R=ea(S,T,90);R&&(l.glitch.x=R.x,l.glitch.y=R.y,l.glitch.z=R.z)}else if(l.glitch){l.glitch.world||(l.glitch.world=!0);let R=wp(p,g);l.glitch.x=R.x,l.glitch.y=R.y}else if(l.light){let R=ea(S,T,90);R&&(l.light.x=R.x,l.light.y=R.y,l.light.z=R.z)}else if(l.hud&&_&&_.item){let R=_.item,z=_u(S,T,w);R.i=z.i,delete R.p}else l.hud&&(l.hud.anchor=co(S,T));es()}function _u(l,p,g){let w=0,_=1e9;x.updateMatrixWorld();let b=g?1:Math.max(1,Math.floor(a/6e3));for(let S=0;S<a;S+=b){if($r(S,St),St.z>1)continue;let T=Math.hypot(St.x-l,St.y-p);T<_&&(_=T,w=S)}return{i:w,d:_}}let lo=new C;function co(l,p){Qs.set(l/sn*2-1,-(p/en)*2+1),$s.setFromCamera(Qs,v);let g=$s.ray,w=-g.origin.z/Math.min(-.001,g.direction.z);return lo.copy(g.direction).multiplyScalar(w).add(g.origin),x.updateMatrixWorld(),fl.copy(x.matrixWorld).invert(),lo.applyMatrix4(fl),{p:[lo.x,lo.y,lo.z]}}function Eu(l,p){let g=_u(l,p);return g.d<28?{i:g.i}:co(l,p)}function uo(l,p,g,w){return l.p?(gn.set(l.p[0],l.p[1],l.p[2]).applyMatrix4(x.matrixWorld).project(p),{x:(gn.x*.5+.5)*g,y:(-gn.y*.5+.5)*w,z:gn.z}):Rv(l.i,p,g,w,{})}function wv(){let l=Math.max(2,Math.round(n.hudCount));x.updateMatrixWorld();for(let p of Jt){if(!p.hud)continue;let g=p.hud.items;if(g.length>l)g.length=l;else if(g.length<l){let w=uo(p.hud.anchor,v,sn,en);$e.fx=w.x,$e.fy=w.y;let _=new Set(g.map(b=>b.i));Js(l-g.length+4,Ut).filter(b=>!_.has(b.i)).slice(0,l-g.length).forEach(b=>g.push({...b,born:-1e9,die:-1}))}lu(g)}}let Mr=null;function Mv(l,p){$e.fx=l,$e.fy=p,x.updateMatrixWorld();let g=Js(Math.max(2,Math.round(n.hudCount)),Ut).map(_=>({..._,born:-1e9,die:-1}));if(!g.length)return null;lu(g);let w={glitch:null,hud:{anchor:co(l,p),items:g},x0:l,y0:p};return Jt.push(w),es(),w}function bv(l,p){let g=vu,w=h.getBoundingClientRect(),_=l-w.left,b=p-w.top;if(bu(_,b))return;if(wi=null,g==="glitch"&&Jt.filter(T=>T.glitch).length>=bp){t.onStamp&&t.onStamp(Jt.length,"full-glitch");return}if(g==="light"&&Jt.filter(T=>T.light).length>=xv){t.onStamp&&t.onStamp(Jt.length,"full-light");return}let S={glitch:null,hud:null,light:null};if(g==="glitch")if(yp==="object"){let T=ea(_,b,60);T&&(S.glitch={x:T.x,y:T.y,z:T.z,amp:1,world:!1,obj:!0})}else{let T=wp(l,p);S.glitch={x:T.x,y:T.y,amp:1,world:!0}}if(g==="light"){let T=ea(_,b,60);T&&(S.light={x:T.x,y:T.y,z:T.z,amp:1})}if(g==="scan"){$e.fx=_,$e.fy=b,x.updateMatrixWorld();let T=Js(Math.max(2,Math.round(n.hudCount)),Ut).map(R=>({...R,born:-1e9,die:-1}));T.length&&(S.hud={anchor:Eu(_,b),items:T})}S.glitch||S.hud||S.light?(Jt.push(S),es()):t.onStamp&&t.onStamp(Jt.length,"miss")}function _v(){let l={glitch:null,hud:null};f.uGlitch.value>.08&&Jt.filter(g=>g.glitch).length<bp&&(x.updateMatrixWorld(),gn.set(f.uTouch.value.x,f.uTouch.value.y,0).applyMatrix4(x.matrixWorld),l.glitch={x:gn.x,y:gn.y,amp:Math.min(1,f.uGlitch.value),world:!0},f.uGlitch.value=0);let p=$e.items.filter(g=>g.die<0);p.length&&$e.amt>.2&&(l.hud={anchor:Eu($e.fx,$e.fy),items:p.map(g=>({...g,born:-1e9}))}),yi&&(clearTimeout(yi),yi=0),$e.items=[],$e.active=!1,$e.amt=0,(l.glitch||l.hud)&&(Jt.push(l),es())}function Su(l){l=!!l,l!==dn&&(l&&_v(),dn=l,Qr=performance.now(),so(),ra(),l||(wi=null,ur=null),l||(Be.frozen=!1,Be.dents.forEach(p=>p.frozen=!1)),t.onPause&&t.onPause(l))}function Ev(l){dn||Su(!0),Ut=Math.max(0,Ut+l/60)}function Sv(l){let p=l.aspect,g=Math.max(16,Math.round(l.width)),w=Math.max(16,Math.round(g/p)),_=Math.max(6.2,5.6/p);Qn&&(cancelAnimationFrame(Qn),Qn=0),Wn={W:sn,H:en,PRv:Kr,cam:{...ci},paused:dn,T:Ut,pr:d.getPixelRatio(),loopL:l.loopLen>0?l.loopLen:0,omega:Zi.clone(),body:or.clone(),idle:Ki},Wn.loopL&&Zi.set(0,0,0),sn=g,en=w,Kr=1,d.setPixelRatio(1),d.setSize(g,w,!1),v.aspect=p,Object.assign(ci,{z:_,zoom:l.zoom||1,panX:(l.ox||0)*w,panY:(l.oy||0)*w}),ol();{let b=new be;d.getDrawingBufferSize(b),le.U.uRes.value.copy(b),le.U.uDpr.value=1}return de(),js=1,yr.width=g,yr.height=w,$e.cleared=!1,dn=!1,ra(),so(),{width:g,height:w}}function Tv(l){Wn&&up(l)}function Av(){if(Wn){sn=Wn.W,en=Wn.H,Kr=Wn.PRv,d.setPixelRatio(Wn.pr),d.setSize(sn,en,!1),v.aspect=sn/en,Object.assign(ci,Wn.cam),ol();{let l=new be;d.getDrawingBufferSize(l),le.U.uRes.value.copy(l),le.U.uDpr.value=Kr}de(),kd(sn,en),dn=Wn.paused,Ut=Wn.T,Zi.copy(Wn.omega),or.copy(Wn.body),Ki=Wn.idle,ra(),so(),Wn=null,Qr=performance.now();{let l=r.clientWidth,p=r.clientHeight;l&&p&&(l!==sn||p!==en)&&ll()}!Qn&&!u&&(Qn=requestAnimationFrame(Ss))}}function Rv(l,p,g,w,_){return gn.set(ae[l*3],ae[l*3+1],ae[l*3+2]).applyMatrix4(x.matrixWorld).project(p),_.x=(gn.x*.5+.5)*g,_.y=(-gn.y*.5+.5)*w,_.z=gn.z,_}function Ap(l,p,g,w,_){var K;if(!xp())return;let b=N;N=l,Ka=_;let S=n.hudColFrame||n.hudColor,T=n.hudColLine||n.hudColor,R=n.hudColText||n.hudAccent,z=n.hudColMark||n.hudAccent,I=n.hudTextSize*_;N.lineWidth=n.hudStroke*_,N.font=I+"px "+n.hudFont,N.textBaseline="alphabetic",x.updateMatrixWorld();for(let B of Jt){if(!B.hud)continue;let U=[];for(let Q of B.hud.items){let X=uo(Q,p,g,w);X.z<=1&&U.push({x:X.x,y:X.y,it:Q})}let q=uo(B.hud.anchor,p,g,w);N.strokeStyle=T,N.globalAlpha=.45,N.lineWidth=((K=n.hudLineW)!=null?K:n.hudStroke)*_,N.beginPath(),U.forEach((Q,X)=>X?N.lineTo(Q.x,Q.y):N.moveTo(Q.x,Q.y)),N.stroke(),N.globalAlpha=.3,N.beginPath(),U.slice(-3).forEach(Q=>{N.moveTo(q.x,q.y),N.lineTo(Q.x,Q.y)}),N.stroke(),N.lineWidth=n.hudStroke*_;for(let Q of U){let X=Q.it,me=qd(X)*_,Fe=Q.x,Ze=Q.y;N.globalAlpha=1,N.strokeStyle=S;let at=Gd(X);n.hudStyle==="minimal"?hl(Fe,Ze,5*_):n.hudStyle==="brackets"?at==="square"?Bd(Fe,Ze,me):(N.setLineDash([me*.22,me*.32]),Ks(Fe,Ze,me,at),N.stroke(),N.setLineDash([])):(Ks(Fe,Ze,me,at),Nd(S,1,Fe,Ze,me),N.stroke()),bs(X)&&Xd(X,Fe,Ze,me,at),(n.hudStyle!=="minimal"||X.v<.35||bs(X))&&(N.fillStyle=R,N.fillText(Wd(X),Fe+me/2+4*_,Ze-me/2+I),n.hudStyle==="tech"&&X.v>.5&&(N.fillStyle=R,N.globalAlpha=.6,N.fillText((Fe/g).toFixed(3)+" / "+(Ze/w).toFixed(3),Fe+me/2+4*_,Ze-me/2+I*2.2))),N.globalAlpha=1,N.fillStyle=z,N.strokeStyle=z,Zd(Fe,Ze,me,X,z)}let V=16*_;N.globalAlpha=1,N.strokeStyle=z,N.beginPath(),N.arc(q.x,q.y,V,0,Math.PI*2),N.stroke(),hl(q.x,q.y,V+8*_),N.fillStyle=R,N.fillText("SCAN 100%",q.x+V+10*_,q.y-V)}N.globalAlpha=1,N=b,Ka=1}let ho=256,Ml=Math.ceil(a/ho),Bi=null;function Lv(){if(Bi)return Bi;if(!d.capabilities.isWebGL2||!d.extensions.get("EXT_color_buffer_float"))throw new Error("Standbild-Export braucht WebGL2 mit Float-Puffern");let l=new Float32Array(a);for(let T=0;T<a;T++)l[T]=T;ge.setAttribute("aIdx",new kt(l,1));let p=`  gl_Position = projectionMatrix * mv;
  gl_PointSize = alpha < 0.002 ? 0.0 : max(1.0, uPt * uSize * uSizeMul * uScale / -mv.z * sizeK * (1.0 + g * 0.6));`;if(Jo.indexOf(p)<0)throw new Error("Shader passt nicht");let g=`attribute float aIdx;
uniform float uOut, uTexW, uTexH;
uniform float uShape;
varying vec4 vOut;
`+Jo.replace(p,`  vec4 clip = projectionMatrix * mv;
  float ps = max(1.0, uPt * uSize * uSizeMul * uScale / -mv.z * sizeK * (1.0 + g * 0.6));
`+ve+`  vOut = uOut > 3.5 ? vec4(gS, gPx, gJ, 0.0) : uOut < 0.5 ? vec4(clip.xy / clip.w, ps, clip.w) : (uOut < 1.5 ? vec4(g, chv + clamp(lit, 0.0, 1.0) * 0.9, loose, alpha * vBright) : (uOut < 2.5 ? vec4(gradT, uLiOn > 0.5 ? smoothstep(0.5 - mix(0.48, 0.03, uLiHard), 0.5 + mix(0.48, 0.03, uLiHard), dot(nW, uLiDir) * 0.5 + 0.5) : 1.0, atan(normalize(mat3(viewMatrix) * nW).y, normalize(mat3(viewMatrix) * nW).x + 1e-5), abs(normalize(mat3(viewMatrix) * nW).z)) : pCol));
  float px = mod(aIdx, uTexW), py = floor(aIdx / uTexW);
  gl_Position = vec4((px + 0.5) / uTexW * 2.0 - 1.0, (py + 0.5) / uTexH * 2.0 - 1.0, 0.0, 1.0);
  gl_PointSize = 1.0;`),w=new Yn({uniforms:{...f,uOut:{value:0},uTexW:{value:ho},uTexH:{value:Ml},uCopy:{value:0},uSplit:{value:0}},vertexShader:g,fragmentShader:"precision highp float; varying vec4 vOut; void main(){ gl_FragColor = vOut; }",depthTest:!1,depthWrite:!1,blending:Ar}),_=new Xr(ge,w);_.frustumCulled=!1,_.matrixAutoUpdate=!1;let b=new Ti;b.add(_);let S=new vi(ho,Ml,{type:gr,format:Jn,minFilter:ai,magFilter:ai,depthBuffer:!1,stencilBuffer:!1});return Bi={mat:w,pts:_,sc:b,rt:S},Bi}function Ts(l,p){Bi.mat.uniforms.uOut.value=l,d.setRenderTarget(Bi.rt),d.setClearColor(0,0),d.clear(),d.render(Bi.sc,p);let g=new Float32Array(ho*Ml*4);return d.readRenderTargetPixels(Bi.rt,0,0,ho,Ml,g),d.setRenderTarget(null),g}function Cv(l){let p=l.aspect,g=l.width,w=Math.round(g/p),_=Math.max(6.2,5.6/p),b=new di(m,p,.1,100);b.position.z=_,b.zoom=l.zoom||1,(l.ox||l.oy)&&b.setViewOffset(g,w,-(l.ox||0)*w,-(l.oy||0)*w,g,w),b.updateMatrixWorld(),b.updateProjectionMatrix(),Lv(),x.updateMatrixWorld(),Bi.pts.matrix.copy(x.matrixWorld),Bi.pts.matrixWorldNeedsUpdate=!0;let S={scale:f.uScale.value,camz:f.uCamZ.value,time:f.uTime.value,pass:f.uPass.value,fade:f.uFade.value,gl:f.uGlitch.value,st:f.uStamps.value.map(Q=>Q.clone())};f.uScale.value=w/(2*Math.tan(m*Math.PI/360))*(l.zoom||1),f.uCamZ.value=_,f.uPass.value=0,f.uFade.value=1,l.glitch||(f.uGlitch.value=0,f.uStamps.value.forEach(Q=>Q.set(0,0,0,0)));let T=Q=>(f.uTime.value=Q,{A:Ts(0,b),B:Ts(1,b)}),R=()=>n.gradOn||n.lightOn||n.shape==="plate"?Ts(2,b):null,z,I=[],K=null,B=null,U=null,q=le.U.uRes.value.clone(),V=le.U.uDpr.value;try{if(Bi.mat.uniforms.uSplit.value=1,Bi.mat.uniforms.uCopy.value=0,z=T(Ut),z.C=R(),z.D=rn?Ts(3,b):null,z.G=n.glintOn&&n.glowOn&&l.glow?Ts(4,b):null,l.glitch){let Q=!1;for(let X=0;X<a&&!Q;X++)Q=z.B[X*4]>.03&&z.B[X*4+3]>.004;Q&&(U=[1,2].map(X=>(Bi.mat.uniforms.uCopy.value=X,f.uTime.value=Ut,{k:X,A:Ts(0,b),B:Ts(1,b)}))),Bi.mat.uniforms.uCopy.value=0}if(l.trails){let Q=vv(),X=gp(Q);for(let me=1;me<=X;me++)I.push({k:me,fade:Math.pow(Q,me),...T(Ut-me/60)})}if(l.fur&&n.furOn){f.uTime.value=Ut,le.U.uRes.value.set(g,w),le.U.uDpr.value=l.lineScale||1;let Q=le.ensureRB();Q.pts.matrix.copy(x.matrixWorld),Q.pts.matrixWorldNeedsUpdate=!0;let X=me=>{Q.m2.uniforms.uOut.value=me,d.setRenderTarget(Q.rt),d.setClearColor(0,0),d.clear(),d.render(Q.sc,b);let Fe=new Float32Array(Q.TWf*Q.THf*4);return d.readRenderTargetPixels(Q.rt,0,0,Q.TWf,Q.THf,Fe),Fe};K={A:X(0),B:X(1),C:Ot?X(2):null,SN:Q.SN}}if(l.glow&&fd()){f.uTime.value=Ut;let Q=Math.round(g/2),X=Math.round(w/2);le.U.uRes.value.set(g,w),le.U.uDpr.value=l.lineScale||1;let me=el(b,Q,X,X/(2*Math.tan(m*Math.PI/360)*_)*(l.zoom||1)),Fe=new Uint8Array(Q*X*4);d.readRenderTargetPixels(me,0,0,Q,X,Fe);let Ze=document.createElement("canvas");Ze.width=Q,Ze.height=X;let at=Ze.getContext("2d"),ye=at.createImageData(Q,X),se=gg(),ue=!!(n.glowOn&&n.glowLike||!n.glowOn&&n.sparkGradOn);for(let ce=0;ce<X;ce++)for(let re=0;re<Q;re++){let _e=((X-1-ce)*Q+re)*4,We=Fe[_e+3]/255,rt=(ce*Q+re)*4,pe=se(We,ue&&We>.004?[Math.min(1,Fe[_e]/255/We),Math.min(1,Fe[_e+1]/255/We),Math.min(1,Fe[_e+2]/255/We)]:null);ye.data[rt]=Math.min(255,pe[0]*255),ye.data[rt+1]=Math.min(255,pe[1]*255),ye.data[rt+2]=Math.min(255,pe[2]*255),ye.data[rt+3]=pe[3]*255}at.putImageData(ye,0,0),B={url:Ze.toDataURL("image/png"),canvas:Ze,mode:n.glowMode}}}finally{le.U.uRes.value.copy(q),le.U.uDpr.value=V,f.uScale.value=S.scale,f.uCamZ.value=S.camz,f.uTime.value=S.time,f.uPass.value=S.pass,f.uFade.value=S.fade,f.uGlitch.value=S.gl,f.uStamps.value.forEach((Q,X)=>Q.copy(S.st[X])),d.setRenderTarget(null)}return{W:g,H:w,N:a,ez:_,cur:z,copies:U,trails:I,fur:K,glow:B,hidePts:!!n.growHidePts,glint:z.G?Ie():null,grow:xe.exportPolys(b,g,w,Ut),rand:ke,axAng:Ya(b),face:mg(b,g,w),frame:Math.round(Ut*60),hud:(Q,X)=>{l.hud&&(Yd(Q,b,g,w,X,!1),Ap(Q,b,g,w,X))}}}function Pv(l){Be.tool=l==="shape"||l==="arrange"||l==="paint"?l:"rotate",Be.tool!=="rotate"&&mu(),Be.tool!=="paint"&&qt&&Zf()}function Dv(l){l.radius!==void 0&&(Be.radius=l.radius),l.hard!==void 0&&(Be.hard=l.hard),l.keep!==void 0&&(Be.keep=l.keep)}function zv(){Be.frozen=!1,Be.dents.forEach(l=>l.frozen=!1)}return{setSleep:lv,get sleeping(){return Es},update:uv,destroy:hv,setCamera:fv,metrics:dv,setView:pv,intro:mv,cancelDrag:mu,snapshot:gv,setPaused:Su,step:Ev,exportScene:Cv,getState:Fg,saveView:Ig,restoreView:kg,setTool:Pv,setShape:Dv,relaxShape:zv,setBrush:W0,hullState:Ag,setHull:Rg,paintVisible:K0,videoBegin:Sv,videoFrame:Tv,videoEnd:Av,setSeedPick(l){vl=l||null},stillHas(){return{glitch:f.uGlitch.value>.001||Jt.some(l=>l.glitch),hud:Jt.some(l=>l.hud)||!!n.hudWire&&n.hudWire!=="off"||$e.amt>.01||$e.items.length>0}},shapeCenter(){return _s?{x:_s.cx,y:_s.cy,z:_s.cz}:null},get seedPicking(){return!!vl},randomSeeds:jg,growReplay(){xe.restart()},paintUsage:$0,get growStat(){return xe.stat},setMirror(l){lr=l?lr||document.createElement("canvas"):null},get mirror(){return lr},hudCanvas:yr,paintSerialize:ed,paintClear:eg,paintBoxGet:()=>li?li.slice():null,formBox:rv,objBox:sv,feed:{down:du,move:pu,up:io},canvas:h,hud:yr,pinchStart:ap,pinchMove:Qg,pinchEnd:op,pinchWheel:ev,get tool(){return Be.tool},get shaped(){return Be.frozen||Be.dents.some(l=>l.frozen)},popStamp(){let l=Jt.pop();l===wi&&(wi=null),l===ur&&(ur=null),es()},clearStamps(){Jt.length=0,wi=ur=null,es()},deleteSelected(){return wi?Sp(wi):!1},setHandles(l){wu=!!l,wu||(wi=ur=null)},get glitchCount(){return Jt.filter(l=>l.glitch).length},get lightCount(){return Jt.filter(l=>l.light).length},setFocus(l){cr=!!l,cr&&ou()},setStampMode(l){vu=l==="scan"||l==="light"?l:"glitch"},get stampMode(){return vu},setGlitchAnchor(l){yp=l==="object"?"object":"image"},get stampCount(){return Jt.length},get paused(){return dn},get frame(){return Math.round(Ut*60)},get fps(){return au},get count(){return a},setQuality(l){l=Math.max(.5,Math.min(1,l)),!(Math.abs(l-al)<.01)&&(al=l,!Wn&&(sn=0,ll()))},get quality(){return al},get dragging(){return Qi||!!qt}}}function I_(r){let e=2166136261;for(let t=0;t<r.length;t++)e^=r.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0).toString(36)}var C0=r=>r.map(e=>`${e.c} ${(e.p*100).toFixed(1)}%`).join(", ");function F0(r){var e,t,n,i;if(r.type==="linear")return`linear-gradient(${(e=r.angle)!=null?e:180}deg, ${C0(If(r))})`;if(r.type==="radial"){let s=Math.round(((t=r.spread)!=null?t:1)*100);return`radial-gradient(ellipse ${s}% ${s}% at ${Math.round(((n=r.cx)!=null?n:.5)*100)}% ${Math.round(((i=r.cy)!=null?i:.5)*100)}%, ${C0(If(r))})`}return r.color}var I0={normal:"source-over",add:"lighter",screen:"screen",multiply:"multiply",overlay:"overlay",soft:"soft-light",difference:"difference",exclusion:"exclusion"};function k_(r,e,t){var H,F;let n=[],i=[],s=Math.min(.85,Math.max(.15,(H=t.depth)!=null?H:.5)),a=r/2,o=e*Math.min(.75,Math.max(.25,(F=t.horizon)!=null?F:.5)),c=Math.max(2,Math.round(t.cells||8)),u=t.style||"raster",h=a-a*s,d=a+(r-a)*s,m=o-o*s,v=o+(e-o)*s,y=(D,E,G,J,ee=1,te=1)=>n.push({x1:D,y1:E,x2:G,y2:J,w:ee,a:te}),x=D=>({x0:a-a*D,x1:a+(r-a)*D,y0:o-o*D,y1:o+(e-o)*D}),A=D=>1/(1+D/c*(1/s-1));if(y(h,m,d,m,1.2),y(d,m,d,v,1.2),y(d,v,h,v,1.2),y(h,v,h,m,1.2),y(0,e,h,v,1.2),y(r,e,d,v,1.2),y(0,0,h,m,t.ceiling?1.2:.6,t.ceiling?1:.5),y(r,0,d,m,t.ceiling?1.2:.6,t.ceiling?1:.5),u==="raster"){for(let D=1;D<c;D++){let E=D/c;y(h+(d-h)*E,m,h+(d-h)*E,v,.7,.8),y(h,m+(v-m)*E,d,m+(v-m)*E,.7,.8),y(r*E,e,h+(d-h)*E,v,.7,.8),t.ceiling&&y(r*E,0,h+(d-h)*E,m,.7,.8),y(0,e*E,h,m+(v-m)*E,.7,.8),y(r,e*E,d,m+(v-m)*E,.7,.8)}for(let D=1;D<c;D++){let E=x(A(D));y(E.x0,E.y1,E.x1,E.y1,.7,.8),t.ceiling&&y(E.x0,E.y0,E.x1,E.y0,.7,.8),y(E.x0,E.y0,E.x0,E.y1,.7,.8),y(E.x1,E.y0,E.x1,E.y1,.7,.8)}}else if(u==="lineal"){let D=c*2;for(let E=0;E<=D;E++){let G=E/D,J=E%2===0,ee=J?9:5,te=h+(d-h)*G;y(te,v,te,v-ee*s*1.4,.8);let ne=m+(v-m)*G;y(h,ne,h+ee*s*1.4,ne,.8);let ie=r*G;y(ie,e,ie,e-ee*1.6,.9),J&&(i.push({x:ie,y:e-ee*1.6-4,t:String(E/2-c/2),al:"middle",s:1}),i.push({x:te,y:v-ee*s*1.4-3,t:String(E/2-c/2),al:"middle",s}))}for(let E=1;E<c;E++){let G=x(A(E));y(G.x0,G.y1,G.x0+6*A(E),G.y1,.8),y(G.x1,G.y1,G.x1-6*A(E),G.y1,.8)}}else{for(let D=0;D<=c;D+=2){let E=A(D),G=x(E);for(let J=0;J<=c;J+=2){let ee=G.x0+(G.x1-G.x0)*(J/c),te=G.y1,ne=4*E;y(ee-ne,te,ee+ne,te,.8),y(ee,te-ne,ee,te+ne,.8),(D===0||D===c)&&J>0&&J<c&&i.push({x:ee+5*E,y:te-5*E,t:`${(J-c/2)/2} · ${D/2}`,al:"start",s:Math.max(.55,E)})}}i.push({x:h+4,y:m+12,t:`X −${c/4} / Y ${c/4} / Z ${c/2}`,al:"start",s:.9}),i.push({x:d-4,y:m+12,t:`X ${c/4} / Y ${c/4} / Z ${c/2}`,al:"end",s:.9}),i.push({x:6,y:e-8,t:"X −"+c/4+" / Y 0 / Z 0",al:"start",s:1}),i.push({x:r-6,y:e-8,t:"X "+c/4+" / Y 0 / Z 0",al:"end",s:1})}let M=Math.min(1,Math.max(0,t.fade||0));return{L:n,T:i,fa:(D,E)=>{if(!M)return 1;let G=D<a?(a-D)/Math.max(1e-6,a):(D-a)/Math.max(1e-6,r-a),J=E<o?(o-E)/Math.max(1e-6,o):(E-o)/Math.max(1e-6,e-o),ee=Math.min(1,Math.max(s,G,J)),te=(1/ee-1)/(1/s-1);return 1-M*Math.pow(Math.min(1,Math.max(0,te)),.8)}}}var H_="'IBM Plex Mono', ui-monospace, Menlo, monospace";function k0(r,e,t,n,i=1,s="#1A1816"){var m,v,y;if(!n||!n.on)return;let{L:a,T:o,fa:c}=k_(e,t,n),u=((m=n.stroke)!=null?m:1)*i,h=ii(s),d=x=>`rgba(${Math.round(h.r*255)},${Math.round(h.g*255)},${Math.round(h.b*255)},${x.toFixed(3)})`;r.save(),r.strokeStyle=s,r.fillStyle=s,r.lineCap="round";for(let x of a){let A=c(x.x1,x.y1),M=c(x.x2,x.y2);if(r.globalAlpha=((v=n.opacity)!=null?v:.35)*x.a,r.lineWidth=u*x.w,Math.abs(A-M)<.01)r.strokeStyle=s,r.globalAlpha*=A;else{let f=r.createLinearGradient(x.x1,x.y1,x.x2,x.y2);for(let H=0;H<=8;H++){let F=H/8;f.addColorStop(F,d(c(x.x1+(x.x2-x.x1)*F,x.y1+(x.y2-x.y1)*F)))}r.strokeStyle=f}r.beginPath(),r.moveTo(x.x1,x.y1),r.lineTo(x.x2,x.y2),r.stroke()}for(let x of o)r.globalAlpha=Math.min(1,((y=n.opacity)!=null?y:.35)*1.6)*c(x.x,x.y),r.font=`${Math.round(12.5*i*x.s*10)/10}px ${H_}`,r.textAlign=x.al==="middle"?"center":x.al==="end"?"right":"left",r.fillText(x.t,x.x,x.y);r.restore()}var Nf=new Map;function B_(r,e){if(!r)return null;let t=I_(r);if(Nf.has(t))return Nf.get(t);let n={img:null,vb:[0,0,100,100],inner:"",ok:!1};try{let i=new DOMParser().parseFromString(r,"image/svg+xml"),s=i.documentElement;if(s.nodeName.toLowerCase()!=="svg")throw new Error("kein SVG");let a=(s.getAttribute("viewBox")||"").trim().split(/[\s,]+/).map(Number);(a.length!==4||a.some(u=>!isFinite(u))||!a[2]||!a[3])&&(a=[0,0,parseFloat(s.getAttribute("width"))||100,parseFloat(s.getAttribute("height"))||100]),n.vb=a,s.querySelectorAll("script,foreignObject").forEach(u=>u.remove()),s.querySelectorAll("*").forEach(u=>[...u.attributes].forEach(h=>{/^on/i.test(h.name)&&u.removeAttribute(h.name)})),n.inner=[...s.childNodes].map(u=>new XMLSerializer().serializeToString(u)).join("");let o=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${a.join(" ")}" width="${a[2]}" height="${a[3]}">${n.inner}</svg>`,c=new Image;c.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(o),c.decode().then(()=>{n.img=c,n.ok=!0,e&&e()}).catch(()=>{})}catch{}return Nf.set(t,n),n}function N_(r,e,t,n){var o,c,u;let[,,i,s]=e.vb,a=n*((o=r.size)!=null?o:.6)/Math.max(i,s);return{cx:((c=r.x)!=null?c:.5)*t,cy:((u=r.y)!=null?u:.5)*n,sc:a,w:i*a,h:s*a}}function H0(r,e,t,n,i){var u;if(!n||!n.on||!n.svg)return;let s=B_(n.svg,i);if(!s||!s.img)return;let a=N_(n,s,e,t),o=n.tint&&n.tint!=="auto"?n.tint==="signal"?"#E8461E":n.tint:null,c=s.img;if(o){let h=document.createElement("canvas");h.width=Math.max(1,Math.round(a.w*2)),h.height=Math.max(1,Math.round(a.h*2));let d=h.getContext("2d");d.drawImage(s.img,0,0,h.width,h.height),d.globalCompositeOperation="source-in",d.fillStyle=o,d.fillRect(0,0,h.width,h.height),c=h}r.save(),r.globalAlpha*=(u=n.opacity)!=null?u:1,r.translate(a.cx,a.cy),r.rotate((n.rot||0)*Math.PI/180),r.drawImage(c,-a.w/2,-a.h/2,a.w,a.h),r.restore()}var P0=(r,e)=>{let t=Math.imul((r|0)^2654435769,2246822507)^Math.imul((e|0)+1663821227,3266489909);return t^=t>>>16,t=Math.imul(t,2146121005),t^=t>>>15,t=Math.imul(t,2221713035),t^=t>>>16,(t>>>0)/4294967296};function B0(r){let e=r>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function N0(r,e){if(!r||!r.on)return null;let t=Math.max(1.5,+r.min||5),n=Math.max(t+.5,+r.max||10),i=(t+n)/2,s=(n-t)/4,a=Math.floor(e/i);for(let o=a+1;o>=a-1;o--){if(o<1)continue;let c=o*i+(P0(r.seed,o)-.5)*2*s,u=.25+.4*P0(r.seed+99,o);if(e>=c&&e<c+u)return{p:(e-c)/u,seed:(r.seed|0)*7919+o>>>0}}return null}var G0=r=>Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,r))),.35);function O0(r,e,t){let n=r.dir||"wind";if(n==="h"||n==="v")return n;if(n==="both")return t()<.5?"h":"v";let i=(e||0)*Math.PI/180;return Math.abs(Math.cos(i))>=Math.abs(Math.sin(i))?"h":"v"}function G_(r,e,t,n,i){var H,F,D;if(G0(n.p)<.1)return[];let a=(H=r.amount)!=null?H:.45,o=(F=r.barW)!=null?F:.35,c=(D=r.near)!=null?D:.7,u=Math.round(2+22*a),h=B0(n.seed*17+Math.floor(n.p*10)+5),d=t.w/48,m=t.h/48,v=Math.max(1,t.h*.0013),y=Math.max(v*1.5,m*(.12+2.6*Math.pow(o,1.6))),x=i?{x0:Math.max(-.1,i.x0-.12),y0:Math.max(-.1,i.y0-.12),x1:Math.min(1.1,i.x1+.12),y1:Math.min(1.1,i.y1+.12)}:null,A=(E,G)=>Math.round(E/G)*G,M=[],f=(E,G,J,ee,te,ne)=>M.push(E==="h"?{x:G,y:J,w:ee,h:te,...ne}:{x:G,y:J,w:te,h:ee,...ne});for(let E=0;E<u;E++){let G=O0(r,e,h),J=x&&h()<c,ee=J?x.x0+h()*(x.x1-x.x0):h(),te=J?x.y0+h()*(x.y1-x.y0):h(),ne=t.x+A(ee*t.w,d),ie=t.y+A(te*t.h,m),W=G==="h"?d:m,Z=h()<.55?r.colorA:r.colorB,j=h();if(h()<.9)if(j<.28)f(G,ne,ie,(3+Math.floor(h()*14))*W,y*(.5+h()*1.1),{fill:Z,grad:h()<.35,a:h()<.3?.75:1});else if(j<.5)f(G,ne,ie,(4+Math.floor(h()*22))*W,v*(1+Math.floor(h()*2)),{fill:h()<.15?"#ECE6DB":Z,a:.9});else if(j<.6){let de=(3+Math.floor(h()*9))*W,ge=(1+Math.floor(h()*4))*(G==="h"?m:d),Me=Math.max(v,y*.22);M.push(G==="h"?{x:ne,y:ie,w:de,h:ge,stroke:Z,sw:Me}:{x:ne,y:ie,w:ge,h:de,stroke:Z,sw:Me})}else if(j<.72){let de=(4+Math.floor(h()*10))*W,ge=(1+Math.floor(h()*3))*(G==="h"?m:d),Me=Math.max(v*1.5,y*.3),ae=h()<.5;f(G,ne,ie,de,Me,{fill:Z}),G==="h"?M.push({x:ae?ne+de-Me:ne,y:ie,w:Me,h:ge,fill:Z}):M.push({x:ne,y:ae?ie+de-Me:ie,w:ge,h:Me,fill:Z})}else if(j<.86)f(G,ne,ie,(2+Math.floor(h()*9))*W,(1+h()*3.5)*(G==="h"?m:d),{fill:Z,a:.38+h()*.3});else{let de=G==="h"?"v":"h";f(de,ne,ie,(2+Math.floor(h()*8))*(de==="h"?d:m),y*(.6+h()*.8),{fill:"#000",a:.9})}}return M}var D0={};function Gf(r,e,t){let n=D0[r];n||(n=D0[r]=document.createElement("canvas")),(n.width!==e||n.height!==t)&&(n.width=e,n.height=t);let i=n.getContext("2d");return i.setTransform(1,0,0,1,0,0),i.globalAlpha=1,i.globalCompositeOperation="source-over",i.clearRect(0,0,e,t),[n,i]}function z0(r,e,t,n,i){let[s,a]=Gf(r,t,n);return a.drawImage(e,0,0),a.globalCompositeOperation="multiply",a.fillStyle=i,a.fillRect(0,0,t,n),a.globalCompositeOperation="destination-in",a.drawImage(e,0,0),a.globalCompositeOperation="source-over",s}function U0(r,e,t,n,i,s,a){var G,J,ee;let o=G0(s.p);if(o<.02||!a||!a.fg)return;let{fg:c,bg:u,R:h}=a,d=(G=r.strength)!=null?G:.6,m=(J=r.amount)!=null?J:.45,v=(ee=r.fine)!=null?ee:.6,y=Math.floor(s.p*12),x=B0(s.seed*31+y),A=z0("a",c,n,i,r.colorA),M=z0("b",c,n,i,r.colorB),f=(()=>{let te=(e||0)*Math.PI/180;return{h:Math.cos(te)>=0?1:-1,v:Math.sin(te)>=0?1:-1}})();t.save(),t.setTransform(1,0,0,1,0,0);let H=(te,ne,ie,W)=>{u?t.drawImage(u,te,ne,ie,W,te,ne,ie,W):t.clearRect(te,ne,ie,W)},F=Math.round(24+120*v),D=Math.round((3+22*m)*(.6+.8*v));for(let te=0;te<D;te++){let ne=O0(r,e,x),ie=ne==="h"?h.h:h.w,W=ne==="h"?h.w:h.h,Z=ie/F,j=(ne==="h"?h.y:h.x)+Math.floor(x()*F)*Z,O=Math.max(1,(1+Math.floor(x()*x()*6))*Z),de=(x()-.5)*.25,ge=(x()<.3?-1:1)*f[ne]*(.04+.96*x()*x())*W*.09*d*o*(1+de),Me=ge*.25+f[ne]*Z*.8,ae=(ke,Ke)=>ne==="h"?t.drawImage(ke,0,j,n,O,Ke,j,n,O):t.drawImage(ke,j,0,O,i,j,Ke,O,i);ne==="h"?H(0,j,n,O):H(j,0,O,i),ae(c,ge),t.globalCompositeOperation="screen",t.globalAlpha=.85*o,ae(A,ge+Me),ae(M,ge-Me),t.globalCompositeOperation="source-over",t.globalAlpha=1}let E=m<.12?0:m<.5?1:2;for(let te=0;te<E;te++){if(x()<.15)continue;let ne=a.box||{x0:.3,y0:.3,x1:.7,y1:.7},ie=h.w*(ne.x1-ne.x0)*(.25+x()*.45),W=h.h*(ne.y1-ne.y0)*(.2+x()*.5),Z=h.x+h.w*(ne.x0+x()*Math.max(0,ne.x1-ne.x0))-ie/2,j=h.y+h.h*(ne.y0+x()*Math.max(0,ne.y1-ne.y0))-W/2,O=Math.max(2,h.h*.006*(.5+d)*o);H(Z,j,ie,W),t.save(),t.beginPath(),t.rect(Z,j,ie,W),t.clip(),t.globalCompositeOperation="lighter",t.drawImage(A,O,-O*.3),t.drawImage(M,-O,O*.3),t.restore()}t.beginPath(),t.rect(h.x,h.y,h.w,h.h),t.clip();for(let te of G_(r,e,h,s,a.box))O_(t,te);t.restore()}function O_(r,e){var t;if(r.globalAlpha=(t=e.a)!=null?t:1,e.stroke)r.strokeStyle=e.stroke,r.lineWidth=e.sw,r.strokeRect(e.x+e.sw/2,e.y+e.sw/2,Math.max(0,e.w-e.sw),Math.max(0,e.h-e.sw));else{if(e.grad){let n=e.w>=e.h?r.createLinearGradient(e.x,0,e.x+e.w,0):r.createLinearGradient(0,e.y,0,e.y+e.h);n.addColorStop(0,e.fill),n.addColorStop(1,e.fill+"1f"),r.fillStyle=n}else r.fillStyle=e.fill;r.fillRect(e.x,e.y,e.w,e.h)}r.globalAlpha=1}var Of={normal:"normal",add:"plus-lighter",screen:"screen",multiply:"multiply",overlay:"overlay",soft:"soft-light",difference:"difference",exclusion:"exclusion"},U_=r=>Math.max(6.2,5.6/r),V0=r=>r?6e4:24e4,V_=()=>Math.min(innerWidth,innerHeight)<700||matchMedia("(pointer: coarse)").matches,Qo=(r,e)=>Object.assign(r.style,e),Xa=(r,e)=>{let t=document.createElement("div");return Qo(t,{position:"absolute",inset:"0",pointerEvents:"none",...e}),r.appendChild(t),t},Uf=(r,e)=>{let t=document.createElement("canvas");return Qo(t,{position:"absolute",inset:"0",width:"100%",height:"100%",pointerEvents:"none",...e}),r.appendChild(t),t},W_=()=>typeof navigator!="undefined"&&(navigator.language||"").toLowerCase().startsWith("de")?{drag:"Ziehen zum Drehen",both:"Berühren & ziehen"}:{drag:"Drag to turn",both:"Touch & drag"};function q_(r,e,t={}){t={intro:!0,interactive:!0,allowScroll:!0,hint:!0,background:!0,canvas:!1,...t};let n=matchMedia("(prefers-reduced-motion: reduce)").matches,i=e||{},s=Array.isArray(i.layers)?i.layers:[];Qo(r,{position:"relative",overflow:"hidden"});let a=Xa(r,{pointerEvents:"auto",touchAction:t.interactive?t.allowScroll?"pan-y":"none":"auto",userSelect:"none",WebkitUserSelect:"none",WebkitTouchCallout:"none"}),o=t.background&&i.bg&&i.bg.enabled,c=Xa(a,{background:o?F0(i.bg):"transparent"}),u=i.room&&i.room.on&&t.background?Uf(a,{mixBlendMode:Of[i.room.blend]||"normal"}):null,h=i.bgEl&&i.bgEl.on&&i.bgEl.svg&&t.background?Uf(a,{mixBlendMode:Of[i.bgEl.blend]||"normal"}):null,d=0,m=0;function v(){let Te=Math.min(2,devicePixelRatio||1),Je=Math.round(d*Te),Re=Math.round(m*Te);for(let[Se,Oe]of[[u,et=>k0(et,d,m,i.room,Math.max(.6,m/1080*1.6),i.room.color)],[h,et=>H0(et,d,m,i.bgEl,v)]]){if(!Se)continue;(Se.width!==Je||Se.height!==Re)&&(Se.width=Je,Se.height=Re);let et=Se.getContext("2d");et.setTransform(Te,0,0,Te,0,0),et.clearRect(0,0,d,m),Oe(et)}}let y=i.floor||{},x=y.shadow>.001?Xa(a,{inset:"auto",borderRadius:"50%",background:`radial-gradient(closest-side,${y.color||(i.dark?"rgba(0,0,0,.85)":"rgba(40,30,20,.42)")},transparent)`,opacity:"0"}):null,A=null,M=V_(),f=s.map(Te=>(Te.n?Te.n[M?1:0]:M?12e3:24e3)||12e3),H=f.reduce((Te,Je)=>Te+Je,0),F=H>V0(M)?V0(M)/H:1,D=Xa(a,{zIndex:"3"}),E=[],G=(Te,Je)=>({z:U_(Te/Je),zoom:i.camera&&i.camera.zoom||1,panX:(i.camera&&i.camera.x||0)*Je,panY:(i.camera&&i.camera.y||0)*Je}),J=null;s.forEach((Te,Je)=>{var et;let Re=Xa(a,{zIndex:"2",mixBlendMode:Of[Te.blend]||"normal",opacity:String((et=Te.opacity)!=null?et:1)}),Se={...Te.flat,...Array.isArray(t.heroImgs)?{hudHeroImgs:t.heroImgs}:{},intro:t.intro&&!t.canvas&&Te.flat.intro!==!1,interactive:t.interactive&&Te.flat.interactive!==!1,allowScroll:!!t.allowScroll},Oe=null;try{Oe=L0(Re,Se,{budget:Math.max(2e3,Math.round(f[Je]*F/100)*100),share:1,state:J,noIntro:t.canvas,alwaysVisible:t.canvas,onResize:G})}catch(zt){console.error("Phasik:",zt),Re.remove();return}!J&&Oe.getState&&(J=Oe.getState()),Oe.setTool&&Oe.setTool("rotate"),Oe.setHandles&&Oe.setHandles(!1),D.appendChild(Oe.hud),Oe.canvas.style.touchAction=a.style.touchAction,E.push({lay:Te,eng:Oe,wrap:Re})});let ee=E[E.length-1];E.forEach(Te=>{Te.wrap.style.pointerEvents=Te===ee&&t.interactive?"auto":"none"});let te=null,ne=!1;if(ee&&t.interactive){let Te=ee.eng.canvas,Je=Se=>({clientX:Se.clientX,clientY:Se.clientY,pointerType:Se.pointerType,shiftKey:Se.shiftKey,altKey:!1,type:"feed",pointerId:void 0});Te.addEventListener("pointerdown",Se=>{ne=!0,j(),!(E.length<2)&&(te=E.filter(Oe=>Oe!==ee).map(Oe=>Oe.eng),te.forEach(Oe=>Oe.feed.down(Je(Se))))}),Te.addEventListener("pointermove",Se=>{te&&te.forEach(Oe=>Oe.feed.move(Je(Se)))});let Re=Se=>{if(!te)return;let Oe=te;te=null,Oe.forEach(et=>et.feed.up(Je(Se)))};Te.addEventListener("pointerup",Re),Te.addEventListener("pointercancel",Re)}let ie=ee?ee.lay.flat:{},W=!!(ie.glitchOn||ie.scanOn||ie.touchEmber||ie.touchBolt||ie.touchStorm),Z=null;if(t.hint&&t.interactive&&ee){let Te=W_(),Je=W?Te.both:Te.drag;Z=Xa(a,{inset:"auto",left:"50%",bottom:"14px",transform:"translateX(-50%)",zIndex:"5",display:"flex",alignItems:"center",gap:"8px",padding:"7px 12px 7px 10px",borderRadius:"999px",font:"500 11px/1 ui-monospace, SFMono-Regular, Menlo, monospace",letterSpacing:".08em",textTransform:"uppercase",whiteSpace:"nowrap",color:i.dark?"#ECE6DB":"#1A1816",background:i.dark?"rgba(26,24,22,.55)":"rgba(236,230,219,.7)",backdropFilter:"blur(6px)",WebkitBackdropFilter:"blur(6px)",opacity:"0",transition:"opacity .6s ease"});let Re=document.createElement("span");if(Qo(Re,{width:"8px",height:"8px",borderRadius:"50%",background:"#E8461E",boxShadow:"0 0 0 0 rgba(232,70,30,.6)",animation:n?"none":"phasikPulse 1.6s ease-out infinite"}),Z.appendChild(Re),Z.appendChild(document.createTextNode(Je)),!document.getElementById("phasik-kf")){let Se=document.createElement("style");Se.id="phasik-kf",Se.textContent="@keyframes phasikPulse{0%{box-shadow:0 0 0 0 rgba(232,70,30,.55)}100%{box-shadow:0 0 0 10px rgba(232,70,30,0)}}",document.head.appendChild(Se)}setTimeout(()=>{Z&&!ne&&(Z.style.opacity="1")},t.canvas?0:t.intro&&!n?1800:400)}function j(){!Z||t.canvas||(Z.style.opacity="0")}let O=i.cglitch&&i.cglitch.on&&!n?Uf(a,{zIndex:"4",display:"none"}):null,de=()=>E[0]?E[0].eng.frame/60:0,ge=0,Me=!0,ae=0;function ke(){let Te=null;for(let Je of E){let Re=Je.eng.objBox&&Je.eng.objBox();Re&&(Te=Te?{x0:Math.min(Te.x0,Re.x0),y0:Math.min(Te.y0,Re.y0),x1:Math.max(Te.x1,Re.x1),y1:Math.max(Te.y1,Re.y1)}:Re)}return Te}function Ke(){if(ge=0,!Me)return;let Te=r.clientWidth,Je=r.clientHeight;(Te!==d||Je!==m)&&(d=Te,m=Je,v(),A=null);for(let Re of E){let Se=Re.lay.hull,Oe=Se&&Se.id!==Re.lay.id?E.find(et=>et.lay.id===Se.id):null;Re.eng.setHull&&Re.eng.setHull(Oe&&Oe.eng.hullState?Oe.eng.hullState():null,Oe?Se:null)}x&&++ae%3===0&&yt(),O&&he(),ge=requestAnimationFrame(Ke)}function yt(){var zt,le,ze,Ce,tt;let Te=ke();if(!Te)return;let Je=Math.max(24,Te.x1-Te.x0),Re=Math.max(24,Te.y1-Te.y0),Se={cx:(Te.x0+Te.x1)/2,w:Je*1.15*((zt=y.size)!=null?zt:1),bottom:Te.y1+Math.min(Je,Re)*(.06+.4*((le=y.gap)!=null?le:.5))};if(!A)A={...Se};else for(let Pe in Se)A[Pe]+=(Se[Pe]-A[Pe])*.18;let Oe=A,et=Math.max(6,Oe.w*(.12+.1*((ze=y.soft)!=null?ze:.5)));Qo(x,{left:Oe.cx-Oe.w/2+"px",top:Oe.bottom-et/2+"px",width:Oe.w+"px",height:et+"px",opacity:((i.dark?.85:.42)*((Ce=y.shadow)!=null?Ce:.85)/.85).toFixed(3),filter:`blur(${(2+((tt=y.soft)!=null?tt:.5)*Math.min(40,Oe.w*.08)).toFixed(1)}px)`})}function he(){var tt;let Te=N0(i.cglitch,de());if(!Te||!d||!m){O.style.display!=="none"&&(O.style.display="none",E.forEach(Pe=>Pe.wrap.style.visibility=""),D.style.visibility="");return}let Je=Math.min(1.5,devicePixelRatio||1,2600/d),Re=Math.round(d*Je),Se=Math.round(m*Je);(O.width!==Re||O.height!==Se)&&(O.width=Re,O.height=Se);let[Oe,et]=Gf("pfg",Re,Se);for(let Pe of E)et.globalAlpha=(tt=Pe.lay.opacity)!=null?tt:1,et.globalCompositeOperation=I0[Pe.lay.blend]||"source-over",et.drawImage(Pe.eng.canvas,0,0,Re,Se),et.globalAlpha=1,et.globalCompositeOperation="source-over",Pe.eng.hud&&Pe.eng.hud.width&&et.drawImage(Pe.eng.hud,0,0,Re,Se);let zt={x:0,y:0,w:Re,h:Se},le=ke(),ze=le?{x0:le.x0/d,y0:le.y0/m,x1:le.x1/d,y1:le.y1/m}:null,Ce=O.getContext("2d");Ce.setTransform(1,0,0,1,0,0),Ce.clearRect(0,0,Re,Se),Ce.drawImage(Oe,0,0),U0(i.cglitch,i.windDir||0,Ce,Re,Se,Te,{fg:Oe,bg:null,R:zt,box:ze}),O.style.display="block",E.forEach(Pe=>Pe.wrap.style.visibility="hidden"),D.style.visibility="hidden"}return ge=requestAnimationFrame(Ke),{get layers(){return E.length},destroy(){Me=!1,ge&&cancelAnimationFrame(ge),E.forEach(Te=>{try{Te.eng.destroy()}catch{}}),a.remove()}}}export{q_ as createPlayer};
