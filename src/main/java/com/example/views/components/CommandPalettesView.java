package com.example.views.components;

import com.example.components.EmptyState;
import com.example.components.Item;
import com.example.components.Layout;
import com.example.components.MaterialSymbol;
import com.example.components.Span;
import com.example.theme.ItemTheme;
import com.example.views.MainLayout;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.Unit;
import com.vaadin.flow.component.avatar.Avatar;
import com.vaadin.flow.component.avatar.AvatarVariant;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.listbox.ListBox;
import com.vaadin.flow.component.orderedlayout.Scroller;
import com.vaadin.flow.component.popover.Popover;
import com.vaadin.flow.component.popover.PopoverPosition;
import com.vaadin.flow.component.popover.PopoverVariant;
import com.vaadin.flow.component.textfield.TextField;
import com.vaadin.flow.data.renderer.ComponentRenderer;
import com.vaadin.flow.data.value.ValueChangeMode;
import com.vaadin.flow.function.SerializableFunction;
import com.vaadin.flow.router.PageTitle;
import com.vaadin.flow.router.Route;
import com.vaadin.flow.theme.lumo.LumoUtility.AlignItems;
import com.vaadin.flow.theme.lumo.LumoUtility.Background;
import com.vaadin.flow.theme.lumo.LumoUtility.Border;
import com.vaadin.flow.theme.lumo.LumoUtility.BorderColor;
import com.vaadin.flow.theme.lumo.LumoUtility.BorderRadius;
import com.vaadin.flow.theme.lumo.LumoUtility.BoxSizing;
import com.vaadin.flow.theme.lumo.LumoUtility.Divide;
import com.vaadin.flow.theme.lumo.LumoUtility.Flex;
import com.vaadin.flow.theme.lumo.LumoUtility.FontSize;
import com.vaadin.flow.theme.lumo.LumoUtility.FontWeight;
import com.vaadin.flow.theme.lumo.LumoUtility.Height;
import com.vaadin.flow.theme.lumo.LumoUtility.IconSize;
import com.vaadin.flow.theme.lumo.LumoUtility.LineHeight;
import com.vaadin.flow.theme.lumo.LumoUtility.Margin;
import com.vaadin.flow.theme.lumo.LumoUtility.MinWidth;
import com.vaadin.flow.theme.lumo.LumoUtility.Overflow;
import com.vaadin.flow.theme.lumo.LumoUtility.Padding;
import com.vaadin.flow.theme.lumo.LumoUtility.TextColor;
import com.vaadin.flow.theme.lumo.LumoUtility.TextOverflow;
import com.vaadin.flow.theme.lumo.LumoUtility.Whitespace;
import com.vaadin.flow.theme.lumo.LumoUtility.Width;

import java.util.List;
import java.util.Optional;

@PageTitle("Command palettes")
@Route(value = "command-palettes", layout = MainLayout.class)
public class CommandPalettesView extends ComponentView {

    private record Command(String label, MaterialSymbol symbol, String shortcut) {
    }

    private record Block(String label, String description, MaterialSymbol symbol, String background, String color) {
    }

    private static final List<Command> NAVIGATION = List.of(
            new Command("Dashboard", MaterialSymbol.DASHBOARD, "⌘1"),
            new Command("Clients", MaterialSymbol.GROUP, "⌘2"),
            new Command("Tasks", MaterialSymbol.CHECKLIST, "⌘3")
    );

    private static final List<Command> ACTIONS = List.of(
            new Command("New document", MaterialSymbol.NOTE_ADD, "⌘N"),
            new Command("Request review", MaterialSymbol.RATE_REVIEW, "⌘R"),
            new Command("Upload attachment", MaterialSymbol.UPLOAD_FILE, "⌘U"),
            new Command("Delete page", MaterialSymbol.DELETE, "⌫")
    );

