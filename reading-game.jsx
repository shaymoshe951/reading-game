import { useState, useCallback, useMemo, useEffect } from "react";

const PASSAGES = [
  {
    title: "הָאָבִיב",
    text: "עוֹנַת הָאָבִיב מַגִּיעָה אַחֲרֵי הַחֹרֶף. מֶזֶג הָאֲוִיר מַתְחִיל לְהִתְחַמֵּם וְהַיָּמִים מִתְאָרְכִים. בְּיִשְׂרָאֵל, הָאָבִיב מַתְחִיל בְּחֹדֶשׁ מֵרְץ וְנִמְשָׁךְ עַד יוּנִי. בְּעוֹנָה זוֹ הַטֶּמְפֵּרָטוּרָה נְעִימָה, וְלָרֹב לֹא קַר מִדַּי וְלֹא חַם מִדַּי. הַטֶּבַע מִתְעוֹרֵר בָּאָבִיב. הָעֵצִים מַצְמִיחִים עָלִים חֲדָשִׁים, הַפְּרָחִים פּוֹרְחִים וְהַשָּׂדוֹת מוֹרִיקִים. הַפְּרָחִים מַתְחִילִים לִפְרֹחַ בִּצְבָעִים מַרְהִיבִים, וְהַצִּפּוֹרִים חוֹזְרוֹת מִקַּיִץ חַם בִּמְקוֹמוֹת אֲחֵרִים. אֲנָשִׁים יוֹצְאִים לְטַיֵּל בַּטֶּבַע, נֶהֱנִים מֵהַנּוֹפִים הַיָּפִים וּמֵרֵיחוֹת הַפְּרִיחָה.",
    questions: [
      {
        q: "אַחֲרֵי אֵיזוֹ עוֹנָה מַגִּיעַ הָאָבִיב?",
        answer: "אחרי החורף",
        options: ["אחרי הקיץ", "אחרי החורף", "אחרי הסתיו", "אחרי האביב"],
        correctIndex: 1,
        fillBlanks: { template: "אחרי ה_____", blanks: ["חורף"] }
      },
      {
        q: "מָתַי מַתְחִיל הָאָבִיב בְּיִשְׂרָאֵל וּמָתַי מִסְתַּיֵּם?",
        answer: "מתחיל בחודש מרץ ונמשך עד יוני",
        options: ["מרץ עד אוגוסט", "מרץ עד יוני", "ינואר עד מרץ", "אפריל עד ספטמבר"],
        correctIndex: 1,
        fillBlanks: { template: "מתחיל בחודש _____ ונמשך עד _____", blanks: ["מרץ", "יוני"] }
      },
      {
        q: "מָה עוֹשִׂים אֲנָשִׁים בָּאָבִיב עַל פִּי הַטֵּקְסְט?",
        answer: "יוצאים לטייל בטבע ונהנים מהנופים היפים ומריחות הפריחה",
        options: ["ישנים בבית", "יוצאים לטייל בטבע ונהנים מהנופים", "שוחים בים", "עושים שיעורי בית"],
        correctIndex: 1,
        fillBlanks: { template: "יוצאים ל_____ בטבע, נהנים מה_____ היפים ומריחות ה_____", blanks: ["טייל", "נופים", "פריחה"] }
      }
    ]
  },
  {
    title: "בַּעֲלֵי חַיִּים בָּאָבִיב",
    text: "בְּבוֹא הָאָבִיב, מִתְרַחֲשִׁים שִׁנּוּיִים מַשְׁמָעוּתִיִּים בְּעוֹלַם הַחַי. עֲלִיַּת הַטֶּמְפֵּרָטוּרוֹת וְהַשֶּׁפַע הַיַּחֲסִי שֶׁל מָזוֹן מְבִיאִים לְשִׁנּוּיִים בְּהִתְנַהֲגוּתָם וּבְמִבְנֵה גּוּפָם שֶׁל בַּעֲלֵי חַיִּים רַבִּים. אַחַת הַתּוֹפָעוֹת הַבּוֹלְטוֹת בְּיוֹתֵר הִיא נְדִידַת הַצִּפּוֹרִים. מִינִים רַבִּים שֶׁל צִפּוֹרִים, אֲשֶׁר בִּלּוּ אֶת הַחֹרֶף בַּאֲזוֹרִים חַמִּים יוֹתֵר, שָׁבִים כָּעֵת לַאֲזוֹרֵי הַקִּנּוּן שֶׁלָּהֶם. יִשְׂרָאֵל, הַמְּמֻקֶּמֶת בִּנְתִיב נְדִידָה מֶרְכָּזִי, זוֹכָה לִרְאוֹת מִגְוָן עָשִׁיר שֶׁל צִפּוֹרִים נוֹדְדוֹת, כְּגוֹן חֲסִידוֹת, סְנוּנִיּוֹת וּשְׁרַקְרַקִּים. בְּמַקְבִּיל לַנְּדִידָה, מַתְחִילָה עוֹנַת הָרְבִּיָּה. בִּתְקוּפָה זוֹ, הַצִּפּוֹרִים בּוֹנוֹת קִנִּים, מְטִילוֹת בֵּיצִים וּמְטַפְּלוֹת בְּגוֹזְלֵיהֶן. הַזְּכָרִים מַשְׁמִיעִים קוֹלוֹת שִׁירָה מְיֻחָדִים לִמְשֹׁךְ בְּנוֹת זוּג, וְהַנְּקֵבוֹת עֲסוּקוֹת בְּאִסּוּף חֳמָרִים לִבְנִיַּת הַקֵּן.",
    questions: [
      {
        q: "אֵילוּ גוֹרְמִים מְבִיאִים לְשִׁנּוּיִים בַּהִתְנַהֲגוּת וּבְמִבְנֵה גוּפָם שֶׁל בַּעֲלֵי חַיִּים?",
        answer: "עליית הטמפרטורות והשפע היחסי של מזון",
        options: ["הגשם והשלג", "עליית הטמפרטורות והשפע של מזון", "הרוח החזקה", "ירידת הטמפרטורות"],
        correctIndex: 1,
        fillBlanks: { template: "עליית ה_____ והשפע היחסי של _____", blanks: ["טמפרטורות", "מזון"] }
      },
      {
        q: "אֵיזוֹ תּוֹפָעָה בּוֹלֶטֶת מִתְרַחֶשֶׁת בְּעוֹנַת הָאָבִיב בְּקֶרֶב הַצִּפּוֹרִים?",
        answer: "נדידת הציפורים",
        options: ["הציפורים ישנות", "נדידת הציפורים", "הציפורים שותות מים", "הציפורים אוכלות דגים"],
        correctIndex: 1,
        fillBlanks: { template: "_____ הציפורים", blanks: ["נדידת"] }
      },
      {
        q: "אֵילוּ צִפּוֹרִים נוֹדְדוֹת נִתָּן לִרְאוֹת בְּיִשְׂרָאֵל עַל פִּי הַטֵּקְסְט?",
        answer: "חסידות, סנוניות ושרקרקים",
        options: ["נשרים ויונים", "חסידות, סנוניות ושרקרקים", "תוכים ועורבים", "ינשופים ודרורים"],
        correctIndex: 1,
        fillBlanks: { template: "_____, _____ ו_____", blanks: ["חסידות", "סנוניות", "שרקרקים"] }
      }
    ]
  },
  {
    title: "הַאֲבָקָה",
    text: "לַמְרוֹת שִׁטְחָהּ הַמְּצֻמְצָם שֶׁל יִשְׂרָאֵל, הִיא מְאֻפְיֶנֶת בְּמִגְוָן בִּיוֹלוֹגִי עָשִׁיר שֶׁל צִמְחִיָּה, הַמִּתְבַּטֵּא בִּפְרִיחַת שִׂיא בְּעוֹנַת הָאָבִיב. הַפְּרִיחָה הָאֲבִיבִית מִתְרַחֶשֶׁת בְּעִקָּר בִּזְכוּת הַגְּשָׁמִים שֶׁיָּרְדוּ בַּחֹרֶף וְהִתְחַמְּמוּת הָאֲדָמָה, הַמְּסַפְּקִים תְּנָאִים אוֹפְּטִימָלִיִּים לִצְמִיחָה וְלִפְרִיחָה. אֶחָד מֵהַתַּהֲלִיכִים הַחֲשׁוּבִים שֶׁמִּתְרַחֲשִׁים בִּזְמַן הַפְּרִיחָה הוּא הַהַאֲבָקָה. דְּבוֹרֵי הַבַּר, פַּרְפָּרִים וַחֲרָקִים אֲחֵרִים עוֹזְרִים לַצְּמָחִים לְהִתְרַבּוֹת וּלְהַמְשִׁיךְ לִגְדֹּל. בְּמַהֲלַךְ הָאָבִיב, כַּאֲשֶׁר הַפְּרָחִים פּוֹרְחִים, דְּבוֹרֵי הַבַּר וַחֲרָקִים אֲחֵרִים עָפִים בֵּין הַפְּרָחִים וּמַעֲבִירִים אַבְקָה מִפֶּרַח אֶחָד לְפֶרַח אַחֵר. כַּאֲשֶׁר הַצְּמָחִים פּוֹרְחִים וְהָאַבְקָה מַצְלִיחָה, אָנוּ זוֹכִים לִרְאוֹת עוֹד וְעוֹד פְּרָחִים יָפִים בַּטֶּבַע!",
    questions: [
      {
        q: "מָהֵם הַגּוֹרְמִים הָעִקָּרִיִּים לַפְּרִיחָה הָאֲבִיבִית בְּיִשְׂרָאֵל?",
        answer: "הגשמים שירדו בחורף והתחממות האדמה",
        options: ["השמש והרוח", "הגשמים שירדו בחורף והתחממות האדמה", "השלג שנמס", "הדשנים בקרקע"],
        correctIndex: 1,
        fillBlanks: { template: "ה_____ שירדו בחורף ו_____ האדמה", blanks: ["גשמים", "התחממות"] }
      },
      {
        q: "מַהִי הַתּוֹצָאָה שֶׁל הַאֲבָקָה מֻצְלַחַת?",
        answer: "אנו זוכים לראות עוד ועוד פרחים יפים בטבע",
        options: ["העצים גדלים", "אנו זוכים לראות עוד ועוד פרחים יפים בטבע", "הדבורים עושות דבש", "הגשם יורד"],
        correctIndex: 1,
        fillBlanks: { template: "אנו זוכים לראות עוד ועוד _____ יפים ב_____", blanks: ["פרחים", "טבע"] }
      },
      {
        q: "אֵילוּ יְצוּרִים עוֹזְרִים לַצְּמָחִים לְהִתְרַבּוֹת?",
        answer: "דבורי הבר, פרפרים וחרקים אחרים",
        options: ["ציפורים ודגים", "דבורי הבר, פרפרים וחרקים אחרים", "חתולים וכלבים", "נמלים בלבד"],
        correctIndex: 1,
        fillBlanks: { template: "דבורי ה_____, _____ וחרקים אחרים", blanks: ["בר", "פרפרים"] }
      }
    ]
  },
  {
    title: "חַג הַפֶּסַח",
    text: "בְּחַג הַפֶּסַח אָנוּ זוֹכְרִים אֶת שִׁחְרוּר בְּנֵי יִשְׂרָאֵל מֵעַבְדוּת לִפְנֵי אַלְפֵי שָׁנִים. בְּמַהֲלַךְ שִׁבְעָה יָמִים, אָנוּ חוֹגְגִים אֶת הַחֵרוּת וְנִמְנָעִים מֵאֲכִילַת חָמֵץ. בִּמְקוֹם לֶחֶם רָגִיל, אֲנַחְנוּ אוֹכְלִים מַצּוֹת - לֶחֶם שָׁטוּחַ שֶׁלֹּא הִסְפִּיק לִתְפֹּחַ. לִפְנֵי הַחַג, מִשְׁפָּחוֹת רַבּוֹת עוֹרְכוֹת נִקָּיוֹן יְסוֹדִי בְּבָתֵּיהֶן כְּדֵי לְהָסִיר כָּל פֵּרוּר שֶׁל חָמֵץ. בְּלֵיל הַסֵּדֶר, הַלַּיְלָה הָרִאשׁוֹן שֶׁל הַחַג, מִתְכַּנְּסִים יַחַד וְקוֹרְאִים אֶת הַהַגָּדָה, שֶׁמְּסַפֶּרֶת אֶת סִפּוּר יְצִיאַת מִצְרַיִם. בַּאֲרוּחַת לֵיל הַסֵּדֶר יֵשׁ סִימָנִים מְיֻחָדִים כְּמוֹ מָרוֹר, חֲרֹסֶת, וְכוֹס יַיִן לְאֵלִיָּהוּ הַנָּבִיא. בְּחַג זֶה, שָׂמִים דָּגֵשׁ עַל חֲשִׁיבוּת הַעֲבָרַת סִפּוּר יְצִיאַת מִצְרַיִם לַיְּלָדִים. בְּנוֹסָף, זוֹהִי הִזְדַּמְּנוּת לְהִתְכַּנְּסוּת מִשְׁפַּחְתִּית וְחֶבְרָתִית, שֶׁבָּהּ אָנוּ חוֹלְקִים סִפּוּרִים, שִׁירִים וּמִנְהָגִים מָסָרְתִּיִּים.",
    questions: [
      {
        q: "מִמָּה נִמְנָעִים בְּמַהֲלַךְ שִׁבְעַת יְמֵי פֶּסַח?",
        answer: "מאכילת חמץ",
        options: ["מאכילת ירקות", "מאכילת חמץ", "משתיית מים", "מאכילת פירות"],
        correctIndex: 1,
        fillBlanks: { template: "מאכילת _____", blanks: ["חמץ"] }
      },
      {
        q: "כִּתְבוּ 3 סִימָנִים הַמּוּזְכָּרִים בַּטֵּקְסְט כְּחֵלֶק מֵאֲרוּחַת לֵיל הַסֵּדֶר.",
        answer: "מרור, חרוסת וכוס יין לאליהו הנביא",
        options: ["מצה, לחם ודבש", "מרור, חרוסת וכוס יין לאליהו הנביא", "תפוח, דבש ורימון", "ביצה, חלב ולחם"],
        correctIndex: 1,
        fillBlanks: { template: "_____, _____ וכוס יין ל_____ הנביא", blanks: ["מרור", "חרוסת", "אליהו"] }
      },
      {
        q: "אֵיזוֹ הִזְדַּמְנוּת מְסַפֵּק חַג הַפֶּסַח לְמִשְׁפָּחוֹת?",
        answer: "הזדמנות להתכנסות משפחתית וחברתית",
        options: ["הזדמנות לנסוע לחו\"ל", "הזדמנות להתכנסות משפחתית וחברתית", "הזדמנות לקנות מתנות", "הזדמנות לישון הרבה"],
        correctIndex: 1,
        fillBlanks: { template: "הזדמנות להתכנסות _____ ו_____", blanks: ["משפחתית", "חברתית"] }
      }
    ]
  },
  {
    title: "אֵלִיָּהוּ הַנָּבִיא",
    text: "אֵלִיָּהוּ הַנָּבִיא מוֹפִיעַ בְּסֵפֶר מְלָכִים בַּתָּנַ\"ךְ כְּנָבִיא שֶׁפָּעַל בְּמַמְלֶכֶת יִשְׂרָאֵל בִּתְקוּפַת מַלְכוּתָם שֶׁל אַחְאָב וַאֲחַזְיָה בַּמֵּאָה הַ9- לִפְנֵי הַסְּפִירָה. בְּלֵיל הַסֵּדֶר, נָהוּג לְהַצִּיב כּוֹס חֲמִישִׁית הַמְּיֹעֶדֶת לְאֵלִיָּהוּ וְלִפְתֹּחַ אֶת דֶּלֶת הַבַּיִת לְהַזְמָנָתוֹ. מִנְהָג זֶה הִתְפַּתֵּחַ מִתּוֹךְ הָאֱמוּנָה שֶׁאֵלִיָּהוּ יְבַשֵּׂר עַל הַגְּאֻלָּה הָעֲתִידִית. חֲכָמִים קִשְּׁרוּ בֵּין אֵלִיָּהוּ לְבֵין גְּאֻלַּת הָעָם הַיְּהוּדִי בְּהִסְתַּמֵּךְ עַל נְבוּאַת מַלְאָכִי: \"הִנֵּה אָנֹכִי שֹׁלֵחַ לָכֶם אֵת אֵלִיָּה הַנָּבִיא לִפְנֵי בּוֹא יוֹם ה'\". הַמָּסֹרֶת שֶׁל כּוֹס אֵלִיָּהוּ מְשַׁלֶּבֶת אֶת רַעְיוֹן הַגְּאֻלָּה הָאִישִׁית וְהַלְּאֻמִּית עִם צִפִּיָּה לְעָתִיד טוֹב יוֹתֵר.",
    questions: [
      {
        q: "בְּאֵיזֶה סֵפֶר בַּתָּנַ\"ךְ מוֹפִיעַ אֵלִיָּהוּ הַנָּבִיא?",
        answer: "ספר מלכים",
        options: ["ספר בראשית", "ספר מלכים", "ספר שמות", "ספר תהילים"],
        correctIndex: 1,
        fillBlanks: { template: "ספר _____", blanks: ["מלכים"] }
      },
      {
        q: "מַהוּ הַמִּנְהָג הַקָּשׁוּר לְאֵלִיָּהוּ הַנָּבִיא בְּלֵיל הַסֵּדֶר?",
        answer: "להציב כוס חמישית המיועדת לאליהו ולפתוח את דלת הבית להזמנתו",
        options: ["לשיר שירים", "להציב כוס חמישית ולפתוח את דלת הבית", "לאכול מצה", "לקרוא בתורה"],
        correctIndex: 1,
        fillBlanks: { template: "להציב _____ חמישית המיועדת לאליהו ולפתוח את _____ הבית להזמנתו", blanks: ["כוס", "דלת"] }
      },
      {
        q: "מָה הָאֱמוּנָה שֶׁבְּבָסִיס הַמִּנְהָג שֶׁל כּוֹס אֵלִיָּהוּ?",
        answer: "שאליהו יבשר על הגאולה העתידית",
        options: ["שאליהו יביא מתנות", "שאליהו יבשר על הגאולה העתידית", "שאליהו ילמד תורה", "שאליהו יבנה בית מקדש"],
        correctIndex: 1,
        fillBlanks: { template: "שאליהו _____ על ה_____ העתידית", blanks: ["יבשר", "גאולה"] }
      }
    ]
  },
  {
    title: "לֵיל הַסֵּדֶר",
    text: "לֵיל הַסֵּדֶר מִתְנַהֵל לְפִי 15 סִימָנִים שֶׁנִּקְרָאִים \"סִימָנֵי הַסֵּדֶר\". לְכָל סִימָן יֵשׁ שֵׁם מְיֻחָד כְּמוֹ \"קָדֵשׁ\", \"וּרְחַץ\", \"כַּרְפַּס\" וְ\"מַגִּיד\". שְׁלָבִים אֵלֶּה עוֹזְרִים לָנוּ לַעֲקֹב בִּקְרִיאַת הַהַגָּדָה. בְּמַהֲלַךְ הַסֵּדֶר, שׁוֹתִים אַרְבַּע כּוֹסוֹת יַיִן שֶׁמְּסַמְּלוֹת אֶת אַרְבַּע לְשׁוֹנוֹת הַגְּאֻלָּה. בְּשֻׁלְחַן הַסֵּדֶר יֵשׁ קְעָרָה עִם סִימָנִים שׁוֹנִים: מָרוֹר (יֶרֶק מַר) שֶׁמַּזְכִּיר אֶת הַסֵּבֶל בְּמִצְרַיִם, חֲרֹסֶת שֶׁמַּזְכִּירָה אֶת הַטִּיט שֶׁשִּׁמֵּשׁ לִבְנִיַּת הַפִּירָמִידוֹת וּזְרוֹעַ שֶׁמַּזְכִּירָה אֵיךְ ה' הוֹצִיא אֶת בְּנֵי יִשְׂרָאֵל מִמִּצְרַיִם. לִקְרַאת סוֹף הַסֵּדֶר, נוֹהֲגִים לְהַחְבִּיא חֲתִיכַת מַצָּה שֶׁנִּקְרֵאת \"אֲפִיקוֹמָן\" וְהַיְּלָדִים צְרִיכִים לִמְצֹא אוֹתָהּ. הַסֵּדֶר מִסְתַּיֵּם בְּשִׁירִים שְׂמֵחִים וּבְתִקְוָה \"לְשָׁנָה הַבָּאָה בִּירוּשָׁלַיִם\".",
    questions: [
      {
        q: "מָה מְסַמְּלוֹת אַרְבַּע כּוֹסוֹת הַיַּיִן שֶׁאָנוּ שׁוֹתִים בְּלֵיל הַסֵּדֶר?",
        answer: "ארבע לשונות הגאולה",
        options: ["ארבע עונות השנה", "ארבע לשונות הגאולה", "ארבעת המינים", "ארבע אמהות"],
        correctIndex: 1,
        fillBlanks: { template: "ארבע _____ ה_____", blanks: ["לשונות", "גאולה"] }
      },
      {
        q: "מָהֵם הַסִּימָנִים הַנִּמְצָאִים בְּקַעֲרַת הַסֵּדֶר עַל פִּי הַטֵּקְסְט?",
        answer: "מרור, חרוסת וזרוע",
        options: ["מצה, יין ותפוח", "מרור, חרוסת וזרוע", "ביצה, כרפס ולחם", "דבש, חלב ומים"],
        correctIndex: 1,
        fillBlanks: { template: "_____, _____ ו_____", blanks: ["מרור", "חרוסת", "זרוע"] }
      },
      {
        q: "כֵּיצַד מִסְתַּיֵּם הַסֵּדֶר?",
        answer: "בשירים שמחים ובתקווה לשנה הבאה בירושלים",
        options: ["באכילת עוגה", "בשירים שמחים ובתקווה לשנה הבאה בירושלים", "בשינה מוקדמת", "בצפייה בטלוויזיה"],
        correctIndex: 1,
        fillBlanks: { template: "בשירים _____ ובתקווה \"לשנה הבאה ב_____\"", blanks: ["שמחים", "ירושלים"] }
      }
    ]
  },
  {
    title: "עֶשֶׂר הַמַּכּוֹת",
    text: "עֶשֶׂר הַמַּכּוֹת הֵן סִדְרַת אֵרוּעִים שֶׁהִתְרַחֲשׁוּ בְּמִצְרַיִם לִפְנֵי יְצִיאַת בְּנֵי יִשְׂרָאֵל לְחֵרוּת. כַּאֲשֶׁר פַּרְעֹה סֵרֵב לְשַׁחְרֵר אֶת בְּנֵי יִשְׂרָאֵל מֵעַבְדוּת, שָׁלַח ה' עֶשֶׂר מַכּוֹת עַל מִצְרַיִם כְּדֵי לְשַׁכְנֵעַ אֶת פַּרְעֹה לְשַׁנּוֹת אֶת דַּעְתּוֹ. הַמַּכּוֹת כָּלְלוּ: דָּם (הֲפִיכַת מֵי הַנִּילוּס לְדָם), צְפַרְדֵּעַ, כִּנִּים, עָרוֹב (חַיּוֹת טוֹרְפוֹת), דֶּבֶר (מַגֵּפָה בְּבַעֲלֵי חַיִּים), שְׁחִין (פְּצָעִים), בָּרָד, אַרְבֶּה (נְחִילֵי חֲרָקִים שֶׁאָכְלוּ אֶת הַיְּבוּלִים), חֹשֶׁךְ (שְׁלוֹשָׁה יָמִים שֶׁל אֲפֵלָה בָּהֶם לֹא הָיָה נִתָּן לָזוּז) וְהָאַחֲרוֹנָה וְהַקָּשָׁה מִכֻּלָּן - מַכַּת בְּכוֹרוֹת, שֶׁבָּהּ מֵתוּ כָּל בְּכוֹרֵי מִצְרַיִם. בְּלֵיל הַסֵּדֶר, אָנוּ מַזְכִּירִים אֶת הַמַּכּוֹת בַּהַגָּדָה וְנוֹהֲגִים לְטַפְטֵף טִפַּת יַיִן מֵהַכּוֹס בְּעֵת אֲמִירַת שֵׁם כָּל מַכָּה. הַמַּכּוֹת מְסַמְּלוֹת אֶת כּוֹחוֹ שֶׁל ה' וְאֶת הַתַּהֲלִיךְ הַהַדְרָגָתִי שֶׁהוֹבִיל לִיצִיאַת בְּנֵי יִשְׂרָאֵל מִמִּצְרַיִם.",
    questions: [
      {
        q: "מַהִי מַכַּת דָּבָר?",
        answer: "מגפה בבעלי חיים",
        options: ["שיטפון גדול", "מגפה בבעלי חיים", "רעידת אדמה", "שריפה גדולה"],
        correctIndex: 1,
        fillBlanks: { template: "_____ בבעלי _____", blanks: ["מגפה", "חיים"] }
      },
      {
        q: "מָה קָרָה בְּמַכַּת בְּכוֹרוֹת?",
        answer: "מתו כל בכורי מצרים",
        options: ["ירד גשם חזק", "מתו כל בכורי מצרים", "היה חושך גדול", "באו צפרדעים"],
        correctIndex: 1,
        fillBlanks: { template: "מתו כל _____ _____", blanks: ["בכורי", "מצרים"] }
      },
      {
        q: "מָה מְסַמְּלוֹת מַכּוֹת מִצְרַיִם?",
        answer: "את כוחו של ה' ואת התהליך ההדרגתי שהוביל ליציאת בני ישראל ממצרים",
        options: ["את עוצמת הטבע", "את כוחו של ה' ואת התהליך ההדרגתי ליציאת בני ישראל", "את חוכמת משה", "את אומץ בני ישראל"],
        correctIndex: 1,
        fillBlanks: { template: "את _____ של ה' ואת התהליך _____ שהוביל ליציאת בני ישראל ממצרים", blanks: ["כוחו", "ההדרגתי"] }
      }
    ]
  }
];

