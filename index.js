console.log("hello");

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.value}`);
  prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
};

function getMaxHeight(root) {
  if (root) {
    return 1 + Math.max(getMaxHeight(root.left), getMaxHeight(root.right));
  } else {
    return 0;
  }
}

class Node {
  left = undefined;
  right = undefined;
  value = undefined;

  constructor(newValue) {
    //console.log(`creating node with value ${newValue} `);
    this.value = newValue;
  }

  setLeft(value) {
    this.left = value;
  }

  setRight(value) {
    this.right = value;
  }

  getValue() {
    return this.value;
  }

  isLeafNode() {
    if (this.left === undefined && this.right === undefined) {
      return true;
    } else {
      return false;
    }
  }
}

class Tree {
  root = undefined;

  constructor(arrayOfNumbers, start = 0, end = arrayOfNumbers.length - 1) {
    console.log(`Input array is ${arrayOfNumbers}`);
    this.root = this.buildTree(arrayOfNumbers, start, end);
  }

  buildTree(inputArray, start = undefined, end = undefined) {
    if (start > end) {
      return null;
    }
    let mid = Math.floor((start + end) / 2);
    let subRootNode = new Node(inputArray[mid]);

    subRootNode.setLeft(this.buildTree(inputArray, start, mid - 1));
    subRootNode.setRight(this.buildTree(inputArray, mid + 1, end));

    return subRootNode;
  }
}

function compareNumbers(a, b) {
  return a - b;
}

function sortMyInputArray(inputArray) {
  const uniqueSortedNumbers = [...new Set(inputArray.sort(compareNumbers))];
  return uniqueSortedNumbers;
}

//let x = [10, 30, 50];

//let x = [10, 40, 30, 20, 25, 35, 50];

//let x = [1, 200, 34, 500, 200, 34, 136, 345, 5, 7, 25, 246, 136, 400];

let x = [
  655, 115, 26, 760, 282, 251, 229, 143, 755, 105, 693, 759, 914, 559, 90, 605,
  433, 33, 31, 96, 224, 239, 518, 617, 28, 575, 204, 734, 666, 719, 559, 430,
  226, 460, 604, 285, 829, 891, 7, 778, 826, 164, 715, 433, 349, 285, 160, 221,
  981, 782, 345, 105, 95, 390, 100, 368, 868, 353, 619, 271, 827, 45, 748, 471,
  550, 128, 997, 945, 388, 81, 566, 301, 850, 644, 634, 907, 883, 371, 592, 197,
  722, 72, 47, 678, 234, 792, 297, 82, 876, 239, 888, 104, 390, 285, 465, 651,
  855, 374, 167, 380,
];

//let y = sortMyInputArray(x);

let muhTree = new Tree(sortMyInputArray(x));

prettyPrint(muhTree.root);
console.log(`Tree height is ${getMaxHeight(muhTree.root)}`);

//printMyTree(muhTree.root);
