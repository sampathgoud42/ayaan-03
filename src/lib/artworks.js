// ============================================================================
// The full coloring book — 20 pages of vector line art on 1000 x 1250 boards.
// Page 1 (hero duo) lives in artwork.js; the other 19 are built here.
// ============================================================================

import {
  P,
  polar,
  starPath,
  circlePath,
  ellipsePath,
  roundRectPath,
  arcPath,
  framePaths,
  soccerBall,
  cornerWeb,
  limbPath,
  cloudPath,
  heartPath,
  boltPath,
  sunPaths,
  gearPaths,
  fishPaths,
  grassTufts,
  sprinkleStars,
} from './artlib.js'
import { HERO_PAGE } from './artwork.js'

export { drawPage, buildPageMask, ART_W, ART_H } from './artlib.js'

// ---------------------------------------------------------------- 2. SPIDEY!

function pageSpideyMask() {
  const paths = [...framePaths()]
  paths.push(...cornerWeb(44, 44, 2, 88, 150, 3, 4))
  paths.push(...cornerWeb(956, 1206, 182, 268, 130, 3, 4))
  // the big mask
  paths.push(
    P('M 170 630 C 170 400, 315 235, 500 235 C 685 235, 830 400, 830 630 C 830 830, 690 1000, 500 1000 C 310 1000, 170 830, 170 630 Z', 6.5)
  )
  // eyes
  paths.push(
    P('M 452 745 C 400 762, 315 735, 278 655 C 252 598, 272 538, 332 528 C 392 520, 442 575, 452 660 C 456 695, 455 722, 452 745 Z', 5.5)
  )
  paths.push(
    P('M 548 745 C 600 762, 685 735, 722 655 C 748 598, 728 538, 668 528 C 608 520, 558 575, 548 660 C 544 695, 545 722, 548 745 Z', 5.5)
  )
  // forehead web
  paths.push(P('M 500 235 L 500 505', 4))
  paths.push(P('M 500 505 C 460 440, 425 370, 405 305', 4))
  paths.push(P('M 500 505 C 440 465, 380 430, 318 400', 4))
  paths.push(P('M 500 505 C 420 505, 340 515, 262 535', 4))
  paths.push(P('M 500 505 C 540 440, 575 370, 595 305', 4))
  paths.push(P('M 500 505 C 560 465, 620 430, 682 400', 4))
  paths.push(P('M 500 505 C 580 505, 660 515, 738 535', 4))
  paths.push(P('M 388 458 Q 500 385 612 458', 4))
  paths.push(P('M 315 415 Q 500 300 685 415', 4))
  // cheek + chin web
  paths.push(P('M 500 770 C 455 800, 410 820, 360 830', 4))
  paths.push(P('M 500 770 C 470 830, 445 875, 420 905', 4))
  paths.push(P('M 500 770 L 500 940', 4))
  paths.push(P('M 500 770 C 530 830, 555 875, 580 905', 4))
  paths.push(P('M 500 770 C 545 800, 590 820, 640 830', 4))
  paths.push(P('M 405 845 Q 500 900 595 845', 4))
  paths.push(P('M 448 925 Q 500 955 552 925', 4))
  // little spider buddy hanging from the top frame
  paths.push(P('M 780 44 L 780 150', 4))
  paths.push(P(circlePath(780, 190, 30), 5))
  paths.push(P(circlePath(780, 236, 17), 5))
  paths.push(P(circlePath(774, 236, 3.5), 3))
  paths.push(P(circlePath(786, 236, 3.5), 3))
  paths.push(P('M 752 180 C 730 170, 714 152, 708 132', 4.5))
  paths.push(P('M 750 192 C 726 190, 706 178, 694 162', 4.5))
  paths.push(P('M 752 204 C 730 208, 712 202, 698 192', 4.5))
  paths.push(P('M 808 180 C 830 170, 846 152, 852 132', 4.5))
  paths.push(P('M 810 192 C 834 190, 854 178, 866 162', 4.5))
  paths.push(P('M 808 204 C 830 208, 848 202, 862 192', 4.5))
  paths.push(...sprinkleStars([[150, 950, 17], [850, 950, 15], [190, 330, 14]]))
  paths.push(P(boltPath(860, 700, 38), 4.5))
  return {
    id: 'spidey-mask',
    title: 'Spidey Mask',
    emoji: '🕷',
    paths,
    texts: [
      { text: 'SPIDEY!', x: 500, y: 108, size: 64, w: 4.5 },
      { text: 'THWIP THWIP!', x: 500, y: 1120, size: 42, w: 4 },
    ],
  }
}

// --------------------------------------------------------------- 3. KICK IT!

function pageKickIt() {
  const paths = [...framePaths()]
  // flying ball with motion arcs
  paths.push(...soccerBall(720, 330, 125))
  paths.push(P('M 520 240 C 560 260, 596 282, 626 308', 4.5))
  paths.push(P('M 500 300 C 540 318, 574 338, 602 362', 4.5))
  paths.push(P('M 494 366 C 530 380, 560 396, 586 416', 4.5))
  // the big boot
  paths.push(
    P('M 200 640 C 196 600, 200 570, 214 556 C 230 540, 262 538, 286 552 C 300 560, 312 576, 322 596 C 380 590, 450 600, 516 626 C 580 650, 640 676, 700 692 C 744 704, 768 720, 770 750 L 770 792 C 770 816, 754 828, 726 828 L 236 828 C 206 828, 192 812, 192 786 Z', 6)
  )
  // lace panel + laces
  paths.push(P('M 300 600 C 330 596, 360 600, 386 612', 4.5))
  paths.push(P('M 306 620 L 380 640', 4))
  paths.push(P('M 300 646 L 376 666', 4))
  paths.push(P('M 296 672 L 372 692', 4))
  paths.push(P('M 294 698 L 368 716', 4))
  // heel + toe + sole
  paths.push(P('M 262 700 C 250 740, 246 780, 248 826', 4.5))
  paths.push(P('M 640 692 C 668 720, 680 750, 682 824', 4.5))
  paths.push(P('M 196 780 C 380 792, 580 792, 768 778', 4.5))
  // side stripes
  paths.push(P('M 430 650 L 410 776', 5))
  paths.push(P('M 490 668 L 472 782', 5))
  // studs
  for (const x of [250, 360, 470, 580, 690]) {
    paths.push(P(roundRectPath(x - 22, 828, 44, 38, 10), 4.5))
  }
  // impact sparkle between boot and ball
  paths.push(P(starPath(600, 520, 24), 4.5))
  paths.push(P(starPath(530, 470, 13), 4))
  paths.push(P(boltPath(160, 320, 44), 4.5))
  paths.push(...sprinkleStars([[130, 480, 16], [870, 560, 16], [180, 200, 14]]))
  // grass
  paths.push(P('M 140 1090 C 350 1104, 650 1104, 860 1090', 5))
  paths.push(...grassTufts([180, 320, 500, 680, 840], 1088))
  return {
    id: 'kick-it',
    title: 'Super Kick',
    emoji: '⚽',
    paths,
    texts: [
      { text: 'KICK IT!', x: 500, y: 108, size: 66, w: 4.5 },
      { text: 'SIUUU!', x: 500, y: 1170, size: 52, w: 4.5 },
    ],
  }
}

// --------------------------------------------------------------- 4. GOOOAL!

