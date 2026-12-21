/**
 * Pulse Editor - Lightweight, Dependency-Free AI-Powered Rich Text & Code Editor
 * https://github.com/webdotpulse/Pulse-editor
 *
 * @version 2.1.0
 * @license MIT
 */

(function (global, factory) {
    if (typeof exports === 'object' && typeof module !== 'undefined') {
        module.exports = factory();
    } else if (typeof define === 'function' && define.amd) {
        define(factory);
    } else {
        const exported = factory();
        global.initializePulseEditor = exported.initializePulseEditor;
        global.PulseEditor = exported.PulseEditor;
    }
}(typeof globalThis !== 'undefined' ? globalThis : typeof self !== 'undefined' ? self : this, function () {
    'use strict';

    let instanceCounter = 0;

    // ---------------------------------------------------------
    // LOCALIZATION (i18n)
    // ---------------------------------------------------------
    const LOCALES = {
        en: {
            ai: 'AI',
            aiAskTitle: 'Ask AI Assistant',
            aiAskPlaceholder: 'e.g. Make the text persuasive and concise...',
            aiAskHintSelected: 'Rewrites the selected text.',
            aiAskHintCursor: 'Generates new text at cursor position.',
            aiGrammar: 'Grammar & Spelling',
            aiGrammarTitle: 'Fix grammar and spelling',
            aiExpand: 'Expand Text',
            aiExpandTitle: 'Expand short text into a full paragraph',
            aiTone: 'Change Tone...',
            aiToneTitle: 'Adjust writing style or tone',
            aiSummarize: 'Summarize',
            aiSummarizeTitle: 'Summarize selected text or document',
            aiTranslate: 'Translate...',
            aiTranslateTitle: 'Translate to another language',
            aiSeo: 'SEO Suggestions',
            aiSeoTitle: 'Optimize content for search engines',
            aiTags: 'Tags & Categories',
            aiTagsTitle: 'Generate tags and categories',
            aiSelectionRequired: 'Selection Required',
            aiGrammarNeedSel: 'Please select text first to check spelling and grammar.',
            aiExpandNeedSel: 'Please select a sentence or idea to expand.',
            aiToneNeedSel: 'Please select text first to change its tone.',
            aiTranslateNeedSel: 'Please select text first to translate.',
            aiToneDialogTitle: 'Choose Writing Style / Tone',
            aiTranslateDialogTitle: 'Translate To Language',
            aiSeoDialogTitle: 'SEO Analysis & Suggestions',
            aiErrorTitle: 'AI Assistant Error',
            aiKeyRequiredTitle: 'Gemini API Key Required',
            aiKeyPlaceholder: 'Paste your Google Gemini API key...',
            aiKeyHint: 'No API key found. Enter a valid Google Gemini API key to use AI features.',
            aiNoKeyError: 'No Gemini API key configured.',
            aiApiErrorPrefix: 'Gemini API error',
            aiFailedPrefix: 'AI generation failed',
            tones: [
                { value: 'Professional & Business', label: 'Professional & Business' },
                { value: 'Casual & Friendly', label: 'Casual & Friendly' },
                { value: 'Persuasive & Compelling (Sales/Marketing)', label: 'Persuasive & Compelling' },
                { value: 'Academic & Formal', label: 'Academic & Formal' },
                { value: 'Concise & To-the-point', label: 'Concise & Direct' },
                { value: 'Creative & Inspiring', label: 'Creative & Inspiring' }
            ],
            languages: ['English', 'Dutch', 'German', 'French', 'Spanish', 'Italian', 'Portuguese', 'Chinese', 'Japanese', 'Arabic'],
            bold: 'Bold (Ctrl+B)',
            italic: 'Italic (Ctrl+I)',
            underline: 'Underline (Ctrl+U)',
            strike: 'Strikethrough',
            h1: 'Heading 1 (Ctrl+Alt+1)',
            h2: 'Heading 2 (Ctrl+Alt+2)',
            h3: 'Heading 3 (Ctrl+Alt+3)',
            p: 'Paragraph (Ctrl+Alt+0)',
            quote: 'Blockquote',
            ul: 'Bulleted List (Ctrl+Shift+8)',
            ol: 'Numbered List (Ctrl+Shift+7)',
            outdent: 'Indent Less (Ctrl+[)',
            indent: 'Indent More (Ctrl+])',
            alignLeft: 'Align Left',
            alignCenter: 'Align Center',
            alignRight: 'Align Right',
            link: 'Insert Link (Ctrl+K)',
            unlink: 'Remove Link',
            image: 'Insert Image',
            tableInsert: 'Insert Table',
            tableInsert3x3: 'Insert Table (3x3)',
            tableRowAbove: 'Insert Row Above',
            tableRowBelow: 'Insert Row Below',
            tableColLeft: 'Insert Column Left',
            tableColRight: 'Insert Column Right',
            tableDeleteRow: 'Delete Row',
            tableDeleteCol: 'Delete Column',
            tableDelete: 'Delete Table',
            tableActionTitle: 'Table Action',
            tableNeedCell: 'Place your cursor inside a table cell to perform this action.',
            tableHead1: 'Header 1',
            tableHead2: 'Header 2',
            tableHead3: 'Header 3',
            codeBlock: 'Insert Code Block',
            codeBlockLangTitle: 'Programming Language for Code Block',
            codeBlockInputTitle: 'Insert Code',
            codeBlockPlaceholder: '// Paste your code here...',
            foreColor: 'Text Color',
            foreColorCustom: 'Custom',
            foreColorReset: 'Default',
            hr: 'Horizontal Rule',
            removeFormat: 'Clear Formatting',
            undo: 'Undo (Ctrl+Z)',
            redo: 'Redo (Ctrl+Y)',
            markdownMenu: 'Markdown Import / Export',
            markdownImport: 'Import Markdown',
            markdownImportTitle: 'Import Markdown',
            markdownImportPlaceholder: '# Heading\n\nPaste your Markdown here...',
            markdownExport: 'Export Markdown',
            markdownExportTitle: 'Export Markdown',
            markdownExportHint: 'Copy the Markdown below.',
            search: 'Search & Replace (Ctrl+F)',
            searchPlaceholder: 'Search...',
            replacePlaceholder: 'Replace with...',
            searchPrev: 'Previous match',
            searchNext: 'Next match',
            close: 'Close',
            replace: 'Replace',
            replaceAll: 'All',
            themeToggle: 'Toggle Theme (Light/Dark)',
            shortcuts: 'Keyboard Shortcuts (Ctrl+/)',
            shortcutsTitle: 'Pulse Editor - Keyboard Shortcuts',
            fullscreenEnter: 'Fullscreen',
            fullscreenExit: 'Exit Fullscreen',
            sourceView: 'View HTML Source',
            linkDialogTitle: 'Insert Link',
            imageDialogTitle: 'Insert Image',
            imagePlaceholder: 'Enter image URL (https://...)',
            imageUploadLabel: 'Upload Image File',
            imageOrUrl: 'Or paste an image URL',
            imageUploadError: 'Image upload failed',
            invalidUrlTitle: 'Invalid URL',
            invalidUrlMessage: 'Only safe http(s), mailto, relative, or image URLs are allowed.',
            imgInline: 'Inline',
            imgLeft: 'Left',
            imgCenter: 'Center',
            imgRight: 'Right',
            imgDelete: 'Delete',
            cancel: 'Cancel',
            submit: 'Submit',
            select: 'Select',
            ok: 'OK',
            wordSingular: 'word',
            wordPlural: 'words',
            charSingular: 'char',
            charPlural: 'chars',
            readingTime: 'min read',
            richTextBadge: 'Rich Text',
            sourceBadge: 'HTML',
            toolbarAria: 'Editor formatting toolbar',
            floatingToolbarAria: 'Text selection toolbar',
            imageToolbarAria: 'Image formatting controls',
            editorAria: 'Rich text editor',
            dropdownToggleAria: 'Open menu',
            shortcutItems: [
                { key: 'Ctrl + B', desc: 'Bold' },
                { key: 'Ctrl + I', desc: 'Italic' },
                { key: 'Ctrl + U', desc: 'Underline' },
                { key: 'Ctrl + K', desc: 'Insert Link' },
                { key: 'Ctrl + F', desc: 'Search & Replace' },
                { key: 'Ctrl + H', desc: 'Replace' },
                { key: 'Ctrl + Z', desc: 'Undo' },
                { key: 'Ctrl + Y', desc: 'Redo' },
                { key: 'Ctrl + Alt + 1', desc: 'Heading 1 (H1)' },
                { key: 'Ctrl + Alt + 2', desc: 'Heading 2 (H2)' },
                { key: 'Ctrl + Alt + 3', desc: 'Heading 3 (H3)' },
                { key: 'Ctrl + Alt + 0', desc: 'Paragraph (Normal)' },
                { key: 'Ctrl + Shift + 8', desc: 'Bulleted List' },
                { key: 'Ctrl + Shift + 7', desc: 'Numbered List' },
                { key: 'Ctrl + ] / Tab', desc: 'Indent More' },
                { key: 'Ctrl + [ / Shift + Tab', desc: 'Indent Less' },
                { key: 'Ctrl + /', desc: 'Shortcuts Cheatsheet' },
                { key: 'Esc', desc: 'Close Search / Exit Fullscreen' }
            ]
        },
        nl: {
            ai: 'AI',
            aiAskTitle: 'Vraag AI Assistent',
            aiAskPlaceholder: 'bijv. Maak de tekst wervend en bondig...',
            aiAskHintSelected: 'Bewerkt de geselecteerde tekst.',
            aiAskHintCursor: 'Genereert nieuwe tekst op cursorpositie.',
            aiGrammar: 'Grammatica & Spelling',
            aiGrammarTitle: 'Verbeter grammatica en spelling',
            aiExpand: 'Tekst Uitbreiden',
            aiExpandTitle: 'Breid korte tekst uit naar een alinea',
            aiTone: 'Toon Wijzigen...',
            aiToneTitle: 'Pas schrijfstijl of toon aan',
            aiSummarize: 'Samenvatten',
            aiSummarizeTitle: 'Vat geselecteerde tekst samen',
            aiTranslate: 'Vertalen...',
            aiTranslateTitle: 'Vertaal naar een andere taal',
            aiSeo: 'SEO Suggesties',
            aiSeoTitle: 'Optimaliseer voor zoekmachines',
            aiTags: 'Tags & Categorieën',
            aiTagsTitle: 'Genereer tags en categorieën',
            aiSelectionRequired: 'Selectie Vereist',
            aiGrammarNeedSel: 'Selecteer eerst tekst om spelling en grammatica te corrigeren.',
            aiExpandNeedSel: 'Selecteer een zin of gedachte om uit te breiden.',
            aiToneNeedSel: 'Selecteer eerst tekst om de schrijfstijl/toon aan te passen.',
            aiTranslateNeedSel: 'Selecteer eerst tekst om te vertalen.',
            aiToneDialogTitle: 'Schrijfstijl / Toon Kiezen',
            aiTranslateDialogTitle: 'Vertalen Naar Taal',
            aiSeoDialogTitle: 'SEO Analyse & Suggesties',
            aiErrorTitle: 'AI Assistent Fout',
            aiKeyRequiredTitle: 'Gemini API Key Vereist',
            aiKeyPlaceholder: 'Plak hier uw Google Gemini API key...',
            aiKeyHint: 'Geen API-sleutel gevonden. Voer een geldige Google Gemini API-sleutel in om AI-functies te gebruiken.',
            aiNoKeyError: 'Geen Gemini API Key geconfigureerd.',
            aiApiErrorPrefix: 'Gemini API fout',
            aiFailedPrefix: 'AI genereren mislukt',
            tones: [
                { value: 'Professioneel & Zakelijk', label: 'Professioneel & Zakelijk' },
                { value: 'Informeel & Vriendelijk', label: 'Informeel & Vriendelijk' },
                { value: 'Overtuigend & Wervend (Sales/Marketing)', label: 'Overtuigend & Wervend' },
                { value: 'Academisch & Formeel', label: 'Academisch & Formeel' },
                { value: 'Beknopt & To-the-point', label: 'Beknopt & Krachtig' },
                { value: 'Creatief & Inspirerend', label: 'Creatief & Inspirerend' }
            ],
            languages: ['Engels', 'Nederlands', 'Duits', 'Frans', 'Spaans', 'Italiaans', 'Portugees', 'Chinees', 'Japans', 'Arabisch'],
            bold: 'Vet (Ctrl+B)',
            italic: 'Cursief (Ctrl+I)',
            underline: 'Onderstreept (Ctrl+U)',
            strike: 'Doorhalen',
            h1: 'Kop 1 (Ctrl+Alt+1)',
            h2: 'Kop 2 (Ctrl+Alt+2)',
            h3: 'Kop 3 (Ctrl+Alt+3)',
            p: 'Paragraaf (Ctrl+Alt+0)',
            quote: 'Citaat (Blockquote)',
            ul: 'Opsommingslijst (Ctrl+Shift+8)',
            ol: 'Genummerde lijst (Ctrl+Shift+7)',
            outdent: 'Inspringing verkleinen (Ctrl+[)',
            indent: 'Inspringing vergroten (Ctrl+])',
            alignLeft: 'Links uitlijnen',
            alignCenter: 'Centreren',
            alignRight: 'Rechts uitlijnen',
            link: 'Link invoegen (Ctrl+K)',
            unlink: 'Link verwijderen',
            image: 'Afbeelding invoegen',
            tableInsert: 'Tabel Invoegen',
            tableInsert3x3: 'Tabel Invoegen (3x3)',
            tableRowAbove: 'Rij Boven Invoegen',
            tableRowBelow: 'Rij Onder Invoegen',
            tableColLeft: 'Kolom Links Invoegen',
            tableColRight: 'Kolom Rechts Invoegen',
            tableDeleteRow: 'Rij Verwijderen',
            tableDeleteCol: 'Kolom Verwijderen',
            tableDelete: 'Tabel Verwijderen',
            tableActionTitle: 'Tabel Actie',
            tableNeedCell: 'Plaats uw cursor in een tabelcel om deze actie uit te voeren.',
            tableHead1: 'Kop 1',
            tableHead2: 'Kop 2',
            tableHead3: 'Kop 3',
            codeBlock: 'Codeblok Invoegen',
            codeBlockLangTitle: 'Programmeertaal voor Codeblok',
            codeBlockInputTitle: 'Code Invoegen',
            codeBlockPlaceholder: '// Plak hier uw code...',
            foreColor: 'Tekstkleur',
            foreColorCustom: 'Aangepast',
            foreColorReset: 'Standaard',
            hr: 'Horizontale lijn',
            removeFormat: 'Opmaak wissen',
            undo: 'Ongedaan maken (Ctrl+Z)',
            redo: 'Opnieuw uitvoeren (Ctrl+Y)',
            markdownMenu: 'Markdown Import / Export',
            markdownImport: 'Importeer Markdown',
            markdownImportTitle: 'Importeer Markdown',
            markdownImportPlaceholder: '# Koptekst\n\nPlak hier uw Markdown...',
            markdownExport: 'Exporteer Markdown',
            markdownExportTitle: 'Exporteer Markdown',
            markdownExportHint: 'Kopieer de onderstaande Markdown.',
            search: 'Zoeken & Vervangen (Ctrl+F)',
            searchPlaceholder: 'Zoeken...',
            replacePlaceholder: 'Vervangen door...',
            searchPrev: 'Vorige match',
            searchNext: 'Volgende match',
            close: 'Sluiten',
            replace: 'Vervang',
            replaceAll: 'Alles',
            themeToggle: 'Thema Wisselen (Licht/Donker)',
            shortcuts: 'Sneltoetsen (Ctrl+/)',
            shortcutsTitle: 'Pulse Editor - Sneltoetsen',
            fullscreenEnter: 'Volledig Scherm',
            fullscreenExit: 'Sluiten Volledig Scherm',
            sourceView: 'HTML Broncode bekijken',
            linkDialogTitle: 'Link Invoegen',
            imageDialogTitle: 'Afbeelding Invoegen',
            imagePlaceholder: 'Voer afbeeldings-URL in (https://...)',
            imageUploadLabel: 'Afbeelding uploaden',
            imageOrUrl: 'Of plak een afbeeldings-URL',
            imageUploadError: 'Afbeelding uploaden mislukt',
            invalidUrlTitle: 'Ongeldige URL',
            invalidUrlMessage: 'Alleen veilige http(s)-, mailto-, relatieve of afbeeldings-URL\'s zijn toegestaan.',
            imgInline: 'Inline',
            imgLeft: 'Links',
            imgCenter: 'Midden',
            imgRight: 'Rechts',
            imgDelete: 'Verwijder',
            cancel: 'Annuleren',
            submit: 'Verzenden',
            select: 'Selecteren',
            ok: 'OK',
            wordSingular: 'woord',
            wordPlural: 'woorden',
            charSingular: 'teken',
            charPlural: 'tekens',
            readingTime: 'min leestijd',
            richTextBadge: 'Rich Text',
            sourceBadge: 'HTML',
            toolbarAria: 'Opmaakwerkbalk',
            floatingToolbarAria: 'Tekstselectie werkbalk',
            imageToolbarAria: 'Afbeeldingsopties',
            editorAria: 'Teksteditor',
            dropdownToggleAria: 'Menu openen',
            shortcutItems: [
                { key: 'Ctrl + B', desc: 'Vetgedrukt (Bold)' },
                { key: 'Ctrl + I', desc: 'Cursief (Italic)' },
                { key: 'Ctrl + U', desc: 'Onderstreept (Underline)' },
                { key: 'Ctrl + K', desc: 'Link invoegen' },
                { key: 'Ctrl + F', desc: 'Zoeken & Vervangen' },
                { key: 'Ctrl + H', desc: 'Vervangen' },
                { key: 'Ctrl + Z', desc: 'Ongedaan maken (Undo)' },
                { key: 'Ctrl + Y', desc: 'Opnieuw uitvoeren (Redo)' },
                { key: 'Ctrl + Alt + 1', desc: 'Koptekst 1 (H1)' },
                { key: 'Ctrl + Alt + 2', desc: 'Koptekst 2 (H2)' },
                { key: 'Ctrl + Alt + 3', desc: 'Koptekst 3 (H3)' },
                { key: 'Ctrl + Alt + 0', desc: 'Paragraaf (Normal)' },
                { key: 'Ctrl + Shift + 8', desc: 'Opsommingslijst' },
                { key: 'Ctrl + Shift + 7', desc: 'Genummerde lijst' },
                { key: 'Ctrl + ] / Tab', desc: 'Inspringing vergroten' },
                { key: 'Ctrl + [ / Shift + Tab', desc: 'Inspringing verkleinen' },
                { key: 'Ctrl + /', desc: 'Sneltoetsen overzicht' },
                { key: 'Esc', desc: 'Zoekpaneel / Volledig scherm sluiten' }
            ]
        },
        fr: {
            ai: 'IA',
            aiAskTitle: 'Demander à l\'assistant IA',
            aiAskPlaceholder: 'ex. Rendez le texte plus clair et concis...',
            aiAskHintSelected: 'Réécrit le texte sélectionné.',
            aiAskHintCursor: 'Génère un nouveau texte à la position du curseur.',
            aiGrammar: 'Grammaire et orthographe',
            aiGrammarTitle: 'Corriger la grammaire et l\'orthographe',
            aiExpand: 'Développer le texte',
            aiExpandTitle: 'Développer un texte court en paragraphe complet',
            aiTone: 'Changer le ton...',
            aiToneTitle: 'Adapter le style ou le ton de rédaction',
            aiSummarize: 'Résumer',
            aiSummarizeTitle: 'Résumer le texte sélectionné ou le document',
            aiTranslate: 'Traduire...',
            aiTranslateTitle: 'Traduire dans une autre langue',
            aiSeo: 'Suggestions SEO',
            aiSeoTitle: 'Optimiser le contenu pour les moteurs de recherche',
            aiTags: 'Tags et catégories',
            aiTagsTitle: 'Générer des tags et des catégories',
            aiSelectionRequired: 'Sélection requise',
            aiGrammarNeedSel: 'Veuillez d\'abord sélectionner du texte pour corriger l\'orthographe et la grammaire.',
            aiExpandNeedSel: 'Veuillez sélectionner une phrase ou une idée à développer.',
            aiToneNeedSel: 'Veuillez d\'abord sélectionner du texte pour modifier le ton.',
            aiTranslateNeedSel: 'Veuillez d\'abord sélectionner du texte à traduire.',
            aiToneDialogTitle: 'Choisir le style / ton',
            aiTranslateDialogTitle: 'Traduire vers la langue',
            aiSeoDialogTitle: 'Analyse et suggestions SEO',
            aiErrorTitle: 'Erreur de l\'assistant IA',
            aiKeyRequiredTitle: 'Clé API Gemini requise',
            aiKeyPlaceholder: 'Collez votre clé API Google Gemini...',
            aiKeyHint: 'Aucune clé API trouvée. Saisissez une clé API Google Gemini valide pour utiliser l\'IA.',
            aiNoKeyError: 'Aucune clé API Gemini configurée.',
            aiApiErrorPrefix: 'Erreur API Gemini',
            aiFailedPrefix: 'Échec de la génération IA',
            tones: [
                { value: 'Professionnel et formel', label: 'Professionnel et formel' },
                { value: 'Décontracté et amical', label: 'Décontracté et amical' },
                { value: 'Persuasif et convaincant', label: 'Persuasif et convaincant' },
                { value: 'Académique et structuré', label: 'Académique et structuré' },
                { value: 'Concis et direct', label: 'Concis et direct' },
                { value: 'Créatif et inspirant', label: 'Créatif et inspirant' }
            ],
            languages: ['Français', 'Anglais', 'Néerlandais', 'Allemand', 'Espagnol', 'Italien', 'Portugais', 'Chinois', 'Japonais', 'Arabe'],
            bold: 'Gras (Ctrl+B)',
            italic: 'Italique (Ctrl+I)',
            underline: 'Souligné (Ctrl+U)',
            strike: 'Barré',
            h1: 'Titre 1 (Ctrl+Alt+1)',
            h2: 'Titre 2 (Ctrl+Alt+2)',
            h3: 'Titre 3 (Ctrl+Alt+3)',
            p: 'Paragraphe (Ctrl+Alt+0)',
            quote: 'Citation',
            ul: 'Liste à puces (Ctrl+Shift+8)',
            ol: 'Liste numérotée (Ctrl+Shift+7)',
            outdent: 'Diminuer le retrait (Ctrl+[)',
            indent: 'Augmenter le retrait (Ctrl+])',
            alignLeft: 'Aligner à gauche',
            alignCenter: 'Centrer',
            alignRight: 'Aligner à droite',
            link: 'Insérer un lien (Ctrl+K)',
            unlink: 'Supprimer le lien',
            image: 'Insérer une image',
            tableInsert: 'Insérer un tableau',
            tableInsert3x3: 'Insérer un tableau (3x3)',
            tableRowAbove: 'Insérer une ligne au-dessus',
            tableRowBelow: 'Insérer une ligne en dessous',
            tableColLeft: 'Insérer une colonne à gauche',
            tableColRight: 'Insérer une colonne à droite',
            tableDeleteRow: 'Supprimer la ligne',
            tableDeleteCol: 'Supprimer la colonne',
            tableDelete: 'Supprimer le tableau',
            tableActionTitle: 'Action de tableau',
            tableNeedCell: 'Placez votre curseur dans une cellule du tableau pour effectuer cette action.',
            tableHead1: 'En-tête 1',
            tableHead2: 'En-tête 2',
            tableHead3: 'En-tête 3',
            codeBlock: 'Insérer un bloc de code',
            codeBlockLangTitle: 'Langage du bloc de code',
            codeBlockInputTitle: 'Insérer du code',
            codeBlockPlaceholder: '// Collez votre code ici...',
            foreColor: 'Couleur du texte',
            foreColorCustom: 'Personnalisée',
            foreColorReset: 'Par défaut',
            hr: 'Ligne horizontale',
            removeFormat: 'Effacer la mise en forme',
            undo: 'Annuler (Ctrl+Z)',
            redo: 'Rétablir (Ctrl+Y)',
            markdownMenu: 'Import / Export Markdown',
            markdownImport: 'Importer Markdown',
            markdownImportTitle: 'Importer Markdown',
            markdownImportPlaceholder: '# Titre\n\nCollez votre Markdown ici...',
            markdownExport: 'Exporter Markdown',
            markdownExportTitle: 'Exporter Markdown',
            markdownExportHint: 'Copiez le Markdown ci-dessous.',
            search: 'Rechercher et remplacer (Ctrl+F)',
            searchPlaceholder: 'Rechercher...',
            replacePlaceholder: 'Remplacer par...',
            searchPrev: 'Résultat précédent',
            searchNext: 'Résultat suivant',
            close: 'Fermer',
            replace: 'Remplacer',
            replaceAll: 'Tout',
            themeToggle: 'Changer de thème (Clair/Sombre)',
            shortcuts: 'Raccourcis clavier (Ctrl+/)',
            shortcutsTitle: 'GRID Editor - Raccourcis clavier',
            fullscreenEnter: 'Plein écran',
            fullscreenExit: 'Quitter le plein écran',
            sourceView: 'Afficher le code HTML',
            linkDialogTitle: 'Insérer un lien',
            imageDialogTitle: 'Insérer une image',
            imagePlaceholder: 'Saisissez l\'URL de l\'image (https://...)',
            imageUploadLabel: 'Téléverser une image',
            imageOrUrl: 'Ou collez une URL d\'image',
            imageUploadError: 'Échec du téléversement de l\'image',
            invalidUrlTitle: 'URL invalide',
            invalidUrlMessage: 'Seules les URL sécurisées http(s), mailto, relatives ou d\'images sont autorisées.',
            imgInline: 'En ligne',
            imgLeft: 'Gauche',
            imgCenter: 'Centré',
            imgRight: 'Droite',
            imgDelete: 'Supprimer',
            cancel: 'Annuler',
            submit: 'Valider',
            select: 'Sélectionner',
            ok: 'OK',
            wordSingular: 'mot',
            wordPlural: 'mots',
            charSingular: 'caractère',
            charPlural: 'caractères',
            readingTime: 'min de lecture',
            richTextBadge: 'Texte enrichi',
            sourceBadge: 'HTML',
            toolbarAria: 'Barre d\'outils de mise en forme',
            floatingToolbarAria: 'Barre d\'outils de sélection',
            imageToolbarAria: 'Options d\'image',
            editorAria: 'Éditeur de texte enrichi',
            dropdownToggleAria: 'Ouvrir le menu',
            shortcutItems: [
                { key: 'Ctrl + B', desc: 'Gras' },
                { key: 'Ctrl + I', desc: 'Italique' },
                { key: 'Ctrl + U', desc: 'Souligné' },
                { key: 'Ctrl + K', desc: 'Insérer un lien' },
                { key: 'Ctrl + F', desc: 'Rechercher et remplacer' },
                { key: 'Ctrl + H', desc: 'Remplacer' },
                { key: 'Ctrl + Z', desc: 'Annuler' },
                { key: 'Ctrl + Y', desc: 'Rétablir' },
                { key: 'Ctrl + Alt + 1', desc: 'Titre 1 (H1)' },
                { key: 'Ctrl + Alt + 2', desc: 'Titre 2 (H2)' },
                { key: 'Ctrl + Alt + 3', desc: 'Titre 3 (H3)' },
                { key: 'Ctrl + Alt + 0', desc: 'Paragraphe (Normal)' },
                { key: 'Ctrl + Shift + 8', desc: 'Liste à puces' },
                { key: 'Ctrl + Shift + 7', desc: 'Liste numérotée' },
                { key: 'Ctrl + ] / Tab', desc: 'Augmenter le retrait' },
                { key: 'Ctrl + [ / Shift + Tab', desc: 'Diminuer le retrait' },
                { key: 'Ctrl + /', desc: 'Aide des raccourcis' },
                { key: 'Esc', desc: 'Fermer la recherche / Quitter le plein écran' }
            ]
        },
        de: {
            ai: 'KI',
            aiAskTitle: 'KI-Assistent fragen',
            aiAskPlaceholder: 'z. B. Formuliere den Text klar und prägnant...',
            aiAskHintSelected: 'Überarbeitet den markierten Text.',
            aiAskHintCursor: 'Erzeugt neuen Text an der Cursorposition.',
            aiGrammar: 'Grammatik & Rechtschreibung',
            aiGrammarTitle: 'Grammatik und Rechtschreibung korrigieren',
            aiExpand: 'Text erweitern',
            aiExpandTitle: 'Kurzen Text zu einem vollständigen Absatz erweitern',
            aiTone: 'Tonfall ändern...',
            aiToneTitle: 'Schreibstil oder Tonfall anpassen',
            aiSummarize: 'Zusammenfassen',
            aiSummarizeTitle: 'Markierten Text oder Dokument zusammenfassen',
            aiTranslate: 'Übersetzen...',
            aiTranslateTitle: 'In eine andere Sprache übersetzen',
            aiSeo: 'SEO-Vorschläge',
            aiSeoTitle: 'Inhalt für Suchmaschinen optimieren',
            aiTags: 'Tags & Kategorien',
            aiTagsTitle: 'Tags und Kategorien generieren',
            aiSelectionRequired: 'Auswahl erforderlich',
            aiGrammarNeedSel: 'Bitte markieren Sie zuerst Text, um Grammatik und Rechtschreibung zu prüfen.',
            aiExpandNeedSel: 'Bitte markieren Sie einen Satz oder Gedanken zum Erweitern.',
            aiToneNeedSel: 'Bitte markieren Sie zuerst Text, um den Tonfall zu ändern.',
            aiTranslateNeedSel: 'Bitte markieren Sie zuerst Text zum Übersetzen.',
            aiToneDialogTitle: 'Schreibstil / Tonfall wählen',
            aiTranslateDialogTitle: 'In Sprache übersetzen',
            aiSeoDialogTitle: 'SEO-Analyse & Vorschläge',
            aiErrorTitle: 'KI-Assistent Fehler',
            aiKeyRequiredTitle: 'Gemini-API-Schlüssel erforderlich',
            aiKeyPlaceholder: 'Google Gemini API-Schlüssel einfügen...',
            aiKeyHint: 'Kein API-Schlüssel gefunden. Geben Sie einen gültigen Google Gemini API-Schlüssel ein.',
            aiNoKeyError: 'Kein Gemini-API-Schlüssel konfiguriert.',
            aiApiErrorPrefix: 'Gemini-API-Fehler',
            aiFailedPrefix: 'KI-Generierung fehlgeschlagen',
            tones: [
                { value: 'Professionell & Geschäftlich', label: 'Professionell & Geschäftlich' },
                { value: 'Locker & Freundlich', label: 'Locker & Freundlich' },
                { value: 'Überzeugend & Werblich', label: 'Überzeugend & Werblich' },
                { value: 'Akademisch & Formell', label: 'Akademisch & Formell' },
                { value: 'Prägnant & Direkt', label: 'Prägnant & Direkt' },
                { value: 'Kreativ & Inspirierend', label: 'Kreativ & Inspirierend' }
            ],
            languages: ['Deutsch', 'Englisch', 'Niederländisch', 'Französisch', 'Spanisch', 'Italienisch', 'Portugiesisch', 'Chinesisch', 'Japanisch', 'Arabisch'],
            bold: 'Fett (Ctrl+B)',
            italic: 'Kursiv (Ctrl+I)',
            underline: 'Unterstrichen (Ctrl+U)',
            strike: 'Durchgestrichen',
            h1: 'Überschrift 1 (Ctrl+Alt+1)',
            h2: 'Überschrift 2 (Ctrl+Alt+2)',
            h3: 'Überschrift 3 (Ctrl+Alt+3)',
            p: 'Absatz (Ctrl+Alt+0)',
            quote: 'Zitat',
            ul: 'Aufzählung (Ctrl+Shift+8)',
            ol: 'Nummerierte Liste (Ctrl+Shift+7)',
            outdent: 'Einzug verkleinern (Ctrl+[)',
            indent: 'Einzug vergrößern (Ctrl+])',
            alignLeft: 'Linksbündig',
            alignCenter: 'Zentriert',
            alignRight: 'Rechtsbündig',
            link: 'Link einfügen (Ctrl+K)',
            unlink: 'Link entfernen',
            image: 'Bild einfügen',
            tableInsert: 'Tabelle einfügen',
            tableInsert3x3: 'Tabelle einfügen (3x3)',
            tableRowAbove: 'Zeile oberhalb einfügen',
            tableRowBelow: 'Zeile unterhalb einfügen',
            tableColLeft: 'Spalte links einfügen',
            tableColRight: 'Spalte rechts einfügen',
            tableDeleteRow: 'Zeile löschen',
            tableDeleteCol: 'Spalte löschen',
            tableDelete: 'Tabelle löschen',
            tableActionTitle: 'Tabellenaktion',
            tableNeedCell: 'Setzen Sie den Cursor in eine Tabellenzelle, um diese Aktion auszuführen.',
            tableHead1: 'Kopfzeile 1',
            tableHead2: 'Kopfzeile 2',
            tableHead3: 'Kopfzeile 3',
            codeBlock: 'Codeblock einfügen',
            codeBlockLangTitle: 'Programmiersprache für Codeblock',
            codeBlockInputTitle: 'Code einfügen',
            codeBlockPlaceholder: '// Code hier einfügen...',
            foreColor: 'Textfarbe',
            foreColorCustom: 'Benutzerdefiniert',
            foreColorReset: 'Standard',
            hr: 'Horizontale Linie',
            removeFormat: 'Formatierung entfernen',
            undo: 'Rückgängig (Ctrl+Z)',
            redo: 'Wiederholen (Ctrl+Y)',
            markdownMenu: 'Markdown Import / Export',
            markdownImport: 'Markdown importieren',
            markdownImportTitle: 'Markdown importieren',
            markdownImportPlaceholder: '# Überschrift\n\nMarkdown hier einfügen...',
            markdownExport: 'Markdown exportieren',
            markdownExportTitle: 'Markdown exportieren',
            markdownExportHint: 'Kopieren Sie das untenstehende Markdown.',
            search: 'Suchen & Ersetzen (Ctrl+F)',
            searchPlaceholder: 'Suchen...',
            replacePlaceholder: 'Ersetzen durch...',
            searchPrev: 'Vorheriger Treffer',
            searchNext: 'Nächster Treffer',
            close: 'Schließen',
            replace: 'Ersetzen',
            replaceAll: 'Alle',
            themeToggle: 'Design wechseln (Hell/Dunkel)',
            shortcuts: 'Tastenkürzel (Ctrl+/)',
            shortcutsTitle: 'GRID Editor - Tastenkürzel',
            fullscreenEnter: 'Vollbild',
            fullscreenExit: 'Vollbild beenden',
            sourceView: 'HTML-Quellcode anzeigen',
            linkDialogTitle: 'Link einfügen',
            imageDialogTitle: 'Bild einfügen',
            imagePlaceholder: 'Bild-URL eingeben (https://...)',
            imageUploadLabel: 'Bilddatei hochladen',
            imageOrUrl: 'Oder Bild-URL einfügen',
            imageUploadError: 'Bildupload fehlgeschlagen',
            invalidUrlTitle: 'Ungültige URL',
            invalidUrlMessage: 'Nur sichere http(s)-, mailto-, relative oder Bild-URLs sind zulässig.',
            imgInline: 'Inline',
            imgLeft: 'Links',
            imgCenter: 'Zentriert',
            imgRight: 'Rechts',
            imgDelete: 'Löschen',
            cancel: 'Abbrechen',
            submit: 'Bestätigen',
            select: 'Auswählen',
            ok: 'OK',
            wordSingular: 'Wort',
            wordPlural: 'Wörter',
            charSingular: 'Zeichen',
            charPlural: 'Zeichen',
            readingTime: 'Min. Lesezeit',
            richTextBadge: 'Rich Text',
            sourceBadge: 'HTML',
            toolbarAria: 'Formatierungsleiste',
            floatingToolbarAria: 'Textauswahl-Werkzeugleiste',
            imageToolbarAria: 'Bildoptionen',
            editorAria: 'Rich-Text-Editor',
            dropdownToggleAria: 'Menü öffnen',
            shortcutItems: [
                { key: 'Ctrl + B', desc: 'Fett' },
                { key: 'Ctrl + I', desc: 'Kursiv' },
                { key: 'Ctrl + U', desc: 'Unterstrichen' },
                { key: 'Ctrl + K', desc: 'Link einfügen' },
                { key: 'Ctrl + F', desc: 'Suchen & Ersetzen' },
                { key: 'Ctrl + H', desc: 'Ersetzen' },
                { key: 'Ctrl + Z', desc: 'Rückgängig' },
                { key: 'Ctrl + Y', desc: 'Wiederholen' },
                { key: 'Ctrl + Alt + 1', desc: 'Überschrift 1 (H1)' },
                { key: 'Ctrl + Alt + 2', desc: 'Überschrift 2 (H2)' },
                { key: 'Ctrl + Alt + 3', desc: 'Überschrift 3 (H3)' },
                { key: 'Ctrl + Alt + 0', desc: 'Absatz (Normal)' },
                { key: 'Ctrl + Shift + 8', desc: 'Aufzählung' },
                { key: 'Ctrl + Shift + 7', desc: 'Nummerierte Liste' },
                { key: 'Ctrl + ] / Tab', desc: 'Einzug vergrößern' },
                { key: 'Ctrl + [ / Shift + Tab', desc: 'Einzug verkleinern' },
                { key: 'Ctrl + /', desc: 'Tastenkürzel-Übersicht' },
                { key: 'Esc', desc: 'Suche schließen / Vollbild beenden' }
            ]
        }
    };

    function resolveMessages(localeOption, overrides) {
        let lang = localeOption ? String(localeOption).toLowerCase().slice(0, 2) : '';
        if (!lang && typeof document !== 'undefined' && document.documentElement && document.documentElement.lang) {
            const docLang = document.documentElement.lang.toLowerCase().slice(0, 2);
            lang = Object.prototype.hasOwnProperty.call(LOCALES, docLang) ? docLang : 'en';
        }
        const base = LOCALES[lang] || LOCALES.en;
        return overrides ? { ...base, ...overrides } : base;
    }

    // ---------------------------------------------------------
    // SECURITY: HTML ESCAPING, URL VALIDATION & HTML SANITIZER
    // ---------------------------------------------------------
    function escapeHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function sanitizeUrl(url, { allowDataImage = false, allowCidImage = false, allowBlobImage = false } = {}) {
        if (typeof url !== 'string') return '';
        const cleaned = url.replace(/[\u0000-\u001F\u007F]+/g, '').trim();
        if (!cleaned) return '';

        // Allow safe relative URLs (excluding protocol-relative //)
        if (/^(\/(?!\/)|\.\/|\.\.\/|#|\?)/.test(cleaned)) {
            return cleaned;
        }

        if (allowDataImage && /^data:image\/(png|jpe?g|gif|webp|avif);base64,[a-z0-9+/=\s]+$/i.test(cleaned)) {
            return cleaned;
        }

        if (allowCidImage && /^cid:[a-zA-Z0-9._@+%-]+$/i.test(cleaned)) {
            return cleaned;
        }

        if (allowBlobImage && /^blob:(?:https?:\/\/|null\/)[^\s"'<>]+$/i.test(cleaned)) {
            return cleaned;
        }

        try {
            const parsed = new URL(cleaned);
            if (parsed.protocol === 'http:' || parsed.protocol === 'https:' || parsed.protocol === 'mailto:' || parsed.protocol === 'tel:') {
                return cleaned;
            }
        } catch (e) {
            return '';
        }
        return '';
    }

    const FORBIDDEN_TAGS = new Set([
        'SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'APPLET', 'FORM', 'INPUT',
        'BUTTON', 'TEXTAREA', 'SELECT', 'OPTION', 'META', 'LINK', 'BASE', 'SVG',
        'MATH', 'TEMPLATE', 'NOSCRIPT', 'FRAME', 'FRAMESET', 'AUDIO', 'VIDEO', 'SOURCE'
    ]);

    const ALLOWED_TAGS = new Set([
        'P', 'BR', 'DIV', 'SPAN', 'STRONG', 'B', 'EM', 'I', 'U', 'S', 'DEL', 'STRIKE',
        'SUB', 'SUP', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'BLOCKQUOTE', 'PRE', 'CODE',
        'UL', 'OL', 'LI', 'A', 'IMG', 'HR', 'TABLE', 'THEAD', 'TBODY', 'TFOOT', 'TR',
        'TH', 'TD', 'CAPTION', 'MARK', 'KBD', 'FIGURE', 'FIGCAPTION', 'FONT'
    ]);

    const ALLOWED_STYLE_PROPS = new Set([
        'color', 'background-color', 'background', 'text-align', 'width', 'max-width',
        'min-width', 'height', 'max-height', 'display', 'margin', 'margin-left',
        'margin-right', 'margin-top', 'margin-bottom', 'float', 'border-radius',
        'padding', 'font-size', 'font-weight', 'font-style', 'text-decoration',
        'overflow-y', 'overflow-x'
    ]);

    const EMAIL_EXTRA_STYLE_PROPS = new Set([
        'border', 'border-top', 'border-bottom', 'border-left', 'border-right',
        'border-collapse', 'padding-top', 'padding-bottom', 'padding-left', 'padding-right',
        'font-family', 'line-height', 'vertical-align', 'white-space', 'letter-spacing',
        'list-style-type'
    ]);

    function sanitizeStyle(styleStr, { emailSafe = false } = {}) {
        if (!styleStr || typeof styleStr !== 'string') return '';
        const safeRules = [];
        styleStr.split(';').forEach(decl => {
            const colonIdx = decl.indexOf(':');
            if (colonIdx === -1) return;
            const prop = decl.slice(0, colonIdx).trim().toLowerCase();
            const val = decl.slice(colonIdx + 1).trim();
            if (!ALLOWED_STYLE_PROPS.has(prop) && !(emailSafe && EMAIL_EXTRA_STYLE_PROPS.has(prop))) return;
            if (!val || /url\s*\(|expression\s*\(|javascript:|vbscript:|@import|behavior\s*:/i.test(val)) return;
            safeRules.push(`${prop}: ${val}`);
        });
        return safeRules.join('; ');
    }

    function sanitizeHtml(dirtyHtml, opts = {}) {
        if (dirtyHtml == null) return '';
        const input = String(dirtyHtml);
        if (!input) return '';

        const emailSafe = Boolean(opts && opts.emailSafe);
        const allowCidImages = Boolean((opts && opts.allowCidImages) || emailSafe);
        const allowBlobImages = Boolean((opts && opts.allowBlobImages) || emailSafe);

        // Browser / DOMParser path (inert document, zero script execution)
        if (typeof DOMParser !== 'undefined' && typeof document !== 'undefined') {
            const parser = new DOMParser();
            const doc = parser.parseFromString(input, 'text/html');

            const cleanNode = (node) => {
                if (node.nodeType === 3) { // TEXT_NODE
                    return document.createTextNode(node.nodeValue);
                }
                if (node.nodeType !== 1) { // Not ELEMENT_NODE
                    return null;
                }

                const tag = node.tagName.toUpperCase();
                if (FORBIDDEN_TAGS.has(tag)) {
                    return null;
                }

                if (!ALLOWED_TAGS.has(tag)) {
                    // Unwrap disallowed non-dangerous elements, keeping sanitized children
                    const frag = document.createDocumentFragment();
                    Array.from(node.childNodes).forEach(child => {
                        const cleaned = cleanNode(child);
                        if (cleaned) frag.appendChild(cleaned);
                    });
                    return frag;
                }

                const el = document.createElement(tag.toLowerCase());

                Array.from(node.attributes).forEach(attr => {
                    const name = attr.name.toLowerCase();
                    const value = attr.value;

                    if (name.startsWith('on') || name === 'srcdoc' || name === 'formaction') return;

                    if (name === 'class') {
                        const safeClasses = value
                            .split(/\s+/)
                            .filter(c => /^[a-zA-Z0-9_-]+$/.test(c) && c !== 'pulse-image-selected')
                            .join(' ');
                        if (safeClasses) el.setAttribute('class', safeClasses);
                    } else if (name === 'title') {
                        el.setAttribute('title', value);
                    } else if (name === 'style') {
                        const safeStyle = sanitizeStyle(value, { emailSafe });
                        if (safeStyle) el.setAttribute('style', safeStyle);
                    } else if (tag === 'A' && name === 'href') {
                        const safeHref = sanitizeUrl(value);
                        if (safeHref) el.setAttribute('href', safeHref);
                    } else if (tag === 'A' && name === 'target') {
                        if (value === '_blank' || value === '_self') {
                            el.setAttribute('target', value);
                            if (value === '_blank') el.setAttribute('rel', 'noopener noreferrer');
                        }
                    } else if (tag === 'A' && name === 'rel') {
                        el.setAttribute('rel', value);
                    } else if (tag === 'IMG' && name === 'src') {
                        const safeSrc = sanitizeUrl(value, { allowDataImage: true, allowCidImage: allowCidImages, allowBlobImage: allowBlobImages });
                        if (safeSrc) el.setAttribute('src', safeSrc);
                    } else if (tag === 'IMG' && (name === 'alt' || name === 'width' || name === 'height')) {
                        el.setAttribute(name, value);
                    } else if (emailSafe && tag === 'IMG' && (name === 'data-cid' || name === 'data-filename')) {
                        el.setAttribute(name, value);
                    } else if ((tag === 'TD' || tag === 'TH') && (name === 'colspan' || name === 'rowspan' || name === 'scope')) {
                        el.setAttribute(name, value);
                    } else if (emailSafe && tag === 'TABLE' && (name === 'cellpadding' || name === 'cellspacing' || name === 'border' || name === 'align' || name === 'width' || name === 'bgcolor')) {
                        el.setAttribute(name, value);
                    } else if (emailSafe && (tag === 'TD' || tag === 'TH') && (name === 'align' || name === 'valign' || name === 'width' || name === 'bgcolor')) {
                        el.setAttribute(name, value);
                    } else if (tag === 'FONT' && name === 'color') {
                        if (/^(#[0-9a-f]{3,8}|[a-z]+|rgba?\([^)]+\))$/i.test(value.trim())) {
                            el.setAttribute('color', value.trim());
                        }
                    }
                });

                // Drop <img> with missing/unsafe src
                if (tag === 'IMG' && !el.getAttribute('src')) {
                    return null;
                }

                Array.from(node.childNodes).forEach(child => {
                    const cleaned = cleanNode(child);
                    if (cleaned) el.appendChild(cleaned);
                });

                return el;
            };

            const out = document.createElement('div');
            Array.from(doc.body.childNodes).forEach(child => {
                const cleaned = cleanNode(child);
                if (cleaned) out.appendChild(cleaned);
            });
            return out.innerHTML;
        }

        // Non-DOM fallback (e.g., Node.js unit tests)
        const cidGuard = allowCidImages ? '' : '|cid:';
        const blobGuard = allowBlobImages ? '' : '|blob:';
        const protocolRe = new RegExp(
            `\\s+(href|src)\\s*=\\s*(['"]?)\\s*(?:javascript|vbscript${cidGuard}${blobGuard}|data:(?!image\\/(?:png|jpe?g|gif|webp|avif);base64,))[^'"\\s>]*\\2`,
            'gi'
        );
        return input
            .replace(/<(script|style|iframe|object|embed|svg|math|form|textarea|template)[^>]*>[\s\S]*?<\/\1>/gi, '')
            .replace(/<(script|style|iframe|object|embed|svg|math|form|input|button|meta|link|base)\b[^>]*\/?>/gi, '')
            .replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
            .replace(protocolRe, '');
    }

    // ---------------------------------------------------------
    // SVG ICONS (Lucide Style)
    // ---------------------------------------------------------
    const wrapSvg = (paths) => `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

    const ICONS = {
        magic: wrapSvg('<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>'),
        grammar: wrapSvg('<path d="m15 21 2-2 4 4"/><path d="M4.5 13h5"/><path d="M3 16l4.5-12 4.5 12"/>'),
        expand: wrapSvg('<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/>'),
        tone: wrapSvg('<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>'),
        summarize: wrapSvg('<path d="M4 6h16"/><path d="M4 12h10"/><path d="M4 18h6"/>'),
        professional: wrapSvg('<rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>'),
        translate: wrapSvg('<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="m14 18h6"/>'),
        seo: wrapSvg('<circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/><path d="M11 8v6"/><path d="M8 11h6"/>'),
        tags: wrapSvg('<path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/>'),
        bold: wrapSvg('<path d="M14 12a4 4 0 0 0 0-8H6v8"/><path d="M15 20a4 4 0 0 0 0-8H6v8Z"/>'),
        italic: wrapSvg('<line x1="19" x2="10" y1="4" y2="4"/><line x1="14" x2="5" y1="20" y2="20"/><line x1="15" x2="9" y1="4" y2="20"/>'),
        underline: wrapSvg('<path d="M6 4v6a6 6 0 0 0 12 0V4"/><line x1="4" x2="20" y1="20" y2="20"/>'),
        strike: wrapSvg('<path d="M16 4H9a3 3 0 0 0-2.83 4"/><path d="M14 12a4 4 0 0 1 0 8H6"/><line x1="4" x2="20" y1="12" y2="12"/>'),
        h1: wrapSvg('<path d="M4 12h8"/><path d="M4 18V6"/><path d="M12 18V6"/><path d="m17 12 3-2v8"/>'),
        h2: wrapSvg('<path d="M4 12h8"/><path d="M4 18V6"/><path d="M12 18V6"/><path d="M21 18h-4c0-4 4-3 4-6 0-1.5-2-2.5-4-1"/>'),
        h3: wrapSvg('<path d="M4 12h8"/><path d="M4 18V6"/><path d="M12 18V6"/><path d="M17.5 10.5c1.7-1 3.5 0 3.5 1.5a2 2 0 0 1-2 2"/><path d="M17 18a4 4 0 0 0 4-4"/>'),
        p: wrapSvg('<path d="M13 4v16"/><path d="M17 4v16"/><path d="M19 4H9.5a4.5 4.5 0 0 0 0 9H13"/>'),
        quote: wrapSvg('<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>'),
        ul: wrapSvg('<line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>'),
        ol: wrapSvg('<line x1="10" x2="21" y1="6" y2="6"/><line x1="10" x2="21" y1="12" y2="12"/><line x1="10" x2="21" y1="18" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>'),
        outdent: wrapSvg('<polyline points="7 8 3 12 7 16"/><line x1="21" x2="11" y1="6" y2="6"/><line x1="21" x2="11" y1="12" y2="12"/><line x1="21" x2="11" y1="18" y2="18"/>'),
        indent: wrapSvg('<polyline points="3 8 7 12 3 16"/><line x1="21" x2="11" y1="6" y2="6"/><line x1="21" x2="11" y1="12" y2="12"/><line x1="21" x2="11" y1="18" y2="18"/>'),
        left: wrapSvg('<line x1="21" x2="3" y1="6" y2="6"/><line x1="15" x2="3" y1="12" y2="12"/><line x1="17" x2="3" y1="18" y2="18"/>'),
        center: wrapSvg('<line x1="21" x2="3" y1="6" y2="6"/><line x1="17" x2="7" y1="12" y2="12"/><line x1="19" x2="5" y1="18" y2="18"/>'),
        right: wrapSvg('<line x1="21" x2="3" y1="6" y2="6"/><line x1="21" x2="9" y1="12" y2="12"/><line x1="21" x2="7" y1="18" y2="18"/>'),
        justify: wrapSvg('<line x1="3" x2="21" y1="6" y2="6"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="3" x2="21" y1="18" y2="18"/>'),
        link: wrapSvg('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),
        unlink: wrapSvg('<path d="m18.84 12.25 1.72-1.71h-.01a5.001 5.001 0 0 0-7.07-7.07l-1.72 1.71"/><path d="m5.17 11.75-1.71 1.71a5.001 5.001 0 0 0 7.07 7.07l1.71-1.71"/><line x1="8" x2="8" y1="2" y2="5"/><line x1="2" x2="5" y1="8" y2="8"/><line x1="16" x2="16" y1="19" y2="22"/><line x1="19" x2="22" y1="16" y2="16"/>'),
        image: wrapSvg('<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>'),
        color: wrapSvg('<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>'),
        undo: wrapSvg('<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>'),
        redo: wrapSvg('<path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13"/>'),
        code: wrapSvg('<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>'),
        source: wrapSvg('<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" x2="10" y1="4" y2="20"/>'),
        table: wrapSvg('<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="9" x2="9" y1="9" y2="21"/>'),
        hr: wrapSvg('<line x1="3" x2="21" y1="12" y2="12"/>'),
        clear: wrapSvg('<path d="M12 2v4"/><path d="m4.93 4.93 2.83 2.83"/><path d="M2 12h4"/><path d="m4.93 19.07 2.83-2.83"/><path d="M12 22v-4"/><path d="m19.07 19.07-2.83-2.83"/><path d="M22 12h-4"/><path d="m19.07 4.93-2.83 2.83"/>'),
        markdown: wrapSvg('<path d="M20.5 5h-17C2.12 5 1 6.12 1 7.5v9C1 17.88 2.12 19 3.5 19h17c1.38 0 2.5-1.12 2.5-2.5v-9C23 6.12 21.88 5 20.5 5zm-14.7 10h-2V9.87l-1.3 1.3-1.4-1.4 3.7-3.7 3.7 3.7-1.4 1.4-1.3-1.3V15zm8.4-1.3H16v-2h-2V9.5h-1.8v2.2h-2v2h2v1.3H12l3.1 3.1 3.1-3.1h-4z"/>'),
        search: wrapSvg('<circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/>'),
        maximize: wrapSvg('<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>'),
        minimize: wrapSvg('<path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/>'),
        theme: wrapSvg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>'),
        help: wrapSvg('<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" x2="12.01" y1="17" y2="17"/>'),
        settings: wrapSvg('<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>')
    };

    // ---------------------------------------------------------
    // GRID SUITE HOST THEME & CONTRAST DETECTION HELPERS
    // ---------------------------------------------------------
    function detectHostTheme(el) {
        if (typeof document === 'undefined') return null;
        const ancestor = el && typeof el.closest === 'function'
            ? el.parentElement && el.parentElement.closest('[data-theme], [data-bs-theme]')
            : null;
        const candidates = [ancestor, document.documentElement, document.body].filter(Boolean);
        for (let i = 0; i < candidates.length; i++) {
            const node = candidates[i];
            const attr = (node.getAttribute('data-theme') || node.getAttribute('data-bs-theme') || '').toLowerCase();
            if (attr === 'dark') return 'dark';
            if (attr === 'light') return 'light';
            if (node.classList && (node.classList.contains('dark') || node.classList.contains('demo-dark'))) {
                return 'dark';
            }
        }
        return null;
    }

    function detectHostContrast(el) {
        if (typeof document === 'undefined') return null;
        const ancestor = el && typeof el.closest === 'function'
            ? el.closest('[data-contrast]')
            : null;
        const candidates = [ancestor, document.documentElement, document.body].filter(Boolean);
        for (let i = 0; i < candidates.length; i++) {
            const val = (candidates[i].getAttribute('data-contrast') || '').toLowerCase();
            if (val === 'standard' || val === 'medium' || val === 'high') return val;
        }
        return null;
    }

    // ---------------------------------------------------------
    // DIALOG SYSTEM (XSS-Safe, Leak-Free, Escape-Safe & Theme-Aware)
    // ---------------------------------------------------------
    let dialogCounter = 0;

    function createPulseDialog(opts = {}) {
        const dialog = document.createElement('dialog');
        dialog.className = 'pulse-dialog';
        const dialogId = ++dialogCounter;
        dialog.dataset.pulseDialogId = String(dialogId);

        const hostTheme = detectHostTheme(null);
        const isDark = typeof opts.dark === 'boolean'
            ? opts.dark
            : (hostTheme === 'dark' ||
                (hostTheme !== 'light' && typeof document !== 'undefined' && !!document.querySelector('.editor-container.pulse-theme-dark')));

        if (isDark) {
            dialog.classList.add('pulse-theme-dark');
        } else if (opts.dark === false && hostTheme === 'dark') {
            dialog.classList.add('pulse-theme-light');
        }

        const contrast = opts.contrast && opts.contrast !== 'auto'
            ? opts.contrast
            : detectHostContrast(null);
        if (contrast === 'standard' || contrast === 'medium' || contrast === 'high') {
            dialog.setAttribute('data-contrast', contrast);
        }

        return dialog;
    }

    function labelPulseDialog(dialog, headerEl, bodyEl) {
        const idBase = `pulse-dialog-${dialog.dataset.pulseDialogId || ++dialogCounter}`;
        if (headerEl) {
            headerEl.id = `${idBase}-title`;
            dialog.setAttribute('aria-labelledby', headerEl.id);
        }
        if (bodyEl) {
            bodyEl.id = `${idBase}-desc`;
            dialog.setAttribute('aria-describedby', bodyEl.id);
        }
    }

    const Dialogs = {
        showMessage(title, message, opts = {}) {
            const t = opts.t || resolveMessages();
            return new Promise((resolve) => {
                const dialog = createPulseDialog(opts);
                const form = document.createElement('form');
                form.method = 'dialog';

                const header = document.createElement('div');
                header.className = 'dialog-header';
                header.textContent = String(title ?? '');

                const body = document.createElement('div');
                body.className = 'dialog-body';
                if (opts.allowHtml) {
                    body.innerHTML = sanitizeHtml(String(message ?? ''));
                } else {
                    body.textContent = String(message ?? '');
                }

                const actions = document.createElement('div');
                actions.className = 'dialog-actions';
                const okBtn = document.createElement('button');
                okBtn.type = 'submit';
                okBtn.className = 'dialog-btn dialog-btn-primary';
                okBtn.textContent = t.ok;
                actions.appendChild(okBtn);

                form.append(header, body, actions);
                labelPulseDialog(dialog, header, body);
                dialog.appendChild(form);
                document.body.appendChild(dialog);

                dialog.addEventListener('close', () => {
                    dialog.remove();
                    resolve(true);
                }, { once: true });

                dialog.showModal();
            });
        },

        askInput(title, placeholder = '', defaultValue = '', hint = '', opts = {}) {
            const t = opts.t || resolveMessages();
            return new Promise((resolve) => {
                const dialog = createPulseDialog(opts);
                const form = document.createElement('form');
                form.method = 'dialog';

                const header = document.createElement('div');
                header.className = 'dialog-header';
                header.textContent = String(title ?? '');
                form.appendChild(header);

                let hintEl = null;
                if (hint) {
                    hintEl = document.createElement('div');
                    hintEl.className = 'dialog-body';
                    hintEl.style.marginBottom = '0.5rem';
                    hintEl.style.fontSize = '0.85em';
                    hintEl.textContent = String(hint);
                    form.appendChild(hintEl);
                }

                const input = document.createElement('input');
                input.type = opts.inputType || 'text';
                input.className = 'dialog-input';
                input.placeholder = String(placeholder ?? '');
                input.value = String(defaultValue ?? '');
                input.required = opts.required !== false;
                input.autofocus = true;
                form.appendChild(input);

                const actions = document.createElement('div');
                actions.className = 'dialog-actions';

                const cancelBtn = document.createElement('button');
                cancelBtn.type = 'button';
                cancelBtn.className = 'dialog-btn dialog-btn-cancel';
                cancelBtn.dataset.action = 'cancel';
                cancelBtn.textContent = t.cancel;

                const submitBtn = document.createElement('button');
                submitBtn.type = 'submit';
                submitBtn.className = 'dialog-btn dialog-btn-primary';
                submitBtn.textContent = t.submit;

                actions.append(cancelBtn, submitBtn);
                form.appendChild(actions);
                labelPulseDialog(dialog, header, hintEl);
                dialog.appendChild(form);
                document.body.appendChild(dialog);

                let resolvedValue = null;

                cancelBtn.addEventListener('click', () => {
                    resolvedValue = null;
                    dialog.close();
                });

                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    resolvedValue = input.value;
                    dialog.close();
                });

                dialog.addEventListener('close', () => {
                    dialog.remove();
                    resolve(resolvedValue);
                }, { once: true });

                dialog.showModal();
                input.select();
            });
        },

        askTextarea(title, placeholder = '', defaultValue = '', hint = '', opts = {}) {
            const t = opts.t || resolveMessages();
            return new Promise((resolve) => {
                const dialog = createPulseDialog(opts);
                dialog.style.maxWidth = '600px';
                const form = document.createElement('form');
                form.method = 'dialog';

                const header = document.createElement('div');
                header.className = 'dialog-header';
                header.textContent = String(title ?? '');
                form.appendChild(header);

                let hintEl = null;
                if (hint) {
                    hintEl = document.createElement('div');
                    hintEl.className = 'dialog-body';
                    hintEl.style.marginBottom = '0.5rem';
                    hintEl.style.fontSize = '0.85em';
                    hintEl.textContent = String(hint);
                    form.appendChild(hintEl);
                }

                const textarea = document.createElement('textarea');
                textarea.className = 'dialog-textarea';
                textarea.style.minHeight = '180px';
                textarea.placeholder = String(placeholder ?? '');
                textarea.value = String(defaultValue ?? '');
                form.appendChild(textarea);

                const actions = document.createElement('div');
                actions.className = 'dialog-actions';

                const cancelBtn = document.createElement('button');
                cancelBtn.type = 'button';
                cancelBtn.className = 'dialog-btn dialog-btn-cancel';
                cancelBtn.dataset.action = 'cancel';
                cancelBtn.textContent = t.cancel;

                const submitBtn = document.createElement('button');
                submitBtn.type = 'submit';
                submitBtn.className = 'dialog-btn dialog-btn-primary';
                submitBtn.textContent = t.ok;

                actions.append(cancelBtn, submitBtn);
                form.appendChild(actions);
                labelPulseDialog(dialog, header, hintEl);
                dialog.appendChild(form);
                document.body.appendChild(dialog);

                let resolvedValue = null;

                cancelBtn.addEventListener('click', () => {
                    resolvedValue = null;
                    dialog.close();
                });

                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    resolvedValue = textarea.value;
                    dialog.close();
                });

                dialog.addEventListener('close', () => {
                    dialog.remove();
                    resolve(resolvedValue);
                }, { once: true });

                dialog.showModal();
                textarea.focus();
            });
        },

        askSelect(title, options = [], defaultVal = '', hint = '', opts = {}) {
            const t = opts.t || resolveMessages();
            return new Promise((resolve) => {
                const dialog = createPulseDialog(opts);
                const form = document.createElement('form');
                form.method = 'dialog';

                const header = document.createElement('div');
                header.className = 'dialog-header';
                header.textContent = String(title ?? '');
                form.appendChild(header);

                let hintEl = null;
                if (hint) {
                    hintEl = document.createElement('div');
                    hintEl.className = 'dialog-body';
                    hintEl.style.marginBottom = '0.5rem';
                    hintEl.style.fontSize = '0.85em';
                    hintEl.textContent = String(hint);
                    form.appendChild(hintEl);
                }

                const select = document.createElement('select');
                select.className = 'dialog-select';
                select.required = true;
                select.autofocus = true;

                options.forEach(opt => {
                    const val = typeof opt === 'string' ? opt : opt.value;
                    const label = typeof opt === 'string' ? opt : opt.label;
                    const optionEl = document.createElement('option');
                    optionEl.value = String(val);
                    optionEl.textContent = String(label);
                    if (val === defaultVal) optionEl.selected = true;
                    select.appendChild(optionEl);
                });
                form.appendChild(select);

                const actions = document.createElement('div');
                actions.className = 'dialog-actions';

                const cancelBtn = document.createElement('button');
                cancelBtn.type = 'button';
                cancelBtn.className = 'dialog-btn dialog-btn-cancel';
                cancelBtn.dataset.action = 'cancel';
                cancelBtn.textContent = t.cancel;

                const submitBtn = document.createElement('button');
                submitBtn.type = 'submit';
                submitBtn.className = 'dialog-btn dialog-btn-primary';
                submitBtn.textContent = t.select;

                actions.append(cancelBtn, submitBtn);
                form.appendChild(actions);
                labelPulseDialog(dialog, header, hintEl);
                dialog.appendChild(form);
                document.body.appendChild(dialog);

                let resolvedValue = null;

                cancelBtn.addEventListener('click', () => {
                    resolvedValue = null;
                    dialog.close();
                });

                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    resolvedValue = select.value;
                    dialog.close();
                });

                dialog.addEventListener('close', () => {
                    dialog.remove();
                    resolve(resolvedValue);
                }, { once: true });

                dialog.showModal();
            });
        },

        askImage(title, placeholder = '', opts = {}) {
            const t = opts.t || resolveMessages();
            return new Promise((resolve) => {
                const dialog = createPulseDialog(opts);
                const form = document.createElement('form');
                form.method = 'dialog';

                const header = document.createElement('div');
                header.className = 'dialog-header';
                header.textContent = String(title ?? t.imageDialogTitle);
                form.appendChild(header);

                const uploadRow = document.createElement('div');
                uploadRow.className = 'dialog-upload-row';

                const fileInput = document.createElement('input');
                fileInput.type = 'file';
                fileInput.accept = 'image/*';
                fileInput.style.display = 'none';

                const uploadBtn = document.createElement('button');
                uploadBtn.type = 'button';
                uploadBtn.className = 'dialog-btn dialog-btn-primary dialog-upload-btn';
                uploadBtn.textContent = t.imageUploadLabel;

                uploadRow.append(fileInput, uploadBtn);
                form.appendChild(uploadRow);

                const dividerEl = document.createElement('div');
                dividerEl.className = 'dialog-body';
                dividerEl.style.marginBottom = '0.5rem';
                dividerEl.style.fontSize = '0.85em';
                dividerEl.textContent = t.imageOrUrl;
                form.appendChild(dividerEl);

                const input = document.createElement('input');
                input.type = 'text';
                input.className = 'dialog-input';
                input.placeholder = String(placeholder ?? t.imagePlaceholder);
                input.value = 'https://';
                form.appendChild(input);

                const actions = document.createElement('div');
                actions.className = 'dialog-actions';

                const cancelBtn = document.createElement('button');
                cancelBtn.type = 'button';
                cancelBtn.className = 'dialog-btn dialog-btn-cancel';
                cancelBtn.dataset.action = 'cancel';
                cancelBtn.textContent = t.cancel;

                const submitBtn = document.createElement('button');
                submitBtn.type = 'submit';
                submitBtn.className = 'dialog-btn dialog-btn-primary';
                submitBtn.textContent = t.submit;

                actions.append(cancelBtn, submitBtn);
                form.appendChild(actions);
                labelPulseDialog(dialog, header, dividerEl);
                dialog.appendChild(form);
                document.body.appendChild(dialog);

                let resolvedResult = null;

                uploadBtn.addEventListener('click', () => {
                    fileInput.click();
                });

                fileInput.addEventListener('change', () => {
                    if (fileInput.files && fileInput.files[0]) {
                        resolvedResult = { file: fileInput.files[0] };
                        dialog.close();
                    }
                });

                cancelBtn.addEventListener('click', () => {
                    resolvedResult = null;
                    dialog.close();
                });

                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    resolvedResult = { url: input.value };
                    dialog.close();
                });

                dialog.addEventListener('close', () => {
                    dialog.remove();
                    resolve(resolvedResult);
                }, { once: true });

                dialog.showModal();
            });
        },

        showShortcuts(opts = {}) {
            const t = opts.t || resolveMessages();
            return new Promise((resolve) => {
                const dialog = createPulseDialog(opts);
                const form = document.createElement('form');
                form.method = 'dialog';

                const header = document.createElement('div');
                header.className = 'dialog-header';
                header.textContent = t.shortcutsTitle;

                const body = document.createElement('div');
                body.className = 'dialog-body';
                const grid = document.createElement('div');
                grid.className = 'shortcuts-grid';

                t.shortcutItems.forEach(s => {
                    const item = document.createElement('div');
                    item.className = 'shortcut-item';
                    const descSpan = document.createElement('span');
                    descSpan.textContent = s.desc;
                    const kbd = document.createElement('kbd');
                    kbd.textContent = s.key;
                    item.append(descSpan, kbd);
                    grid.appendChild(item);
                });

                body.appendChild(grid);

                const actions = document.createElement('div');
                actions.className = 'dialog-actions';
                const okBtn = document.createElement('button');
                okBtn.type = 'submit';
                okBtn.className = 'dialog-btn dialog-btn-primary';
                okBtn.textContent = t.ok;
                actions.appendChild(okBtn);

                form.append(header, body, actions);
                labelPulseDialog(dialog, header, body);
                dialog.appendChild(form);
                document.body.appendChild(dialog);

                dialog.addEventListener('close', () => {
                    dialog.remove();
                    resolve(true);
                }, { once: true });

                dialog.showModal();
            });
        }
    };

    // ---------------------------------------------------------
    // GEMINI GENERATIVE AI CLIENT (Header Auth, Proxy Support & Smart Retries)
    // ---------------------------------------------------------
    const RETRYABLE_STATUSES = new Set([429, 500, 502, 503, 504]);

    async function callGeminiAPI(promptText, configuredKeyOrOptions = '') {
        const opts = (typeof configuredKeyOrOptions === 'object' && configuredKeyOrOptions !== null)
            ? configuredKeyOrOptions
            : { apiKey: configuredKeyOrOptions || '' };

        const t = opts.t || resolveMessages();
        const apiEndpoint = opts.apiEndpoint || '';
        const model = opts.model || 'gemini-2.5-flash';

        if (typeof opts.onAiRequest === 'function') {
            const customOut = await opts.onAiRequest(promptText, { model, apiEndpoint, t, command: opts.command || '' });
            return String(customOut ?? '').replace(/^```[a-z]*\n?/im, '').replace(/```\n?$/im, '').trim();
        }

        let keyToUse = opts.apiKey || (typeof window !== 'undefined' ? window.geminiApiKey : '') || '';
        if (!keyToUse && typeof localStorage !== 'undefined') {
            keyToUse = localStorage.getItem('pulse_gemini_api_key') || '';
        }

        if (!apiEndpoint && !keyToUse) {
            keyToUse = await Dialogs.askInput(
                t.aiKeyRequiredTitle,
                t.aiKeyPlaceholder,
                '',
                t.aiKeyHint,
                { dark: opts.dark, t, inputType: 'password' }
            );
            if (!keyToUse) throw new Error(t.aiNoKeyError);
            if (typeof localStorage !== 'undefined') {
                localStorage.setItem('pulse_gemini_api_key', keyToUse);
            }
            if (typeof window !== 'undefined') {
                window.geminiApiKey = keyToUse;
            }
        }

        const endpoint = apiEndpoint || `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

        const headers = { 'Content-Type': 'application/json' };
        if (opts.apiHeaders) {
            const extraHeaders = typeof opts.apiHeaders === 'function' ? opts.apiHeaders() : opts.apiHeaders;
            if (extraHeaders && typeof extraHeaders === 'object') {
                Object.assign(headers, extraHeaders);
            }
        }
        if (keyToUse) {
            headers['x-goog-api-key'] = keyToUse;
        }

        const payload = {
            contents: [{ parts: [{ text: promptText }] }],
            systemInstruction: {
                parts: [{
                    text: 'You are a strict, world-class HTML text-processing AI assistant for rich text editors.\n\nCRITICAL RULES:\n1. Maintain all existing HTML tags, attributes, links, and structure unless explicitly instructed otherwise.\n2. DO NOT add top-level wrapper tags if they were not in the input.\n3. DO NOT output markdown code blocks (such as ```html ... ```).\n4. Return ONLY valid, clean HTML ready for direct DOM insertion.'
                }]
            }
        };

        const delays = [1000, 2000, 4000];
        let lastError;

        for (let i = 0; i <= delays.length; i++) {
            try {
                const response = await fetch(endpoint, {
                    method: 'POST',
                    headers,
                    body: JSON.stringify(payload)
                });

                if (!response.ok) {
                    const errData = await response.json().catch(() => ({}));
                    const msg = errData.error?.message || `HTTP ${response.status}`;
                    const err = new Error(`${t.aiApiErrorPrefix}: ${msg}`);
                    err.status = response.status;
                    err.retryable = RETRYABLE_STATUSES.has(response.status);
                    throw err;
                }

                const result = await response.json();
                let output = result.candidates?.[0]?.content?.parts?.[0]?.text || result.text || '';
                output = output.replace(/^```[a-z]*\n?/im, '').replace(/```\n?$/im, '').trim();
                return output;
            } catch (err) {
                lastError = err;
                const shouldRetry = (err.retryable !== false) && i < delays.length;
                if (shouldRetry) {
                    await new Promise(res => setTimeout(res, delays[i]));
                } else {
                    break;
                }
            }
        }
        throw new Error(`${t.aiFailedPrefix}: ${lastError.message}`);
    }

    // ---------------------------------------------------------
    // SINGLE-PASS SYNTAX LEXER (No Entity/Placeholder Corruption)
    // ---------------------------------------------------------
    const syntaxSpecs = {
        javascript: [
            ['comment', /\/\/[^\n]*|\/\*[\s\S]*?\*\//y],
            ['string', /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|`(?:\\[\s\S]|[^`\\])*`/y],
            ['keyword', /\b(?:function|const|let|var|if|else|for|while|do|return|new|this|class|extends|super|import|export|from|await|async|try|catch|finally|throw|switch|case|default|break|continue|typeof|instanceof|void|delete|in|of|yield|true|false|null|undefined)\b/y],
            ['number', /\b(?:0x[0-9a-fA-F]+|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)\b/y],
            ['operator', /[=+*/%<>&|!?:-]+/y]
        ],
        typescript: [
            ['comment', /\/\/[^\n]*|\/\*[\s\S]*?\*\//y],
            ['string', /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|`(?:\\[\s\S]|[^`\\])*`/y],
            ['keyword', /\b(?:function|const|let|var|if|else|for|while|do|return|new|this|class|extends|implements|interface|type|enum|namespace|readonly|public|private|protected|abstract|as|is|keyof|infer|super|import|export|from|await|async|try|catch|finally|throw|switch|case|default|break|continue|typeof|instanceof|void|delete|in|of|yield|true|false|null|undefined)\b/y],
            ['number', /\b(?:0x[0-9a-fA-F]+|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)\b/y],
            ['operator', /[=+*/%<>&|!?:-]+/y]
        ],
        css: [
            ['comment', /\/\*[\s\S]*?\*\//y],
            ['string', /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'/y],
            ['keyword', /@(?:media|import|keyframes|font-face|supports|container|layer|charset)\b/y],
            ['attr', /--?[a-zA-Z0-9-]+(?=\s*:)|[a-zA-Z-]+(?=\s*:)/y],
            ['number', /#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|em|rem|%|vh|vw|vmin|vmax|ch|s|ms|deg|rad|fr)?\b/y],
            ['operator', /[{}():;,>~+]/y]
        ],
        html: [
            ['comment', /<!--[\s\S]*?-->/y],
            ['tag', /<\/?[a-zA-Z][a-zA-Z0-9:-]*/y],
            ['tag', /\/?>/y],
            ['attr', /[a-zA-Z_:][a-zA-Z0-9_.:-]*(?=\s*=)/y],
            ['string', /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'/y],
            ['operator', /=/y]
        ],
        php: [
            ['comment', /\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*/y],
            ['string', /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'/y],
            ['keyword', /<\?php|\?>/iy],
            ['keyword', /\b(?:echo|print|if|else|elseif|for|foreach|while|do|switch|case|default|break|continue|function|fn|return|class|extends|implements|interface|public|private|protected|static|abstract|final|new|require|include|require_once|include_once|namespace|use|trait|try|catch|finally|throw|true|false|null|match|readonly)\b/y],
            ['variable', /\$[a-zA-Z_\x7f-\xff][a-zA-Z0-9_\x7f-\xff]*/y],
            ['number', /\b\d+(?:\.\d+)?\b/y],
            ['operator', /[=+*/%<>&|!?.-]+/y]
        ],
        json: [
            ['attr', /"(?:\\[\s\S]|[^"\\])*"(?=\s*:)/y],
            ['string', /"(?:\\[\s\S]|[^"\\])*"/y],
            ['keyword', /\b(?:true|false|null)\b/y],
            ['number', /-?\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b/y],
            ['operator', /[{}\[\]:,]/y]
        ],
        python: [
            ['comment', /#[^\n]*/y],
            ['string', /"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'/y],
            ['keyword', /\b(?:def|class|if|elif|else|for|while|return|import|from|as|try|except|finally|raise|with|pass|break|continue|yield|lambda|async|await|None|True|False|is|not|and|or|in|global|nonlocal|assert|del)\b/y],
            ['number', /\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b/y],
            ['operator', /[=+*/%<>&|!?@:-]+/y]
        ],
        sql: [
            ['comment', /--[^\n]*|\/\*[\s\S]*?\*\//y],
            ['string', /'(?:''|[^'])*'|"(?:""|[^"])*"/y],
            ['keyword', /\b(?:SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|DROP|ALTER|ADD|COLUMN|JOIN|INNER|LEFT|RIGHT|OUTER|FULL|CROSS|ON|AS|AND|OR|NOT|IN|IS|NULL|ORDER|BY|GROUP|HAVING|LIMIT|OFFSET|DISTINCT|UNION|ALL|CASE|WHEN|THEN|ELSE|END|PRIMARY|KEY|FOREIGN|REFERENCES|INDEX|EXISTS|LIKE|ILIKE|BETWEEN|ASC|DESC|COUNT|SUM|AVG|MIN|MAX|COALESCE|CAST|DEFAULT|UNIQUE|CHECK|CONSTRAINT|BEGIN|COMMIT|ROLLBACK)\b/iy],
            ['number', /\b\d+(?:\.\d+)?\b/y],
            ['operator', /[=<>!+\-*/%,;()]+/y]
        ],
        bash: [
            ['comment', /#[^\n]*/y],
            ['string', /"(?:\\[\s\S]|[^"\\])*"|'[^']*'/y],
            ['variable', /\$(?:\{[^}]+\}|[a-zA-Z_][a-zA-Z0-9_]*|[0-9@*#?$!-])/y],
            ['keyword', /\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|exit|export|local|readonly|echo|printf|cd|ls|grep|awk|sed|cat|curl|set|unset)\b/y],
            ['number', /\b\d+\b/y],
            ['operator', /[|&;<>()=]+/y]
        ]
    };

    function scanTokens(text, lang) {
        const rules = lang && syntaxSpecs[lang.toLowerCase()];
        if (!rules) return [{ type: null, value: text }];

        const tokens = [];
        let pos = 0;
        let plainStart = 0;
        const len = text.length;

        while (pos < len) {
            let matched = false;
            for (let r = 0; r < rules.length; r++) {
                const [type, regex] = rules[r];
                regex.lastIndex = pos;
                const m = regex.exec(text);
                if (m && m[0].length > 0) {
                    if (pos > plainStart) {
                        tokens.push({ type: null, value: text.slice(plainStart, pos) });
                    }
                    tokens.push({ type, value: m[0] });
                    pos = regex.lastIndex;
                    plainStart = pos;
                    matched = true;
                    break;
                }
            }
            if (!matched) {
                pos++;
            }
        }

        if (plainStart < len) {
            tokens.push({ type: null, value: text.slice(plainStart) });
        }
        return tokens;
    }

    function buildSearchRegex(searchQuery, useRegex, flags = 'gi') {
        if (!searchQuery) return null;
        try {
            const pattern = useRegex
                ? searchQuery
                : searchQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            return new RegExp(pattern, flags);
        } catch (e) {
            return null;
        }
    }

    function highlightPlainText(rawSegment, searchRegex) {
        if (!searchRegex) return escapeHtml(rawSegment);
        searchRegex.lastIndex = 0;
        let out = '';
        let lastIdx = 0;
        let match;
        while ((match = searchRegex.exec(rawSegment)) !== null) {
            if (match[0].length === 0) {
                if (searchRegex.lastIndex >= rawSegment.length) break;
                searchRegex.lastIndex++;
                continue;
            }
            if (match.index > lastIdx) {
                out += escapeHtml(rawSegment.slice(lastIdx, match.index));
            }
            out += `<mark class="search-match">${escapeHtml(match[0])}</mark>`;
            lastIdx = searchRegex.lastIndex;
        }
        if (lastIdx < rawSegment.length) {
            out += escapeHtml(rawSegment.slice(lastIdx));
        }
        return out;
    }

    function renderLineTokens(lineTokens, searchRegex) {
        if (!lineTokens.length) return '';
        let html = '';
        for (let i = 0; i < lineTokens.length; i++) {
            const tok = lineTokens[i];
            const inner = highlightPlainText(tok.value, searchRegex);
            if (tok.type) {
                html += `<span class="token ${tok.type}">${inner}</span>`;
            } else {
                html += inner;
            }
        }
        return html;
    }

    function splitTokensByLine(tokens) {
        const lines = [[]];
        for (let i = 0; i < tokens.length; i++) {
            const { type, value } = tokens[i];
            const parts = value.split('\n');
            for (let p = 0; p < parts.length; p++) {
                if (p > 0) lines.push([]);
                if (parts[p].length > 0) {
                    lines[lines.length - 1].push({ type, value: parts[p] });
                }
            }
        }
        return lines;
    }

    function tokenizeInline(text, lang) {
        const tokens = scanTokens(String(text ?? ''), lang);
        const lines = splitTokensByLine(tokens);
        return lines.map(lineTokens => renderLineTokens(lineTokens, null)).join('\n');
    }

    function tokenizeText(text, lang, searchQuery = '', useRegex = false) {
        const normalized = String(text ?? '').replace(/\r\n?/g, '\n');
        const tokens = scanTokens(normalized, lang);
        const lines = splitTokensByLine(tokens);
        const searchRegex = buildSearchRegex(searchQuery, useRegex, 'gi');
        return lines
            .map(lineTokens => {
                const lineHtml = renderLineTokens(lineTokens, searchRegex);
                return `<div class="code-line">${lineHtml || '<br>'}</div>`;
            })
            .join('');
    }

    // ---------------------------------------------------------
    // BUILT-IN ZERO-DEPENDENCY MARKDOWN <-> HTML CONVERTER
    // ---------------------------------------------------------
    function renderInlineMarkdown(text) {
        const codeSpans = [];
        // Protect inline code spans first
        let out = text.replace(/`([^`]+)`/g, (_, code) => {
            const idx = codeSpans.length;
            codeSpans.push(`<code>${escapeHtml(code)}</code>`);
            return `\uE000CODE${idx}\uE001`;
        });

        out = escapeHtml(out);

        // Images ![alt](url)
        out = out.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, url) => {
            const safe = sanitizeUrl(url.trim(), { allowDataImage: true });
            if (!safe) return escapeHtml(alt);
            return `<img src="${escapeHtml(safe)}" alt="${alt}" style="max-width: 100%; border-radius: 6px;">`;
        });

        // Links [label](url)
        out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
            const safe = sanitizeUrl(url.trim());
            if (!safe) return label;
            return `<a href="${escapeHtml(safe)}">${label}</a>`;
        });

        // Bold, Italic, Strikethrough
        out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        out = out.replace(/__([^_]+)__/g, '<strong>$1</strong>');
        out = out.replace(/~~([^~]+)~~/g, '<del>$1</del>');
        out = out.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '<em>$1</em>');
        out = out.replace(/(?<!_)_([^_]+)_(?!_)/g, '<em>$1</em>');

        // Restore inline code spans
        out = out.replace(/\uE000CODE(\d+)\uE001/g, (_, idx) => codeSpans[Number(idx)] || '');
        return out;
    }

    function markdownToHtml(md) {
        if (!md || typeof md !== 'string') return '';
        const lines = md.replace(/\r\n?/g, '\n').split('\n');
        const blocks = [];
        let i = 0;

        while (i < lines.length) {
            const line = lines[i];

            // Blank line
            if (!line.trim()) {
                i++;
                continue;
            }

            // Fenced code block
            const fenceMatch = line.match(/^```([a-zA-Z0-9_-]*)\s*$/);
            if (fenceMatch) {
                const lang = fenceMatch[1].toLowerCase();
                const codeLines = [];
                i++;
                while (i < lines.length && !/^```\s*$/.test(lines[i])) {
                    codeLines.push(lines[i]);
                    i++;
                }
                i++; // consume closing fence
                const rawCode = codeLines.join('\n');
                const inner = lang && syntaxSpecs[lang] ? tokenizeInline(rawCode, lang) : escapeHtml(rawCode);
                const cls = lang ? ` class="language-${escapeHtml(lang)}"` : '';
                blocks.push(`<pre><code${cls}>${inner}</code></pre>`);
                continue;
            }

            // Heading
            const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
            if (headingMatch) {
                const level = headingMatch[1].length;
                blocks.push(`<h${level}>${renderInlineMarkdown(headingMatch[2].trim())}</h${level}>`);
                i++;
                continue;
            }

            // Horizontal rule
            if (/^(\*{3,}|-{3,}|_{3,})\s*$/.test(line.trim())) {
                blocks.push('<hr>');
                i++;
                continue;
            }

            // Blockquote
            if (/^>\s?/.test(line)) {
                const quoteLines = [];
                while (i < lines.length && /^>\s?/.test(lines[i])) {
                    quoteLines.push(lines[i].replace(/^>\s?/, ''));
                    i++;
                }
                blocks.push(`<blockquote><p>${quoteLines.map(renderInlineMarkdown).join('<br>')}</p></blockquote>`);
                continue;
            }

            // GFM Table
            if (
                line.includes('|') &&
                i + 1 < lines.length &&
                /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(lines[i + 1])
            ) {
                const splitRow = (row) => row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
                const headers = splitRow(line);
                i += 2;
                const bodyRows = [];
                while (i < lines.length && lines[i].includes('|') && lines[i].trim()) {
                    bodyRows.push(splitRow(lines[i]));
                    i++;
                }
                const thead = `<thead><tr>${headers.map(h => `<th>${renderInlineMarkdown(h)}</th>`).join('')}</tr></thead>`;
                const tbody = `<tbody>${bodyRows.map(r => `<tr>${headers.map((_, idx) => `<td>${renderInlineMarkdown(r[idx] || '')}</td>`).join('')}</tr>`).join('')}</tbody>`;
                blocks.push(`<table class="pulse-table">${thead}${tbody}</table>`);
                continue;
            }

            // Unordered list
            if (/^\s*[-*+]\s+/.test(line)) {
                const items = [];
                while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
                    items.push(`<li>${renderInlineMarkdown(lines[i].replace(/^\s*[-*+]\s+/, ''))}</li>`);
                    i++;
                }
                blocks.push(`<ul>${items.join('')}</ul>`);
                continue;
            }

            // Ordered list
            if (/^\s*\d+\.\s+/.test(line)) {
                const items = [];
                while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
                    items.push(`<li>${renderInlineMarkdown(lines[i].replace(/^\s*\d+\.\s+/, ''))}</li>`);
                    i++;
                }
                blocks.push(`<ol>${items.join('')}</ol>`);
                continue;
            }

            // Paragraph
            const paraLines = [];
            while (
                i < lines.length &&
                lines[i].trim() &&
                !/^(#{1,6}\s|```|>\s?|\s*[-*+]\s+|\s*\d+\.\s+|(\*{3,}|-{3,}|_{3,})\s*$)/.test(lines[i])
            ) {
                paraLines.push(lines[i]);
                i++;
            }
            blocks.push(`<p>${paraLines.map(renderInlineMarkdown).join('<br>')}</p>`);
        }

        return sanitizeHtml(blocks.join('\n'));
    }

    function htmlToMarkdown(html) {
        if (!html || typeof html !== 'string') return '';

        if (typeof DOMParser !== 'undefined') {
            const doc = new DOMParser().parseFromString(html, 'text/html');

            const convertChildren = (el) => Array.from(el.childNodes).map(convertNode).join('');

            const convertNode = (node) => {
                if (node.nodeType === 3) {
                    return node.nodeValue;
                }
                if (node.nodeType !== 1) return '';

                const tag = node.tagName.toUpperCase();
                if (FORBIDDEN_TAGS.has(tag)) return '';

                switch (tag) {
                    case 'H1': return `# ${convertChildren(node).trim()}\n\n`;
                    case 'H2': return `## ${convertChildren(node).trim()}\n\n`;
                    case 'H3': return `### ${convertChildren(node).trim()}\n\n`;
                    case 'H4': return `#### ${convertChildren(node).trim()}\n\n`;
                    case 'H5': return `##### ${convertChildren(node).trim()}\n\n`;
                    case 'H6': return `###### ${convertChildren(node).trim()}\n\n`;
                    case 'P': {
                        const content = convertChildren(node).trim();
                        return content ? `${content}\n\n` : '';
                    }
                    case 'BR': return '\n';
                    case 'HR': return '---\n\n';
                    case 'STRONG':
                    case 'B': {
                        const inner = convertChildren(node);
                        return inner.trim() ? `**${inner}**` : inner;
                    }
                    case 'EM':
                    case 'I': {
                        const inner = convertChildren(node);
                        return inner.trim() ? `*${inner}*` : inner;
                    }
                    case 'DEL':
                    case 'S':
                    case 'STRIKE': {
                        const inner = convertChildren(node);
                        return inner.trim() ? `~~${inner}~~` : inner;
                    }
                    case 'CODE': {
                        if (node.parentElement && node.parentElement.tagName.toUpperCase() === 'PRE') {
                            return node.textContent;
                        }
                        return `\`${node.textContent}\``;
                    }
                    case 'PRE': {
                        const codeEl = node.querySelector('code');
                        const langMatch = codeEl && (codeEl.className || '').match(/language-([a-zA-Z0-9_-]+)/);
                        const lang = langMatch ? langMatch[1] : '';
                        const codeText = (codeEl ? codeEl.textContent : node.textContent).replace(/\n$/, '');
                        return `\`\`\`${lang}\n${codeText}\n\`\`\`\n\n`;
                    }
                    case 'BLOCKQUOTE': {
                        const inner = convertChildren(node).trim();
                        return inner.split('\n').map(l => `> ${l}`).join('\n') + '\n\n';
                    }
                    case 'UL':
                    case 'OL': {
                        const renderList = (listEl, depth) => {
                            const ordered = listEl.tagName.toUpperCase() === 'OL';
                            const pad = '  '.repeat(depth);
                            const out = [];
                            let num = 1;
                            Array.from(listEl.children).forEach(child => {
                                const cTag = child.tagName.toUpperCase();
                                if (cTag === 'UL' || cTag === 'OL') {
                                    const nested = renderList(child, depth + 1);
                                    if (nested) out.push(nested);
                                } else if (cTag === 'LI') {
                                    const inlineParts = [];
                                    const nestedLists = [];
                                    Array.from(child.childNodes).forEach(sub => {
                                        if (sub.nodeType === 1 && (sub.tagName.toUpperCase() === 'UL' || sub.tagName.toUpperCase() === 'OL')) {
                                            nestedLists.push(renderList(sub, depth + 1));
                                        } else {
                                            inlineParts.push(convertNode(sub));
                                        }
                                    });
                                    const prefix = ordered ? `${num++}. ` : '- ';
                                    out.push(`${pad}${prefix}${inlineParts.join('').trim()}`);
                                    nestedLists.filter(Boolean).forEach(nl => out.push(nl));
                                }
                            });
                            return out.join('\n');
                        };
                        return renderList(node, 0) + '\n\n';
                    }
                    case 'A': {
                        const href = sanitizeUrl(node.getAttribute('href') || '');
                        const label = convertChildren(node).trim() || href;
                        return href ? `[${label}](${href})` : label;
                    }
                    case 'IMG': {
                        const src = sanitizeUrl(node.getAttribute('src') || '', { allowDataImage: true });
                        const alt = node.getAttribute('alt') || '';
                        return src ? `![${alt}](${src})` : '';
                    }
                    case 'TABLE': {
                        const rows = Array.from(node.querySelectorAll('tr')).map(tr =>
                            Array.from(tr.children).map(cell => convertChildren(cell).trim().replace(/\n+/g, ' '))
                        );
                        if (!rows.length) return '';
                        const header = `| ${rows[0].join(' | ')} |`;
                        const sep = `| ${rows[0].map(() => '---').join(' | ')} |`;
                        const body = rows.slice(1).map(r => `| ${r.join(' | ')} |`).join('\n');
                        return `${header}\n${sep}${body ? '\n' + body : ''}\n\n`;
                    }
                    case 'DIV': {
                        const content = convertChildren(node).trim();
                        return content ? `${content}\n` : '';
                    }
                    default:
                        return convertChildren(node);
                }
            };

            return convertChildren(doc.body).replace(/\n{3,}/g, '\n\n').trim();
        }

        // Lightweight non-DOM fallback
        return html
            .replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi, (_, n, c) => `${'#'.repeat(Number(n))} ${c.trim()}\n\n`)
            .replace(/<(strong|b)[^>]*>([\s\S]*?)<\/\1>/gi, '**$2**')
            .replace(/<(em|i)[^>]*>([\s\S]*?)<\/\1>/gi, '*$2*')
            .replace(/<(del|s|strike)[^>]*>([\s\S]*?)<\/\1>/gi, '~~$2~~')
            .replace(/<pre[^>]*><code[^>]*class="language-([^"]+)"[^>]*>([\s\S]*?)<\/code><\/pre>/gi, '```$1\n$2\n```\n\n')
            .replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, '`$1`')
            .replace(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, '[$2]($1)')
            .replace(/<img[^>]*src="([^"]+)"[^>]*alt="([^"]*)"[^>]*\/?>/gi, '![$2]($1)')
            .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '- $1\n')
            .replace(/<hr\s*\/?>/gi, '---\n\n')
            .replace(/<br\s*\/?>/gi, '\n')
            .replace(/<\/p>/gi, '\n\n')
            .replace(/<[^>]+>/g, '')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&amp;/g, '&')
            .replace(/&quot;/g, '"')
            .replace(/&#39;/g, "'")
            .replace(/\n{3,}/g, '\n\n')
            .trim();
    }

    // ---------------------------------------------------------
    // CODE MODE CARET & FOLDING HELPERS
    // ---------------------------------------------------------
    function getCodeLinesText(editorEl) {
        const lineEls = editorEl.querySelectorAll(':scope > .code-line');
        if (lineEls.length > 0) {
            return Array.from(lineEls).map(el => el.textContent.replace(/\u200B/g, '')).join('\n');
        }
        return (editorEl.textContent || '').replace(/\r\n?/g, '\n');
    }

    function getCodeCaretOffset(editorEl) {
        const sel = window.getSelection();
        if (!sel || sel.rangeCount === 0) return null;
        const range = sel.getRangeAt(0);
        if (!editorEl.contains(range.startContainer)) return null;

        const lineEls = Array.from(editorEl.querySelectorAll(':scope > .code-line'));
        if (!lineEls.length) {
            const pre = range.cloneRange();
            pre.selectNodeContents(editorEl);
            pre.setEnd(range.startContainer, range.startOffset);
            return pre.toString().length;
        }

        let offset = 0;
        for (let i = 0; i < lineEls.length; i++) {
            const lineEl = lineEls[i];
            if (i > 0) offset += 1; // newline between code-line divs

            if (lineEl === range.startContainer || lineEl.contains(range.startContainer)) {
                const pre = document.createRange();
                pre.selectNodeContents(lineEl);
                pre.setEnd(range.startContainer, range.startOffset);
                return offset + pre.toString().length;
            }
            offset += lineEl.textContent.length;
        }
        return offset;
    }

    function setCodeCaretOffset(editorEl, targetOffset) {
        if (targetOffset == null || targetOffset < 0) return;
        const sel = window.getSelection();
        if (!sel) return;

        const lineEls = Array.from(editorEl.querySelectorAll(':scope > .code-line'));
        if (!lineEls.length) return;

        let remaining = targetOffset;
        for (let i = 0; i < lineEls.length; i++) {
            const lineEl = lineEls[i];
            const lineLen = lineEl.textContent.length;

            if (remaining <= lineLen || i === lineEls.length - 1) {
                const clamped = Math.min(remaining, lineLen);
                const walker = document.createTreeWalker(lineEl, NodeFilter.SHOW_TEXT, null, false);
                let node;
                let acc = 0;
                while ((node = walker.nextNode())) {
                    const nextAcc = acc + node.nodeValue.length;
                    if (clamped <= nextAcc) {
                        const r = document.createRange();
                        r.setStart(node, clamped - acc);
                        r.collapse(true);
                        sel.removeAllRanges();
                        sel.addRange(r);
                        return;
                    }
                    acc = nextAcc;
                }
                // Empty line (<br>)
                const r = document.createRange();
                r.setStart(lineEl, 0);
                r.collapse(true);
                sel.removeAllRanges();
                sel.addRange(r);
                return;
            }
            remaining -= (lineLen + 1); // +1 for newline
        }
    }

    const HTML_VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);

    function findFoldEndLine(linesText, startIdx, lang) {
        const startLine = linesText[startIdx] || '';

        if (lang === 'html') {
            const tagMatch = startLine.match(/<([a-zA-Z][a-zA-Z0-9-]*)(?:\s[^>]*)?>\s*$/);
            if (!tagMatch) return -1;
            const tagName = tagMatch[1].toLowerCase();
            if (HTML_VOID_TAGS.has(tagName) || /\/>\s*$/.test(startLine)) return -1;

            const openRe = new RegExp(`<${tagName}(?:\\s[^>]*)?(?<!/)>`, 'gi');
            const closeRe = new RegExp(`</${tagName}\\s*>`, 'gi');
            let depth = (startLine.match(openRe) || []).length - (startLine.match(closeRe) || []).length;
            if (depth <= 0) return -1;

            for (let i = startIdx + 1; i < linesText.length; i++) {
                const lt = linesText[i];
                depth += (lt.match(openRe) || []).length - (lt.match(closeRe) || []).length;
                if (depth <= 0) return i;
            }
            return -1;
        }

        // Strip string literals and inline comments before counting brackets
        const stripNoise = (s) => s
            .replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)/g, '')
            .replace(/\/\/.*$|#.*$/g, '');

        const first = stripNoise(startLine);
        const startOpens = (first.match(/[{[]/g) || []).length;
        const startCloses = (first.match(/[}\]]/g) || []).length;
        let depth = startOpens - startCloses;
        if (depth <= 0) return -1;

        for (let i = startIdx + 1; i < linesText.length; i++) {
            const cleaned = stripNoise(linesText[i]);
            depth += (cleaned.match(/[{[]/g) || []).length - (cleaned.match(/[}\]]/g) || []).length;
            if (depth <= 0) return i;
        }
        return -1;
    }

    // ---------------------------------------------------------
    // PULSE EDITOR INSTANCE
    // ---------------------------------------------------------
    function initializePulseEditor(toolbarTarget, editorTarget, sourceTarget, optionsOrApiKey = {}) {
        const instanceId = ++instanceCounter;

        // Parse options
        let options = {};
        if (typeof optionsOrApiKey === 'string') {
            options = { apiKey: optionsOrApiKey };
        } else if (typeof optionsOrApiKey === 'object' && optionsOrApiKey !== null) {
            options = { ...optionsOrApiKey };
        }

        let currentApiKey = options.apiKey || '';
        const apiEndpoint = options.apiEndpoint || '';
        const apiHeaders = options.apiHeaders || null;
        const onAiRequest = typeof options.onAiRequest === 'function' ? options.onAiRequest : null;
        const onImageUpload = typeof options.onImageUpload === 'function' ? options.onImageUpload : null;
        const aiModel = options.model || 'gemini-2.5-flash';
        const preset = (options.preset === 'email' || options.preset === 'compact') ? options.preset : 'default';
        const isEmailPreset = preset === 'email';
        const isCompactPreset = preset === 'compact';
        const compactMode = typeof options.compact === 'boolean' ? options.compact : (isEmailPreset || isCompactPreset);
        const sanitizeEnabled = options.sanitize !== false;
        const emailSafe = typeof options.emailSafe === 'boolean' ? options.emailSafe : isEmailPreset;
        const allowCidImages = typeof options.allowCidImages === 'boolean' ? options.allowCidImages : emailSafe;
        const allowBlobImages = typeof options.allowBlobImages === 'boolean' ? options.allowBlobImages : emailSafe;
        const sanitizeOpts = { emailSafe, allowCidImages, allowBlobImages };
        const cleanHtmlInput = (html) => sanitizeEnabled ? sanitizeHtml(html, sanitizeOpts) : String(html ?? '');
        const hasAiBackend = Boolean(currentApiKey || apiEndpoint || onAiRequest);
        const aiEnabled = typeof options.ai === 'boolean'
            ? options.ai
            : (preset === 'default' ? true : hasAiBackend);
        const showThemeToggle = typeof options.showThemeToggle === 'boolean' ? options.showThemeToggle : (preset === 'default');
        const showSourceButton = typeof options.showSourceButton === 'boolean' ? options.showSourceButton : (preset === 'default');
        const themeOption = options.theme || 'auto';
        const contrastOption = options.contrast || 'auto';
        const placeholder = options.placeholder || '';
        const floatingMenuEnabled = options.floatingMenu !== false;
        const statsEnabled = typeof options.stats === 'boolean' ? options.stats : (preset === 'default');
        const t = resolveMessages(options.locale, options.messages);

        // Resolve Elements
        const toolbar = typeof toolbarTarget === 'string' ? document.getElementById(toolbarTarget) : toolbarTarget;
        const editor = typeof editorTarget === 'string' ? document.getElementById(editorTarget) : editorTarget;
        const sourceView = sourceTarget ? (typeof sourceTarget === 'string' ? document.getElementById(sourceTarget) : sourceTarget) : null;

        if (!editor) {
            console.error('PulseEditor: Editor container element not found.');
            return null;
        }

        const abortController = new AbortController();
        const { signal } = abortController;

        if (toolbar) {
            toolbar.classList.add('pulse-editor-toolbar');
            toolbar.setAttribute('role', 'toolbar');
            toolbar.setAttribute('aria-label', t.toolbarAria);
        }
        editor.classList.add('editor-content-area');
        editor.setAttribute('role', 'textbox');
        editor.setAttribute('aria-multiline', 'true');
        editor.setAttribute('aria-label', options.ariaLabel || t.editorAria);
        if (placeholder) {
            editor.setAttribute('placeholder', placeholder);
            editor.setAttribute('data-placeholder', placeholder);
        }

        const container = editor.closest('.editor-container') || editor.parentElement;
        const addedContainerClass = container && !container.classList.contains('editor-container');
        if (addedContainerClass) {
            container.classList.add('editor-container');
        }
        if (compactMode) {
            container.classList.add('pulse-compact');
        }
        if (options.minHeight) {
            container.style.setProperty('--pulse-min-height', String(options.minHeight));
        }
        if (options.maxHeight) {
            container.style.setProperty('--pulse-max-height', String(options.maxHeight));
        }

        if (sourceView) {
            sourceView.classList.add('source-view');
            if (!sourceView.getAttribute('aria-label') && !sourceView.getAttribute('aria-labelledby')) {
                sourceView.setAttribute('aria-label', t.sourceView);
            }
        }

        // Theme & M3 Contrast setup (syncs with GRID Suite host attributes + OS prefers-color-scheme)
        let activeThemeMode = themeOption;
        let activeContrastMode = contrastOption;
        let lastAppliedDark = null;
        const colorSchemeQuery = (typeof window !== 'undefined' && typeof window.matchMedia === 'function')
            ? window.matchMedia('(prefers-color-scheme: dark)')
            : null;

        const resolveAutoDark = () => {
            const hostTheme = detectHostTheme(container);
            if (hostTheme === 'dark') return true;
            if (hostTheme === 'light') return false;
            return !!(colorSchemeQuery && colorSchemeQuery.matches);
        };

        const applyTheme = (mode, emit = false) => {
            activeThemeMode = mode;
            const shouldBeDark = mode === 'dark' || (mode === 'auto' && resolveAutoDark());
            const changed = lastAppliedDark !== shouldBeDark;
            lastAppliedDark = shouldBeDark;
            container.classList.toggle('pulse-theme-dark', shouldBeDark);
            container.classList.toggle('pulse-theme-light', mode === 'light');
            if (emit && (changed || mode !== 'auto')) {
                triggerEvent('themeChange', { isDark: shouldBeDark, theme: mode });
            }
        };

        const applyContrast = (tier, emit = false) => {
            const normalized = (tier === 'standard' || tier === 'medium' || tier === 'high') ? tier : 'auto';
            activeContrastMode = normalized;
            if (normalized === 'auto') {
                container.removeAttribute('data-contrast');
            } else {
                container.setAttribute('data-contrast', normalized);
            }
            if (emit) {
                triggerEvent('contrastChange', {
                    contrast: normalized,
                    resolved: normalized === 'auto' ? (detectHostContrast(container) || 'standard') : normalized
                });
            }
        };

        applyTheme(themeOption, false);
        applyContrast(contrastOption, false);

        if (colorSchemeQuery) {
            const onColorSchemeChange = () => {
                if (activeThemeMode === 'auto') {
                    applyTheme('auto', true);
                }
            };
            if (typeof colorSchemeQuery.addEventListener === 'function') {
                colorSchemeQuery.addEventListener('change', onColorSchemeChange, { signal });
            }
        }

        let hostThemeObserver = null;
        if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined') {
            hostThemeObserver = new MutationObserver(() => {
                if (isDestroyed) return;
                if (activeThemeMode === 'auto') {
                    applyTheme('auto', true);
                }
            });
            const observeOpts = { attributes: true, attributeFilter: ['data-theme', 'data-bs-theme', 'data-contrast', 'class'] };
            if (document.documentElement) hostThemeObserver.observe(document.documentElement, observeOpts);
            if (document.body) hostThemeObserver.observe(document.body, observeOpts);
        }

        // Internal State
        let sourceMode = false;
        let currentLang = options.language || '';
        let searchQuery = '';
        let useRegex = false;
        let currentMatchIndex = 0;
        let isDestroyed = false;
        let selectedImage = null;
        let lastEditorRange = null;
        let foldedStarts = new Set();
        const eventListeners = new Map();

        const isDarkTheme = () => container.classList.contains('pulse-theme-dark');
        const dialogOpts = () => ({
            dark: isDarkTheme(),
            contrast: activeContrastMode !== 'auto' ? activeContrastMode : (detectHostContrast(container) || 'auto'),
            t
        });

        // ---------------------------------------------------------
        // DOM STRUCTURE & SUBCOMPONENTS SETUP
        // ---------------------------------------------------------
        let createdWrapper = false;
        let wrapper = editor.parentElement.classList.contains('editor-main-wrap')
            ? editor.parentElement
            : editor.parentElement.querySelector(':scope > .editor-main-wrap');
        if (!wrapper) {
            wrapper = document.createElement('div');
            wrapper.className = 'editor-main-wrap';
            editor.parentNode.insertBefore(wrapper, editor);
            wrapper.appendChild(editor);
            createdWrapper = true;
        }

        const gutter = document.createElement('div');
        gutter.className = 'pulse-gutter';
        gutter.id = `pulse-gutter-${instanceId}`;
        gutter.style.display = 'none';
        gutter.setAttribute('aria-hidden', 'true');
        wrapper.insertBefore(gutter, editor);

        // Search Panel
        const searchPanel = document.createElement('div');
        searchPanel.id = `pulse-search-${instanceId}`;
        searchPanel.className = 'pulse-search-panel';
        searchPanel.style.display = 'none';
        searchPanel.setAttribute('role', 'search');
        searchPanel.innerHTML = `
            <div class="search-panel-row">
                <input type="text" class="search-panel-input pulse-search-input" placeholder="${escapeHtml(t.searchPlaceholder)}" aria-label="${escapeHtml(t.searchPlaceholder)}">
                <button type="button" class="search-panel-btn pulse-search-prev" title="${escapeHtml(t.searchPrev)}" aria-label="${escapeHtml(t.searchPrev)}">▲</button>
                <button type="button" class="search-panel-btn pulse-search-next" title="${escapeHtml(t.searchNext)}" aria-label="${escapeHtml(t.searchNext)}">▼</button>
                <button type="button" class="search-panel-close pulse-search-close" title="${escapeHtml(t.close)}" aria-label="${escapeHtml(t.close)}">×</button>
            </div>
            <div class="search-panel-row">
                <input type="text" class="search-panel-input pulse-replace-input" placeholder="${escapeHtml(t.replacePlaceholder)}" aria-label="${escapeHtml(t.replacePlaceholder)}">
                <button type="button" class="search-panel-btn pulse-replace-btn">${escapeHtml(t.replace)}</button>
                <button type="button" class="search-panel-btn pulse-replace-all-btn">${escapeHtml(t.replaceAll)}</button>
            </div>
            <div class="search-panel-row search-panel-meta">
                <label class="search-panel-check">
                    <input type="checkbox" class="pulse-search-regex"> RegExp
                </label>
                <span class="pulse-search-count">0/0</span>
            </div>
        `;
        container.appendChild(searchPanel);

        // Floating Bubble Selection Toolbar
        let floatingToolbar = null;
        if (floatingMenuEnabled) {
            floatingToolbar = document.createElement('div');
            floatingToolbar.className = 'pulse-floating-toolbar';
            floatingToolbar.setAttribute('role', 'toolbar');
            floatingToolbar.setAttribute('aria-label', t.floatingToolbarAria);
            floatingToolbar.innerHTML = `
                <button type="button" class="btn" data-command="bold" title="${escapeHtml(t.bold)}" aria-label="${escapeHtml(t.bold)}">${ICONS.bold}</button>
                <button type="button" class="btn" data-command="italic" title="${escapeHtml(t.italic)}" aria-label="${escapeHtml(t.italic)}">${ICONS.italic}</button>
                <button type="button" class="btn" data-command="underline" title="${escapeHtml(t.underline)}" aria-label="${escapeHtml(t.underline)}">${ICONS.underline}</button>
                <button type="button" class="btn" data-command="createLink" title="${escapeHtml(t.link)}" aria-label="${escapeHtml(t.link)}">${ICONS.link}</button>
                ${aiEnabled ? `<span class="toolbar-divider"></span><button type="button" class="btn btn-magic" data-command="ai-custom" title="${escapeHtml(t.aiAskTitle)}" aria-label="${escapeHtml(t.aiAskTitle)}">${ICONS.magic}<span>${escapeHtml(t.ai)}</span></button>` : ''}
            `;
            container.appendChild(floatingToolbar);
        }

        // Image Controls Toolbar (mounted OUTSIDE editor on container to avoid DOM pollution!)
        const imageToolbar = document.createElement('div');
        imageToolbar.className = 'pulse-image-toolbar';
        imageToolbar.setAttribute('role', 'toolbar');
        imageToolbar.setAttribute('aria-label', t.imageToolbarAria);
        imageToolbar.innerHTML = `
            <button type="button" class="btn" data-size="25%">25%</button>
            <button type="button" class="btn" data-size="50%">50%</button>
            <button type="button" class="btn" data-size="100%">100%</button>
            <span class="toolbar-divider"></span>
            <button type="button" class="btn" data-align="inline">${escapeHtml(t.imgInline)}</button>
            <button type="button" class="btn" data-align="left">${escapeHtml(t.imgLeft)}</button>
            <button type="button" class="btn" data-align="center">${escapeHtml(t.imgCenter)}</button>
            <button type="button" class="btn" data-align="right">${escapeHtml(t.imgRight)}</button>
            <span class="toolbar-divider"></span>
            <button type="button" class="btn btn-danger" data-action="delete">${escapeHtml(t.imgDelete)}</button>
        `;
        container.appendChild(imageToolbar);

        // Status Bar
        let statusBar = null;
        if (statsEnabled) {
            statusBar = document.createElement('div');
            statusBar.className = 'pulse-status-bar';
            statusBar.innerHTML = `
                <div class="pulse-status-stats">
                    <span class="pulse-stat-words">0 ${escapeHtml(t.wordPlural)}</span>
                    <span class="pulse-stat-chars">0 ${escapeHtml(t.charPlural)}</span>
                    <span class="pulse-stat-reading">0 ${escapeHtml(t.readingTime)}</span>
                </div>
                <div class="pulse-status-info">
                    <span class="pulse-status-badge pulse-mode-badge">${escapeHtml(currentLang ? currentLang.toUpperCase() : t.richTextBadge)}</span>
                </div>
            `;
            container.appendChild(statusBar);
        }

        if (editor.getAttribute('contenteditable') !== 'true') {
            editor.setAttribute('contenteditable', 'true');
        }
        try {
            document.execCommand('defaultParagraphSeparator', false, 'p');
        } catch (e) {}

        // ---------------------------------------------------------
        // TOOLBAR COMMANDS CONFIGURATION (default | email | compact presets)
        // ---------------------------------------------------------
        const aiDropdownGroup = {
            type: 'dropdown',
            mainButton: { svg: ICONS.magic, command: 'ai-custom', title: t.aiAskTitle, type: 'custom', class: 'btn-magic dropdown-main', text: t.ai },
            items: [
                { svg: ICONS.grammar, text: t.aiGrammar, command: 'ai-grammar', title: t.aiGrammarTitle, type: 'custom', class: 'btn-ai-preset' },
                { svg: ICONS.expand, text: t.aiExpand, command: 'ai-expand', title: t.aiExpandTitle, type: 'custom', class: 'btn-ai-preset' },
                { svg: ICONS.tone, text: t.aiTone, command: 'ai-tone', title: t.aiToneTitle, type: 'custom', class: 'btn-ai-preset' },
                { svg: ICONS.summarize, text: t.aiSummarize, command: 'ai-summarize', title: t.aiSummarizeTitle, type: 'custom', class: 'btn-ai-preset' },
                { svg: ICONS.translate, text: t.aiTranslate, command: 'ai-translate', title: t.aiTranslateTitle, type: 'custom', class: 'btn-ai-preset' },
                ...(isEmailPreset ? [] : [
                    { svg: ICONS.seo, text: t.aiSeo, command: 'ai-seo', title: t.aiSeoTitle, type: 'custom', class: 'btn-ai-preset' },
                    { svg: ICONS.tags, text: t.aiTags, command: 'ai-tags', title: t.aiTagsTitle, type: 'custom', class: 'btn-ai-preset' }
                ])
            ]
        };

        const tableDropdownGroup = {
            type: 'dropdown',
            mainButton: { svg: ICONS.table, command: 'table-insert', title: t.tableInsert, type: 'custom' },
            items: [
                { svg: ICONS.table, text: t.tableInsert3x3, command: 'table-insert', title: t.tableInsert, type: 'custom' },
                { svg: ICONS.table, text: t.tableRowAbove, command: 'table-insert-row-above', title: t.tableRowAbove, type: 'custom' },
                { svg: ICONS.table, text: t.tableRowBelow, command: 'table-insert-row-below', title: t.tableRowBelow, type: 'custom' },
                { svg: ICONS.table, text: t.tableColLeft, command: 'table-insert-col-left', title: t.tableColLeft, type: 'custom' },
                { svg: ICONS.table, text: t.tableColRight, command: 'table-insert-col-right', title: t.tableColRight, type: 'custom' },
                { svg: ICONS.table, text: t.tableDeleteRow, command: 'table-delete-row', title: t.tableDeleteRow, type: 'custom' },
                { svg: ICONS.table, text: t.tableDeleteCol, command: 'table-delete-col', title: t.tableDeleteCol, type: 'custom' },
                { svg: ICONS.table, text: t.tableDelete, command: 'table-delete-table', title: t.tableDelete, type: 'custom' }
            ]
        };

        const emailCommands = [
            ...(aiEnabled ? [aiDropdownGroup, { divider: true }] : []),
            { svg: ICONS.bold, command: 'bold', title: t.bold, type: 'state' },
            { svg: ICONS.italic, command: 'italic', title: t.italic, type: 'state' },
            { svg: ICONS.underline, command: 'underline', title: t.underline, type: 'state' },
            { svg: ICONS.strike, command: 'strikeThrough', title: t.strike, type: 'state' },
            { svg: ICONS.color, command: 'foreColor', title: t.foreColor, type: 'custom' },
            { divider: true },
            { svg: ICONS.ul, command: 'insertUnorderedList', title: t.ul, type: 'state' },
            { svg: ICONS.ol, command: 'insertOrderedList', title: t.ol, type: 'state' },
            { svg: ICONS.outdent, command: 'outdent', title: t.outdent, type: 'action' },
            { svg: ICONS.indent, command: 'indent', title: t.indent, type: 'action' },
            { svg: ICONS.quote, command: 'formatBlock', value: 'BLOCKQUOTE', title: t.quote, type: 'value' },
            { divider: true },
            { svg: ICONS.left, command: 'justifyLeft', title: t.alignLeft, type: 'state' },
            { svg: ICONS.center, command: 'justifyCenter', title: t.alignCenter, type: 'state' },
            { svg: ICONS.right, command: 'justifyRight', title: t.alignRight, type: 'state' },
            { divider: true },
            { svg: ICONS.link, command: 'createLink', title: t.link, type: 'action' },
            { svg: ICONS.unlink, command: 'unlink', title: t.unlink, type: 'action' },
            { svg: ICONS.image, command: 'insertImage', title: t.image, type: 'action' },
            tableDropdownGroup,
            { svg: ICONS.clear, command: 'removeFormat', title: t.removeFormat, type: 'action' },
            { divider: true },
            { svg: ICONS.undo, command: 'undo', title: t.undo, type: 'action' },
            { svg: ICONS.redo, command: 'redo', title: t.redo, type: 'action' },
            ...(showThemeToggle ? [{ svg: ICONS.theme, command: 'toggleTheme', title: t.themeToggle, type: 'action' }] : []),
            ...(sourceView && showSourceButton ? [{ svg: ICONS.source, command: 'toggleSource', title: t.sourceView, type: 'action' }] : [])
        ];

        const compactCommands = [
            ...(aiEnabled ? [aiDropdownGroup, { divider: true }] : []),
            { svg: ICONS.bold, command: 'bold', title: t.bold, type: 'state' },
            { svg: ICONS.italic, command: 'italic', title: t.italic, type: 'state' },
            { svg: ICONS.underline, command: 'underline', title: t.underline, type: 'state' },
            { svg: ICONS.color, command: 'foreColor', title: t.foreColor, type: 'custom' },
            { divider: true },
            { svg: ICONS.h2, command: 'formatBlock', value: 'H2', title: t.h2, type: 'value' },
            { svg: ICONS.h3, command: 'formatBlock', value: 'H3', title: t.h3, type: 'value' },
            { svg: ICONS.p, command: 'formatBlock', value: 'P', title: t.p, type: 'value' },
            { svg: ICONS.quote, command: 'formatBlock', value: 'BLOCKQUOTE', title: t.quote, type: 'value' },
            { divider: true },
            { svg: ICONS.ul, command: 'insertUnorderedList', title: t.ul, type: 'state' },
            { svg: ICONS.ol, command: 'insertOrderedList', title: t.ol, type: 'state' },
            { svg: ICONS.outdent, command: 'outdent', title: t.outdent, type: 'action' },
            { svg: ICONS.indent, command: 'indent', title: t.indent, type: 'action' },
            { divider: true },
            { svg: ICONS.link, command: 'createLink', title: t.link, type: 'action' },
            { svg: ICONS.image, command: 'insertImage', title: t.image, type: 'action' },
            tableDropdownGroup,
            { svg: ICONS.clear, command: 'removeFormat', title: t.removeFormat, type: 'action' },
            { divider: true },
            { svg: ICONS.undo, command: 'undo', title: t.undo, type: 'action' },
            { svg: ICONS.redo, command: 'redo', title: t.redo, type: 'action' },
            ...(showThemeToggle ? [{ svg: ICONS.theme, command: 'toggleTheme', title: t.themeToggle, type: 'action' }] : []),
            ...(sourceView && showSourceButton ? [{ svg: ICONS.source, command: 'toggleSource', title: t.sourceView, type: 'action' }] : [])
        ];

        const defaultCommands = [
            // Group 1: Generative AI Assistant
            ...(aiEnabled ? [aiDropdownGroup, { divider: true }] : []),

            // Group 2: Basic Formatting
            { svg: ICONS.bold, command: 'bold', title: t.bold, type: 'state' },
            { svg: ICONS.italic, command: 'italic', title: t.italic, type: 'state' },
            { svg: ICONS.underline, command: 'underline', title: t.underline, type: 'state' },
            { svg: ICONS.strike, command: 'strikeThrough', title: t.strike, type: 'state' },
            { divider: true },

            // Group 3: Headings & Paragraphs
            { svg: ICONS.h1, command: 'formatBlock', value: 'H1', title: t.h1, type: 'value' },
            { svg: ICONS.h2, command: 'formatBlock', value: 'H2', title: t.h2, type: 'value' },
            { svg: ICONS.h3, command: 'formatBlock', value: 'H3', title: t.h3, type: 'value' },
            { svg: ICONS.p, command: 'formatBlock', value: 'P', title: t.p, type: 'value' },
            { svg: ICONS.quote, command: 'formatBlock', value: 'BLOCKQUOTE', title: t.quote, type: 'value' },
            { divider: true },

            // Group 4: Lists & Alignment
            { svg: ICONS.ul, command: 'insertUnorderedList', title: t.ul, type: 'state' },
            { svg: ICONS.ol, command: 'insertOrderedList', title: t.ol, type: 'state' },
            { svg: ICONS.outdent, command: 'outdent', title: t.outdent, type: 'action' },
            { svg: ICONS.indent, command: 'indent', title: t.indent, type: 'action' },
            { svg: ICONS.left, command: 'justifyLeft', title: t.alignLeft, type: 'state' },
            { svg: ICONS.center, command: 'justifyCenter', title: t.alignCenter, type: 'state' },
            { svg: ICONS.right, command: 'justifyRight', title: t.alignRight, type: 'state' },
            { divider: true },

            // Group 5: Insertions
            { svg: ICONS.link, command: 'createLink', title: t.link, type: 'action' },
            { svg: ICONS.unlink, command: 'unlink', title: t.unlink, type: 'action' },
            { svg: ICONS.image, command: 'insertImage', title: t.image, type: 'action' },
            tableDropdownGroup,
            { svg: ICONS.code, command: 'insertCodeBlock', title: t.codeBlock, type: 'custom' },
            { svg: ICONS.color, command: 'foreColor', title: t.foreColor, type: 'custom' },
            { svg: ICONS.hr, command: 'insertHorizontalRule', title: t.hr, type: 'action' },
            { svg: ICONS.clear, command: 'removeFormat', title: t.removeFormat, type: 'action' },
            { divider: true },

            // Group 6: History
            { svg: ICONS.undo, command: 'undo', title: t.undo, type: 'action' },
            { svg: ICONS.redo, command: 'redo', title: t.redo, type: 'action' },
            { divider: true },

            // Group 7: Markdown, Search, Theme, Shortcuts, Fullscreen & Source
            {
                type: 'dropdown',
                mainButton: { svg: ICONS.markdown, command: 'markdown-import', title: t.markdownMenu, type: 'custom' },
                items: [
                    { svg: ICONS.markdown, text: t.markdownImport, command: 'markdown-import', title: t.markdownImportTitle, type: 'custom' },
                    { svg: ICONS.markdown, text: t.markdownExport, command: 'markdown-export', title: t.markdownExportTitle, type: 'custom' }
                ]
            },
            { svg: ICONS.search, command: 'toggleSearch', title: t.search, type: 'action' },
            ...(showThemeToggle ? [{ svg: ICONS.theme, command: 'toggleTheme', title: t.themeToggle, type: 'action' }] : []),
            { svg: ICONS.help, command: 'showShortcuts', title: t.shortcuts, type: 'action' },
            { svg: ICONS.maximize, command: 'toggleFullscreen', title: t.fullscreenEnter, type: 'action' },
            ...(sourceView && showSourceButton ? [{ svg: ICONS.source, command: 'toggleSource', title: t.sourceView, type: 'action' }] : [])
        ];

        const presetCommands = isEmailPreset ? emailCommands : (isCompactPreset ? compactCommands : defaultCommands);
        const commands = Array.isArray(options.buttons) ? options.buttons : presetCommands;

        const closeAllDropdowns = () => {
            if (!toolbar) return;
            toolbar.querySelectorAll('.pulse-editor-dropdown-content.show, .pulse-color-popover.show').forEach(d => d.classList.remove('show'));
            toolbar.querySelectorAll('.btn-dropdown-toggle[aria-expanded="true"], .btn-color-trigger[aria-expanded="true"]').forEach(b => b.setAttribute('aria-expanded', 'false'));
        };

        // Single scoped document click listener for closing dropdowns & image selection
        document.addEventListener('click', (e) => {
            if (toolbar && !toolbar.contains(e.target)) {
                closeAllDropdowns();
            }
            if (selectedImage && e.target !== selectedImage && !imageToolbar.contains(e.target)) {
                deselectImage();
            }
        }, { signal });

        // ---------------------------------------------------------
        // TOOLBAR BUTTON CREATOR (Preserves Selection AND Keyboard Accessible)
        // ---------------------------------------------------------
        const bindToolbarAction = (btn, handler) => {
            // Prevent stealing focus/selection from contenteditable on mouse click
            btn.addEventListener('mousedown', (e) => {
                e.preventDefault();
            }, { signal });
            // Execute on click so both mouse clicks AND keyboard Enter/Space work!
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                handler(e);
            }, { signal });
        };

        const createButton = (config) => {
            if (config.divider) {
                const divider = document.createElement('span');
                divider.className = 'toolbar-divider';
                divider.setAttribute('aria-hidden', 'true');
                return divider;
            }

            if (config.type === 'dropdown') {
                const dropdownContainer = document.createElement('div');
                dropdownContainer.className = 'pulse-editor-dropdown';

                const buttonGroup = document.createElement('div');
                buttonGroup.className = 'pulse-editor-dropdown-group';

                const mainBtnConfig = config.mainButton;
                const mainButton = document.createElement('button');
                mainButton.type = 'button';
                mainButton.className = mainBtnConfig.class ? `btn ${mainBtnConfig.class}` : 'btn';
                mainButton.title = mainBtnConfig.title;
                mainButton.setAttribute('aria-label', mainBtnConfig.title);
                mainButton.dataset.command = mainBtnConfig.command;

                let mainContent = mainBtnConfig.svg || '';
                if (mainBtnConfig.text) mainContent += `<span>${escapeHtml(mainBtnConfig.text)}</span>`;
                mainButton.innerHTML = mainContent;

                bindToolbarAction(mainButton, () => {
                    closeAllDropdowns();
                    handleCommand(mainBtnConfig.command, mainBtnConfig);
                });

                const toggleButton = document.createElement('button');
                toggleButton.type = 'button';
                toggleButton.className = 'btn btn-dropdown-toggle';
                toggleButton.setAttribute('aria-haspopup', 'menu');
                toggleButton.setAttribute('aria-expanded', 'false');
                toggleButton.setAttribute('aria-label', `${mainBtnConfig.title} - ${t.dropdownToggleAria}`);
                toggleButton.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

                const dropdownContent = document.createElement('div');
                dropdownContent.className = 'pulse-editor-dropdown-content';
                dropdownContent.setAttribute('role', 'menu');

                config.items.forEach(itemConfig => {
                    const itemBtn = document.createElement('button');
                    itemBtn.type = 'button';
                    itemBtn.className = itemConfig.class ? `btn ${itemConfig.class}` : 'btn';
                    itemBtn.title = itemConfig.title;
                    itemBtn.setAttribute('role', 'menuitem');
                    itemBtn.dataset.command = itemConfig.command;

                    let itemContent = itemConfig.svg || '';
                    if (itemConfig.text) itemContent += `<span>${escapeHtml(itemConfig.text)}</span>`;
                    itemBtn.innerHTML = itemContent;

                    bindToolbarAction(itemBtn, () => {
                        closeAllDropdowns();
                        handleCommand(itemConfig.command, itemConfig);
                    });
                    dropdownContent.appendChild(itemBtn);
                });

                toggleButton.addEventListener('mousedown', (e) => {
                    e.preventDefault();
                }, { signal });

                toggleButton.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const isShown = dropdownContent.classList.contains('show');
                    closeAllDropdowns();
                    if (!isShown) {
                        dropdownContent.classList.add('show');
                        toggleButton.setAttribute('aria-expanded', 'true');
                    }
                }, { signal });

                dropdownContainer.addEventListener('keydown', (e) => {
                    const isOpen = dropdownContent.classList.contains('show');
                    if (e.key === 'Escape' && isOpen) {
                        e.preventDefault();
                        closeAllDropdowns();
                        toggleButton.focus();
                        return;
                    }
                    if (!isOpen) return;
                    const items = Array.from(dropdownContent.querySelectorAll('[role="menuitem"]:not(:disabled)'));
                    if (!items.length) return;
                    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                        e.preventDefault();
                        const idx = items.indexOf(document.activeElement);
                        const nextIdx = e.key === 'ArrowDown'
                            ? (idx < 0 ? 0 : (idx + 1) % items.length)
                            : (idx <= 0 ? items.length - 1 : idx - 1);
                        items[nextIdx].focus();
                    }
                }, { signal });

                buttonGroup.appendChild(mainButton);
                buttonGroup.appendChild(toggleButton);
                dropdownContainer.appendChild(buttonGroup);
                dropdownContainer.appendChild(dropdownContent);
                return dropdownContainer;
            }

            const button = document.createElement('button');
            button.type = 'button';
            button.className = config.class ? `btn ${config.class}` : 'btn';
            button.title = config.title;
            button.setAttribute('aria-label', config.title);
            button.dataset.command = config.command;
            if (config.value) button.dataset.value = config.value;
            if (config.type === 'state' || config.type === 'value') {
                button.setAttribute('aria-pressed', 'false');
            }

            let content = config.svg || '';
            if (config.text) content += `<span>${escapeHtml(config.text)}</span>`;
            button.innerHTML = content;

            if (config.command === 'foreColor') {
                const colorWrap = document.createElement('div');
                colorWrap.className = 'pulse-editor-dropdown pulse-color-dropdown';

                button.classList.add('btn-color-trigger');
                button.setAttribute('aria-haspopup', 'true');
                button.setAttribute('aria-expanded', 'false');
                button.innerHTML = `${content}<span class="pulse-color-indicator" aria-hidden="true"></span>`;

                const indicator = button.querySelector('.pulse-color-indicator');
                let savedColorRange = null;

                const captureColorRange = () => {
                    const sel = window.getSelection();
                    if (sel && sel.rangeCount > 0 && editor.contains(sel.getRangeAt(0).commonAncestorContainer)) {
                        savedColorRange = sel.getRangeAt(0).cloneRange();
                        lastEditorRange = savedColorRange.cloneRange();
                    } else if (lastEditorRange && editor.contains(lastEditorRange.commonAncestorContainer)) {
                        savedColorRange = lastEditorRange.cloneRange();
                    }
                };

                const restoreColorRange = () => {
                    editor.focus();
                    if (savedColorRange && editor.contains(savedColorRange.commonAncestorContainer)) {
                        const sel = window.getSelection();
                        sel.removeAllRanges();
                        sel.addRange(savedColorRange);
                    }
                };

                const applyPickedColor = (colorVal, closeAfter = false) => {
                    if (sourceMode || currentLang) return;
                    restoreColorRange();
                    applyForeColorValue(colorVal);
                    // Re-capture active selection so picking multiple swatches/dragging custom color keeps targeting the same text
                    const sel = window.getSelection();
                    if (sel && sel.rangeCount > 0 && editor.contains(sel.getRangeAt(0).commonAncestorContainer)) {
                        savedColorRange = sel.getRangeAt(0).cloneRange();
                        lastEditorRange = savedColorRange.cloneRange();
                    }
                    if (indicator) {
                        indicator.style.backgroundColor = colorVal || '';
                    }
                    if (closeAfter) {
                        closeAllDropdowns();
                    }
                    syncContent();
                    updateToolbarState();
                };

                const popover = document.createElement('div');
                popover.className = 'pulse-color-popover';
                popover.setAttribute('role', 'dialog');
                popover.setAttribute('aria-label', config.title || t.foreColor);

                const headerEl = document.createElement('div');
                headerEl.className = 'pulse-color-header';
                headerEl.textContent = config.title || t.foreColor;
                popover.appendChild(headerEl);

                const swatchGrid = document.createElement('div');
                swatchGrid.className = 'pulse-color-grid';
                const swatches = [
                    { hex: '#142422', name: 'Deep Pine' },
                    { hex: '#455e5a', name: 'Muted Pine' },
                    { hex: '#0f766e', name: 'GRID Teal' },
                    { hex: '#047857', name: 'GRID Emerald' },
                    { hex: '#1d4ed8', name: 'Cobalt Blue' },
                    { hex: '#6d28d9', name: 'Violet' },
                    { hex: '#b91c1c', name: 'Crimson' },
                    { hex: '#b45309', name: 'Amber' },
                    { hex: '#0284c7', name: 'Aqua Blue' },
                    { hex: '#2dd4bf', name: 'Bright Teal' },
                    { hex: '#34d399', name: 'Bright Emerald' },
                    { hex: '#38bdf8', name: 'Sky Blue' },
                    { hex: '#fbbf24', name: 'Gold' },
                    { hex: '#f87171', name: 'Coral Red' }
                ];

                swatches.forEach(({ hex, name }) => {
                    const sw = document.createElement('button');
                    sw.type = 'button';
                    sw.className = 'pulse-color-swatch';
                    sw.dataset.color = hex;
                    sw.title = `${name} (${hex})`;
                    sw.setAttribute('aria-label', `${name} ${hex}`);
                    sw.style.backgroundColor = hex;
                    bindToolbarAction(sw, () => {
                        customInput.value = hex;
                        hexLabel.textContent = hex.toUpperCase();
                        applyPickedColor(hex, true);
                    });
                    swatchGrid.appendChild(sw);
                });
                popover.appendChild(swatchGrid);

                const footerEl = document.createElement('div');
                footerEl.className = 'pulse-color-footer';

                const customLabel = document.createElement('label');
                customLabel.className = 'pulse-color-custom';

                const customInput = document.createElement('input');
                customInput.type = 'color';
                customInput.className = 'pulse-color-native';
                customInput.value = '#0f766e';
                customInput.setAttribute('aria-label', `${t.foreColor} — ${t.foreColorCustom}`);

                const hexLabel = document.createElement('span');
                hexLabel.className = 'pulse-color-hex';
                hexLabel.textContent = '#0F766E';

                customLabel.append(customInput, hexLabel);

                // Native color input is OUTSIDE the trigger <button> and stops propagation cleanly
                customInput.addEventListener('click', (e) => {
                    e.stopPropagation();
                    captureColorRange();
                }, { signal });

                const onNativeColorPick = (e) => {
                    const val = e.target.value;
                    hexLabel.textContent = val.toUpperCase();
                    applyPickedColor(val, false);
                };
                customInput.addEventListener('input', onNativeColorPick, { signal });
                customInput.addEventListener('change', onNativeColorPick, { signal });

                const resetBtn = document.createElement('button');
                resetBtn.type = 'button';
                resetBtn.className = 'pulse-color-reset';
                resetBtn.textContent = t.foreColorReset;
                bindToolbarAction(resetBtn, () => {
                    applyPickedColor(null, true);
                });

                footerEl.append(customLabel, resetBtn);
                popover.appendChild(footerEl);

                button.addEventListener('mousedown', (e) => {
                    e.preventDefault();
                    captureColorRange();
                }, { signal });

                const alignPopoverToContainer = (pop) => {
                    pop.style.insetInlineStart = '';
                    pop.style.insetInlineEnd = '';
                    const popRect = pop.getBoundingClientRect();
                    const contRect = container.getBoundingClientRect();
                    if (popRect.right > contRect.right - 8) {
                        pop.style.insetInlineStart = 'auto';
                        pop.style.insetInlineEnd = '0';
                        const flippedRect = pop.getBoundingClientRect();
                        if (flippedRect.left < contRect.left + 8) {
                            pop.style.insetInlineEnd = '';
                            pop.style.insetInlineStart = `${Math.max(0, contRect.left + 8 - pop.parentElement.getBoundingClientRect().left)}px`;
                        }
                    }
                };

                button.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (sourceMode || currentLang) return;
                    captureColorRange();
                    const isShown = popover.classList.contains('show');
                    closeAllDropdowns();
                    if (!isShown) {
                        popover.classList.add('show');
                        button.setAttribute('aria-expanded', 'true');
                        alignPopoverToContainer(popover);
                    }
                }, { signal });

                colorWrap.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape' && popover.classList.contains('show')) {
                        e.preventDefault();
                        closeAllDropdowns();
                        button.focus();
                    }
                }, { signal });

                colorWrap.append(button, popover);
                return colorWrap;
            } else {
                bindToolbarAction(button, () => {
                    handleCommand(config.command, config);
                });
            }

            return button;
        };

        if (toolbar) {
            toolbar.innerHTML = '';
            commands.forEach(cmd => toolbar.appendChild(createButton(cmd)));
        }

        // Setup Floating Toolbar Events
        if (floatingToolbar) {
            floatingToolbar.querySelectorAll('.btn').forEach(btn => {
                bindToolbarAction(btn, () => {
                    const cmd = btn.dataset.command;
                    handleCommand(cmd, { command: cmd });
                });
            });
        }

        // ---------------------------------------------------------
        // TEXT COLOR HELPER (Preserves Selection & Supports Clean Theme Reset)
        // ---------------------------------------------------------
        const applyForeColorValue = (colorVal) => {
            if (!colorVal) {
                // Reset text color to theme-adaptive default without baking #000000 into dark mode
                const sel = window.getSelection();
                if (sel && sel.rangeCount > 0 && !sel.isCollapsed && editor.contains(sel.getRangeAt(0).commonAncestorContainer)) {
                    const range = sel.getRangeAt(0);
                    const frag = range.extractContents();
                    const stripColor = (rootNode) => {
                        rootNode.querySelectorAll('[style], font[color]').forEach(el => {
                            if (el.tagName === 'FONT') {
                                el.removeAttribute('color');
                            }
                            if (el.style && el.style.color) {
                                el.style.removeProperty('color');
                                if (!el.getAttribute('style') || !el.getAttribute('style').trim()) {
                                    el.removeAttribute('style');
                                }
                            }
                            if ((el.tagName === 'SPAN' || el.tagName === 'FONT') && el.attributes.length === 0) {
                                const parent = el.parentNode;
                                if (parent) {
                                    while (el.firstChild) parent.insertBefore(el.firstChild, el);
                                    el.remove();
                                }
                            }
                        });
                    };
                    stripColor(frag);
                    const wrapSpan = document.createElement('span');
                    wrapSpan.appendChild(frag);
                    range.insertNode(wrapSpan);
                    // Unwrap helper span while keeping selection over restored nodes
                    const newRange = document.createRange();
                    const first = wrapSpan.firstChild;
                    const last = wrapSpan.lastChild;
                    const parent = wrapSpan.parentNode;
                    if (parent && first && last) {
                        while (wrapSpan.firstChild) parent.insertBefore(wrapSpan.firstChild, wrapSpan);
                        wrapSpan.remove();
                        newRange.setStartBefore(first);
                        newRange.setEndAfter(last);
                        sel.removeAllRanges();
                        sel.addRange(newRange);
                    }
                    // Also clear color on an enclosing single colored span/font if entire text was inside it
                    let anc = newRange.commonAncestorContainer;
                    if (anc && anc.nodeType === 3) anc = anc.parentNode;
                    while (anc && anc !== editor && editor.contains(anc)) {
                        if ((anc.tagName === 'FONT' && anc.hasAttribute('color')) || (anc.tagName === 'SPAN' && anc.style && anc.style.color)) {
                            if (anc.textContent === sel.toString()) {
                                anc.removeAttribute('color');
                                if (anc.style) anc.style.removeProperty('color');
                                if (anc.getAttribute('style') === '') anc.removeAttribute('style');
                            }
                        }
                        anc = anc.parentNode;
                    }
                }
                return;
            }
            try {
                document.execCommand('styleWithCSS', false, true);
            } catch (e) {}
            document.execCommand('foreColor', false, colorVal);
            try {
                document.execCommand('styleWithCSS', false, false);
            } catch (e) {}
        };

        // ---------------------------------------------------------
        // INDENT MORE / INDENT LESS (Paragraphs, Blocks & Nested Lists)
        // ---------------------------------------------------------
        const INDENT_STEP_PX = 32;
        const MAX_INDENT_PX = 320;
        const INDENT_BLOCK_TAGS = new Set(['P', 'DIV', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'PRE', 'BLOCKQUOTE']);

        const parseIndentPx = (val) => {
            if (!val) return 0;
            const s = String(val).trim().toLowerCase();
            const m = s.match(/^(-?\d+(?:\.\d+)?)(px|em|rem|pt|ex)?$/);
            if (!m) return 0;
            const num = parseFloat(m[1]);
            if (!Number.isFinite(num) || num <= 0) return 0;
            const unit = m[2] || 'px';
            if (unit === 'em' || unit === 'rem') return Math.round(num * 16);
            if (unit === 'pt') return Math.round((num * 4) / 3);
            if (unit === 'ex') return Math.round(num * 8);
            return Math.round(num);
        };

        const cleanupEmptyStyle = (el) => {
            if (!el.getAttribute('style') || !el.getAttribute('style').trim()) {
                el.removeAttribute('style');
            }
        };

        const findClosestIndentBlock = (node) => {
            let cur = node && node.nodeType === Node.TEXT_NODE ? node.parentNode : node;
            while (cur && cur !== editor && editor.contains(cur)) {
                if (cur.nodeType === Node.ELEMENT_NODE && INDENT_BLOCK_TAGS.has(cur.tagName.toUpperCase())) {
                    return cur;
                }
                cur = cur.parentNode;
            }
            return null;
        };

        const findClosestListItem = (node) => {
            let cur = node && node.nodeType === Node.TEXT_NODE ? node.parentNode : node;
            while (cur && cur !== editor && editor.contains(cur)) {
                if (cur.nodeType === Node.ELEMENT_NODE && cur.tagName.toUpperCase() === 'LI') {
                    return cur;
                }
                cur = cur.parentNode;
            }
            return null;
        };

        const unwrapBlockquoteNode = (bq, sel) => {
            if (!bq || !bq.parentNode || !editor.contains(bq)) return;
            const parent = bq.parentNode;
            const prevRange = (sel && sel.rangeCount > 0) ? sel.getRangeAt(0).cloneRange() : null;
            const hasBlockChildren = Boolean(bq.querySelector('p, div, h1, h2, h3, h4, h5, h6, ul, ol, pre, blockquote, table'));
            let targetFallback = null;
            if (!hasBlockChildren && parent === editor) {
                const p = document.createElement('p');
                while (bq.firstChild) p.appendChild(bq.firstChild);
                if (!p.childNodes.length) p.innerHTML = '<br>';
                parent.replaceChild(p, bq);
                targetFallback = p;
            } else {
                targetFallback = bq.firstChild;
                while (bq.firstChild) {
                    parent.insertBefore(bq.firstChild, bq);
                }
                bq.remove();
            }
            if (sel) {
                try {
                    if (prevRange && editor.contains(prevRange.startContainer) && editor.contains(prevRange.endContainer)) {
                        sel.removeAllRanges();
                        sel.addRange(prevRange);
                    } else if (targetFallback && editor.contains(targetFallback)) {
                        const r = document.createRange();
                        r.selectNodeContents(targetFallback);
                        r.collapse(false);
                        sel.removeAllRanges();
                        sel.addRange(r);
                    }
                } catch (e) {}
            }
        };

        const ensureBlockForBareNode = (range, sel) => {
            const anchorNode = range.startContainer === editor
                ? (editor.childNodes[range.startOffset] || editor.childNodes[Math.max(0, range.startOffset - 1)] || null)
                : range.startContainer;
            if (!anchorNode) {
                const p = document.createElement('p');
                p.innerHTML = '<br>';
                editor.appendChild(p);
                if (sel) {
                    const r = document.createRange();
                    r.setStart(p, 0);
                    r.collapse(true);
                    sel.removeAllRanges();
                    sel.addRange(r);
                }
                return p;
            }
            let topChild = anchorNode;
            while (topChild && topChild.parentNode && topChild.parentNode !== editor) {
                topChild = topChild.parentNode;
            }
            if (!topChild || topChild.parentNode !== editor) return null;
            if (topChild.nodeType === Node.ELEMENT_NODE && INDENT_BLOCK_TAGS.has(topChild.tagName.toUpperCase())) {
                return topChild;
            }
            const isBlockOrBr = (n) => n && n.nodeType === Node.ELEMENT_NODE && (
                INDENT_BLOCK_TAGS.has(n.tagName.toUpperCase()) ||
                n.tagName === 'UL' || n.tagName === 'OL' || n.tagName === 'TABLE' || n.tagName === 'HR' || n.tagName === 'BR'
            );
            let startSib = topChild;
            while (startSib.previousSibling && !isBlockOrBr(startSib.previousSibling)) {
                startSib = startSib.previousSibling;
            }
            let endSib = topChild;
            while (endSib.nextSibling && !isBlockOrBr(endSib.nextSibling)) {
                endSib = endSib.nextSibling;
            }
            const p = document.createElement('p');
            editor.insertBefore(p, startSib);
            let cur = startSib;
            while (cur) {
                const next = cur === endSib ? null : cur.nextSibling;
                p.appendChild(cur);
                cur = next;
            }
            if (!p.childNodes.length) {
                p.innerHTML = '<br>';
            }
            return p;
        };

        const applyIndentCommand = (direction) => {
            const isIndent = direction === 'indent';
            const sel = window.getSelection();
            if (!sel) return;
            if (sel.rangeCount === 0 || !editor.contains(sel.getRangeAt(0).commonAncestorContainer)) {
                const firstTarget = editor.firstElementChild || editor;
                const fallbackRange = document.createRange();
                fallbackRange.selectNodeContents(firstTarget);
                fallbackRange.collapse(true);
                sel.removeAllRanges();
                sel.addRange(fallbackRange);
            }
            let range = sel.getRangeAt(0);
            if (!editor.contains(range.commonAncestorContainer)) return;

            // 1. Inside list item(s): nest / unnest <ul> / <ol> natively
            const startLi = findClosestListItem(range.startContainer);
            const endLi = findClosestListItem(range.endContainer);
            if (startLi && endLi) {
                if (!isIndent && startLi === endLi && parseIndentPx(startLi.style.marginLeft) > 0) {
                    const nextPx = Math.max(0, parseIndentPx(startLi.style.marginLeft) - INDENT_STEP_PX);
                    if (nextPx > 0) {
                        startLi.style.marginLeft = `${nextPx}px`;
                    } else {
                        startLi.style.removeProperty('margin-left');
                        cleanupEmptyStyle(startLi);
                    }
                    return;
                }
                document.execCommand(isIndent ? 'indent' : 'outdent', false, null);
                return;
            }

            const commonEl = range.commonAncestorContainer.nodeType === Node.ELEMENT_NODE
                ? range.commonAncestorContainer
                : range.commonAncestorContainer.parentNode;
            if (commonEl && (commonEl.tagName === 'UL' || commonEl.tagName === 'OL') && editor.contains(commonEl)) {
                document.execCommand(isIndent ? 'indent' : 'outdent', false, null);
                return;
            }

            // 2. Regular blocks (paragraphs, headings, divs, blockquotes): email-safe margin-left stepping
            const blocks = [];
            if (range.collapsed) {
                let blk = findClosestIndentBlock(range.startContainer);
                if (!blk) {
                    const origStartContainer = range.startContainer;
                    const origStartOffset = range.startOffset;
                    blk = ensureBlockForBareNode(range, sel);
                    if (blk && origStartContainer !== editor && blk.contains(origStartContainer)) {
                        try {
                            const restored = document.createRange();
                            restored.setStart(origStartContainer, origStartOffset);
                            restored.collapse(true);
                            sel.removeAllRanges();
                            sel.addRange(restored);
                            range = restored;
                        } catch (e) {}
                    }
                }
                if (blk) blocks.push(blk);
            } else {
                const candidates = Array.from(editor.querySelectorAll('p, div, h1, h2, h3, h4, h5, h6, pre, blockquote'))
                    .filter(el => {
                        try {
                            return range.intersectsNode(el);
                        } catch (e) {
                            return false;
                        }
                    });
                const hasChildBlock = (el) => Boolean(el.querySelector('p, div, h1, h2, h3, h4, h5, h6, pre, blockquote, ul, ol, table'));
                const leafBlocks = candidates.filter(el => !hasChildBlock(el));
                if (leafBlocks.length > 0) {
                    blocks.push(...leafBlocks);
                } else {
                    const startBlk = findClosestIndentBlock(range.startContainer) || ensureBlockForBareNode(range, sel);
                    if (startBlk) blocks.push(startBlk);
                }
            }

            const unwrappedQuotes = new Set();
            blocks.forEach((blk) => {
                if (!blk || blk === editor || !editor.contains(blk)) return;
                const currentMargin = parseIndentPx(blk.style.marginLeft);
                if (isIndent) {
                    const nextPx = Math.min(MAX_INDENT_PX, currentMargin + INDENT_STEP_PX);
                    blk.style.marginLeft = `${nextPx}px`;
                } else if (currentMargin > 0) {
                    const nextPx = Math.max(0, currentMargin - INDENT_STEP_PX);
                    if (nextPx > 0) {
                        blk.style.marginLeft = `${nextPx}px`;
                    } else {
                        blk.style.removeProperty('margin-left');
                        cleanupEmptyStyle(blk);
                    }
                } else if (blk.tagName !== 'BLOCKQUOTE' && parseIndentPx(blk.style.paddingLeft) > 0) {
                    const nextPad = Math.max(0, parseIndentPx(blk.style.paddingLeft) - INDENT_STEP_PX);
                    if (nextPad > 0) {
                        blk.style.paddingLeft = `${nextPad}px`;
                    } else {
                        blk.style.removeProperty('padding-left');
                        cleanupEmptyStyle(blk);
                    }
                } else {
                    const bq = blk.tagName === 'BLOCKQUOTE' ? blk : (blk.closest ? blk.closest('blockquote') : null);
                    if (bq && editor.contains(bq) && !bq.classList.contains('sm-quote') && !unwrappedQuotes.has(bq)) {
                        unwrappedQuotes.add(bq);
                        unwrapBlockquoteNode(bq, sel);
                    }
                }
            });
        };

        // ---------------------------------------------------------
        // CLEAN HTML HELPER (Strips Transient Search Marks & Selection Classes)
        // ---------------------------------------------------------
        const getCleanHtml = () => {
            if (sourceMode && sourceView) {
                return currentLang ? sourceView.value : cleanHtmlInput(sourceView.value);
            }
            if (currentLang) return getCodeLinesText(editor);
            const clone = editor.cloneNode(true);
            clone.querySelectorAll('mark.search-match').forEach(mark => {
                const parent = mark.parentNode;
                while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
                mark.remove();
            });
            clone.querySelectorAll('.pulse-image-selected').forEach(el => {
                el.classList.remove('pulse-image-selected');
            });
            clone.querySelectorAll('.pulse-image-toolbar').forEach(el => el.remove());
            clone.normalize();
            return clone.innerHTML;
        };

        const updateEmptyState = () => {
            if (currentLang) {
                const empty = getCodeLinesText(editor).trim() === '';
                editor.classList.toggle('is-empty', empty);
                return;
            }
            const hasText = (editor.textContent || '').trim().length > 0;
            const hasMedia = !!editor.querySelector('img, table, hr, pre');
            editor.classList.toggle('is-empty', !hasText && !hasMedia);
        };

        // ---------------------------------------------------------
        // COMMAND HANDLER
        // ---------------------------------------------------------
        const closeSearchPanel = () => {
            if (searchPanel.style.display === 'none') return;
            searchPanel.style.display = 'none';
            searchQuery = '';
            searchInput.value = '';
            updateSearch();
            editor.focus();
        };

        const handleCommand = async (command, config = {}) => {
            if (isDestroyed) return;

            if (command === 'toggleFullscreen') {
                container.classList.toggle('fullscreen-mode');
                const isFullscreen = container.classList.contains('fullscreen-mode');
                const btn = toolbar ? toolbar.querySelector('button[data-command="toggleFullscreen"]') : null;
                if (btn) {
                    btn.innerHTML = isFullscreen ? ICONS.minimize : ICONS.maximize;
                    btn.title = isFullscreen ? t.fullscreenExit : t.fullscreenEnter;
                    btn.setAttribute('aria-label', btn.title);
                }
                return;
            }

            if (command === 'toggleTheme') {
                applyTheme(isDarkTheme() ? 'light' : 'dark', true);
                return;
            }

            if (command === 'showShortcuts') {
                await Dialogs.showShortcuts(dialogOpts());
                return;
            }

            if (command === 'toggleSearch') {
                const isHidden = searchPanel.style.display === 'none';
                if (isHidden) {
                    searchPanel.style.display = 'flex';
                    searchInput.focus();
                    const sel = window.getSelection().toString();
                    if (sel) {
                        searchInput.value = sel;
                        searchQuery = sel;
                        updateSearch();
                    }
                } else {
                    closeSearchPanel();
                }
                return;
            }

            if (command === 'toggleSource') {
                toggleSourceView();
                return;
            }

            if (sourceMode || currentLang) return;

            // Capture current selection before modal dialogs
            const selection = window.getSelection();
            let savedRange = null;
            let selectedHtml = '';
            let selectedText = '';

            if (selection.rangeCount > 0 && editor.contains(selection.getRangeAt(0).commonAncestorContainer)) {
                savedRange = selection.getRangeAt(0).cloneRange();
                lastEditorRange = savedRange.cloneRange();
            } else if (lastEditorRange && editor.contains(lastEditorRange.commonAncestorContainer)) {
                savedRange = lastEditorRange.cloneRange();
            }

            if (savedRange) {
                selectedText = savedRange.toString();
                if (selectedText) {
                    const tempDiv = document.createElement('div');
                    tempDiv.appendChild(savedRange.cloneContents());
                    selectedHtml = tempDiv.innerHTML;
                }
            }

            // Restore selection helper
            const restoreSelection = () => {
                editor.focus();
                if (savedRange) {
                    selection.removeAllRanges();
                    selection.addRange(savedRange);
                }
            };

            // AI COMMANDS (All commands share loading indicator, sanitization & error handling)
            if (command.startsWith('ai-')) {
                let prompt = '';
                let mode = 'replace'; // 'replace' | 'seo-dialog' | 'tags-insert'

                if (command === 'ai-custom') {
                    const instruction = await Dialogs.askInput(
                        t.aiAskTitle,
                        t.aiAskPlaceholder,
                        '',
                        selectedHtml ? t.aiAskHintSelected : t.aiAskHintCursor,
                        dialogOpts()
                    );
                    if (!instruction) return;
                    prompt = selectedHtml
                        ? `Instruction: ${instruction}\n\nMaintain exact HTML markup tags. Input HTML:\n${selectedHtml}`
                        : `Instruction: ${instruction}\n\nWrite a well-formatted response ready to insert into the document.`;
                } else if (command === 'ai-grammar') {
                    if (!selectedHtml) {
                        await Dialogs.showMessage(t.aiSelectionRequired, t.aiGrammarNeedSel, dialogOpts());
                        return;
                    }
                    prompt = `Fix all spelling, grammar, and punctuation mistakes. Retain exact HTML markup and attributes. Input HTML:\n${selectedHtml}`;
                } else if (command === 'ai-expand') {
                    if (!selectedHtml) {
                        await Dialogs.showMessage(t.aiSelectionRequired, t.aiExpandNeedSel, dialogOpts());
                        return;
                    }
                    prompt = `Expand this short text into a well-crafted, coherent, and comprehensive paragraph. Maintain existing HTML structure. Input HTML:\n${selectedHtml}`;
                } else if (command === 'ai-tone') {
                    if (!selectedHtml) {
                        await Dialogs.showMessage(t.aiSelectionRequired, t.aiToneNeedSel, dialogOpts());
                        return;
                    }
                    const selectedTone = await Dialogs.askSelect(
                        t.aiToneDialogTitle,
                        t.tones,
                        t.tones[0].value,
                        '',
                        dialogOpts()
                    );
                    if (!selectedTone) return;
                    prompt = `Rewrite this text in a ${selectedTone} tone. Maintain the exact same HTML formatting tags. Input HTML:\n${selectedHtml}`;
                } else if (command === 'ai-summarize') {
                    const textToSummarize = selectedHtml || getCleanHtml();
                    prompt = `Summarize this text clearly and concisely. Format key points using an unordered list (<ul><li>...) or clear paragraphs. Input HTML:\n${textToSummarize}`;
                } else if (command === 'ai-translate') {
                    if (!selectedHtml) {
                        await Dialogs.showMessage(t.aiSelectionRequired, t.aiTranslateNeedSel, dialogOpts());
                        return;
                    }
                    const targetLang = await Dialogs.askSelect(
                        t.aiTranslateDialogTitle,
                        t.languages,
                        t.languages[0],
                        '',
                        dialogOpts()
                    );
                    if (!targetLang) return;
                    prompt = `Translate the human-readable text into ${targetLang}. Keep all HTML tags and structural markup intact. Input HTML:\n${selectedHtml}`;
                } else if (command === 'ai-seo') {
                    const content = selectedText || editor.innerText;
                    prompt = `Analyze this text for SEO and provide 4 practical suggestions: 1) Optimized Title (H1), 2) Meta Description (under 160 chars), 3) Focus Keywords, 4) Content Improvements. Format as clean HTML with <h4> and <ul>. Input text:\n${content}`;
                    mode = 'seo-dialog';
                } else if (command === 'ai-tags') {
                    const content = selectedText || editor.innerText;
                    prompt = `Suggest 5-8 relevant tags and 2 categories for this document. Format as HTML badge spans like: <span style="display:inline-block;background:#ccfbf1;color:#003732;padding:2px 10px;border-radius:9999px;margin:2px;font-size:0.85em;font-weight:600;">#tag</span>. Input text:\n${content}`;
                    mode = 'tags-insert';
                } else {
                    return;
                }

                // Always show loading spinner on the visible main AI toolbar button
                const loadingBtn = toolbar ? (toolbar.querySelector('button.btn-magic') || toolbar.querySelector(`button[data-command="${command}"]`)) : null;
                let origBtnHtml = '';
                if (loadingBtn) {
                    origBtnHtml = loadingBtn.innerHTML;
                    loadingBtn.innerHTML = '<span class="pulse-ai-loading" style="display:inline-block;width:16px;height:16px;border-radius:50%;"></span>';
                    loadingBtn.disabled = true;
                    loadingBtn.setAttribute('aria-busy', 'true');
                }
                editor.classList.add('pulse-ai-loading');
                editor.setAttribute('aria-busy', 'true');

                try {
                    const rawResult = await callGeminiAPI(prompt, {
                        apiKey: currentApiKey,
                        apiEndpoint,
                        apiHeaders,
                        onAiRequest,
                        command,
                        model: aiModel,
                        dark: isDarkTheme(),
                        t
                    });
                    const safeResult = cleanHtmlInput(rawResult);

                    if (mode === 'seo-dialog') {
                        await Dialogs.showMessage(
                            t.aiSeoDialogTitle,
                            `<div style="max-height: 400px; overflow-y: auto;">${safeResult}</div>`,
                            { ...dialogOpts(), allowHtml: true }
                        );
                    } else if (mode === 'tags-insert') {
                        restoreSelection();
                        document.execCommand('insertHTML', false, `<p><strong>Tags:</strong> ${safeResult}</p>`);
                        syncContent();
                    } else {
                        restoreSelection();
                        document.execCommand('insertHTML', false, safeResult);
                        syncContent();
                    }
                } catch (err) {
                    await Dialogs.showMessage(t.aiErrorTitle, err.message, dialogOpts());
                } finally {
                    editor.classList.remove('pulse-ai-loading');
                    editor.removeAttribute('aria-busy');
                    if (loadingBtn) {
                        loadingBtn.innerHTML = origBtnHtml;
                        loadingBtn.disabled = false;
                        loadingBtn.removeAttribute('aria-busy');
                    }
                    updateToolbarState();
                }
                return;
            }

            // MARKDOWN COMMANDS (Zero-Dependency Built-in Engine)
            if (command === 'markdown-import') {
                const mdText = await Dialogs.askTextarea(t.markdownImportTitle, t.markdownImportPlaceholder, '', '', dialogOpts());
                if (mdText) {
                    const parsedHtml = markdownToHtml(mdText);
                    restoreSelection();
                    document.execCommand('insertHTML', false, parsedHtml);
                    syncContent();
                }
                return;
            }

            if (command === 'markdown-export') {
                const markdown = htmlToMarkdown(getCleanHtml());
                await Dialogs.askTextarea(t.markdownExportTitle, '', markdown, t.markdownExportHint, dialogOpts());
                return;
            }

            // CODE BLOCK INSERTION (Built-in Syntax Highlighting, Zero CDN)
            if (command === 'insertCodeBlock') {
                const lang = await Dialogs.askSelect(
                    t.codeBlockLangTitle,
                    ['javascript', 'typescript', 'html', 'css', 'php', 'python', 'json', 'sql', 'bash'],
                    'javascript',
                    '',
                    dialogOpts()
                );
                if (lang) {
                    const code = await Dialogs.askTextarea(t.codeBlockInputTitle, t.codeBlockPlaceholder, '', '', dialogOpts());
                    if (code) {
                        const highlighted = syntaxSpecs[lang] ? tokenizeInline(code, lang) : escapeHtml(code);
                        const blockHtml = `<pre><code class="language-${escapeHtml(lang)}">${highlighted}</code></pre><p><br></p>`;
                        restoreSelection();
                        document.execCommand('insertHTML', false, blockHtml);
                        syncContent();
                    }
                }
                return;
            }

            // TABLE COMMANDS (Proper thead/tbody support & empty-table cleanup)
            if (command.startsWith('table-')) {
                restoreSelection();
                if (command === 'table-insert') {
                    const tableHtml = `
                        <table class="pulse-table">
                            <thead>
                                <tr><th>${escapeHtml(t.tableHead1)}</th><th>${escapeHtml(t.tableHead2)}</th><th>${escapeHtml(t.tableHead3)}</th></tr>
                            </thead>
                            <tbody>
                                <tr><td><br></td><td><br></td><td><br></td></tr>
                                <tr><td><br></td><td><br></td><td><br></td></tr>
                            </tbody>
                        </table>
                        <p><br></p>
                    `;
                    document.execCommand('insertHTML', false, tableHtml);
                    syncContent();
                    return;
                }

                let cell = null;
                if (savedRange) {
                    let node = savedRange.startContainer;
                    if (node.nodeType === Node.TEXT_NODE) node = node.parentNode;
                    cell = node && node.closest ? node.closest('td, th') : null;
                }

                if (!cell || !editor.contains(cell)) {
                    await Dialogs.showMessage(t.tableActionTitle, t.tableNeedCell, dialogOpts());
                    return;
                }

                const row = cell.closest('tr');
                const table = cell.closest('table');
                const section = row.parentElement; // thead, tbody, tfoot, or table
                const isHeaderSection = section.tagName === 'THEAD';
                const cellIndex = Array.from(row.children).indexOf(cell);
                const rowIndex = Array.from(section.children).indexOf(row);

                const createRowWithTag = (colCount, cellTag) => {
                    const tr = document.createElement('tr');
                    for (let c = 0; c < colCount; c++) {
                        const newCell = document.createElement(cellTag);
                        newCell.innerHTML = '<br>';
                        tr.appendChild(newCell);
                    }
                    return tr;
                };

                if (command === 'table-insert-row-above') {
                    const newRow = createRowWithTag(row.children.length, isHeaderSection ? 'th' : 'td');
                    section.insertBefore(newRow, row);
                } else if (command === 'table-insert-row-below') {
                    if (isHeaderSection) {
                        const tbody = table.querySelector('tbody') || table.appendChild(document.createElement('tbody'));
                        const newRow = createRowWithTag(row.children.length, 'td');
                        tbody.insertBefore(newRow, tbody.firstChild);
                    } else {
                        const newRow = createRowWithTag(row.children.length, 'td');
                        section.insertBefore(newRow, row.nextSibling);
                    }
                } else if (command === 'table-insert-col-left' || command === 'table-insert-col-right') {
                    const offset = command === 'table-insert-col-right' ? 1 : 0;
                    Array.from(table.querySelectorAll('tr')).forEach(tr => {
                        const inHead = tr.parentElement && tr.parentElement.tagName === 'THEAD';
                        const newCell = document.createElement(inHead ? 'th' : 'td');
                        newCell.innerHTML = '<br>';
                        const refCell = tr.children[cellIndex + offset] || null;
                        tr.insertBefore(newCell, refCell);
                    });
                } else if (command === 'table-delete-row') {
                    row.remove();
                    if (table.querySelectorAll('tr').length === 0) {
                        table.remove();
                    }
                } else if (command === 'table-delete-col') {
                    Array.from(table.querySelectorAll('tr')).forEach(tr => {
                        if (tr.children[cellIndex]) tr.children[cellIndex].remove();
                    });
                    if (table.querySelectorAll('td, th').length === 0) {
                        table.remove();
                    }
                } else if (command === 'table-delete-table') {
                    table.remove();
                }
                syncContent();
                return;
            }

            // LINK COMMAND (Protocol validated)
            if (command === 'createLink') {
                const url = await Dialogs.askInput(t.linkDialogTitle, 'https://example.com', 'https://', '', dialogOpts());
                if (url && url !== 'https://') {
                    const safeUrl = sanitizeUrl(url);
                    if (!safeUrl) {
                        await Dialogs.showMessage(t.invalidUrlTitle, t.invalidUrlMessage, dialogOpts());
                        return;
                    }
                    restoreSelection();
                    document.execCommand('createLink', false, safeUrl);
                    syncContent();
                }
                return;
            }

            // IMAGE COMMAND (Upload callback + URL protocol validation)
            if (command === 'insertImage') {
                const handleUploadedFile = async (file) => {
                    if (!file || !onImageUpload) return;
                    editor.setAttribute('aria-busy', 'true');
                    try {
                        const uploaded = await onImageUpload(file, { editor, controller });
                        if (!uploaded) return;
                        const srcRaw = typeof uploaded === 'string' ? uploaded : uploaded.src;
                        const altText = (typeof uploaded === 'object' && uploaded.alt) ? uploaded.alt : (file.name || 'Image');
                        const cidAttr = (typeof uploaded === 'object' && uploaded.cid) ? ` data-cid="${escapeHtml(uploaded.cid)}"` : '';
                        const safeSrc = sanitizeUrl(srcRaw, { allowDataImage: true, allowCidImage: allowCidImages, allowBlobImage: allowBlobImages });
                        if (!safeSrc) {
                            await Dialogs.showMessage(t.invalidUrlTitle, t.invalidUrlMessage, dialogOpts());
                            return;
                        }
                        restoreSelection();
                        const imgHtml = `<p><img src="${escapeHtml(safeSrc)}" alt="${escapeHtml(altText)}"${cidAttr} style="max-width: 100%; border-radius: 6px;"></p>`;
                        document.execCommand('insertHTML', false, imgHtml);
                        syncContent();
                    } catch (err) {
                        await Dialogs.showMessage(t.imageDialogTitle, `${t.imageUploadError}: ${err && err.message ? err.message : String(err)}`, dialogOpts());
                    } finally {
                        editor.removeAttribute('aria-busy');
                    }
                };

                if (onImageUpload) {
                    const picked = await Dialogs.askImage(t.imageDialogTitle, t.imagePlaceholder, dialogOpts());
                    if (!picked) return;
                    if (picked.file) {
                        await handleUploadedFile(picked.file);
                        return;
                    }
                    if (picked.url && picked.url !== 'https://') {
                        const safeUrl = sanitizeUrl(picked.url, { allowDataImage: true, allowCidImage: allowCidImages, allowBlobImage: allowBlobImages });
                        if (!safeUrl) {
                            await Dialogs.showMessage(t.invalidUrlTitle, t.invalidUrlMessage, dialogOpts());
                            return;
                        }
                        restoreSelection();
                        const imgHtml = `<p><img src="${escapeHtml(safeUrl)}" alt="Image" style="max-width: 100%; border-radius: 6px;"></p>`;
                        document.execCommand('insertHTML', false, imgHtml);
                        syncContent();
                    }
                    return;
                }

                const url = await Dialogs.askInput(t.imageDialogTitle, t.imagePlaceholder, 'https://', '', dialogOpts());
                if (url && url !== 'https://') {
                    const safeUrl = sanitizeUrl(url, { allowDataImage: true, allowCidImage: allowCidImages, allowBlobImage: allowBlobImages });
                    if (!safeUrl) {
                        await Dialogs.showMessage(t.invalidUrlTitle, t.invalidUrlMessage, dialogOpts());
                        return;
                    }
                    restoreSelection();
                    const imgHtml = `<p><img src="${escapeHtml(safeUrl)}" alt="Image" style="max-width: 100%; border-radius: 6px;"></p>`;
                    document.execCommand('insertHTML', false, imgHtml);
                    syncContent();
                }
                return;
            }

            // TEXT COLOR COMMAND (Programmatic execCommand('foreColor', '#0f766e'))
            if (command === 'foreColor') {
                restoreSelection();
                applyForeColorValue(config.value || null);
                syncContent();
                updateToolbarState();
                return;
            }

            // INDENT MORE / INDENT LESS (Email-safe paragraph margin-left & nested list support)
            if (command === 'indent' || command === 'outdent') {
                restoreSelection();
                applyIndentCommand(command);
                const curSel = window.getSelection();
                if (curSel && curSel.rangeCount > 0 && editor.contains(curSel.getRangeAt(0).commonAncestorContainer)) {
                    lastEditorRange = curSel.getRangeAt(0).cloneRange();
                }
                syncContent();
                updateToolbarState();
                return;
            }

            // STANDARD FORMATTING COMMANDS
            restoreSelection();
            if (config.value) {
                document.execCommand(command, false, config.value);
            } else {
                document.execCommand(command, false, null);
            }
            syncContent();
            updateToolbarState();
        };

        // ---------------------------------------------------------
        // SOURCE VIEW TOGGLE
        // ---------------------------------------------------------
        const toggleSourceView = () => {
            if (!sourceView) return;
            closeAllDropdowns();
            deselectImage();
            hideFloatingToolbar();
            sourceMode = !sourceMode;
            const btn = toolbar ? toolbar.querySelector('button[data-command="toggleSource"]') : null;
            if (btn) {
                btn.classList.toggle('active', sourceMode);
                btn.setAttribute('aria-pressed', String(sourceMode));
            }

            if (toolbar) {
                toolbar.querySelectorAll('button').forEach(b => {
                    if (b !== btn && b.dataset.command !== 'toggleFullscreen' && b.dataset.command !== 'toggleTheme') {
                        b.disabled = sourceMode;
                    }
                });
            }

            if (sourceMode) {
                const prevHeight = editor.offsetHeight;
                // Read editor HTML cleanly before switching getCleanHtml() to sourceMode
                sourceMode = false;
                const rawHtml = getCleanHtml();
                sourceMode = true;

                // Normalize common leading indentation from template markup for crisp readability
                const htmlLines = rawHtml.replace(/\r\n?/g, '\n').replace(/^\n+|\n+$/g, '').split('\n');
                let minIndent = Infinity;
                htmlLines.forEach(line => {
                    if (line.trim().length > 0) {
                        const m = line.match(/^[ \t]*/);
                        const len = m ? m[0].length : 0;
                        if (len > 0 && len < minIndent) minIndent = len;
                    }
                });
                const cleanedHtml = (minIndent > 0 && minIndent < Infinity)
                    ? htmlLines.map(line => (line.trim().length === 0 ? '' : (line.length >= minIndent && /^[ \t]+$/.test(line.slice(0, minIndent)) ? line.slice(minIndent) : line.replace(/^[ \t]+/, '')))).join('\n')
                    : htmlLines.join('\n').trim();

                sourceView.value = cleanedHtml;
                editor.style.display = 'none';
                if (currentLang) gutter.style.display = 'none';
                if (wrapper && !wrapper.contains(sourceView)) {
                    wrapper.style.display = 'none';
                }
                sourceView.style.display = 'block';
                sourceView.style.height = `${Math.max(prevHeight || 380, 380)}px`;
                updateStats();
                sourceView.focus();
                sourceView.setSelectionRange(0, 0);
                sourceView.scrollTop = 0;
            } else {
                if (currentLang) {
                    editor.innerHTML = tokenizeText(sourceView.value, currentLang, searchQuery, useRegex);
                    gutter.style.display = 'block';
                    updateGutter();
                } else {
                    const nextHtml = cleanHtmlInput(sourceView.value);
                    editor.innerHTML = nextHtml || '<p><br></p>';
                }
                sourceView.style.display = 'none';
                if (wrapper) wrapper.style.display = '';
                editor.style.display = 'block';
                editor.focus();
                syncContent();
            }
            triggerEvent('modeChange', { mode: sourceMode ? 'source' : (currentLang || 'rich-text') });
        };

        if (sourceView) {
            sourceView.addEventListener('input', () => {
                if (!sourceMode || isDestroyed) return;
                updateStats();
                triggerEvent('change', { html: getCleanHtml(), text: getPlainText() });
            }, { signal });
        }

        // ---------------------------------------------------------
        // TOOLBAR & FLOATING SELECTION STATE
        // ---------------------------------------------------------
        const hideFloatingToolbar = () => {
            if (floatingToolbar) {
                floatingToolbar.classList.remove('show', 'flipped');
            }
        };

        const updateToolbarState = () => {
            if (sourceMode || isDestroyed) return;

            if (currentLang) {
                hideFloatingToolbar();
                return;
            }

            commands.forEach(config => {
                if (config.divider || config.type === 'action' || config.type === 'custom' || config.type === 'dropdown') return;
                const selector = config.value
                    ? `button[data-command="${config.command}"][data-value="${config.value}"]`
                    : `button[data-command="${config.command}"]`;
                const btn = toolbar ? toolbar.querySelector(selector) : null;
                if (!btn) return;

                let isActive = false;
                try {
                    if (config.type === 'state') {
                        isActive = document.queryCommandState(config.command);
                    } else if (config.type === 'value') {
                        const val = document.queryCommandValue(config.command);
                        if (config.command === 'formatBlock' && val) {
                            isActive = (val.replace(/[<>]/g, '').toLowerCase() === config.value.toLowerCase());
                        }
                    }
                } catch (e) {}

                btn.classList.toggle('active', isActive);
                btn.setAttribute('aria-pressed', String(isActive));
            });

            // Update Floating Bubble Toolbar (measure AFTER showing, clamp edges, flip if near top)
            if (floatingToolbar) {
                const sel = window.getSelection();
                if (sel && sel.rangeCount > 0 && !sel.isCollapsed && editor.contains(sel.anchorNode) && editor.contains(sel.focusNode)) {
                    const range = sel.getRangeAt(0);
                    const rect = range.getBoundingClientRect();
                    if (rect.width === 0 && rect.height === 0) {
                        hideFloatingToolbar();
                        return;
                    }
                    const containerRect = container.getBoundingClientRect();

                    floatingToolbar.classList.add('show');
                    const tbWidth = floatingToolbar.offsetWidth || 200;
                    const tbHeight = floatingToolbar.offsetHeight || 40;

                    const toolbarBottom = (toolbar && container.contains(toolbar))
                        ? Math.max(0, toolbar.getBoundingClientRect().bottom - containerRect.top)
                        : 0;
                    const minTop = toolbarBottom + 8;

                    let top = rect.top - containerRect.top - tbHeight - 10;
                    let flipped = false;
                    if (top < minTop) {
                        top = rect.bottom - containerRect.top + 10;
                        flipped = true;
                    }

                    let left = rect.left - containerRect.left + (rect.width / 2) - (tbWidth / 2);
                    const maxLeft = Math.max(8, container.clientWidth - tbWidth - 8);
                    left = Math.max(8, Math.min(left, maxLeft));

                    floatingToolbar.classList.toggle('flipped', flipped);
                    floatingToolbar.style.top = `${top}px`;
                    floatingToolbar.style.left = `${left}px`;
                } else {
                    hideFloatingToolbar();
                }
            }
        };

        // ---------------------------------------------------------
        // STATS BAR UPDATE
        // ---------------------------------------------------------
        const getPlainText = () => {
            if (sourceMode && sourceView) return sourceView.value || '';
            return currentLang ? getCodeLinesText(editor) : (editor.innerText || '');
        };

        const updateStats = () => {
            updateEmptyState();
            if (!statusBar) return;
            const text = getPlainText().trim();
            const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
            const chars = text.length;
            const readingMin = words > 0 ? Math.ceil(words / 200) : 0;

            const wEl = statusBar.querySelector('.pulse-stat-words');
            const cEl = statusBar.querySelector('.pulse-stat-chars');
            const rEl = statusBar.querySelector('.pulse-stat-reading');
            const bEl = statusBar.querySelector('.pulse-mode-badge');

            if (wEl) wEl.textContent = `${words} ${words === 1 ? t.wordSingular : t.wordPlural}`;
            if (cEl) cEl.textContent = `${chars} ${chars === 1 ? t.charSingular : t.charPlural}`;
            if (rEl) rEl.textContent = `${readingMin} ${t.readingTime}`;
            if (bEl) bEl.textContent = sourceMode ? t.sourceBadge : (currentLang ? currentLang.toUpperCase() : t.richTextBadge);
        };

        // ---------------------------------------------------------
        // IMAGE SELECTION & CONTROLS (Zero Editor DOM Pollution)
        // ---------------------------------------------------------
        const positionImageToolbar = (img) => {
            if (!img || !editor.contains(img)) return;
            const imgRect = img.getBoundingClientRect();
            const containerRect = container.getBoundingClientRect();
            imageToolbar.classList.add('show');
            const tbWidth = imageToolbar.offsetWidth || 320;
            const tbHeight = imageToolbar.offsetHeight || 36;

            const toolbarBottom = (toolbar && container.contains(toolbar))
                ? Math.max(0, toolbar.getBoundingClientRect().bottom - containerRect.top)
                : 0;
            const minTop = toolbarBottom + 8;

            let top = imgRect.top - containerRect.top - tbHeight - 8;
            if (top < minTop) top = Math.max(minTop, imgRect.top - containerRect.top + 8);

            let left = imgRect.left - containerRect.left + (imgRect.width / 2) - (tbWidth / 2);
            const maxLeft = Math.max(8, container.clientWidth - tbWidth - 8);
            left = Math.max(8, Math.min(left, maxLeft));

            imageToolbar.style.top = `${top}px`;
            imageToolbar.style.left = `${left}px`;
        };

        const deselectImage = () => {
            if (selectedImage) {
                selectedImage.classList.remove('pulse-image-selected');
                selectedImage = null;
            }
            imageToolbar.classList.remove('show');
        };

        const selectImage = (img) => {
            if (selectedImage && selectedImage !== img) {
                selectedImage.classList.remove('pulse-image-selected');
            }
            selectedImage = img;
            img.classList.add('pulse-image-selected');
            hideFloatingToolbar();
            positionImageToolbar(img);
        };

        // Delegated click listener on editor for images (no per-image listener leaks!)
        editor.addEventListener('click', (e) => {
            if (currentLang) return;
            const img = e.target && e.target.tagName === 'IMG' ? e.target : null;
            if (img && editor.contains(img)) {
                e.stopPropagation();
                selectImage(img);
            } else if (selectedImage) {
                deselectImage();
            }
            updateToolbarState();
        }, { signal });

        imageToolbar.addEventListener('mousedown', (e) => {
            e.preventDefault();
        }, { signal });

        imageToolbar.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!selectedImage) return;
            const btn = e.target.closest('button');
            if (!btn) return;

            if (btn.dataset.size) {
                selectedImage.style.width = btn.dataset.size;
                positionImageToolbar(selectedImage);
            } else if (btn.dataset.align) {
                const align = btn.dataset.align;
                if (align === 'inline') {
                    selectedImage.style.display = 'inline-block';
                    selectedImage.style.float = 'none';
                    selectedImage.style.margin = '0.25rem';
                } else if (align === 'center') {
                    selectedImage.style.display = 'block';
                    selectedImage.style.margin = '1rem auto';
                    selectedImage.style.float = 'none';
                } else if (align === 'left') {
                    selectedImage.style.display = 'inline';
                    selectedImage.style.float = 'left';
                    selectedImage.style.margin = '0 1rem 1rem 0';
                } else if (align === 'right') {
                    selectedImage.style.display = 'inline';
                    selectedImage.style.float = 'right';
                    selectedImage.style.margin = '0 0 1rem 1rem';
                }
                positionImageToolbar(selectedImage);
            } else if (btn.dataset.action === 'delete') {
                const toRemove = selectedImage;
                deselectImage();
                toRemove.remove();
            }
            syncContent();
        }, { signal });

        // ---------------------------------------------------------
        // SEARCH & REPLACE (Rich Text & Code Mode — Infinite-Loop Safe)
        // ---------------------------------------------------------
        const searchInput = searchPanel.querySelector('.pulse-search-input');
        const replaceInput = searchPanel.querySelector('.pulse-replace-input');
        const regexCheck = searchPanel.querySelector('.pulse-search-regex');
        const countSpan = searchPanel.querySelector('.pulse-search-count');

        const clearRichTextSearchMarks = () => {
            editor.querySelectorAll('mark.search-match').forEach(mark => {
                const parent = mark.parentNode;
                while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
                mark.remove();
            });
            editor.normalize();
        };

        const highlightRichTextSearch = () => {
            clearRichTextSearchMarks();
            if (!searchQuery) return;

            const regex = buildSearchRegex(searchQuery, useRegex, 'gi');
            if (!regex) return;

            const treeWalker = document.createTreeWalker(editor, NodeFilter.SHOW_TEXT, null, false);
            const textNodes = [];
            while (treeWalker.nextNode()) {
                textNodes.push(treeWalker.currentNode);
            }

            textNodes.forEach(node => {
                const text = node.nodeValue;
                if (!text) return;
                regex.lastIndex = 0;

                const fragment = document.createDocumentFragment();
                let lastIdx = 0;
                let hasMatch = false;
                let match;

                while ((match = regex.exec(text)) !== null) {
                    if (match[0].length === 0) {
                        if (regex.lastIndex >= text.length) break;
                        regex.lastIndex++;
                        continue;
                    }
                    hasMatch = true;
                    if (match.index > lastIdx) {
                        fragment.appendChild(document.createTextNode(text.substring(lastIdx, match.index)));
                    }
                    const mark = document.createElement('mark');
                    mark.className = 'search-match';
                    mark.textContent = match[0];
                    fragment.appendChild(mark);
                    lastIdx = regex.lastIndex;
                }

                if (hasMatch) {
                    if (lastIdx < text.length) {
                        fragment.appendChild(document.createTextNode(text.substring(lastIdx)));
                    }
                    node.parentNode.replaceChild(fragment, node);
                }
            });
        };

        const updateSearch = () => {
            searchQuery = searchInput.value;
            useRegex = regexCheck.checked;

            if (currentLang) {
                updateCodeView(false);
            } else {
                highlightRichTextSearch();
            }

            const matches = editor.querySelectorAll('mark.search-match');
            matches.forEach(m => m.classList.remove('active'));

            if (matches.length > 0) {
                if (currentMatchIndex >= matches.length) currentMatchIndex = 0;
                if (currentMatchIndex < 0) currentMatchIndex = matches.length - 1;
                matches[currentMatchIndex].classList.add('active');
                if (typeof matches[currentMatchIndex].scrollIntoView === 'function') {
                    matches[currentMatchIndex].scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                countSpan.textContent = `${currentMatchIndex + 1}/${matches.length}`;
            } else {
                currentMatchIndex = 0;
                countSpan.textContent = '0/0';
            }
        };

        searchPanel.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                closeSearchPanel();
            } else if (e.key === 'Enter' && e.target === searchInput) {
                e.preventDefault();
                currentMatchIndex += e.shiftKey ? -1 : 1;
                updateSearch();
            }
        }, { signal });

        searchPanel.querySelector('.pulse-search-prev').addEventListener('click', () => { currentMatchIndex--; updateSearch(); }, { signal });
        searchPanel.querySelector('.pulse-search-next').addEventListener('click', () => { currentMatchIndex++; updateSearch(); }, { signal });
        searchPanel.querySelector('.pulse-search-close').addEventListener('click', closeSearchPanel, { signal });

        searchInput.addEventListener('input', () => { currentMatchIndex = 0; updateSearch(); }, { signal });
        regexCheck.addEventListener('change', () => { currentMatchIndex = 0; updateSearch(); }, { signal });

        searchPanel.querySelector('.pulse-replace-btn').addEventListener('click', () => {
            if (!searchQuery) return;
            const matches = editor.querySelectorAll('mark.search-match');
            if (matches.length > 0 && matches[currentMatchIndex]) {
                const repVal = replaceInput.value;
                const matchEl = matches[currentMatchIndex];
                matchEl.parentNode.replaceChild(document.createTextNode(repVal), matchEl);
                if (currentLang) {
                    updateCodeView(false);
                }
                syncContent();
                updateSearch();
            }
        }, { signal });

        searchPanel.querySelector('.pulse-replace-all-btn').addEventListener('click', () => {
            if (!searchQuery) return;
            const repVal = replaceInput.value;
            if (currentLang) {
                const regex = buildSearchRegex(searchQuery, useRegex, 'gi');
                if (!regex) return;
                let raw = getCodeLinesText(editor);
                // Guard against empty-string regex matches
                raw = raw.replace(regex, (m) => (m.length === 0 ? m : repVal));
                editor.innerHTML = tokenizeText(raw, currentLang, '', false);
                updateGutter();
            } else {
                const matches = editor.querySelectorAll('mark.search-match');
                matches.forEach(m => m.parentNode.replaceChild(document.createTextNode(repVal), m));
                editor.normalize();
            }
            syncContent();
            updateSearch();
        }, { signal });

        // ---------------------------------------------------------
        // CODE MODE, LIVE HIGHLIGHTING, FOLDING & GUTTER SYNC
        // ---------------------------------------------------------
        const applyFoldingVisibility = () => {
            const lineEls = Array.from(editor.querySelectorAll(':scope > .code-line'));
            const linesText = lineEls.map(el => el.textContent);
            const hiddenSet = new Set();

            foldedStarts.forEach(startIdx => {
                const endIdx = findFoldEndLine(linesText, startIdx, currentLang);
                if (endIdx > startIdx) {
                    for (let i = startIdx + 1; i <= endIdx && i < lineEls.length; i++) {
                        hiddenSet.add(i);
                    }
                }
            });

            lineEls.forEach((el, idx) => {
                el.classList.toggle('folded', hiddenSet.has(idx));
            });

            return { lineEls, linesText, hiddenSet };
        };

        const updateGutter = () => {
            if (!currentLang) return;
            const { lineEls, linesText, hiddenSet } = applyFoldingVisibility();
            let gutterHtml = '';

            for (let i = 0; i < lineEls.length; i++) {
                const lineEl = lineEls[i];
                const isFoldedHidden = hiddenSet.has(i);
                const h = lineEl.offsetHeight || 24;
                const foldEnd = findFoldEndLine(linesText, i, currentLang);
                let foldIcon = '';

                if (foldEnd > i) {
                    const isCollapsed = foldedStarts.has(i);
                    foldIcon = `<span class="fold-icon" data-fold-line="${i}">${isCollapsed ? '▶' : '▼'}</span>`;
                }

                gutterHtml += `<div class="gutter-line${isFoldedHidden ? ' folded' : ''}" data-line="${i}" style="height: ${h}px">${i + 1}${foldIcon}</div>`;
            }
            gutter.innerHTML = gutterHtml;
            gutter.scrollTop = editor.scrollTop;
        };

        gutter.addEventListener('mousedown', (e) => {
            e.preventDefault();
            if (e.target.classList.contains('fold-icon')) {
                const lineNum = parseInt(e.target.dataset.foldLine || e.target.parentElement.dataset.line, 10);
                if (Number.isNaN(lineNum)) return;
                if (foldedStarts.has(lineNum)) {
                    foldedStarts.delete(lineNum);
                } else {
                    foldedStarts.add(lineNum);
                }
                updateGutter();
            }
        }, { signal });

        editor.addEventListener('scroll', () => {
            if (currentLang) {
                gutter.scrollTop = editor.scrollTop;
            }
            if (selectedImage) {
                positionImageToolbar(selectedImage);
            }
        }, { signal });

        const updateCodeView = (preserveCaret = true) => {
            if (!currentLang) return;
            const caretOffset = preserveCaret ? getCodeCaretOffset(editor) : null;
            const rawText = getCodeLinesText(editor);
            editor.innerHTML = tokenizeText(rawText, currentLang, searchQuery, useRegex);
            updateGutter();
            if (preserveCaret && caretOffset !== null) {
                setCodeCaretOffset(editor, caretOffset);
            }
        };

        const applyLanguageMode = (lang, { emit = true, sync = true } = {}) => {
            if (sourceMode && sourceView) {
                toggleSourceView();
            }
            const prevLang = currentLang;
            const rawBefore = prevLang ? getCodeLinesText(editor) : (editor.innerText || '');
            currentLang = lang || '';
            foldedStarts = new Set();
            deselectImage();
            hideFloatingToolbar();

            if (currentLang) {
                editor.classList.add('code-mode-active');
                gutter.style.display = 'block';
                if (toolbar) toolbar.style.display = 'none';
                editor.innerHTML = tokenizeText(rawBefore, currentLang, searchQuery, useRegex);
                updateGutter();
            } else {
                editor.classList.remove('code-mode-active');
                gutter.style.display = 'none';
                if (toolbar) toolbar.style.display = '';
                // Escape code text when returning to Rich Text to prevent XSS!
                const escapedLines = escapeHtml(rawBefore).replace(/\n/g, '<br>');
                editor.innerHTML = `<p>${escapedLines || '<br>'}</p>`;
            }
            if (sync) syncContent();
            if (emit) triggerEvent('modeChange', { mode: currentLang || 'rich-text' });
        };

        // ---------------------------------------------------------
        // SYNC & EVENT EMISSION
        // ---------------------------------------------------------
        const syncContent = () => {
            const html = getCleanHtml();
            const text = getPlainText();
            if (sourceView && !sourceMode) {
                sourceView.value = currentLang ? text : html;
            }
            updateStats();
            triggerEvent('change', { html, text });
        };

        // ---------------------------------------------------------
        // KEYBOARD SHORTCUTS, AUTO-CLOSING BRACKETS & PASTE SANITIZATION
        // ---------------------------------------------------------
        const AUTO_CLOSE_PAIRS = { '(': ')', '[': ']', '{': '}', '"': '"', "'": "'", '`': '`' };
        const CLOSING_CHARS = new Set(Object.values(AUTO_CLOSE_PAIRS));

        editor.addEventListener('input', () => {
            if (currentLang) {
                updateCodeView(true);
            }
            syncContent();
        }, { signal });

        const uploadAndInsertImageFile = async (file) => {
            if (!file || !onImageUpload || sourceMode || currentLang) return;
            editor.setAttribute('aria-busy', 'true');
            try {
                const uploaded = await onImageUpload(file, { editor, controller });
                if (!uploaded) return;
                const srcRaw = typeof uploaded === 'string' ? uploaded : uploaded.src;
                const altText = (typeof uploaded === 'object' && uploaded.alt) ? uploaded.alt : (file.name || 'Image');
                const cidAttr = (typeof uploaded === 'object' && uploaded.cid) ? ` data-cid="${escapeHtml(uploaded.cid)}"` : '';
                const safeSrc = sanitizeUrl(srcRaw, { allowDataImage: true, allowCidImage: allowCidImages, allowBlobImage: allowBlobImages });
                if (!safeSrc) return;
                editor.focus();
                if (lastEditorRange && editor.contains(lastEditorRange.commonAncestorContainer)) {
                    const sel = window.getSelection();
                    sel.removeAllRanges();
                    sel.addRange(lastEditorRange);
                }
                document.execCommand('insertHTML', false, `<img src="${escapeHtml(safeSrc)}" alt="${escapeHtml(altText)}"${cidAttr} style="max-width: 100%; border-radius: 6px;">`);
                syncContent();
            } catch (err) {
                await Dialogs.showMessage(t.imageDialogTitle, `${t.imageUploadError}: ${err && err.message ? err.message : String(err)}`, dialogOpts());
            } finally {
                editor.removeAttribute('aria-busy');
            }
        };

        editor.addEventListener('paste', (e) => {
            if (currentLang) {
                e.preventDefault();
                const text = (e.clipboardData || window.clipboardData)?.getData('text/plain') || '';
                document.execCommand('insertText', false, text);
                return;
            }
            if (onImageUpload && e.clipboardData) {
                const items = Array.from(e.clipboardData.items || []);
                const imgItem = items.find(it => it.kind === 'file' && /^image\//i.test(it.type || ''));
                if (imgItem) {
                    const file = imgItem.getAsFile();
                    if (file) {
                        e.preventDefault();
                        uploadAndInsertImageFile(file);
                        return;
                    }
                }
            }
            if (sanitizeEnabled && e.clipboardData) {
                const html = e.clipboardData.getData('text/html');
                if (html) {
                    e.preventDefault();
                    document.execCommand('insertHTML', false, cleanHtmlInput(html));
                    syncContent();
                }
            }
        }, { signal });

        if (onImageUpload) {
            editor.addEventListener('dragover', (e) => {
                if (currentLang || sourceMode) return;
                if (e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files')) {
                    e.preventDefault();
                    editor.classList.add('pulse-drop-active');
                }
            }, { signal });
            editor.addEventListener('dragleave', () => {
                editor.classList.remove('pulse-drop-active');
            }, { signal });
            editor.addEventListener('drop', (e) => {
                editor.classList.remove('pulse-drop-active');
                if (currentLang || sourceMode || !e.dataTransfer || !e.dataTransfer.files) return;
                const imgFiles = Array.from(e.dataTransfer.files).filter(f => /^image\//i.test(f.type || ''));
                if (imgFiles.length > 0) {
                    e.preventDefault();
                    imgFiles.forEach(file => uploadAndInsertImageFile(file));
                }
            }, { signal });
        }

        editor.addEventListener('keydown', (e) => {
            const isCtrlOrMeta = e.ctrlKey || e.metaKey;

            // Escape closes Search Panel or exits Fullscreen
            if (e.key === 'Escape') {
                if (searchPanel.style.display !== 'none') {
                    e.preventDefault();
                    closeSearchPanel();
                    return;
                }
                if (container.classList.contains('fullscreen-mode')) {
                    e.preventDefault();
                    handleCommand('toggleFullscreen');
                    return;
                }
                hideFloatingToolbar();
                deselectImage();
                return;
            }

            // Code Mode editing conveniences
            if (currentLang) {
                if (e.key === 'Tab') {
                    e.preventDefault();
                    const offset = getCodeCaretOffset(editor);
                    const raw = getCodeLinesText(editor);
                    if (offset !== null) {
                        const next = raw.slice(0, offset) + '    ' + raw.slice(offset);
                        editor.innerHTML = tokenizeText(next, currentLang, searchQuery, useRegex);
                        updateGutter();
                        setCodeCaretOffset(editor, offset + 4);
                        syncContent();
                    }
                    return;
                }

                if (e.key === 'Enter') {
                    e.preventDefault();
                    const offset = getCodeCaretOffset(editor);
                    const raw = getCodeLinesText(editor);
                    if (offset !== null) {
                        const lineStart = raw.lastIndexOf('\n', offset - 1) + 1;
                        const currentLine = raw.slice(lineStart, offset);
                        const indentMatch = currentLine.match(/^\s*/);
                        let indent = indentMatch ? indentMatch[0] : '';
                        const prevChar = raw[offset - 1];
                        const nextChar = raw[offset];
                        let insertion = '\n' + indent;
                        let caretDelta = insertion.length;

                        if (prevChar === '{' || prevChar === '[' || prevChar === '(') {
                            const extra = '    ';
                            if (AUTO_CLOSE_PAIRS[prevChar] === nextChar) {
                                insertion = '\n' + indent + extra + '\n' + indent;
                                caretDelta = 1 + indent.length + extra.length;
                            } else {
                                insertion = '\n' + indent + extra;
                                caretDelta = insertion.length;
                            }
                        }

                        const next = raw.slice(0, offset) + insertion + raw.slice(offset);
                        editor.innerHTML = tokenizeText(next, currentLang, searchQuery, useRegex);
                        updateGutter();
                        setCodeCaretOffset(editor, offset + caretDelta);
                        syncContent();
                    }
                    return;
                }

                // Auto-closing brackets & quotes
                if (!isCtrlOrMeta && !e.altKey) {
                    const sel = window.getSelection();
                    const isCollapsed = sel && sel.isCollapsed;
                    if (isCollapsed && Object.prototype.hasOwnProperty.call(AUTO_CLOSE_PAIRS, e.key)) {
                        const offset = getCodeCaretOffset(editor);
                        const raw = getCodeLinesText(editor);
                        if (offset !== null) {
                            const nextChar = raw[offset];
                            // Skip over existing identical closing quote
                            if (e.key === AUTO_CLOSE_PAIRS[e.key] && nextChar === e.key) {
                                e.preventDefault();
                                setCodeCaretOffset(editor, offset + 1);
                                return;
                            }
                            e.preventDefault();
                            const closeChar = AUTO_CLOSE_PAIRS[e.key];
                            const next = raw.slice(0, offset) + e.key + closeChar + raw.slice(offset);
                            editor.innerHTML = tokenizeText(next, currentLang, searchQuery, useRegex);
                            updateGutter();
                            setCodeCaretOffset(editor, offset + 1);
                            syncContent();
                            return;
                        }
                    } else if (isCollapsed && CLOSING_CHARS.has(e.key)) {
                        const offset = getCodeCaretOffset(editor);
                        const raw = getCodeLinesText(editor);
                        if (offset !== null && raw[offset] === e.key) {
                            e.preventDefault();
                            setCodeCaretOffset(editor, offset + 1);
                            return;
                        }
                    } else if (isCollapsed && e.key === 'Backspace') {
                        const offset = getCodeCaretOffset(editor);
                        const raw = getCodeLinesText(editor);
                        if (offset !== null && offset > 0 && AUTO_CLOSE_PAIRS[raw[offset - 1]] === raw[offset]) {
                            e.preventDefault();
                            const next = raw.slice(0, offset - 1) + raw.slice(offset + 1);
                            editor.innerHTML = tokenizeText(next, currentLang, searchQuery, useRegex);
                            updateGutter();
                            setCodeCaretOffset(editor, offset - 1);
                            syncContent();
                            return;
                        }
                    }
                }
            }

            // Rich-Text List Indentation via Tab / Shift+Tab (preserves Tab navigation outside lists)
            if (!currentLang && !sourceMode && e.key === 'Tab' && !isCtrlOrMeta && !e.altKey) {
                const sel = window.getSelection();
                if (sel && sel.rangeCount > 0 && editor.contains(sel.getRangeAt(0).commonAncestorContainer)) {
                    const r = sel.getRangeAt(0);
                    if (findClosestListItem(r.startContainer) && findClosestListItem(r.endContainer)) {
                        e.preventDefault();
                        handleCommand(e.shiftKey ? 'outdent' : 'indent');
                        return;
                    }
                }
            }

            // Global Editor Shortcuts
            if (isCtrlOrMeta) {
                const k = e.key.toLowerCase();

                if (k === 'f' || k === 'h') {
                    e.preventDefault();
                    handleCommand('toggleSearch');
                    return;
                }
                if (k === '/') {
                    e.preventDefault();
                    handleCommand('showShortcuts');
                    return;
                }

                // Rich-Text-Only Formatting Shortcuts (blocked in Code Mode)
                if (!currentLang) {
                    if (e.altKey) {
                        if (e.key === '1') { e.preventDefault(); handleCommand('formatBlock', { value: 'H1' }); return; }
                        if (e.key === '2') { e.preventDefault(); handleCommand('formatBlock', { value: 'H2' }); return; }
                        if (e.key === '3') { e.preventDefault(); handleCommand('formatBlock', { value: 'H3' }); return; }
                        if (e.key === '0') { e.preventDefault(); handleCommand('formatBlock', { value: 'P' }); return; }
                    }
                    if (e.shiftKey) {
                        if (e.key === '8' || e.key === '*') { e.preventDefault(); handleCommand('insertUnorderedList'); return; }
                        if (e.key === '7' || e.key === '&') { e.preventDefault(); handleCommand('insertOrderedList'); return; }
                    }
                    if (!e.altKey && !e.shiftKey) {
                        if (k === 'b') { e.preventDefault(); handleCommand('bold'); }
                        else if (k === 'i') { e.preventDefault(); handleCommand('italic'); }
                        else if (k === 'u') { e.preventDefault(); handleCommand('underline'); }
                        else if (k === 'k') { e.preventDefault(); handleCommand('createLink'); }
                        else if (e.key === ']' || e.code === 'BracketRight') { e.preventDefault(); handleCommand('indent'); }
                        else if (e.key === '[' || e.code === 'BracketLeft') { e.preventDefault(); handleCommand('outdent'); }
                    }
                }
            }
        }, { signal });

        document.addEventListener('selectionchange', () => {
            if (isDestroyed) return;
            const sel = window.getSelection();
            if (sel && sel.rangeCount > 0 && editor.contains(sel.getRangeAt(0).commonAncestorContainer)) {
                lastEditorRange = sel.getRangeAt(0).cloneRange();
                updateToolbarState();
            } else {
                hideFloatingToolbar();
            }
        }, { signal });

        editor.addEventListener('keyup', updateToolbarState, { signal });

        const parentForm = editor.closest('form');
        if (parentForm) {
            parentForm.addEventListener('submit', syncContent, { signal });
        }

        // Initial content setup
        if (sourceView && sourceView.value) {
            editor.innerHTML = !currentLang ? cleanHtmlInput(sourceView.value) : sourceView.value;
        } else if (!editor.innerHTML.trim()) {
            editor.innerHTML = '<p><br></p>';
        }

        // Apply initial language option if provided!
        if (currentLang) {
            applyLanguageMode(currentLang, { emit: false, sync: false });
        }

        updateStats();

        // ---------------------------------------------------------
        // EVENT EMITTER HELPERS
        // ---------------------------------------------------------
        function triggerEvent(eventName, data) {
            const cbName = `on${eventName.charAt(0).toUpperCase() + eventName.slice(1)}`;
            if (typeof options[cbName] === 'function') {
                try { options[cbName](data); } catch (e) {}
            }
            if (eventListeners.has(eventName)) {
                eventListeners.get(eventName).forEach(cb => {
                    try { cb(data); } catch (e) {}
                });
            }
        }

        // ---------------------------------------------------------
        // PUBLIC API CONTROLLER OBJECT
        // ---------------------------------------------------------
        const controller = {
            id: instanceId,
            editor,
            toolbar,
            sourceView,
            container,

            getContent() {
                return getCleanHtml();
            },

            getHtml() {
                return this.getContent();
            },

            setContent(content) {
                lastEditorRange = null;
                deselectImage();
                hideFloatingToolbar();
                if (sourceMode && sourceView) {
                    const nextVal = currentLang ? String(content ?? '') : cleanHtmlInput(content || '');
                    sourceView.value = nextVal;
                    updateStats();
                    triggerEvent('change', { html: getCleanHtml(), text: getPlainText() });
                    return;
                }
                if (currentLang) {
                    foldedStarts = new Set();
                    editor.innerHTML = tokenizeText(String(content ?? ''), currentLang, searchQuery, useRegex);
                    updateGutter();
                } else {
                    const safe = cleanHtmlInput(content || '');
                    editor.innerHTML = safe || '<p><br></p>';
                }
                syncContent();
            },

            setHtml(content) {
                return this.setContent(content);
            },

            insertHtml(html) {
                if (sourceMode || currentLang) return;
                const safe = cleanHtmlInput(html || '');
                if (!safe) return;
                editor.focus();
                if (lastEditorRange && editor.contains(lastEditorRange.commonAncestorContainer)) {
                    const sel = window.getSelection();
                    sel.removeAllRanges();
                    sel.addRange(lastEditorRange);
                }
                document.execCommand('insertHTML', false, safe);
                syncContent();
            },

            syncFromTextarea() {
                if (!sourceView) return;
                this.setContent(sourceView.value || '');
            },

            getMarkdown() {
                return htmlToMarkdown(getCleanHtml());
            },

            setMarkdown(md) {
                const html = markdownToHtml(String(md ?? ''));
                this.setContent(html);
                return html;
            },

            getText() {
                return getPlainText();
            },

            getStats() {
                const text = getPlainText().trim();
                const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
                return {
                    words,
                    characters: text.length,
                    readingTimeMinutes: words > 0 ? Math.ceil(words / 200) : 0
                };
            },

            setTheme(newTheme) {
                applyTheme(newTheme === 'dark' || newTheme === 'light' || newTheme === 'auto' ? newTheme : 'light', true);
            },

            setContrast(newContrast) {
                applyContrast(newContrast, true);
            },

            setLanguage(lang) {
                applyLanguageMode(lang, { emit: true, sync: true });
            },

            setApiKey(newKey) {
                currentApiKey = newKey || '';
            },

            focus() {
                editor.focus();
            },

            blur() {
                editor.blur();
            },

            execCommand(cmd, val = null) {
                return handleCommand(cmd, { command: cmd, value: val });
            },

            on(event, callback) {
                if (!eventListeners.has(event)) eventListeners.set(event, []);
                eventListeners.get(event).push(callback);
            },

            off(event, callback) {
                if (eventListeners.has(event)) {
                    eventListeners.set(event, eventListeners.get(event).filter(cb => cb !== callback));
                }
            },

            destroy() {
                if (isDestroyed) return;
                isDestroyed = true;
                lastEditorRange = null;
                abortController.abort();
                if (hostThemeObserver) {
                    hostThemeObserver.disconnect();
                    hostThemeObserver = null;
                }
                container.classList.remove('pulse-theme-dark', 'pulse-theme-light', 'pulse-compact');
                if (options.minHeight) container.style.removeProperty('--pulse-min-height');
                if (options.maxHeight) container.style.removeProperty('--pulse-max-height');
                if (activeContrastMode !== 'auto') {
                    container.removeAttribute('data-contrast');
                }
                deselectImage();
                clearRichTextSearchMarks();
                gutter.remove();
                searchPanel.remove();
                imageToolbar.remove();
                if (floatingToolbar) floatingToolbar.remove();
                if (statusBar) statusBar.remove();
                if (toolbar) {
                    toolbar.innerHTML = '';
                    toolbar.classList.remove('pulse-editor-toolbar');
                }
                if (createdWrapper && wrapper.parentNode) {
                    wrapper.parentNode.insertBefore(editor, wrapper);
                    wrapper.remove();
                } else if (wrapper) {
                    wrapper.style.display = '';
                }
                editor.style.display = '';
                if (sourceView) {
                    sourceView.style.display = 'none';
                }
                if (addedContainerClass) {
                    container.classList.remove('editor-container');
                }
                editor.classList.remove('editor-content-area', 'code-mode-active', 'is-empty');
                eventListeners.clear();
            }
        };

        triggerEvent('init', { controller });
        return controller;
    }

    // ---------------------------------------------------------
    // PROGRESSIVE TEXTAREA ENHANCER (Drop-In Helper for Form Fields)
    // ---------------------------------------------------------
    function enhanceTextarea(textareaTarget, options = {}) {
        const textarea = typeof textareaTarget === 'string'
            ? document.getElementById(textareaTarget)
            : textareaTarget;
        if (!textarea || textarea.tagName !== 'TEXTAREA') return null;
        if (textarea._pulseEditorController) return textarea._pulseEditorController;

        const container = document.createElement('div');
        container.className = 'editor-container';
        const toolbarEl = document.createElement('div');
        const editorEl = document.createElement('div');

        const parent = textarea.parentNode;
        parent.insertBefore(container, textarea);
        container.append(toolbarEl, editorEl, textarea);

        const prevDisplay = textarea.style.display;
        textarea.style.display = 'none';

        // Handle plain-text initial values gracefully when textarea has no HTML tags
        const rawInitial = textarea.value || '';
        const hasHtmlTags = /<[a-z][\s\S]*>/i.test(rawInitial);
        const initialValue = hasHtmlTags
            ? rawInitial
            : (rawInitial.trim()
                ? rawInitial.replace(/\r\n?/g, '\n').split(/\n{2,}/).map(p => `<p>${escapeHtml(p).replace(/\n/g, '<br>')}</p>`).join('')
                : '');
        if (initialValue !== rawInitial) {
            textarea.value = initialValue;
        }

        const mergedOpts = {
            preset: 'compact',
            placeholder: textarea.getAttribute('placeholder') || '',
            ariaLabel: textarea.getAttribute('aria-label') || '',
            ...options
        };

        const controller = initializePulseEditor(toolbarEl, editorEl, textarea, mergedOpts);
        if (!controller) {
            textarea.style.display = prevDisplay;
            parent.insertBefore(textarea, container);
            container.remove();
            return null;
        }

        const origDestroy = controller.destroy.bind(controller);
        controller.destroy = () => {
            origDestroy();
            if (container.parentNode) {
                container.parentNode.insertBefore(textarea, container);
                container.remove();
            }
            textarea.style.display = prevDisplay;
            delete textarea._pulseEditorController;
        };

        textarea._pulseEditorController = controller;
        return controller;
    }

    return {
        initializePulseEditor,
        PulseEditor: {
            init: initializePulseEditor,
            initializePulseEditor,
            enhanceTextarea,
            PRESETS: ['default', 'email', 'compact'],
            callGeminiAPI,
            Dialogs,
            ICONS,
            LOCALES,
            escapeHtml,
            sanitizeUrl,
            sanitizeHtml,
            tokenizeText,
            tokenizeInline,
            markdownToHtml,
            htmlToMarkdown
        }
    };
}));
