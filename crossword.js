// The small crosswords on the article pages. Everything readable (grid, clues, solution) is already in the HTML;
// this adds selecting, moving, letter keys, Check and Clear. No text-transform anywhere: letters are upper-cased
// here with the rules of the answer language (Turkish i -> İ, ı -> I).
document.querySelectorAll('[data-crossword]').forEach((root)=>{
  const data=JSON.parse(root.querySelector('[data-puzzle]').textContent);
  const {lang,alphabet,words,text}=data;
  const inputs=[...root.querySelectorAll('.cw-grid input')];
  const at=(row,col)=>inputs.find((i)=>+i.dataset.row===row&&+i.dataset.col===col);
  const now=root.querySelector('[data-now]'),status=root.querySelector('[data-status]');
  words.forEach((w)=>{
    w.cells=[...w.answer].map((_,i)=>w.dir==='across'?at(w.row,w.col+i):at(w.row+i,w.col));
    w.item=root.querySelector(`[data-word="${w.number}-${w.dir}"]`);
  });
  const answer=new Map();
  words.forEach((w)=>w.cells.forEach((cell,i)=>answer.set(cell,[...w.answer][i])));
  const wordAt=(cell,dir)=>words.find((w)=>w.dir===dir&&w.cells.includes(cell));
  const other=(dir)=>dir==='across'?'down':'across';
  let active=words[0].cells[0],dir=words[0].dir;

  // One typed character as a grid letter, or '' if this language has no such letter. As in the app, an accent the
  // keyboard lacks is dropped (é in German -> E), but A never stands in for Á.
  const toGrid=(typed)=>{
    const upper=(lang==='de'?typed.replace('ß','ẞ'):typed).normalize('NFC').toLocaleUpperCase(lang);
    if([...upper].length!==1)return '';
    if(alphabet.includes(upper))return upper;
    const plain=upper.normalize('NFD')[0];
    return alphabet.includes(plain)?plain:'';
  };

  const render=()=>{
    if(!wordAt(active,dir))dir=other(dir);
    const word=wordAt(active,dir);
    inputs.forEach((i)=>{i.classList.toggle('in-word',word.cells.includes(i));i.classList.toggle('is-active',i===active);i.tabIndex=i===active?0:-1;});
    words.forEach((w)=>w.item.classList.toggle('is-on',w===word));
    now.textContent=`${word.number} ${text[word.dir]}: `;
    const clue=document.createElement('span');
    clue.lang=data.clueLang;clue.textContent=word.clue;
    now.append(clue,` (${word.cells.length})`);
  };
  const select=(cell,newDir)=>{
    active=cell;
    if(newDir)dir=newDir;
    render();
    if(document.activeElement!==cell)cell.focus({preventScroll:true});
    cell.select();
  };
  const unmark=(cell)=>{cell.removeAttribute('aria-invalid');status.textContent='';};
  const put=(cell,letter)=>{cell.value=letter;cell.dataset.letter=letter;unmark(cell);};
  const step=(by)=>{
    const {cells}=wordAt(active,dir);
    const next=cells[cells.indexOf(active)+by];
    if(next)select(next);
    return Boolean(next);
  };
  const write=(cell,letter)=>{put(cell,letter);if(!step(1))cell.select();};
  const move=(axis,by)=>{
    const [row,col]=[+active.dataset.row,+active.dataset.col];
    for(let i=1;i<Math.max(data.width,data.height);i++){
      const cell=axis==='across'?at(row,col+by*i):at(row+by*i,col);
      if(cell){select(cell,wordAt(cell,axis)?axis:dir);return;}
    }
    if(wordAt(active,axis))select(active,axis);
  };

  inputs.forEach((cell)=>{
    let again=false;
    cell.removeAttribute('maxlength');
    cell.dataset.letter='';
    cell.addEventListener('pointerdown',()=>{again=document.activeElement===cell;});
    cell.addEventListener('focus',()=>{if(active!==cell){active=cell;}render();cell.select();});
    cell.addEventListener('click',()=>{if(again&&wordAt(cell,other(dir)))select(cell,other(dir));again=false;});
    cell.addEventListener('input',(e)=>{
      if(!cell.value){put(cell,'');return;}
      const letter=toGrid([...(e.data||cell.value).normalize('NFC')].pop()||'');
      if(letter){
        if(document.activeElement===cell)write(cell,letter);else put(cell,letter);
      }else if(!e.isComposing)cell.value=cell.dataset.letter; // an accent key waits for its letter
    });
    cell.addEventListener('compositionend',()=>{cell.value=cell.dataset.letter;});
    cell.addEventListener('keydown',(e)=>{
      if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;
      const arrows={ArrowRight:['across',1],ArrowLeft:['across',-1],ArrowDown:['down',1],ArrowUp:['down',-1]};
      if(arrows[e.key])move(...arrows[e.key]);
      else if(e.key===' '){if(wordAt(cell,other(dir)))select(cell,other(dir));}
      else if(e.key==='Backspace'){if(!cell.value)step(-1);put(active,'');}
      else if(e.key==='Delete')put(cell,'');
      else return;
      e.preventDefault();
    });
  });
  words.forEach((w)=>w.item.querySelector('label').addEventListener('click',(e)=>{
    e.preventDefault();
    select(w.cells.find((c)=>!c.value)||w.cells[0],w.dir);
  }));
  root.querySelectorAll('[data-letter-key]').forEach((key)=>{
    key.addEventListener('pointerdown',(e)=>e.preventDefault()); // keep the focus, and the phone keyboard, in the grid
    key.addEventListener('mousedown',(e)=>e.preventDefault());
    key.addEventListener('click',()=>{const cell=active;select(cell);write(cell,key.dataset.letterKey);});
  });
  root.querySelector('[data-check]').addEventListener('click',()=>{
    let wrong=0,empty=0;
    inputs.forEach((cell)=>{
      const bad=Boolean(cell.value)&&cell.value!==answer.get(cell);
      if(bad)cell.setAttribute('aria-invalid','true');else cell.removeAttribute('aria-invalid');
      wrong+=bad;empty+=!cell.value;
    });
    status.textContent=wrong||empty?[wrong&&`${text.wrong}: ${wrong}.`,empty&&`${text.empty}: ${empty}.`].filter(Boolean).join(' '):text.done;
  });
  root.querySelector('[data-clear]').addEventListener('click',()=>{
    inputs.forEach((cell)=>put(cell,''));
    active=words[0].cells[0];dir=words[0].dir;
    render();
  });
  root.querySelectorAll('[hidden]').forEach((node)=>{node.hidden=false;});
  render();
});