function pageGoal() {
  const paths = [...framePaths()]
  // posts + crossbar (double lines = colorable tubes)
  paths.push(P('M 170 300 L 170 760', 6))
  paths.push(P('M 196 326 L 196 760', 5))
  paths.push(P('M 830 300 L 830 760', 6))
  paths.push(P('M 804 326 L 804 760', 5))
  paths.push(P('M 170 300 L 830 300', 6))
  paths.push(P('M 196 326 L 804 326', 5))
  paths.push(P('M 158 760 L 208 760', 5))
  paths.push(P('M 792 760 L 842 760', 5))
  // net
  for (const x of [283, 370, 457, 544, 631, 718]) paths.push(P(`M ${x} 326 L ${x} 758`, 2.5))
  for (const y of [434, 542, 650]) paths.push(P(`M 196 ${y} L 804 ${y}`, 2.5))
  // ball rolling in
  paths.push(...soccerBall(310, 940, 110))
  paths.push(P('M 150 900 C 176 892, 204 890, 230 896', 4))
  paths.push(P('M 140 950 C 170 944, 200 944, 226 950', 4))
  paths.push(P('M 150 1000 C 178 998, 206 1000, 230 1006', 4))
  // corner flag
  paths.push(P('M 900 880 L 900 1060', 5))
  paths.push(P('M 900 880 L 952 902 L 900 924 Z', 4.5))
  paths.push(...sprinkleStars([[120, 214, 16], [880, 220, 14], [560, 900, 15]]))
  // grass
  paths.push(P('M 100 1080 C 350 1094, 650 1094, 900 1080', 5))
  paths.push(...grassTufts([140, 560, 700, 850], 1078))
  return {
    id: 'big-goal',
    title: 'Big Goal',
    emoji: '🥅',
    paths,
    texts: [
      { text: 'GOOOAL!', x: 500, y: 108, size: 64, w: 4.5 },
      { text: 'TOP CORNER!', x: 500, y: 1160, size: 42, w: 4 },
    ],
  }
}

// ---------------------------------------------------------------- 5. MY KIT!

function pageJersey() {
  const paths = [...framePaths()]
  // jersey silhouette with wide sleeves
  paths.push(
    P('M 420 320 C 448 358, 552 358, 580 320 L 646 338 C 700 354, 748 396, 776 456 C 786 478, 780 496, 758 502 L 664 522 C 656 506, 650 492, 646 480 L 646 900 C 646 928, 626 944, 594 944 L 406 944 C 374 944, 354 928, 354 900 L 354 480 C 350 492, 344 506, 336 522 L 242 502 C 220 496, 214 478, 224 456 C 252 396, 300 354, 354 338 Z', 6)
  )
  // collar outer arc
  paths.push(P('M 420 320 C 448 298, 552 298, 580 320', 5))
  // sleeve trims
  paths.push(P('M 240 468 L 330 488', 4))
  paths.push(P('M 760 468 L 670 488', 4))
  // hem
  paths.push(P('M 354 892 C 430 908, 570 908, 646 892', 4))
  // badge
  paths.push(P(circlePath(404, 502, 26), 4.5))
  paths.push(P(starPath(404, 502, 13), 3.5))
  // deco
  paths.push(...soccerBall(160, 1080, 78))
  paths.push(...sprinkleStars([[140, 300, 18], [860, 300, 18], [150, 700, 14], [850, 700, 14]]))
  paths.push(P(boltPath(860, 880, 38), 4.5))
  paths.push(P(heartPath(852, 1080, 30), 4.5))
  return {
    id: 'hero-jersey',
    title: 'Hero Jersey',
    emoji: '👕',
    paths,
    texts: [
      { text: 'MY KIT!', x: 500, y: 108, size: 62, w: 4.5 },
      { text: 'AYAAN', x: 500, y: 580, size: 66, w: 4.5 },
      { text: '3', x: 500, y: 766, size: 210, w: 5.5 },
      { text: 'No.3 FOREVER!', x: 500, y: 1150, size: 40, w: 4 },
    ],
  }
}

// --------------------------------------------------------------- 6. MY NAME!

function pageMyName() {
  const paths = [...framePaths()]
  // pennant rope + flags
  paths.push(P('M 60 190 C 240 240, 760 240, 940 190', 4))
  const flags = [
    [130, 205], [240, 219], [355, 228], [470, 232], [585, 231], [700, 224], [815, 211],
  ]
  for (const [x, y] of flags) {
    paths.push(P(`M ${x - 32} ${y} L ${x + 32} ${y} L ${x} ${y + 70} Z`, 4.5))
  }
  // big star + heart
  paths.push(P(starPath(150, 430, 34), 5))
  paths.push(P(heartPath(858, 438, 36), 5))
  // football + spider buddy
  paths.push(...soccerBall(170, 1010, 80))
  paths.push(P('M 840 900 L 840 958', 4))
  paths.push(P(circlePath(840, 992, 30), 5))
  paths.push(P(circlePath(840, 1036, 17), 5))
  paths.push(P('M 812 982 C 790 972, 774 956, 768 936', 4.5))
  paths.push(P('M 810 996 C 786 994, 766 982, 754 966', 4.5))
  paths.push(P('M 812 1008 C 790 1012, 772 1006, 758 996', 4.5))
  paths.push(P('M 868 982 C 890 972, 906 956, 912 936', 4.5))
  paths.push(P('M 870 996 C 894 994, 914 982, 926 966', 4.5))
  paths.push(P('M 868 1008 C 890 1012, 908 1006, 922 996', 4.5))
  paths.push(P(boltPath(500, 990, 42), 4.5))
  paths.push(...sprinkleStars([[330, 960, 14], [660, 960, 14], [120, 700, 13], [880, 700, 13]]))
  return {
    id: 'my-name',
    title: 'My Name!',
    emoji: '⭐',
    paths,
    texts: [
      { text: 'MY NAME IS...', x: 500, y: 120, size: 44, w: 4 },
      { text: 'AYAAN', x: 500, y: 560, size: 225, w: 5 },
      { text: '#3', x: 500, y: 800, size: 150, w: 5 },
    ],
  }
}

// -------------------------------------------------------- 7. FORÇA PORTUGAL!

function pagePortugal() {
  const paths = [...framePaths()]
  // shield, double edged
  paths.push(
    P('M 220 300 L 780 300 C 792 300, 800 308, 800 320 L 800 620 C 800 780, 690 890, 500 960 C 310 890, 200 780, 200 620 L 200 320 C 200 308, 208 300, 220 300 Z', 6.5)
  )
  paths.push(
    P('M 246 340 L 754 340 C 762 340, 766 344, 766 352 L 766 612 C 766 748, 672 844, 500 908 C 328 844, 234 748, 234 612 L 234 352 C 234 344, 238 340, 246 340 Z', 4.5)
  )
  paths.push(P('M 234 430 L 766 430', 4.5))
  // ball at the heart of the shield
  paths.push(...soccerBall(500, 640, 150))
  // five dots along the shield bottom
  for (const [x, y] of [[390, 826], [443, 856], [500, 866], [557, 856], [610, 826]]) {
    paths.push(P(circlePath(x, y, 12), 4))
  }
  // stars above
  paths.push(P(starPath(320, 222, 22), 4.5))
  paths.push(P(starPath(500, 198, 27), 4.5))
  paths.push(P(starPath(680, 222, 22), 4.5))
  // laurel branches
  paths.push(P('M 150 480 C 130 580, 136 690, 176 780', 4.5))
  paths.push(P('M 150 520 Q 118 512 104 484 Q 136 486 150 504 Z', 4))
  paths.push(P('M 141 600 Q 108 596 92 570 Q 124 570 141 586 Z', 4))
  paths.push(P('M 146 680 Q 112 682 94 660 Q 126 654 146 664 Z', 4))
  paths.push(P('M 850 480 C 870 580, 864 690, 824 780', 4.5))
  paths.push(P('M 850 520 Q 882 512 896 484 Q 864 486 850 504 Z', 4))
  paths.push(P('M 859 600 Q 892 596 908 570 Q 876 570 859 586 Z', 4))
  paths.push(P('M 854 680 Q 888 682 906 660 Q 874 654 854 664 Z', 4))
  // ribbon banner
  paths.push(P('M 280 1010 L 720 1010 L 720 1080 L 280 1080 Z', 5))
  paths.push(P('M 280 1010 L 210 1010 L 240 1045 L 210 1080 L 280 1080', 5))
  paths.push(P('M 720 1010 L 790 1010 L 760 1045 L 790 1080 L 720 1080', 5))
  return {
    id: 'portugal-pride',
    title: 'Portugal Pride',
    emoji: '🛡',
    paths,
    texts: [
      { text: 'FORÇA PORTUGAL!', x: 500, y: 108, size: 46, w: 4 },
      { text: 'PORTUGAL', x: 500, y: 388, size: 54, w: 4.5 },
      { text: 'AYAAN', x: 500, y: 1048, size: 44, w: 4 },
    ],
  }
}

