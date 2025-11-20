<?php
defined('TYPO3') || die();

(static function() {
    \TYPO3\CMS\Core\Utility\ExtensionManagementUtility::addLLrefForTCAdescr('tx_atxmas_domain_model_atxmas', 'EXT:at_xmas/Resources/Private/Language/locallang_csh_tx_atxmas_domain_model_atxmas.xlf');
    \TYPO3\CMS\Core\Utility\ExtensionManagementUtility::allowTableOnStandardPages('tx_atxmas_domain_model_atxmas');
})();