const TOTAL_QUESTIONS = PASSAGES.reduce((sum, p) => sum + p.questions.length, 0);
const GRID_SIZE = 5;
const TOTAL_CELLS = GRID_SIZE * GRID_SIZE;

const KPOP_SVG = (revealed) => {
  const chars = [
    { x: 50, y: 280, hair: "#ff69b4", outfit: "#1a1a2e", skin: "#fde8d0", horns: "#cc0066", wing: "#ff1493" },
    { x: 175, y: 280, hair: "#9b59b6", outfit: "#16213e", skin: "#fde8d0", horns: "#7b2d8e", wing: "#8e44ad" },
    { x: 300, y: 280, hair: "#e74c3c", outfit: "#0f3460", skin: "#fde8d0", horns: "#c0392b", wing: "#e74c3c" },
    { x: 425, y: 280, hair: "#3498db", outfit: "#1a1a2e", skin: "#fde8d0", horns: "#2980b9", wing: "#3498db" },
  ];

  let svg = `<svg viewBox="0 0 500 400" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0a0015"/>
        <stop offset="50%" stop-color="#1a0030"/>
        <stop offset="100%" stop-color="#0d001a"/>
      </linearGradient>
      <filter id="glow"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <filter id="softglow"><feGaussianBlur stdDeviation="6" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect width="500" height="400" fill="url(#bg)"/>
    ${[...Array(30)].map(() => `<circle cx="${Math.random()*500}" cy="${Math.random()*400}" r="${Math.random()*2+0.5}" fill="white" opacity="${Math.random()*0.7+0.3}"/>`).join('')}
    <text x="250" y="50" text-anchor="middle" font-family="Georgia,serif" font-size="28" fill="#ff69b4" filter="url(#glow)" font-weight="bold">✦ DEMON GIRLS ✦</text>
    <text x="250" y="75" text-anchor="middle" font-family="Arial" font-size="12" fill="#cc88ff" letter-spacing="4">K-POP</text>`;

  chars.forEach((c, i) => {
    svg += `
    <g transform="translate(${c.x}, ${c.y})">
      <!-- Wing -->
      <path d="M-15,-60 C-45,-100 -55,-50 -25,-40 C-50,-70 -40,-30 -15,-35" fill="${c.wing}" opacity="0.4"/>
      <path d="M65,-60 C95,-100 105,-50 75,-40 C100,-70 90,-30 65,-35" fill="${c.wing}" opacity="0.4"/>
      <!-- Body -->
      <ellipse cx="25" cy="20" rx="22" ry="35" fill="${c.outfit}"/>
      <!-- Head -->
      <circle cx="25" cy="-35" r="22" fill="${c.skin}"/>
      <!-- Hair -->
      <path d="M3,-55 Q25,-75 47,-55 Q50,-35 45,-25 L40,-30 Q25,-45 10,-30 L5,-25 Q0,-35 3,-55" fill="${c.hair}"/>
      <path d="M5,-25 Q0,-15 3,-5" stroke="${c.hair}" stroke-width="3" fill="none"/>
      <path d="M45,-25 Q50,-15 47,-5" stroke="${c.hair}" stroke-width="3" fill="none"/>
      <!-- Horns -->
      <path d="M12,-52 L5,-75 L18,-55" fill="${c.horns}" filter="url(#glow)"/>
      <path d="M38,-52 L45,-75 L32,-55" fill="${c.horns}" filter="url(#glow)"/>
      <!-- Eyes -->
      <ellipse cx="18" cy="-35" rx="4" ry="4.5" fill="white"/>
      <ellipse cx="32" cy="-35" rx="4" ry="4.5" fill="white"/>
      <circle cx="18" cy="-35" r="2.5" fill="#1a1a2e"/>
      <circle cx="32" cy="-35" r="2.5" fill="#1a1a2e"/>
      <circle cx="19" cy="-36" r="1" fill="white"/>
      <circle cx="33" cy="-36" r="1" fill="white"/>
      <!-- Mouth -->
      <path d="M21,-25 Q25,-22 29,-25" stroke="#e8a0a0" stroke-width="1.2" fill="none"/>
      <!-- Tail -->
      <path d="M25,55 Q35,70 20,80 Q30,75 25,85" stroke="${c.horns}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <circle cx="25" cy="87" r="4" fill="${c.horns}"/>
      <!-- Glow aura -->
      <circle cx="25" cy="0" r="50" fill="${c.wing}" opacity="0.05" filter="url(#softglow)"/>
    </g>`;
  });

  svg += `<text x="250" y="385" text-anchor="middle" font-family="Arial" font-size="10" fill="#666">♡ Complete the puzzle to reveal the full image ♡</text></svg>`;
  return svg;
};