// -------------------------------------------------------------- 8. CHAMPION!

function pageChampion() {
  const paths = [...framePaths()]
  // cup
  paths.push(P('M 280 320 L 720 320', 6))
  paths.push(P('M 300 320 C 300 460, 350 560, 500 560 C 650 560, 700 460, 700 320', 6))
  paths.push(P('M 316 400 C 380 422, 620 422, 684 400', 4))
  // handles (double loops)
  paths.push(P('M 298 350 C 220 340, 180 400, 216 460 C 236 492, 268 504, 292 496', 5.5))
  paths.push(P('M 296 376 C 250 372, 228 406, 252 444 C 264 462, 282 470, 294 466', 4))
  paths.push(P('M 702 350 C 780 340, 820 400, 784 460 C 764 492, 732 504, 708 496', 5.5))
  paths.push(P('M 704 376 C 750 372, 772 406, 748 444 C 736 462, 718 470, 706 466', 4))
  // stem + base
  paths.push(P('M 470 560 C 466 600, 458 630, 442 652 L 558 652 C 542 630, 534 600, 530 560', 5))
  paths.push(P(roundRectPath(430, 652, 140, 34, 14), 5))
  paths.push(P(roundRectPath(390, 686, 220, 52, 16), 5))
  paths.push(P(roundRectPath(340, 738, 320, 60, 18), 5.5))
  // star on the bowl
  paths.push(P(starPath(500, 442, 58), 5))
  // laurel sprigs beside the base
  paths.push(P('M 262 900 C 252 960, 260 1020, 292 1060', 4.5))
  paths.push(P('M 262 930 Q 232 924 218 898 Q 250 900 262 916 Z', 4))
  paths.push(P('M 258 990 Q 226 988 210 962 Q 242 962 258 976 Z', 4))
  paths.push(P('M 270 1044 Q 238 1048 220 1028 Q 252 1020 270 1030 Z', 4))
  paths.push(P('M 738 900 C 748 960, 740 1020, 708 1060', 4.5))
  paths.push(P('M 738 930 Q 768 924 782 898 Q 750 900 738 916 Z', 4))
  paths.push(P('M 742 990 Q 774 988 790 962 Q 758 962 742 976 Z', 4))
  paths.push(P('M 730 1044 Q 762 1048 780 1028 Q 748 1020 730 1030 Z', 4))
  // confetti
  paths.push(P(circlePath(150, 250, 12), 4))
  paths.push(P(circlePath(860, 240, 10), 4))
  paths.push(P(circlePath(120, 430, 9), 4))
  paths.push(P(circlePath(880, 430, 11), 4))
  paths.push(P('M 162 548 L 182 552 L 168 572 Z', 4))
  paths.push(P('M 832 548 L 852 552 L 838 572 Z', 4))
  paths.push(P('M 140 700 C 150 690, 160 710, 170 700 C 180 690, 190 710, 200 700', 4))
  paths.push(P('M 800 700 C 810 690, 820 710, 830 700 C 840 690, 850 710, 860 700', 4))
  paths.push(...sprinkleStars([[160, 180, 18], [840, 180, 18]]))
  return {
    id: 'champion-cup',
    title: 'Champion Cup',
    emoji: '🏆',
    paths,
    texts: [
      { text: 'CHAMPION!', x: 500, y: 108, size: 60, w: 4.5 },
      { text: 'AYAAN WINS!', x: 500, y: 1150, size: 48, w: 4.5 },
    ],
  }
}

// --------------------------------------------------------- 9. MONSTER POWER!

function pageMonsterTruck() {
  const paths = [...framePaths()]
  // wheels
  for (const cx of [300, 700]) {
    paths.push(P(circlePath(cx, 880, 150), 6))
    paths.push(P(circlePath(cx, 880, 86), 5))
    paths.push(P(circlePath(cx, 880, 26), 4))
    for (let i = 0; i < 5; i++) {
      const [x1, y1] = polar(cx, 880, 30, i * 72 - 90)
      const [x2, y2] = polar(cx, 880, 80, i * 72 - 90)
      paths.push(P(`M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`, 4.5))
    }
    for (let i = 0; i < 12; i++) {
      const [x1, y1] = polar(cx, 880, 118, i * 30)
      const [x2, y2] = polar(cx, 880, 148, i * 30)
      paths.push(P(`M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`, 4))
    }
  }
  // body: hood, tall cab, pickup bed — floating above the wheels
  paths.push(
    P('M 150 720 C 142 668, 156 632, 200 620 L 360 606 C 372 550, 420 514, 480 510 L 560 510 C 610 514, 645 545, 656 595 L 700 600 C 760 606, 810 630, 832 664 C 844 684, 846 704, 842 720 Z', 6)
  )
  // window + door + bed wall
  paths.push(P(roundRectPath(400, 548, 160, 86, 20), 4.5))
  paths.push(P('M 480 634 L 480 716', 4))
  paths.push(P('M 494 674 L 520 674', 4))
  paths.push(P('M 650 600 L 650 718', 4.5))
  // exhaust pipes + smoke
  paths.push(P(roundRectPath(600, 446, 26, 110, 8), 4.5))
  paths.push(P(roundRectPath(642, 456, 26, 104, 8), 4.5))
  paths.push(P(cloudPath(596, 420, 17), 4))
  paths.push(P(cloudPath(668, 408, 15), 4))
  // suspension struts
  paths.push(P('M 282 720 L 294 856', 7))
  paths.push(P('M 318 720 L 306 856', 7))
  paths.push(P('M 682 720 L 694 856', 7))
  paths.push(P('M 718 720 L 706 856', 7))
  // rocky ground + rocks
  paths.push(P('M 80 1090 C 140 1070, 190 1104, 250 1088 C 320 1070, 380 1108, 450 1090 C 520 1072, 590 1106, 660 1090 C 730 1074, 800 1104, 880 1086', 5))
  paths.push(P(circlePath(180, 1140, 14), 4))
  paths.push(P(circlePath(360, 1146, 17), 4))
  paths.push(P(circlePath(800, 1136, 12), 4))
  // motion lines
  paths.push(P('M 80 620 L 150 620', 5))
  paths.push(P('M 60 680 L 140 680', 5))
  paths.push(P('M 80 740 L 148 740', 5))
  paths.push(P(boltPath(880, 420, 40), 4.5))
  paths.push(...sprinkleStars([[150, 240, 15], [860, 220, 14]]))
  return {
    id: 'monster-truck',
    title: 'Monster Truck',
    emoji: '🚚',
    paths,
    texts: [
      { text: 'MONSTER POWER!', x: 500, y: 108, size: 46, w: 4 },
      { text: '3', x: 745, y: 664, size: 64, w: 4.5 },
      { text: 'CRUSH IT!', x: 500, y: 1178, size: 40, w: 4 },
    ],
  }
}

// ----------------------------------------------------------- 10. VROOM VROOM!

