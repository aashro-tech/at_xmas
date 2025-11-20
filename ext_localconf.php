<?php

defined('TYPO3') || die();


(static function() {
    \TYPO3\CMS\Extbase\Utility\ExtensionUtility::configurePlugin(
        'AtXmas',
        'xmas',
        [
            \Xmas\AtXmas\Controller\AtXmasController::class => 'list, show, new, create, edit, update, delete'
        ],
        // non-cacheable actions
        [
            \Xmas\AtXmas\Controller\AtXmasController::class => 'create, update, delete'
        ]
    );

    // wizards
    \TYPO3\CMS\Core\Utility\ExtensionManagementUtility::addPageTSConfig(
        'mod {
            wizards.newContentElement.wizardItems.plugins {
                elements {
                    xmas {
                        title = LLL:EXT:at_xmas/Resources/Private/Language/locallang_db.xlf:tx_at_xmas_xmas.name
                        description = LLL:EXT:at_xmas/Resources/Private/Language/locallang_db.xlf:tx_at_xmas_xmas.description
                        tt_content_defValues {
                            CType = list
                            list_type = atxmas_xmas
                        }
                    }
                }
                show = *
            }
        }'
    );
})();