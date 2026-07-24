// ============================================================================
// Page 1 — "Ronaldo & Spidey": Cristiano mid-Siuuu next to a swinging
// Spiderman. The original hero artwork of the app.
// ============================================================================

import {
  ART_W,
  ART_H,
  P,
  starPath,
  circlePath,
  soccerBall,
  cornerWeb,
  limbPath,
  framePaths,
  drawPage,
  buildPageMask,
} from './artlib.js'

export { ART_W, ART_H }

// ---------------------------------------------------------------------------
// RONALDO — the Siuuu: wide stance, chest out, arms swept down & back
// ---------------------------------------------------------------------------

const RONALDO = [
  // hair — short crop with the CR7 quiff
  P(
    'M 292 372 C 288 352, 292 336, 303 327 C 302 317, 312 310, 321 315 C 329 306, 343 306, 350 313 C 362 316, 373 330, 377 346 C 378 354, 378 364, 377 372 C 371 360, 362 352, 350 349 C 335 345, 313 349, 305 357 C 299 361, 295 366, 292 372 Z',
    5
  ),
  // face
  P(
    'M 292 372 C 290 402, 298 430, 312 446 C 322 458, 344 458, 354 446 C 368 430, 376 402, 377 372',
    5
  ),
  // ears
  P('M 292 396 C 281 391, 276 402, 282 413 C 286 419, 291 419, 293 414', 4.5),
  P('M 377 396 C 388 391, 393 402, 387 413 C 383 419, 378 419, 376 414', 4.5),
  // brows
  P('M 306 392 Q 316 386, 328 390', 5),
  P('M 338 390 Q 350 386, 360 392', 5),
  // eyes
  P(circlePath(321, 407, 7), 4),
  P(circlePath(347, 407, 7), 4),
  // nose
  P('M 334 407 C 331 415, 330 421, 336 424', 4),
  // big shouting mouth (the SIUUU)
  P('M 319 433 C 325 429, 341 429, 347 433 C 346 448, 320 448, 319 433 Z', 4.5),
  // neck
  P('M 318 455 L 316 470', 5),
  P('M 348 455 L 350 470', 5),
  // jersey silhouette: shoulders, short sleeves, puffed chest, hem
  P(
    'M 307 470 L 247 486 C 236 508, 227 529, 222 548 L 262 560 C 266 546, 269 531, 271 517 C 261 572, 271 622, 284 652 L 376 652 C 389 622, 399 572, 389 517 C 391 531, 394 546, 398 560 L 438 548 C 433 529, 424 508, 413 486 L 353 470',
    5.5
  ),
  // crew collar
  P('M 307 470 C 316 483, 344 483, 353 470', 5),
  P('M 311 470 C 318 477, 342 477, 349 470', 4),
  // sleeve trim
  P('M 226 542 L 265 554', 4),
  P('M 434 542 L 395 554', 4),
  // left arm — thrust down and back, open palm facing behind
  P(
    'M 222 548 C 196 570, 172 600, 155 634 C 143 658, 133 682, 127 702 C 118 710, 112 722, 114 734 C 116 748, 128 756, 142 752 C 156 748, 164 736, 164 722 C 172 690, 186 646, 204 610 C 214 590, 232 570, 262 560',
    5.5
  ),
  P('M 121 724 C 127 734, 136 743, 147 749', 3.5),
  P('M 131 712 C 136 722, 144 731, 154 737', 3.5),
  // right arm — thrust down and back
  P(
    'M 438 548 C 464 570, 488 600, 505 634 C 517 658, 527 682, 533 702 C 542 710, 548 722, 546 734 C 544 748, 532 756, 518 752 C 504 748, 496 736, 496 722 C 488 690, 474 646, 456 610 C 446 590, 428 570, 398 560',
    5.5
  ),
  P('M 539 724 C 533 734, 524 743, 513 749', 3.5),
  P('M 529 712 C 524 722, 516 731, 506 737', 3.5),
  // shorts with wide leg openings
  P(
    'M 284 652 C 270 690, 259 722, 252 752 L 318 766 C 324 748, 328 737, 330 729 C 332 737, 336 748, 342 766 L 408 752 C 401 722, 390 690, 376 652',
    5.5
  ),
  // waistband
  P('M 282 666 C 312 674, 348 674, 378 666', 4),
  // shorts side stripes
  P('M 266 700 C 262 716, 258 732, 256 744', 4),
  P('M 394 700 C 398 716, 402 732, 404 744', 4),
  // left leg — planted wide
  P('M 252 752 C 236 800, 220 856, 210 910 C 202 952, 196 982, 192 1006', 5.5),
  P('M 318 766 C 300 816, 282 868, 266 918 C 254 956, 244 988, 238 1012', 5.5),
  // right leg — planted wide
  P('M 408 752 C 424 800, 440 856, 450 910 C 458 952, 464 982, 468 1006', 5.5),
  P('M 342 766 C 360 816, 378 868, 394 918 C 406 956, 416 988, 422 1012', 5.5),
  // sock cuffs (two stripes each = colorable bands)
  P('M 216 891 C 232 902, 252 901, 269 889', 4.5),
  P('M 213 908 C 229 919, 249 918, 266 906', 4.5),
  P('M 391 889 C 408 901, 428 902, 444 891', 4.5),
  P('M 394 906 C 411 918, 431 919, 447 908', 4.5),
  // left boot
  P(
    'M 192 1006 C 179 1012, 163 1018, 151 1026 C 139 1034, 135 1047, 147 1054 C 161 1061, 189 1061, 213 1058 C 227 1056, 235 1050, 236 1040 L 238 1012 C 225 1019, 205 1015, 192 1006 Z',
    5.5
  ),
  P('M 143 1045 C 165 1052, 203 1054, 234 1050', 4),
  P('M 206 1016 L 201 1032', 3.5),
  P('M 219 1019 L 215 1035', 3.5),
  // right boot
  P(
    'M 468 1006 C 481 1012, 497 1018, 509 1026 C 521 1034, 525 1047, 513 1054 C 499 1061, 471 1061, 447 1058 C 433 1056, 425 1050, 424 1040 L 422 1012 C 435 1019, 455 1015, 468 1006 Z',
    5.5
  ),
  P('M 517 1045 C 495 1052, 457 1054, 426 1050', 4),
  P('M 454 1016 L 459 1032', 3.5),
  P('M 441 1019 L 445 1035', 3.5),
  // ground line
  P('M 210 1092 C 280 1102, 400 1102, 470 1092', 4.5),
]

