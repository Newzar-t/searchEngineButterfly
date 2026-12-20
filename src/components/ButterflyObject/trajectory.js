import { Vector3 } from "three";
const trajectories = [
  // 1
  [
    new Vector3(-12.8, 7.0, -13.0),
    new Vector3(-13.6, 9.2, -9.5),
    new Vector3(-16.0, 9.0, -8.2),
    new Vector3(-18.2, 8.8, -10.5),
    new Vector3(-18.4, 11.0, -14.7),
    new Vector3(-16.5, 13.2, -17.3),
    new Vector3(-14.2, 13.0, -16.6),
  ],
  // 2
  [
    new Vector3(-5.7, 15, -9.6),
    new Vector3(-5.1, 13.3, -13.2),
    new Vector3(-6.2, 10.3, -16.1),
    new Vector3(-8.3, 9.4, -16.7),
    new Vector3(-10.0, 9.7, -14.8),
    new Vector3(-10.2, 8.0, -11.4),
    new Vector3(-8.6, 5, -8.6),
  ],
  // 3
  [
    new Vector3(-0.2, 7.1, -8.0),
    new Vector3(-2.8, 6.8, -9.8),
    new Vector3(-3.6, 7.6, -14.4),
    new Vector3(-1.6, 10.5, -18.3),
    new Vector3(1.5, 12.4, -18.3),
    new Vector3(3.3, 12.2, -14.5),
    new Vector3(2.7, 12.9, -10.2),
  ],
  // 4
  [
    new Vector3(5.7, 13.2, -9.6),
    new Vector3(7.7, 10.8, -8.1),
    new Vector3(9.5, 10.8, -10.0),
    new Vector3(10.0, 11.2, -13.7),
    new Vector3(8.9, 9.2, -16.9),
    new Vector3(6.9, 6.8, -17.7),
    new Vector3(5.2, 6.8, -14.9),
  ],
  // 5
  [
    new Vector3(12.6, 5.1, -13.6),
    new Vector3(13.8, 6.5, -16.9),
    new Vector3(16.5, 9.6, -17.6),
    new Vector3(18.7, 10.8, -14.8),
    new Vector3(18.5, 10.4, -10.7),
    new Vector3(16.2, 11.9, -8.5),
    new Vector3(13.7, 14.9, -9.7),
  ],
  // 6
  [
    new Vector3(-17.3, 12.8, -3.8),
    new Vector3(-18.4, 13.0, -0.4),
    new Vector3(-17.4, 12.5, 2.8),
    new Vector3(-15.3, 9.7, 3.8),
    new Vector3(-13.3, 7.5, 2.2),
    new Vector3(-12.7, 7.7, -1.1),
    new Vector3(-14.1, 7.2, -4.2),
  ],
  // 7
  [
    new Vector3(-7.2, 6.7, -4.9),
    new Vector3(-5.2, 9.2, -2.6),
    new Vector3(-4.9, 9.3, 2.2),
    new Vector3(-6.8, 8.8, 5.6),
    new Vector3(-9.4, 10.7, 4.9),
    new Vector3(-10.7, 13.2, 0.8),
    new Vector3(-9.8, 13.3, -3.3),
  ],
  // 8
  [
    new Vector3(2.5, 14.8, -2.8),
    new Vector3(0.4, 13.6, -4.9),
    new Vector3(-1.6, 10.5, -3.5),
    new Vector3(-2.4, 9.1, 0.1),
    new Vector3(-1.6, 9.5, 3.6),
    new Vector3(0.5, 8.2, 4.8),
    new Vector3(2.6, 5.2, 2.6),
  ],
  // 9
  [
    new Vector3(10.8, 7.2, 1.2),
    new Vector3(9.2, 7.2, 4.2),
    new Vector3(6.1, 7.5, 4.3),
    new Vector3(4.1, 10.2, 1.2),
    new Vector3(4.8, 12.5, -2.8),
    new Vector3(7.5, 12.5, -4.6),
    new Vector3(10.1, 12.8, -2.9),
  ],
  // 10
  [
    new Vector3(16.7, 13.5, 4.1),
    new Vector3(17.9, 10.9, 0.9),
    new Vector3(17.3, 10.5, -2.3),
    new Vector3(15.6, 11.1, -3.8),
    new Vector3(13.8, 9.5, -2.7),
    new Vector3(13.1, 6.9, 0.5),
    new Vector3(14.0, 6.5, 3.9),
  ],
  // 11
  [
    new Vector3(-16.5, 5.3, 17.7),
    new Vector3(-18.5, 6.3, 14.9),
    new Vector3(-18.4, 9.3, 10.1),
    new Vector3(-16.1, 11.0, 7.2),
    new Vector3(-13.3, 10.7, 8.6),
    new Vector3(-12.3, 11.7, 13.0),
    new Vector3(-13.6, 14.7, 16.8),
  ],
  // 12
  [
    new Vector3(-10.7, 12.8, 15.1),
    new Vector3(-8.6, 12.7, 17.7),
    new Vector3(-6.3, 12.5, 16.8),
    new Vector3(-5.1, 10.0, 13.5),
    new Vector3(-5.8, 7.5, 9.9),
    new Vector3(-7.9, 7.3, 8.1),
    new Vector3(-10.3, 7.2, 9.8),
  ],
  // 13
  [
    new Vector3(-2.5, 6.4, 11.3),
    new Vector3(-0.8, 9.0, 8.6),
    new Vector3(1.7, 9.6, 9.0),
    new Vector3(3.2, 9.0, 12.5),
  ],
  // 14
  [
    new Vector3(-8.4, 7.2, -1.3),
    new Vector3(-5.5, 7.5, -0.2),
    new Vector3(-3.6, 7.6, 2.8),
    new Vector3(-5.6, 7.6, 6.1),
    new Vector3(-9.5, 8.1, 6.3),
    new Vector3(-11.9, 7.7, 3.5),
  ],
  // 15
  [
    new Vector3(13.5, 7.3, 15.0),
    new Vector3(11.8, 7.1, 16.9),
    new Vector3(9.3, 8.1, 16.8),
    new Vector3(7.5, 7.3, 15.0),
    new Vector3(7.2, 8.0, 12.3),
    new Vector3(9.4, 7.2, 10.7),
    new Vector3(12.1, 7.7, 10.3),
  ],
  // 16
  [
    new Vector3(9.3, 8.1, -2.9),
    new Vector3(7.3, 8.9, -1.4),
    new Vector3(5.0, 9.4, -2.3),
    new Vector3(4.3, 8.4, -4.4),
    new Vector3(4.6, 7.6, -6.7),
    new Vector3(6.7, 7.7, -7.9),
    new Vector3(9.0, 7.4, -6.9),
  ],
  // 17
  [
    new Vector3(17.1, 7.1, 8.8),
    new Vector3(17.5, 6.8, 5.3),
    new Vector3(14.7, 7.7, 3.2),
    new Vector3(11.6, 7.8, 4.3),
    new Vector3(10.6, 8.5, 7.2),
    new Vector3(11.7, 7.4, 10.4),
    new Vector3(15.4, 6.8, 10.7),
  ],
  // 18
  [
    new Vector3(15.8, 7.6, -6.4),
    new Vector3(17.5, 8.1, -8.0),
    new Vector3(18.2, 8.1, -10.2),
    new Vector3(16.7, 8.6, -12.2),
    new Vector3(14.4, 8.7, -12.2),
    new Vector3(13.0, 8.4, -10.7),
    new Vector3(12.6, 7.5, -8.8),
  ],
  // 19
  [
    new Vector3(3.0, 7.0, 12.3),
    new Vector3(2.5, 6.5, 15.6),
    new Vector3(-0.2, 7.6, 17.9),
    new Vector3(-3.9, 7.4, 16.8),
    new Vector3(-4.9, 8.8, 13.1),
    new Vector3(-2.5, 9.2, 10.6),
    new Vector3(1.0, 7.9, 9.4),
  ],
  // 20
  [
    new Vector3(16.0, 6.9, -6.6),
    new Vector3(12.4, 7.4, -6.8),
    new Vector3(10.0, 7.9, -4.0),
    new Vector3(11.0, 7.5, -0.4),
    new Vector3(14.4, 8.0, 0.8),
    new Vector3(17.2, 7.9, -1.3),
    new Vector3(17.5, 7.9, -4.7),
  ],
  // 21
  [
    new Vector3(-12.8, 8.1, -10.1),
    new Vector3(-10.7, 8.8, -8.9),
    new Vector3(-10.1, 8.9, -6.8),
    new Vector3(-11.2, 7.7, -4.8),
    new Vector3(-13.3, 8.0, -4.4),
    new Vector3(-15.5, 7.9, -5.3),
    new Vector3(-15.7, 7.7, -7.7),
  ],
  // 22
  [
    new Vector3(4.6, 7.6, -15.9),
    new Vector3(4.3, 8.7, -13.2),
    new Vector3(2.6, 7.7, -11.6),
    new Vector3(-0.1, 7.3, -11.3),
    new Vector3(-1.5, 8.7, -13.7),
    new Vector3(-0.7, 7.8, -16.1),
    new Vector3(1.5, 7.8, -17.7),
  ],
  // 23
  [
    new Vector3(4.2, 7.0, -3.8),
    new Vector3(3.5, 7.0, -0.7),
    new Vector3(6.0, 6.4, 1.4),
    new Vector3(9.0, 7.2, 0.3),
    new Vector3(9.3, 6.2, -2.9),
    new Vector3(6.8, 6.9, -4.8),
  ],
  // 24
  [
    new Vector3(4.0, 6.9, 5.4),
    new Vector3(3.3, 5.8, 2.6),
    new Vector3(0.7, 7.2, 1.1),
    new Vector3(-1.7, 6.4, 2.8),
    new Vector3(-2.5, 6.6, 5.7),
    new Vector3(-0.4, 7.2, 8.0),
    new Vector3(2.7, 5.7, 7.7),
  ],
  // 25
  [
    new Vector3(-3.3, 5.7, -13.0),
    new Vector3(-0.2, 6.0, -13.5),
    new Vector3(1.8, 6.8, -11.1),
    new Vector3(1.4, 7.7, -7.7),
    new Vector3(-2.2, 6.4, -6.7),
    new Vector3(-5.0, 5.3, -9.4),
  ],
  // 26
  [
    new Vector3(-2.7, 7.7, 12.0),
    new Vector3(-6.0, 8.1, 10.9),
    new Vector3(-9.3, 7.8, 12.0),
    new Vector3(-9.3, 8.7, 15.6),
    new Vector3(-7.1, 8.6, 18.1),
    new Vector3(-3.5, 8.1, 17.8),
  ],
  // 27
  [
    new Vector3(-3.6, 6.6, -10.4),
    new Vector3(-5.7, 6.6, -11.4),
    new Vector3(-8.1, 7.9, -11.2),
    new Vector3(-9.0, 8.6, -8.7),
    new Vector3(-7.4, 8.5, -6.8),
    new Vector3(-5.2, 8.5, -6.2),
  ],
  // 28
  [
    new Vector3(13.8, 7.2, 9.8),
    new Vector3(13.9, 5.3, 13.8),
    new Vector3(10.9, 5.9, 16.3),
    new Vector3(7.3, 5.9, 15.1),
    new Vector3(5.6, 7.4, 11.7),
    new Vector3(8.0, 7.2, 8.9),
  ],
  // 29
  [
    new Vector3(11.4, 8.7, 9.7),
    new Vector3(13.8, 8.5, 8.7),
    new Vector3(15.7, 8.0, 10.4),
    new Vector3(16.8, 8.0, 12.7),
    new Vector3(15.0, 8.1, 14.5),
    new Vector3(12.7, 8.6, 15.5),
    new Vector3(10.5, 8.2, 14.0),
  ],
  // 30
  [
    new Vector3(-8.8, 6.4, 7.0),
    new Vector3(-10.9, 6.5, 7.8),
    new Vector3(-12.9, 7.7, 6.4),
    new Vector3(-13.5, 7.2, 4.1),
    new Vector3(-11.9, 6.9, 2.1),
    new Vector3(-9.5, 6.8, 2.4),
    new Vector3(-7.7, 6.8, 3.7),
  ],
  // 31
  [
    new Vector3(-7.9, 7.3, -15.8),
    new Vector3(-10.6, 7.5, -16.5),
    new Vector3(-13.3, 6.7, -16.6),
    new Vector3(-14.7, 6.1, -14.2),
    new Vector3(-14.4, 5.7, -11.5),
    new Vector3(-12.4, 6.1, -9.7),
    new Vector3(-9.8, 6.3, -10.1),
  ],
  // 32
  [
    new Vector3(-11.1, 7.5, -7.1),
    new Vector3(-8.4, 6.8, -9.4),
    new Vector3(-5.0, 7.1, -8.6),
    new Vector3(-2.9, 6.8, -5.4),
    new Vector3(-5.2, 6.1, -2.1),
    new Vector3(-9.2, 6.8, -1.7),
  ],
  // 33
  [
    new Vector3(-10.1, 8.1, -11.3),
    new Vector3(-11.1, 7.9, -15.0),
    new Vector3(-9.0, 8.4, -17.9),
    new Vector3(-5.4, 8.6, -18.9),
    new Vector3(-3.1, 9.1, -16.0),
    new Vector3(-2.6, 8.4, -12.5),
    new Vector3(-5.9, 8.4, -11.1),
  ],
  // 34
  [
    new Vector3(16.4, 6.7, 7.4),
    new Vector3(13.3, 5.6, 7.5),
    new Vector3(11.6, 5.7, 4.9),
    new Vector3(11.4, 5.7, 1.8),
    new Vector3(14.0, 6.6, -0.1),
    new Vector3(17.0, 7.6, 0.2),
    new Vector3(19.2, 7.3, 2.4),
  ],
  // 35
  [
    new Vector3(2.5, 8.1, -6.6),
    new Vector3(-0.2, 8.9, -7.5),
    new Vector3(-0.5, 8.3, -10.1),
    new Vector3(0.3, 8.2, -12.6),
    new Vector3(3.1, 7.0, -13.0),
    new Vector3(5.5, 7.6, -11.3),
    new Vector3(4.8, 7.5, -8.6),
  ],
  // 36
  [
    new Vector3(16.3, 6.8, -4.7),
    new Vector3(12.7, 6.5, -5.5),
    new Vector3(11.2, 6.5, -9.1),
    new Vector3(14.2, 6.6, -11.7),
    new Vector3(18.5, 6.6, -11.2),
    new Vector3(19.0, 7.5, -6.8),
  ],
  // 37
  [
    new Vector3(-15.7, 6.7, 16.0),
    new Vector3(-12.9, 7.1, 17.3),
    new Vector3(-10.6, 7.7, 15.4),
    new Vector3(-9.9, 6.3, 12.5),
    new Vector3(-11.8, 6.4, 10.1),
    new Vector3(-15.0, 5.9, 10.2),
    new Vector3(-17.1, 6.5, 12.5),
  ],
  // 38
  [
    new Vector3(-4.0, 6.5, 14.1),
    new Vector3(-6.3, 6.5, 13.9),
    new Vector3(-8.3, 7.0, 12.6),
    new Vector3(-8.3, 6.6, 10.1),
    new Vector3(-6.4, 6.4, 8.7),
    new Vector3(-4.0, 6.6, 8.4),
    new Vector3(-2.7, 6.3, 10.3),
  ],
  // 39
  [
    new Vector3(-14.4, 8.9, -0.3),
    new Vector3(-12.3, 9.1, -3.8),
    new Vector3(-8.8, 8.7, -4.9),
    new Vector3(-6.4, 8.8, -2.1),
    new Vector3(-7.3, 8.7, 1.4),
    new Vector3(-10.7, 8.5, 2.4),
  ],
  // 40
  [
    new Vector3(11.7, 7.7, -11.2),
    new Vector3(9.4, 8.5, -12.9),
    new Vector3(9.7, 7.4, -15.7),
    new Vector3(12.3, 7.7, -17.1),
    new Vector3(14.9, 7.1, -15.3),
    new Vector3(14.3, 7.5, -12.1),
  ],
  // 41
  [
    new Vector3(-11.8, 8.6, 15.0),
    new Vector3(-13.7, 7.9, 15.4),
    new Vector3(-15.6, 8.3, 14.5),
    new Vector3(-15.8, 7.9, 12.5),
    new Vector3(-14.9, 8.1, 10.7),
    new Vector3(-12.9, 8.8, 10.0),
    new Vector3(-11.2, 8.5, 11.1),
  ],
];

export default trajectories;
