exports.processData = (req, res) => {
    try {
        const { data } = req.body;
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({ error: "Invalid input. 'data' array is required." });
        }

        let invalid_entries = [];
        let seen_edges = new Set();
        let duplicate_edges_set = new Set();
        let valid_edges = [];

        const edgeRegex = /^[A-Z]->[A-Z]$/;

        for (let item of data) {
            if (typeof item !== 'string') {
                invalid_entries.push(String(item));
                continue;
            }

            let trimmed = item.trim();

            if (!edgeRegex.test(trimmed)) {
                invalid_entries.push(item);
                continue;
            }

            let [u, v] = trimmed.split('->');
            if (u === v) {
                invalid_entries.push(item); // Self-loop is invalid
                continue;
            }

            // Exactly the same string, first occurrence is kept, rest pushed to duplicate_edges uniquely
            if (seen_edges.has(trimmed)) {
                duplicate_edges_set.add(trimmed);
            } else {
                seen_edges.add(trimmed);
                valid_edges.push(trimmed);
            }
        }

        let duplicate_edges = Array.from(duplicate_edges_set);

        let parents = {};
        let children = {};
        let nodes = new Set();

        for (let edge of valid_edges) {
            let [u, v] = edge.split('->');
            nodes.add(u);
            nodes.add(v);

            if (!parents[v]) {
                parents[v] = u;
                if (!children[u]) children[u] = [];
                children[u].push(v);
            }
            // If parents[v] exists, silently discard (first parent wins)
        }

        let roots = [];
        let unvisited = new Set(nodes);

        for (let node of nodes) {
            if (!parents[node]) {
                roots.push(node);
            }
        }

        // Sort roots alphabetically for deterministic output
        roots.sort();

        let hierarchies = [];
        let total_trees = 0;
        let total_cycles = 0;
        let largest_tree_root = null;
        let max_depth = -1;

        function buildTreeAndDepth(node) {
            unvisited.delete(node);
            let obj = {};
            let maxChildDepth = 0;

            if (children[node]) {
                let sortedChildren = [...children[node]].sort();
                for (let child of sortedChildren) {
                    let result = buildTreeAndDepth(child);
                    obj[child] = result.treeObj;
                    maxChildDepth = Math.max(maxChildDepth, result.depth);
                }
            }
            return { treeObj: obj, depth: 1 + maxChildDepth };
        }

        for (let root of roots) {
            let { treeObj, depth } = buildTreeAndDepth(root);
            hierarchies.push({
                root: root,
                tree: { [root]: treeObj },
                depth: depth
            });
            total_trees++;

            if (depth > max_depth) {
                max_depth = depth;
                largest_tree_root = root;
            } else if (depth === max_depth) {
                if (!largest_tree_root || root < largest_tree_root) {
                    largest_tree_root = root;
                }
            }
        }

        // Remaining unvisited nodes form cyclic groups
        while (unvisited.size > 0) {
            let startNode = unvisited.values().next().value;
            let queue = [startNode];
            let componentNodes = new Set([startNode]);

            while (queue.length > 0) {
                let curr = queue.shift();

                let p = parents[curr];
                if (p && !componentNodes.has(p)) {
                    componentNodes.add(p);
                    queue.push(p);
                }

                if (children[curr]) {
                    for (let child of children[curr]) {
                        if (!componentNodes.has(child)) {
                            componentNodes.add(child);
                            queue.push(child);
                        }
                    }
                }
            }

            let minNode = [...componentNodes].sort()[0];

            for (let n of componentNodes) {
                unvisited.delete(n);
            }

            hierarchies.push({
                root: minNode,
                tree: {},
                has_cycle: true
            });
            total_cycles++;
        }

        res.json({
            user_id: "AyyapusettyPavanSai_29102005",
            email_id: "Pavansai_ayyapusetty@srmap.edu.in",
            college_roll_number: "AP23110011574",
            hierarchies,
            invalid_entries,
            duplicate_edges,
            summary: {
                total_trees,
                total_cycles,
                largest_tree_root
            }
        });

    } catch (error) {
        console.error("Error processing data:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};
