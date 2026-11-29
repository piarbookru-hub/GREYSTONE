'use strict';
// Настройки конкретного размещения. Для другого сайта измените owner/repo/branch.
// Токен сюда не записывать: он вводится в интерфейсе и хранится только в сессии.
const CMS_CONFIG = Object.freeze({
    owner: 'piarbookru-hub',
    repo: 'piarbook',
    branch: 'main',
    projectName: 'Визуальный редактор',
    // В редакторе скрипты сайта всегда выключены для защиты токена.
    // Для проверки интерактивности используйте «Открыть сайт».
    extraEditableSelectors: [],
    imageWrappers: [],
    // Исключения из автоматической разметки. Также работает data-cms-ignore.
    ignoredSelectors: [],
    allowedDocumentExtensions: ['pdf', 'txt', 'csv', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'zip']
});
