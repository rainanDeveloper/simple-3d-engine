export class Vector3 {
  constructor(x = 0, y = 0, z = 0) {
    this.x = x;
    this.y = y;
    this.z = z;
  }

  add(v) {
    return new Vector3(this.x + v.x, this.y + v.y, this.z + v.z);
  }

  subtract(v) {
    return new Vector3(this.x - v.x, this.y - v.y, this.z - v.z);
  }

  cros(v) {
    return new Vector3(
      (this.y * v.z - this.z * v.y),
      (this.z * v.x - this.x * v.z),
      (this.x * v.y - this.y * v.x)
    )
  }

  dot(v) {
    return new Vector3(
      (this.x * v.x),
      (this.y * v.y),
      (this.z * v.z),
    )
  }

  scalarMultiplication(number) {
    return new Vector3(number * this.x, number * this.y, number * this.z);
  }

  scale(s) {
    return new Vector3(this.x * s, this.y * s, this.z * s);
  }

  getLength() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z) // length of a vector
  }

  normalize() {
    const length = this.getLength();
    if (length === 0) return new Vector3(0, 0, 0); // avoid division by zero
    return new Vector3(this.x / length, this.y / length, this.z / length)
  }

  distance(v) {
    return Math.sqrt(Math.pow((this.x - v.x), 2) + Math.pow((this.y - v.y), 2) + Math.pow((this.z - v.z), 2))
  }
}