function pageRaceCar() {
  const paths = [...framePaths()]
  // body with wheel arches
  paths.push(
    P('M 152 738 L 214 738 A 86 86 0 0 1 386 738 L 598 738 A 96 96 0 0 1 778 738 L 838 738 C 846 714, 838 694, 814 682 C 782 664, 732 654, 678 650 C 652 622, 612 602, 562 596 C 512 588, 452 598, 402 616 C 342 636, 282 646, 202 656 C 172 660, 152 676, 152 700 Z', 6)
  )
  // wheels
  paths.push(P(circlePath(300, 796, 74), 5.5))
  paths.push(P(circlePath(300, 796, 30), 4.5))
  paths.push(P(circlePath(688, 790, 84), 5.5))
  paths.push(P(circlePath(688, 790, 34), 4.5))
  for (const [cx, cy, r1, r2] of [[300, 796, 34, 68], [688, 790, 38, 78]]) {
    for (let i = 0; i < 4; i++) {
      const [x1, y1] = polar(cx, cy, r1, 45 + i * 90)
      const [x2, y2] = polar(cx, cy, r2, 45 + i * 90)
      paths.push(P(`M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`, 4))
    }
  }
  // driver helmet + visor
  paths.push(P(circlePath(520, 570, 44), 5))
  paths.push(P('M 484 562 C 500 552, 540 552, 556 562', 4))
  paths.push(P('M 478 592 C 505 604, 540 604, 560 592', 4))
  // spoiler
  paths.push(P('M 760 650 L 776 604', 6))
  paths.push(P(roundRectPath(700, 576, 150, 28, 12), 5))
  // nose stripes
  paths.push(P('M 200 672 C 260 664, 320 654, 380 638', 4))
  paths.push(P('M 210 692 C 270 684, 330 674, 390 658', 4))
  // checkered flag (kid colors alternate squares)
  paths.push(P('M 150 250 L 150 400', 5))
  paths.push(P(roundRectPath(150, 250, 130, 84, 6), 4.5))
  paths.push(P('M 193 250 L 193 334', 3.5))
  paths.push(P('M 236 250 L 236 334', 3.5))
  paths.push(P('M 150 292 L 280 292', 3.5))
  // speed lines
  paths.push(P('M 60 620 L 140 620', 5.5))
  paths.push(P('M 40 668 L 120 668', 5.5))
  paths.push(P('M 60 716 L 130 716', 5.5))
  // traffic cones
  paths.push(P('M 180 1100 L 210 1020 Q 216 1006 222 1020 L 252 1100 Z', 4.5))
  paths.push(P(roundRectPath(166, 1100, 100, 20, 8), 4.5))
  paths.push(P('M 196 1062 L 236 1062', 4))
  paths.push(P('M 748 1100 L 778 1020 Q 784 1006 790 1020 L 820 1100 Z', 4.5))
  paths.push(P(roundRectPath(734, 1100, 100, 20, 8), 4.5))
  paths.push(P('M 764 1062 L 804 1062', 4))
  paths.push(...sprinkleStars([[860, 300, 18], [880, 480, 13]]))
  paths.push(P('M 100 1160 C 350 1172, 650 1172, 900 1160', 5))
  return {
    id: 'race-car',
    title: 'Race Car',
    emoji: '🏎',
    paths,
    texts: [
      { text: 'VROOM VROOM!', x: 500, y: 108, size: 52, w: 4.5 },
      { text: '3', x: 470, y: 682, size: 64, w: 4.5 },
    ],
  }
}

// ------------------------------------------------------------ 11. BLAST OFF!

function pageRocket() {
  const paths = [...framePaths()]
  // nose + body
  paths.push(P('M 500 240 C 545 280, 570 340, 578 420 L 422 420 C 430 340, 455 280, 500 240 Z', 6))
  paths.push(P('M 422 420 L 578 420 C 586 540, 586 680, 570 800 L 430 800 C 414 680, 414 540, 422 420 Z', 6))
  // window
  paths.push(P(circlePath(500, 540, 58), 5))
  paths.push(P(circlePath(500, 540, 40), 4))
  // rivets + panel line
  paths.push(P(circlePath(455, 660, 7), 3.5))
  paths.push(P(circlePath(545, 660, 7), 3.5))
  paths.push(P('M 430 706 L 570 706', 4))
  // fins
  paths.push(P('M 430 690 C 390 730, 358 790, 344 860 C 372 846, 402 838, 428 838 Z', 5.5))
  paths.push(P('M 570 690 C 610 730, 642 790, 656 860 C 628 846, 598 838, 572 838 Z', 5.5))
  // tail skirt + flames
  paths.push(P('M 444 800 L 556 800 L 574 856 L 426 856 Z', 5.5))
  paths.push(P('M 434 856 C 430 920, 452 990, 500 1058 C 548 990, 570 920, 566 856 Z', 5))
  paths.push(P('M 462 856 C 460 902, 476 950, 500 992 C 524 950, 540 902, 538 856 Z', 4.5))
  // sparks
  paths.push(P(circlePath(416, 940, 8), 3.5))
  paths.push(P(circlePath(584, 940, 8), 3.5))
  paths.push(P(circlePath(444, 1044, 6), 3.5))
  paths.push(P(circlePath(556, 1044, 6), 3.5))
  // planets
  paths.push(P(circlePath(200, 300, 62), 5))
  paths.push(P(ellipsePath(200, 300, 108, 30), 4))
  paths.push(P(circlePath(816, 270, 66), 5))
  paths.push(P(circlePath(795, 250, 12), 3.5))
  paths.push(P(circlePath(838, 262, 8), 3.5))
  paths.push(P(circlePath(812, 296, 10), 3.5))
  // launch smoke
  paths.push(P(cloudPath(340, 1120, 42), 4.5))
  paths.push(P(cloudPath(660, 1120, 44), 4.5))
  paths.push(...sprinkleStars([[120, 540, 16], [880, 520, 17], [150, 780, 12], [870, 720, 13], [320, 190, 12], [680, 180, 12]]))
  return {
    id: 'rocket-ship',
    title: 'Rocket Ship',
    emoji: '🚀',
    paths,
    texts: [
      { text: 'BLAST OFF!', x: 500, y: 108, size: 60, w: 4.5 },
      { text: '3... 2... 1...', x: 500, y: 1180, size: 44, w: 4 },
    ],
  }
}

// ---------------------------------------------------------- 12. UP UP & AWAY!

function pageHelicopter() {
  const paths = [...framePaths()]
  // rotor
  paths.push(P('M 500 470 L 500 424', 5.5))
  paths.push(P(roundRectPath(175, 398, 650, 26, 13), 5))
  paths.push(P('M 240 380 C 340 364, 660 364, 760 380', 3.5))
  // cabin
  paths.push(
    P('M 320 610 C 320 520, 396 470, 500 470 C 610 470, 680 530, 680 610 C 680 680, 620 726, 530 730 L 420 730 C 360 722, 320 676, 320 610 Z', 6)
  )
  // windshield + window + door
  paths.push(P('M 340 580 C 348 528, 400 494, 460 488 C 462 530, 458 580, 444 620 C 400 622, 364 608, 340 580 Z', 4.5))
  paths.push(P(circlePath(560, 560, 40), 4.5))
  paths.push(P('M 502 490 L 502 728', 4))
  paths.push(P('M 516 600 L 542 600', 4))
  // tail boom + rotor
  paths.push(P('M 676 580 C 740 570, 800 566, 852 570 L 852 600 C 800 606, 740 606, 672 616', 5.5))
  paths.push(P(limbPath([[884, 560], [884, 514]], [7, 7]), 4.5))
  paths.push(P(limbPath([[884, 560], [922, 584]], [7, 7]), 4.5))
  paths.push(P(limbPath([[884, 560], [846, 584]], [7, 7]), 4.5))
  paths.push(P(circlePath(884, 560, 10), 4))
  // skids
  paths.push(P('M 400 730 L 388 792', 5.5))
  paths.push(P('M 560 730 L 572 792', 5.5))
  paths.push(P('M 300 780 C 306 792, 320 798, 340 798 L 656 798 C 672 798, 682 792, 686 782', 6))
  // sky friends
  paths.push(P(cloudPath(170, 340, 40), 4.5))
  paths.push(P(cloudPath(840, 420, 32), 4.5))
  paths.push(P(cloudPath(150, 700, 30), 4.5))
  paths.push(...sunPaths(880, 250, 46))
  paths.push(P('M 200 480 Q 216 464 232 480 Q 248 464 264 480', 4))
  paths.push(P('M 700 460 Q 716 444 732 460 Q 748 444 764 460', 4))
  // hills + trees
  paths.push(P('M 60 1130 C 250 1080, 420 1080, 560 1130', 4.5))
  paths.push(P('M 480 1140 C 640 1090, 800 1090, 940 1140', 4.5))
  paths.push(P('M 220 1128 L 220 1082', 5))
  paths.push(P(circlePath(220, 1050, 34), 4.5))
  paths.push(P('M 760 1138 L 760 1094', 5))
  paths.push(P(circlePath(760, 1064, 32), 4.5))
  paths.push(...sprinkleStars([[120, 200, 14]]))
  return {
    id: 'helicopter',
    title: 'Helicopter',
    emoji: '🚁',
    paths,
    texts: [
      { text: 'UP UP & AWAY!', x: 500, y: 108, size: 50, w: 4.5 },
      { text: 'AYAAN AIR', x: 500, y: 660, size: 34, w: 3.5 },
    ],
  }
}

