const outsoles = {
  molded: {
    status: 'STARTER KIT',
    name: 'Molded studs',
    copy: 'A molded stud pattern for dirt and natural grass, where molded cleats are permitted.'
  },
  turf: {
    status: 'STARTER KIT',
    name: 'Turf tread',
    copy: 'Short rubber nubs designed for artificial turf and training surfaces that call for turf shoes.'
  },
  metal: {
    status: 'ADDITIONAL OUTSOLE CONCEPT',
    name: 'Metal spikes',
    copy: 'A metal spike option for natural fields and leagues that permit metal. The proposed starter kit includes molded and turf outsoles.'
  }
};

function connectSelector(controlAttribute, shotAttribute, onChange) {
  const controls = document.querySelectorAll(`[${controlAttribute}]`);
  const shots = document.querySelectorAll(`[${shotAttribute}]`);

  function select(selected) {
    for (const button of controls) {
      button.setAttribute('aria-pressed', String(button.getAttribute(controlAttribute) === selected));
    }
    for (const shot of shots) {
      shot.setAttribute('aria-hidden', String(shot.getAttribute(shotAttribute) !== selected));
    }
  }

  for (const control of controls) {
    control.addEventListener('click', () => {
      const selected = control.getAttribute(controlAttribute);
      select(selected);
      onChange?.(selected);
    });
  }
}

connectSelector('data-outsole', 'data-outsole-shot', (selected) => {
  const outsole = outsoles[selected];
  document.querySelector('#outsole-status').textContent = outsole.status;
  document.querySelector('#outsole-name').textContent = outsole.name;
  document.querySelector('#outsole-copy').textContent = outsole.copy;
});

const swapSection = document.querySelector('#mechanism');
const swapVisual = swapSection.querySelector('.mechanism-visual');
const steps = swapSection.querySelectorAll('[data-step]');
const shots = swapSection.querySelectorAll('[data-step-shot]');
const stepDuration = 5000;
const visibleThreshold = 0.55;
let stepIndex = 0;
let inView = false;
let stopped = false;
let stepTimer;

function showSwapStep(index) {
  stepIndex = index;
  const selected = steps[index];
  for (const step of steps) {
    step.setAttribute('aria-pressed', String(step === selected));
  }
  for (const shot of shots) {
    shot.setAttribute('aria-hidden', String(shot.dataset.stepShot !== selected.dataset.step));
  }
}

function scheduleNextStep() {
  window.clearTimeout(stepTimer);
  if (stopped || !inView || document.hidden) return;

  stepTimer = window.setTimeout(() => {
    showSwapStep(stepIndex + 1);
    if (stepIndex === steps.length - 1) stopPlayback();
    else scheduleNextStep();
  }, stepDuration);
}

const swapObserver = new IntersectionObserver(([entry]) => {
  inView = entry.intersectionRatio >= visibleThreshold;
  scheduleNextStep();
}, { threshold: visibleThreshold });

function stopPlayback() {
  stopped = true;
  window.clearTimeout(stepTimer);
  swapObserver.disconnect();
}

swapObserver.observe(swapVisual);
document.addEventListener('visibilitychange', scheduleNextStep);
steps.forEach((step, index) => {
  step.addEventListener('click', () => showSwapStep(index));
});
swapSection.addEventListener('click', stopPlayback);
swapVisual.addEventListener('keydown', (event) => {
  if (!stopped && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    stopPlayback();
  }
});

const dialog = document.querySelector('#feedback-dialog');
const form = document.querySelector('#feedback-form');
const status = document.querySelector('#feedback-status');

for (const button of document.querySelectorAll('[data-feedback]')) {
  button.addEventListener('click', () => dialog.showModal());
}
dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const responses = new FormData(form);
  const timestamp = new Date().toISOString();
  const feedback = [
    'Fieldshift concept feedback',
    `Date: ${timestamp}`,
    `Role: ${responses.get('role')}`,
    `\nLast field change and footwear:\n${responses.get('footwear').trim() || '(left blank)'}`,
    `\nWhat would you need to see before trying this cleat?\n${responses.get('concern').trim()}`
  ].join('\n');

  const url = URL.createObjectURL(new Blob([feedback], { type: 'text/plain;charset=utf-8' }));
  const download = document.createElement('a');
  download.href = url;
  download.download = `fieldshift-feedback-${timestamp.replaceAll(':', '-').slice(0, 19)}.txt`;
  document.body.append(download);
  download.click();
  download.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  form.reset();
  status.textContent = 'Download requested. Check your browser’s Downloads folder.';
  status.hidden = false;
});

