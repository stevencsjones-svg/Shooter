import { KILLS_REQUIRED_BASE } from '../constants.js';

export default class RoundManager {
  constructor(eventBus) {
    this.eventBus = eventBus;
    this.round = 1;
    this.killsThisRound = 0;
    this.killsRequired = KILLS_REQUIRED_BASE;
  }

  registerKill() {
    this.killsThisRound++;
    this.eventBus.emit('killCountUpdated', this.killsThisRound, this.killsRequired);
    if (this.killsThisRound >= this.killsRequired) {
      this.eventBus.emit('roundWin', this.round);
    }
  }

  nextRound() {
    this.round++;
    this.killsRequired = KILLS_REQUIRED_BASE + (this.round - 1);
    this.killsThisRound = 0;
    this.eventBus.emit('roundChanged', this.round);
    this.eventBus.emit('killCountUpdated', 0, this.killsRequired);
  }

  reset() {
    this.round = 1;
    this.killsThisRound = 0;
    this.killsRequired = KILLS_REQUIRED_BASE;
  }
}
