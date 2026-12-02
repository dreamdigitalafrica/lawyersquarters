(function(){
 'use strict';
 const panel=document.createElement('fieldset');panel.className='placement-panel';
 panel.innerHTML='<legend>Website placement</legend><p>Choose where this published story appears. Leave an image blank to use its cover. Lower display-order numbers appear first. All published stories also appear in the blog listing.</p><label>Display order<input id="placement-order" type="number" min="0" max="9999" value="100"></label><div class="placement-options"></div>';
 const options=panel.querySelector('.placement-options');
 LQ_SECTIONS.forEach(([key,label])=>{const row=document.createElement('div');row.className='placement-option';row.dataset.section=key;row.innerHTML='<label class="placement-check"><input type="checkbox" data-placement="'+key+'">'+label+'</label><label>Section image (optional)<input type="url" data-placement-image="'+key+'" placeholder="https://… or use Upload"><small>Only changes the photo in this section, not the article cover.</small></label><label>Upload section image<input type="file" accept="image/jpeg,image/png,image/webp" data-placement-upload="'+key+'"></label>';options.append(row);});
 document.querySelector('#post-form .actions').before(panel);
 window.LQ_PLACEMENT_EDITOR={
  load(post){document.getElementById('placement-order').value=Number.isFinite(post.displayOrder)?post.displayOrder:100;LQ_SECTIONS.forEach(([key])=>{const setting=(post.placements||{})[key];document.querySelector('[data-placement="'+key+'"]').checked=!!setting;document.querySelector('[data-placement-image="'+key+'"]').value=setting&&setting.image||'';});},
  read(){const placements={};LQ_SECTIONS.forEach(([key])=>{if(!document.querySelector('[data-placement="'+key+'"]').checked)return;const image=document.querySelector('[data-placement-image="'+key+'"]').value.trim();if(image){const url=new URL(image);if(url.protocol!=='https:')throw Error('Section images must use HTTPS.');}placements[key]={image};});return{placements,displayOrder:Number(document.getElementById('placement-order').value)||0};}
 };
})();
