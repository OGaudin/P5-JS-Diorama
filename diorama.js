//=== PARAMETERS ===//

// Screen //
const SCREEN_WIDTH = 960;
const SCREEN_HEIGHT = 720;
// Ground //
const GROUND_HEIGHT = SCREEN_HEIGHT/1.3;
const GROUND_AMP = 60;
const GROUND_STEP_SIZE = 20;
const GROUND_STEP_AMP = 10;
// Trees //
const TREE_COUNT = 10;
const TREE_HEIGHT = 50;
const TREE_HEIGHT_AMP = 50;
const BRANCH_ANGLE = 25;
// Clouds //
const CLOUDS_HEIGHT = SCREEN_HEIGHT/6;
const CLOUDS_HEIGHT_AMP = SCREEN_HEIGHT/4;

//=================//

// Colors //
let ground_fill_color;
let ground_stroke_color;
let tree_color;
let leaf_color;
let cloud_color;
let water_color;
let background_color;

// Data //
let ground_l1 = [];
let ground_points = [];
let ground_l1_2 = [];
let ground_points_2 = [];
let ground_l1_3 = [];
let ground_points_3 = [];
let trees_pos = [];
let trees_heights = [];
let trees_angles = [];
let clouds_pos = [];
let clouds_sizes = [];

function setup() {
  angleMode(DEGREES);
  colorMode(RGB);
  ground_fill_color = color(141, 156, 119);
  ground_stroke_color = color(141, 156, 119);
  tree_color = color(113, 131, 85);
  leaf_color = color(207, 225, 185);
  cloud_color = color(182, 192, 168);
  background_color = color(197, 205, 185);
  water_color = color(25, 100, 126);
  createCanvas(SCREEN_WIDTH, SCREEN_HEIGHT);
  generateGround();
  generateTrees();
  generateClouds();
}

function draw() {
  background(background_color);
  //drawWater();
  drawGround();
  drawTrees();
  moveClouds(deltaTime);
  drawCLouds();
}

function moveClouds(deltaTime){
  let windStrength = deltaTime * 0.005;
  for (let index = 0; index < clouds_pos.length; index++){
    clouds_pos[index] = createVector((clouds_pos[index].x + windStrength) % (SCREEN_WIDTH + 100), clouds_pos[index].y);
  }
}

function generateGround(){
  let w = 0;
  let h = GROUND_HEIGHT;
  noiseDetail(5, 0.7);
  while (w < SCREEN_WIDTH + 50) {
    let step = 50;
    let new_h = GROUND_HEIGHT + noise(w) * GROUND_AMP * 2 - GROUND_AMP;
    ground_l1.push(createVector(w, h));
    ground_l1.push(createVector(w + step, new_h));
    h = new_h;
    w += step;
  }
  w = 0;
  h = GROUND_HEIGHT;
  noiseDetail(5, 0.45);
  while (w < SCREEN_WIDTH) {
    let step = 7;
    let current_point = int(w / 50);
    let new_h = lerp(ground_l1[current_point].y, ground_l1[current_point+1].y, (w%50)/50);
    new_h = new_h + noise(w) * GROUND_AMP / 4 - GROUND_AMP / 2
    ground_points.push(createVector(w, h));
    ground_points.push(createVector(w + step, new_h));
    h = new_h;
    w += step;
  }
  // Layer 2
  w = 0;
  h = GROUND_HEIGHT - 100;
  noiseDetail(5, 0.7);
  while (w < SCREEN_WIDTH + 50) {
    let step = 50;
    let new_h = GROUND_HEIGHT - 100 + noise(w+200000) * GROUND_AMP * 2 - GROUND_AMP;
    ground_l1_2.push(createVector(w, h));
    ground_l1_2.push(createVector(w + step, new_h));
    h = new_h;
    w += step;
  }
  w = 0;
  h = GROUND_HEIGHT - 100;
  noiseDetail(5, 0.45);
  while (w < SCREEN_WIDTH) {
    let step = 10;
    let current_point = int(w / 50);
    let new_h = lerp(ground_l1_2[current_point].y, ground_l1_2[current_point+1].y, (w%50)/50);
    new_h = new_h + noise(w+20000) * GROUND_AMP / 4 - GROUND_AMP / 2
    ground_points_2.push(createVector(w, h));
    ground_points_2.push(createVector(w + step, new_h));
    h = new_h;
    w += step;
  }
  // Layer 3
  w = 0;
  h = GROUND_HEIGHT - 160;
  noiseDetail(5, 0.7);
  while (w < SCREEN_WIDTH + 50) {
    let step = 50;
    let new_h = GROUND_HEIGHT - 160 + noise(w+400000) * GROUND_AMP * 2 - GROUND_AMP;
    ground_l1_3.push(createVector(w, h));
    ground_l1_3.push(createVector(w + step, new_h));
    h = new_h;
    w += step;
  }
  w = 0;
  h = GROUND_HEIGHT - 160;
  noiseDetail(5, 0.45);
  while (w < SCREEN_WIDTH) {
    let step = 14;
    let current_point = int(w / 50);
    let new_h = lerp(ground_l1_3[current_point].y, ground_l1_3[current_point+1].y, (w%50)/50);
    new_h = new_h + noise(w+40000) * GROUND_AMP / 4 - GROUND_AMP / 2
    ground_points_3.push(createVector(w, h));
    ground_points_3.push(createVector(w + step, new_h));
    h = new_h;
    w += step;
  }
}

