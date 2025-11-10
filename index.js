class Node {
  #value = null;
  #nextNode = null;

  constructor(value = null, node = null) {
    this.#value = value;
    this.#nextNode = node;
  }

  get value() {
    return this.#value;
  }

  set value(v) {
    this.#value = v;
  }

  get nextNode() {
    return this.#nextNode;
  }

  set nextNode(n) {
    this.#nextNode = n;
  }
}

class LinkedList {
  #head = null;
  #tail = null;

  get head() {
    return this.#head;
  }

  set head(n) {
    this.#head = n;
  }

  get tail() {
    return this.#tail;
  }

  set tail(t) {
    this.#tail = t;
  }

  get size() {
    let counter = 0;
    let node = this.#head;
    while (node !== null) {
      counter += 1;
      node = node.nextNode;
    }

    return counter;
  }

  append(value) {
    const node = new Node(value);
    if (this.#tail === null) {
      this.#tail = node;
      this.#head = node;
    } else {
      this.#tail.nextNode = node;
      this.#tail = node;
    }
  }

  prepend(value) {
    const node = new Node(value);
    if (this.#head === null) {
      this.#head = node;
      this.#tail = node;
    } else {
      node.nextNode = this.#head;
      this.#head = node;
    }
  }

  at(index) {
    let counter = 0;
    let node = this.#head;
    while (counter < index && node !== null) {
      node = node.nextNode;
      counter += 1;
    }

    return node;
  }

  pop() {
    // NOTE: this would be easier and more efficient if we had a previousNode property
    if (this.#tail === null) throw new Error("Empty list");

    const returnNode = this.#tail;
    this.#tail = null;
    // if head is the same as tail
    if (this.#head.nextNode === null) this.#head = null;

    // update tail and unlink nextNode from tail
    let node = this.#head;
    while (node?.nextNode) {
      console.log(`reading ${node.value}`);
      if (node.nextNode.nextNode === null) {
        node.nextNode = null;
        break;
      }
      node = node.nextNode;
    }
    // node is now set to the last one, i.e. the tail
    this.#tail = node;

    return returnNode;
  }
}

// TESTS

const ll = new LinkedList();
ll.append(1);
ll.append(2);
ll.append(3);
ll.prepend(0);
console.log("size " + ll.size);
console.log("tail " + ll.tail.value);
console.log("head " + ll.head.value);
console.log("at");
console.log("0: " + ll.at(0).value);
console.log("1: " + ll.at(1).value);
console.log("2: " + ll.at(2).value);
console.log("3: " + ll.at(3).value);
console.log("4: " + ll.at(4));
console.log("popping");
console.log("popped: " + ll.pop().value);
console.log("new head: " + ll.head.value);
console.log("new tail: " + ll.tail.value);
console.log("new size: " + ll.size);
console.log("2: " + ll.at(2).value);
console.log("popped: " + ll.pop().value);
console.log("popped: " + ll.pop().value);
console.log(ll.size);
console.log(ll.head.value);
console.log(ll.tail.value);
console.log("popped: " + ll.pop().value);
console.log(ll.size);
ll.append(1);
ll.append(2);
console.log(ll.head.value);
console.log(ll.tail.value);
