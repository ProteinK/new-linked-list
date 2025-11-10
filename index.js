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
}

// TESTS

const ll = new LinkedList();
console.log(ll.size);
ll.append("tail");
ll.prepend("head");
ll.append("new tail");
ll.prepend("new head");
console.log(ll.size);
console.log(ll.tail.value);
console.log(ll.head.value);
console.log("at");
console.log(ll.at(0).value);
console.log(ll.at(2).value);
console.log(ll.at(3).value);
console.log(ll.at(4));