function drawGround(){
  // layer 3
  stroke(182, 192, 168);
  fill(182, 192, 168);
  strokeWeight(5);
  beginShape();
  for (let index = 1; index < ground_points_3.length; index++) {
    const p1 = ground_points_3[index-1];
    const p2 = ground_points_3[index];
    vertex(p1.x, p1.y);
    vertex(p2.x, p2.y);
  }
  vertex(SCREEN_WIDTH+5, SCREEN_HEIGHT+5)
  vertex(-5, SCREEN_HEIGHT+5);
  endShape(CLOSE)
  // layer 2
  stroke(164, 176, 146);
  fill(164, 176, 146);
  strokeWeight(5);
  beginShape();
  for (let index = 1; index < ground_points_2.length; index++) {
    const p1 = ground_points_2[index-1];
    const p2 = ground_points_2[index];
    vertex(p1.x, p1.y);
    vertex(p2.x, p2.y);
  }
  vertex(SCREEN_WIDTH+5, SCREEN_HEIGHT+5)
  vertex(-5, SCREEN_HEIGHT+5);
  endShape(CLOSE)
  // layer 1
  stroke(ground_stroke_color);
  fill(ground_fill_color);
  strokeWeight(5);
  beginShape();
  for (let index = 1; index < ground_points.length; index++) {
    const p1 = ground_points[index-1];
    const p2 = ground_points[index];
    vertex(p1.x, p1.y);
    vertex(p2.x, p2.y);
  }
  vertex(SCREEN_WIDTH+5, SCREEN_HEIGHT+5)
  vertex(-5, SCREEN_HEIGHT+5);
  endShape(CLOSE);
}

function generateTrees(){
  let try_nb = 0;
  let tree_index = 0;
  while(tree_index < TREE_COUNT && try_nb < 500){
    new_tree_pos = int(random(ground_points.length));
    if(!trees_pos.includes(ground_points[new_tree_pos])){
      trees_pos.push(ground_points[new_tree_pos]);
      let tree_height = TREE_HEIGHT + random(TREE_HEIGHT_AMP);
      trees_heights.push(tree_height);
      trees_angles.push(random(BRANCH_ANGLE-5, BRANCH_ANGLE +5));
      tree_index += 1;
    }
    try_nb += 1;
  }
}

function drawTrees(){
  stroke(tree_color);
  strokeWeight(7);
  for (let index = 0; index < trees_pos.length; index++) {
    const pos = trees_pos[index];
    let tree_height = trees_heights[index];
    if(pos){
      translate(pos.x, pos.y);

      // Draw a line 120 pixels
      line(0, 0, 0, -tree_height/2);

      // Move to the end of that line
      translate(0, -tree_height/2);

      // Start the recursive branching
      branch(tree_height/2, 0, trees_angles[index], index, 0);
      translate(0, tree_height/2);
      translate(-pos.x, -pos.y);
    }
  }
}

function generateClouds(){
  let w = random(200);
  let h = CLOUDS_HEIGHT;
  while(w < SCREEN_WIDTH){
    let step = random(200);
    h = CLOUDS_HEIGHT + random(CLOUDS_HEIGHT_AMP)
    clouds_pos.push(createVector(w, h));
    clouds_sizes.push(random(30, 50));
    w += step;
  }
}

function drawCLouds(){
  stroke(cloud_color);
  for (let index = 0; index < clouds_pos.length; index++){
    strokeWeight(clouds_sizes[index]);
    const pos_o = clouds_pos[index];
    let pos = createVector(pos_o.x - 50, pos_o.y);
    if (pos){
      point(pos.x-20, pos.y)
      point(pos.x+20, pos.y)
      point(pos.x, pos.y-20)
      point(pos.x, pos.y)
    }
  }
}

function drawWater(){
  strokeWeight(0);
  fill(water_color);
  square(0, GROUND_HEIGHT, SCREEN_WIDTH);
}

function branch(h, level, angle, index, c) {
  c++;
  // Set the hue based on the recursion level
  strokeWeight(7 - level);
  stroke(lerpColor(tree_color, leaf_color, level/5 ));

  // Each branch will be 2/3 the size of the previous one
  h *= 0.66;

  // Draw if our branch length > 2, otherwise stop the recursion
  if (h > 2) {
    noiseDetail(3, 0.5);
    var angle_var = noise(index + c) * angle * 0.2;
    var angle_var_2 = noise(index + c) * angle * 0.2;
    var angle_var_3 = noise(index + c) * angle * 0.2;
    var angle_var_4 = noise(index + c) * angle * 0.2;
    // Draw the right branch
    // Save the current coordinate system
    push();

    // Rotate by angle
    rotate(angle - angle_var);

    // Draw the branch
    line(0, 0, 0, -h);

    // Move to the end of the branch
    translate(0, -h);

    // Call branch() recursively
    branch(h, level + 1,  -angle_var_2 + angle, index * index + 2, c);
    c++;

    // Restore the saved coordinate system
    pop();

    // Draw the left branch
    push();
    rotate(-angle + angle_var_3);
    line(0, 0, 0, -h);
    translate(0, -h);
    branch(h, level + 1, angle - angle_var_4, index * index, c);
    c++;
    pop();
  }
}