function PuzzleGrid({ revealedCells, totalCells }) {
  const svgString = useMemo(() => KPOP_SVG(revealedCells), [revealedCells]);
  const dataUrl = useMemo(() => {
    const encoded = btoa(unescape(encodeURIComponent(svgString)));
    return `data:image/svg+xml;base64,${encoded}`;
  }, [svgString]);

  return (
    <div style={{ position: "relative", width: "100%", maxWidth: 340, margin: "0 auto", aspectRatio: "5/4", borderRadius: 16, overflow: "hidden", border: "3px solid #ff69b4", boxShadow: "0 0 30px rgba(255,105,180,0.3)" }}>
      <img src={dataUrl} alt="Puzzle" style={{ width: "100%", height: "100%", display: "block" }} />
      <div style={{ position: "absolute", inset: 0, display: "grid", gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`, gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)` }}>
        {Array.from({ length: totalCells }).map((_, i) => (
          <div key={i} style={{
            background: revealedCells.has(i) ? "transparent" : "linear-gradient(135deg, #1a0030 0%, #2d0050 100%)",
            borderRadius: 0,
            border: revealedCells.has(i) ? "none" : "1px solid rgba(255,105,180,0.15)",
            transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            color: "#ff69b480",
            backdropFilter: revealedCells.has(i) ? "none" : "blur(4px)",
          }}>
            {!revealedCells.has(i) && "✦"}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", bottom: 8, left: 0, right: 0, textAlign: "center", fontSize: 13, color: "#ff69b4", textShadow: "0 0 10px rgba(255,105,180,0.5)", fontWeight: 600 }}>
        {revealedCells.size}/{totalCells}
      </div>
    </div>
  );
}

const DIFFICULTY_LABELS = { easy: "קַל", medium: "בֵּינוֹנִי", hard: "קָשֶׁה" };
const DIFFICULTY_COLORS = { easy: "#2ecc71", medium: "#f39c12", hard: "#e74c3c" };
const DIFFICULTY_EMOJI = { easy: "⭐", medium: "⭐⭐", hard: "⭐⭐⭐" };

export default function ReadingGame() {
  const [difficulty, setDifficulty] = useState(null);
  const [currentPassage, setCurrentPassage] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [revealedCells, setRevealedCells] = useState(new Set());
  const [score, setScore] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [blanksInput, setBlanksInput] = useState([]);
  const [freeInput, setFreeInput] = useState("");
  const [gameComplete, setGameComplete] = useState(false);
  const [usedQuestions, setUsedQuestions] = useState(new Set());
  const [showConfetti, setShowConfetti] = useState(false);
  const [checking, setChecking] = useState(false);
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY || "";

  const allQuestions = useMemo(() => {
    const qs = [];
    PASSAGES.forEach((p, pi) => {
      p.questions.forEach((q, qi) => {
        qs.push({ passageIndex: pi, questionIndex: qi, ...q, passage: p });
      });
    });
    return qs;
  }, []);

  const getNextQuestion = useCallback(() => {
    const available = allQuestions.filter((_, i) => !usedQuestions.has(i));
    if (available.length === 0) return null;
    const idx = allQuestions.indexOf(available[Math.floor(Math.random() * available.length)]);
    return idx;
  }, [allQuestions, usedQuestions]);

  const [currentQIndex, setCurrentQIndex] = useState(null);

  const startGame = (diff) => {
    setDifficulty(diff);
    setRevealedCells(new Set());
    setScore(0);
    setTotalAnswered(0);
    setFeedback(null);
    setGameComplete(false);
    setUsedQuestions(new Set());
    setShowConfetti(false);
    const firstQ = 0;
    setCurrentQIndex(firstQ);
    setUsedQuestions(new Set([firstQ]));
    setBlanksInput(allQuestions[firstQ]?.fillBlanks?.blanks?.map(() => "") || []);
    setFreeInput("");
  };

  const revealRandomCells = useCallback(() => {
    const cellsToReveal = difficulty === "easy" ? 1 : difficulty === "medium" ? 2 : 3;
    const unrevealed = [];
    for (let i = 0; i < TOTAL_CELLS; i++) {
      if (!revealedCells.has(i)) unrevealed.push(i);
    }
    const newRevealed = new Set(revealedCells);
    for (let i = 0; i < Math.min(cellsToReveal, unrevealed.length); i++) {
      const rIdx = Math.floor(Math.random() * unrevealed.length);
      newRevealed.add(unrevealed[rIdx]);
      unrevealed.splice(rIdx, 1);
    }
    setRevealedCells(newRevealed);
    if (newRevealed.size >= TOTAL_CELLS) {
      setGameComplete(true);
      setShowConfetti(true);
    }
  }, [revealedCells, difficulty]);

  const moveToNext = useCallback(() => {
    const nextIdx = allQuestions.findIndex((_, i) => !usedQuestions.has(i) && i !== currentQIndex);
    if (nextIdx === -1) {
      setGameComplete(true);
      return;
    }
    setCurrentQIndex(nextIdx);
    setUsedQuestions(prev => new Set([...prev, nextIdx]));
    setBlanksInput(allQuestions[nextIdx]?.fillBlanks?.blanks?.map(() => "") || []);
    setFreeInput("");
    setFeedback(null);
  }, [allQuestions, usedQuestions, currentQIndex]);

  const handleAnswer = useCallback((isCorrect) => {
    setTotalAnswered(prev => prev + 1);
    if (isCorrect) {
      setScore(prev => prev + 1);
      setFeedback("correct");
      revealRandomCells();
      setTimeout(() => moveToNext(), 1800);
    } else {
      setFeedback("wrong");
      setTimeout(() => moveToNext(), 1800);
    }
  }, [revealRandomCells, moveToNext]);

  const checkWithLLM = useCallback(async (question, expectedAnswer, userAnswer) => {
    if (!apiKey) {
      // Fallback to basic similarity if no API key
      const normalize = (s) => s.trim().replace(/[.,!?'"״׳\-–—]/g, '').replace(/\s+/g, ' ').toLowerCase();
      const userNorm = normalize(userAnswer);
      const ansNorm = normalize(expectedAnswer);
      return userNorm.length > 1 && (
        ansNorm.includes(userNorm) || userNorm.includes(ansNorm) ||
        ansNorm.split(' ').filter(w => w.length > 1 && userNorm.includes(w)).length >= Math.ceil(ansNorm.split(' ').length * 0.5)
      );
    }
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-haiku-4-5-20251001",
          max_tokens: 10,
          messages: [{
            role: "user",
            content: `You are checking answers for a Hebrew reading comprehension game for children.

Question: ${question}
Expected answer: ${expectedAnswer}
Student's answer: ${userAnswer}

Does the student's answer convey the same meaning as the expected answer? It does NOT need to be word-for-word identical — accept answers that are semantically correct, even if phrased differently, have minor spelling mistakes, or use synonyms. Be lenient with children's answers.

Reply with ONLY one word: "CORRECT" or "INCORRECT".`
          }],
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        console.error("LLM API error:", JSON.stringify(data));
        throw new Error(data?.error?.message || "API error");
      }
      const reply = data?.content?.[0]?.text?.trim().toUpperCase() || "";
      return reply.includes("CORRECT") && !reply.includes("INCORRECT");
    } catch {
      // On API error, fallback to basic matching
      const normalize = (s) => s.trim().replace(/[.,!?'"״׳\-–—]/g, '').replace(/\s+/g, ' ').toLowerCase();
      const userNorm = normalize(userAnswer);
      const ansNorm = normalize(expectedAnswer);
      return userNorm.length > 1 && (
        ansNorm.includes(userNorm) || userNorm.includes(ansNorm) ||
        ansNorm.split(' ').filter(w => w.length > 1 && userNorm.includes(w)).length >= Math.ceil(ansNorm.split(' ').length * 0.5)
      );
    }
  }, [apiKey]);

  const checkEasyAnswer = (optIdx) => {
    if (feedback || checking) return;
    const q = allQuestions[currentQIndex];
    handleAnswer(optIdx === q.correctIndex);
  };

  const checkMediumAnswer = async () => {
    if (feedback || checking) return;
    const q = allQuestions[currentQIndex];
    // First try exact match
    const exactCorrect = q.fillBlanks.blanks.every((b, i) =>
      blanksInput[i]?.trim().replace(/\s+/g, ' ') === b.trim()
    );
    if (exactCorrect) {
      handleAnswer(true);
      return;
    }
    // Use LLM for fuzzy check on each blank
    setChecking(true);
    try {
      const userWords = blanksInput.filter(b => b.trim()).join(", ");
      const expectedWords = q.fillBlanks.blanks.join(", ");
      const isCorrect = await checkWithLLM(q.q, expectedWords, userWords || "(empty)");
      handleAnswer(isCorrect);
    } finally {
      setChecking(false);
    }
  };

  const checkHardAnswer = async () => {
    if (feedback || checking) return;
    const q = allQuestions[currentQIndex];
    if (!freeInput.trim()) return;
    setChecking(true);
    try {
      const isCorrect = await checkWithLLM(q.q, q.answer, freeInput);
      handleAnswer(isCorrect);
    } finally {
      setChecking(false);
    }
  };

  const currentQ = currentQIndex !== null ? allQuestions[currentQIndex] : null;

  if (!difficulty) {
    return (
      <div dir="rtl" style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0a0015 0%, #1a0030 40%, #0d001a 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Segoe UI', Tahoma, sans-serif",
        padding: 20,
      }}>
        <div style={{ textAlign: "center", maxWidth: 500 }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>📖✨</div>
          <h1 style={{
            fontSize: 36,
            color: "#ff69b4",
            marginBottom: 8,
            textShadow: "0 0 20px rgba(255,105,180,0.5)",
            fontWeight: 800
          }}>מִשְׂחַק הַקְּרִיאָה</h1>
          <p style={{ color: "#cc88ff", fontSize: 16, marginBottom: 40, lineHeight: 1.6 }}>
            קִרְאוּ אֶת הַקְּטָעִים, עֲנוּ עַל הַשְּׁאֵלוֹת וְגַלּוּ אֶת הַתְּמוּנָה הַחֲבוּיָה!
          </p>
          <p style={{ color: "#ff69b4", fontSize: 18, marginBottom: 24, fontWeight: 600 }}>בְּחֲרוּ רָמַת קֹשִׁי:</p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            {["easy", "medium", "hard"].map(d => (
              <button key={d} onClick={() => startGame(d)} style={{
                padding: "16px 32px",
                fontSize: 20,
                fontWeight: 700,
                border: `2px solid ${DIFFICULTY_COLORS[d]}`,
                borderRadius: 16,
                background: `${DIFFICULTY_COLORS[d]}15`,
                color: DIFFICULTY_COLORS[d],
                cursor: "pointer",
                transition: "all 0.3s",
                minWidth: 130,
              }}
              onMouseEnter={e => { e.target.style.background = `${DIFFICULTY_COLORS[d]}30`; e.target.style.transform = "scale(1.05)"; }}
              onMouseLeave={e => { e.target.style.background = `${DIFFICULTY_COLORS[d]}15`; e.target.style.transform = "scale(1)"; }}
              >
                <div>{DIFFICULTY_EMOJI[d]}</div>
                <div>{DIFFICULTY_LABELS[d]}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (gameComplete) {
    return (
      <div dir="rtl" style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0a0015 0%, #1a0030 40%, #0d001a 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Segoe UI', Tahoma, sans-serif",
        padding: 20,
      }}>
        <div style={{ textAlign: "center", maxWidth: 500 }}>
          {showConfetti && <div style={{ fontSize: 48, animation: "bounce 1s infinite" }}>🎉🎊✨🎉🎊</div>}
          <h1 style={{ fontSize: 36, color: "#ff69b4", textShadow: "0 0 20px rgba(255,105,180,0.5)", marginBottom: 16 }}>
            {revealedCells.size >= TOTAL_CELLS ? "מַדְהִים! גִּלִּיתֶם אֶת כָּל הַתְּמוּנָה!" : "הַמִּשְׂחָק הִסְתַּיֵּם!"}
          </h1>
          <div style={{ marginBottom: 24 }}>
            <PuzzleGrid revealedCells={revealedCells} totalCells={TOTAL_CELLS} />
          </div>
          <p style={{ color: "#cc88ff", fontSize: 22, marginBottom: 8 }}>
            תְּשׁוּבוֹת נְכוֹנוֹת: {score} מִתּוֹךְ {totalAnswered}
          </p>
          <p style={{ color: "#888", fontSize: 16, marginBottom: 32 }}>
            רָמָה: {DIFFICULTY_LABELS[difficulty]} {DIFFICULTY_EMOJI[difficulty]}
          </p>
          <button onClick={() => setDifficulty(null)} style={{
            padding: "14px 40px",
            fontSize: 18,
            fontWeight: 700,
            border: "2px solid #ff69b4",
            borderRadius: 16,
            background: "rgba(255,105,180,0.15)",
            color: "#ff69b4",
            cursor: "pointer",
          }}>
            שְׂחַק שׁוּב 🔄
          </button>
        </div>
        <style>{`@keyframes bounce { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }`}</style>
      </div>
    );
  }

  if (!currentQ) return null;

  return (
    <div dir="rtl" style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0015 0%, #1a0030 40%, #0d001a 100%)",
      fontFamily: "'Segoe UI', Tahoma, sans-serif",
      padding: "16px",
      boxSizing: "border-box",
    }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ color: DIFFICULTY_COLORS[difficulty], fontSize: 14, fontWeight: 700, padding: "4px 12px", border: `1px solid ${DIFFICULTY_COLORS[difficulty]}`, borderRadius: 20 }}>
            {DIFFICULTY_EMOJI[difficulty]} {DIFFICULTY_LABELS[difficulty]}
          </span>
          <span style={{ color: "#cc88ff", fontSize: 14 }}>
            ✅ {score} | שְׁאֵלָה {totalAnswered + 1}
          </span>
        </div>
        <button onClick={() => setDifficulty(null)} style={{
          padding: "4px 16px", fontSize: 13, border: "1px solid #666", borderRadius: 12,
          background: "transparent", color: "#999", cursor: "pointer"
        }}>חֲזָרָה</button>
      </div>

      <div style={{ display: "flex", gap: 16, maxWidth: 1200, margin: "0 auto", flexWrap: "wrap" }}>
        {/* Left: Passage + Question */}
        <div style={{ flex: "1 1 500px", minWidth: 0 }}>
          {/* Passage */}
          <div style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,105,180,0.15)",
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
            maxHeight: 260,
            overflowY: "auto",
          }}>
            <h2 style={{ color: "#ff69b4", fontSize: 22, marginBottom: 12, textAlign: "center" }}>
              {currentQ.passage.title}
            </h2>
            <p style={{ color: "#e0d0f0", fontSize: 16, lineHeight: 2, textAlign: "right" }}>
              {currentQ.passage.text}
            </p>
          </div>

          {/* Question */}
          <div style={{
            background: "rgba(255,105,180,0.08)",
            border: "1px solid rgba(255,105,180,0.25)",
            borderRadius: 16,
            padding: 20,
          }}>
            <h3 style={{ color: "#ff69b4", fontSize: 18, marginBottom: 16, textAlign: "center" }}>
              ❓ {currentQ.q}
            </h3>

            {/* Easy: Multiple Choice */}
            {difficulty === "easy" && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {currentQ.options.map((opt, i) => (
                  <button key={i} onClick={() => checkEasyAnswer(i)}
                    disabled={!!feedback}
                    style={{
                      padding: "12px 16px",
                      fontSize: 15,
                      border: `2px solid ${feedback
                        ? (i === currentQ.correctIndex ? "#2ecc71" : feedback === "wrong" ? "rgba(231,76,60,0.3)" : "rgba(255,105,180,0.2)")
                        : "rgba(255,105,180,0.2)"}`,
                      borderRadius: 12,
                      background: feedback
                        ? (i === currentQ.correctIndex ? "rgba(46,204,113,0.15)" : "transparent")
                        : "rgba(255,255,255,0.03)",
                      color: "#e0d0f0",
                      cursor: feedback ? "default" : "pointer",
                      transition: "all 0.3s",
                      textAlign: "right",
                    }}
                    onMouseEnter={e => { if (!feedback) e.target.style.background = "rgba(255,105,180,0.1)"; }}
                    onMouseLeave={e => { if (!feedback) e.target.style.background = "rgba(255,255,255,0.03)"; }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {/* Medium: Fill in blanks */}
            {difficulty === "medium" && (
              <div>
                <div style={{ color: "#cc88ff", fontSize: 16, marginBottom: 12, textAlign: "center", direction: "rtl" }}>
                  הַשְׁלִימוּ אֶת הַמִּלִּים הַחֲסֵרוֹת:
                </div>
                <div style={{ color: "#e0d0f0", fontSize: 17, marginBottom: 16, textAlign: "center", lineHeight: 2.2, direction: "rtl" }}>
                  {(() => {
                    const parts = currentQ.fillBlanks.template.split("_____");
                    return parts.map((part, i) => (
                      <span key={i}>
                        {part}
                        {i < parts.length - 1 && (
                          <input
                            value={blanksInput[i] || ""}
                            onChange={(e) => {
                              const newBlanks = [...blanksInput];
                              newBlanks[i] = e.target.value;
                              setBlanksInput(newBlanks);
                            }}
                            disabled={!!feedback}
                            style={{
                              width: Math.max(60, (currentQ.fillBlanks.blanks[i]?.length || 4) * 14),
                              padding: "4px 8px",
                              fontSize: 16,
                              textAlign: "center",
                              border: `2px solid ${feedback
                                ? (blanksInput[i]?.trim() === currentQ.fillBlanks.blanks[i] ? "#2ecc71" : "#e74c3c")
                                : "#ff69b4"}`,
                              borderRadius: 8,
                              background: "rgba(0,0,0,0.3)",
                              color: "#fff",
                              outline: "none",
                              direction: "rtl",
                              margin: "0 4px",
                            }}
                          />
                        )}
                      </span>
                    ));
                  })()}
                </div>
                {feedback && (
                  <div style={{ textAlign: "center", color: "#cc88ff", fontSize: 14, marginBottom: 8 }}>
                    תְּשׁוּבָה: {currentQ.fillBlanks.blanks.join(", ")}
                  </div>
                )}
                {!feedback && (
                  <div style={{ textAlign: "center" }}>
                    <button onClick={checkMediumAnswer} disabled={checking} style={{
                      padding: "10px 32px", fontSize: 16, fontWeight: 700,
                      border: "2px solid #ff69b4", borderRadius: 12,
                      background: "rgba(255,105,180,0.15)", color: "#ff69b4",
                      cursor: checking ? "wait" : "pointer", opacity: checking ? 0.6 : 1,
                    }}>{checking ? "⏳ בּוֹדֵק..." : "בִּדְקוּ תְּשׁוּבָה ✓"}</button>
                  </div>
                )}
              </div>
            )}

            {/* Hard: Free text */}
            {difficulty === "hard" && (
              <div>
                <textarea
                  value={freeInput}
                  onChange={(e) => setFreeInput(e.target.value)}
                  disabled={!!feedback}
                  placeholder="כִּתְבוּ אֶת הַתְּשׁוּבָה כָּאן..."
                  style={{
                    width: "100%",
                    minHeight: 80,
                    padding: 12,
                    fontSize: 16,
                    border: "2px solid rgba(255,105,180,0.3)",
                    borderRadius: 12,
                    background: "rgba(0,0,0,0.3)",
                    color: "#e0d0f0",
                    outline: "none",
                    resize: "vertical",
                    direction: "rtl",
                    fontFamily: "inherit",
                    boxSizing: "border-box",
                  }}
                />
                {feedback && (
                  <div style={{ textAlign: "center", color: "#cc88ff", fontSize: 14, marginTop: 8, marginBottom: 8 }}>
                    תְּשׁוּבָה נְכוֹנָה: {currentQ.answer}
                  </div>
                )}
                {!feedback && (
                  <div style={{ textAlign: "center", marginTop: 12 }}>
                    <button onClick={checkHardAnswer} disabled={checking || !freeInput.trim()} style={{
                      padding: "10px 32px", fontSize: 16, fontWeight: 700,
                      border: "2px solid #ff69b4", borderRadius: 12,
                      background: "rgba(255,105,180,0.15)", color: "#ff69b4",
                      cursor: checking ? "wait" : "pointer", opacity: (checking || !freeInput.trim()) ? 0.6 : 1,
                    }}>{checking ? "⏳ בּוֹדֵק..." : "בִּדְקוּ תְּשׁוּבָה ✓"}</button>
                  </div>
                )}
              </div>
            )}

            {/* Feedback */}
            {feedback && (
              <div style={{
                marginTop: 16,
                padding: 12,
                borderRadius: 12,
                textAlign: "center",
                fontSize: 20,
                fontWeight: 700,
                background: feedback === "correct" ? "rgba(46,204,113,0.15)" : "rgba(231,76,60,0.15)",
                color: feedback === "correct" ? "#2ecc71" : "#e74c3c",
                border: `1px solid ${feedback === "correct" ? "#2ecc71" : "#e74c3c"}`,
                animation: "fadeIn 0.3s ease",
              }}>
                {feedback === "correct" ? "🎉 נָכוֹן! חֵלֶק מֵהַפָּזֶל נִתְגַּלָּה!" : "❌ לֹא נָכוֹן, עוֹבְרִים לַשְּׁאֵלָה הַבָּאָה..."}
              </div>
            )}
          </div>
        </div>

        {/* Right: Puzzle */}
        <div style={{ flex: "0 0 360px", minWidth: 280 }}>
          <div style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,105,180,0.15)",
            borderRadius: 16,
            padding: 16,
            position: "sticky",
            top: 16,
          }}>
            <h3 style={{ color: "#cc88ff", fontSize: 16, textAlign: "center", marginBottom: 12 }}>
              🧩 הַפָּזֶל
            </h3>
            <PuzzleGrid revealedCells={revealedCells} totalCells={TOTAL_CELLS} />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,105,180,0.3); border-radius: 3px; }
        input:focus, textarea:focus { border-color: #ff69b4 !important; box-shadow: 0 0 10px rgba(255,105,180,0.3); }
      `}</style>
    </div>
  );
}