    private static final List<Command> ACCOUNT = List.of(
            new Command("Your profile", MaterialSymbol.PERSON, "⌘P"),
            new Command("Workspace settings", MaterialSymbol.SETTINGS, "⌘,"),
            new Command("Notifications", MaterialSymbol.NOTIFICATIONS, ""),
            new Command("Sign out", MaterialSymbol.LOGOUT, "")
    );

    private static final List<Block> BLOCKS = List.of(
            new Block("Heading", "Add a heading", MaterialSymbol.TITLE, Background.PRIMARY_10, TextColor.PRIMARY),
            new Block("Callout", "Add a callout", MaterialSymbol.CAMPAIGN, Background.WARNING_10, TextColor.WARNING),
            new Block("Code block", "Paste code with syntax highlighting", MaterialSymbol.CODE, Background.ERROR_10,
                    TextColor.ERROR),
            new Block("Data table", "Add a table", MaterialSymbol.TABLE, Background.PRIMARY_10, TextColor.PRIMARY),
            new Block("Screenshot", "Add an image", MaterialSymbol.IMAGE, Background.SUCCESS_10, TextColor.SUCCESS),
            new Block("Embed", "Add an embed", MaterialSymbol.LINK, Background.ERROR_10, TextColor.ERROR)
    );

    private static final List<String> PEOPLE = List.of(
            "Nadia Rahman", "Tomas Virtanen", "Priya Nair", "Marcus Bell", "Sofia Moreau", "Ingrid Larsen",
            "Daniel Okafor"
    );

    private static final List<String> DOCUMENTS = List.of(
            "Design system / Component catalog",
            "Design system / Accessibility checklist",
            "Design system / Theming and styling",
            "Platform docs / Installation and setup",
            "Platform docs / Deploying to production",
            "Platform docs / Troubleshooting",
            "Internal / Release checklist"
    );

    public CommandPalettesView() {
        addClassNames(AlignItems.START);

        addH2("Groups");
        add(createButton(createGroupsPalette()));

        addH2("Detailed items");
        add(createButton(createDetailedItemsPalette()));

        addH2("Search modifiers", "Narrow the results by starting the search with a modifier.");
        add(createButton(createModifiersPalette()));
    }

    private Button createButton(Popover palette) {
        Button button = new Button("Open command palette");
        palette.setTarget(button);
        return button;
    }

    /* Groups */

    private Popover createGroupsPalette() {
        TextField search = createSearchField("Search or run a command…");
        Layout results = createResults();
        results.addClassNames(Divide.Y);

        Popover palette = createPalette(search, results);
        search.addValueChangeListener(e -> updateGroups(palette, results, e.getValue().trim()));
        updateGroups(palette, results, "");
        return palette;
    }

    private void updateGroups(Popover palette, Layout results, String filter) {
        results.removeAll();
        createGroup(palette, "Navigate", NAVIGATION, Command::label, this::renderCommand, filter)
                .ifPresent(results::add);
        createGroup(palette, "Actions", ACTIONS, Command::label, this::renderCommand, filter)
                .ifPresent(results::add);
        createGroup(palette, "Account", ACCOUNT, Command::label, this::renderCommand, filter)
                .ifPresent(results::add);
        addNoResultsIfEmpty(results);
    }

    private Component renderCommand(Command command) {
        Item item = new Item(command.label(), command.symbol(), IconSize.SMALL, TextColor.SECONDARY);
        item.add(new Span(command.shortcut(), FontSize.SMALL, Margin.Start.AUTO, TextColor.SECONDARY));
        return item;
    }

    /* Detailed items */

    private Popover createDetailedItemsPalette() {
        TextField search = createSearchField("Search blocks…");
        Layout results = createResults();

        Popover palette = createPalette(search, results);
        search.addValueChangeListener(e -> updateBlocks(palette, results, e.getValue().trim()));
        updateBlocks(palette, results, "");
        return palette;
    }