// ---------------------------------------------------------------------------
// SPIDERMAN — swinging in from the top-right web on a rope
// ---------------------------------------------------------------------------

function buildSpiderman() {
  const paths = []
  // web rope from the corner web down to the gripping fist
  paths.push(P('M 888 176 C 862 240, 830 330, 800 406', 5))
  // gripping fist
  paths.push(
    P('M 782 430 C 776 414, 788 400, 804 404 C 819 408, 823 428, 811 440 C 799 450, 788 444, 782 430 Z', 5)
  )
  // grip arm: shoulder -> elbow -> wrist (one smooth closed limb)
  paths.push(P(limbPath([[748, 530], [780, 484], [799, 446]], [17, 13, 12]), 5))
  // glove cuff near the fist
  paths.push(P('M 784 452 L 806 462', 4))
  // head (tilted egg)
  paths.push(
    P('M 682 474 C 676 448, 692 428, 718 427 C 746 426, 762 448, 758 476 C 754 500, 738 513, 717 513 C 697 513, 687 498, 682 474 Z', 5.5)
  )
  // big almond Spidey eyes (wrapping wide toward the head sides)
  paths.push(P('M 710 480 C 698 478, 687 469, 686 456 C 685 447, 692 441, 700 443 C 708 446, 712 457, 712 468 C 712 473, 711 477, 710 480 Z', 4.5))
  paths.push(P('M 730 480 C 742 478, 753 469, 754 456 C 755 447, 748 441, 740 443 C 732 446, 728 457, 728 468 C 728 473, 729 477, 730 480 Z', 4.5))
  // minimal mask webbing
  paths.push(P('M 720 429 L 720 440', 3.5))
  // torso (tilted, leaning into the swing)
  paths.push(
    P('M 684 510 C 660 524, 646 554, 644 588 C 643 606, 648 622, 658 632 L 706 642 C 726 624, 748 592, 757 560 C 762 542, 762 526, 757 517 C 734 502, 706 502, 684 510 Z', 5.5)
  )
  // belt
  paths.push(P('M 652 614 C 670 626, 690 633, 704 636', 4))
  // suit side panels
  paths.push(P('M 668 522 C 658 548, 654 576, 656 602', 4))
  paths.push(P('M 744 530 C 736 558, 726 586, 714 612', 4))
  // chest spider emblem (chunky, kid-friendly)
  paths.push(P('M 700 552 C 705 552, 708 558, 708 566 C 708 576, 704 581, 700 581 C 696 581, 692 576, 692 566 C 692 558, 695 552, 700 552 Z', 3.5))
  paths.push(P(circlePath(700, 546, 4), 3.5))
  paths.push(P('M 693 555 C 687 551, 683 547, 681 542', 3.5))
  paths.push(P('M 691 566 C 685 566, 680 563, 676 558', 3.5))
  paths.push(P('M 693 575 C 688 578, 685 582, 683 587', 3.5))
  paths.push(P('M 707 555 C 713 551, 717 547, 719 542', 3.5))
  paths.push(P('M 709 566 C 715 566, 720 563, 724 558', 3.5))
  paths.push(P('M 707 575 C 712 578, 715 582, 717 587', 3.5))
  // thwip arm: shoulder -> elbow -> wrist
  paths.push(P(limbPath([[686, 516], [648, 558], [620, 592]], [15, 12.5, 10.5]), 5))
  // glove cuff near thwip hand
  paths.push(P('M 610 586 L 626 602', 4))
  // thwip hand: palm + two web-shooting fingers
  paths.push(
    P('M 592 596 C 582 602, 578 614, 585 624 C 592 634, 606 636, 615 628 C 622 622, 624 612, 619 604 C 613 594, 601 590, 592 596 Z', 4.5)
  )
  paths.push(P('M 585 610 C 574 608, 564 602, 557 594', 7))
  paths.push(P('M 592 624 C 584 630, 578 638, 575 646', 7))
  // near leg — bent, trailing behind the swing
  paths.push(P(limbPath([[704, 626], [716, 698], [680, 748]], [19, 14.5, 10.5]), 5.5))
  // near boot
  paths.push(
    P('M 690 742 C 696 754, 692 768, 678 776 C 665 783, 653 779, 651 769 C 649 760, 656 752, 666 747 C 674 743, 683 740, 690 742 Z', 5)
  )
  paths.push(P('M 666 736 L 692 744', 3.5))
  // far leg — extended back
  paths.push(P(limbPath([[668, 614], [634, 686], [606, 748]], [17.5, 12.5, 9.5]), 5.5))
  // far boot (pointed toe)
  paths.push(
    P('M 618 744 C 622 758, 616 772, 601 782 C 588 790, 576 787, 573 777 C 571 768, 578 760, 588 754 C 598 748, 608 743, 618 744 Z', 5)
  )
  paths.push(P('M 610 734 L 632 744', 3.5))
  // swoosh motion arcs echoing the swing
  paths.push(P('M 906 214 C 882 282, 858 350, 838 408', 4))
  paths.push(P('M 928 250 C 908 306, 888 362, 872 412', 4))
  return paths
}

