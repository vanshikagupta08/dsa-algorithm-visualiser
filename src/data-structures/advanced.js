class BSTNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

export class BinarySearchTree {
  constructor() {
    this.root = null;
  }
  insert(value) {
    const node = new BSTNode(value);
    if (!this.root) {
      this.root = node;
      return;
    }
    let curr = this.root;
    while (curr) {
      if (value < curr.value) {
        if (!curr.left) {
          curr.left = node;
          return;
        }
        curr = curr.left;
      } else {
        if (!curr.right) {
          curr.right = node;
          return;
        }
        curr = curr.right;
      }
    }
  }
  search(value) {
    let curr = this.root;
    while (curr) {
      if (curr.value === value) return true;
      curr = value < curr.value ? curr.left : curr.right;
    }
    return false;
  }
  inorder() {
    const out = [];
    const walk = (n) => {
      if (!n) return;
      walk(n.left);
      out.push(n.value);
      walk(n.right);
    };
    walk(this.root);
    return out;
  }
}

export class HashTable {
  constructor(size = 16) {
    this.buckets = Array.from({ length: size }, () => []);
  }
  _hash(key) {
    const str = String(key);
    let h = 0;
    for (let i = 0; i < str.length; i += 1) {
      h = (h * 31 + str.charCodeAt(i)) % this.buckets.length;
    }
    return h;
  }
  set(key, value) {
    const idx = this._hash(key);
    const bucket = this.buckets[idx];
    const existing = bucket.find(([k]) => k === key);
    if (existing) existing[1] = value;
    else bucket.push([key, value]);
  }
  get(key) {
    const idx = this._hash(key);
    const existing = this.buckets[idx].find(([k]) => k === key);
    return existing ? existing[1] : undefined;
  }
}
