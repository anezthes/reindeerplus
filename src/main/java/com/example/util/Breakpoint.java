package com.example.util;

/**
 * The breakpoints of the responsive utility classes. Styles apply from the breakpoint's minimum width up.
 */
public enum Breakpoint {
    SMALL("sm"),
    MEDIUM("md"),
    LARGE("lg"),
    XLARGE("xl"),
    XXLARGE("2xl");

    private final String prefix;

    Breakpoint(String prefix) {
        this.prefix = prefix;
    }

    public String getPrefix() {
        return prefix;
    }

    /**
     * Returns the responsive variant of the given utility class, for example {@code md:flex-row}.
     */
    public String prefix(String className) {
        return prefix + ":" + className;
    }
}
