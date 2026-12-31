import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Heart, Target, Dumbbell, Sprout, Star } from 'lucide-react'
import frameOneBackground from './assets/frame1.png'
import frameTwoBackground from './assets/frame2.png'
import frameThreeBackground from './assets/frame3.png'
import couplePhoto from './assets/couple-photo.jpeg'
import frameFourBackground from './assets/frame4.png'
import frameFiveBackground from './assets/frame5.png'
import './App.css'

const wishes = [
  { title: 'Bigger\nSuccess', icon: Target, note: 'May every brave step open a beautiful new door.' },
  { title: 'Endless\nHappiness', icon: Heart, note: 'May your days be full of little reasons to smile.' },
  { title: 'Good\nHealth', icon: Dumbbell, note: 'May you feel strong, peaceful, and cared for.' },
  { title: 'Personal\nGrowth', icon: Sprout, note: 'May you keep becoming more wonderfully you.' },
  { title: 'All Your\nDreams', icon: Star, note: 'May the things you hope for find their way to you.' },
]

function Button({ children, onClick, quiet = false }) { return <motion.button type="button" className={`nav-button ${quiet ? 'quiet' : ''}`} whileHover={{ scale: 1.05 }} whileTap={{ scale: .96 }} onClick={onClick}>{children}</motion.button> }

function frameFromRoute() {
  const match = window.location.pathname.match(/^\/frame\/([1-5])\/?$/)
  if (match) return Number(match[1]) - 1
  window.history.replaceState(null, '', '/frame/1')
  return 0
}

function App() {
  const [frame, setFrame] = useState(frameFromRoute)
  const [selectedWish, setSelectedWish] = useState(null)
  const navigateTo = (nextFrame) => {
    const target = `/frame/${nextFrame + 1}`
    if (window.location.pathname !== target) window.history.pushState(null, '', target)
    setFrame(nextFrame)
  }
  const move = (direction) => navigateTo(direction === -4 ? 0 : Math.max(0, Math.min(4, frame + direction)))

  useEffect(() => {
    const handlePopState = () => setFrame(frameFromRoute())
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  return <main className="experience">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <AnimatePresence mode="wait">
      <motion.section key={frame} className={`frame frame-${frame + 1}`} initial={{ opacity: 0, scale: 1.035, filter: 'blur(14px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, scale: .985, filter: 'blur(12px)' }} transition={{ duration: .65, ease: [0.22, 1, .36, 1] }}>
        <div className="stars" />
        <div className={`animated-lights lights-${frame + 1}`} aria-hidden="true" />
        <div className={`animated-fireworks fireworks-${frame + 1}`} aria-hidden="true">{(frame === 0 ? [[15, 25], [87, 16]] : frame === 1 ? [[12, 30], [85, 20]] : frame === 2 ? [[18, 26], [82, 23]] : frame === 3 ? [[16, 25], [84, 20]] : [[18, 16], [86, 14]]).map(([x, y], index) => <i key={`${x}-${y}`} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${index * 1.5}s` }} />)}</div>
        {frame === 3 && <div className="shooting-stars" aria-hidden="true">{Array.from({ length: 9 }, (_, index) => <i key={index} style={{ right: `${4 + index * 10}%`, animationDelay: `${index * .42 - 3.36}s`, animationDuration: `${3.7 + (index % 3) * .48}s` }} />)}</div>}
        {frame === 0 && <div className="lantern-glow" aria-hidden="true" />}
        {frame === 0 && <>
          <div className="frame1-photo" style={{ backgroundImage: `url(${frameOneBackground})` }} />
          <div className="welcome-copy"><h1>Hey, My Love...<span>♡</span></h1><p className="intro">I made something special for you<br />to welcome the New Year. ♡</p><Button onClick={() => move(1)}>Open Your New Year Surprise <ArrowRight size={18} /></Button></div>
        </>}
        {frame === 1 && <><div className="frame2-photo" style={{ backgroundImage: `url(${frameTwoBackground})` }} /><div className="celebration"><h1><span className="title-happy">Happy</span><em>New Year</em><strong>2027 ♡</strong></h1><div className="swoosh" /></div></>}
        {frame === 2 && <>
          <div className="frame3-photo" style={{ backgroundImage: `url(${frameThreeBackground})` }} />
          <h2 className="script-title frame3-title">A Little Note For You ♡</h2>
          <div className="frame3-message"><p>Wishing you happiness, success and everything your heart desires. I'm glad our paths crossed and that one unexpected connection brought such a lovely day. Here's to more beautiful moments together. ♡</p><div className="frame3-flourish">♡</div></div>
          <div className="frame3-polaroid"><img src={couplePhoto} alt="A favorite photo of us" /><span>♡</span></div>
        </>}
        {frame === 3 && <><div className="frame4-photo" style={{ backgroundImage: `url(${frameFourBackground})` }} /><h2 className="script-title wish-heading">My Wishes For You This Year ♡</h2><div className="wish-grid">{wishes.map(({ title, icon: Icon, note }, index) => <motion.button key={title} className={`wish-card ${selectedWish === index ? 'chosen' : ''}`} onClick={() => setSelectedWish(selectedWish === index ? null : index)} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .1 }} whileHover={{ y: -5, scale: 1.02 }}><Icon size={43} strokeWidth={1.7} /><span>{title.split('\n').map((line) => <span key={line}>{line}</span>)}</span>{selectedWish === index && <small>{note}</small>}</motion.button>)}</div></>}
        {frame === 4 && <><div className="frame5-photo" style={{ backgroundImage: `url(${frameFiveBackground})` }} /><div className="final-note"><p>One more year of us.<br /><em>Forever to go. ♡</em></p><div className="note-line" /></div><div className="final-love">I Love You! ♡</div></>}
        {frame > 0 && <div className="bottom-ui"><Button quiet onClick={() => move(-1)}><ArrowLeft size={16} /> Back</Button>{frame < 4 ? <Button onClick={() => move(1)}>Next <ArrowRight size={16} /></Button> : <Button quiet onClick={() => move(-4)}><Heart size={16} /> Again</Button>}</div>}
      </motion.section>
    </AnimatePresence>
  </main>
}

export default App
