'use client'

import { useElPintor } from '@/stores/el-pintor'
import { RoundGameScreen } from '../game/round-game-screen'
import { RoundScoreboard } from '../game/round-scoreboard'
import { CategoryCard } from './category-card'
import { ElPintorRoundDrawer } from './round-drawer'

function ElPintor() {
  return (
    <RoundGameScreen useStore={useElPintor}>
      <CategoryCard />
      <ElPintorRoundDrawer />
      <RoundScoreboard useStore={useElPintor} best='highest' positive='success' allowNegative />
    </RoundGameScreen>
  )
}

export default ElPintor
