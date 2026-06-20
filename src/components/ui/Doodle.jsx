import squiggle from '../../assets/doodles/doodle-squiggle.svg'
import starBurst from '../../assets/doodles/doodle-star-burst.svg'
import circleHighlight from '../../assets/doodles/doodle-circle-highlight.svg'
import dottedArrow from '../../assets/doodles/doodle-dotted-arrow.svg'
import blobBg from '../../assets/doodles/doodle-blob-bg.svg'
import dotsCluster from '../../assets/doodles/doodle-dots-cluster.svg'

const DOODLES = {
  squiggle,
  'star-burst': starBurst,
  'circle-highlight': circleHighlight,
  'dotted-arrow': dottedArrow,
  'blob-bg': blobBg,
  'dots-cluster': dotsCluster,
}

export default function Doodle({ name, className = '' }) {
  const src = DOODLES[name]
  if (!src) return null
  return <img src={src} alt="" className={`pointer-events-none ${className}`} aria-hidden="true" />
}
