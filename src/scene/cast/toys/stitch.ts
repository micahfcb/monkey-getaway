/** Rigid patches bound to one skeleton. The body, face, moving props and airborne
 * toys share one draw, including the parts that pop out in the last round. */
import {
  Bone, BufferGeometry, CatmullRomCurve3, Color, Float32BufferAttribute, Matrix4, MeshLambertMaterial,
  Skeleton, SkinnedMesh, SphereGeometry, TorusGeometry, TubeGeometry, Uint16BufferAttribute, Vector3,
} from "three"
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"
import { finish, KINDS, throwsShade, type Kind } from "../../kit.ts"

export const ink = 0x2b1533, white = 0xffefd3, gold = 0xffac21, red = 0xec2446, teal = 0x1ed7bb
export type Point = [number, number, number]
export type Finish = Kind | 'bead' | 'light'
export function joint(parent?: Bone, x = 0, y = 0, z = 0) {
  const b = new Bone()
  b.position.set(x,y,z)
  parent?.add(b)
  return b
}
export class Stitch {
  private positions: number[] = []
  private normal: number[] = []
  private flags: number[] = []
  private cloth: number[] = []
  private colors: number[] = []
  private bones: Bone[] = []
  private ids: number[] = []
  private weights: number[] = []
  private triangles: number[] = []
  root = joint()
  add(b: Bone, g: BufferGeometry, c: number, at: Point, kind: Finish = 'plush') {
    const color = new Color(c), { position, normal, uv } = g.attributes, first = this.positions.length / 3
    const id = this.bones.includes(b) ? this.bones.indexOf(b) : this.bones.push(b) - 1
    const surface = kind === 'light' || kind === 'bead' ? 'fabric' : kind
    for (let i = 0; i < position.count; i++) {
      this.positions.push(position.getX(i)+at[0], position.getY(i)+at[1], position.getZ(i)+at[2])
      this.normal.push(normal.getX(i), normal.getY(i), normal.getZ(i))
      this.cloth.push(uv.getX(i), uv.getY(i))
      this.flags.push(0, kind === 'light' ? .58 : 0, kind === 'bead' ? .72 : 0, KINDS.indexOf(surface) / 8)
      const ao = .88 + .12 * normal.getY(i)
      this.colors.push(color.r * ao, color.g * ao, color.b * ao)
      this.ids.push(id,0,0,0)
      this.weights.push(1,0,0,0)
    }
    for (let i = 0; i < (g.index?.count ?? position.count); i++) this.triangles.push(first + (g.index?.getX(i) ?? i))
    g.dispose()
  }
  puff(b: Bone, c: number, at: Point, size: Point, tilt = 0, n = 10, kind: Finish = 'plush') {
    this.add(b, new SphereGeometry(1,n,Math.ceil(n*.66)).scale(...size).rotateZ(tilt), c, at, kind)
  }
  pad(b: Bone, c: number, at: Point, size: Point, r = .1, kind: Finish = 'fabric') {
    this.add(b, new RoundedBoxGeometry(...size,1,r), c, at, kind)
  }
  ring(b: Bone, c: number, at: Point, radius: number, thick: number, vertical = false, kind: Finish = 'fabric', n = 24) {
    const g = new TorusGeometry(radius,thick,6,n)
    if (!vertical) g.rotateX(Math.PI/2)
    this.add(b,g,c,at,kind)
  }
  thread(b: Bone, c: number, radius: number, path: Point[], kind: Finish = 'felt', n = 12) {
    const curve = new CatmullRomCurve3(path.map(p => new Vector3(...p)))
    this.add(b,new TubeGeometry(curve,n,radius,5),c,[0,0,0],kind)
  }
  /** A hand-drawn outline revolved into fitted panels. Each layer has a height,
   * width, depth and centre. Slime pools in scallops around the foot. */
  body(b: Bone, c: number, layers: [y:number, width:number, depth:number, x:number][], ooze = false) {
    const v: number[] = [], uv: number[] = [], triangles: number[] = [], count = 36
    layers.forEach(([y,w,d,cx], row) => {
      for (let i = 0; i <= count; i++) {
        const a = 2*Math.PI*i/count, lobes = ooze ? .115 * Math.sin(5*a+.2) * Math.max(0, 1-y/1.8) : 0
        const pinch = i % 9 === 0 ? .986 : 1
        v.push(cx + Math.sin(a)*w*(pinch+lobes), y, Math.cos(a)*d*(pinch+lobes))
        uv.push(i/count, y/4)
        const j = row*(count+1)+i
        if (i < count && row > 0) triangles.push(j-count-1,j-count,j,j,j-count,j+1)
      }
    })
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(v,3))
    g.setAttribute('uv', new Float32BufferAttribute(uv,2))
    g.setIndex(triangles)
    g.computeVertexNormals()
    this.add(b,g,c,[0,0,0])
  }
  sew() {
    const g = new BufferGeometry()
    for (const [name, array, length] of [
      ['position', this.positions, 3], ['normal', this.normal, 3], ['uv', this.cloth, 2],
      ['color', this.colors, 3], ['aFlag', this.flags, 4], ['skinWeight', this.weights, 4],
    ] as const) g.setAttribute(name, new Float32BufferAttribute(array,length))
    g.setAttribute('skinIndex',new Uint16BufferAttribute(this.ids,4))
    g.setIndex(this.triangles)
    const skin = finish(new MeshLambertMaterial({vertexColors:true}), {
      kind:'vertex', rim:.84,
      extra: {name:'riddle', change(shader) {
        shader.vertexShader = 'varying vec2 pileAt;\n' + shader.vertexShader.replace('void main() {','void main() { pileAt = uv * vec2(2.8,1.8);')
        shader.fragmentShader = 'varying vec2 pileAt;\n' + shader.fragmentShader.replace('//@surface', `
          vec4 twill = texture2D(uFibre, pileAt);
          albedo *= .75 + .5 * twill.b;
          wN = normalize(wN + vec3(twill.rg-.5,0.)*.44);
        `)
      }},
    })
    const mesh = new SkinnedMesh(g,skin)
    mesh.add(this.root)
    mesh.bind(new Skeleton(this.bones, this.bones.map(() => new Matrix4())), new Matrix4())
    mesh.frustumCulled = false
    throwsShade(mesh,true)
    return { mesh, clear() { g.dispose(); mesh.skeleton.dispose(); skin.dispose() } }
  }
}
