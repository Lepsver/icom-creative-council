/* @ds-bundle: {"format":4,"namespace":"ICOMDesignSystem_a5bb91","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"IconButton","sourcePath":"components/actions/IconButton.jsx"},{"name":"Icon","sourcePath":"components/brand/Icon.jsx"},{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Badge","sourcePath":"components/display/Badge.jsx"},{"name":"Card","sourcePath":"components/display/Card.jsx"},{"name":"Tag","sourcePath":"components/display/Tag.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"RadioGroup","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"Dialog","sourcePath":"components/overlays/Dialog.jsx"},{"name":"Toast","sourcePath":"components/overlays/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/overlays/Tooltip.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"5910e234402b","components/actions/IconButton.jsx":"749a8a9bfa02","components/brand/Icon.jsx":"0134115cd60f","components/brand/Logo.jsx":"040e2d10a4d0","components/display/Badge.jsx":"c07a2b6404f6","components/display/Card.jsx":"0650164f6f08","components/display/Tag.jsx":"85865203769a","components/forms/Checkbox.jsx":"86df9b14ad07","components/forms/Input.jsx":"0f8fa1a7d1c1","components/forms/Radio.jsx":"b249dc366c43","components/forms/Select.jsx":"1420a5068db5","components/forms/Switch.jsx":"55907c6e61fb","components/navigation/Tabs.jsx":"2a1fe5646698","components/overlays/Dialog.jsx":"74b3aa4a100a","components/overlays/Toast.jsx":"a362bbadc2e6","components/overlays/Tooltip.jsx":"ba0646a89c37"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.ICOMDesignSystem_a5bb91 = window.ICOMDesignSystem_a5bb91 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
const SIZES = {
  sm: {
    height: "var(--control-h-sm)",
    padding: "0 14px",
    fontSize: 14,
    gap: 6
  },
  md: {
    height: "var(--control-h-md)",
    padding: "0 20px",
    fontSize: 15,
    gap: 8
  },
  lg: {
    height: "var(--control-h-lg)",
    padding: "0 28px",
    fontSize: 17,
    gap: 10
  }
};
function variantStyle(variant, hover) {
  switch (variant) {
    case "accent":
      return {
        background: hover ? "var(--action-accent-hover)" : "var(--action-accent)",
        borderColor: hover ? "var(--action-accent-hover)" : "var(--action-accent)",
        color: "var(--text-on-accent)"
      };
    case "secondary":
      return {
        background: hover ? "var(--icom-ultramarine)" : "transparent",
        borderColor: "var(--icom-ultramarine)",
        color: hover ? "var(--icom-white)" : "var(--icom-ultramarine)"
      };
    case "ghost":
      return {
        background: hover ? "var(--icom-ultramarine-wash)" : "transparent",
        borderColor: "transparent",
        color: "var(--icom-ultramarine)"
      };
    case "inverse":
      return {
        background: hover ? "var(--icom-orange)" : "var(--icom-white)",
        borderColor: hover ? "var(--icom-orange)" : "var(--icom-white)",
        color: hover ? "var(--icom-white)" : "var(--icom-ultramarine)"
      };
    default:
      return {
        background: hover ? "var(--action-primary-hover)" : "var(--action-primary)",
        borderColor: hover ? "var(--action-primary-hover)" : "var(--action-primary)",
        color: "var(--text-on-brand)"
      };
  }
}
function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  iconLeft,
  iconRight,
  fullWidth = false,
  type = "button",
  children,
  style,
  onClick,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const [press, setPress] = useState(false);
  const s = SIZES[size] || SIZES.md;
  const v = disabled ? {
    background: "var(--icom-grey-light)",
    borderColor: "var(--icom-grey-light)",
    color: "var(--icom-grey-mid)"
  } : variantStyle(variant, hover);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    style: {
      display: fullWidth ? "flex" : "inline-flex",
      width: fullWidth ? "100%" : undefined,
      alignItems: "center",
      justifyContent: "center",
      gap: s.gap,
      height: s.height,
      padding: s.padding,
      fontFamily: "var(--font-sans)",
      fontSize: s.fontSize,
      fontWeight: 700,
      lineHeight: 1,
      border: "2px solid",
      borderRadius: "var(--radius-none)",
      cursor: disabled ? "not-allowed" : "pointer",
      whiteSpace: "nowrap",
      transition: "background var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard)",
      transform: press && !disabled ? "translateY(1px)" : "none",
      ...v,
      ...style
    }
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
const DIM = {
  sm: 32,
  md: 40,
  lg: 48
};
function IconButton({
  variant = "ghost",
  size = "md",
  label,
  disabled = false,
  children,
  style,
  onClick,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const d = DIM[size] || DIM.md;
  let v;
  if (disabled) v = {
    background: "transparent",
    borderColor: "transparent",
    color: "var(--icom-grey-mid)"
  };else if (variant === "primary") v = {
    background: hover ? "var(--action-primary-hover)" : "var(--action-primary)",
    borderColor: "transparent",
    color: "var(--icom-white)"
  };else if (variant === "accent") v = {
    background: hover ? "var(--action-accent-hover)" : "var(--action-accent)",
    borderColor: "transparent",
    color: "var(--icom-white)"
  };else if (variant === "secondary") v = {
    background: hover ? "var(--icom-ultramarine)" : "transparent",
    borderColor: "var(--icom-ultramarine)",
    color: hover ? "var(--icom-white)" : "var(--icom-ultramarine)"
  };else if (variant === "inverse") v = {
    background: hover ? "rgba(255,255,255,.16)" : "transparent",
    borderColor: "transparent",
    color: "var(--icom-white)"
  };else v = {
    background: hover ? "var(--icom-ultramarine-wash)" : "transparent",
    borderColor: "transparent",
    color: "var(--icom-ultramarine)"
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    title: label,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: d,
      height: d,
      padding: 0,
      border: "2px solid",
      borderRadius: "var(--radius-none)",
      cursor: disabled ? "not-allowed" : "pointer",
      transition: "background var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard)",
      ...v,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/brand/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const ICON_BASE = "https://unpkg.com/lucide-static@0.469.0/icons/";

/** Lucide icon rendered as a CSS mask so it inherits currentColor. */
function Icon({
  name,
  size = 20,
  color = "currentColor",
  label,
  style,
  ...rest
}) {
  const url = "url(" + ICON_BASE + name + ".svg)";
  return /*#__PURE__*/React.createElement("span", _extends({
    role: label ? "img" : undefined,
    "aria-label": label,
    "aria-hidden": label ? undefined : true,
    style: {
      display: "inline-block",
      flex: "none",
      width: size,
      height: size,
      backgroundColor: color,
      WebkitMaskImage: url,
      maskImage: url,
      WebkitMaskSize: "contain",
      maskSize: "contain",
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Icon.jsx", error: String((e && e.message) || e) }); }

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const MARK = ["M222.9 114.2C222.9 126.2 218.5 137.8 210.7 145.6C202.9 153.5 191.3 156.5 179.4 156.5C167.5 156.5 156.9 152.5 149.1 144.7C141.3 136.8 135.6 126.2 135.6 114.2C135.6 102.2 141.7 92 149.5 84.2C157.3 76.3 167.5 71.4 179.4 71.4C191.3 71.4 202.8 74.9 210.6 82.8C218.5 90.7 222.9 102.2 222.9 114.2", "M181 202.3C181 217 175.6 230.7 166 240.4C156.4 250 142.7 255 128.1 255C113.5 255 99.3 250.5 89.7 240.8C80.1 231.2 73.1 217 73.1 202.3C73.1 187.6 81.8 175.1 91.4 165.4C101 155.8 113.5 147.9 128.1 147.9C142.7 147.9 156.1 154.9 165.7 164.5C175.3 174.1 181 187.6 181 202.3", "M132.7 72.8C132.7 86.3 127.5 97.3 118.8 106.1C110 115 99 120.8 85.5 120.8C72.1 120.8 61.4 114.7 52.6 105.9C43.8 97.1 35.7 86.3 35.7 72.8C35.7 59.3 42.3 47 51.1 38.1C59.8 29.3 72.1 25.6 85.5 25.6C99 25.6 111.2 29.3 120 38.2C128.8 47 132.7 59.3 132.7 72.8", "M266.8 227.5C266.8 239.1 262.9 248.8 255.4 256.4C247.8 264 238.1 270.4 226.6 270.4C215.1 270.4 203.9 265.5 196.4 257.9C188.8 250.3 184.5 239.1 184.5 227.5C184.5 215.9 188.7 204.6 196.2 197C203.8 189.4 215.1 187.1 226.6 187.1C238.1 187.1 249.6 189.2 257.2 196.8C264.7 204.4 266.8 215.9 266.8 227.5", "M260.3 158.3C260.3 171 249.3 181.7 236.6 181.7C223.9 181.7 213.5 171 213.5 158.3C213.5 145.5 223.9 134.9 236.6 134.9C249.3 134.9 260.3 145.5 260.3 158.3", "M233.2 51.2C233.2 63.9 223.2 74.9 210.6 74.9C198 74.9 187 63.9 187 51.2C187 38.5 198 28 210.6 28C223.2 28 233.2 38.5 233.2 51.2", "M81.8 156C81.8 173.1 66.8 187.9 49.8 187.9C32.8 187.9 17.8 173.1 17.8 156C17.8 139 32.8 124.9 49.8 124.9C66.8 124.9 81.8 139 81.8 156", "M295.9 117.9C295.9 131.4 284.7 142.8 271.3 142.8C257.8 142.8 247.3 131.4 247.3 117.9C247.3 104.4 257.8 93.3 271.3 93.3C284.7 93.3 295.9 104.4 295.9 117.9", "M199.3 274.7C199.3 288.5 187.5 300 173.7 300C159.9 300 148.4 288.5 148.4 274.7C148.4 260.9 159.9 250.5 173.7 250.5C187.5 250.5 199.3 260.9 199.3 274.7", "M157.7 17.1C157.7 26.4 150.2 33.8 141 33.8C131.7 33.8 123.8 26.4 123.8 17.1C123.8 7.8 131.7 0 141 0C150.2 0 157.7 7.8 157.7 17.1", "M181.6 45.2C181.6 53.9 174.6 60.9 165.9 60.9C157.2 60.9 149.8 53.9 149.8 45.2C149.8 36.4 157.2 29.8 165.9 29.8C174.6 29.8 181.6 36.4 181.6 45.2", "M192.1 14.8C192.1 21.1 187.1 26.4 180.9 26.4C174.6 26.4 169.9 21.1 169.9 14.8C169.9 8.5 174.6 3.8 180.9 3.8C187.1 3.8 192.1 8.5 192.1 14.8", "M144.8 45.8C144.8 48.9 142.1 51.2 139.1 51.2C136 51.2 133.6 48.9 133.6 45.8C133.6 42.7 136 40.4 139.1 40.4C142.1 40.4 144.8 42.7 144.8 45.8", "M157.3 67.8C157.3 72.6 153.1 76.3 148.3 76.3C143.5 76.3 139.6 72.6 139.6 67.8C139.6 63 143.5 59.2 148.3 59.2C153.1 59.2 157.3 63 157.3 67.8", "M120.6 16.7C120.6 21.6 116.5 25.2 111.6 25.2C106.7 25.2 102.8 21.6 102.8 16.7C102.8 11.8 106.7 7.8 111.6 7.8C116.5 7.8 120.6 11.8 120.6 16.7", "M40.8 107.4C40.8 116.9 33.3 124.6 23.8 124.6C14.3 124.6 6.1 116.9 6.1 107.4C6.1 97.8 14.3 90.7 23.8 90.7C33.3 90.7 40.8 97.8 40.8 107.4", "M71.3 234C71.3 245.8 61.8 255.7 50 255.7C38.2 255.7 29 245.8 29 234C29 222.2 38.2 212.4 50 212.4C61.8 212.4 71.3 222.2 71.3 234", "M141.3 277.7C141.3 284.5 136.1 289.8 129.3 289.8C122.5 289.8 116.6 284.5 116.6 277.7C116.6 270.8 122.5 265.1 129.3 265.1C136.1 265.1 141.3 270.8 141.3 277.7", "M133.5 131.2C133.5 139 127.4 145.7 119.6 145.7C111.8 145.7 105.5 139 105.5 131.2C105.5 123.4 111.8 116.8 119.6 116.8C127.4 116.8 133.5 123.4 133.5 131.2", "M100.1 139.1C100.1 144.1 96 148.2 91.1 148.2C86.2 148.2 82 144.1 82 139.1C82 134.1 86.2 130 91.1 130C96 130 100.1 134.1 100.1 139.1", "M210.8 174.9C210.8 183 204 189.6 196 189.6C187.9 189.6 181.2 183 181.2 174.9C181.2 166.7 187.9 160 196 160C204 160 210.8 166.7 210.8 174.9", "M257.4 82C257.4 90.8 250.2 98.1 241.5 98.1C232.7 98.1 226 90.8 226 82C226 73.2 232.7 66.6 241.5 66.6C250.2 66.6 257.4 73.2 257.4 82", "M19.3 135.4C19.3 140.9 15.2 145.1 9.8 145.1C4.3 145.1 0 140.9 0 135.4C0 130 4.3 125.3 9.8 125.3C15.2 125.3 19.3 130 19.3 135.4", "M21.1 182.1C21.1 187 17 191 12.2 191C7.4 191 3.7 187 3.7 182.1C3.7 177.3 7.4 173.6 12.2 173.6C17 173.6 21.1 177.3 21.1 182.1", "M36.2 207.8C36.2 214.5 30.6 219.9 23.9 219.9C17.2 219.9 12.1 214.5 12.1 207.8C12.1 201 17.2 195.4 23.9 195.4C30.6 195.4 36.2 201 36.2 207.8", "M61.9 199.5C61.9 204.5 58 208.8 53.1 208.8C48.1 208.8 43.8 204.5 43.8 199.5C43.8 194.5 48.1 190.3 53.1 190.3C58 190.3 61.9 194.5 61.9 199.5", "M86.9 251C86.9 256 83.1 260.3 78.2 260.3C73.3 260.3 68.9 256 68.9 251C68.9 246.1 73.3 242 78.2 242C83.1 242 86.9 246.1 86.9 251", "M300 162.2C300 171.6 291.8 179.5 282.5 179.5C273.2 179.5 265.4 171.6 265.4 162.2C265.4 152.9 273.2 145.4 282.5 145.4C291.8 145.4 300 152.9 300 162.2", "M283.8 193.2C283.8 198.9 279.5 203.5 273.8 203.5C268.1 203.5 263.8 198.9 263.8 193.2C263.8 187.5 268.1 182.7 273.8 182.7C279.5 182.7 283.8 187.5 283.8 193.2", "M280.2 79C280.2 83.9 276.6 87.6 271.7 87.6C266.9 87.6 262.6 83.9 262.6 79C262.6 74.1 266.9 70.2 271.7 70.2C276.6 70.2 280.2 74.1 280.2 79", "M243.9 111.8C243.9 116.4 240.3 120.1 235.7 120.1C231.2 120.1 227.7 116.4 227.7 111.8C227.7 107.3 231.2 103.3 235.7 103.3C240.3 103.3 243.9 107.3 243.9 111.8", "M259.1 51.3C259.1 57.1 254.1 62.2 248.3 62.2C242.5 62.2 237.4 57.1 237.4 51.3C237.4 45.5 242.5 41.2 248.3 41.2C254.1 41.2 259.1 45.5 259.1 51.3", "M214.8 18.4C214.8 21.7 212.3 24.1 209.1 24.1C205.9 24.1 203.1 21.7 203.1 18.4C203.1 15.2 205.9 12.8 209.1 12.8C212.3 12.8 214.8 15.2 214.8 18.4", "M231.9 26.9C231.9 29.2 230.2 31.1 227.9 31.1C225.7 31.1 223.9 29.2 223.9 26.9C223.9 24.7 225.7 22.8 227.9 22.8C230.2 22.8 231.9 24.7 231.9 26.9", "M112.7 273.9C112.7 283.2 105.6 291.1 96.3 291.1C87 291.1 79.5 283.2 79.5 273.9C79.5 264.5 87 256.9 96.3 256.9C105.6 256.9 112.7 264.5 112.7 273.9"];
const WORD = ["M358.9 207.1L369.9 207.1L370.7 211.9C372.2 210.2 377.2 206.4 384.4 206.4C393.9 206.4 404.4 213.7 404.4 226.7L404.4 254.3L392.2 254.3L392.2 228.4C392.2 221.9 387.5 217.4 381.6 217.4C377 217.4 371 220.7 371 228.4L371 254.3L358.9 254.3Z", "M445.5 226C445.4 224.2 445 222.6 444.1 221.2C443.2 219.8 442 218.7 440.6 217.9C439.1 217.1 437.5 216.7 435.8 216.7C434.2 216.7 432.7 217.1 431.3 217.9C429.9 218.7 428.7 219.8 427.8 221.2C426.8 222.6 426.1 224.2 425.8 226ZM436.5 255C431.8 255 427.6 254 424 251.9C420.4 249.8 417.7 246.9 415.7 243.2C413.7 239.5 412.7 235.2 412.7 230.3C412.7 225.7 413.7 221.5 415.7 218C417.7 214.4 420.4 211.5 423.9 209.5C427.3 207.5 431.3 206.4 435.8 206.4C440.3 206.4 444.3 207.4 447.8 209.4C451.2 211.3 453.9 214 455.8 217.5C457.8 221 458.7 225.1 458.7 229.8C458.7 230.5 458.7 231.2 458.6 232.1C458.5 232.9 458.4 233.8 458.2 234.8L425.7 234.8C426 236.8 426.6 238.5 427.7 239.9C428.7 241.4 430 242.5 431.5 243.2C433.1 244 434.9 244.4 436.8 244.4C439.1 244.4 441.2 243.9 443.1 243C444.9 242.1 446.3 240.8 447.1 239.1L457.8 242.3C455.9 246.4 453.1 249.5 449.4 251.7C445.6 253.9 441.4 255 436.5 255", "M471.5 207.1L471.5 195L483.7 195L483.7 207.1L494.2 207.1L494.2 217.8L483.7 217.8L483.7 237C483.7 239.4 484.2 241.1 485.3 242.1C486.4 243.2 487.7 243.7 489.3 243.8C490.9 243.8 492.5 243.7 494.2 243.5L494.2 253.9C491.3 254.5 488.5 254.7 485.7 254.4C483 254.2 480.5 253.4 478.4 252.2C476.3 251 474.6 249.1 473.4 246.6C472.1 244.1 471.5 240.9 471.5 237L471.5 217.8L464.8 217.8L464.8 207.1Z", "M528.7 254.3L516.3 254.3L502.3 207.1L514.8 207.1L522.6 239L531 207.1L543 207.1L551.1 239L558.8 207.1L571.2 207.1L557.2 254.3L544.6 254.3L536.7 224.7Z", "M599.6 244.1C601.5 244.1 603.4 243.6 605.2 242.7C606.9 241.7 608.4 240.2 609.5 238.2C610.6 236.2 611.2 233.7 611.2 230.6C611.2 227.6 610.7 225.2 609.6 223.2C608.5 221.2 607.1 219.7 605.4 218.8C603.7 217.8 601.8 217.3 599.8 217.3C597.8 217.3 596 217.8 594.3 218.8C592.7 219.7 591.3 221.2 590.3 223.2C589.3 225.2 588.8 227.7 588.8 230.8C588.8 233.8 589.3 236.2 590.3 238.2C591.3 240.2 592.6 241.7 594.2 242.7C595.8 243.6 597.6 244.1 599.6 244.1M599.7 255C595.1 255 591 254 587.4 252C583.8 250 581 247.2 578.9 243.6C576.9 240 575.9 235.7 575.9 230.8C575.9 225.8 576.9 221.5 579 217.9C581.1 214.2 584 211.4 587.7 209.4C591.3 207.4 595.4 206.4 600 206.4C604.5 206.4 608.6 207.4 612.2 209.4C615.9 211.4 618.8 214.2 620.9 217.8C623.1 221.4 624.2 225.7 624.2 230.6C624.2 235.6 623.1 239.9 620.9 243.6C618.7 247.2 615.8 250 612.1 252C608.4 254 604.3 255 599.7 255", "M632.5 207.1L643.5 207.1L644.4 213.1C645.7 211.5 647.2 210.1 648.9 209.1C650.5 208.1 652.4 207.4 654.4 206.9C656.4 206.5 658.5 206.6 660.7 207.1L660.7 218.4C659 217.9 657.2 217.7 655.4 218C653.5 218.2 651.8 218.9 650.2 219.9C648.6 221 647.2 222.5 646.2 224.5C645.2 226.5 644.6 229 644.6 232L644.6 254.3L632.5 254.3Z", "M669.7 195L681.9 195L681.9 225.5L684.9 225.5L700.5 207.1L716.3 207.1L695.5 230.5L716.5 254.3L700.6 254.3L684.8 235.6L681.9 235.6L681.9 254.3L669.7 254.3Z", "M388.3 163.2L358.9 163.2L358.9 46.8L388.3 46.8Z", "M473.6 45C492.2 45 504.5 51.5 516.5 61.3L502.2 82.1C494 74.6 484.7 70.8 473.6 70.8C452.3 70.8 439 85.9 439 105C439 124.1 452.3 139.2 473.6 139.2C484.7 139.2 494 135.4 502.2 127.9L516.5 148.7C504.5 158.5 492.2 165 473.6 165C434.2 165 409.4 137.4 409.4 105C409.4 72.6 434.2 45 473.6 45", "M619.2 105C619.2 85.7 605.5 71.1 586.9 71.1C568.3 71.1 554.8 85.7 554.8 105C554.8 124.3 568.3 138.9 586.9 138.9C605.5 138.9 619.2 124.3 619.2 105M525.3 105C525.3 72.3 551.2 45 586.9 45C622.7 45 648.6 72.3 648.6 105C648.6 137.7 622.7 165 586.9 165C551.2 165 525.3 137.7 525.3 105", "M768.4 46.8L738.1 120.3L708 46.8L669.7 46.8L669.7 163.2L699.1 163.2L699.1 90.4L728.7 161.8L747.8 161.8L777.3 90.4L777.3 163.2L806.7 163.2L806.7 46.8Z"];
const COLORS = {
  ultramarine: "var(--icom-ultramarine)",
  orange: "var(--icom-orange)",
  white: "var(--icom-white)",
  black: "var(--icom-black)"
};

/** ICOM network logo, traced 1:1 from the brand guidelines artwork. */
function Logo({
  variant = "lockup",
  color = "ultramarine",
  height = 48,
  title = "ICOM network",
  style,
  ...rest
}) {
  const isMark = variant === "mark";
  const w = isMark ? 300 : 806.7;
  const fill = COLORS[color] || color;
  return /*#__PURE__*/React.createElement("svg", _extends({
    viewBox: "0 0 " + w + " 300",
    height: height,
    width: height * w / 300,
    role: "img",
    "aria-label": title,
    style: {
      display: "block",
      flex: "none",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("g", {
    fill: fill
  }, MARK.map((d, i) => /*#__PURE__*/React.createElement("path", {
    key: "m" + i,
    d: d
  })), !isMark && WORD.map((d, i) => /*#__PURE__*/React.createElement("path", {
    key: "w" + i,
    d: d
  }))));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/display/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const V = {
  brand: {
    background: "var(--icom-ultramarine)",
    color: "var(--icom-white)"
  },
  accent: {
    background: "var(--icom-orange)",
    color: "var(--icom-white)"
  },
  neutral: {
    background: "var(--icom-grey-light)",
    color: "var(--icom-black)"
  },
  outline: {
    background: "transparent",
    color: "var(--icom-ultramarine)",
    boxShadow: "inset 0 0 0 1px var(--icom-ultramarine)"
  },
  dark: {
    background: "var(--icom-black)",
    color: "var(--icom-white)"
  }
};
function Badge({
  variant = "brand",
  dot = false,
  children,
  style,
  ...rest
}) {
  const v = V[variant] || V.brand;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      height: 22,
      padding: "0 8px",
      fontFamily: "var(--font-sans)",
      fontSize: 12,
      fontWeight: 700,
      lineHeight: 1,
      whiteSpace: "nowrap",
      borderRadius: "var(--radius-none)",
      ...v,
      ...style
    }
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: "var(--radius-dot)",
      background: variant === "outline" || variant === "neutral" ? "var(--icom-orange)" : "currentColor"
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Badge.jsx", error: String((e && e.message) || e) }); }

// components/display/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
const V = {
  outline: {
    background: "var(--surface-card)",
    color: "var(--text-primary)",
    border: "1px solid var(--border-subtle)"
  },
  brand: {
    background: "var(--surface-brand)",
    color: "var(--text-on-brand)",
    border: "1px solid var(--surface-brand)"
  },
  accent: {
    background: "var(--surface-accent)",
    color: "var(--text-on-accent)",
    border: "1px solid var(--surface-accent)"
  },
  muted: {
    background: "var(--surface-subtle)",
    color: "var(--text-primary)",
    border: "1px solid var(--surface-subtle)"
  }
};
function Card({
  variant = "outline",
  eyebrow,
  title,
  children,
  footer,
  media,
  padding = 28,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const v = V[variant] || V.outline;
  const interactive = !!onClick;
  const eyebrowColor = variant === "outline" || variant === "muted" ? "var(--text-accent)" : variant === "brand" ? "var(--icom-orange)" : "var(--icom-ultramarine)";
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "flex",
      flexDirection: "column",
      fontFamily: "var(--font-sans)",
      borderRadius: "var(--radius-none)",
      overflow: "hidden",
      cursor: interactive ? "pointer" : undefined,
      ...v,
      borderColor: interactive && hover && variant === "outline" ? "var(--icom-ultramarine)" : v.border.split(" ").slice(2).join(" "),
      transition: "border-color var(--duration-fast) var(--ease-standard)",
      ...style
    }
  }, rest), media, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10,
      padding,
      flex: 1
    }
  }, eyebrow && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: eyebrowColor
    }
  }, eyebrow), title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24,
      fontWeight: 800,
      lineHeight: 1.1
    }
  }, title), children && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      lineHeight: 1.35
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      paddingTop: 12,
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, footer)));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Card.jsx", error: String((e && e.message) || e) }); }

