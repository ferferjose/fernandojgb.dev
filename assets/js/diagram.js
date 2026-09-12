const diagram = document.querySelector(".arch-diagram");

if (diagram) {
    const nodes = Array.from(diagram.querySelectorAll(".arch-node"));
    const edges = Array.from(diagram.querySelectorAll(".arch-edge"));

    const clear = () => {
        nodes.forEach((node) => node.classList.remove("is-active", "is-connected"));
        edges.forEach((edge) => edge.classList.remove("is-lit"));
    };

    const activate = (nodeId) => {
        clear();
        const node = nodes.find((item) => item.dataset.node === nodeId);
        if (!node) {
            return;
        }

        node.classList.add("is-active");

        edges.forEach((edge) => {
            const from = edge.dataset.from;
            const to = edge.dataset.to;
            if (from !== nodeId && to !== nodeId) {
                return;
            }

            edge.classList.add("is-lit");
            const otherId = from === nodeId ? to : from;
            const other = nodes.find((item) => item.dataset.node === otherId);
            if (other) {
                other.classList.add("is-connected");
            }
        });
    };

    nodes.forEach((node) => {
        const nodeId = node.dataset.node;

        node.addEventListener("pointerenter", () => activate(nodeId));
        node.addEventListener("focus", () => activate(nodeId));
        node.addEventListener("blur", clear);

        node.addEventListener("pointerleave", () => {
            if (!diagram.contains(document.activeElement)) {
                clear();
            }
        });

        node.addEventListener("click", () => activate(nodeId));

        node.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                activate(nodeId);
            }
        });
    });
}
