class Rock{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = y;
    this.s = 1;
    this.ds = -0.01;

    this.obj = document.createElement("a-dodecahedron");
    this.obj.setAttribute("color","gray");
    this.obj.setAttribute("radius",0.5);
    this.obj.setAttribute("position",{x:x,y:y,z:z});
    scene.append(this.obj);
    shrink(){
    if( this.shot && this.s > 0){
      this.s += this.ds;
      this.obj.setAttribute("scale",{x:this.s,y:this.s,z:this.s});
    }
}
}
}