// ---------------------------------------------------------------------------
// Decorations: frame, badge, webs, ball, trophy, stars, bolts
// ---------------------------------------------------------------------------

function buildDecorations() {
  const paths = [...framePaths()]
  // corner webs
  paths.push(...cornerWeb(956, 44, 92, 178, 150, 3, 4))
  paths.push(...cornerWeb(44, 1206, 272, 358, 112, 3, 4))
  // "3" hero badge (Ayaan's number)
  paths.push(P(circlePath(140, 215, 46), 5.5))
  paths.push(P(circlePath(140, 215, 36), 4))
  // soccer ball
  paths.push(...soccerBall(812, 1032, 100))
  // trophy (bottom left)
  paths.push(P('M 112 1078 L 192 1078', 5))
  paths.push(P('M 118 1078 C 118 1108, 130 1128, 152 1128 C 174 1128, 186 1108, 186 1078', 5))
  paths.push(P('M 117 1086 C 103 1084, 99 1098, 109 1106 C 113 1109, 117 1110, 120 1108', 4.5))
  paths.push(P('M 187 1086 C 201 1084, 205 1098, 195 1106 C 191 1109, 187 1110, 184 1108', 4.5))
  paths.push(P('M 146 1128 L 142 1146 L 162 1146 L 158 1128', 4.5))
  paths.push(P('M 130 1146 L 174 1146 L 179 1162 L 125 1162 Z', 4.5))
  paths.push(P(starPath(152, 1100, 11), 3.5))
  // scattered stars
  paths.push(P(starPath(84, 106, 21), 4.5))
  paths.push(P(starPath(552, 210, 15), 4))
  paths.push(P(starPath(92, 560, 17), 4))
  paths.push(P(starPath(930, 610, 14), 4))
  paths.push(P(starPath(540, 950, 16), 4))
  // lightning bolt
  paths.push(P('M 566 240 L 546 274 L 559 274 L 548 304 L 576 268 L 561 268 L 572 240 Z', 4.5))
  // geometric bubbles + triangles
  paths.push(P(circlePath(80, 660, 14), 4))
  paths.push(P(circlePath(936, 700, 13), 4))
  paths.push(P(circlePath(556, 330, 10), 4))
  paths.push(P('M 916 788 L 930 814 L 902 814 Z', 4))
  paths.push(P('M 96 806 L 110 832 L 82 832 Z', 4))
  return paths
}

const TEXTS = [
  { text: "AYAAN'S HEROES", x: 500, y: 108, size: 56, w: 4.5 },
  { text: '3', x: 140, y: 218, size: 50, w: 4 },
  { text: '7', x: 330, y: 582, size: 92, w: 4.5 },
  { text: 'SIUUU!', x: 330, y: 1156, size: 62, w: 4.5 },
  { text: 'THWIP!', x: 566, y: 548, size: 30, w: 3.5 },
]

export const HERO_PAGE = {
  id: 'hero-duo',
  title: 'Ronaldo & Spidey',
  emoji: '⚽',
  paths: [...buildDecorations(), ...RONALDO, ...buildSpiderman()],
  texts: TEXTS,
}

// Back-compat for tooling/scripts that render the hero page directly.
export const ALL_PATHS = HERO_PAGE.paths
export function drawLineArt(ctx, scale = 1) {
  drawPage(ctx, HERO_PAGE, scale)
}
export function buildLineMask() {
  return buildPageMask(HERO_PAGE)
}
