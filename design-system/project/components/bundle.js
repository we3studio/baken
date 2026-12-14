/* @ds-bundle: {"format":4,"namespace":"BAKEN","components":[{"name":"Button"},{"name":"TextLink"},{"name":"NavBar"},{"name":"DaypartCard"},{"name":"LocationCard"},{"name":"FeatureCard"},{"name":"ProductCard"},{"name":"Figure"},{"name":"InfoColumn"},{"name":"MenuTabs"},{"name":"MenuItem"},{"name":"MenuAddons"},{"name":"SpecPanel"},{"name":"ReservationWidget"},{"name":"NewsletterForm"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;
  var Fragment = React.Fragment;

  function cx() {
    return Array.prototype.filter.call(arguments, Boolean).join(" ");
  }

  function lines(text) {
    var parts = String(text).split("\n");
    return parts.map(function (p, i) {
      return i < parts.length - 1 ? h(Fragment, { key: i }, p, h("br")) : h(Fragment, { key: i }, p);
    });
  }

  function Button(props) {
    var Tag = props.href ? "a" : "button";
    return h(Tag, {
      className: cx("bk-button", props.className),
      href: props.href,
      type: props.href ? undefined : (props.type || "button"),
      onClick: props.onClick
    }, props.children || "Zarezerwuj");
  }

  function TextLink(props) {
    return h("a", {
      className: cx("bk-textlink", props.tone === "inverse" && "bk-textlink--inverse", props.className),
      href: props.href || "#"
    }, props.children);
  }

  function NavBar(props) {
    var items = props.items || ["Lokale", "Menu", "Eventy & Catering", "O nas", "Sklep"];
    return h("nav", { className: cx("bk-nav", props.className), "aria-label": "Główna" },
      h("a", { className: "bk-nav__lang", href: "#" }, props.lang || "EN"),
      h("div", { className: "bk-nav__menu" },
        h("div", { className: "bk-nav__links" },
          items.map(function (it) { return h("a", { key: it, href: "#" }, it); })),
        h(Button, { href: props.reserveHref || "#" }, props.reserveLabel || "Zarezerwuj")),
      props.logo ? h("a", { className: "bk-nav__logo", href: "#" }, "BAKEN") : null);
  }

  function Photo(props) {
    return h("div", { className: cx("bk-photo", props.className), style: { aspectRatio: props.ratio } },
      props.src ? h("img", { src: props.src, alt: props.alt || "" }) : null);
  }

  function DaypartCard(props) {
    return h("article", { className: "bk-daypart" },
      h("header", { className: "bk-daypart__head" },
        h("h3", { className: "bk-heading" }, props.title),
        h("p", { className: "bk-body-lg" }, props.text)),
      h(Photo, { src: props.image, alt: props.alt, ratio: "440 / 560" }));
  }

  function LocationCard(props) {
    return h("article", { className: "bk-location" },
      h(Photo, { src: props.image, alt: props.alt, ratio: "325 / 430" }),
      h("h3", { className: "bk-heading bk-location__name" }, props.name),
      h("p", { className: "bk-body" }, props.district + " · " + props.address, h("br"),
        h("a", { href: props.routeHref || "#", className: "bk-plain" }, "(wyznacz trasę)")),
      h("p", { className: "bk-body bk-location__hours" }, lines(props.hours)),
      h("p", { className: "bk-body" }, props.phone),
      h("div", { className: "bk-linkrow" },
        (props.links || ["Zobacz lokal", "Rezerwacja"]).map(function (l) { return h(TextLink, { key: l }, l); })));
  }

  function FeatureCard(props) {
    return h("article", { className: "bk-feature" },
      h(Photo, { src: props.image, alt: props.alt, ratio: "670 / 480" }),
      h("h3", { className: "bk-heading bk-feature__title" }, props.title),
      h("div", { className: "bk-feature__body" },
        h("p", { className: "bk-body-tight" }, props.text),
        h("div", { className: "bk-linkrow" },
          (props.links || []).map(function (l) { return h(TextLink, { key: l }, l); }))));
  }

  function ProductCard(props) {
    return h("article", { className: "bk-product" },
      h(Photo, { src: props.image, alt: props.alt, ratio: "325 / 380" }),
      h("div", { className: "bk-product__row" },
        h("h3", { className: "bk-product__name" }, props.name),
        h("p", { className: "bk-product__price" }, props.price)));
  }

  function Figure(props) {
    return h("figure", { className: "bk-figure" },
      h(Photo, { src: props.image, alt: props.alt, ratio: props.ratio || "325 / 433" }),
      h("figcaption", { className: "bk-body" }, props.caption));
  }

  function InfoColumn(props) {
    return h("div", { className: "bk-info" },
      h("p", { className: "bk-label" }, props.label),
      h("div", { className: "bk-info__body" },
        h("p", { className: "bk-body" }, lines(props.children || props.value || "")),
        props.link ? h(TextLink, { href: props.href }, props.link) : null));
  }

  function MenuTabs(props) {
    var tabs = props.tabs || [];
    var state = React.useState(props.active || (tabs[0] && tabs[0].label));
    var active = state[0];
    return h("div", { className: "bk-tabs", role: "tablist", "aria-label": props.label || "Karta" },
      tabs.map(function (t) {
        return h("button", {
          key: t.label,
          type: "button",
          role: "tab",
          className: "bk-tab",
          "aria-selected": t.label === active ? "true" : "false",
          onClick: function () { state[1](t.label); if (props.onChange) props.onChange(t.label); }
        },
          h("span", { className: "bk-heading" }, t.label),
          t.hours ? h("span", { className: "bk-micro" }, t.hours) : null);
      }));
  }

  function MenuItem(props) {
    return h("article", { className: "bk-dish" },
      h("div", { className: "bk-dish__row" },
        h("h4", { className: "bk-dish__name" }, props.name),
        h("p", { className: "bk-body bk-dish__price" }, props.price)),
      props.description ? h("p", { className: "bk-body" }, props.description) : null);
  }

  function MenuAddons(props) {
    return h("section", { className: "bk-addons" },
      props.title ? h("h4", { className: "bk-addons__title" }, props.title) : null,
      h("ul", { className: "bk-addons__list" },
        (props.items || []).map(function (it) {
          return h("li", { key: it.name, className: "bk-addons__row bk-body" },
            h("span", null, it.name),
            h("span", null, it.price));
        })));
  }

  function SpecPanel(props) {
    return h("div", { className: "bk-spec" },
      props.intro ? h("p", { className: "bk-lead" }, props.intro) : null,
      h("dl", { className: "bk-spec__rows" },
        (props.rows || []).map(function (r) {
          return h("div", { key: r.label, className: "bk-spec__row" },
            h("dt", { className: "bk-label" }, r.label),
            h("dd", null, r.value));
        })),
      props.links && props.links.length ? h("div", { className: "bk-linkrow" },
        props.links.map(function (l) { return h(TextLink, { key: l }, l); })) : null);
  }

  function ReservationWidget(props) {
    var id = props.id || "bk-reserve";
    var fields = props.fields || [
      { label: "Data", options: ["pt, 20 listopada", "sb, 21 listopada", "nd, 22 listopada"] },
      { label: "Godzina", options: ["18:00", "19:00", "20:00", "21:00"], value: "19:00" },
      { label: "Liczba osób", options: ["2", "3", "4", "5", "6"] }
    ];
    return h("form", {
      className: "bk-reserve",
      onSubmit: function (e) { e.preventDefault(); if (props.onSubmit) props.onSubmit(e); }
    },
      h("div", { className: "bk-reserve__head" },
        h("p", { className: "bk-lead" }, props.title || "Stolik"),
        props.provider ? h("p", { className: "bk-micro" }, props.provider) : null),
      h("div", { className: "bk-reserve__fields" },
        fields.map(function (f, i) {
          var fid = id + "-field-" + i;
          return h("label", { key: f.label, className: "bk-reserve__field", htmlFor: fid },
            h("span", null, f.label),
            h("span", { className: "bk-reserve__control" },
              h("select", { id: fid, defaultValue: f.value || f.options[0] },
                f.options.map(function (o) { return h("option", { key: o, value: o }, o); })),
              h("span", { "aria-hidden": "true" }, "↓")));
        })),
      h("div", { className: "bk-reserve__foot" },
        h("p", { className: "bk-body-tight" }, props.note || ""),
        h("button", { type: "submit", className: "bk-textlink" }, props.submitLabel || "Zarezerwuj")));
  }

  function NewsletterForm(props) {
    var id = props.id || "bk-newsletter";
    return h("form", {
      className: "bk-newsletter",
      onSubmit: function (e) { e.preventDefault(); if (props.onSubmit) props.onSubmit(e); }
    },
      h("p", { className: "bk-lead" }, props.intro || "Rezerwacje świąteczne, nowe lokale, sezonowe wypieki. Bez spamu."),
      h("div", { className: "bk-newsletter__fields" },
        h("div", { className: "bk-newsletter__field" },
          h("label", { htmlFor: id + "-email", className: "bk-visually-hidden" }, "Twój e-mail"),
          h("input", { id: id + "-email", type: "email", placeholder: "Twój e-mail", required: true }),
          h("button", { type: "submit" }, "Zapisz się →")),
        h("label", { className: "bk-newsletter__consent", htmlFor: id + "-consent" },
          h("input", { id: id + "-consent", type: "checkbox", required: true }),
          h("span", null, props.consent || "Zapisując się, zgadzasz się na przetwarzanie danych zgodnie z polityką prywatności."))));
  }

  window.BAKEN = {
    Button: Button,
    TextLink: TextLink,
    NavBar: NavBar,
    DaypartCard: DaypartCard,
    LocationCard: LocationCard,
    FeatureCard: FeatureCard,
    ProductCard: ProductCard,
    Figure: Figure,
    InfoColumn: InfoColumn,
    MenuTabs: MenuTabs,
    MenuItem: MenuItem,
    MenuAddons: MenuAddons,
    SpecPanel: SpecPanel,
    ReservationWidget: ReservationWidget,
    NewsletterForm: NewsletterForm
  };
})();