// components/display/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
function Tag({
  selected = false,
  onClick,
  onRemove,
  disabled = false,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const interactive = !!onClick && !disabled;
  const bg = selected ? "var(--icom-ultramarine)" : hover && interactive ? "var(--icom-ultramarine-wash)" : "var(--icom-white)";
  const fg = disabled ? "var(--icom-grey-mid)" : selected ? "var(--icom-white)" : "var(--icom-ultramarine)";
  return /*#__PURE__*/React.createElement("span", _extends({
    role: onClick ? "button" : undefined,
    tabIndex: onClick && !disabled ? 0 : undefined,
    "aria-pressed": onClick ? selected : undefined,
    onClick: interactive ? onClick : undefined,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      height: 32,
      padding: onRemove ? "0 6px 0 12px" : "0 12px",
      fontFamily: "var(--font-sans)",
      fontSize: 14,
      fontWeight: 600,
      whiteSpace: "nowrap",
      border: "1px solid " + (disabled ? "var(--icom-grey-light)" : "var(--icom-ultramarine)"),
      borderRadius: "var(--radius-none)",
      background: bg,
      color: fg,
      cursor: interactive ? "pointer" : "default",
      userSelect: "none",
      transition: "background var(--duration-fast) var(--ease-standard)",
      ...style
    }
  }, rest), children, onRemove && /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "Remove",
    onClick: e => {
      e.stopPropagation();
      onRemove(e);
    },
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 20,
      height: 20,
      padding: 0,
      border: 0,
      background: "transparent",
      color: "inherit",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 14
  })));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Tag.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
