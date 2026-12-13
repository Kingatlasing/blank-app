// First-time tutorials for every table, narrated by the Devil. Replay any time with the ? button.
const d = (text, mood) => ({ who: 'devil', text, mood });
export const TUTORIALS = {
  basics: [
    d('Listen close, sinner, because I only explain things once. Well. Once per table.'),
    d('Every DAY I hand you a set number of BETS and name a CHIP GOAL. That number up top that says Goal.'),
    d('Win chips at my table, then feed them into the COFFER on your right before your bets run out. Meet the goal every day for 4 or 5 days to win the deal.'),
    d('Pay early and I tip you TOKENS for every bet you did not use. Tokens buy trinkets off MAMMON\'S WALL on your left.'),
    d('Trinkets bend luck, but they wear out. Bets, days, uses. Ring the bell on the wall to see new stock, for a price.'),
    d('Luck boosts never wear out. Collect enough and even I start sweating.'),
    d('Miss a day\'s goal and you burn. Forever. Win enough and my vault runs dry. Not that it ever will.', 'laugh'),
    d('Tap the arrows at the bottom to look at the Wall or the Coffer. Now. Let us play.'),
  ],
  roulette: [
    d('Roulette. My favourite. Thirty-eight pockets: 1 to 36, plus 0 and 00.'),
    d('Pick a chip value at the bottom, then tap the felt to stack it. Tap again to add more.'),
    d('A single number pays 35 to 1. Dozens and columns pay 2 to 1. Red, black, odd, even, high and low pay 1 to 1.'),
    d('Pull the LEVER to launch the ball. It really rolls, it really bounces. I do not cheat at roulette. Much.'),
    d('Lose a spin and you may RELAUNCH once a day: same bets, new ball. More balls and gold pockets are for sale on the Wall.'),
  ],
  dice: [
    d('Hellbones. You throw the dice, I take your money.'),
    d('Bet on the felt: UNDER 7, exactly SEVEN, OVER 7, DOUBLES, SNAKE EYES, BOXCARS or the FIELD. Each square shows what it pays.'),
    d('Hit THROW. The bones tumble for real, so weighted dice from the Wall really do land heavy-side down.'),
    d('Buy a third die from the Wall and the table changes: Small, Big, Pairs, Triples, and the Triple Six.', 'laugh'),
  ],
  slots: [
    d('Inferno Slots. For people who like losing slowly.'),
    d('Tap the green pad with a chip to set your bet, then pull the lever.'),
    d('Three matching symbols on the red line pay what the plate says. Three 666 pays 120 times your bet.'),
    d('Two coins anywhere on the line pays 3 times. Pitchfork trinkets make forks wild.'),
  ],
  blackjack: [
    d('Blackjack. You against me. Get closer to 21 than I do without going over.'),
    d('Tap the BET circle with chips, then DEAL. Number cards are worth their number, faces are 10, Aces are 1 or 11.'),
    d('HIT takes another card. STAND keeps what you have. DOUBLE doubles your bet for exactly one more card.'),
    d('I stand on every 17. A natural Blackjack pays 3 to 2. If I bust, you win.', 'grin'),
  ],
  poker: [
    d("Devil's Draw. Five cards, one chance to fix them."),
    d('Bet on the circle and DEAL. Tap the cards you want to keep. They lift up and say HELD.'),
    d('Hit DRAW and I replace the rest. A pair of Jacks or better pays. The board behind the table lists every hand.'),
    d('A Royal Flush pays 250 times. You will never see one.', 'laugh'),
  ],
};