// Local demonstration shopping bag; no payment or customer data.
const prices = {kit:{Youth:8999,Adult:13999},outsole:{Youth:2499,Adult:3499},shoe:{Youth:6499,Adult:9999}};
const money = cents => `$${(cents/100).toFixed(2)}`;
const bag = [];
const bagDialog = document.querySelector('#bag-dialog');
function renderBag(){
  document.querySelector('#bag-count').textContent = bag.length;
  document.querySelector('#bag-total').textContent = money(bag.reduce((sum,item)=>sum+item.total,0));
  const list = document.querySelector('#bag-items');list.replaceChildren();
  if(!bag.length){list.textContent='Your bag is empty.';return;}
  bag.forEach((item,i)=>{
    const row=document.createElement('div');row.className='bag-line';
    const left=document.createElement('div'), right=document.createElement('div');
    const name=document.createElement('strong');name.textContent=item.name;
    const details=document.createElement('small');details.textContent=item.details;
    const remove=document.createElement('button');remove.type='button';remove.textContent='Remove';remove.addEventListener('click',()=>{bag.splice(i,1);renderBag();});
    left.append(name,details,remove);right.textContent=money(item.total);row.append(left,right);list.append(row);
  });
}
function configureShop(form){
  const type=form.dataset.product, age=form.elements.age, size=form.elements.size, extra=form.elements.extra;
  function total(){return prices[type][age.value]+(type==='kit'&&extra.value!=='none'?prices.outsole[age.value]:0);}
  function refreshPrice(){form.querySelector('[data-price]').textContent=money(total());}
  function resetOptions(){
    size.replaceChildren(new Option('Select size',''));
    const range=age.value==='Youth'?[1,2,3,4,5,6]:[7,8,9,10,11,12,13];
    range.forEach(n=>size.add(new Option(String(n),String(n))));
    if(extra){extra.replaceChildren();if(type==='kit')extra.add(new Option('No extra set','none'));
      ['Molded','Turf','Metal'].forEach(n=>extra.add(new Option((n==='Metal'?'Metal spikes (where permitted)':n)+(type==='kit'?` (+${money(prices.outsole[age.value])})`:''),n)));}
    refreshPrice();form.querySelector('[data-added]').textContent='';
  }
  age.addEventListener('change',resetOptions);extra?.addEventListener('change',refreshPrice);resetOptions();
  form.addEventListener('submit',event=>{event.preventDefault();
    const names={kit:'Starter kit',outsole:'Replacement outsole set',shoe:'Replacement shoes'};
    const details=`US size ${size.value}`+(type==='kit'?` · Molded + turf included${extra.value==='none'?'':` · Extra ${extra.value.toLowerCase()} set`}`:type==='outsole'?` · ${extra.value}`:' · No outsoles');
    bag.push({name:`${age.value} ${names[type]}`,details,total:total()});renderBag();form.querySelector('[data-added]').textContent='Added to your demo bag.';bagDialog.showModal();
  });
}
document.querySelectorAll('[data-product]').forEach(configureShop);
document.querySelectorAll('[data-bag]').forEach(b=>b.addEventListener('click',()=>{renderBag();bagDialog.showModal();}));
bagDialog.querySelector('.close-dialog').addEventListener('click',()=>bagDialog.close());
document.querySelector('#continue-shop').addEventListener('click',()=>bagDialog.close());

const sports = {
 baseball: ['INITIAL PRODUCT CONCEPT','Fieldshift Baseball','Molded studs for dirt and grass, turf tread for artificial surfaces, and optional metal spikes where permitted.','Molded · Turf · Metal'],
 soccer: ['FUTURE PRODUCT CONCEPT','Fieldshift Soccer','A proposed soccer-specific shoe with interchangeable traction for natural grass and artificial surfaces.','Firm ground · Artificial grass · Turf'],
 football: ['FUTURE PRODUCT CONCEPT','Fieldshift Football','A proposed American football-specific shoe with interchangeable traction for grass and artificial surfaces.','Molded grass studs · Artificial turf traction']
};
const sportButtons = document.querySelectorAll('[data-sport]');
for (const button of sportButtons) button.addEventListener('click', () => {
 const sport = button.dataset.sport;
 sportButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
 ['status','name','copy','options'].forEach((field,i) => document.querySelector('#sport-'+field).textContent = sports[sport][i]);
 const action = document.querySelector('#sport-action');
 action.textContent = sport === 'baseball' ? 'Shop baseball starter kits' : 'See how the swap works';
 action.href = sport === 'baseball' ? '#kit' : '#mechanism';
});