// --------------------------------------------------------------- 13. RAWR!

function pageDino() {
  const paths = [...framePaths()]
  // head with a wide-open happy mouth
  paths.push(
    P('M 470 252 C 560 230, 648 258, 664 322 C 670 348, 664 370, 650 382 L 566 386 C 594 398, 620 412, 638 432 C 648 452, 640 470, 618 476 C 588 484, 556 478, 532 468 C 490 484, 450 478, 430 456 C 402 428, 396 380, 408 330 C 416 290, 440 262, 470 252 Z', 6)
  )
  // mouth interior line + teeth
  paths.push(P('M 566 386 C 588 394, 610 406, 626 422', 4.5))
  paths.push(P('M 588 384 L 596 402 L 608 388 Z', 4))
  paths.push(P('M 620 390 L 628 408 L 640 396 Z', 4))
  paths.push(P('M 574 432 L 588 416 L 600 434 Z', 4))
  // face
  paths.push(P(circlePath(552, 318, 22), 4.5))
  paths.push(P(circlePath(558, 322, 9), 3.5))
  paths.push(P('M 520 288 Q 554 276 582 290', 4.5))
  paths.push(P('M 642 344 Q 652 350 648 360', 4))
  // body
  paths.push(
    P('M 420 440 C 360 480, 330 550, 330 640 C 330 760, 380 860, 470 900 C 540 930, 620 920, 668 870 C 700 835, 712 780, 704 720 C 696 660, 668 600, 630 560 C 600 528, 560 500, 520 480 C 496 470, 470 462, 450 455 Z', 6)
  )
  // belly plates
  paths.push(P('M 400 640 C 450 660, 520 664, 580 650', 4))
  paths.push(P('M 390 720 C 450 742, 530 746, 600 730', 4))
  paths.push(P('M 400 800 C 455 820, 530 822, 596 806', 4))
  // legs + feet
  paths.push(P(limbPath([[430, 880], [420, 960], [430, 1020]], [34, 26, 20]), 5.5))
  paths.push(
    P('M 396 1022 C 378 1030, 368 1046, 374 1058 C 388 1070, 428 1072, 468 1066 C 484 1062, 488 1050, 480 1038 C 452 1046, 420 1040, 396 1022 Z', 5)
  )
  paths.push(P(limbPath([[560, 890], [580, 960], [574, 1018]], [30, 24, 18]), 5.5))
  paths.push(
    P('M 542 1020 C 524 1028, 514 1044, 520 1056 C 534 1068, 572 1070, 610 1064 C 626 1060, 630 1048, 622 1036 C 596 1044, 566 1038, 542 1020 Z', 5)
  )
  // toes
  paths.push(P('M 408 1062 L 408 1044', 3.5))
  paths.push(P('M 436 1066 L 436 1048', 3.5))
  paths.push(P('M 554 1060 L 554 1042', 3.5))
  paths.push(P('M 582 1064 L 582 1046', 3.5))
  // tail
  paths.push(
    P('M 344 748 C 290 792, 232 822, 176 834 C 138 840, 110 834, 96 820 C 122 818, 152 808, 180 792 C 240 758, 296 714, 336 668 Z', 5.5)
  )
  // back spikes
  paths.push(P('M 398 500 C 380 484, 372 464, 378 446 C 392 456, 402 474, 408 492 Z', 4.5))
  paths.push(P('M 362 556 C 342 544, 330 526, 332 506 C 348 514, 360 530, 368 548 Z', 4.5))
  paths.push(P('M 338 622 C 316 614, 302 598, 300 578 C 318 584, 332 598, 342 614 Z', 4.5))
  paths.push(P('M 330 694 C 306 690, 290 676, 286 656 C 304 660, 320 672, 332 686 Z', 4.5))
  // spots
  paths.push(P(circlePath(470, 760, 16), 3.5))
  paths.push(P(circlePath(560, 700, 13), 3.5))
  paths.push(P(circlePath(500, 845, 14), 3.5))
  // football friend
  paths.push(...soccerBall(790, 1050, 72))
  // scenery
  paths.push(P(cloudPath(180, 270, 38), 4.5))
  paths.push(P(cloudPath(830, 250, 34), 4.5))
  paths.push(P('M 150 1120 C 300 1134, 700 1134, 850 1118', 5))
  paths.push(...grassTufts([220, 640, 880], 1118))
  paths.push(...sprinkleStars([[880, 660, 14]]))
  return {
    id: 'dino-rex',
    title: 'Dino Rex',
    emoji: '🦖',
    paths,
    texts: [
      { text: 'RAWR!', x: 500, y: 108, size: 68, w: 4.5 },
      { text: 'DINO GOAL!', x: 500, y: 1190, size: 40, w: 4 },
    ],
  }
}

// ------------------------------------------------------------ 14. BEEP BOOP!

function pageRobot() {
  const paths = [...framePaths()]
  // antenna + head
  paths.push(P('M 500 176 L 500 220', 5))
  paths.push(P(circlePath(500, 160, 14), 4.5))
  paths.push(P(roundRectPath(370, 220, 260, 180, 36), 6))
  paths.push(P(circlePath(445, 300, 34), 5))
  paths.push(P(circlePath(445, 300, 13), 4))
  paths.push(P(circlePath(555, 300, 34), 5))
  paths.push(P(circlePath(555, 300, 13), 4))
  paths.push(P(roundRectPath(440, 346, 120, 30, 12), 4))
  paths.push(P('M 470 346 L 470 376', 3.5))
  paths.push(P('M 500 346 L 500 376', 3.5))
  paths.push(P('M 530 346 L 530 376', 3.5))
  // ears
  paths.push(P(roundRectPath(338, 282, 32, 40, 8), 4.5))
  paths.push(P('M 338 302 L 320 302', 4))
  paths.push(P(roundRectPath(630, 282, 32, 40, 8), 4.5))
  paths.push(P('M 662 302 L 680 302', 4))
  // neck + body
  paths.push(P(roundRectPath(470, 400, 60, 30, 8), 4.5))
  paths.push(P(roundRectPath(330, 430, 340, 330, 40), 6))
  paths.push(P(roundRectPath(390, 470, 220, 130, 20), 4.5))
  paths.push(P(circlePath(420, 650, 18), 4))
  paths.push(P(circlePath(480, 650, 18), 4))
  paths.push(P('M 530 638 L 640 638', 4))
  paths.push(P(circlePath(600, 638, 9), 3.5))
  paths.push(P('M 530 668 L 640 668', 4))
  paths.push(P(circlePath(560, 668, 9), 3.5))
  paths.push(P('M 390 710 C 450 722, 550 722, 610 710', 4))
  // arms with pincers
  paths.push(P(circlePath(312, 470, 24), 5))
  paths.push(P(circlePath(688, 470, 24), 5))
  paths.push(P(limbPath([[300, 494], [268, 570], [262, 646]], [20, 16, 14]), 5))
  paths.push(P('M 240 660 C 224 668, 216 686, 222 702 C 228 716, 244 722, 258 718', 5))
  paths.push(P('M 264 662 C 276 672, 280 688, 274 700', 5))
  paths.push(P(limbPath([[700, 494], [732, 570], [738, 646]], [20, 16, 14]), 5))
  paths.push(P('M 760 660 C 776 668, 784 686, 778 702 C 772 716, 756 722, 742 718', 5))
  paths.push(P('M 736 662 C 724 672, 720 688, 726 700', 5))
  // legs + boots
  paths.push(P(limbPath([[430, 760], [426, 850], [428, 926]], [26, 22, 20]), 5.5))
  paths.push(P(limbPath([[570, 760], [574, 850], [572, 926]], [26, 22, 20]), 5.5))
  paths.push(P(roundRectPath(362, 930, 136, 64, 22), 5.5))
  paths.push(P(roundRectPath(502, 930, 136, 64, 22), 5.5))
  paths.push(P(circlePath(430, 962, 8), 3.5))
  paths.push(P(circlePath(570, 962, 8), 3.5))
  // workshop background
  paths.push(...gearPaths(160, 300, 54))
  paths.push(...gearPaths(850, 340, 44))
  paths.push(...gearPaths(150, 560, 38))
  paths.push(P(boltPath(860, 560, 34), 4.5))
  paths.push(P('M 120 900 C 135 890, 135 910, 150 900 C 165 890, 165 910, 180 900', 4))
  paths.push(P('M 820 900 C 835 890, 835 910, 850 900 C 865 890, 865 910, 880 900', 4))
  paths.push(...sprinkleStars([[140, 760, 14], [860, 740, 14]]))
  paths.push(P('M 180 1080 C 380 1092, 620 1092, 820 1080', 5))
  return {
    id: 'robot-buddy',
    title: 'Robot Buddy',
    emoji: '🤖',
    paths,
    texts: [
      { text: 'BEEP BOOP!', x: 500, y: 108, size: 58, w: 4.5 },
      { text: '3', x: 500, y: 540, size: 76, w: 4.5 },
      { text: 'ROBO-AYAAN', x: 500, y: 1150, size: 44, w: 4 },
    ],
  }
}

