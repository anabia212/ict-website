/* ========================================
   ROSES — The Art of Scent
   Product Data & Interactive Features
======================================== */

/* ---------- Product Data ---------- */
const img = p => {
    const name = p.name === "Oud Royale"
        ? "out-royale"
        : p.name.toLowerCase().replace(/\s+/g, "-");

    return `Images/${name}.avif`;
};
const DATA = [
    {
        id: 1,
        name: "Noir",
        family: "Woody",
        intensity: "Intense",
        price: 95,
        tag: "",
        color: "#2b2b2e",
        desc: "Smoke, leather and a rose in the dark.",
        notes: {
            top: "Black currant, saffron",
            heart: "Damask rose, leather",
            base: "Vetiver, smoked guaiac"
        }
    },
    {
        id: 2,
        name: "Oud Royale",
        family: "Oud & Amber",
        intensity: "Intense",
        price: 165,
        tag: "House Signature",
        color: "#5a2210",
        desc: "Laotian oud, amber and saffron, the rarest thing we make.",
        notes: {
            top: "Saffron, bergamot",
            heart: "Rose, amber",
            base: "Laotian oud, vanilla"
        }
    },
    {
        id: 3,
        name: "Velvet Rose",
        family: "Floral",
        intensity: "Soft",
        price: 85,
        tag: "",
        color: "#8a3b4a",
        desc: "A rose garden at midnight, in velvet.",
        notes: {
            top: "Peony, pink pepper",
            heart: "Damask rose, orris butter",
            base: "White musk, cedar"
        }
    },
    {
        id: 4,
        name: "Golden Elixir",
        family: "Gourmand",
        intensity: "Moderate",
        price: 110,
        tag: "New",
        color: "#b8862b",
        desc: "Vanilla, tonka and honeyed benzoin, warm and enveloping.",
        notes: {
            top: "Mandarin, cardamom",
            heart: "Honey, jasmine",
            base: "Vanilla, tonka, benzoin"
        }
    },
    {
        id: 5,
        name: "Ocean Mist",
        family: "Fresh",
        intensity: "Light",
        price: 90,
        tag: "",
        color: "#4a6f78",
        desc: "Sea salt, bergamot and driftwood, cold light and clarity.",
        notes: {
            top: "Bergamot, sea salt",
            heart: "Marine accord, jasmine",
            base: "Driftwood, white musk"
        }
    },
    {
        id: 6,
        name: "Midnight Bloom",
        family: "Floral",
        intensity: "Moderate",
        price: 120,
        tag: "Limited",
        color: "#3d2a55",
        desc: "Tuberose done with restraint.",
        notes: {
            top: "Black currant",
            heart: "Tuberose, jasmine sambac",
            base: "Musk, patchouli"
        }
    }
];

/* ---------- Product Sizes & State ---------- */

const SIZES = {
    50: 1,
    100: 1.7
};

let P = [];

/* ---------- Shopping Cart Storage ---------- */

const cart = () => {
    return JSON.parse(
        localStorage.getItem("roses_cart") || "[]"
    );
};

const save = c => {
    localStorage.setItem(
        "roses_cart",
        JSON.stringify(c)
    );

    badge();
    drawCart();
};

/* ---------- Cart Badge ---------- */

const badge = () => {
    $("#cnt").text(
        cart().reduce((a, i) => a + i.qty, 0)
    );
};

/* ---------- Price Calculation ---------- */

const price = (p, s) => {
    return Math.round(p.price * SIZES[s]);
};

/* ---------- Toast Notifications ---------- */

const toast = m => {
    $("<div class='toast'>")
        .text(m)
        .appendTo("body")
        .hide()
        .fadeIn(200)
        .delay(1600)
        .fadeOut(300, function () {
            $(this).remove();
        });
};

/* ---------- Add Product to Cart ---------- */

function add(id, size) {
    const c = cart();

    const f = c.find(
        i => i.id == id && i.size == size
    );

    if (f) {
        f.qty++;
    } else {
        c.push({
            id,
            size,
            qty: 1
        });
    }

    save(c);
    toast("Added to cart");
}

