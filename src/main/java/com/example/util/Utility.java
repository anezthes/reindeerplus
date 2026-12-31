package com.example.util;

/**
 * The project's own utility classes, which complement the ones in {@code LumoUtility}. Each constant is named after
 * its class, and the groups follow the stylesheets that define them.
 * <p>
 * For the responsive variant of a class, for example {@code lg:overflow-hidden}, see {@link Breakpoint#prefix}.
 */
public final class Utility {

    // accessibility.css
    public static final String NOT_SR_ONLY = "not-sr-only";

    // animation.css
    public static final String ANIMATE_SPIN = "animate-spin";

    // background.css
    public static final String HOVER_BG_CONTRAST_5 = "hover:bg-contrast-5";
    public static final String HOVER_BG_CONTRAST_10 = "hover:bg-contrast-10";

    // border.css
    public static final String BORDER_2 = "border-2";
    public static final String BORDER_BASE = "border-base";

    // effects.css
    public static final String OPACITY_0 = "opacity-0";

    // flexbox-grid.css
    public static final String ORDER_FIRST = "order-first";

    // layout.css
    public static final String CONTENTS = "contents";
    public static final String OVERFLOW_VISIBLE = "overflow-visible";

    // spacing.css
    public static final String GAP_PX = "gap-px";
    public static final String GAP_X_PX = "gap-x-px";
    public static final String GAP_Y_PX = "gap-y-px";

    // typography.css
    public static final String FONT_MONO = "font-mono";
    public static final String HOVER_NO_UNDERLINE = "hover:no-underline";

    private Utility() {
    }
}