function Checkbox({
  label,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  style,
  ...rest
}) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked !== undefined ? checked : inner;
  const toggle = e => {
    if (disabled) return;
    if (checked === undefined) setInner(!on);
    onChange && onChange(!on, e);
  };
  const c = disabled ? "var(--icom-grey-mid)" : "var(--icom-ultramarine)";
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      fontFamily: "var(--font-sans)",
      fontSize: 15,
      color: disabled ? "var(--icom-grey-mid)" : "var(--text-primary)",
      cursor: disabled ? "not-allowed" : "pointer",
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    checked: on,
    onChange: toggle,
    disabled: disabled,
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      flex: "none",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      border: "2px solid " + c,
      background: on ? c : "var(--icom-white)",
      transition: "background var(--duration-fast) var(--ease-standard)"
    }
  }, on && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 14,
    color: "var(--icom-white)"
  })), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState,
  useId
} = React;
function Input({
  label,
  hint,
  error,
  iconLeft,
  size = "md",
  disabled = false,
  id,
  style,
  inputStyle,
  ...rest
}) {
  const auto = useId();
  const fid = id || auto;
  const [focus, setFocus] = useState(false);
  const h = size === "lg" ? "var(--control-h-lg)" : size === "sm" ? "var(--control-h-sm)" : "var(--control-h-md)";
  const borderColor = error ? "var(--feedback-attention)" : focus ? "var(--icom-ultramarine)" : "var(--icom-grey-mid)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6,
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: "var(--text-primary)"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      height: h,
      padding: "0 12px",
      background: disabled ? "var(--icom-ultramarine-wash)" : "var(--icom-white)",
      border: "1px solid " + borderColor,
      boxShadow: focus || error ? "inset 0 0 0 1px " + borderColor : "none",
      color: "var(--icom-grey-dark)"
    }
  }, iconLeft, /*#__PURE__*/React.createElement("input", _extends({
    id: fid,
    disabled: disabled,
    "aria-invalid": !!error,
    onFocus: e => {
      setFocus(true);
      rest.onFocus && rest.onFocus(e);
    },
    onBlur: e => {
      setFocus(false);
      rest.onBlur && rest.onBlur(e);
    },
    style: {
      flex: 1,
      minWidth: 0,
      height: "100%",
      border: 0,
      outline: "none",
      background: "transparent",
      fontFamily: "inherit",
      fontSize: size === "lg" ? 17 : 15,
      color: disabled ? "var(--icom-grey-mid)" : "var(--icom-black)",
      ...inputStyle
    }
  }, rest))), (error || hint) && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: error ? "var(--feedback-attention)" : "var(--text-secondary)",
      fontWeight: error ? 600 : 400
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Radio({
  label,
  checked = false,
  onChange,
  name,
  value,
  disabled = false,
  style,
  ...rest
}) {
  const c = disabled ? "var(--icom-grey-mid)" : "var(--icom-ultramarine)";
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      fontFamily: "var(--font-sans)",
      fontSize: 15,
      color: disabled ? "var(--icom-grey-mid)" : "var(--text-primary)",
      cursor: disabled ? "not-allowed" : "pointer",
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "radio",
    name: name,
    value: value,
    checked: checked,
    disabled: disabled,
    onChange: e => onChange && onChange(value, e),
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      flex: "none",
      borderRadius: "var(--radius-dot)",
      border: "2px solid " + c,
      background: "var(--icom-white)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, checked && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: "var(--radius-dot)",
      background: c
    }
  })), label);
}
function RadioGroup({
  name,
  value,
  onChange,
  options = [],
  direction = "column",
  disabled = false,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    role: "radiogroup",
    style: {
      display: "flex",
      flexDirection: direction,
      gap: direction === "row" ? 24 : 12,
      ...style
    }
  }, options.map(o => {
    const opt = typeof o === "string" ? {
      value: o,
      label: o
    } : o;
    return /*#__PURE__*/React.createElement(Radio, {
      key: opt.value,
      name: name,
      value: opt.value,
      label: opt.label,
      checked: value === opt.value,
      onChange: onChange,
      disabled: disabled || opt.disabled
    });
  }));
}
Object.assign(__ds_scope, { Radio, RadioGroup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState,
  useId
} = React;
function Select({
  label,
  hint,
  error,
  options = [],
  placeholder,
  size = "md",
  disabled = false,
  id,
  style,
  ...rest
}) {
  const auto = useId();
  const fid = id || auto;
  const [focus, setFocus] = useState(false);
  const h = size === "lg" ? "var(--control-h-lg)" : size === "sm" ? "var(--control-h-sm)" : "var(--control-h-md)";
  const borderColor = error ? "var(--feedback-attention)" : focus ? "var(--icom-ultramarine)" : "var(--icom-grey-mid)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6,
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: "var(--text-primary)"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: h
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: fid,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      appearance: "none",
      WebkitAppearance: "none",
      width: "100%",
      height: "100%",
      padding: "0 40px 0 12px",
      border: "1px solid " + borderColor,
      boxShadow: focus || error ? "inset 0 0 0 1px " + borderColor : "none",
      borderRadius: 0,
      outline: "none",
      background: disabled ? "var(--icom-ultramarine-wash)" : "var(--icom-white)",
      fontFamily: "inherit",
      fontSize: size === "lg" ? 17 : 15,
      color: disabled ? "var(--icom-grey-mid)" : "var(--icom-black)",
      cursor: disabled ? "not-allowed" : "pointer"
    }
  }, rest), placeholder && /*#__PURE__*/React.createElement("option", {
    value: ""
  }, placeholder), options.map(o => {
    const opt = typeof o === "string" ? {
      value: o,
      label: o
    } : o;
    return /*#__PURE__*/React.createElement("option", {
      key: opt.value,
      value: opt.value
    }, opt.label);
  })), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 18,
    color: "var(--icom-ultramarine)",
    style: {
      position: "absolute",
      right: 12,
      top: "50%",
      marginTop: -9,
      pointerEvents: "none"
    }
  })), (error || hint) && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: error ? "var(--feedback-attention)" : "var(--text-secondary)",
      fontWeight: error ? 600 : 400
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
function Switch({
  label,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  style,
  ...rest
}) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked !== undefined ? checked : inner;
  const toggle = e => {
    if (disabled) return;
    if (checked === undefined) setInner(!on);
    onChange && onChange(!on, e);
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      fontFamily: "var(--font-sans)",
      fontSize: 15,
      color: disabled ? "var(--icom-grey-mid)" : "var(--text-primary)",
      cursor: disabled ? "not-allowed" : "pointer",
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    role: "switch",
    checked: on,
    onChange: toggle,
    disabled: disabled,
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      width: 40,
      height: 22,
      flex: "none",
      borderRadius: "var(--radius-dot)",
      background: disabled ? "var(--icom-grey-light)" : on ? "var(--icom-ultramarine)" : "var(--icom-grey-mid)",
      transition: "background var(--duration-base) var(--ease-standard)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: 3,
      left: on ? 21 : 3,
      width: 16,
      height: 16,
      borderRadius: "var(--radius-dot)",
      background: on && !disabled ? "var(--icom-orange)" : "var(--icom-white)",
      transition: "left var(--duration-base) var(--ease-standard), background var(--duration-base) var(--ease-standard)"
    }
  })), label);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