/* ---------- Product Card ---------- */

const card = p => `
    <article class="card">

        <div
    class="bottle photo qv"
    data-id="${p.id}"
    style="background-image:url('${img(p)}');cursor:pointer"
></div>

        ${p.tag
            ? `<span class="tag">${p.tag}</span>`
            : ""
        }

        <div class="row">
            <h3>ROSES ${p.name}</h3>
            <span class="gold">$${p.price}+</span>
        </div>

        <small>
            ${p.family} · ${p.intensity}
        </small>

        <p>${p.desc}</p>

        <button
            class="btn ghost sm qv"
            data-id="${p.id}"
        >
            Quick view
        </button>

        <button
            class="btn sm add"
            data-id="${p.id}"
        >
            + Add
        </button>

    </article>
`;

/* ---------- Draw Shopping Cart ---------- */

function drawCart() {
    const c = cart();
    let t = 0;

    $("#cbody").html(
        c.length
            ? c.map((i, x) => {
                const p = P.find(y => y.id == i.id);

                if (!p) return "";

                const l = price(p, i.size) * i.qty;
                t += l;

                return `
                    <div class="ci">

                        <span>
                            ROSES ${p.name} (${i.size}ml)
                            <br>

                            <span class="qty">
                                <button
                                    data-x="${x}"
                                    data-d="-1"
                                >
                                    −
                                </button>

                                ${i.qty}

                                <button
                                    data-x="${x}"
                                    data-d="1"
                                >
                                    +
                                </button>
                            </span>
                        </span>

                        <span>
                            $${l}
                            <br>

                            <a
                                href="#"
                                class="rm gold"
                                data-x="${x}"
                            >
                                Remove
                            </a>
                        </span>

                    </div>
                `;
            }).join("") +

            `
                <h3 style="margin:20px 0">
                    Total:
                    <span class="gold">$${t}</span>
                </h3>

                <button
                    class="btn"
                    onclick="toast('Demo only: no payment gateway')"
                >
                    Checkout
                </button>
            `

            : "<p>Your cart is empty.</p>"
    );
}

/* ---------- Product Filtering & Sorting ---------- */

function draw() {
    const q = $("#q").val().toLowerCase();
    const f = $("#fam").val();

    let r = P.filter(p =>
        (!f || p.family == f) &&
        (
            p.name +
            p.desc +
            JSON.stringify(p.notes)
        ).toLowerCase().includes(q)
    );

    const s = $("#sort").val();

    if (s == "lo") {
        r.sort((a, b) => a.price - b.price);
    }

    if (s == "hi") {
        r.sort((a, b) => b.price - a.price);
    }

    $("#list").html(
        r.length
            ? r.map(card).join("")
            : "<p>No results found.</p>"
    );
}

/* ---------- Product Quick View ---------- */

function quick(id) {
    const p = P.find(x => x.id == id);
    let s = 50;

    $("#qbody").html(`
        <div class="two">

            <div
                class="bottle photo"
                style="background-image:url('${img(p)}')"
            ></div>

            <div>
                <span class="eyebrow">
                    ${p.family} · ${p.intensity}
                </span>

                <h2>ROSES ${p.name}</h2>

                <p style="margin:12px 0">
                    ${p.desc}
                </p>

                <div class="notes">

                    <div>
                        <b>TOP NOTES</b>
                        ${p.notes.top}
                    </div>

                    <div>
                        <b>HEART NOTES</b>
                        ${p.notes.heart}
                    </div>

                    <div>
                        <b>BASE NOTES</b>
                        ${p.notes.base}
                    </div>

                </div>

                <div class="sizes">

                <button
                    class="btn ghost sm on"
                    data-s="50"
                >
                    50 ml
                </button>

                <button
                    class="btn ghost sm"
                    data-s="100"
                >
                    100 ml
                </button>

            </div>

            <h3
                class="gold"
                id="pr"
                style="margin:14px 0"
            >
                $${price(p, 50)}
            </h3>

            <button class="btn" id="buy">
                Add to cart
            </button>

            </div>
        </div>
    `);

    /* Size Selection */

    $(".sizes button").click(function () {
        s = $(this).data("s");

        $(".sizes button").removeClass("on");
        $(this).addClass("on");

        $("#pr").text("$" + price(p, s));
    });

    /* Add Selected Size to Cart */

    $("#buy").click(() => {
        add(p.id, s);
    });

    $("#qm").fadeIn(150);
}