// --------------------------------------------------------------- 15. CHOMP!

function pageShark() {
  const paths = [...framePaths()]
  // water surface
  paths.push(P('M 60 250 C 120 234, 180 266, 240 250 C 300 234, 360 266, 420 250 C 480 234, 540 266, 600 250 C 660 234, 720 266, 780 250 C 840 234, 900 262, 940 248', 4.5))
  // shark body with crescent tail
  paths.push(
    P('M 190 560 C 240 480, 340 430, 460 430 C 600 430, 720 470, 800 540 C 824 512, 840 474, 844 438 C 872 480, 878 540, 862 590 C 850 626, 830 650, 806 664 C 810 630, 806 600, 794 578 C 730 640, 620 676, 500 676 C 380 676, 280 640, 218 596 C 200 584, 192 572, 190 560 Z', 6)
  )
  // big friendly smile with three teeth
  paths.push(P('M 212 572 C 270 602, 350 622, 428 624', 5))
  paths.push(P('M 282 608 L 294 634 L 310 612 Z', 4))
  paths.push(P('M 330 618 L 342 644 L 358 622 Z', 4))
  paths.push(P('M 378 623 L 388 648 L 404 626 Z', 4))
  // eye + brow + gills
  paths.push(P(circlePath(300, 510, 24), 5))
  paths.push(P(circlePath(306, 514, 10), 4))
  paths.push(P('M 268 478 Q 300 466 330 480', 4.5))
  paths.push(P('M 470 480 C 462 510, 462 540, 470 568', 4))
  paths.push(P('M 510 474 C 503 508, 503 542, 510 574', 4))
  paths.push(P('M 550 472 C 544 508, 544 544, 550 578', 4))
  // fins
  paths.push(P('M 520 432 C 520 380, 540 330, 580 300 C 596 348, 596 400, 580 436', 5.5))
  paths.push(P('M 480 668 C 470 710, 482 756, 512 786 C 542 770, 558 730, 552 680', 5.5))
  // bubbles
  for (const [x, y, r] of [[640, 340, 18], [690, 300, 13], [730, 260, 9], [870, 600, 14], [900, 650, 10], [160, 400, 12]]) {
    paths.push(P(circlePath(x, y, r), 3.5))
  }
  // fish friends
  paths.push(...fishPaths(160, 780, 32, 1))
  paths.push(...fishPaths(840, 780, 30, -1))
  paths.push(...fishPaths(300, 880, 26, 1))
  // seaweed
  paths.push(P('M 130 1080 C 110 1020, 140 970, 120 910', 4.5))
  paths.push(P('M 152 1080 C 134 1030, 160 980, 144 930', 4.5))
  paths.push(P('M 872 1080 C 852 1010, 884 960, 864 900', 4.5))
  paths.push(P('M 894 1080 C 878 1020, 902 970, 888 920', 4.5))
  paths.push(P('M 534 1080 C 516 1030, 544 990, 528 940', 4.5))
  paths.push(P('M 556 1080 C 540 1034, 566 994, 552 950', 4.5))
  // sand + shells
  paths.push(P('M 70 1080 C 300 1096, 700 1096, 930 1080', 5))
  paths.push(P('M 330 1142 C 330 1118, 374 1118, 374 1142 Z', 4))
  paths.push(P('M 340 1124 L 344 1140', 3))
  paths.push(P('M 352 1118 L 352 1140', 3))
  paths.push(P('M 364 1124 L 360 1140', 3))
  paths.push(P(starPath(650, 1140, 24), 4))
  return {
    id: 'happy-shark',
    title: 'Happy Shark',
    emoji: '🦈',
    paths,
    texts: [
      { text: 'CHOMP!', x: 500, y: 108, size: 66, w: 4.5 },
      { text: 'BUBBLE BUDDY', x: 500, y: 190, size: 30, w: 3.5 },
    ],
  }
}

// -------------------------------------------------------------- 16. GOOD BOY!