    private void updateBlocks(Popover palette, Layout results, String filter) {
        results.removeAll();
        List<Block> blocks = filter(BLOCKS, Block::label, filter);
        if (!blocks.isEmpty()) {
            ListBox<Block> listBox = createListBox(palette, blocks, this::renderBlock);
            listBox.addClassNames(Padding.Bottom.SMALL, Padding.Horizontal.SMALL);
            listBox.setAriaLabel("Blocks");
            results.add(listBox);
        }
        addNoResultsIfEmpty(results);
    }

    private Component renderBlock(Block block) {
        Layout tile = new Layout(block.symbol().create(IconSize.SMALL));
        tile.addClassNames(block.background(), block.color(), BorderRadius.MEDIUM, Flex.SHRINK_NONE, Height.MEDIUM,
                Width.MEDIUM);
        tile.setAlignItems(Layout.AlignItems.CENTER);
        tile.setJustifyContent(Layout.JustifyContent.CENTER);

        Layout text = new Layout(
                new Span(block.label(), FontWeight.MEDIUM),
                new Span(block.description(), FontSize.SMALL, Overflow.HIDDEN, TextColor.SECONDARY,
                        TextOverflow.ELLIPSIS, Whitespace.NOWRAP)
        );
        text.addClassNames(LineHeight.XSMALL, MinWidth.NONE);
        text.setFlexDirection(Layout.FlexDirection.COLUMN);

        Layout layout = new Layout(tile, text);
        layout.setAlignItems(Layout.AlignItems.CENTER);
        layout.setGap(Layout.Gap.MEDIUM);
        return layout;
    }

    /* Search modifiers */

    private Popover createModifiersPalette() {
        TextField search = createSearchField("Search the workspace…");
        Layout results = createResults();

        Span documentsKey = createKey("#");
        Span peopleKey = createKey(">");
        Span helpKey = createKey("?");

        Layout footer = new Layout(new Span("Type"), documentsKey, new Span("for documents,"), peopleKey,
                new Span("for people or"), helpKey, new Span("for help"));
        footer.addClassNames(Border.TOP, FontSize.SMALL, Padding.SMALL, TextColor.SECONDARY);
        footer.setAlignItems(Layout.AlignItems.CENTER);
        footer.setFlexWrap(Layout.FlexWrap.WRAP);
        footer.setGap(Layout.Gap.XSMALL);

        Popover palette = createPalette(search, results, footer);
        search.addValueChangeListener(e -> {
            String value = e.getValue().trim();
            boolean documents = value.startsWith("#");
            boolean people = value.startsWith(">");
            boolean help = value.startsWith("?");
            setKeyActive(documentsKey, documents);
            setKeyActive(peopleKey, people);
            setKeyActive(helpKey, help);

            results.removeAll();
            if (help) {
                EmptyState emptyState = new EmptyState("How search works",
                        "Search documents and teammates across the workspace. Start with a modifier to narrow the results.");
                emptyState.setIcon(MaterialSymbol.SUPPORT);
                results.add(emptyState);
            } else if (!value.isEmpty()) {
                String filter = documents || people ? value.substring(1).trim() : value;
                if (!documents) {
                    createGroup(palette, "People", PEOPLE, name -> name, this::renderPerson, filter)
                            .ifPresent(results::add);
                }
                if (!people) {
                    createGroup(palette, "Documents", DOCUMENTS, title -> title, this::renderDocument, filter)
                            .ifPresent(results::add);
                }
                addNoResultsIfEmpty(results);
            }
        });
        return palette;
    }

    private Component renderPerson(String name) {
        Avatar avatar = new Avatar(name);
        avatar.addThemeVariants(AvatarVariant.LUMO_XSMALL);
        avatar.getElement().setAttribute("aria-hidden", "true");

        Layout layout = new Layout(avatar, new Span(name));
        layout.setAlignItems(Layout.AlignItems.CENTER);
        layout.setGap(Layout.Gap.SMALL);
        return layout;
    }