/* ========================================
   Document Ready
======================================== */

$(function () {

    /* ---------- Initialize Products ---------- */

    const init = d => {
        P = d;

        $("#fam").html(
            '<option value="">All families</option>'
        );

        [...new Set(d.map(p => p.family))]
            .forEach(f => {
                $("#fam").append(`<option>${f}</option>`);
            });

        draw();
        drawCart();
    };

    init(DATA);

    $.getJSON("products.json").done(init);

    badge();

    /* ---------- Mobile Navigation ---------- */

    $(".burger").click(() => {
        $(".links").toggleClass("open");
    });

    $(".links a").click(() => {
        $(".links").removeClass("open");
    });

    /* ---------- Search & Filters ---------- */

    $("#q, #fam, #sort").on("input change", draw);

    /* ---------- Fragrance Family Selection ---------- */

    $(".fam").click(function () {
        $("#fam").val($(this).data("f"));

        draw();

        $("html,body").animate({
            scrollTop: $("#shop").offset().top - 80
        }, 500);
    });

    /* ---------- Product Actions ---------- */

    $(document)
        .on("click", ".add", function () {
            add($(this).data("id"), 50);
        })
        .on("click", ".qv", function () {
            quick($(this).data("id"));
        });

    /* ---------- Modal Controls ---------- */

    $(".x").click(() => {
        $(".modal").fadeOut(150);
    });

    /* ---------- Shopping Cart Drawer ---------- */

    $("#cartbtn").click(() => {
        $("#drawer").addClass("open");
        $(".shade").fadeIn(150);
    });

    $(".shade, #dx").click(() => {
        $("#drawer").removeClass("open");
        $(".shade").fadeOut(150);
    });

    /* ---------- Cart Quantity & Removal ---------- */

    $("#cbody")
        .on("click", ".qty button", function () {
            const c = cart();

            c[$(this).data("x")].qty += $(this).data("d");

            save(c.filter(z => z.qty > 0));
        })
        .on("click", ".rm", function (e) {
            e.preventDefault();

            const c = cart();

            c.splice($(this).data("x"), 1);

            save(c);
        });

    /* ---------- Account Modal ---------- */

    $("#accbtn").click(() => {
        $("#am").fadeIn(150);
    });

    /* ---------- Login & Registration Tabs ---------- */

    $(".tabs a").click(function () {
        $(".tabs a").removeClass("on");

        $(this).addClass("on");

        $("#login, #reg").hide();

        $("#" + $(this).data("t")).show();
    });

    /* ---------- User Storage ---------- */

    const ok = e => {
        return /^\S+@\S+\.\S+$/.test(e);
    };

    const users = () => {
        return JSON.parse(
            localStorage.getItem("roses_users") || "[]"
        );
    };

    /* ---------- Registration Form ---------- */

    $("#reg").submit(function (e) {
        e.preventDefault();

        const n = $("#rn").val().trim();
        const m = $("#re").val().trim();
        const p = $("#rp").val();

        let er = "";

        if (!n) {
            er = "Name is required.";
        } else if (!ok(m)) {
            er = "Enter a valid email.";
        } else if (p.length < 6) {
            er = "Password needs 6+ characters.";
        } else if (users().some(u => u.m == m)) {
            er = "Email already registered.";
        }

        $("#rerr").text(er);

        if (er) return;

        localStorage.setItem(
            "roses_users",
            JSON.stringify([
                ...users(),
                { n, m, p }
            ])
        );

        this.reset();

        toast("Account created. Please log in.");

        $('.tabs a[data-t="login"]').click();
    });

    /* ---------- Login Form ---------- */

    $("#login").submit(function (e) {
        e.preventDefault();

        const u = users().find(
            x =>
                x.m == $("#le").val().trim() &&
                x.p == $("#lp").val()
        );

        $("#lerr").text(
            u ? "" : "Wrong email or password."
        );

        if (u) {
            localStorage.setItem("roses_user", u.n);

            $("#accbtn").text(u.n);

            $("#am").fadeOut(150);

            toast("Welcome back, " + u.n);
        }
    });

    /* ---------- Restore Logged-In User ---------- */

    if (localStorage.getItem("roses_user")) {
        $("#accbtn").text(
            localStorage.getItem("roses_user")
        );
    }

    /* ---------- Fragrance Finder ---------- */

    $("#finder-go").click(() => {
        const f = $("#ff").val();
        const i = $("#fi").val();

        const m =
            P.find(p => p.family == f && p.intensity == i) ||
            P.find(p => p.family == f) ||
            P.find(p => p.intensity == i);

        $("#fres").html(
            m
                ? `
                    <p>
                        We suggest
                        <b class="gold">ROSES ${m.name}</b>:
                        ${m.desc}

                        <a
                            href="#"
                            class="gold qv"
                            data-id="${m.id}"
                        >
                            View
                        </a>
                    </p>
                `
                : "<p>No match yet.</p>"
        );
    });

    /* ---------- FAQ Accordion ---------- */

    $(".faq dt").click(function () {
        $(this).next().slideToggle(200);
    });

    /* ---------- Newsletter Form ---------- */

    $("#news").submit(e => {
        e.preventDefault();

        toast("Thank you for joining");

        e.target.reset();
    });

    /* ---------- Back to Top ---------- */

    $(window).scroll(function () {
        $("#top").toggle($(this).scrollTop() > 400);
    });

    $("#top").click(() => {
        $("html,body").animate({
            scrollTop: 0
        }, 400);
    });

    /* ========================================
       Dynamic Effects
    ======================================== */

    /* ---------- Scroll Reveal & Counters ---------- */

    const io = new IntersectionObserver(
        es => es.forEach(e => {
            if (e.isIntersecting) {
                $(e.target).addClass("in");

                $(e.target).find(".cnt").each(function () {
                    const el = $(this);
                    const n = +el.data("n");

                    if (el.data("done")) return;

                    el.data("done", 1);

                    $({ v: 0 }).animate(
                        { v: n },
                        {
                            duration: 1500,
                            step: v => {
                                el.text(Math.round(v));
                            }
                        }
                    );
                });
            }
        }),
        {
            threshold: 0.15
        }
    );

    $(".reveal").each(function () {
        io.observe(this);
    });

    /* ---------- Scroll-Based Effects ---------- */

    $(window).on("scroll", function () {
        const y = $(this).scrollTop();

        $("header nav").toggleClass(
            "scrolled",
            y > 60
        );

        $(".flacon").css(
            "transform",
            `translate(-50%,${-y * 0.15}px)`
        );

        let cur = "";

        $("main section[id]").each(function () {
            if (y + 120 >= $(this).offset().top) {
                cur = "#" + this.id;
            }
        });

        $(".links a").each(function () {
            $(this).toggleClass(
                "on",
                $(this).attr("href") == cur
            );
        });
    });

    /* ---------- Hero Bottle Mouse Movement ---------- */

    $(".hero")
        .on("mousemove", function (e) {
            const r = this.getBoundingClientRect();

            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;

            $(".flacon i.glass").css(
                "transform",
                `rotateY(${x * 40}deg) rotateX(${-y * 25}deg)`
            );
        })
        .on("mouseleave", () => {
            $(".flacon i.glass").css("transform", "");
        });

    /* ---------- Fragrance Note Hover & Lock ---------- */

    $(".hs").on("click", function (e) {
        e.stopPropagation();

        const tab = $(this);
        const wasLocked = tab.hasClass("locked");

        $(".hs").removeClass("locked open");

        if (!wasLocked) {
            tab.addClass("locked open");
        }
    });

    $(".hs").hover(
        function () {
            $(this).addClass("open");
        },
        function () {
            if (!$(this).hasClass("locked")) {
                $(this).removeClass("open");
            }
        }
    );

    $(document).on("click", function () {
        $(".hs").removeClass("locked open");
    });

    /* ---------- Rotating Testimonials ---------- */

    let ti = 0;

    setInterval(() => {
        const q = $(".quote");

        q.removeClass("hl");

        q.eq(ti++ % q.length).addClass("hl");
    }, 2500);

    /* ---------- Scroll Progress & Pointer Glow ---------- */

    $("body").append('<div class="scroll-progress"></div><div class="pointer-glow"></div>');

    $(window).on("scroll", function () {
        const scrollable = $(document).height() - $(window).height();
        const progress = scrollable > 0 ? ($(window).scrollTop() / scrollable) * 100 : 0;
        $(".scroll-progress").css("width", progress + "%");
    });

    $(document).on("mousemove", function (e) {
        $(".pointer-glow").css({
            left: e.clientX,
            top: e.clientY
        });
    });

    /* ---------- Customer Feedback ---------- */

    const feedback = () => JSON.parse(
        localStorage.getItem("roses_feedback") || "[]"
    );

    const escapeHtml = value => String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

    $("#feedback-form").submit(function (e) {
        e.preventDefault();

        const name = $("#feedback-name").val().trim();
        const email = $("#feedback-email").val().trim();
        const rating = $("#feedback-rating").val();
        const message = $("#feedback-message").val().trim();

        let error = "";

        if (!name) error = "Name is required.";
        else if (!ok(email)) error = "Enter a valid email.";
        else if (!rating) error = "Please choose a rating.";
        else if (message.length < 5) error = "Please enter at least 5 characters.";

        $("#feedback-error").text(error);
        if (error) return;

        localStorage.setItem("roses_feedback", JSON.stringify([
            ...feedback(),
            {
                name,
                email,
                rating,
                message,
                createdAt: new Date().toLocaleString()
            }
        ]));

        this.reset();
        toast("Thank you for your feedback");
    });

    /* ---------- Admin Dashboard ---------- */

    const renderAdmin = () => {
        const profiles = users();

        $("#admin-profiles").html(
            profiles.length
                ? profiles.map(u => `
                    <div class="admin-row">
                        <div>
                            <b>${escapeHtml(u.n)}</b>
                            <br><small>${escapeHtml(u.m)}</small>
                        </div>
                        <small>${escapeHtml(u.createdAt || "Date unavailable")}</small>
                        <span class="gold">Registered</span>
                    </div>
                `).join("")
                : '<p class="admin-empty">No registered profiles yet.</p>'
        );

        const entries = feedback();

        $("#admin-feedback").html(
            entries.length
                ? entries.map(f => `
                    <div class="admin-row feedback-row">
                        <div>
                            <b>${escapeHtml(f.name)}</b>
                            <br><small>${escapeHtml(f.email)}</small>
                        </div>
                        <span class="gold">${escapeHtml(f.rating)} / 5</span>
                        <p>${escapeHtml(f.message)}<br><small>${escapeHtml(f.createdAt)}</small></p>
                    </div>
                `).join("")
                : '<p class="admin-empty">No feedback submitted yet.</p>'
        );
    };

    $("#adminbtn").click(() => {
        $("#admin-modal").fadeIn(150);
    });

    $("#admin-login-form").submit(function (e) {
        e.preventDefault();

        const email = $("#admin-email").val().trim();
        const password = $("#admin-password").val();

        // Demo-only credentials. Production needs server authentication.
        if (email === "admin@roses.com" && password === "roses2026") {
            $("#admin-error").text("");
            $("#admin-login").hide();
            $("#admin-dashboard").show();
            renderAdmin();
        } else {
            $("#admin-error").text("Invalid admin credentials.");
        }
    });

    $(".admin-tabs button").click(function () {
        $(".admin-tabs button").removeClass("on");
        $(this).addClass("on");

        $(".admin-panel").hide();
        $("#admin-" + $(this).data("admin-tab")).show();
    });

    $("#adminlogout").click(() => {
        $("#admin-dashboard").hide();
        $("#admin-login").show();
        $("#admin-login-form")[0].reset();
    });
});