function pagePuppy() {
  const paths = [...framePaths()]
  // ears first (head overlaps them)
  paths.push(P('M 380 330 C 322 322, 286 372, 296 446 C 302 500, 330 540, 368 552 C 352 490, 352 400, 380 330 Z', 5.5))
  paths.push(P('M 620 330 C 678 322, 714 372, 704 446 C 698 500, 670 540, 632 552 C 648 490, 648 400, 620 330 Z', 5.5))
  // head
  paths.push(P(circlePath(500, 430, 150), 6))
  // fur tuft
  paths.push(P('M 470 288 Q 486 256 502 286 Q 516 254 532 288', 4.5))
  // eye patch + eyes + brows
  paths.push(P('M 560 340 C 610 336, 646 366, 648 412 C 648 452, 618 478, 578 476 C 546 474, 526 450, 528 414 C 530 372, 536 344, 560 340 Z', 4.5))
  paths.push(P(circlePath(430, 410, 26), 5))
  paths.push(P(circlePath(430, 410, 10), 4))
  paths.push(P(circlePath(578, 412, 26), 5))
  paths.push(P(circlePath(578, 412, 10), 4))
  paths.push(P('M 396 362 Q 428 350 458 364', 4.5))
  // snout + nose + mouth + tongue
  paths.push(P(ellipsePath(500, 508, 86, 58), 5))
  paths.push(P('M 470 482 C 480 474, 520 474, 530 482 C 532 498, 518 512, 500 514 C 482 512, 468 498, 470 482 Z', 4.5))
  paths.push(P('M 500 514 L 500 536', 4))
  paths.push(P('M 448 540 Q 474 562 500 540', 4))
  paths.push(P('M 500 540 Q 526 562 552 540', 4))
  // body
  paths.push(
    P('M 400 570 C 360 640, 340 720, 344 800 C 348 890, 380 950, 440 976 L 560 976 C 620 950, 652 890, 656 800 C 660 720, 640 640, 600 570 C 570 550, 430 550, 400 570 Z', 6)
  )
  // collar + heart tag
  paths.push(P('M 388 560 C 430 590, 570 590, 612 560', 6))
  paths.push(P('M 384 582 C 430 612, 570 612, 616 582', 4.5))
  paths.push(P(heartPath(500, 640, 20), 4.5))
  // front legs + paws
  paths.push(P(limbPath([[442, 720], [438, 850], [440, 944]], [24, 20, 18]), 5))
  paths.push(P(limbPath([[558, 720], [562, 850], [560, 944]], [24, 20, 18]), 5))
  paths.push(P(roundRectPath(398, 946, 86, 48, 20), 5))
  paths.push(P(roundRectPath(516, 946, 86, 48, 20), 5))
  paths.push(P('M 428 968 L 428 992', 3.5))
  paths.push(P('M 456 968 L 456 992', 3.5))
  paths.push(P('M 544 968 L 544 992', 3.5))
  paths.push(P('M 572 968 L 572 992', 3.5))
  // back paws peeking out
  paths.push(P(roundRectPath(326, 950, 72, 44, 18), 4.5))
  paths.push(P(roundRectPath(602, 950, 72, 44, 18), 4.5))
  paths.push(P('M 350 970 L 350 990', 3))
  paths.push(P('M 650 970 L 650 990', 3))
  // wagging tail
  paths.push(P('M 650 780 C 700 758, 730 718, 736 668 C 746 700, 738 762, 700 802 C 684 816, 664 812, 650 800 Z', 5))
  paths.push(P('M 756 690 C 764 662, 764 632, 756 606', 4))
  // bone + ball
  paths.push(
    P('M 180 1064 C 170 1048, 148 1048, 140 1064 C 128 1058, 112 1066, 112 1082 C 112 1096, 128 1104, 140 1098 C 148 1114, 170 1114, 180 1098 L 272 1098 C 282 1114, 304 1114, 312 1098 C 324 1104, 340 1096, 340 1080 C 340 1066, 324 1058, 312 1064 C 304 1048, 282 1048, 272 1064 Z', 4.5)
  )
  paths.push(P(circlePath(790, 1080, 60), 5))
  paths.push(P('M 790 1020 C 760 1060, 760 1100, 790 1140', 4))
  paths.push(P('M 790 1020 C 820 1060, 820 1100, 790 1140', 4))
  // paw prints
  paths.push(P(ellipsePath(140, 896, 16, 12), 3.5))
  paths.push(P(circlePath(124, 872, 7), 3))
  paths.push(P(circlePath(140, 866, 7), 3))
  paths.push(P(circlePath(156, 872, 7), 3))
  paths.push(P(ellipsePath(860, 896, 16, 12), 3.5))
  paths.push(P(circlePath(844, 872, 7), 3))
  paths.push(P(circlePath(860, 866, 7), 3))
  paths.push(P(circlePath(876, 872, 7), 3))
  paths.push(...sprinkleStars([[150, 240, 15], [850, 240, 15]]))
  return {
    id: 'puppy-pal',
    title: 'Puppy Pal',
    emoji: '🐶',
    paths,
    texts: [{ text: 'GOOD BOY!', x: 500, y: 108, size: 58, w: 4.5 }],
  }
}

// ------------------------------------------------------------ 17. NIGHT CITY

function pageWebCity() {
  const paths = [...framePaths()]
  // buildings
  const buildings = [
    [90, 620, 150, 450], [260, 500, 170, 570], [450, 680, 140, 390],
    [610, 420, 180, 650], [810, 700, 110, 370],
  ]
  for (const [x, y, w, h] of buildings) paths.push(P(roundRectPath(x, y, w, h, 10), 5))
  // windows (sparse grids)
  const winGrids = [
    [115, 660, 2, 4, 62, 92], [292, 540, 2, 5, 74, 98], [472, 716, 2, 3, 62, 100],
    [636, 460, 3, 5, 56, 112], [830, 736, 1, 3, 0, 100],
  ]
  for (const [x, y, cols, rows, dx, dy] of winGrids) {
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        paths.push(P(roundRectPath(x + c * dx, y + r * dy, 36, 40, 8), 3.5))
      }
    }
  }
  // antenna
  paths.push(P('M 700 420 L 700 348', 4))
  paths.push(P(circlePath(700, 336, 8), 3.5))
  // moon + craters
  paths.push(P(circlePath(170, 220, 80), 5.5))
  paths.push(P(circlePath(140, 200, 14), 3.5))
  paths.push(P(circlePath(195, 240, 10), 3.5))
  paths.push(P(circlePath(160, 258, 8), 3.5))
  // the big web + hanging spider
  paths.push(...cornerWeb(956, 44, 92, 178, 300, 4, 5))
  paths.push(P('M 800 260 L 800 420', 4))
  paths.push(P(circlePath(800, 470, 42), 5))
  paths.push(P(circlePath(800, 532, 24), 5))
  paths.push(P(circlePath(791, 536, 5), 3.5))
  paths.push(P(circlePath(809, 536, 5), 3.5))
  paths.push(P('M 762 448 C 730 434, 706 410, 694 380', 4.5))
  paths.push(P('M 758 466 C 722 460, 694 442, 676 416', 4.5))
  paths.push(P('M 760 486 C 726 492, 698 486, 676 468', 4.5))
  paths.push(P('M 838 448 C 870 434, 894 410, 906 380', 4.5))
  paths.push(P('M 842 466 C 878 460, 906 442, 924 416', 4.5))
  paths.push(P('M 840 486 C 874 492, 902 486, 924 468', 4.5))
  paths.push(...sprinkleStars([[360, 300, 14], [560, 250, 16], [520, 370, 10]]))
  // street
  paths.push(P('M 60 1070 L 940 1070', 5))
  paths.push(P('M 140 1130 L 220 1130', 6))
  paths.push(P('M 320 1130 L 400 1130', 6))
  paths.push(P('M 500 1130 L 580 1130', 6))
  paths.push(P('M 680 1130 L 760 1130', 6))
  return {
    id: 'spider-city',
    title: 'Spider City',
    emoji: '🌃',
    paths,
    texts: [{ text: 'NIGHT PATROL', x: 500, y: 108, size: 52, w: 4.5 }],
  }
}

// ------------------------------------------------------------ 18. RAINBOW DAY

function pageRainbow() {
  const paths = [...framePaths()]
  // rainbow bands
  for (const r of [220, 268, 316, 364, 412, 460]) {
    paths.push(P(arcPath(500, 950, r, 197, 343), 5))
  }
  // clouds at both ends
  paths.push(P(cloudPath(190, 890, 80), 5.5))
  paths.push(P(cloudPath(810, 890, 80), 5.5))
  // smiling sun
  paths.push(...sunPaths(160, 220, 60))
  paths.push(P(circlePath(140, 208, 7), 3.5))
  paths.push(P(circlePath(184, 208, 7), 3.5))
  paths.push(P('M 136 240 Q 160 258 186 240', 4))
  // hot-air balloon
  paths.push(
    P('M 806 226 C 856 230, 886 268, 884 316 C 882 356, 850 392, 830 412 L 782 412 C 762 392, 730 356, 728 316 C 726 268, 756 230, 806 226 Z', 5)
  )
  paths.push(P('M 806 226 C 776 258, 776 348, 806 412', 3.5))
  paths.push(P('M 806 226 C 836 258, 836 348, 806 412', 3.5))
  paths.push(P('M 782 412 L 786 448', 3.5))
  paths.push(P('M 830 412 L 826 448', 3.5))
  paths.push(P(roundRectPath(778, 448, 56, 40, 10), 4.5))
  paths.push(P('M 778 468 L 834 468', 3))
  // birds + hearts + stars
  paths.push(P('M 326 330 Q 342 314 358 330 Q 374 314 390 330', 4))
  paths.push(P('M 406 280 Q 422 264 438 280 Q 454 264 470 280', 4))
  paths.push(P(heartPath(320, 520, 26), 4.5))
  paths.push(P(heartPath(680, 520, 26), 4.5))
  paths.push(...sprinkleStars([[540, 240, 18], [620, 380, 14], [120, 420, 12]]))
  // meadow
  paths.push(P('M 60 1130 C 300 1100, 700 1100, 940 1130', 5))
  paths.push(...grassTufts([150, 400, 620, 860], 1128))
  return {
    id: 'rainbow-sky',
    title: 'Rainbow Sky',
    emoji: '🌈',
    paths,
    texts: [{ text: 'RAINBOW DAY!', x: 500, y: 108, size: 54, w: 4.5 }],
  }
}

