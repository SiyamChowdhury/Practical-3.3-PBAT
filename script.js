let maze = [
  "----o-x-xxxxxxxxxxx----------------",
  "------x-----------x-----------",
  "------x-xxxxxxxxxxx---------------",
  "------x-x---------------",
  "---t--x--x---------------",
  "------x---x-------------",
  "------x-x--x-------------",
  "------x-x---x------o------",
  "------x-xxx--x-----------",
  "----t-x--x-x-x-------------",
  "------x--x-x--x-----------",
  "------xxx---xox------------",
];

let rnd = (l,u) => Math.random() * (u-l) + l
let scene, camera, dart, blocks = [], rocks = [];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  camera = document.querySelector("a-camera");
  for(let r = 0; r < maze.length; r++){
    /* Challenge 3
      Choose a technique to traverse the each character in the string.
    */
    /* Challenge 4
       Make an appropriate decision based on the characters you chose to enter 
       in the maze.  Create an instance of the corresponding object.
    */
    let row = maze[r];
    let cols = row.split("");
    for(let c = 0; c < cols.length; c++){
      if(cols[c] == "x"){
        new Block(c,1,r)
      }
      else if(cols[c] == "T"){
        new Tree(c,1,r);
      }else if(cols[c]=="o"){
        rocks.push(new Rock(c,1,r))
      }
    }

  }

  window.onclick = ()=>{
    dart = new Dart();
  } 
  setTimeout(loop,200);
  

})
function loop(){
  /* Challenge
     Traverse the blocks and call the shrink function.  
     If dart hits a block, set the blocks shot variable to true.
     Note: Explore the Block class for an understanding of the 
     above two tasks.
  */

  if(dart){
    dart.fly();
  }
  for(let r of rocks){
    if(distance(r.obj, dart.obj)<1){
      rocks.shrink()
    }
  }
  window.requestAnimationFrame(loop);
}

function distance(obj1,obj2){
  let x1 = obj1.object3D.position.x;
  let y1 = obj1.object3D.position.y;
  let z1 = obj1.object3D.position.z;
  let x2 = obj2.object3D.position.x;
  let y2 = obj2.object3D.position.y;
  let z2 = obj2.object3D.position.z;

  let d = Math.sqrt(Math.pow(x1-x2,2) + Math.pow(y1-y2,2) + Math.pow(z1-z2,2));
  return d;
}