    private Component renderDocument(String title) {
        return new Item(title, MaterialSymbol.DESCRIPTION, IconSize.SMALL, TextColor.SECONDARY);
    }

    private Span createKey(String key) {
        return new Span(key, Background.CONTRAST_5, Border.ALL, BorderRadius.SMALL, FontWeight.MEDIUM,
                LineHeight.XSMALL, Padding.Horizontal.XSMALL, TextColor.BODY);
    }

    private void setKeyActive(Span key, boolean active) {
        key.setClassName(BorderColor.PRIMARY, active);
        key.setClassName(TextColor.PRIMARY, active);
        key.setClassName(TextColor.BODY, !active);
    }

    /* Shared */

    private TextField createSearchField(String placeholder) {
        TextField search = new TextField();
        search.addClassNames(BoxSizing.BORDER, Padding.SMALL);
        search.setAriaLabel("Search");
        search.setPlaceholder(placeholder);
        search.setPrefixComponent(MaterialSymbol.SEARCH.create());
        search.setValueChangeMode(ValueChangeMode.EAGER);
        search.setWidthFull();
        return search;
    }

    private Layout createResults() {
        Layout results = new Layout();
        results.setFlexDirection(Layout.FlexDirection.COLUMN);
        return results;
    }

    private Popover createPalette(TextField search, Layout results, Component... footer) {
        Scroller scroller = new Scroller(results);
        scroller.setMaxHeight(24, Unit.REM);

        Popover palette = new Popover(search, scroller);
        palette.add(footer);
        palette.addThemeVariants(PopoverVariant.LUMO_NO_PADDING);
        palette.setAriaLabel("Command palette");
        palette.setPosition(PopoverPosition.BOTTOM_START);
        palette.setWidth("24rem");
        palette.addOpenedChangeListener(e -> {
            if (e.isOpened()) {
                search.focus();
            } else {
                search.clear();
            }
        });
        return palette;
    }

    /**
     * Creates a labelled list of the items that match the filter, or nothing if there are none.
     */
    private <T> Optional<Component> createGroup(Popover palette, String label, List<T> items,
                                                SerializableFunction<T, String> itemLabel,
                                                SerializableFunction<T, Component> renderer, String filter) {
        List<T> matches = filter(items, itemLabel, filter);
        if (matches.isEmpty()) {
            return Optional.empty();
        }

        Span heading = new Span(label, FontSize.SMALL, FontWeight.SEMIBOLD, Padding.Horizontal.SMALL);
        heading.setId(label.toLowerCase() + "-commands");

        ListBox<T> listBox = createListBox(palette, matches, renderer);
        listBox.setAriaLabelledBy(heading.getId().orElseThrow());

        Layout group = new Layout(heading, listBox);
        group.addClassNames(Padding.SMALL);
        group.setFlexDirection(Layout.FlexDirection.COLUMN);
        group.setGap(Layout.Gap.XSMALL);
        return Optional.of(group);
    }

    private <T> ListBox<T> createListBox(Popover palette, List<T> items, SerializableFunction<T, Component> renderer) {
        ListBox<T> listBox = new ListBox<>();
        listBox.getElement().getThemeList().add(ItemTheme.NO_CHECKMARK);
        listBox.setItems(items);
        listBox.setRenderer(new ComponentRenderer<>(renderer));
        listBox.addValueChangeListener(e -> {
            if (e.getValue() != null) {
                palette.close();
                listBox.clear();
            }
        });
        return listBox;
    }

    private <T> List<T> filter(List<T> items, SerializableFunction<T, String> itemLabel, String filter) {
        return items.stream()
                .filter(item -> itemLabel.apply(item).toLowerCase().contains(filter.toLowerCase()))
                .toList();
    }

    private void addNoResultsIfEmpty(Layout results) {
        if (results.getComponentCount() == 0) {
            results.add(new Span("No results", FontSize.SMALL, Padding.LARGE, TextColor.SECONDARY));
        }
    }
}
