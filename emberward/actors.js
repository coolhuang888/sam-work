function vines(){
 let strands=''
 for(let j=0;j<2;j++){
 let flip=j%2,y=j*6,d='M16 108 Q-2 82 39 77 C102 69 96 54 50 50 S4 34 32 '+(10+y)
 let leaves=''
 for(let [x,h,a] of [[19,90,-40],[35,78,36],[68,70,-23],[81,60,47],[49,50,-20],[21,38,-65],[25,25,10]])leaves+='<g transform="translate('+x+' '+h+') rotate('+(a+j*13)+')"><g class="leaf" style="animation-delay:'+((103-h)*6+j*35)+'ms"><path d="M0 0Q-12 -7 3 -21Q13 -8 0 0" fill="#45740c" stroke="#18320a"/><path d="M0 0Q-6 -8 3 -21L0 -3" fill="#b7e74c"/><path d="M1 -4L5 -9M0 -9L-3 -12" stroke="#d8f06e"/></g></g>'
 strands+='<g transform="translate('+(flip?100:0)+' '+y+') scale('+(flip?-1:1)+' 1)">'+['#14230a','#517a17','#b0c44a'].map((color,i)=>'<path class="tendril" style="animation-delay:'+j*60+'ms" d="'+d+'" transform="translate(0 '+(-i)+')" pathLength="1" stroke="'+color+'" stroke-width="'+[7,4,1.3][i]+'" fill="none"/>').join('')+leaves+'</g>'
 }
 return '<svg class="roots" viewBox="0 0 100 110">'+strands+'</svg>'
}
function flames(){const lite=typeof emberLite==='function'&&emberLite();return '<div class="burning"><i></i>'+(lite?'':'<i></i>')+range(lite?1:4).map(i=>'<b style="left:'+(i*26)+'%;animation-delay:-'+i*.39+'s"></b>').join('')+'</div>'}
function actor(u){
 const original=u,custom=typeof battleArtMarkup==='function'?battleArtMarkup(u):'';const color=tint(u.i),lite=typeof emberLite==='function'&&emberLite();u={...u,i:art[u.i]??u.i}
 return (custom||('<div class="miniature m'+u.i+'" style="filter:hue-rotate('+color+'deg);--delay:-'+((performance.now()/1000+u.k*.73)%2.6)+'s">'+(!lite&&postureRig[u.i]?articulated(u):'<img src="u'+u.i+'.webp" alt="">')+'</div>'))+(original.s?'<i class="aegis"></i>':'')+(u.root?vines():'')+(u.burn?flames():'')
}

// Source-pixel pivots. Rigid pieces follow the joint, never the UI or the floor.
const postureRig={
 0:[360,341,3.6,[342,102],[[163,151,-4,'M172 135L282 101 360 83V121L177 165Z']]],
 1:[286,360,4.2,[235,50],[[167,113,2,'M157 71L238 42 276 62 280 204 245 305 171 192 165 132 184 118 175 97Z']]],
 2:[360,356,3.3,[327,94],[[174,63,6,'M174 40L172 67 130 91 109 128 40 139 33 60Z']]],
 3:[360,327,2.8,[342,56],[[185,99,-3,'M192 92L360 36V76L213 102 192 105Z']]],
 4:[360,351,4.6,[282,34],[[259,104,3,'M243 102L237 0H328L268 110Z']]],
 5:[360,302,3.9,[324,128],[[262,103,-4,'M245 87L248 22 360 29V177L268 161 266 130 284 111Z']]],
 6:[360,237,5,[339,37],[[180,157,8,'M180 157m-66 0a66 66 0 1 0 132 0a66 66 0 1 0 -132 0Z']]],
 7:[336,360,2.1,[305,164],[[195,157,-12,'M190 117L213 146 245 148 327 42 319 0H191L190 106Z'],[203,165,15,'M0 0H182L185 110 205 147 194 184 131 212 0 208Z']]],
 12:[360,358,3.2,[314,104],[[261,159,4,'M264 137L279 80 360 85V239L242 224 264 177 297 154Z']]],
 13:[347,360,5.2,[259,109],[[263,131,-4,'M266 140L279 133 347 146V283H284L250 179Z']]],
 14:[343,360,4.4,[104,47],[[107,121,-3,'M92 121L22 0H151L138 82 112 111Z']]],
 15:[360,354,3.8,[333,244],[[190,202,-4,'M201 187L360 221V268L197 219Z']]]
}
let rigSerial=0
function articulated(u){
 const [w,h,period,gem,parts]=postureRig[u.i],key='joint'+(++rigSerial),delay=-(performance.now()/1000+u.k*.417)%period
 const defs=parts.map((a,j)=>'<clipPath id="'+key+j+'"><path d="'+a[3]+'"/></clipPath>').join('')
 const root='M0 0H'+(u.i===4?329:w)+'V'+h+'H0Z'+parts.map(a=>a[3]).join('')
 const layer='<use href="#'+key+'art"/>'
 const joints=parts.map(([x,y,angle],j)=>'<g class="hinge" style="transform-origin:'+x+'px '+y+'px;--swing:'+angle+'deg;--lag:'+(delay-j*.11)+'s"><g clip-path="url(#'+key+j+')">'+layer+'</g></g>').join('')
 const glint=u.i===7?'':'<g class="weaponLight" style="transform-origin:'+gem[0]+'px '+gem[1]+'px"><path transform="translate('+gem.join(' ')+')" fill="#fff5c4" d="M0 -17L2 -2 14 0 2 2 0 17 -2 2 -14 0 -2 -2Z"/></g>'
 return '<svg class="poseRig" aria-hidden="true" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="xMidYMax meet" style="--cycle:'+period+'s;--offset:'+delay+'s"><defs><image id="'+key+'art" width="'+w+'" height="'+h+'" href="u'+u.i+'.webp"/>'+defs+'<clipPath id="'+key+'base"><path clip-rule="evenodd" d="'+root+'"/></clipPath></defs><g class="stance"><g clip-path="url(#'+key+'base)">'+layer+'</g>'+joints+glint+'</g></svg>'
}
