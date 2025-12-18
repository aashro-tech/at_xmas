<?php

defined('TYPO3') || die();


(static function() {
    \TYPO3\CMS\Extbase\Utility\ExtensionUtility::configurePlugin(
        'AtXmas',
        'xmas',
        [
            \Xmas\AtXmas\Controller\AtXmasController::class => 'list'
        ]
    );
})();