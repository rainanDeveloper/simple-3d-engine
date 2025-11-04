import { Vector3 } from "./math/vectors.js";

export class ThreeDElement {
  center;
  vertices;
  edges;
  faces;

  rotateY(angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    this.vertices = this.vertices.map(v => {
      const dx = v.x - this.center.x;
      const dz = v.z - this.center.z;
      return new Vector3(
        this.center.x + dx * cos - dz * sin,
        v.y,
        this.center.z + dx * sin + dz * cos
      );
    });
  }

  rotateX(angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    this.vertices = this.vertices.map(v => {
      const dy = v.y - this.center.y;
      const dz = v.z - this.center.z;
      return new Vector3(
        v.x,
        this.center.y + dy * cos - dz * sin,
        this.center.z + dy * sin + dz * cos
      );
    });
  }

  getFaceNormal(face) {
    const [v1, v2, v3] = face;

    const edge1 = v2.subtract(v1); // get vector representing edge 1 (based on vertices)
    const edge2 = v3.subtract(v1); // get vector representing edge 2 (based on vertices)

    const normal = edge1.cross(edge2).normalize();

    return normal;
  }
}