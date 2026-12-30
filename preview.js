/* Skip known WebGL2-only previews when the visitor's browser cannot render them. */
const previews = document.querySelectorAll('iframe[data-webgl-src]');
if(previews.length){
  let gl=null;
  try{gl=document.createElement('canvas').getContext('webgl2')}catch(e){}
  const ready=Boolean(gl);
  if(gl){try{gl.getExtension('WEBGL_lose_context')?.loseContext()}catch(e){}}
  for(const frame of previews){
    if(ready){frame.src=frame.dataset.webglSrc}
    else{const notice=document.createElement('div');notice.className='preview-fallback';notice.textContent='3D preview requires WebGL 2.';notice.setAttribute('role','status');frame.replaceWith(notice)}
  }
}
