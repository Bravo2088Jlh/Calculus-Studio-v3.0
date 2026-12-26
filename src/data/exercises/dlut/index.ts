import type { Exercise } from '../types'
import { ch1 } from './ch1'
import { ch2 } from './ch2'
import { ch3 } from './ch3'
import { ch4 } from './ch4'
import { ch7 } from './ch7'
import { ch8 } from './ch8'
import { ch9 } from './ch9'
import { ch10 } from './ch10'
import { examLevel } from './examLevel'
import { examLevel2 } from './examLevel2'
import { applyExerciseUpgrades } from '../upgradeSupport'
import { upgrades as ch1Upgrades } from './ch1.upgrades'
import { upgrades as ch2Upgrades } from './ch2.upgrades'
import { upgrades as ch3Upgrades } from './ch3.upgrades'
import { upgrades as ch4Upgrades } from './ch4.upgrades'
import { upgrades as ch7Upgrades } from './ch7.upgrades'
import { upgrades as ch8Upgrades } from './ch8.upgrades'
import { upgrades as ch9Upgrades } from './ch9.upgrades'
import { upgrades as ch10Upgrades } from './ch10.upgrades'

export const dlutExercises: Exercise[] = applyExerciseUpgrades(
  [...ch1, ...ch2, ...ch3, ...ch4, ...ch7, ...ch8, ...ch9, ...ch10, ...examLevel, ...examLevel2],
  [...ch1Upgrades, ...ch2Upgrades, ...ch3Upgrades, ...ch4Upgrades, ...ch7Upgrades, ...ch8Upgrades, ...ch9Upgrades, ...ch10Upgrades],
)