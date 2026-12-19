
import { setThree, T, D, cl, Classic, someone, world, indoor, grade, loadMouth, renderShot, loadFonts, mat, box, sign, texturize, direct, captions, life, loadChant, beatPose } from '../lib/blocky/index.js'
const CFG = {"slot": 1, "slug": "soup-float", "theme": "family", "chant": null, "worldKind": "suburb", "worldTheme": "sunny", "seed": 101, "roomKind": "living", "beats": [{"en": "Grandma has one strict kitchen rule Never stir her soup backwards ever", "actors": ["narrator", "grandma"], "face": "worried", "action": "point", "place": "in"}, {"en": "Or everyone floats for ten minutes I forgot and stirred it backwards", "actors": ["narrator", "grandma"], "face": "worried", "action": "stand", "place": "in"}, {"en": "The pot bubbled bright purple foam Grandma grabbed my spoon very quickly", "actors": ["narrator", "grandma"], "face": "worried", "action": "run", "place": "out"}, {"en": "Too late, my feet lifted up Dad floated past the kitchen window", "actors": ["narrator", "dad"], "face": "shock", "action": "jump", "place": "in"}, {"en": "Mom floated holding the laundry basket My sister bumped into the ceiling", "actors": ["mom", "sister"], "face": "scared", "action": "jump", "place": "in"}, {"en": "Grandma floated but kept cooking calmly She said pass me the salt", "actors": ["grandma", "narrator"], "face": "neutral", "action": "point", "place": "out"}, {"en": "The salt floated away from us Dad tried swimming through the air", "actors": ["narrator", "grandma", "dad"], "face": "smile", "action": "walk", "place": "in"}, {"en": "He crashed into the hanging pans Mom caught floating socks everywhere quickly", "actors": ["dad", "mom"], "face": "happy", "action": "jump", "place": "in"}, {"en": "My sister rode a floating chair I grabbed the fridge handle tightly", "actors": ["sister", "narrator"], "face": "scared", "action": "stand", "place": "out"}, {"en": "The fridge slowly lifted with me Grandma laughed and stirred soup again", "actors": ["narrator", "grandma"], "face": "happy", "action": "stand", "place": "in"}, {"en": "Now we floated even higher up Dad's hat floated onto Grandma's head", "actors": ["narrator", "sister", "dad", "grandma"], "face": "happy", "action": "jump", "place": "in"}, {"en": "She looked like a floating queen Then Grandma winked at me secretly", "actors": ["grandma", "narrator"], "face": "smile", "action": "wave", "place": "out"}, {"en": "She planned this floating dinner party Floating helps her reach high shelves", "actors": ["grandma", "narrator"], "face": "smile", "action": "jump", "place": "in"}, {"en": "She grabbed spices from top shelf Dad finally caught the floating salt", "actors": ["grandma", "dad"], "face": "happy", "action": "jump", "place": "in"}, {"en": "Mom served soup in floating bowls My sister sipped soup upside down", "actors": ["mom", "sister"], "face": "happy", "action": "jump", "place": "out"}, {"en": "I floated over to help Grandma We placed plates on ceiling carefully", "actors": ["narrator", "grandma"], "face": "happy", "action": "stand", "place": "in"}, {"en": "Dinner on ceiling tasted amazing tonight Then the soup timer dinged loudly", "actors": ["narrator", "mom", "grandma"], "face": "shock", "action": "stand", "place": "in"}, {"en": "Everyone slowly floated back down safely Dad landed inside the laundry basket", "actors": ["narrator", "mom", "dad"], "face": "shock", "action": "sit", "place": "out"}, {"en": "Mom landed holding all the socks Grandma landed perfectly in her chair", "actors": ["mom", "grandma"], "face": "smile", "action": "sit", "place": "in"}, {"en": "She smiled, same time tomorrow kids I grabbed spoon and stirred backwards", "actors": ["grandma", "narrator"], "face": "happy", "action": "point", "place": "in"}]}
const SKINS = ['#e6c3a5','#d3ab88','#b98b68','#8a6248','#f0c9a6','#c59a74']
const TOPS = ['#e2574c','#2e9c6a','#3d8bfd','#f2b233','#6c4bb5','#f06aa8','#14b8a6','#f97316']
const HAIRS = ['#231d1c','#5a3216','#3a2620','#111111','#7a4a22','#444444']
function roleScale(r){ return {narrator:.85,sister:.78,brother:.9,dad:1.1,mom:1.02,grandma:.95,grandpa:.97,teacher:1.05,principal:1.1,mayor:1.1,newkid:.88,friend:.88,candidate:.9,manager:.88,classmate:.88,neighbor:1,stranger:1.05}[r] ?? .92 }
function makeProp(slug){
  const g = new T.Group(); const B=(w,h,d,c,x,y,z)=>box(g,w,h,d,c,x,y,z)
  if(slug.includes('mouse')){ B(1.6,1,2.4,'#9aa0ad',0,.8,0); B(1,0.9,1,'#aab0bc',0,1.25,1.5); for(const s of[-1,1]){const e=new T.Mesh(new T.SphereGeometry(.42,16,12),mat('#c9ced6'));e.position.set(s*.5,1.95,1.35);g.add(e)} B(.16,.16,2.2,'#e8a7b8',0,.55,-2.1); for(const s of[-1,1]) B(.22,.22,.22,'#15151a',s*.28,1.4,2.02) }
  else if(slug.includes('brick')){ for(let i=0;i<12;i++) B(1.7,.62,.9, i%2?'#b5503c':'#c45a41', (i%3-1)*.18, .35+Math.floor(i/3)*.66, 0) }
  else if(slug.includes('shadow')){ const c='#101018'; B(1.7,2.1,.35,c,0,3.1,0); B(1.25,1.25,.35,c,0,4.85,0); for(const s of[-1,1]){B(.55,2.4,.35,c,s*.55,1.2,0); B(.5,2.2,.35,c,s*1.25,3.2,0)} for(const s of[-1,1]) B(.18,.18,.1,'#ffffff',s*.3,4.95,.22) }
  else if(slug.includes('photo')){ B(3.4,4.4,.18,'#f4f1e8',0,2.6,0); B(2.9,3.7,.1,'#26324a',0,2.75,.12); B(1.1,1.6,.12,'#0d0d14',0,2.1,.2); B(.85,.85,.12,'#0d0d14',0,3.45,.2); const s=sign('12:07',2.2,.8,'#101018','#ff4a3d',150); s.position.set(0,.55,.2); g.add(s) }
  else if(slug.includes('lunchbox')){ B(2.6,1.5,1.9,'#f2b233',0,.95,0); B(2.8,.35,2.1,'#e2574c',0,1.85,0); B(1.5,.3,.5,'#fff3d6',0,2.15,0); const e=new T.Mesh(new T.SphereGeometry(.48,18,14),mat('#ffffff')); e.position.set(.7,2.35,0); e.scale.y=.8; g.add(e) }
  else if(slug.includes('machine')){ B(3.2,3.4,2.4,'#c9a06a',0,1.9,0); B(2.2,.9,.15,'#2b2f3c',0,2.9,1.25); const s=sign('HOMEWORK',2.8,.8,'#fff3d6','#7a4a22',120); s.position.set(0,1.5,1.28); g.add(s); for(const x of[-1,0,1]) B(.42,.42,.2,['#e2574c','#2e9c6a','#3d8bfd'][x+1],x*.75,2.15,1.28) }
  else if(slug.includes('slippers')){ for(const s of[-1,1]){ B(.95,.35,2.3,'#f06aa8',s*.75,.35,0); B(.95,.55,.8,'#e2574c',s*.75,.65,.65) } }
  else if(slug.includes('honks')){ const s=sign('HONK!',3.4,1.6,'#ffd21f','#15151a',190); s.position.set(0,3.2,0); g.add(s); B(.35,2.6,.35,'#7a4a22',0,1.3,0) }
  else if(slug.includes('tok')){ B(1.3,1.1,3,'#3a2a1c',0,.75,.3); B(1.35,.45,3.2,'#15151a',0,.22,.3); B(1.25,1.5,1.1,'#5b4636',0,1.7,-.75) }
  else if(slug.includes('flower')){ B(.25,2.2,.25,'#2e9c6a',0,1.1,0); for(let i=0;i<6;i++){const a=i/6*Math.PI*2; const e=new T.Mesh(new T.SphereGeometry(.55,14,10),mat(i%2?'#f06aa8':'#ffd21f')); e.position.set(Math.cos(a)*.8,2.6+Math.sin(a)*.8,0); g.add(e)} const c=new T.Mesh(new T.SphereGeometry(.6,16,12),mat('#f97316')); c.position.set(0,2.6,.2); g.add(c) }
  else if(slug.includes('hat')){ B(3,.3,3,'#3d8bfd',0,1.2,0); B(1.8,1.4,1.8,'#2b5ea7',0,2,0); B(1.9,.4,1.9,'#ffd21f',0,1.5,0) }
  else if(slug.includes('moon')){ const m=new T.Mesh(new T.SphereGeometry(1.6,20,16),mat('#f4f1e8')); m.position.set(0,3,0); g.add(m); for(const sd of[-1,1]) B(.5,.14,.12,'#15151a',sd*.55,3.25,1.5) }
  else if(slug.includes('plant')){ B(1.6,1.3,1.6,'#b5503c',0,.7,0); B(.25,1.6,.25,'#2e9c6a',0,2,0); for(let i=0;i<5;i++){const e=new T.Mesh(new T.SphereGeometry(.6,12,10),mat('#35b56a')); e.position.set(Math.cos(i*1.26)*.8,3+ (i%2)*.5,Math.sin(i*1.26)*.4); g.add(e)} }
  else if(slug.includes('boom')){ const d=new T.Mesh(new T.CylinderGeometry(1.5,1.5,1.2,20),mat('#e2574c')); d.position.set(0,1.6,0); g.add(d); const s=sign('BOOM!',3.2,1.2,'#ffd21f','#15151a',170); s.position.set(0,3.6,0); g.add(s) }
  else if(slug.includes('backpack')){ B(2.2,2.8,1.4,'#6c4bb5',0,1.7,0); B(1.6,1.2,.5,'#f2b233',0,1.2,.85); B(1.8,.5,.2,'#ffffff',0,2.9,.75) }
  else if(slug.includes('floor')){ B(3,4.4,.25,'#8a93a6',0,2.4,0); B(.12,4.4,.1,'#3a3f4c',0,2.4,.16); const s=sign('13',1.6,1.1,'#101018','#ff4a3d',200); s.position.set(0,5.2,.2); g.add(s) }
  else if(slug.includes('spelling')){ const s=sign('ABC!',3.4,1.8,'#2e9c6a','#ffffff',180); s.position.set(0,3,0); g.add(s); B(.35,2.2,.35,'#7a4a22',0,1.1,0) }
  else if(slug.includes('cat')){ B(1.8,1.1,2.4,'#f2a541',0,.9,0); B(1.3,1.2,1.2,'#f6b25c',0,1.9,1.3); for(const sd of[-1,1]) B(.4,.7,.15,'#f6b25c',sd*.45,2.8,1.2); B(.16,.16,1.8,'#f2a541',0,1.3,-1.9) }
  else { const s=sign('PAK!',3.2,1.7,'#3d8bfd','#ffffff',190); s.position.set(0,3.1,0); g.add(s); for(const sd of[-1,1]) B(.8,1.5,.3,'#f0c9a6',sd*.75,1.4,0) }
  g.userData.carried = true; texturize(g); return g
}
export default {
  async create({ THREE, scene }) {
    setThree(THREE); await loadFonts()
    const w = world({ kind: CFG.worldKind, theme: CFG.worldTheme, seed: CFG.seed }); scene.add(w.root); scene.fog = w.fog
    const room = indoor({ kind: CFG.roomKind, at: [400,0,0], seed: CFG.seed+7, night: CFG.theme==='horror' }); scene.add(room)
    const S = { mouth: await loadMouth(), mood: w.mood, cast: {}, all: [] }
    const roles = [...new Set(CFG.beats.flatMap(b=>b.actors))]
    if(!roles.includes('narrator')) roles.unshift('narrator')
    roles.forEach((r,i)=>{
      const c = Classic({ name:r, skin:SKINS[(i+CFG.slot)%SKINS.length],
        top:{ kind: r==='mayor'||r==='principal' ? 'suit' : (i%3===0?'hoodie':i%3===1?'jacket':'tee'), color:TOPS[(i*2+CFG.slot)%TOPS.length], print:'none' },
        pants:{ kind: r==='grandma'||r==='mom'||r==='sister' ? 'skirt':'jeans', color:'#2b2f3c', shoes:'#f2f2f2', sole:'#22242c' },
        hair:{ style: r==='grandma'||r==='mom'?'bun':r==='grandpa'?'none':r==='teacher'||r==='sister'?'long':i%2?'messy':'swept', color: r==='grandma'||r==='grandpa'?'#d8d8d8':HAIRS[(i+CFG.slot)%HAIRS.length] },
        scale: roleScale(r), seed: CFG.slot*31+i*7 })
      if(r==='grandma') c.wear('glasses'); if(r==='grandpa') c.wear('beard'); if(r==='principal') c.wear('glasses')
      if(r==='mayor') c.wear('tophat'); if(r==='sister') c.wear('bow'); if(r==='narrator') c.wear('backpack')
      scene.add(c.root); S.cast[r]=c; S.all.push(c)
    })
    S.prop = makeProp(CFG.slug); scene.add(S.prop)
    S.L = life(w, { people: 0, cars: 0, seed: CFG.seed, stage: [[0,0,18]] }); scene.add(S.L.root)
    if(CFG.chant) { try { S.chant = await loadChant(new RegExp('^'+CFG.chant,'i')) } catch(e) { S.chant = null } }
    return S
  },
  update(env) {
    const { state:S, globalT:t, index:k, raw, dur } = env
    const beat = CFG.beats[Math.min(k, CFG.beats.length-1)]
    const d = direct(env, [...S.all, ...S.L.people])
    const origin = beat.place==='in' ? [400,0,9] : [0,0,0]
    // QA fix 2026-12-19 (batch-04 slot 1 soup-float & slot 10 spoon-ting REFUSED):
    // second actor farther away and facing front, lower jump away from them
    // facing the camera, tighter chant arms, medium shot always (wide indoor
    // let camClear move the camera and pushed grandma's face out of shot).
    const SAFE = CFG.slug==='soup-float' || CFG.slug==='spoon-ting'
    const spots = SAFE ? [[0,0],[7.2,-3.4],[-7.2,-3.4],[3.4,-7],[-3.4,-7],[0,-11]]
                       : [[0,0],[4.9,-2.2],[-4.9,-2.2],[2.6,-6],[-2.6,-6],[0,-10]]
    let actors = beat.actors.filter(r=>S.cast[r]); if(actors.includes('narrator')) actors = ['narrator', ...actors.filter(r=>r!=='narrator')]; actors = actors.slice(0,2)
    const focus = S.cast[actors[0]||'narrator']
    const words = beat.en.replace(/[^A-Za-z0-9' ]/g,'').split(/\s+/).filter(Boolean)
    const mid = words[Math.floor(words.length/2)] || words[0]
    let n = 0; try { n = d.cut(mid.toLowerCase()) } catch(e) {}
    actors.forEach((r,i)=>{
      const c = S.cast[r], [sx,sz] = spots[i%spots.length]
      const face = i===0 ? beat.face : (beat.face==='scared'||beat.face==='shock' ? 'oh' : 'smile')
      if(i===0 && beat.action==='walk') d.walkTo(c, [origin[0]+sx-2.5, origin[2]+sz+3], [origin[0]+sx, origin[2]+sz], face, 3.2)
      else if(i===0 && beat.action==='jump') { if(SAFE) d.jump(c, [origin[0]+sx,0,origin[2]+sz], [origin[0]+sx-1.2,null,origin[2]+sz], .25, {height:1.1, turn:0})
        else d.jump(c, [origin[0]+sx,0,origin[2]+sz], [origin[0]+sx+1.5,null,origin[2]+sz], .25, {height:2.6}) }
      else d.show(c, origin[0]+sx, 0, origin[2]+sz, SAFE?0:(i===0?0:(i%2?-22:22)), face)
      if(i===0 && beat.action==='hop') d.hop(c)
      if(i===0 && beat.action==='point') c.pose({armR:[95,0], head:[0,-8,0]})
      if(beat.action==='chant'){ if(S.chant && !SAFE) beatPose(c, S.chant.phase(t));
        else if(SAFE) c.pose({armL:[122+Math.sin(t*10)*14,24], armR:[122-Math.sin(t*10)*14,24]})
        else c.pose({armL:[150+Math.sin(t*10)*25,14], armR:[150-Math.sin(t*10)*25,14]}) }
      if(i===0 && !(SAFE && (beat.action==='jump' || beat.action==='chant'))) d.pop(c)
    })
    const narrator = S.cast['narrator']
    if(actors.includes('narrator')) d.talk(narrator); else d.talk(focus)
    // prop: grows / closes in as the story escalates
    const prog = (k+1)/CFG.beats.length
    S.prop.visible = beat.action!=='vanish'
    const pScale = CFG.slug.includes('mouse') ? .45+prog*2.6 : CFG.slug.includes('shadow')||CFG.slug.includes('photo') ? .7+prog*.9 : 1
    S.prop.scale.setScalar(pScale)
    const px = origin[0]+(CFG.slug.includes('shadow')||CFG.slug.includes('photo') ? -4.6+prog*1.4 : -4.3)
    if(beat.action==='appear') d.appear(S.prop, .2, { pos:[px,0,origin[2]-2.5] })
    else S.prop.position.set(px, CFG.slug.includes('slippers')?Math.abs(Math.sin(t*7))*.5:0, origin[2]-2.5)
    if(CFG.slug.includes('slippers')) S.prop.rotation.y = Math.sin(t*3)*.5
    if(beat.action==='shake') d.shake(.3,.5)
    const num = (beat.en.match(/\b(\d+)\b/)||[])[1]
    if(num && (k===CFG.beats.length-1 || !CFG.beats.slice(0,k).some(b=>b.en.includes(num)))) d.big(Number(num))
    if(!SAFE && (beat.action==='jump' || beat.action==='hop' || beat.action==='chant')) d.shot('wide', focus, {side:10})
    else d.shot('medium', focus, SAFE?{side:8, lens:56}:{side: n===0?12:-14})
    S.tone = CFG.theme==='horror' ? 'night' : 'none'
    S.L.step(t); S.mood(CFG.theme==='horror'?'dusk':'day', [origin[0],0,origin[2]]); d.done()
  },
  render({ renderer, scene, camera, state }) { renderer.toneMapping = T.NoToneMapping; renderShot(renderer, scene, camera, { dof: state.dof }) },
  overlay(env) { grade(env.ctx, env.W, env.H, { look: env.state.tone ?? 'none' }); captions(env) },
}
