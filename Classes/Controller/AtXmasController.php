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

        $mizsize = $this->settings['minsize'];
        $maxsize = $this->settings['maxsize'];
        $multiplier = $this->settings['multiplier'];
        $difference = $this->settings['difference'];
        $interval = $this->settings['interval'];
        $direction = $this->settings['direction'];

        $properties[] = [];
        $properties = [
            "minSize" => $mizsize,
            "maxSize" => $maxsize,
            "fallTimeMultiplier" => $multiplier,
            "fallTimeDifference" => $difference,
            "spawnInterval" => $interval,
            "direction" => $direction
        ];
        $this->view->assign('properties', $properties);
        

        $activeflake = $this->settings['activeflake'];
        $flakecolor = $this->settings['flakecolor'];
        $flakeicon = '<i class="far fa-snowflake fa-spin" aria-hidden="true"></i>';

        $activebell = $this->settings['activebell'];
        $bellcolor = $this->settings['bellcolor'];
        $bellicon = '<i class="fa-regular fa-bell fa-shake" aria-hidden="true"></i>';

        $activemusic = $this->settings['activemusic'];
        $musiccolor = $this->settings['musiccolor'];
        $musicicon = '<i class="fa fa-music fa-flip" aria-hidden="true"></i>';

        $activestar = $this->settings['activestar'];
        $starcolor = $this->settings['starcolor'];
        $staricon = '<i class="fa-regular fa-star fa-spin" aria-hidden="true"></i>';

        $icons[] = [];
        $icons = [
            [
                "active" => $activeflake,
                "html" => $flakeicon,
                "color" => $flakecolor
            ],
            [
                "active" => $activebell,
                "html" => $bellicon,
                "color" => $bellcolor
            ],
            [
                "active" => $activemusic,
                "html" => $musicicon,
                "color" => $musiccolor
            ],
            [
                "active" => $activestar,
                "html" => $staricon,
                "color" => $starcolor
            ]
        ];

        $this->view->assign('icons', $icons);

        return $this->htmlResponse();
    }
}