const {
  useState
} = React;
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  variant = "line",
  style
}) {
  const first = items.length ? typeof items[0] === "string" ? items[0] : items[0].id : undefined;
  const [inner, setInner] = useState(defaultValue !== undefined ? defaultValue : first);
  const [hover, setHover] = useState(null);
  const current = value !== undefined ? value : inner;
  const pick = id => {
    if (value === undefined) setInner(id);
    onChange && onChange(id);
  };
  const block = variant === "block";
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      display: "flex",
      gap: block ? 0 : 28,
      borderBottom: block ? "none" : "1px solid var(--border-subtle)",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, items.map(it => {
    const t = typeof it === "string" ? {
      id: it,
      label: it
    } : it;
    const on = t.id === current;
    const hov = hover === t.id;
    const s = block ? {
      padding: "0 20px",
      height: 40,
      background: on ? "var(--icom-ultramarine)" : hov ? "var(--icom-ultramarine-wash)" : "transparent",
      color: on ? "var(--icom-white)" : "var(--icom-ultramarine)",
      boxShadow: "inset 0 0 0 1px var(--icom-ultramarine)",
      marginLeft: -1
    } : {
      padding: "12px 0",
      color: on ? "var(--icom-ultramarine)" : hov ? "var(--icom-ultramarine)" : "var(--icom-grey-dark)",
      boxShadow: on ? "inset 0 -3px 0 var(--icom-orange)" : "none",
      marginBottom: -1
    };
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      role: "tab",
      "aria-selected": on,
      disabled: t.disabled,
      onClick: () => pick(t.id),
      onMouseEnter: () => setHover(t.id),
      onMouseLeave: () => setHover(null),
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        border: 0,
        background: "transparent",
        fontFamily: "inherit",
        fontSize: 15,
        fontWeight: on ? 800 : 600,
        cursor: t.disabled ? "not-allowed" : "pointer",
        opacity: t.disabled ? 0.4 : 1,
        transition: "color var(--duration-fast) var(--ease-standard), background var(--duration-fast) var(--ease-standard)",
        ...s
      }
    }, t.label, t.count !== undefined && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontWeight: 700,
        color: on && block ? "var(--icom-white)" : "var(--icom-orange)"
      }
    }, t.count));
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/overlays/Dialog.jsx
try { (() => {
const {
  useEffect
} = React;
function Dialog({
  open = true,
  title,
  children,
  actions,
  onClose,
  width = 520,
  inline = false,
  style
}) {
  useEffect(() => {
    if (!open || !onClose) return;
    const k = e => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, onClose]);
  if (!open) return null;
  const panel = /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    "aria-label": typeof title === "string" ? title : undefined,
    onClick: e => e.stopPropagation(),
    style: {
      position: "relative",
      width: "100%",
      maxWidth: width,
      background: "var(--icom-white)",
      boxShadow: "var(--shadow-overlay)",
      fontFamily: "var(--font-sans)",
      color: "var(--text-primary)",
      borderTop: "6px solid var(--icom-ultramarine)",
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: 16,
      padding: "28px 32px 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontSize: 26,
      fontWeight: 800,
      lineHeight: 1.1
    }
  }, title), onClose && /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "Close",
    onClick: onClose,
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 32,
      height: 32,
      margin: "-4px -8px 0 0",
      border: 0,
      padding: 0,
      background: "transparent",
      color: "var(--icom-ultramarine)",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 22
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "16px 32px 28px",
      fontSize: 16,
      lineHeight: 1.35
    }
  }, children), actions && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "flex-end",
      gap: 12,
      padding: "0 32px 28px"
    }
  }, actions));
  if (inline) return panel;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: "fixed",
      inset: 0,
      zIndex: 1000,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
      background: "var(--scrim)"
    }
  }, panel);
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlays/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/overlays/Toast.jsx
try { (() => {
const V = {
  brand: {
    bg: "var(--icom-ultramarine)",
    fg: "var(--icom-white)",
    accent: "var(--icom-orange)",
    icon: "info"
  },
  accent: {
    bg: "var(--icom-orange)",
    fg: "var(--icom-white)",
    accent: "var(--icom-ultramarine)",
    icon: "alert-circle"
  },
  dark: {
    bg: "var(--icom-black)",
    fg: "var(--icom-white)",
    accent: "var(--icom-orange)",
    icon: "check"
  },
  light: {
    bg: "var(--icom-white)",
    fg: "var(--icom-ultramarine)",
    accent: "var(--icom-orange)",
    icon: "info"
  }
};
function Toast({
  variant = "brand",
  title,
  children,
  icon,
  action,
  onClose,
  style
}) {
  const v = V[variant] || V.brand;
  return /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: 12,
      width: 380,
      maxWidth: "100%",
      padding: "14px 14px 14px 16px",
      background: v.bg,
      color: v.fg,
      fontFamily: "var(--font-sans)",
      boxShadow: "var(--shadow-float)",
      boxSizing: "border-box",
      border: variant === "light" ? "1px solid var(--border-subtle)" : "none",
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: 1,
      color: v.accent,
      display: "inline-flex"
    }
  }, icon !== undefined ? icon : /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: v.icon,
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      display: "flex",
      flexDirection: "column",
      gap: 2
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 800,
      lineHeight: 1.25
    }
  }, title), children && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      lineHeight: 1.3
    }
  }, children), action && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, action)), onClose && /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "Dismiss",
    onClick: onClose,
    style: {
      display: "inline-flex",
      border: 0,
      padding: 2,
      background: "transparent",
      color: "inherit",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 18
  })));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlays/Toast.jsx", error: String((e && e.message) || e) }); }

// components/overlays/Tooltip.jsx
try { (() => {
const {
  useState
} = React;
function Tooltip({
  content,
  placement = "top",
  children,
  style
}) {
  const [show, setShow] = useState(false);
  const pos = placement === "bottom" ? {
    top: "100%",
    marginTop: 8
  } : {
    bottom: "100%",
    marginBottom: 8
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      display: "inline-flex"
    },
    onMouseEnter: () => setShow(true),
    onMouseLeave: () => setShow(false),
    onFocus: () => setShow(true),
    onBlur: () => setShow(false)
  }, children, /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: "absolute",
      left: "50%",
      transform: "translateX(-50%)",
      ...pos,
      zIndex: 50,
      padding: "6px 10px",
      background: "var(--icom-ultramarine)",
      color: "var(--icom-white)",
      fontFamily: "var(--font-sans)",
      fontSize: 12,
      fontWeight: 600,
      lineHeight: 1.3,
      whiteSpace: "nowrap",
      pointerEvents: "none",
      opacity: show ? 1 : 0,
      transition: "opacity var(--duration-fast) var(--ease-standard)",
      ...style
    }
  }, content));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlays/Tooltip.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.RadioGroup = __ds_scope.RadioGroup;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

})();
