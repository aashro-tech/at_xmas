<?php

declare(strict_types=1);

namespace Xmas\AtXmas\Controller;

/**
 * This file is part of the "Aashro(Xmas)" Extension for TYPO3 CMS.
 *
 * For the full copyright and license information, please read the
 * LICENSE.txt file that was distributed with this source code.
 *
 * (c) 2024 
 */

/**
 * AtXmasController
 */
class AtXmasController extends \TYPO3\CMS\Extbase\Mvc\Controller\ActionController
{

    /**
     * action list
     *
     * @return void
     */

    public function listAction(): \Psr\Http\Message\ResponseInterface
    {
        // type => [active setting, color setting, default color]
        $types = [
            'ball' => ['activesnowfall', 'snowfallcolor', '#FFFFFF'],
            'flake' => ['activeflake', 'flakecolor', '#38BDF8'],
            'star' => ['activestar', 'starcolor', '#FACC15'],
            'snowman' => ['activesnowman', 'snowmancolor', '#FFFFFF'],
            'tree' => ['activetree', 'treecolor', '#22C55E'],
            'music' => ['activemusic', 'musiccolor', '#EF4444'],
        ];

        $icons = [];
        foreach ($types as $type => [$active, $color, $default]) {
            if ((bool)($this->settings[$active] ?? true)) {
                $icons[] = ['type' => $type, 'color' => ($this->settings[$color] ?? '') ?: $default];
            }
        }

        $config = [
            'minSize' => (int)($this->settings['minsize'] ?? 15),
            'maxSize' => (int)($this->settings['maxsize'] ?? 35),
            'fallTimeMultiplier' => (int)($this->settings['multiplier'] ?? 8),
            'fallTimeDifference' => (int)($this->settings['difference'] ?? 4000),
            'spawnInterval' => (int)($this->settings['interval'] ?? 400),
            'icons' => $icons,
            'direction' => (string)($this->settings['direction'] ?? 'down'),
        ];
        $this->view->assign('config', json_encode($config, JSON_HEX_TAG | JSON_HEX_AMP));

        return $this->htmlResponse();
    }
}
