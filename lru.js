class Node {
    constructor(key, value) {
        this.key = key;
        this.value = value;
        this.prev = null;
        this.next = null;
    }
}

class DoblyLinkedList {
    constructor() {
        this.dummyHead = new Node(null, null);
        this.dummyTail = new Node(null, null);
        this.dummyHead.next = this.dummyTail;
        this.dummyTail.prev = this.dummyHead;
    }

    addToHead(node) {
        const first = this.dummyHead.next;  // save old first node
        this.dummyHead.next = node;
        node.prev = this.dummyHead;
        node.next = first;
        first.prev = node;
    }

    addToTail(node) {
        const prev = this.dummyTail.prev;
        prev.next = node;
        node.next = this.dummyTail;
        this.dummyTail.prev = node;
        node.prev = prev;
    }

    deleteFromTail() {
        const node = this.dummyTail.prev;
        if (node !== this.dummyHead) {
            this.removeNode(node);
            return node;
        }
        return null;
    }

    moveToHead(node) {
        this.removeNode(node);
        this.addToHead(node);
    }

    removeNode(node) {
        const prev = node.prev;
        const next = node.next;
        prev.next = next;
        next.prev = prev;
    }
}

class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.map = new Map();
        this.list = new DoblyLinkedList();
    }

    get(key) {
        if (this.map.has(key)) {
            const node = this.map.get(key);
            this.list.moveToHead(node);
            return node.value;
        }
        return null;
    }

    put (key, value) {
        if (this.map.has(key)) {
            const node = this.map.get(key);
            node.value = value;
            this.list.moveToHead(node);
        } else {
            if (this.map.size == this.capacity) {
               const node = this.list.deleteFromTail();
               this.map.delete(node.key); 
            }
            this.map.set(key, new Node(key, value));
            this.list.addToHead(this.map.get(key));
        }
    }
}

let lruCache = new LRUCache(3);

lruCache.put(1, 'A');
lruCache.put(2, 'B');
lruCache.put(3, 'C');

console.log(lruCache.get(1)); // Output: 'A'
console.log(lruCache.get(2)); // Output: 'B'

lruCache.put(4, 'D'); // This will evict key 3 (least recently used)

console.log(lruCache.get(3)); // Output: null (key 3 has been evicted)
console.log(lruCache.get(4)); // Output: 'D'