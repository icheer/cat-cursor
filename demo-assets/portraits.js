// Each row is the left half of a 16px face, from ear to nose.
const portraits = (() => {
  const faces = {
    black: ["332e42","49435a","e78b98","ffcf56", [
      "        ",
      " kkk    ",
      " kbbk   ",
      " kbaakkk",
      " kcaabbb",
      " kaaaaaa",
      "kaaaaaaa",
      "kaaddaaa",
      "kaaddaaa",
      "kaaaaaac",
      "kaccaaak",
      " kaaaaka",
      "  kbaaaa",
      "   kkkkk",
    ]],
    orange: ["ffad56","de692d","ffcc9f","fff3db", [
      "        ",
      " kkk    ",
      " kaak   ",
      " kacckkk",
      " kacabab",
      " kaaaaab",
      "kaaaaaaa",
      "kbakkaaa",
      "kaakkadd",
      "kbaddddk",
      "kadddddk",
      " kadddkd",
      "  kddddd",
      "   kkkkk",
    ]],
    dog: ["bd7849","81472d","ffcc94","f58891", [
      "        ",
      "        ",
      "    kkkk",
      "  kkaaaa",
      " kbbkaaa",
      "kbbkaaaa",
      "kbbkacaa",
      "kbbakkaa",
      "kbbakkac",
      "kbbaccck",
      " kkaacck",
      "  kackkk",
      "   kackd",
      "    kkkk",
    ]],
    pug: ["efc589","745150","a87b60","ff8493", [
      "        ",
      "        ",
      "   kkkkk",
      " kkaaaaa",
      "kbbkaacc",
      "kbbkaaaa",
      "kbkabbac",
      " kabbkba",
      " kabkkbb",
      " kaabbbk",
      " kabbkbk",
      "  kabbkk",
      "   kbbkd",
      "    kkkk",
    ]],
    dachshund: ["54404a","745050","ee9b50","ff97a4", [
      "        ",
      "        ",
      "    kkkk",
      "  kkaaaa",
      " kbbkaaa",
      "kbbkacaa",
      "kbbkaaaa",
      "kbbkakka",
      "kbbkakkk",
      "kbbkaacc",
      "kbbkacck",
      "kbbkkcck",
      " kk  kcc",
      "      kk",
    ]],
    hamster: ["efae5c","fff3d3","ff9394","d27844", [
      "        ",
      "        ",
      "  kkk   ",
      " kccckkk",
      " kcaaaab",
      " kaaaaab",
      "kaaaaabb",
      "kaakkabb",
      "kbbkkbbb",
      "kbccbbbc",
      "kbbbbbbk",
      " kbbbbkb",
      "  kddbbb",
      "   kkkkk",
    ]],
    rabbit: ["eee6eb","bbafc6","ffa0ac","fff4ea", [
      "   kk   ",
      "  kaak  ",
      "  kack  ",
      "  kack  ",
      "  kack  ",
      "  kackkk",
      "  kaaaaa",
      " kaaaaaa",
      " kaakkaa",
      "kbaakkdd",
      "kbccdddc",
      "kbaddddk",
      " kbdddkd",
      "  kbaaaa",
      "   kkkkk",
    ]],
  };

  function portrait([a, b, c, d, rows]) {
    const colors = { k: "302337", a, b, c, d };
    const paths = {};
    rows.forEach((row, y) => {
      [...row].forEach((key, x) => {
        if (!colors[key]) return;
        paths[key] = (paths[key] || "") + `M${x} ${y}h1v1h-1ZM${15-x} ${y}h1v1h-1Z`;
      });
    });
    return '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">' +
      Object.entries(paths).map(([key, path]) => `<path fill="#${colors[key]}" d="${path}"/>`).join("") + '</svg>';
  }

  const icons = Object.fromEntries(Object.entries(faces).map(([name, face]) => [name, portrait(face)]));
  icons.pointer = `<svg viewBox="0 0 16 16" aria-hidden="true">
    <path fill="#392644" d="M2 0h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1H9v2h1v2H8v1H6v-2H5v-2H4v1H3v1H2Z"/>
    <path fill="#f9f0fd" d="M3 3h1v1h1v1h1v1h1v1h1v1h1v1h1v1H8v2h1v2H7v-2H6v-2H5v1H4v1H3Z"/>
    <path fill="#ed7f9b" d="M10 1h1v3h-1zm3 4h3v1h-3zm0-2h1V2h1v1h-1v1h-1z"/>
  </svg>`;
  icons.settings = `<svg viewBox="0 0 16 16" aria-hidden="true">
    <path fill="#392644" d="M1 4h14v2H1zM1 10h14v2H1zM3 2h5v6H3zM9 8h5v6H9z"/>
    <path fill="#ff91aa" d="M4 3h3v4H4z"/>
    <path fill="#bdabff" d="M10 9h3v4h-3z"/>
  </svg>`;
  return icons;
})();