// -------------------------------------------------------------- 19. SWEET!

function pageIceCream() {
  const paths = [...framePaths()]
  // cone + waffle pattern
  paths.push(P('M 335 660 L 500 1085 L 665 660', 6))
  paths.push(P('M 330 660 C 380 688, 620 688, 670 660', 5))
  paths.push(P('M 352 705 L 610 800', 4))
  paths.push(P('M 385 790 L 580 880', 4))
  paths.push(P('M 420 880 L 548 960', 4))
  paths.push(P('M 648 705 L 390 800', 4))
  paths.push(P('M 615 790 L 420 880', 4))
  paths.push(P('M 580 880 L 452 960', 4))
  // scoops
  paths.push(P(circlePath(350, 590, 100), 5.5))
  paths.push(P(circlePath(650, 590, 100), 5.5))
  paths.push(P(circlePath(500, 470, 115), 5.5))
  // drips off the rim
  paths.push(P('M 410 676 C 412 708, 434 708, 432 678', 4))
  paths.push(P('M 556 672 C 558 706, 580 704, 578 674', 4))
  // cherry
  paths.push(P(circlePath(500, 322, 34), 4.5))
  paths.push(P('M 500 288 C 496 264, 508 244, 526 234', 4))
  // sprinkles
  const sprinkles = [
    [316, 560, 332, 550], [360, 520, 378, 514], [398, 586, 414, 596], [452, 470, 468, 458],
    [500, 420, 518, 416], [540, 470, 556, 460], [600, 540, 618, 532], [648, 586, 664, 596],
    [672, 540, 688, 530], [476, 530, 492, 540],
  ]
  for (const [x1, y1, x2, y2] of sprinkles) paths.push(P(`M ${x1} ${y1} L ${x2} ${y2}`, 5))
  // floating treats
  paths.push(P(heartPath(160, 300, 30), 4.5))
  paths.push(P(heartPath(840, 300, 30), 4.5))
  paths.push(...sprinkleStars([[150, 760, 16], [850, 760, 16]]))
  paths.push(P(circlePath(120, 500, 10), 4))
  paths.push(P(circlePath(880, 500, 10), 4))
  // confetti crumbs
  paths.push(P('M 300 1150 L 322 1142', 4.5))
  paths.push(P('M 420 1158 L 442 1150', 4.5))
  paths.push(P('M 560 1150 L 582 1158', 4.5))
  paths.push(P('M 680 1142 L 702 1150', 4.5))
  return {
    id: 'ice-cream',
    title: 'Ice Cream',
    emoji: '🍦',
    paths,
    texts: [{ text: 'SWEET!', x: 500, y: 108, size: 66, w: 4.5 }],
  }
}

// ------------------------------------------------------------ 20. PARTY TIME!

function pageCake() {
  const paths = [...framePaths()]
  // plate (front rim only, so it doesn't slice through the cake)
  paths.push(P('M 240 1036 C 240 1066, 356 1084, 500 1084 C 644 1084, 760 1066, 760 1036', 5))
  paths.push(P('M 240 1036 L 296 1036', 5))
  paths.push(P('M 704 1036 L 760 1036', 5))
  // bottom tier with icing drips
  paths.push(P('M 300 850 L 300 1020', 5.5))
  paths.push(P('M 700 850 L 700 1020', 5.5))
  paths.push(P('M 300 1020 C 380 1044, 620 1044, 700 1020', 5.5))
  paths.push(
    P('M 300 850 C 316 884, 344 886, 360 856 C 372 888, 404 890, 418 858 C 430 890, 462 892, 476 860 C 488 892, 520 894, 534 860 C 546 892, 578 894, 592 858 C 604 890, 636 888, 648 856 C 662 886, 690 884, 700 850', 5)
  )
  // top tier
  paths.push(P('M 370 660 L 370 844', 5))
  paths.push(P('M 630 660 L 630 844', 5))
  paths.push(P('M 370 844 C 440 864, 560 864, 630 844', 4.5))
  paths.push(
    P('M 370 660 C 384 690, 408 692, 420 664 C 432 694, 460 696, 472 666 C 484 696, 512 698, 524 666 C 536 696, 564 694, 576 664 C 588 692, 616 690, 630 660', 5)
  )
  // cherries beside the top tier
  paths.push(P(circlePath(340, 876, 15), 4))
  paths.push(P(circlePath(660, 876, 15), 4))
  // three candles (Ayaan's number!)
  for (const x of [440, 500, 560]) {
    paths.push(P(roundRectPath(x - 10, 560, 20, 96, 8), 4.5))
    paths.push(P(`M ${x - 10} 592 L ${x + 10} 584`, 3))
    paths.push(P(`M ${x - 10} 622 L ${x + 10} 614`, 3))
    paths.push(P(`M ${x} 512 C ${x + 14} 530, ${x + 12} 550, ${x} 556 C ${x - 12} 550, ${x - 14} 530, ${x} 512 Z`, 4))
  }
  // balloons
  for (const [bx, by, br] of [[170, 380, 58], [830, 360, 64]]) {
    paths.push(
      P(`M ${bx} ${by - br} C ${bx + br * 1.05} ${by - br * 0.95}, ${bx + br * 0.95} ${by + br * 0.5}, ${bx} ${by + br} C ${bx - br * 0.95} ${by + br * 0.5}, ${bx - br * 1.05} ${by - br * 0.95}, ${bx} ${by - br} Z`, 4.5)
    )
    paths.push(P(`M ${bx - 9} ${by + br + 14} L ${bx} ${by + br} L ${bx + 9} ${by + br + 14} Z`, 4))
    paths.push(P(`M ${bx} ${by + br + 14} C ${bx - 14} ${by + br + 50}, ${bx + 14} ${by + br + 86}, ${bx} ${by + br + 122}`, 3.5))
  }
  // confetti
  paths.push(P(circlePath(260, 240, 9), 4))
  paths.push(P(circlePath(740, 230, 10), 4))
  paths.push(P(circlePath(150, 620, 8), 4))
  paths.push(P(circlePath(860, 600, 9), 4))
  paths.push(P('M 300 300 L 318 288', 4.5))
  paths.push(P('M 680 296 L 698 308', 4.5))
  paths.push(P('M 200 520 L 220 512', 4.5))
  paths.push(P('M 790 520 L 806 530', 4.5))
  paths.push(P('M 350 206 L 366 230 L 334 230 Z', 4))
  paths.push(P('M 650 206 L 666 230 L 634 230 Z', 4))
  paths.push(...sprinkleStars([[120, 800, 13], [880, 800, 13]]))
  return {
    id: 'party-cake',
    title: 'Party Cake',
    emoji: '🎂',
    paths,
    texts: [
      { text: 'PARTY TIME!', x: 500, y: 108, size: 56, w: 4.5 },
      { text: 'AYAAN', x: 500, y: 945, size: 74, w: 4.5 },
      { text: 'HIP HIP HOORAY!', x: 500, y: 1165, size: 38, w: 4 },
    ],
  }
}

// ---------------------------------------------------------------------------

export const PAGES = [
  HERO_PAGE,
  pageSpideyMask(),
  pageKickIt(),
  pageGoal(),
  pageJersey(),
  pageMyName(),
  pagePortugal(),
  pageChampion(),
  pageMonsterTruck(),
  pageRaceCar(),
  pageRocket(),
  pageHelicopter(),
  pageDino(),
  pageRobot(),
  pageShark(),
  pagePuppy(),
  pageWebCity(),
  pageRainbow(),
  pageIceCream(),
  pageCake(),
]

export function getPage(id) {
  return PAGES.find((p) => p.id === id) || PAGES[0]
}
