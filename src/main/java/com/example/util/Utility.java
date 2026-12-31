package com.example.util;

/**
 * The project's own utility classes, which complement the ones in {@code LumoUtility} and are grouped the same way.
 * A group with the same name as one of Lumo's, for example {@link Gap}, holds the classes Lumo's group lacks.
 * <p>
 * For the responsive variant of a class, for example {@code lg:overflow-hidden}, see {@link Breakpoint#prefix}.
 */
public final class Utility {

    private Utility() {
    }

    /**
     * Defined in accessibility.css.
     */
    public static final class Accessibility {

        public static final String NOT_SCREEN_READER_ONLY = "not-sr-only";

        private Accessibility() {
        }
    }

    /**
     * Defined in animation.css.
     */
    public static final class Animate {

        public static final String SPIN = "animate-spin";

        private Animate() {
        }
    }

    /**
     * Defined in background.css.
     */
    public static final class Background {

        private Background() {
        }

        public static final class Hover {

            public static final String CONTRAST_5 = "hover:bg-contrast-5";
            public static final String CONTRAST_10 = "hover:bg-contrast-10";

            private Hover() {
            }
        }
    }

    /**
     * Defined in border.css.
     */
    public static final class Border {

        public static final String WIDTH_2 = "border-2";

        private Border() {
        }
    }

    /**
     * Defined in border.css.
     */
    public static final class BorderColor {

        public static final String BASE = "border-base";

        private BorderColor() {
        }
    }

    /**
     * Defined in layout.css.
     */
    public static final class Display {

        public static final String CONTENTS = "contents";

        private Display() {
        }
    }

    /**
     * Defined in typography.css.
     */
    public static final class FontFamily {

        public static final String MONO = "font-mono";

        private FontFamily() {
        }
    }

    /**
     * Defined in spacing.css.
     */
    public static final class Gap {

        public static final String PX = "gap-px";

        private Gap() {
        }

        public static final class Column {

            public static final String PX = "gap-x-px";

            private Column() {
            }
        }

        public static final class Row {

            public static final String PX = "gap-y-px";

            private Row() {
            }
        }
    }

    /**
     * Defined in effects.css.
     */
    public static final class Opacity {

        public static final String NONE = "opacity-0";

        private Opacity() {
        }
    }

    /**
     * Defined in flexbox-grid.css.
     */
    public static final class Order {

        public static final String FIRST = "order-first";

        private Order() {
        }
    }

    /**
     * Defined in layout.css.
     */
    public static final class Overflow {

        public static final String VISIBLE = "overflow-visible";

        private Overflow() {
        }
    }

    /**
     * Defined in typography.css.
     */
    public static final class TextDecoration {

        private TextDecoration() {
        }

        public static final class Hover {

            public static final String NONE = "hover:no-underline";

            private Hover() {
            }
        }
    }
}
