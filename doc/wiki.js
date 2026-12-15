const DATA={"tasks":[{"id":"bread-into-microwave","title":"Bread into Microwave","skill":"Pick-and-Place","robot":"G1","group":"foundational","initial":"The bread rests on a table. The microwave door is open.","steps":["Pick up the bread and carry it to the microwave. Guide it through the opening, place it in the target area and release it."],"score":"The bread rests entirely within the target area inside the microwave.","goal":"Pick up the bread from the desk and put it into the open microwave.","realGoal":null,"cameras":{"repo":"a1-bread-microwave","revision":"25fbd889fd7745bcdebcec3d6f30d46eed226cd8","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.ego_view/episode_000000.mp4","frames":777},"room":1},{"id":"shelf-box-retrieval","title":"Shelf Box Retrieval","skill":"Pick-and-Place","robot":"G1","group":"foundational","initial":"The carton sits in the second cubby on the left. The target table is beneath the window.","steps":["Pull the carton out of the cubby, carry it to the window and place it upright on the tabletop. Release both hands."],"score":"The carton contacts only the allowed window tabletops, with at least 80% of its footprint supported on one of them. Both hands release it. Foot drift stays within 25 mm during the landing check and pelvis height stays at or above 0.68 m.","goal":"Grasp the carton in the second left cubby, pull it out, and place it upright on the table beneath the window.","realGoal":null,"cameras":{"repo":"a11-cabinet-to-window-table","revision":"8036f9a8cf3dfa07e14f47b5d18350eab2872606","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.ego_view/episode_000000.mp4","frames":720},"room":16},{"id":"basket-transport","title":"Basket Transport","skill":"Pick-and-Place","robot":"G1","group":"foundational","initial":"The basket rests on a small round table near a long desk.","steps":["Grasp the handle with the right hand, lift the basket while walking and set it down on the desk. Release the handle and withdraw the hand diagonally upward."],"score":"The basket rests on the desk after release.","goal":"Grasp the basket handle with the right hand from the v10 round table, walk while raising it, place and release it on the long desk, then withdraw the open right hand diagonally backward and upward without an additional downward arm return.","realGoal":"Carry the basket from the small table to the large table.","cameras":{"repo":"a20-basket-transfer-kosmo-30hz-v1","revision":"7324dbebe27cd9b62a253d09d9eaf0ca535b15e5","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.ego_view/episode_000000.mp4","frames":577},"room":1},{"id":"cup-on-tray-placement","title":"Cup-on-Tray Placement","skill":"Pick-and-Place","robot":"G1","group":"foundational","initial":"An empty cup with a wide base and a tray are on the same table.","steps":["Grasp the cup around its body, lift it and position it above the target area on the tray. Lower it upright and withdraw the hand."],"score":"The cup remains upright and stable in the target area after release.","goal":"Pick up the upright empty tumbler and place it upright in the tray on the same table.","realGoal":null,"cameras":{"repo":"a2-cup-to-tray","revision":"ac1e1221dc6bf92894d3666b222c4eec92666d9a","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.ego_view/episode_000000.mp4","frames":676},"room":1},{"id":"umbrella-stand-insertion","title":"Umbrella Stand Insertion","skill":"Pick-and-Place","robot":"G1","group":"foundational","initial":"The robot starts with a closed umbrella in its right hand.","steps":["Walk around the shoe cabinet. Insert the umbrella tip first and release it once it is inside the stand."],"score":"The umbrella stands upright in the stand.","goal":"Walk around the shoe cabinet to the umbrella stand, put the umbrella into the stand tip first and let go.","realGoal":null,"cameras":{"repo":"a30-umbrella-stand","revision":"d54c3ab8e52e8cb0ac24e74e8bb2286e57908d59","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.ego_view/episode_000000.mp4","frames":317},"room":3},{"id":"cargo-loading","title":"Cargo Loading","skill":"Whole-Body Carrying","robot":"G1","group":"foundational","initial":"A carton rests on the floor beside a low platform trolley.","steps":["Press both open palms against opposite sides of the carton. Lift it onto the trolley deck, then withdraw both hands."],"score":"The carton rests stably on the trolley deck after release.","goal":"Clamp the floor carton between both open palms, lift it, and put it on the low platform trolley's deck.","realGoal":null,"cameras":{"repo":"a5-box-to-trolley-expert-v2","revision":"06550fc253cd699ede453b7633152e76041f09dc","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.ego_view/episode_000000.mp4","frames":925},"room":11},{"id":"trolley-pushing","title":"Trolley Pushing","skill":"Push and Pull","robot":"G1","group":"foundational","initial":"A purple platform trolley stands near a cardboard box.","steps":["Approach with open hands and grasp the handle with both hands. Push straight ahead until the platform is alongside the box. Stop, release the handle and withdraw both hands."],"score":"The trolley stops alongside the box. The evaluator checks alignment, lateral drift, hand contact, balance and disturbance to nearby objects.","goal":"Walk naturally to the purple platform trolley with open hands, approach its handle slowly and directly, grasp with both hands, then push straight until the platform is alongside the cardboard box ahead and to the side, stop, open both hands and withdraw slightly from the handle.","realGoal":null,"cameras":{"repo":"a10-trolley-push-expert-v3","revision":"6e410c559b08095d8ff94980201dd6ff74f761f2","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.ego_view/episode_000000.mp4","frames":849},"room":1},{"id":"chair-positioning","title":"Chair Positioning","skill":"Push and Pull","robot":"G1","group":"foundational","initial":"The chair is angled away from the table and extends beyond its edge.","steps":["Grasp the chair back with both hands. Step behind the chair to straighten it, then walk forward and push it under the table."],"score":"The chair is under the table within the specified position and orientation tolerances.","goal":"Establish and verify a stable two-hand grasp around the chair back, straighten it by stepping into position behind it, then walk forward to push it under the table.","realGoal":"Straighten the chair and push it under the table.","cameras":{"repo":"A22-chair-push-standing-start-expert-v1-formerly-b5","revision":"dd339aa8fd3ec8aa771c840d7e95fcd4e9200383","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.ego_view/episode_000000.mp4","frames":298},"room":1},{"id":"fridge-opening","title":"Fridge Opening","skill":"Articulation","robot":"G1","group":"foundational","initial":"The robot starts near the refrigerator with empty hands. The upper door is closed.","steps":["Approach the refrigerator and align the right hand with the handle. Pull along the hinge arc, adjusting stance as the door opens. Release the handle and retract the hand."],"score":"The door reaches the configured opening angle, the robot has released the handle, and the door stays open.","goal":"Walk to the refrigerator, pull its upper door open with your right hand, release the handle and pull your hand back.","realGoal":null,"cameras":{"repo":"a3-fridge-open-expert-v4","revision":"fe89f5b3f2bfbdd59a6101181b87c63eb597506d","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.ego_view/episode_000000.mp4","frames":277},"room":1},{"id":"cabinet-closing","title":"Cabinet Closing","skill":"Articulation","robot":"G1","group":"foundational","initial":"The cabinet door is open.","steps":["Approach the cabinet and position the right hand against the door. Push the door along its hinge arc until it closes, then retract the hand."],"score":"The cabinet door is closed at the end of the trial.","goal":"Use the right hand to close the open cabinet door, then withdraw.","realGoal":"Use the right hand to close the open cabinet door, then withdraw.","cameras":{"repo":"a7-cabinet-close-expert-v4","revision":"d3ec80573b17db87d29261c95672cd5a4b36b09f","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.ego_view/episode_000000.mp4","frames":251},"room":1},{"id":"drawer-closing","title":"Drawer Closing","skill":"Articulation","robot":"G1","group":"foundational","initial":"","steps":[],"score":"","goal":"Walk to the cabinet beside the worktop and close its pulled-out top drawer. Approach with both hands open, raising the left hand on the way, stop square in front of the cabinet, lay the open hand on the drawer front and push it home in one motion, then take the hand away and stand. Keep the pushing hand visible in the head or torso camera.","realGoal":null,"cameras":{"repo":"a29-drawer-close-black-marble-30hz-v2","revision":"63a64749837731276584e6ba6c67f70147447353","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.ego_view/episode_000000.mp4","frames":271},"room":1},{"id":"microwave-knob-turning","title":"Microwave Knob Turning","skill":"Switch Operation","robot":"G1","group":"foundational","initial":"","steps":[],"score":"","goal":"Turn the microwave's power knob to Max.","realGoal":null,"cameras":{"repo":"a8-microwave-knob-trim-expert-v1","revision":"51760785e2d1c8f178c25143a405bf3c8e0918ca","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.ego_view/episode_000000.mp4","frames":347},"room":3},{"id":"light-switching","title":"Light Switching","skill":"Switch Operation","robot":"G1","group":"foundational","initial":"The light is off. The robot starts near the refrigerator beside a wall switch.","steps":["Approach the rocker switch, press it, withdraw the hand and stand still without touching the refrigerator or wall."],"score":"The switch reaches the on position and the robot remains standing.","goal":"Walk from near the refrigerator to its adjacent wall switch, press the single wall rocker to turn the room lights on, withdraw and stand stably without touching the refrigerator or wall.","realGoal":null,"cameras":null,"room":13},{"id":"table-wiping","title":"Table Wiping","skill":"Dexterous Manipulation","robot":"G1","group":"foundational","initial":"A flat cleaning block lies on a table with a marked stain.","steps":["Align the wrist with the block and stop before closing the hand. Wipe across the stain at a 45° angle in the overhead view. Return the block to the tabletop and release it."],"score":"The stain is fully removed, the tool is released after cleaning, all other props remain stationary and the robot stays upright.","goal":"Approach the flat block with a naturally aligned wrist, stop before closing the hand, wipe sideways at a top-view 45-degree heading, then set the block on the tabletop and release it.","realGoal":null,"cameras":{"repo":"b8-table-wipe-expert-v1","revision":"3b2e6180508f84f70fda8b33cd3e41c14225f0b5","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.ego_view/episode_000000.mp4","frames":613},"room":18},{"id":"garment-unhanging","title":"Garment Unhanging","skill":"Deformable Manipulation","robot":"G1","group":"foundational","initial":"The garment hangs on a rack.","steps":["Grasp the garment, lift it clear of the hanger and maintain a stable grasp."],"score":"The garment is detached from the hanger and remains in the robot’s grasp.","goal":"Walk to the drying rack by the window and take the hanging garment down.","realGoal":null,"cameras":{"repo":"a4-garment-off-rack-expert-v1","revision":"a9fc974d929b0ec96f9fc5535d51b7f31d283bc5","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.ego_view/episode_000000.mp4","frames":390},"room":17},{"id":"garment-collection","title":"Garment Collection","skill":"Deformable Manipulation","robot":"G1","group":"foundational","initial":"The green garment hangs on the EKRAR stand beside a beige hamper and a side table.","steps":["Lift the green garment clear of the stand with the right hand. Move it over the hamper and release it without shifting the surrounding furniture."],"score":"At least half the garment lies within the hamper outline. The stand, hamper and side table each move less than 0.1 cm.","goal":"Walk around the right side of the black side table to the clothes stand, take the green garment off the hanger with the right hand and drop it into the laundry hamper.","realGoal":null,"cameras":{"repo":"b7-green-clothes-hamper","revision":"35b7ff325c20b496251e27266ff1cfadd0372fdf","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.ego_view/episode_000000.mp4","frames":751},"room":1},{"id":"pedal-bin-opening","title":"Pedal-Bin Opening","skill":"Foot and Multi-Contact","robot":"G1","group":"foundational","initial":"The bin lid is closed. The robot starts with empty hands.","steps":["Approach the bin, align the left foot with the pedal and press down while maintaining balance."],"score":"The pedal is depressed and the lid reaches the target opening angle.","goal":"Walk to the pedal bin and step on its pedal with the left foot to open the lid.","realGoal":null,"cameras":{"repo":"a9-pedal-open-expert-v1","revision":"8d432063a6ed37336c77a0d443241fc4b03f05f1","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.ego_view/episode_000000.mp4","frames":229},"room":1},{"id":"parcel-carrying-through-doorway","title":"Parcel Carrying through a Doorway","skill":"Traversal","robot":"G1","group":"foundational","initial":"The robot holds a parcel in front of an open doorway.","steps":["Carry the parcel into the bedroom. Keep the parcel steady and avoid the door and frame until both the robot and the parcel clear the doorway."],"score":"The robot and parcel clear the doorway within 30 seconds. The robot stays upright and maintains the carry posture. The parcel stays within 5 cm of its initial wrist-relative position. The sum of monitored contact forces must never exceed 100 N.","goal":"Carry the parcel through the open door into the bedroom without touching the door or its frame.","realGoal":null,"cameras":{"repo":"a12-parcel-through-bedroom-door","revision":"764beca50b375fa00c1cfde43a31ab6760618a8a","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.ego_view/episode_000000.mp4","frames":361},"room":5},{"id":"rice-ball-into-microwave","title":"Rice Ball into Microwave","skill":"Pick-and-Place, Articulation","robot":"G1","group":"long-horizon","initial":"A rice ball rests on a table. The microwave door is open.","steps":["Pick up the rice ball with the left hand and place it in the microwave. Withdraw the hand and close the door."],"score":"The rice ball rests stably inside the microwave with the door closed.","goal":"Pick up the rice ball with the left hand, put it into the microwave, and close the microwave door.","realGoal":null,"cameras":{"repo":"b1-riceball-microwave-expert-v2-30hz","revision":"276ceb91a3d231e1f6ac944cc073228e2cb47608","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.ego_view/episode_000000.mp4","frames":842},"room":1},{"id":"pedal-bin-disposal","title":"Pedal-Bin Disposal","skill":"Pick-and-Place, Foot and Multi-Contact","robot":"G1","group":"long-horizon","initial":"A chip canister stands on a trolley. The bin lid is closed.","steps":["Lift the canister from the trolley and carry it to the bin. Hold the pedal down with the left foot, release the canister into the bin and remove the foot from the pedal."],"score":"The center of the canister is inside the bin below the rim, with neither hand in contact.","goal":"Pick up the chip barrel from the cart, walk to the pedal bin, step on its pedal and drop it in.","realGoal":"Carry the chip canister from the trolley to the bin, press the pedal and drop the canister inside.","cameras":{"repo":"b6-pedal-bin","revision":"64e19a4d0767595fb41833c2aec239ab67b82986","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.ego_view/episode_000000.mp4","frames":623},"room":1},{"id":"two-cup-serving","title":"Two-Cup Serving","skill":"Pick-and-Place, Whole-Body Carrying","robot":"G1","group":"long-horizon","initial":"","steps":[],"score":"","goal":"Carry the tray with the two mugs from the bar island to the booth table.","realGoal":null,"cameras":{"repo":"b17-tray-carry-bar-expert-v2","revision":"9c2b29b5747e8ce9a113eeafad51b04467338481","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.ego_view/episode_000000.mp4","frames":1381},"room":13},{"id":"cross-room-bottle-retrieval","title":"Cross-Room Bottle Retrieval","skill":"Articulation, Traversal, Pick-and-Place","robot":"G1","group":"long-horizon","initial":"A tea bottle stands on the bathroom vanity. The target is the dining table in the next room.","steps":["Open the bathroom door by at least 30°.","Touch the bottle with one hand.","Lift the bottle 3 cm and hold it for 0.5 s.","Carry the bottle out of the bathroom.","Carry the bottle past the halfway point to the dining table.","Place the bottle upright on the table.","Release the bottle."],"score":"The bottle stands upright on the dining table after release. The bathroom door may remain open.","goal":"Open the bathroom door, take the tea bottle from the bathroom vanity and put it on the dining table.","realGoal":null,"cameras":{"repo":"c6-bathroom-door-fetch-expert-v1","revision":"4d1182b2b62d5661db634c3ee6db97316fb03913","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.ego_view/episode_000000.mp4","frames":2113},"room":2},{"id":"light-bulb-installation","title":"Light-Bulb Installation","skill":"Dexterous Manipulation (in-hand)","robot":"H2","group":"dexterous","initial":"","steps":[],"score":"","goal":"Walk to the table's short edge, pick up the bulb with the left hand, walk along the table to the socket, insert the bulb with the left hand, turn to face the table and screw it in with the right hand's fingers until it lights up.","realGoal":null,"cameras":{"repo":"a14-screw-bulb","revision":"33beae7cb38483976a08411f89a9932bc6ec4c4b","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.head/episode_000000.mp4","frames":1360},"room":null},{"id":"hammering","title":"Hammering","skill":"Dexterous Manipulation (tool use)","robot":"H2","group":"dexterous","initial":"A hammer lies on a plywood rack with the handle facing the robot. The nail head protrudes approximately 35 mm above a fixed wooden block.","steps":["Lift the hammer with the right hand and rotate it approximately 90° to orient the striking face downward. Strike the nail until it reaches the target depth. Lift the hammer away while maintaining the grasp."],"score":"The nail head remains at most 8 mm above the block for 1 s. The hammer remains in the right hand, clear of the rack and nail. The block, rack and workbench remain stationary.","goal":"Facing the workbench, pick up the hammer lying on its stand with the right hand, roll it in the palm until the face points down, then hammer the nail into the wooden block and hold the hammer up.","realGoal":null,"cameras":{"repo":"a15-hitting-nail","revision":"139187e6d5e4547aae01629bca39fc4b2045153d","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.head/episode_000000.mp4","frames":549},"room":11},{"id":"bimanual-bottle-opening","title":"Bimanual Bottle Opening","skill":"Dexterous Manipulation (bimanual)","robot":"H2","group":"dexterous","initial":"A capped glaze bottle stands on the worktable.","steps":["Lift the bottle with the left hand. Use the fingers of the right hand to unscrew the cap and lift it clear."],"score":"The cap is fully detached and the bottle remains stable in the robot’s grasp.","goal":"Facing the worktable, grasp the glaze bottle with the left hand in a fist and lift it, then unscrew the cap with the right hand's five fingers and lift it off.","realGoal":null,"cameras":{"repo":"a17-unscrew-bottle","revision":"f71053140324e79082b84d99eafdefc6e6c9bcf3","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.head/episode_000000.mp4","frames":500},"room":null},{"id":"bimanual-pouring","title":"Bimanual Pouring","skill":"Dexterous Manipulation (tool use)","robot":"H2","group":"dexterous","initial":"A pitcher holds 250 mL of water. A glass tumbler stands on the table.","steps":["Lift the pitcher by its handle with the right hand, pour into the tumbler and return the pitcher upright to its original position. Release the handle."],"score":"At least 150 mL reaches the tumbler, no more than 10 mL spills and the robot releases the pitcher upright.","goal":"Grasp the pitcher's handle with the right hand, lift it, pour water into the glass tumbler, then put the pitcher back where it stood and let go.","realGoal":null,"cameras":{"repo":"a18-pour-water","revision":"73fd5225fea97662b6ff45893a170f85f2aa35bf","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.head/episode_000000.mp4","frames":487},"room":null},{"id":"bottle-capping","title":"Bottle Capping","skill":"Dexterous Manipulation (in-hand)","robot":"H2","group":"dexterous","initial":"An upright bottle and a cap with its opening facing upward rest on the workbench.","steps":["Hold the bottle in the left hand. Flip the cap with the right hand, set it down and grasp it again from above. Tighten it clockwise on the bottle, then return the bottle to the table."],"score":"The threads engage, the cap-to-bottle gap is within tolerance and the bottle stands upright on the workbench.","goal":"Facing the table, lift the open bottle with the left hand, pick up the cap lying upside down with the right hand, turn it over in the hand, set it down and pick it up again from above, put it on the bottle's mouth and screw it on clockwise until it is tight while the left hand holds the bottle, then put the bottle back on the table.","realGoal":null,"cameras":{"repo":"a19-screw-bottle","revision":"99d7abe06b3b8088d495023837f09e4c286d9ee7","episode":"episode_000000.mp4","chest":"videos/chunk-000/observation.images.chest/episode_000000.mp4","head":"videos/chunk-000/observation.images.head/episode_000000.mp4","frames":1511},"room":null}],"board":{"updated":"2026-12-08","unit":"Success rate (%)","policies":[{"id":"act","name":"ACT","html":"ACT","family":"IL"},{"id":"fm_dit","name":"FM-DiT","html":"FM-DiT","family":"IL"},{"id":"flash","name":"FLASH","html":"FLASH","family":"IL"},{"id":"gr00t","name":"GR00T N1.7","html":"GR00T N1.7","family":"VLA"},{"id":"psi0","name":"Psi0","html":"&Psi;<sub>0</sub>","family":"VLA"},{"id":"fast_wam","name":"Fast-WAM","html":"Fast-WAM","family":"WAM"}],"families":{"IL":"Imitation learning without large-scale pretraining","VLA":"Vision-language-action model","WAM":"World action model"},"groups":[{"id":"foundational","name":"Foundational Interaction","short":"Foundational","robot":"G1"},{"id":"long_horizon","name":"Long-Horizon Compositional","short":"Long-horizon","robot":"G1"},{"id":"dexterous","name":"Dexterous Manipulation","short":"Dexterous","robot":"H2"}],"robots":{"G1":"Unitree G1 with Inspire hands","H2":"Unitree H2 with Sharpa Wave hands"},"tasks":[{"id":"fridge_opening","name":"Fridge Opening","short":"Fridge","group":"foundational","robot":"G1"},{"id":"cabinet_closing","name":"Cabinet Closing","short":"Cabinet","group":"foundational","robot":"G1"},{"id":"trolley_pushing","name":"Trolley Pushing","short":"Trolley","group":"foundational","robot":"G1"},{"id":"basket_transport","name":"Basket Transport","short":"Basket","group":"foundational","robot":"G1"},{"id":"table_wiping","name":"Table Wiping","short":"Wiping","group":"foundational","robot":"G1"},{"id":"chair_positioning","name":"Chair Positioning","short":"Chair","group":"foundational","robot":"G1"},{"id":"garment_collection","name":"Garment Collection","short":"Garment","group":"foundational","robot":"G1"},{"id":"pedal_bin_disposal","name":"Pedal-Bin Disposal","short":"Pedal-bin","group":"long_horizon","robot":"G1"},{"id":"bimanual_bottle_opening","name":"Bimanual Bottle Opening","short":"Bottle","group":"dexterous","robot":"H2"},{"id":"bimanual_pouring","name":"Bimanual Pouring","short":"Pouring","group":"dexterous","robot":"H2"}],"simulation":{"trials":50,"results":{"act":{"fridge_opening":70,"cabinet_closing":74,"trolley_pushing":46,"basket_transport":86,"table_wiping":6,"chair_positioning":26,"garment_collection":84,"pedal_bin_disposal":16,"bimanual_bottle_opening":78,"bimanual_pouring":12},"fm_dit":{"fridge_opening":28,"cabinet_closing":12,"trolley_pushing":54,"basket_transport":72,"table_wiping":10,"chair_positioning":74,"garment_collection":94,"pedal_bin_disposal":32,"bimanual_bottle_opening":12,"bimanual_pouring":50},"flash":{"fridge_opening":34,"cabinet_closing":10,"trolley_pushing":48,"basket_transport":46,"table_wiping":46,"chair_positioning":46,"garment_collection":90,"pedal_bin_disposal":22,"bimanual_bottle_opening":8,"bimanual_pouring":12},"gr00t":{"fridge_opening":74,"cabinet_closing":84,"trolley_pushing":72,"basket_transport":88,"table_wiping":40,"chair_positioning":58,"garment_collection":80,"pedal_bin_disposal":66,"bimanual_bottle_opening":10,"bimanual_pouring":26},"psi0":{"fridge_opening":58,"cabinet_closing":76,"trolley_pushing":66,"basket_transport":86,"table_wiping":66,"chair_positioning":38,"garment_collection":74,"pedal_bin_disposal":64,"bimanual_bottle_opening":42,"bimanual_pouring":68},"fast_wam":{"fridge_opening":56,"cabinet_closing":94,"trolley_pushing":90,"basket_transport":88,"table_wiping":42,"chair_positioning":28,"garment_collection":88,"pedal_bin_disposal":42,"bimanual_bottle_opening":16,"bimanual_pouring":46}}},"generalization":{"variations":[{"id":"V","name":"Visual","trials":100},{"id":"S","name":"Spatial","trials":50},{"id":"G","name":"Object geometry","trials":50},{"id":"I","name":"Robot initial state","trials":50},{"id":"C","name":"Cross-scene","trials":50}],"tasks":["cabinet_closing","trolley_pushing","basket_transport","pedal_bin_disposal","bimanual_pouring"],"results":{"act":{"cabinet_closing":{"V":67,"S":36,"G":56,"I":60,"C":0},"trolley_pushing":{"V":23,"S":16,"G":0,"I":36,"C":2},"basket_transport":{"V":57,"S":64,"G":18,"I":54,"C":0},"pedal_bin_disposal":{"V":15,"S":4,"G":0,"I":18,"C":0},"bimanual_pouring":{"V":0,"S":0,"G":0,"I":4,"C":0}},"fm_dit":{"cabinet_closing":{"V":24,"S":8,"G":28,"I":28,"C":0},"trolley_pushing":{"V":42,"S":18,"G":4,"I":66,"C":2},"basket_transport":{"V":14,"S":22,"G":4,"I":20,"C":0},"pedal_bin_disposal":{"V":28,"S":18,"G":26,"I":46,"C":0},"bimanual_pouring":{"V":17,"S":46,"G":0,"I":8,"C":0}},"flash":{"cabinet_closing":{"V":11,"S":10,"G":16,"I":12,"C":0},"trolley_pushing":{"V":28,"S":2,"G":2,"I":46,"C":0},"basket_transport":{"V":2,"S":6,"G":0,"I":30,"C":0},"pedal_bin_disposal":{"V":6,"S":4,"G":0,"I":16,"C":0},"bimanual_pouring":{"V":4,"S":2,"G":0,"I":12,"C":0}},"gr00t":{"cabinet_closing":{"V":70,"S":38,"G":68,"I":70,"C":2},"trolley_pushing":{"V":43,"S":44,"G":6,"I":68,"C":18},"basket_transport":{"V":35,"S":34,"G":10,"I":14,"C":0},"pedal_bin_disposal":{"V":63,"S":34,"G":74,"I":78,"C":4},"bimanual_pouring":{"V":30,"S":28,"G":2,"I":34,"C":40}},"psi0":{"cabinet_closing":{"V":74,"S":56,"G":74,"I":62,"C":4},"trolley_pushing":{"V":51,"S":26,"G":0,"I":72,"C":0},"basket_transport":{"V":52,"S":70,"G":16,"I":60,"C":0},"pedal_bin_disposal":{"V":50,"S":32,"G":64,"I":58,"C":0},"bimanual_pouring":{"V":45,"S":84,"G":4,"I":64,"C":26}},"fast_wam":{"cabinet_closing":{"V":80,"S":62,"G":80,"I":80,"C":14},"trolley_pushing":{"V":61,"S":30,"G":0,"I":72,"C":4},"basket_transport":{"V":8,"S":4,"G":0,"I":16,"C":0},"pedal_bin_disposal":{"V":32,"S":20,"G":10,"I":48,"C":0},"bimanual_pouring":{"V":18,"S":34,"G":0,"I":0,"C":0}}}},"sim2real":{"robot":"G1","trials":50,"zero_shot":{"tasks":["basket_transport","chair_positioning","cabinet_closing"],"results":{"gr00t":{"basket_transport":{"sim":88,"real":60},"chair_positioning":{"sim":58,"real":30},"cabinet_closing":{"sim":84,"real":78}},"psi0":{"basket_transport":{"sim":86,"real":54},"chair_positioning":{"sim":38,"real":16},"cabinet_closing":{"sim":76,"real":70}},"act":{"basket_transport":{"sim":86,"real":50},"chair_positioning":{"sim":26,"real":0},"cabinet_closing":{"sim":74,"real":50}}}},"few_shot":{"task":"pedal_bin_disposal","settings":[{"id":"sim","name":"Sim","detail":"Simulation success of the simulation-trained checkpoint"},{"id":"zero_shot","name":"Zero-shot","detail":"Simulation-trained checkpoint on the real robot"},{"id":"real10","name":"10 real","detail":"Trained on 10 real demonstrations only"},{"id":"sim_real10","name":"Sim + 10 real","detail":"Simulation-trained checkpoint fine-tuned on 10 real demonstrations"}],"results":{"gr00t":{"sim":66,"zero_shot":0,"real10":0,"sim_real10":40},"psi0":{"sim":64,"zero_shot":0,"real10":0,"sim_real10":20},"act":{"sim":16,"zero_shot":0,"real10":0,"sim_real10":0}}},"metrics":{"pearson":0.91,"mmrv":0.004,"gap":23.1,"pairs":9}}},"release":{"scenes":[["eai_room_001",1,115.18],["eai_room_fridge_001",329,879.73],["humanoid_lab",2,317.8],["hws_079",5,2.02],["kosmo_home_crossroom_001",5,439.48],["hws_079_a8",7,57.73]],"sceneRev":"69ab9caaffdbc326776872aaf9d42908bf890631","runtimeRev":"d11943981ddb6dd021b9cc2cd2aee55ebdc81bbf","runtimeCount":33,"runtimeSize":2.56,"pins":[{"key":"act","task":"A3","rev":"b6292b929b9783698782f914ae7ad1fe52987290","path":"a3-fridge-open-v4/b512-trim3f/step-004000","count":28,"size":320.9},{"key":"act","task":"A7","rev":"b6292b929b9783698782f914ae7ad1fe52987290","path":"a7-cabinet-close-v4/b512-trim3f/step-004000","count":28,"size":320.9},{"key":"fm-dit","task":"A3","rev":"cdee017b7d3c969af41768cff5f76880806dfc12","path":"a3-fridge-open-v4/b512-trim3f/step-030000","count":29,"size":86.9},{"key":"fm-dit","task":"A7","rev":"cdee017b7d3c969af41768cff5f76880806dfc12","path":"a7-cabinet-close-v4/b512-trim3f/step-030000","count":29,"size":86.9},{"key":"groot","task":"A3","rev":"a6d8e58c0b49646e96521c50ddc6362a1ccf3ed4","path":"a3-fridge-open-v4/b512-trim3f/step-004000","count":40,"size":6597.6},{"key":"groot","task":"A7","rev":"a6d8e58c0b49646e96521c50ddc6362a1ccf3ed4","path":"a7-cabinet-close-v4/b512-trim3f/step-004000","count":40,"size":6597.6},{"key":"psi0","task":"A3","rev":"25c8f1bdd558a36c12310800ce36e0d66156ea1d","path":"a3-fridge-open-v4/b512-trim3f/step-004000","count":12,"size":10701.5},{"key":"psi0","task":"A7","rev":"25c8f1bdd558a36c12310800ce36e0d66156ea1d","path":"a7-cabinet-close-v4/b512-trim3f/step-004000","count":12,"size":10701.5},{"key":"flash","task":"A3","rev":"bff8a5120790c7a8a9ef65b3fc520cac4fe13f8d","path":"a3-fridge-open-v4/b512-trim3f/step-012000","count":29,"size":163.3},{"key":"flash","task":"A7","rev":"bff8a5120790c7a8a9ef65b3fc520cac4fe13f8d","path":"a7-cabinet-close-v4/b512-trim3f/step-012000","count":29,"size":163.3},{"key":"ode","task":"A3","rev":"53ab4cfd2085fbd8920930c7de30f18edd1d6a54","path":"a3-fridge-open-v4/b512-trim3f/step-005000","count":30,"size":101.5},{"key":"ode","task":"A7","rev":"53ab4cfd2085fbd8920930c7de30f18edd1d6a54","path":"a7-cabinet-close-v4/b512-trim3f/step-005000","count":30,"size":101.5}],"models":{"psi0":{"rev":"e66ed14b65a89cba9135b11d01c8d335e02b20d4","dirs":["a1-ground-object-pickup","a10-trolley-push","a10-trolley-push-v3","a12-parcel-through-bedroom-door","a14-unscrew-bulb","a15-hitting-nail-v3","a16-drive-screw","a17-unscrew-bottle","a18-pour-water","a19-screw-bottle","a20-basket-transfer","a21-floor-basket-transfer","a28-cabinet-to-window-table-30hz","a29-drawer-close","a3-fridge-open","a3-fridge-open-v4","a4-garment-off-rack-expert-v1","a6-door-pull","a7-cabinet-close","a7-cabinet-close-v2","a7-cabinet-close-v4","a9-pedal-open","b1-riceball-microwave","b4-cushion","b5-chair-push","b5-chair-push-standing-start","b6-pedal-bin","b7-black-clothes-hamper","b7-green-clothes-hamper","b8-table-wipe","c6-bathroom-door-fetch"]},"groot":{"rev":"c3ca072fb5bb1dc7580a592c6276002571e78c2d","dirs":["a1-ground-object-pickup","a10-trolley-push","a10-trolley-push-v3","a12-parcel-through-bedroom-door","a14-unscrew-bulb","a15-hitting-nail-v3","a17-unscrew-bottle","a18-pour-water","a19-screw-bottle","a20-basket-transfer","a21-floor-basket-transfer","a28-cabinet-to-window-table-30hz","a29-drawer-close","a3-fridge-open","a3-fridge-open-v4","a4-garment-off-rack-expert-v1","a6-door-pull","a7-cabinet-close","a7-cabinet-close-v2","a7-cabinet-close-v4","a9-pedal-open","b1-riceball-microwave","b17-tray-carry-bar-expert-v2","b4-cushion","b5-chair-push","b5-chair-push-standing-start","b6-pedal-bin","b7-black-clothes-hamper","b7-green-clothes-hamper","b8-table-wipe","c6-bathroom-door-fetch"]},"act":{"rev":"042672a9dfd708659735c616fe17208cc0b7e838","dirs":["a10-trolley-push","a10-trolley-push-v3","a11-cabinet-to-window-table","a12-parcel-through-bedroom-door","a14-unscrew-bulb","a17-unscrew-bottle","a18-pour-water","a20-basket-transfer","a21-floor-basket-transfer","a29-drawer-close","a3-fridge-open","a3-fridge-open-v4","a7-cabinet-close","a7-cabinet-close-v4","b1-riceball-microwave","b4-cushion","b5-chair-push","b5-chair-push-standing-start","b6-pedal-bin","b7-black-clothes-hamper","b7-green-clothes-hamper"]},"fastwam":{"rev":"891cdfa908e3f3a78ef180d9f64896a57633e983","dirs":["a10-trolley-push-v3","a14-unscrew-bulb","a17-unscrew-bottle","a18-pour-water","a20-basket-transfer","a21-floor-basket-transfer","a29-drawer-close","a3-fridge-open-v4","a7-cabinet-close-v4","a9-pedal-open","b1-riceball-microwave","b4-cushion","b5-chair-push","b5-chair-push-standing-start","b6-pedal-bin","b7-black-clothes-hamper","b7-green-clothes-hamper","b8-table-wipe","c6-bathroom-door-fetch"]},"fm-dit":{"rev":"88c95b019c216f0985a8c6924bfd14b04972677f","dirs":["a10-trolley-push-v3","a14-unscrew-bulb","a17-unscrew-bottle","a18-pour-water","a20-basket-transfer","a3-fridge-open-v4","a7-cabinet-close-v4","b1-riceball-microwave","b5-chair-push","b5-chair-push-standing-start","b6-pedal-bin","b7-black-clothes-hamper","b7-green-clothes-hamper","b8-table-wipe"]},"flash":{"rev":"692461a4523a597ef13595ec62799b367cd14bf6","dirs":["a10-trolley-push-v3","a14-unscrew-bulb","a15-hitting-nail","a17-unscrew-bottle","a18-pour-water","a20-basket-transfer","a21-floor-basket-transfer","a29-drawer-close","a3-fridge-open-v4","a7-cabinet-close-v4","a9-pedal-open","b1-riceball-microwave","b4-cushion","b5-chair-push","b5-chair-push-standing-start","b6-pedal-bin","b7-black-clothes-hamper","b7-green-clothes-hamper","b8-table-wipe","c6-bathroom-door-fetch"]}}},"kosmo":{"rooms":[{"no":"01","source":"EAI","name":"Studio Apartment","folder":"01_EAI_single_room_apartment","count":11,"first":"001","last":"011"},{"no":"02","source":"Kosmo","name":"Multi-room Residence","folder":"02_Kosmo_multi_room_residence","count":62,"first":"012","last":"073"},{"no":"03","source":"079","name":"Residential Interior","folder":"03_079_residential_interior","count":26,"first":"074","last":"099"},{"no":"04","source":"085","name":"Residential Interior","folder":"04_085_residential_interior","count":8,"first":"100","last":"107"},{"no":"05","source":"089","name":"Residential Interior","folder":"05_089_residential_interior","count":54,"first":"108","last":"161"},{"no":"06","source":"081","name":"Furnished Residential Interior","folder":"06_081_furnished_residential_interior","count":9,"first":"162","last":"170"},{"no":"07","source":"082","name":"Furnished Residential Interior","folder":"07_082_furnished_residential_interior","count":12,"first":"171","last":"182"},{"no":"08","source":"086","name":"Furnished Residential Interior","folder":"08_086_furnished_residential_interior","count":10,"first":"183","last":"192"},{"no":"09","source":"087","name":"Residential Interior","folder":"09_087_residential_interior","count":15,"first":"193","last":"207"},{"no":"10","source":"080","name":"Residential Interior","folder":"10_080_residential_interior","count":10,"first":"208","last":"217"},{"no":"11","source":"002","name":"Industrial Equipment Room","folder":"11_002_industrial_equipment_room","count":8,"first":"218","last":"225"},{"no":"12","source":"003","name":"Open-plan Office","folder":"12_003_open_plan_office","count":20,"first":"226","last":"245"},{"no":"13","source":"008","name":"Office Break Area","folder":"13_008_office_break_area","count":6,"first":"246","last":"251"},{"no":"14","source":"047","name":"Fresh Produce Market","folder":"14_047_fresh_produce_market","count":190,"first":"252","last":"441"},{"no":"15","source":"041","name":"Multi-level Commercial Space","folder":"15_041_multi_level_commercial_space","count":68,"first":"442","last":"509"},{"no":"16","source":"040","name":"Sofa Showroom","folder":"16_040_sofa_showroom","count":23,"first":"510","last":"532"},{"no":"17","source":"075","name":"Communal Laundry","folder":"17_075_communal_laundry","count":7,"first":"533","last":"539"},{"no":"18","source":"067","name":"Restaurant Dining Room","folder":"18_067_restaurant_dining_room","count":71,"first":"540","last":"610"},{"no":"19","source":"058","name":"Hotel Guest Room","folder":"19_058_hotel_guest_room","count":12,"first":"611","last":"622"},{"no":"20","source":"051","name":"Tiered Screening Room","folder":"20_051_tiered_screening_room","count":103,"first":"623","last":"725"},{"no":"21","source":"029","name":"Reception and Service Area","folder":"21_029_reception_and_service_area","count":36,"first":"726","last":"761"},{"no":"22","source":"045","name":"Medical Clinic and Waiting Area","folder":"22_045_medical_clinic_and_waiting_area","count":50,"first":"762","last":"811"},{"no":"23","source":"035","name":"Beauty Treatment Room","folder":"23_035_beauty_treatment_room","count":6,"first":"812","last":"817"},{"no":"24","source":"044","name":"Hair Salon","folder":"24_044_hair_salon","count":28,"first":"818","last":"845"},{"no":"25","source":"024","name":"Building Materials Showroom and Storage","folder":"25_024_building_materials_showroom_and_storage","count":29,"first":"846","last":"874"}],"items":[["001","bar stool","01","assets/001_bar_stool.usdz"],["002","bed","01","assets/002_bed.usdz"],["003","black three tier cart","01","assets/003_black_three_tier_cart.usdz"],["004","desk chair","01","assets/004_desk_chair.usdz"],["005","purple platform cart","01","assets/005_purple_platform_cart.usdz"],["006","round side table","01","assets/006_round_side_table.usdz"],["007","sofa","01","assets/007_sofa.usdz"],["008","sofa dark plush","01","assets/008_sofa_dark_plush.usdz"],["009","sofa orange white","01","assets/009_sofa_orange_white.usdz"],["010","sofa pale plush","01","assets/010_sofa_pale_plush.usdz"],["011","sofa tan plush","01","assets/011_sofa_tan_plush.usdz"],["012","chair a box","02","assets/012_chair_a_box.usdz"],["013","chair a box seat pad","02","assets/013_chair_a_box_seat_pad.usdz"],["014","chair a card","02","assets/014_chair_a_card.usdz"],["015","chair b box","02","assets/015_chair_b_box.usdz"],["016","chair b box seat pad","02","assets/016_chair_b_box_seat_pad.usdz"],["017","chair b card","02","assets/017_chair_b_card.usdz"],["018","dining table","02","assets/018_dining_table.usdz"],["019","green vessel","02","assets/019_green_vessel.usdz"],["020","pink fold","02","assets/020_pink_fold.usdz"],["021","tissue box","02","assets/021_tissue_box.usdz"],["022","white folded item","02","assets/022_white_folded_item.usdz"],["023","dark jar","02","assets/023_dark_jar.usdz"],["024","dish underlay","02","assets/024_dish_underlay.usdz"],["025","empty chair","02","assets/025_empty_chair.usdz"],["026","floral pillow","02","assets/026_floral_pillow.usdz"],["027","metal vessel","02","assets/027_metal_vessel.usdz"],["028","pale cup","02","assets/028_pale_cup.usdz"],["029","pink dish","02","assets/029_pink_dish.usdz"],["030","round plush","02","assets/030_round_plush.usdz"],["031","tablecloth","02","assets/031_tablecloth.usdz"],["032","tea table","02","assets/032_tea_table.usdz"],["033","tea tray","02","assets/033_tea_tray.usdz"],["034","teal mini","02","assets/034_teal_mini.usdz"],["035","tiger plush","02","assets/035_tiger_plush.usdz"],["036","tissue box","02","assets/036_tissue_box.usdz"],["037","toy chair","02","assets/037_toy_chair.usdz"],["038","white slip","02","assets/038_white_slip.usdz"],["039","yellow packet","02","assets/039_yellow_packet.usdz"],["040","bamboo trough","02","assets/040_bamboo_trough.usdz"],["041","bar inner","02","assets/041_bar_inner.usdz"],["042","bar outer","02","assets/042_bar_outer.usdz"],["043","black dish","02","assets/043_black_dish.usdz"],["044","blue book","02","assets/044_blue_book.usdz"],["045","brush rack","02","assets/045_brush_rack.usdz"],["046","brush rack pale shaft brush","02","assets/046_brush_rack_pale_shaft_brush.usdz"],["047","carved pot","02","assets/047_carved_pot.usdz"],["048","clear vessel","02","assets/048_clear_vessel.usdz"],["049","dark pot","02","assets/049_dark_pot.usdz"],["050","desk mat","02","assets/050_desk_mat.usdz"],["051","graphic layer","02","assets/051_graphic_layer.usdz"],["052","green mug","02","assets/052_green_mug.usdz"],["053","green stem","02","assets/053_green_stem.usdz"],["054","grid sheet","02","assets/054_grid_sheet.usdz"],["055","loose paper","02","assets/055_loose_paper.usdz"],["056","near grid sheet","02","assets/056_near_grid_sheet.usdz"],["057","pale card","02","assets/057_pale_card.usdz"],["058","plain pot","02","assets/058_plain_pot.usdz"],["059","plain tool a","02","assets/059_plain_tool_a.usdz"],["060","plain tool b","02","assets/060_plain_tool_b.usdz"],["061","plain tool c","02","assets/061_plain_tool_c.usdz"],["062","plain tool f","02","assets/062_plain_tool_f.usdz"],["063","printed book","02","assets/063_printed_book.usdz"],["064","red booklet","02","assets/064_red_booklet.usdz"],["065","round dish","02","assets/065_round_dish.usdz"],["066","silver tool","02","assets/066_silver_tool.usdz"],["067","silver upright","02","assets/067_silver_upright.usdz"],["068","slant tool","02","assets/068_slant_tool.usdz"],["069","white lobed piece","02","assets/069_white_lobed_piece.usdz"],["070","white rest","02","assets/070_white_rest.usdz"],["071","writing table","02","assets/071_writing_table.usdz"],["072","plain tool d","02","assets/072_plain_tool_d.usdz"],["073","plain tool e","02","assets/073_plain_tool_e.usdz"],["074","chair a front","03","assets/074_chair_a_front.usdz"],["075","chair a rear","03","assets/075_chair_a_rear.usdz"],["076","chair b front","03","assets/076_chair_b_front.usdz"],["077","chair b rear","03","assets/077_chair_b_rear.usdz"],["078","dining table","03","assets/078_dining_table.usdz"],["079","pillow left","03","assets/079_pillow_left.usdz"],["080","pillow right","03","assets/080_pillow_right.usdz"],["081","side foliage","03","assets/081_side_foliage.usdz"],["082","sofa left","03","assets/082_sofa_left.usdz"],["083","sofa right","03","assets/083_sofa_right.usdz"],["084","table bag","03","assets/084_table_bag.usdz"],["085","table flat item","03","assets/085_table_flat_item.usdz"],["086","table flowers","03","assets/086_table_flowers.usdz"],["087","black bag","03","assets/087_black_bag.usdz"],["088","chair a","03","assets/088_chair_a.usdz"],["089","chair b","03","assets/089_chair_b.usdz"],["090","chair c","03","assets/090_chair_c.usdz"],["091","chair d","03","assets/091_chair_d.usdz"],["092","dining table","03","assets/092_dining_table.usdz"],["093","flower vase","03","assets/093_flower_vase.usdz"],["094","pillow left","03","assets/094_pillow_left.usdz"],["095","pillow right","03","assets/095_pillow_right.usdz"],["096","sofa left","03","assets/096_sofa_left.usdz"],["097","sofa right","03","assets/097_sofa_right.usdz"],["098","sofa side plant","03","assets/098_sofa_side_plant.usdz"],["099","table flat item","03","assets/099_table_flat_item.usdz"],["100","sofa","04","assets/100_sofa.usdz"],["101","black shoulder bag","04","assets/101_black_shoulder_bag.usdz"],["102","chair left far","04","assets/102_chair_left_far.usdz"],["103","chair left near","04","assets/103_chair_left_near.usdz"],["104","chair right far","04","assets/104_chair_right_far.usdz"],["105","chair right near","04","assets/105_chair_right_near.usdz"],["106","pink insert candidate","04","assets/106_pink_insert_candidate.usdz"],["107","white top table","04","assets/107_white_top_table.usdz"],["108","blue print bag","05","assets/108_blue_print_bag.usdz"],["109","blue print bag left","05","assets/109_blue_print_bag_left.usdz"],["110","blue seat piece","05","assets/110_blue_seat_piece.usdz"],["111","chair 100","05","assets/111_chair_100.usdz"],["112","chair 101","05","assets/112_chair_101.usdz"],["113","chair 99 far","05","assets/113_chair_99_far.usdz"],["114","chair 99 near","05","assets/114_chair_99_near.usdz"],["115","clear snack bag","05","assets/115_clear_snack_bag.usdz"],["116","dining table","05","assets/116_dining_table.usdz"],["117","floor bin","05","assets/117_floor_bin.usdz"],["118","handled mug","05","assets/118_handled_mug.usdz"],["119","pattern vessel","05","assets/119_pattern_vessel.usdz"],["120","pink round piece","05","assets/120_pink_round_piece.usdz"],["121","printed loop","05","assets/121_printed_loop.usdz"],["122","rose vase","05","assets/122_rose_vase.usdz"],["123","serving tray","05","assets/123_serving_tray.usdz"],["124","teal packet","05","assets/124_teal_packet.usdz"],["125","white vessel","05","assets/125_white_vessel.usdz"],["126","yellow pack","05","assets/126_yellow_pack.usdz"],["127","teal underwrap","05","assets/127_teal_underwrap.usdz"],["128","round table","05","assets/128_round_table.usdz"],["129","long table","05","assets/129_long_table.usdz"],["130","organizer","05","assets/130_organizer.usdz"],["131","fruit bag","05","assets/131_fruit_bag.usdz"],["132","small tray","05","assets/132_small_tray.usdz"],["133","pen holder","05","assets/133_pen_holder.usdz"],["134","branch vase","05","assets/134_branch_vase.usdz"],["135","handled cup","05","assets/135_handled_cup.usdz"],["136","peach bottle","05","assets/136_peach_bottle.usdz"],["137","white stand","05","assets/137_white_stand.usdz"],["138","slim gold item","05","assets/138_slim_gold_item.usdz"],["139","brush tall","05","assets/139_brush_tall.usdz"],["140","pen dark","05","assets/140_pen_dark.usdz"],["141","pen lilac","05","assets/141_pen_lilac.usdz"],["142","pink tray item","05","assets/142_pink_tray_item.usdz"],["143","blue tray item","05","assets/143_blue_tray_item.usdz"],["144","clear cup","05","assets/144_clear_cup.usdz"],["145","strip packet","05","assets/145_strip_packet.usdz"],["146","rainbow cone","05","assets/146_rainbow_cone.usdz"],["147","green bag outer","05","assets/147_green_bag_outer.usdz"],["148","green bag inner","05","assets/148_green_bag_inner.usdz"],["149","pink dispenser","05","assets/149_pink_dispenser.usdz"],["150","red white carton","05","assets/150_red_white_carton.usdz"],["151","gold box","05","assets/151_gold_box.usdz"],["152","basket carton","05","assets/152_basket_carton.usdz"],["153","red cap bottle","05","assets/153_red_cap_bottle.usdz"],["154","white cap bottle","05","assets/154_white_cap_bottle.usdz"],["155","blue packet","05","assets/155_blue_packet.usdz"],["156","white packet","05","assets/156_white_packet.usdz"],["157","dark rim pack","05","assets/157_dark_rim_pack.usdz"],["158","fruit left","05","assets/158_fruit_left.usdz"],["159","fruit middle","05","assets/159_fruit_middle.usdz"],["160","fruit right","05","assets/160_fruit_right.usdz"],["161","glass dish","05","assets/161_glass_dish.usdz"],["162","sofa","06","assets/162_sofa.usdz"],["163","black case","06","assets/163_black_case.usdz"],["164","flower vase","06","assets/164_flower_vase.usdz"],["165","pale insert","06","assets/165_pale_insert.usdz"],["166","chair a far","06","assets/166_chair_a_far.usdz"],["167","chair a near","06","assets/167_chair_a_near.usdz"],["168","chair b far","06","assets/168_chair_b_far.usdz"],["169","chair b near","06","assets/169_chair_b_near.usdz"],["170","dining table","06","assets/170_dining_table.usdz"],["171","dark rim fragment","07","assets/171_dark_rim_fragment.usdz"],["172","upright black pouch","07","assets/172_upright_black_pouch.usdz"],["173","pattern seat chair","07","assets/173_pattern_seat_chair.usdz"],["174","chair far left","07","assets/174_chair_far_left.usdz"],["175","chair far right","07","assets/175_chair_far_right.usdz"],["176","chair near right","07","assets/176_chair_near_right.usdz"],["177","dining table","07","assets/177_dining_table.usdz"],["178","end plant","07","assets/178_end_plant.usdz"],["179","flower vase","07","assets/179_flower_vase.usdz"],["180","red cap","07","assets/180_red_cap.usdz"],["181","sofa plant end","07","assets/181_sofa_plant_end.usdz"],["182","sofa table end","07","assets/182_sofa_table_end.usdz"],["183","black bag","08","assets/183_black_bag.usdz"],["184","corner card","08","assets/184_corner_card.usdz"],["185","cream card end","08","assets/185_cream_card_end.usdz"],["186","dark bag end","08","assets/186_dark_bag_end.usdz"],["187","dark card end","08","assets/187_dark_card_end.usdz"],["188","dining table","08","assets/188_dining_table.usdz"],["189","red white tab","08","assets/189_red_white_tab.usdz"],["190","dining end","08","assets/190_dining_end.usdz"],["191","window end","08","assets/191_window_end.usdz"],["192","cream bag end","08","assets/192_cream_bag_end.usdz"],["193","black frame bed","09","assets/193_black_frame_bed.usdz"],["194","white quilted mattress","09","assets/194_white_quilted_mattress.usdz"],["195","black end form","09","assets/195_black_end_form.usdz"],["196","chair case end","09","assets/196_chair_case_end.usdz"],["197","chair case wall","09","assets/197_chair_case_wall.usdz"],["198","chair clear end","09","assets/198_chair_clear_end.usdz"],["199","chair clear wall","09","assets/199_chair_clear_wall.usdz"],["200","dining table","09","assets/200_dining_table.usdz"],["201","open case","09","assets/201_open_case.usdz"],["202","pink folded item","09","assets/202_pink_folded_item.usdz"],["203","silver slot item","09","assets/203_silver_slot_item.usdz"],["204","white loop item","09","assets/204_white_loop_item.usdz"],["205","long low cabinet","09","assets/205_long_low_cabinet.usdz"],["206","sofa left section","09","assets/206_sofa_left_section.usdz"],["207","sofa right section","09","assets/207_sofa_right_section.usdz"],["208","chair right","10","assets/208_chair_right.usdz"],["209","pale fold","10","assets/209_pale_fold.usdz"],["210","raised black piece","10","assets/210_raised_black_piece.usdz"],["211","chair end wall","10","assets/211_chair_end_wall.usdz"],["212","chair sofa aisle","10","assets/212_chair_sofa_aisle.usdz"],["213","chair sofa wall","10","assets/213_chair_sofa_wall.usdz"],["214","dining table","10","assets/214_dining_table.usdz"],["215","flower arrangement","10","assets/215_flower_arrangement.usdz"],["216","sofa left","10","assets/216_sofa_left.usdz"],["217","sofa right","10","assets/217_sofa_right.usdz"],["218","printed carton on its side","11","assets/218_printed_carton_on_its_side.usdz"],["219","cardboard box","11","assets/219_cardboard_box.usdz"],["220","cardboard box","11","assets/220_cardboard_box.usdz"],["221","cardboard box","11","assets/221_cardboard_box.usdz"],["222","wooden shipping crate","11","assets/222_wooden_shipping_crate.usdz"],["223","wooden shipping crate","11","assets/223_wooden_shipping_crate.usdz"],["224","fire extinguisher cabinet","11","assets/224_fire_extinguisher_cabinet.usdz"],["225","freestanding fire extinguisher cabinet","11","assets/225_freestanding_fire_extinguisher_cabinet.usdz"],["226","bench","12","assets/226_bench.usdz"],["227","far 19","12","assets/227_far_19.usdz"],["228","far 47","12","assets/228_far_47.usdz"],["229","far 48","12","assets/229_far_48.usdz"],["230","far last","12","assets/230_far_last.usdz"],["231","near 20","12","assets/231_near_20.usdz"],["232","near 21","12","assets/232_near_21.usdz"],["233","near 22","12","assets/233_near_22.usdz"],["234","near end","12","assets/234_near_end.usdz"],["235","bench","12","assets/235_bench.usdz"],["236","drawer a","12","assets/236_drawer_a.usdz"],["237","drawer b","12","assets/237_drawer_b.usdz"],["238","drawer c","12","assets/238_drawer_c.usdz"],["239","reverse a","12","assets/239_reverse_a.usdz"],["240","reverse b","12","assets/240_reverse_b.usdz"],["241","reverse c","12","assets/241_reverse_c.usdz"],["242","desk row","12","assets/242_desk_row.usdz"],["243","pedestal end","12","assets/243_pedestal_end.usdz"],["244","pedestal leg side","12","assets/244_pedestal_leg_side.usdz"],["245","pedestal middle","12","assets/245_pedestal_middle.usdz"],["246","bar stool","13","assets/246_bar_stool.usdz"],["247","bar stool with backrest","13","assets/247_bar_stool_with_backrest.usdz"],["248","three section u shaped island counter","13","assets/248_three_section_u_shaped_island_counter.usdz"],["249","moth orchid in white pot","13","assets/249_moth_orchid_in_white_pot.usdz"],["250","three compartment recycling bin","13","assets/250_three_compartment_recycling_bin.usdz"],["251","floor water dispenser","13","assets/251_floor_water_dispenser.usdz"],["252","bag red","14","assets/252_bag_red.usdz"],["253","bag white right","14","assets/253_bag_white_right.usdz"],["254","clear printed bag","14","assets/254_clear_printed_bag.usdz"],["255","drink bottle","14","assets/255_drink_bottle.usdz"],["256","front reader","14","assets/256_front_reader.usdz"],["257","green box","14","assets/257_green_box.usdz"],["258","handover cabinet","14","assets/258_handover_cabinet.usdz"],["259","keyboard","14","assets/259_keyboard.usdz"],["260","operator strip","14","assets/260_operator_strip.usdz"],["261","pos display","14","assets/261_pos_display.usdz"],["262","scale","14","assets/262_scale.usdz"],["263","shelf carton","14","assets/263_shelf_carton.usdz"],["264","white dishes","14","assets/264_white_dishes.usdz"],["265","square rim 02","14","assets/265_square_rim_02.usdz"],["266","square rim 03","14","assets/266_square_rim_03.usdz"],["267","square rim 04","14","assets/267_square_rim_04.usdz"],["268","square rim 05","14","assets/268_square_rim_05.usdz"],["269","square rim 06","14","assets/269_square_rim_06.usdz"],["270","square rim 07","14","assets/270_square_rim_07.usdz"],["271","square rim 08","14","assets/271_square_rim_08.usdz"],["272","square rim 09","14","assets/272_square_rim_09.usdz"],["273","square rim 10","14","assets/273_square_rim_10.usdz"],["274","square rim 11","14","assets/274_square_rim_11.usdz"],["275","square rim 12","14","assets/275_square_rim_12.usdz"],["276","square rim 13","14","assets/276_square_rim_13.usdz"],["277","checkout deck","14","assets/277_checkout_deck.usdz"],["278","end shelf","14","assets/278_end_shelf.usdz"],["279","cash drawer","14","assets/279_cash_drawer.usdz"],["280","printer","14","assets/280_printer.usdz"],["281","pole display","14","assets/281_pole_display.usdz"],["282","short slip","14","assets/282_short_slip.usdz"],["283","bag left","14","assets/283_bag_left.usdz"],["284","bag white center","14","assets/284_bag_white_center.usdz"],["285","blue white packet","14","assets/285_blue_white_packet.usdz"],["286","banana","14","assets/286_banana.usdz"],["287","supply bin","14","assets/287_supply_bin.usdz"],["288","end cubby panda box","14","assets/288_end_cubby_panda_box.usdz"],["289","lower blue carton","14","assets/289_lower_blue_carton.usdz"],["290","black glove","14","assets/290_black_glove.usdz"],["291","front wide pack","14","assets/291_front_wide_pack.usdz"],["292","printed pack","14","assets/292_printed_pack.usdz"],["293","shelf sheets","14","assets/293_shelf_sheets.usdz"],["294","shelf wrap","14","assets/294_shelf_wrap.usdz"],["295","cash drawer rear right silver mouse","14","assets/295_cash_drawer_rear_right_silver_mouse.usdz"],["296","round dishes","14","assets/296_round_dishes.usdz"],["297","round rim 02","14","assets/297_round_rim_02.usdz"],["298","round rim 03","14","assets/298_round_rim_03.usdz"],["299","round rim 04","14","assets/299_round_rim_04.usdz"],["300","round rim 05","14","assets/300_round_rim_05.usdz"],["301","round rim 06","14","assets/301_round_rim_06.usdz"],["302","round rim 07","14","assets/302_round_rim_07.usdz"],["303","round rim 08","14","assets/303_round_rim_08.usdz"],["304","brown bowl behind white","14","assets/304_brown_bowl_behind_white.usdz"],["305","brown left rim 02","14","assets/305_brown_left_rim_02.usdz"],["306","brown left rim 03","14","assets/306_brown_left_rim_03.usdz"],["307","visible rims brown left rim 4","14","assets/307_visible_rims_brown_left_rim_4.usdz"],["308","visible rims brown left rim 5","14","assets/308_visible_rims_brown_left_rim_5.usdz"],["309","visible rims brown left rim 6","14","assets/309_visible_rims_brown_left_rim_6.usdz"],["310","visible rims brown left rim 7","14","assets/310_visible_rims_brown_left_rim_7.usdz"],["311","visible rims brown left rim 8","14","assets/311_visible_rims_brown_left_rim_8.usdz"],["312","visible rims brown left rim 9","14","assets/312_visible_rims_brown_left_rim_9.usdz"],["313","visible rims brown left rim 10","14","assets/313_visible_rims_brown_left_rim_10.usdz"],["314","visible rims brown left rim 11","14","assets/314_visible_rims_brown_left_rim_11.usdz"],["315","visible rims brown left rim 12","14","assets/315_visible_rims_brown_left_rim_12.usdz"],["316","visible rims brown left rim 13","14","assets/316_visible_rims_brown_left_rim_13.usdz"],["317","visible rims brown left rim 14","14","assets/317_visible_rims_brown_left_rim_14.usdz"],["318","visible rims brown left rim 15","14","assets/318_visible_rims_brown_left_rim_15.usdz"],["319","visible rims brown left rim 16","14","assets/319_visible_rims_brown_left_rim_16.usdz"],["320","visible rims brown left rim 17","14","assets/320_visible_rims_brown_left_rim_17.usdz"],["321","visible rims brown left rim 18","14","assets/321_visible_rims_brown_left_rim_18.usdz"],["322","visible rims brown left rim 19","14","assets/322_visible_rims_brown_left_rim_19.usdz"],["323","visible rims brown left rim 20","14","assets/323_visible_rims_brown_left_rim_20.usdz"],["324","visible rims brown left rim 21","14","assets/324_visible_rims_brown_left_rim_21.usdz"],["325","visible rims brown left rim 22","14","assets/325_visible_rims_brown_left_rim_22.usdz"],["326","visible rims brown left rim 23","14","assets/326_visible_rims_brown_left_rim_23.usdz"],["327","visible rims brown left rim 24","14","assets/327_visible_rims_brown_left_rim_24.usdz"],["328","visible rims brown left rim 25","14","assets/328_visible_rims_brown_left_rim_25.usdz"],["329","visible rims brown left rim 26","14","assets/329_visible_rims_brown_left_rim_26.usdz"],["330","visible rims brown left rim 27","14","assets/330_visible_rims_brown_left_rim_27.usdz"],["331","visible rims brown left rim 28","14","assets/331_visible_rims_brown_left_rim_28.usdz"],["332","visible rims brown left rim 29","14","assets/332_visible_rims_brown_left_rim_29.usdz"],["333","visible rims brown left rim 30","14","assets/333_visible_rims_brown_left_rim_30.usdz"],["334","visible rims brown left rim 31","14","assets/334_visible_rims_brown_left_rim_31.usdz"],["335","visible rims brown left rim 32","14","assets/335_visible_rims_brown_left_rim_32.usdz"],["336","visible rims brown left rim 33","14","assets/336_visible_rims_brown_left_rim_33.usdz"],["337","visible rims brown left rim 34","14","assets/337_visible_rims_brown_left_rim_34.usdz"],["338","visible rims brown left rim 35","14","assets/338_visible_rims_brown_left_rim_35.usdz"],["339","visible rims brown left rim 36","14","assets/339_visible_rims_brown_left_rim_36.usdz"],["340","visible rims brown left rim 37","14","assets/340_visible_rims_brown_left_rim_37.usdz"],["341","visible rims brown left rim 38","14","assets/341_visible_rims_brown_left_rim_38.usdz"],["342","visible rims brown left rim 39","14","assets/342_visible_rims_brown_left_rim_39.usdz"],["343","visible rims brown left rim 40","14","assets/343_visible_rims_brown_left_rim_40.usdz"],["344","brown bowl by bottle","14","assets/344_brown_bowl_by_bottle.usdz"],["345","brown front rim 02","14","assets/345_brown_front_rim_02.usdz"],["346","brown front rim 03","14","assets/346_brown_front_rim_03.usdz"],["347","visible rims brown front rim 4","14","assets/347_visible_rims_brown_front_rim_4.usdz"],["348","visible rims brown front rim 5","14","assets/348_visible_rims_brown_front_rim_5.usdz"],["349","visible rims brown front rim 6","14","assets/349_visible_rims_brown_front_rim_6.usdz"],["350","visible rims brown front rim 7","14","assets/350_visible_rims_brown_front_rim_7.usdz"],["351","visible rims brown front rim 8","14","assets/351_visible_rims_brown_front_rim_8.usdz"],["352","visible rims brown front rim 9","14","assets/352_visible_rims_brown_front_rim_9.usdz"],["353","visible rims brown front rim 10","14","assets/353_visible_rims_brown_front_rim_10.usdz"],["354","visible rims brown front rim 11","14","assets/354_visible_rims_brown_front_rim_11.usdz"],["355","visible rims brown front rim 12","14","assets/355_visible_rims_brown_front_rim_12.usdz"],["356","visible rims brown front rim 13","14","assets/356_visible_rims_brown_front_rim_13.usdz"],["357","visible rims brown front rim 14","14","assets/357_visible_rims_brown_front_rim_14.usdz"],["358","brown bowl high center","14","assets/358_brown_bowl_high_center.usdz"],["359","brown center rim 02","14","assets/359_brown_center_rim_02.usdz"],["360","brown center rim 03","14","assets/360_brown_center_rim_03.usdz"],["361","visible rims brown center rim 4","14","assets/361_visible_rims_brown_center_rim_4.usdz"],["362","visible rims brown center rim 5","14","assets/362_visible_rims_brown_center_rim_5.usdz"],["363","visible rims brown center rim 6","14","assets/363_visible_rims_brown_center_rim_6.usdz"],["364","visible rims brown center rim 7","14","assets/364_visible_rims_brown_center_rim_7.usdz"],["365","visible rims brown center rim 8","14","assets/365_visible_rims_brown_center_rim_8.usdz"],["366","visible rims brown center rim 9","14","assets/366_visible_rims_brown_center_rim_9.usdz"],["367","visible rims brown center rim 10","14","assets/367_visible_rims_brown_center_rim_10.usdz"],["368","visible rims brown center rim 11","14","assets/368_visible_rims_brown_center_rim_11.usdz"],["369","visible rims brown center rim 12","14","assets/369_visible_rims_brown_center_rim_12.usdz"],["370","visible rims brown center rim 13","14","assets/370_visible_rims_brown_center_rim_13.usdz"],["371","visible rims brown center rim 14","14","assets/371_visible_rims_brown_center_rim_14.usdz"],["372","visible rims brown center rim 15","14","assets/372_visible_rims_brown_center_rim_15.usdz"],["373","visible rims brown center rim 16","14","assets/373_visible_rims_brown_center_rim_16.usdz"],["374","visible rims brown center rim 17","14","assets/374_visible_rims_brown_center_rim_17.usdz"],["375","visible rims brown center rim 18","14","assets/375_visible_rims_brown_center_rim_18.usdz"],["376","visible rims brown center rim 19","14","assets/376_visible_rims_brown_center_rim_19.usdz"],["377","visible rims brown center rim 20","14","assets/377_visible_rims_brown_center_rim_20.usdz"],["378","visible rims brown center rim 21","14","assets/378_visible_rims_brown_center_rim_21.usdz"],["379","visible rims brown center rim 22","14","assets/379_visible_rims_brown_center_rim_22.usdz"],["380","visible rims brown center rim 23","14","assets/380_visible_rims_brown_center_rim_23.usdz"],["381","visible rims brown center rim 24","14","assets/381_visible_rims_brown_center_rim_24.usdz"],["382","visible rims brown center rim 25","14","assets/382_visible_rims_brown_center_rim_25.usdz"],["383","visible rims brown center rim 26","14","assets/383_visible_rims_brown_center_rim_26.usdz"],["384","visible rims brown center rim 27","14","assets/384_visible_rims_brown_center_rim_27.usdz"],["385","visible rims brown center rim 28","14","assets/385_visible_rims_brown_center_rim_28.usdz"],["386","visible rims brown center rim 29","14","assets/386_visible_rims_brown_center_rim_29.usdz"],["387","visible rims brown center rim 30","14","assets/387_visible_rims_brown_center_rim_30.usdz"],["388","visible rims brown center rim 31","14","assets/388_visible_rims_brown_center_rim_31.usdz"],["389","visible rims brown center rim 32","14","assets/389_visible_rims_brown_center_rim_32.usdz"],["390","visible rims brown center rim 33","14","assets/390_visible_rims_brown_center_rim_33.usdz"],["391","visible rims brown center rim 34","14","assets/391_visible_rims_brown_center_rim_34.usdz"],["392","visible rims brown center rim 35","14","assets/392_visible_rims_brown_center_rim_35.usdz"],["393","visible rims brown center rim 36","14","assets/393_visible_rims_brown_center_rim_36.usdz"],["394","visible rims brown center rim 37","14","assets/394_visible_rims_brown_center_rim_37.usdz"],["395","visible rims brown center rim 38","14","assets/395_visible_rims_brown_center_rim_38.usdz"],["396","visible rims brown center rim 39","14","assets/396_visible_rims_brown_center_rim_39.usdz"],["397","visible rims brown center rim 40","14","assets/397_visible_rims_brown_center_rim_40.usdz"],["398","visible rims brown center rim 41","14","assets/398_visible_rims_brown_center_rim_41.usdz"],["399","visible rims brown center rim 42","14","assets/399_visible_rims_brown_center_rim_42.usdz"],["400","visible rims brown center rim 43","14","assets/400_visible_rims_brown_center_rim_43.usdz"],["401","visible rims brown center rim 44","14","assets/401_visible_rims_brown_center_rim_44.usdz"],["402","brown bowl right mid","14","assets/402_brown_bowl_right_mid.usdz"],["403","brown right rim 02","14","assets/403_brown_right_rim_02.usdz"],["404","brown right rim 03","14","assets/404_brown_right_rim_03.usdz"],["405","visible rims brown right rim 4","14","assets/405_visible_rims_brown_right_rim_4.usdz"],["406","visible rims brown right rim 5","14","assets/406_visible_rims_brown_right_rim_5.usdz"],["407","visible rims brown right rim 6","14","assets/407_visible_rims_brown_right_rim_6.usdz"],["408","visible rims brown right rim 7","14","assets/408_visible_rims_brown_right_rim_7.usdz"],["409","visible rims brown right rim 8","14","assets/409_visible_rims_brown_right_rim_8.usdz"],["410","visible rims brown right rim 9","14","assets/410_visible_rims_brown_right_rim_9.usdz"],["411","visible rims brown right rim 10","14","assets/411_visible_rims_brown_right_rim_10.usdz"],["412","visible rims brown right rim 11","14","assets/412_visible_rims_brown_right_rim_11.usdz"],["413","visible rims brown right rim 12","14","assets/413_visible_rims_brown_right_rim_12.usdz"],["414","visible rims brown right rim 13","14","assets/414_visible_rims_brown_right_rim_13.usdz"],["415","visible rims brown right rim 14","14","assets/415_visible_rims_brown_right_rim_14.usdz"],["416","visible rims brown right rim 15","14","assets/416_visible_rims_brown_right_rim_15.usdz"],["417","visible rims brown right rim 16","14","assets/417_visible_rims_brown_right_rim_16.usdz"],["418","visible rims brown right rim 17","14","assets/418_visible_rims_brown_right_rim_17.usdz"],["419","visible rims brown right rim 18","14","assets/419_visible_rims_brown_right_rim_18.usdz"],["420","visible rims brown right rim 19","14","assets/420_visible_rims_brown_right_rim_19.usdz"],["421","visible rims brown right rim 20","14","assets/421_visible_rims_brown_right_rim_20.usdz"],["422","visible rims brown right rim 21","14","assets/422_visible_rims_brown_right_rim_21.usdz"],["423","visible rims brown right rim 22","14","assets/423_visible_rims_brown_right_rim_22.usdz"],["424","visible rims brown right rim 23","14","assets/424_visible_rims_brown_right_rim_23.usdz"],["425","visible rims brown right rim 24","14","assets/425_visible_rims_brown_right_rim_24.usdz"],["426","visible rims brown right rim 25","14","assets/426_visible_rims_brown_right_rim_25.usdz"],["427","fruit box bottom","14","assets/427_fruit_box_bottom.usdz"],["428","fruit box middle","14","assets/428_fruit_box_middle.usdz"],["429","fruit box top","14","assets/429_fruit_box_top.usdz"],["430","basket bottom","14","assets/430_basket_bottom.usdz"],["431","basket stack","14","assets/431_basket_stack.usdz"],["432","shelf bowl","14","assets/432_shelf_bowl.usdz"],["433","white roll","14","assets/433_white_roll.usdz"],["434","rear gold roll","14","assets/434_rear_gold_roll.usdz"],["435","left gold roll","14","assets/435_left_gold_roll.usdz"],["436","right pink roll","14","assets/436_right_pink_roll.usdz"],["437","corner code","14","assets/437_corner_code.usdz"],["438","inner code","14","assets/438_inner_code.usdz"],["439","long slip","14","assets/439_long_slip.usdz"],["440","checkout ledge","14","assets/440_checkout_ledge.usdz"],["441","customer fascia","14","assets/441_customer_fascia.usdz"],["442","tan animal tea figurine","15","assets/442_tan_animal_tea_figurine.usdz"],["443","brown teapot","15","assets/443_brown_teapot.usdz"],["444","blue and white paper cup at bottom of olive tin stack","15","assets/444_blue_and_white_paper_cup_at_bottom_of_olive_tin_stack.usdz"],["445","blue and white paper cup at bottom of yellow box stack","15","assets/445_blue_and_white_paper_cup_at_bottom_of_yellow_box_stack.usdz"],["446","curved back armchair","15","assets/446_curved_back_armchair.usdz"],["447","gold cup bowl","15","assets/447_gold_cup_bowl.usdz"],["448","gold cup bowl","15","assets/448_gold_cup_bowl.usdz"],["449","gold tea figurine","15","assets/449_gold_tea_figurine.usdz"],["450","green round bellied vessel","15","assets/450_green_round_bellied_vessel.usdz"],["451","patterned jar with white lid","15","assets/451_patterned_jar_with_white_lid.usdz"],["452","plain white lidded jar","15","assets/452_plain_white_lidded_jar.usdz"],["453","metal kettle","15","assets/453_metal_kettle.usdz"],["454","right pale cup in bowl","15","assets/454_right_pale_cup_in_bowl.usdz"],["455","dark blue square mat","15","assets/455_dark_blue_square_mat.usdz"],["456","dark openwork round basin stand","15","assets/456_dark_openwork_round_basin_stand.usdz"],["457","horizontal bar by jar","15","assets/457_horizontal_bar_by_jar.usdz"],["458","green trigger spray bottle","15","assets/458_green_trigger_spray_bottle.usdz"],["459","dark blue square tin","15","assets/459_dark_blue_square_tin.usdz"],["460","tall olive tin","15","assets/460_tall_olive_tin.usdz"],["461","short red topped box","15","assets/461_short_red_topped_box.usdz"],["462","tall white square tin","15","assets/462_tall_white_square_tin.usdz"],["463","short yellow box","15","assets/463_short_yellow_box.usdz"],["464","black and gold tea utensil holder","15","assets/464_black_and_gold_tea_utensil_holder.usdz"],["465","white teapot","15","assets/465_white_teapot.usdz"],["466","wooden stool","15","assets/466_wooden_stool.usdz"],["467","nested paper cup","15","assets/467_nested_paper_cup.usdz"],["468","nested paper cup","15","assets/468_nested_paper_cup.usdz"],["469","nested paper cup","15","assets/469_nested_paper_cup.usdz"],["470","nested paper cup","15","assets/470_nested_paper_cup.usdz"],["471","nested paper cup","15","assets/471_nested_paper_cup.usdz"],["472","nested paper cup","15","assets/472_nested_paper_cup.usdz"],["473","nested paper cup","15","assets/473_nested_paper_cup.usdz"],["474","nested paper cup","15","assets/474_nested_paper_cup.usdz"],["475","olive tin stack cup immediately below top","15","assets/475_olive_tin_stack_cup_immediately_below_top.usdz"],["476","olive tin stack top cup","15","assets/476_olive_tin_stack_top_cup.usdz"],["477","nested paper cup","15","assets/477_nested_paper_cup.usdz"],["478","nested paper cup","15","assets/478_nested_paper_cup.usdz"],["479","nested paper cup","15","assets/479_nested_paper_cup.usdz"],["480","nested paper cup","15","assets/480_nested_paper_cup.usdz"],["481","nested paper cup","15","assets/481_nested_paper_cup.usdz"],["482","nested paper cup","15","assets/482_nested_paper_cup.usdz"],["483","yellow box stack seventh inner cup","15","assets/483_yellow_box_stack_seventh_inner_cup.usdz"],["484","yellow box stack eighth inner cup","15","assets/484_yellow_box_stack_eighth_inner_cup.usdz"],["485","yellow box stack ninth inner cup","15","assets/485_yellow_box_stack_ninth_inner_cup.usdz"],["486","yellow box stack cup directly below top","15","assets/486_yellow_box_stack_cup_directly_below_top.usdz"],["487","innermost paper cup","15","assets/487_innermost_paper_cup.usdz"],["488","dark teacup back center","15","assets/488_dark_teacup_back_center.usdz"],["489","dark teacup front center","15","assets/489_dark_teacup_front_center.usdz"],["490","dark teacup front left","15","assets/490_dark_teacup_front_left.usdz"],["491","dark teacup front right","15","assets/491_dark_teacup_front_right.usdz"],["492","dark teacup back left","15","assets/492_dark_teacup_back_left.usdz"],["493","dark teacup back right","15","assets/493_dark_teacup_back_right.usdz"],["494","round back wooden armchair by basin","15","assets/494_round_back_wooden_armchair_by_basin.usdz"],["495","high back wooden armchair","15","assets/495_high_back_wooden_armchair.usdz"],["496","partial container beneath table","15","assets/496_partial_container_beneath_table.usdz"],["497","pale cup in bowl","15","assets/497_pale_cup_in_bowl.usdz"],["498","rear left pale cup in bowl","15","assets/498_rear_left_pale_cup_in_bowl.usdz"],["499","long leaf plant in tall green glazed pot","15","assets/499_long_leaf_plant_in_tall_green_glazed_pot.usdz"],["500","reddish brown animal tea figurine","15","assets/500_reddish_brown_animal_tea_figurine.usdz"],["501","rock shaped ornament","15","assets/501_rock_shaped_ornament.usdz"],["502","horizontal bar by basin","15","assets/502_horizontal_bar_by_basin.usdz"],["503","curved back armchair","15","assets/503_curved_back_armchair.usdz"],["504","patterned table runner","15","assets/504_patterned_table_runner.usdz"],["505","carved wooden tea table with end rails and curved feet","15","assets/505_carved_wooden_tea_table_with_end_rails_and_curved_feet.usdz"],["506","straight dark tea utensil with bright edge","15","assets/506_straight_dark_tea_utensil_with_bright_edge.usdz"],["507","black upholstered sofa with reddish wooden box arms","15","assets/507_black_upholstered_sofa_with_reddish_wooden_box_arms.usdz"],["508","card table","15","assets/508_card_table.usdz"],["509","gray high back chair with black seat and tubular metal arms","15","assets/509_gray_high_back_chair_with_black_seat_and_tubular_metal_arms.usdz"],["510","chair table","16","assets/510_chair_table.usdz"],["511","check far","16","assets/511_check_far.usdz"],["512","check near","16","assets/512_check_near.usdz"],["513","curved sofa","16","assets/513_curved_sofa.usdz"],["514","floral chair","16","assets/514_floral_chair.usdz"],["515","green far","16","assets/515_green_far.usdz"],["516","green near","16","assets/516_green_near.usdz"],["517","printed disc","16","assets/517_printed_disc.usdz"],["518","sofa table","16","assets/518_sofa_table.usdz"],["519","chair 4","16","assets/519_chair_4.usdz"],["520","chair 5","16","assets/520_chair_5.usdz"],["521","white disc","16","assets/521_white_disc.usdz"],["522","black box","16","assets/522_black_box.usdz"],["523","box white stack","16","assets/523_box_white_stack.usdz"],["524","chair round a","16","assets/524_chair_round_a.usdz"],["525","chair round b","16","assets/525_chair_round_b.usdz"],["526","chair square a","16","assets/526_chair_square_a.usdz"],["527","chair square b","16","assets/527_chair_square_b.usdz"],["528","dark seat item","16","assets/528_dark_seat_item.usdz"],["529","display frame","16","assets/529_display_frame.usdz"],["530","round end mark a","16","assets/530_round_end_mark_a.usdz"],["531","round end mark b","16","assets/531_round_end_mark_b.usdz"],["532","shared table","16","assets/532_shared_table.usdz"],["533","floor bin","17","assets/533_floor_bin.usdz"],["534","water dispenser","17","assets/534_water_dispenser.usdz"],["535","front loading washer 04","17","assets/535_front_loading_washer_04.usdz"],["536","front loading washer 03","17","assets/536_front_loading_washer_03.usdz"],["537","front loading washer 02 open","17","assets/537_front_loading_washer_02_open.usdz"],["538","front loading washer 01","17","assets/538_front_loading_washer_01.usdz"],["539","top loading washer 01","17","assets/539_top_loading_washer_01.usdz"],["540","bowl 1","18","assets/540_bowl_1.usdz"],["541","bowl 15","18","assets/541_bowl_15.usdz"],["542","bowl 17","18","assets/542_bowl_17.usdz"],["543","bowl 18","18","assets/543_bowl_18.usdz"],["544","bowl 2","18","assets/544_bowl_2.usdz"],["545","bowl 60","18","assets/545_bowl_60.usdz"],["546","center disc","18","assets/546_center_disc.usdz"],["547","dining chair","18","assets/547_dining_chair.usdz"],["548","dining chair","18","assets/548_dining_chair.usdz"],["549","dining chair","18","assets/549_dining_chair.usdz"],["550","dining chair","18","assets/550_dining_chair.usdz"],["551","dining chair","18","assets/551_dining_chair.usdz"],["552","dining chair","18","assets/552_dining_chair.usdz"],["553","dining chair","18","assets/553_dining_chair.usdz"],["554","dining chair","18","assets/554_dining_chair.usdz"],["555","dining chair","18","assets/555_dining_chair.usdz"],["556","dining chair","18","assets/556_dining_chair.usdz"],["557","glass 10 foot","18","assets/557_glass_10_foot.usdz"],["558","glass 10 low","18","assets/558_glass_10_low.usdz"],["559","glass 11 foot","18","assets/559_glass_11_foot.usdz"],["560","glass 11 low","18","assets/560_glass_11_low.usdz"],["561","glass 12 foot","18","assets/561_glass_12_foot.usdz"],["562","glass 12 low","18","assets/562_glass_12_low.usdz"],["563","glass 7 foot","18","assets/563_glass_7_foot.usdz"],["564","glass 7 low","18","assets/564_glass_7_low.usdz"],["565","glass 8 foot","18","assets/565_glass_8_foot.usdz"],["566","glass 8 low","18","assets/566_glass_8_low.usdz"],["567","glass 9 foot","18","assets/567_glass_9_foot.usdz"],["568","glass 9 low","18","assets/568_glass_9_low.usdz"],["569","plate 13","18","assets/569_plate_13.usdz"],["570","plate 14","18","assets/570_plate_14.usdz"],["571","plate 15","18","assets/571_plate_15.usdz"],["572","plate 16","18","assets/572_plate_16.usdz"],["573","plate 17","18","assets/573_plate_17.usdz"],["574","plate 18","18","assets/574_plate_18.usdz"],["575","rest 13","18","assets/575_rest_13.usdz"],["576","rest 14","18","assets/576_rest_14.usdz"],["577","rest 15","18","assets/577_rest_15.usdz"],["578","rest 16","18","assets/578_rest_16.usdz"],["579","rest 17","18","assets/579_rest_17.usdz"],["580","rest 18","18","assets/580_rest_18.usdz"],["581","small white vessel","18","assets/581_small_white_vessel.usdz"],["582","spoon 14","18","assets/582_spoon_14.usdz"],["583","spoon 16","18","assets/583_spoon_16.usdz"],["584","stick 13b","18","assets/584_stick_13b.usdz"],["585","stick 14a","18","assets/585_stick_14a.usdz"],["586","stick 14b","18","assets/586_stick_14b.usdz"],["587","stick 15a","18","assets/587_stick_15a.usdz"],["588","stick 15b","18","assets/588_stick_15b.usdz"],["589","stick 16a","18","assets/589_stick_16a.usdz"],["590","stick 16b","18","assets/590_stick_16b.usdz"],["591","stick 17b","18","assets/591_stick_17b.usdz"],["592","stick 18b","18","assets/592_stick_18b.usdz"],["593","table","18","assets/593_table.usdz"],["594","tissues","18","assets/594_tissues.usdz"],["595","tissues blue loop item","18","assets/595_tissues_blue_loop_item.usdz"],["596","tissues front flat insert","18","assets/596_tissues_front_flat_insert.usdz"],["597","tissues napkin stack","18","assets/597_tissues_napkin_stack.usdz"],["598","tissues rear flat insert","18","assets/598_tissues_rear_flat_insert.usdz"],["599","utensil 13 dark","18","assets/599_utensil_13_dark.usdz"],["600","utensil 13 gold","18","assets/600_utensil_13_gold.usdz"],["601","utensil 15","18","assets/601_utensil_15.usdz"],["602","utensil 17 dark","18","assets/602_utensil_17_dark.usdz"],["603","utensil 17 gold","18","assets/603_utensil_17_gold.usdz"],["604","utensil 18 dark","18","assets/604_utensil_18_dark.usdz"],["605","utensil 18 gold","18","assets/605_utensil_18_gold.usdz"],["606","rectangular dining table","18","assets/606_rectangular_dining_table.usdz"],["607","dining chair","18","assets/607_dining_chair.usdz"],["608","dining chair","18","assets/608_dining_chair.usdz"],["609","dining chair","18","assets/609_dining_chair.usdz"],["610","white round vessel","18","assets/610_white_round_vessel.usdz"],["611","bed","19","assets/611_bed.usdz"],["612","black cylinder","19","assets/612_black_cylinder.usdz"],["613","nightstand","19","assets/613_nightstand.usdz"],["614","pillow far","19","assets/614_pillow_far.usdz"],["615","pillow near","19","assets/615_pillow_near.usdz"],["616","remote","19","assets/616_remote.usdz"],["617","round item","19","assets/617_round_item.usdz"],["618","tissue box","19","assets/618_tissue_box.usdz"],["619","black bin liner","19","assets/619_black_bin_liner.usdz"],["620","framed floral art","19","assets/620_framed_floral_art.usdz"],["621","green waste bin","19","assets/621_green_waste_bin.usdz"],["622","wood low cabinet","19","assets/622_wood_low_cabinet.usdz"],["623","auditorium seat row 01 seat 01","20","assets/623_auditorium_seat_row_01_seat_01.usdz"],["624","auditorium seat row 01 seat 02","20","assets/624_auditorium_seat_row_01_seat_02.usdz"],["625","auditorium seat row 01 seat 03","20","assets/625_auditorium_seat_row_01_seat_03.usdz"],["626","auditorium seat row 01 seat 04","20","assets/626_auditorium_seat_row_01_seat_04.usdz"],["627","auditorium seat row 01 seat 05","20","assets/627_auditorium_seat_row_01_seat_05.usdz"],["628","auditorium seat row 01 seat 06","20","assets/628_auditorium_seat_row_01_seat_06.usdz"],["629","auditorium seat row 01 seat 07","20","assets/629_auditorium_seat_row_01_seat_07.usdz"],["630","auditorium seat row 01 seat 08","20","assets/630_auditorium_seat_row_01_seat_08.usdz"],["631","auditorium seat row 01 seat 09","20","assets/631_auditorium_seat_row_01_seat_09.usdz"],["632","auditorium seat row 01 seat 10","20","assets/632_auditorium_seat_row_01_seat_10.usdz"],["633","auditorium seat row 01 seat 11","20","assets/633_auditorium_seat_row_01_seat_11.usdz"],["634","auditorium seat row 01 seat 12","20","assets/634_auditorium_seat_row_01_seat_12.usdz"],["635","auditorium seat row 01 seat 13","20","assets/635_auditorium_seat_row_01_seat_13.usdz"],["636","auditorium seat row 02 seat 01","20","assets/636_auditorium_seat_row_02_seat_01.usdz"],["637","auditorium seat row 02 seat 02","20","assets/637_auditorium_seat_row_02_seat_02.usdz"],["638","auditorium seat row 02 seat 03","20","assets/638_auditorium_seat_row_02_seat_03.usdz"],["639","auditorium seat row 02 seat 04","20","assets/639_auditorium_seat_row_02_seat_04.usdz"],["640","auditorium seat row 02 seat 05","20","assets/640_auditorium_seat_row_02_seat_05.usdz"],["641","auditorium seat row 02 seat 06","20","assets/641_auditorium_seat_row_02_seat_06.usdz"],["642","auditorium seat row 02 seat 07","20","assets/642_auditorium_seat_row_02_seat_07.usdz"],["643","auditorium seat row 02 seat 08","20","assets/643_auditorium_seat_row_02_seat_08.usdz"],["644","auditorium seat row 02 seat 09","20","assets/644_auditorium_seat_row_02_seat_09.usdz"],["645","auditorium seat row 02 seat 10","20","assets/645_auditorium_seat_row_02_seat_10.usdz"],["646","auditorium seat row 02 seat 11","20","assets/646_auditorium_seat_row_02_seat_11.usdz"],["647","auditorium seat row 02 seat 12","20","assets/647_auditorium_seat_row_02_seat_12.usdz"],["648","auditorium seat row 02 seat 13","20","assets/648_auditorium_seat_row_02_seat_13.usdz"],["649","auditorium seat row 03 seat 01","20","assets/649_auditorium_seat_row_03_seat_01.usdz"],["650","auditorium seat row 03 seat 02","20","assets/650_auditorium_seat_row_03_seat_02.usdz"],["651","auditorium seat row 03 seat 03","20","assets/651_auditorium_seat_row_03_seat_03.usdz"],["652","auditorium seat row 03 seat 04","20","assets/652_auditorium_seat_row_03_seat_04.usdz"],["653","auditorium seat row 03 seat 05","20","assets/653_auditorium_seat_row_03_seat_05.usdz"],["654","auditorium seat row 03 seat 06","20","assets/654_auditorium_seat_row_03_seat_06.usdz"],["655","auditorium seat row 03 seat 07","20","assets/655_auditorium_seat_row_03_seat_07.usdz"],["656","auditorium seat row 03 seat 08","20","assets/656_auditorium_seat_row_03_seat_08.usdz"],["657","auditorium seat row 03 seat 09","20","assets/657_auditorium_seat_row_03_seat_09.usdz"],["658","auditorium seat row 03 seat 10","20","assets/658_auditorium_seat_row_03_seat_10.usdz"],["659","auditorium seat row 03 seat 11","20","assets/659_auditorium_seat_row_03_seat_11.usdz"],["660","auditorium seat row 03 seat 12","20","assets/660_auditorium_seat_row_03_seat_12.usdz"],["661","auditorium seat row 03 seat 13","20","assets/661_auditorium_seat_row_03_seat_13.usdz"],["662","auditorium seat row 04 seat 01","20","assets/662_auditorium_seat_row_04_seat_01.usdz"],["663","auditorium seat row 04 seat 02","20","assets/663_auditorium_seat_row_04_seat_02.usdz"],["664","auditorium seat row 04 seat 03","20","assets/664_auditorium_seat_row_04_seat_03.usdz"],["665","auditorium seat row 04 seat 04","20","assets/665_auditorium_seat_row_04_seat_04.usdz"],["666","auditorium seat row 04 seat 05","20","assets/666_auditorium_seat_row_04_seat_05.usdz"],["667","auditorium seat row 04 seat 06","20","assets/667_auditorium_seat_row_04_seat_06.usdz"],["668","auditorium seat row 04 seat 07","20","assets/668_auditorium_seat_row_04_seat_07.usdz"],["669","auditorium seat row 04 seat 08","20","assets/669_auditorium_seat_row_04_seat_08.usdz"],["670","auditorium seat row 04 seat 09","20","assets/670_auditorium_seat_row_04_seat_09.usdz"],["671","auditorium seat row 04 seat 10","20","assets/671_auditorium_seat_row_04_seat_10.usdz"],["672","auditorium seat row 04 seat 11","20","assets/672_auditorium_seat_row_04_seat_11.usdz"],["673","auditorium seat row 04 seat 12","20","assets/673_auditorium_seat_row_04_seat_12.usdz"],["674","auditorium seat row 05 seat 01","20","assets/674_auditorium_seat_row_05_seat_01.usdz"],["675","auditorium seat row 05 seat 02","20","assets/675_auditorium_seat_row_05_seat_02.usdz"],["676","auditorium seat row 05 seat 03","20","assets/676_auditorium_seat_row_05_seat_03.usdz"],["677","auditorium seat row 05 seat 04","20","assets/677_auditorium_seat_row_05_seat_04.usdz"],["678","auditorium seat row 05 seat 05","20","assets/678_auditorium_seat_row_05_seat_05.usdz"],["679","auditorium seat row 05 seat 06","20","assets/679_auditorium_seat_row_05_seat_06.usdz"],["680","auditorium seat row 05 seat 07","20","assets/680_auditorium_seat_row_05_seat_07.usdz"],["681","auditorium seat row 05 seat 08","20","assets/681_auditorium_seat_row_05_seat_08.usdz"],["682","auditorium seat row 05 seat 09","20","assets/682_auditorium_seat_row_05_seat_09.usdz"],["683","auditorium seat row 05 seat 10","20","assets/683_auditorium_seat_row_05_seat_10.usdz"],["684","auditorium seat row 06 seat 01","20","assets/684_auditorium_seat_row_06_seat_01.usdz"],["685","auditorium seat row 06 seat 02","20","assets/685_auditorium_seat_row_06_seat_02.usdz"],["686","auditorium seat row 06 seat 03","20","assets/686_auditorium_seat_row_06_seat_03.usdz"],["687","auditorium seat row 06 seat 04","20","assets/687_auditorium_seat_row_06_seat_04.usdz"],["688","auditorium seat row 06 seat 05","20","assets/688_auditorium_seat_row_06_seat_05.usdz"],["689","auditorium seat row 06 seat 06","20","assets/689_auditorium_seat_row_06_seat_06.usdz"],["690","auditorium seat row 06 seat 07","20","assets/690_auditorium_seat_row_06_seat_07.usdz"],["691","auditorium seat row 06 seat 08","20","assets/691_auditorium_seat_row_06_seat_08.usdz"],["692","auditorium seat row 06 seat 09","20","assets/692_auditorium_seat_row_06_seat_09.usdz"],["693","auditorium seat row 06 seat 10","20","assets/693_auditorium_seat_row_06_seat_10.usdz"],["694","auditorium seat row 07 seat 01","20","assets/694_auditorium_seat_row_07_seat_01.usdz"],["695","auditorium seat row 07 seat 02","20","assets/695_auditorium_seat_row_07_seat_02.usdz"],["696","auditorium seat row 07 seat 03","20","assets/696_auditorium_seat_row_07_seat_03.usdz"],["697","auditorium seat row 07 seat 04","20","assets/697_auditorium_seat_row_07_seat_04.usdz"],["698","auditorium seat row 07 seat 05","20","assets/698_auditorium_seat_row_07_seat_05.usdz"],["699","auditorium seat row 07 seat 06","20","assets/699_auditorium_seat_row_07_seat_06.usdz"],["700","auditorium seat row 07 seat 07","20","assets/700_auditorium_seat_row_07_seat_07.usdz"],["701","auditorium seat row 07 seat 08","20","assets/701_auditorium_seat_row_07_seat_08.usdz"],["702","auditorium seat row 07 seat 09","20","assets/702_auditorium_seat_row_07_seat_09.usdz"],["703","auditorium seat row 07 seat 10","20","assets/703_auditorium_seat_row_07_seat_10.usdz"],["704","auditorium seat row 08 seat 01","20","assets/704_auditorium_seat_row_08_seat_01.usdz"],["705","auditorium seat row 08 seat 02","20","assets/705_auditorium_seat_row_08_seat_02.usdz"],["706","auditorium seat row 08 seat 03","20","assets/706_auditorium_seat_row_08_seat_03.usdz"],["707","auditorium seat row 08 seat 04","20","assets/707_auditorium_seat_row_08_seat_04.usdz"],["708","auditorium seat row 08 seat 05","20","assets/708_auditorium_seat_row_08_seat_05.usdz"],["709","auditorium seat row 08 seat 06","20","assets/709_auditorium_seat_row_08_seat_06.usdz"],["710","auditorium seat row 08 seat 07","20","assets/710_auditorium_seat_row_08_seat_07.usdz"],["711","auditorium seat row 08 seat 08","20","assets/711_auditorium_seat_row_08_seat_08.usdz"],["712","auditorium seat row 08 seat 09","20","assets/712_auditorium_seat_row_08_seat_09.usdz"],["713","auditorium seat row 08 seat 10","20","assets/713_auditorium_seat_row_08_seat_10.usdz"],["714","auditorium seat row 09 seat 01","20","assets/714_auditorium_seat_row_09_seat_01.usdz"],["715","auditorium seat row 09 seat 02","20","assets/715_auditorium_seat_row_09_seat_02.usdz"],["716","auditorium seat row 09 seat 03","20","assets/716_auditorium_seat_row_09_seat_03.usdz"],["717","auditorium seat row 09 seat 04","20","assets/717_auditorium_seat_row_09_seat_04.usdz"],["718","auditorium seat row 09 seat 05","20","assets/718_auditorium_seat_row_09_seat_05.usdz"],["719","auditorium seat row 09 seat 06","20","assets/719_auditorium_seat_row_09_seat_06.usdz"],["720","auditorium seat row 09 seat 07","20","assets/720_auditorium_seat_row_09_seat_07.usdz"],["721","auditorium seat row 09 seat 08","20","assets/721_auditorium_seat_row_09_seat_08.usdz"],["722","auditorium seat row 09 seat 09","20","assets/722_auditorium_seat_row_09_seat_09.usdz"],["723","auditorium seat row 09 seat 10","20","assets/723_auditorium_seat_row_09_seat_10.usdz"],["724","auditorium seat row 09 seat 11","20","assets/724_auditorium_seat_row_09_seat_11.usdz"],["725","auditorium seat row 09 seat 12","20","assets/725_auditorium_seat_row_09_seat_12.usdz"],["726","desktop calculator","21","assets/726_desktop_calculator.usdz"],["727","square clear ashtray like dish","21","assets/727_square_clear_ashtray_like_dish.usdz"],["728","black pen shaped item","21","assets/728_black_pen_shaped_item.usdz"],["729","orange brown cigarette stub with dark tip","21","assets/729_orange_brown_cigarette_stub_with_dark_tip.usdz"],["730","orange brown cigarette stub","21","assets/730_orange_brown_cigarette_stub.usdz"],["731","black computer mouse","21","assets/731_black_computer_mouse.usdz"],["732","mouse pad","21","assets/732_mouse_pad.usdz"],["733","printed cardboard box","21","assets/733_printed_cardboard_box.usdz"],["734","gold rectangular clipboard","21","assets/734_gold_rectangular_clipboard.usdz"],["735","gourd shaped carving","21","assets/735_gourd_shaped_carving.usdz"],["736","pale green square notepad","21","assets/736_pale_green_square_notepad.usdz"],["737","tabletop qr code sign","21","assets/737_tabletop_qr_code_sign.usdz"],["738","computer keyboard","21","assets/738_computer_keyboard.usdz"],["739","handheld microphone","21","assets/739_handheld_microphone.usdz"],["740","handheld microphone","21","assets/740_handheld_microphone.usdz"],["741","monitor","21","assets/741_monitor.usdz"],["742","monitor","21","assets/742_monitor.usdz"],["743","mouse pad","21","assets/743_mouse_pad.usdz"],["744","folded pale blue and white item","21","assets/744_folded_pale_blue_and_white_item.usdz"],["745","desktop audio equipment","21","assets/745_desktop_audio_equipment.usdz"],["746","clear bottle with flowering stem","21","assets/746_clear_bottle_with_flowering_stem.usdz"],["747","upright gray and white box","21","assets/747_upright_gray_and_white_box.usdz"],["748","two level reception counter","21","assets/748_two_level_reception_counter.usdz"],["749","red armchair","21","assets/749_red_armchair.usdz"],["750","small rectangular tan box","21","assets/750_small_rectangular_tan_box.usdz"],["751","wastepaper bin","21","assets/751_wastepaper_bin.usdz"],["752","white remote like device","21","assets/752_white_remote_like_device.usdz"],["753","white sheet of paper","21","assets/753_white_sheet_of_paper.usdz"],["754","yellow shopping bag","21","assets/754_yellow_shopping_bag.usdz"],["755","upholstered booth bench","21","assets/755_upholstered_booth_bench.usdz"],["756","wastepaper bin with bag","21","assets/756_wastepaper_bin_with_bag.usdz"],["757","upholstered booth bench","21","assets/757_upholstered_booth_bench.usdz"],["758","upholstered booth bench","21","assets/758_upholstered_booth_bench.usdz"],["759","shallow square clear tray","21","assets/759_shallow_square_clear_tray.usdz"],["760","rectangular dining table","21","assets/760_rectangular_dining_table.usdz"],["761","lined waste bin","21","assets/761_lined_waste_bin.usdz"],["762","amber vessel with gold rim","22","assets/762_amber_vessel_with_gold_rim.usdz"],["763","small black desktop device","22","assets/763_small_black_desktop_device.usdz"],["764","black handled scissors","22","assets/764_black_handled_scissors.usdz"],["765","thin brown envelope","22","assets/765_thin_brown_envelope.usdz"],["766","blue topped cylindrical can","22","assets/766_blue_topped_cylindrical_can.usdz"],["767","blue topped cylindrical can","22","assets/767_blue_topped_cylindrical_can.usdz"],["768","blue topped cylindrical can","22","assets/768_blue_topped_cylindrical_can.usdz"],["769","clear green handle y shaped peeler","22","assets/769_clear_green_handle_y_shaped_peeler.usdz"],["770","wide mouth clear cylinder","22","assets/770_wide_mouth_clear_cylinder.usdz"],["771","desktop qr code sign","22","assets/771_desktop_qr_code_sign.usdz"],["772","long divider between desks","22","assets/772_long_divider_between_desks.usdz"],["773","clear drinking vessel","22","assets/773_clear_drinking_vessel.usdz"],["774","eyeglasses","22","assets/774_eyeglasses.usdz"],["775","decorative bouquet with ribbon","22","assets/775_decorative_bouquet_with_ribbon.usdz"],["776","three panel folding desk mirror","22","assets/776_three_panel_folding_desk_mirror.usdz"],["777","small green and white carton","22","assets/777_small_green_and_white_carton.usdz"],["778","roll inside box","22","assets/778_roll_inside_box.usdz"],["779","long white rounded strip","22","assets/779_long_white_rounded_strip.usdz"],["780","rectangular black panel in white frame","22","assets/780_rectangular_black_panel_in_white_frame.usdz"],["781","keyboard","22","assets/781_keyboard.usdz"],["782","key ring","22","assets/782_key_ring.usdz"],["783","thin white rectangle","22","assets/783_thin_white_rectangle.usdz"],["784","wastepaper basket","22","assets/784_wastepaper_basket.usdz"],["785","cantilever armchair","22","assets/785_cantilever_armchair.usdz"],["786","light wood desk with drawers and left cabinet","22","assets/786_light_wood_desk_with_drawers_and_left_cabinet.usdz"],["787","end screen on light desk","22","assets/787_end_screen_on_light_desk.usdz"],["788","monitor","22","assets/788_monitor.usdz"],["789","computer mouse","22","assets/789_computer_mouse.usdz"],["790","flat orange and white carton","22","assets/790_flat_orange_and_white_carton.usdz"],["791","small flat round vessel","22","assets/791_small_flat_round_vessel.usdz"],["792","folded white packet with green print","22","assets/792_folded_white_packet_with_green_print.usdz"],["793","small dark straight rod","22","assets/793_small_dark_straight_rod.usdz"],["794","desktop column blood pressure gauge","22","assets/794_desktop_column_blood_pressure_gauge.usdz"],["795","desktop multifunction printer","22","assets/795_desktop_multifunction_printer.usdz"],["796","plush rabbit ornament","22","assets/796_plush_rabbit_ornament.usdz"],["797","wastepaper basket","22","assets/797_wastepaper_basket.usdz"],["798","cantilever armchair","22","assets/798_cantilever_armchair.usdz"],["799","end screen on red desk","22","assets/799_end_screen_on_red_desk.usdz"],["800","round stool with casters","22","assets/800_round_stool_with_casters.usdz"],["801","white connector block","22","assets/801_white_connector_block.usdz"],["802","open storage box","22","assets/802_open_storage_box.usdz"],["803","crumpled white paper","22","assets/803_crumpled_white_paper.usdz"],["804","small yellow and white carton","22","assets/804_small_yellow_and_white_carton.usdz"],["805","yellow block in bag","22","assets/805_yellow_block_in_bag.usdz"],["806","yellow round ornament with top stem","22","assets/806_yellow_round_ornament_with_top_stem.usdz"],["807","desk with drawers","22","assets/807_desk_with_drawers.usdz"],["808","dark pen with silver tip","22","assets/808_dark_pen_with_silver_tip.usdz"],["809","blue mask shaped packet","22","assets/809_blue_mask_shaped_packet.usdz"],["810","horizontal black and silver pen","22","assets/810_horizontal_black_and_silver_pen.usdz"],["811","small pink strip","22","assets/811_small_pink_strip.usdz"],["812","rectangular black zip case with buckle and loop","23","assets/812_rectangular_black_zip_case_with_buckle_and_loop.usdz"],["813","curved back chair","23","assets/813_curved_back_chair.usdz"],["814","curved back chair","23","assets/814_curved_back_chair.usdz"],["815","curved back chair","23","assets/815_curved_back_chair.usdz"],["816","curved back chair","23","assets/816_curved_back_chair.usdz"],["817","round table","23","assets/817_round_table.usdz"],["818","chair cyan","24","assets/818_chair_cyan.usdz"],["819","chair orange a","24","assets/819_chair_orange_a.usdz"],["820","chair orange b","24","assets/820_chair_orange_b.usdz"],["821","chair orange c","24","assets/821_chair_orange_c.usdz"],["822","chair orange d","24","assets/822_chair_orange_d.usdz"],["823","chair pink","24","assets/823_chair_pink.usdz"],["824","dining table","24","assets/824_dining_table.usdz"],["825","metal cup","24","assets/825_metal_cup.usdz"],["826","serving disc","24","assets/826_serving_disc.usdz"],["827","slot box","24","assets/827_slot_box.usdz"],["828","chair 1","24","assets/828_chair_1.usdz"],["829","chair 2","24","assets/829_chair_2.usdz"],["830","chair 24","24","assets/830_chair_24.usdz"],["831","chair 25","24","assets/831_chair_25.usdz"],["832","side rack","24","assets/832_side_rack.usdz"],["833","square table","24","assets/833_square_table.usdz"],["834","card end chair","24","assets/834_card_end_chair.usdz"],["835","dining table","24","assets/835_dining_table.usdz"],["836","flower vase","24","assets/836_flower_vase.usdz"],["837","side a card chair","24","assets/837_side_a_card_chair.usdz"],["838","side a vase chair","24","assets/838_side_a_vase_chair.usdz"],["839","side b card chair","24","assets/839_side_b_card_chair.usdz"],["840","side b vase chair","24","assets/840_side_b_vase_chair.usdz"],["841","silver cup","24","assets/841_silver_cup.usdz"],["842","table box","24","assets/842_table_box.usdz"],["843","vase end chair","24","assets/843_vase_end_chair.usdz"],["844","white card","24","assets/844_white_card.usdz"],["845","side rack right","24","assets/845_side_rack_right.usdz"],["846","blue tin","25","assets/846_blue_tin.usdz"],["847","bottle underlay","25","assets/847_bottle_underlay.usdz"],["848","cabinet","25","assets/848_cabinet.usdz"],["849","calculator","25","assets/849_calculator.usdz"],["850","chair","25","assets/850_chair.usdz"],["851","cream front packet","25","assets/851_cream_front_packet.usdz"],["852","cream jar","25","assets/852_cream_jar.usdz"],["853","cup black upright tool","25","assets/853_cup_black_upright_tool.usdz"],["854","cup blue tool","25","assets/854_cup_blue_tool.usdz"],["855","cup green slanted tool","25","assets/855_cup_green_slanted_tool.usdz"],["856","cup long dark stem","25","assets/856_cup_long_dark_stem.usdz"],["857","folded paper","25","assets/857_folded_paper.usdz"],["858","gray tumbler","25","assets/858_gray_tumbler.usdz"],["859","gray tumbler content","25","assets/859_gray_tumbler_content.usdz"],["860","green rim holder","25","assets/860_green_rim_holder.usdz"],["861","middle holder","25","assets/861_middle_holder.usdz"],["862","middle yellow holder","25","assets/862_middle_yellow_holder.usdz"],["863","mottled item","25","assets/863_mottled_item.usdz"],["864","open box","25","assets/864_open_box.usdz"],["865","pink cushion","25","assets/865_pink_cushion.usdz"],["866","stool","25","assets/866_stool.usdz"],["867","tall vessel","25","assets/867_tall_vessel.usdz"],["868","top pen","25","assets/868_top_pen.usdz"],["869","top single loop","25","assets/869_top_single_loop.usdz"],["870","yellow black flat item","25","assets/870_yellow_black_flat_item.usdz"],["871","top overlap loop a","25","assets/871_top_overlap_loop_a.usdz"],["872","top overlap loop b","25","assets/872_top_overlap_loop_b.usdz"],["873","top tray","25","assets/873_top_tray.usdz"],["874","top tool cup","25","assets/874_top_tool_cup.usdz"]],"cross":["04_085_residential_interior","06_081_furnished_residential_interior","13_008_office_break_area","16_040_sofa_showroom","24_044_hair_salon"]},"bib":"@article{humanoidworld,\n  title={{Humanoid World}: A Comprehensive Benchmark for Humanoid Loco-Manipulation from Simulation to the Real World},\n  author={Kuangji Zuo and Jiaqi Bai and Zhuoyuan Yu and Wenqi Liang and Chuhao Zhou and Bofan Lyu and Hengyu Dai and Junpeng Zhang and Tong Li and Yiyan He and Zhiqin Zhang and Fengrui Huang and Wenrui Hu and Daoyuan Zhu and Yuhang Zhang and Yuman Gao and Jindou Jia and Jiahua Dong and Jianfei Yang},\n  journal={arXiv preprint arXiv:2612.11498},\n  year={2026}\n}","authors":"<p class=\"paper-authors\"><span><a href=\"https://kuangjizuo.com/\">Kuangji Zuo</a><sup>1,*</sup>,</span> <span><a href=\"https://b1ue-jay.github.io/homepage/\">Jiaqi Bai</a><sup>1,*</sup>,</span> <span><a href=\"https://zhuoyuanyu.com/\">Zhuoyuan Yu</a><sup>1,*</sup>,</span> <span><a href=\"https://mhug.disi.unitn.it/people/wenqi-liang/\">Wenqi Liang</a><sup>2</sup>,</span> <span><a href=\"https://chuhaozhou99.github.io/Chuhao-Zhou/\">Chuhao Zhou</a><sup>1</sup>,</span> <span><a href=\"https://blyu413.github.io/\">Bofan Lyu</a><sup>1</sup>,</span> <span>Hengyu Dai<sup>1</sup>,</span> <span>Junpeng Zhang<sup>1</sup>,</span> <span>Tong Li<sup>1</sup>,</span> <span>Yiyan He<sup>1</sup>,</span> <span>Zhiqin Zhang<sup>1</sup>,</span> <span>Fengrui Huang<sup>1</sup>,</span> <span>Wenrui Hu<sup>1</sup>,</span> <span>Daoyuan Zhu<sup>1</sup>,</span> <span><a href=\"https://yuhangzhang.com/\">Yuhang Zhang</a><sup>1</sup>,</span> <span><a href=\"https://si-lhouette.github.io/\">Yuman Gao</a><sup>3</sup>,</span> <span><a href=\"https://jiajindou.com/\">Jindou Jia</a><sup>1</sup>,</span> <span><a href=\"https://scholar.google.com/citations?user=xrXqa8AAAAAJ\">Jiahua Dong</a><sup>1,†</sup>,</span> <span><a href=\"https://marsyang.site/\">Jianfei Yang</a><sup>1,4,†</sup></span></p>\n"},pics={"marslab":"media/marslab.png","ntu":"media/ntu.svg","eaic":"media/eaic.png","sharpa":"media/sharpa.svg","humanoid-world":"media/humanoid-world.png","s2r_basket_sim":"media/s2r_basket_sim.jpg","s2r_basket_real":"media/s2r_basket_real.jpg","s2r_cabinet_sim":"media/s2r_cabinet_sim.jpg","s2r_cabinet_real":"media/s2r_cabinet_real.jpg","real0":"media/real0.jpg","real1":"media/real1.jpg","real2":"media/real2.jpg","real3":"media/real3.jpg","v_texture":"media/v_texture.jpg","s_bin":"media/s_bin.jpg","g_wider":"media/g_wider.jpg","i_arm":"media/i_arm.jpg","c_office":"media/c_office.jpg","fresh-produce-market-poster":"media/fresh-produce-market-poster.jpg","furniture-showroom-poster":"media/furniture-showroom-poster.jpg","industrial-equipment-room-poster":"media/industrial-equipment-room-poster.jpg","open-plan-office-poster":"media/open-plan-office-poster.jpg","public-laundry-room-poster":"media/public-laundry-room-poster.jpg","residential-interior-poster":"media/residential-interior-poster.jpg","asset-inventory":"media/asset-inventory.jpg","asset-overview":"media/asset-overview.jpg","g1":"media/g1.jpg","h2":"media/h2.jpg","film_poster":"media/film_poster.jpg","community-whatsapp":"media/community-whatsapp.jpg","community-wechat":"media/community-wechat.jpg","fridge-opening":"media/fridge-opening.jpg","pair-fridge-opening":"media/pair-fridge-opening.jpg","cabinet-closing":"media/cabinet-closing.jpg","pair-cabinet-closing":"media/pair-cabinet-closing.jpg","trolley-pushing":"media/trolley-pushing.jpg","pair-trolley-pushing":"media/pair-trolley-pushing.jpg","basket-transport":"media/basket-transport.jpg","pair-basket-transport":"media/pair-basket-transport.jpg","table-wiping":"media/table-wiping.jpg","pair-table-wiping":"media/pair-table-wiping.jpg","chair-positioning":"media/chair-positioning.jpg","pair-chair-positioning":"media/pair-chair-positioning.jpg","garment-collection":"media/garment-collection.jpg","pair-garment-collection":"media/pair-garment-collection.jpg","pair-drawer-closing":"media/pair-drawer-closing.jpg","pair-shelf-box-retrieval":"media/pair-shelf-box-retrieval.jpg","pair-cup-on-tray-placement":"media/pair-cup-on-tray-placement.jpg","pair-bread-into-microwave":"media/pair-bread-into-microwave.jpg","pair-cargo-loading":"media/pair-cargo-loading.jpg","pair-microwave-knob-turning":"media/pair-microwave-knob-turning.jpg","pair-umbrella-stand-insertion":"media/pair-umbrella-stand-insertion.jpg","pair-garment-unhanging":"media/pair-garment-unhanging.jpg","pair-pedal-bin-opening":"media/pair-pedal-bin-opening.jpg","pair-parcel-carrying-through-doorway":"media/pair-parcel-carrying-through-doorway.jpg","pedal-bin-disposal":"media/pedal-bin-disposal.jpg","pair-pedal-bin-disposal":"media/pair-pedal-bin-disposal.jpg","pair-cross-room-bottle-retrieval":"media/pair-cross-room-bottle-retrieval.jpg","pair-rice-ball-into-microwave":"media/pair-rice-ball-into-microwave.jpg","pair-two-cup-serving":"media/pair-two-cup-serving.jpg","bimanual-bottle-opening":"media/bimanual-bottle-opening.jpg","pair-bimanual-bottle-opening":"media/pair-bimanual-bottle-opening.jpg","bimanual-pouring":"media/bimanual-pouring.jpg","pair-bimanual-pouring":"media/pair-bimanual-pouring.jpg","pair-hammering":"media/pair-hammering.jpg","pair-light-bulb-installation":"media/pair-light-bulb-installation.jpg","pair-bottle-capping":"media/pair-bottle-capping.jpg","real-basket-transport":"media/real-basket-transport.jpg","real-cabinet-closing":"media/real-cabinet-closing.jpg","real-pedal-bin-disposal":"media/real-pedal-bin-disposal.jpg"}
// Small technical drawings in a shared 124 × 80 field. Coordinates are in drawing units.
function wikiPlate(id){
 const key=id.replace(/^real-/,'')
 const p=(d,c='')=>'<path class="'+c+'" d="'+d+'"/>'
 const dot=(x,y,r,c='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" class="'+c+'"/>'
 const face=d=>p(d,'face'),side=d=>p(d,'side'),top=d=>p(d,'top')
 const mint=d=>p(d,'mint'),sea=d=>p(d,'sea'),dash=d=>p(d,'dash')
 const move=(x,y,art,scale=1)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+art+'</g>'
 const grid=p('M6 51l54 24m-38-31 64 28M40 36l64 28M59 28l59 27M6 58l60-27M22 65l63-28M39 73l64-29M62 78l56-25','grid')
 const glint=(x,y,r=1)=>move(x,y,mint('M0-6Q.5-.5 5 0Q.5.5 0 6Q-.5.5-5 0Q-.5-.5 0-6Z'),r)
 const carton=top('M0 8 19 0 38 8 19 16Z')+face('M0 8v19l19 8V16Z')+side('M19 16v19l19-8V8Z')+mint('M8 5l19 8v7l4-2v-7L12 3Z')+p('M4 23l6 2m-6 1 4 1')
 const cup=face('M0 0l3 21q8 5 16 0l3-21')+mint('M0 0c0-5 22-5 22 0S0 5 0 0Z')+p('M22 4c12-5 7 11-2 11M5 7l1 10')
 const trolley=face('M30 47l36 15 31-13v-5L61 30 30 42Z')+side('M30 42l36 15 31-13v5L66 62 30 47Z')+p('M66 57v5M37 44 29 17q-1-4 3-6l18-7q4-2 5 3l7 22M34 32l24-10')+mint('M29 12l24-10 2 4-25 10Z')+[ [39,55],[63,65],[90,55] ].map(([x,y])=>dot(x,y,4,'side')+dot(x,y,1,'ink')).join('')
 const fridge=key==='fridge-opening'
 const cabinet=top('M32 15 55 5 88 16 64 27Z')+side('M64 27l24-11v40L64 68Z')+face('M32 15v42l32 11V27Z')+side('M36 21v30l24 8V29Z')+p('M37 36l22 7M47 25v14l-10 5')+
 (fridge?face('M32 43l32 11v14L32 57Z')+p('M51 53l8 3'):'')+
 mint(fridge?'M32 15 12 26v29l20-12Z':'M32 15 12 26v41l20-10Z')+sea('M17 32v12')+dash('M21 65Q36 78 51 69')+sea(fridge?'M21 72l-1-8 7 1':'M45 67l8 1-4 6')
 const clothes=p('M61 17v-2c0-4 6-3 5-8-1-6-11-5-11 2M61 16 28 32q-4 4 1 4h65q4 0 0-4Z')+face('M48 22q13 10 26 0l16 9-7 14-8-4 2 25q-16 6-34 0l2-25-8 4-6-14Z')+mint('M48 22l5-2q8 7 16 0l5 2q-13 17-26 0Z')+p('M45 41l1-8m29 8-1-8M44 62q17 5 32 0')+dash('M93 22q18 16 2 33')+sea('M94 48v8l8-1')
 const bottle=face('M10 0v9c0 5-8 5-8 13v31c0 6 28 6 28 0V22c0-8-8-8-8-13V0Z')+top('M10 0c0-4 12-4 12 0S10 4 10 0Z')+mint('M2 26q14 5 28 0v17q-14 5-28 0Z')+p('M7 20v3m0 9v8m4-34q5 2 10 0')
 const knob=key==='microwave-knob-turning'
 const oven=top('M20 23 45 13 104 20 80 31Z')+side('M80 31l24-11v32L80 64Z')+face('M20 23 80 31v33L20 56Z')+side('M25 29l37 5v22l-37-5Z')+p('M66 30v31M30 39l6-5m-5 10 10-9')+dot(73,40,4,'mint')+dot(73,52,3,'mint')+
 (knob?dash('M83 29c14 5 16 18 5 23')+sea('M90 46l-3 7 7-1'):mint(key==='bread-into-microwave'?'M32 49v-6c-5-7 9-10 13-4q4-2 7 3l-1 9Z':'M35 49q9-25 18 2Z')+sea('M11 31v10h9m-4-4 4 4-4 4'))
 const bin=face('M42 28l4 33c2 8 35 8 37 0l3-33')+side('M42 28c0-10 44-10 44 0s-44 10-44 0Z')+mint('M44 23C39 5 69-4 85 23Q66 19 44 23Z')+p('M50 39l2 19m25-19-1 19')+mint('M58 62h13l3 7H55Z')
 const robot=side('M48 39v7L30 51Q18 54 21 70l9 1 7-13 6 15h38l6-15 7 13 9-1q3-16-9-19l-18-5v-7Z')+
 face('M38 49l12-5q12 9 24 0l12 5-6 23H44Z')+p('M44 54l7 10h22l7-10M53 69h18M34 51q-6 1-6 13m62-13q6 1 6 13')+
 side('M45 28h-3v7l6 2m31-9h3v7l-6 2')+
 top('M45 27Q43 6 62 6t17 21l-4 13q-13 8-26 0Z')+
 p('M47 24q15-5 30 0l-2 12q-13 7-26 0Z','ink')+p('M51 27q8-3 17-2','shine')+dot(70,31,1.7,'lamp')+dot(62,57,2,'mint')+
 sea('M22 29V17h12m56 0h12v12M15 36h10m74 0h10')+dash('M30 39h10m44 0h10')
 const panels=face('M16 23l27-10 26 10-27 11Z')+side('M16 23v30l26 11V34Z')+face('M42 34v30l27-11V23Z')+p('M29 29v30m15-45v12L30 31M17 39l25 10 26-11')
 const scenes={
 'table-wiping':()=>side('M27 35v21l5 2V36m31 9v24l5-2V44m25-14v22l5-2V29M53 24v20l4-1V24')+
 side('M18 31v5l48 18 40-19v-5')+top('M18 31 58 13 106 30 66 49Z')+p('M66 49v5')+
 dash('M77 25c25 4 11 13-6 12S38 36 36 29')+
 mint('M39 28l14-7 19 6v6l-14 6-19-6Z')+sea('M39 28l19 6 14-7M58 34v5M30 20l11-5m-4 8 11-5')+glint(79,13)+glint(90,18,.6),
 'fridge-opening':()=>cabinet,'cabinet-closing':()=>cabinet,
 'trolley-pushing':()=>trolley+sea('M72 23h24m-6-6 6 6-6 6M16 37h7m-10 5h11'),
 'cargo-loading':()=>trolley+move(47,8,carton,1.12)+sea('M100 13v19m-5-5 5 5 5-5'),
 'basket-transport':()=>face('M25 29l7 28 33 11 28-14 7-27')+mint('M24 26 59 13l42 12v6L65 46 24 32Z')+top('M24 26 59 13l42 12-36 15Z')+p('M65 40v27M43 31Q43-4 58 9l19 10q6 3 6 14M34 39l3 13m6-10 2 13m7-10 1 13m6-11v14m14-14-1 12m10-16-2 12m10-15-3 11')+sea('M10 27h9M8 35h13m82-2h10m-13 8h10'),
 'chair-positioning':()=>p('M36 41v17m26-7v18m22-28v17M36 40l-2-23m24 17v16')+side('M31 24V9l29 10v16Z')+mint('M32 40l23-10 34 11-26 11Z')+face('M32 40v5l31 12 26-11v-5L63 52Z')+sea('M73 24h24m-6-6 6 6-6 6'),
 'garment-unhanging':()=>clothes,'garment-collection':()=>clothes,
 'drawer-closing':()=>top('M37 21 63 9 98 21 72 33Z')+side('M72 33l26-12v31L72 64Z')+face('M37 21v31l35 12V33Z')+p('M37 37l35 12M51 49l9 3')+side('M21 32l16-8 34 11-17 9Z')+mint('M21 32v14l33 12V44Z')+face('M54 44l17-9v14l-17 9Z')+sea('M34 44l8 3M15 61l10-6-6-2m6 2-2 6'),
 'shelf-box-retrieval':()=>p('M33 56V10l52 8v48m-52-51 52 8M33 43l52 8')+side('M33 43l52 8 14-7-52-8Z')+move(39,15,carton,.95)+dash('M73 38q33 1 27 22')+sea('M96 54l4 7 6-5'),
 'cup-on-tray-placement':()=>side('M17 50l49 18 40-17v-5L56 30 17 45Z')+top('M17 45l49 18 40-17L56 30Z')+move(45,19,cup,1.3)+sea('M89 14v17m-5-5 5 5 5-5'),
 'two-cup-serving':()=>move(26,24,cup,1.5)+move(71,31,cup,1.35)+dash('M24 20Q59-2 94 18')+sea('M86 19l9-1-4-7'),
 'bread-into-microwave':()=>oven,'rice-ball-into-microwave':()=>oven,'microwave-knob-turning':()=>oven,
 'light-switching':()=>side('M42 12l9-4 35 9v44l-9 5Z')+face('M42 12l35 9v45l-35-9Z')+mint('M50 23l19 5 2 24-22-5Z')+sea('M51 25l3 4 14 4M60 37v5m-32-9h10M21 25l11 2m59-2 8-5m-8 14h11m-11 9 8 4'),
 'umbrella-stand-insertion':()=>side('M39 36l4 27q17 8 34 0l4-27Z')+top('M39 36c0-9 42-9 42 0s-42 9-42 0Z')+mint('M58 42 48 16l10 3 7-4 5 5 9-4-13 26Z')+p('M64 17V9q0-10 9-5l1 4M58 19l4 21m8-20-6 20M49 46l1 13m21-12-1 13')+sea('M94 20v20m-6-6 6 6 6-6'),
 'pedal-bin-opening':()=>bin+sea('M33 43V23m-5 5 5-5 5 5m51 36h9V51'),
 'pedal-bin-disposal':()=>bin+face('M93 10v24c0 4 16 4 16 0V10Z')+mint('M93 10c0-4 16-4 16 0s-16 4-16 0ZM93 17q8 3 16 0v12q-8 3-16 0Z')+dash('M100 41Q98 54 88 42T72 31')+sea('M79 27l-8 4 7 4'),
 'parcel-carrying-through-doorway':()=>side('M44 58V14L81 5l6 4v47l-6 3V12L50 20v39Z')+move(25,30,carton,1.1)+sea('M71 37h32m-6-6 6 6-6 6'),
 'bimanual-pouring':()=>face('M78 36l4 28q11 6 20 0l3-28')+top('M78 36c0-5 27-5 27 0s-27 5-27 0Z')+mint('M80 50q10 4 23 0l-1 14q-9 6-20 0Z')+
 p('M36 16q-23-2-16 18l7 3')+face('M41 8l32 17-9 4-13 26q-7 4-26-13Z')+mint('M32 28h32L51 55q-7 4-26-13Z')+sea('M67 25q21-5 23 9v11m3-20 4-4m-1 7 6-1'),
 'cross-room-bottle-retrieval':()=>move(44,10,bottle)+dash('M39 58C4 44 29 25 39 27m45-4q30 5 5 29')+sea('M82 20l-5 4 6 3M88 45v8h8'),
 'bimanual-bottle-opening':()=>lid(true),'bottle-capping':()=>lid(false),
 'light-bulb-installation':()=>mint('M50 47C49 37 38 37 41 21c4-21 37-21 41 0 3 16-8 16-10 26Z')+side('M50 47h22l-2 14-8 5-9-5Z')+p('M51 53l20-2m-19 7 18-2M59 47l-4-18 6 6 6-6-4 18')+sea('M30 24H18m83 0H89M36 12l-7-6m58 6 7-6M34 35l-9 6m63-6 9 6'),
 'hammering':()=>side('M28 51l27-11 43 11v9L67 72 28 60Z')+top('M28 51l27-11 43 11-31 12Z')+p('M69 51V37m-4 0h8')+mint('M27 37l51-23 3 6-51 23Z')+face('M60 10l13-6 12 4 7 15-14 6-5-10-9-1Z')+sea('M48 22q-10-5-10-15M53 18l-6-9m42 24 8-4m-10 9h9'),
 'real':()=>robot,'home':()=>robot,
 'simulation':()=>panels+move(63,21,carton,1.03)+sea('M17 13V6h10m71 9h9v9M15 58v10h11m71 0h10V58'),
 'policy':()=>face('M13 27h21v23H13Z')+dot(23.5,38,6,'mint')+p('M34 39h12m31 0h17M51 17l21 22-21 22V17l21 22M51 39l21-22v44L51 39')+[17,39,61].map(y=>dot(51,y,4,'top')+dot(72,y,4,'mint')).join('')+dot(102,39,10,'top')+dot(102,39,4,'mint')+sea('M102 25v5m0 18v5'),
 'results':()=>face('M24 60V46h16v14ZM50 60V32h16v28Z')+mint('M76 60V17h16v43Z')+p('M15 60h88')+dash('M20 38Q48 14 71 13')+sea('M65 9l7 4-5 6'),
 'usage':()=>panels+dash('M77 45q39-13 10-29')+sea('M90 24l-4-9 9 1'),
 'assets':()=>top('M14 45 65 22l46 19-51 25Z')+face('M14 45V23L65 3v19Z')+side('M65 3l46 18v20L65 22Z')+p('M24 29l22-9v11l-22 9Z')+move(49,25,carton,.98),
 'training':()=>p('M19 11v50h87M31 14l17 17 15-12 22 19 16-29','grid')+dash('M22 18q21 30 43 32t38 2')+sea('M22 12l13 16 11-5 14 14 9-3 9 8 22 2')+dot(35,28,3,'top')+dot(60,37,3,'top')+dot(100,44,4,'mint'),
 'install':()=>move(32,21,carton,1.45)+sea('M59 5v22m-8-8 8 8 8-8'),
 'config':()=>[19,39,59].map((y,i)=>p('M27 '+y+'h70')+dot([50,80,60][i],y,7,i===1?'mint':'top')).join(''),
 'evaluation':()=>dot(61,42,26,'top')+p('M56 9V5h10v4m-5 0v7m18 6 6-6m-3-3 6 6M61 23v3m-19 16h3m16 16v3m16-19h3')+sea('M50 42l8 8 15-18'),
 'submission':()=>face('M39 11h31l15 15v39H39Z')+side('M70 11v15h15Z')+p('M48 28h11m-11 9h26m-26 9h16M48 55h15')+dot(83,53,14,'mint')+sea('M83 60V46m-6 6 6-6 6 6'),
 'issues':()=>dot(54,32,23,'top')+side('M70 49l5-5 21 18-7 7Z')+sea('M46 26q0-7 8-7c11 0 11 10 5 13l-5 4v3')+dot(54,46,1,'mint'),
 'randomization':()=>move(11,15,carton,.91)+move(64,5,carton,.76)+move(50,40,carton,.88)+dash('M25 50Q22 65 43 63m49-24q18 11 2 21'),
 'parallel':()=>move(15,2,carton,.91)+move(66,2,carton,.91)+move(15,39,carton,.91)+move(66,39,carton,.91),
 'community':()=>p('M62 16 28 51h68Z')+[[62,16],[28,51],[96,51]].map(([x,y])=>move(x,y,dot(0,0,13,'top')+dot(0,-4,4,'mint')+mint('M-8 8q8-14 16 0q-8 8-16 0Z'))).join('')
 }
 function lid(open){
  return move(44,18,bottle,.9)+mint('M51 6q7-4 15 0v8q-8 3-15 0ZM51 6q7 4 15 0')+dash('M37 23Q7 9 44 8m32 1q29 3 9 15')+sea(open?'M37 4l7 4-7 4M86 17l-2 8 8 1':'M31 16l7 8-9 1M82 5l-7 4 7 5')
 }
 const art=scenes[key]||scenes.issues
 return '<svg class="plate" viewBox="0 0 124 80" aria-hidden="true" focusable="false">'+grid+art()+'</svg>'
}

function decorateWiki(id){
 const icons={
  date:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/><path class="signal" d="M8 14h2m4 0h2m-8 3h2"/>',
  Results:'<path d="M3 20h18M5 17v-5h3v5m3 0V8h3v9"/><path class="signal" d="M17 17V4h3v13"/>',
  'Scoring':'<circle cx="11" cy="13" r="8.7"/><circle cx="11" cy="13" r="4.8"/><path class="signal" d="M11 13 22 2m-5 5V3l2-2v4h4l-2 2z"/>',
  'Detailed Instruction':'<path d="M7 5h9a3.5 3.5 0 0 1 0 7H8a3.5 3.5 0 0 0 0 7h8"/><circle class="signal" cx="5" cy="5" r="2"/><path class="signal" d="m15 16 4 3-4 3"/>',
  'Citation':'<path d="M10 6H4v7h4q0 4-4 5m6-12v7q0 5-5 7"/><path class="signal" d="M20 6h-6v7h4q0 4-4 5m6-12v7q0 5-5 7"/>'
 }
 const icon=name=>'<svg class="sign" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+icons[name]+'</svg>'
 // Official marks, in the order of the links: arXiv, our site, GitHub, Hugging Face, leaderboard.
 const mark=(box,body,name='')=>'<svg class="sign brand '+name+'" viewBox="'+box+'" aria-hidden="true" focusable="false">'+body+'</svg>'
 const picture=src=>'<img class="sign brand" src="media/'+src+'" width="18" height="18" alt="">'
 const brands=[
  mark('73 -1 113 113','<path class="ax-r" d="M127.98,55.61l-32.74,38.85c-1.29,1.37-2.08,3.78-1.36,5.5.75,1.8,2.46,2.91,4.4,2.91,1.09,0,1.99-.38,3.16-1.56l40.19-42.71c1.6-1.69,1.62-4.33.04-6.04l-13.68,3.05Z"/><path class="ax-g" d="M127.98,55.61l31.19-38.27c1.49-1.99,2.2-3.03,1.49-4.72-.74-1.77-2.59-3.16-4.48-3.16h0c-1.06,0-1.72.09-3.01,1.11l-38.63,41.76c-1.72,1.84-1.71,4.7.02,6.53l47.79,51.07c1.02,1.05,2.05,1.19,3.14,1.19,1.93,0,3.19-1.14,4.03-2.82.72-1.73-.08-3.44-1.4-5.23l-40.12-47.46"/><path class="ax-r" d="M141.67,52.56L95,2.13S93.29.04,91.48,0s-3.6,1.02-4.34,2.79c-.7,1.69-.2,2.88,1.35,5.1l40.09,48.42"/>'),
  picture('favicon.png'),
  mark('0 0 24 24','<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>','github'),
  picture('huggingface.svg'),
  mark('0 0 24 24','<path d="M7.2 3.8h9.6v6.4a4.8 4.8 0 0 1-9.6 0zM7.2 5.8H3.9v1.4a3.6 3.6 0 0 0 3.5 3.6M16.8 5.8h3.3v1.4a3.6 3.6 0 0 1-3.5 3.6M12 15v4.6M8.2 20.2h7.6"/>','cup')
 ]
 const hero=$('.title')
 if(id!=='home')hero.insertAdjacentHTML('beforeend',wikiPlate(id))
 const task=tasks.some(t=>t.id===id.replace(/^real-/,''))
 if(id==='home')all('.resources > *').forEach((e,i)=>e.insertAdjacentHTML('afterbegin',i?brands[i-1]:icon('date')))
 for(const e of all('article h2')){
  if(Object.hasOwn(icons,e.textContent))e.insertAdjacentHTML('afterbegin',icon(e.textContent))
  if(task&&e.nextElementSibling?.matches('ol')){
    e.nextElementSibling.classList.add('sequence')
    e.nextElementSibling.setAttribute('role','list')
    for(const step of e.nextElementSibling.children)step.insertAdjacentHTML('afterbegin','<span class="step-marker" aria-hidden="true"></span>')
  }
 }
 if(task||id==='results')for(const cell of all('article .numeric tbody td:not(:first-child)')){
  const match=/^([0-9.]+)%$/.exec(cell.textContent.trim())
  if(!match||Number(match[1])>100)continue
  cell.insertAdjacentHTML('beforeend','<svg class="measure" viewBox="0 0 100 3" preserveAspectRatio="none" aria-hidden="true"><path d="M0 1.5H100"/><path d="M0 1.5H'+match[1]+'"/></svg>')
 }
}
const {tasks,board,bib,authors}=DATA
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const page={},groups=[],order=[],textIndex={}
const site="../index.html",paper="https://arxiv.org/abs/2612.11498",leader="../leaderboard.html"
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
// One HTML file per page. Links are relative, so the site works under any path and by double-click.
const file=id=>id==='home'?'index.html':id+'.html'
function wikiURL(target){
 const [id,section]=target.split('/')
 return file(id)+(section?'#heading-'+section:'')
}
const link=(s,t)=>'<a href="'+wikiURL(s)+'">'+t+'</a>',ext=(url,t)=>'<a href="'+url+'" target="_blank" rel="noopener">'+t+'</a>'
const cite=(n,t)=>ext("https://arxiv.org/pdf/2612.11498#page="+n,t)
const fig=(k,c)=>'<figure><img src="'+pics[k]+'" alt="'+esc(c)+'" tabindex="0"><figcaption>'+c+'</figcaption></figure>'
const h=t=>'<h2>'+t+'</h2>',p=t=>'<p>'+t+'</p>',note=t=>'<p class="notice">'+t+'</p>',code=t=>'<div class="code"><div class="codebar"><span>'+(t.startsWith('@article')?'BibTeX':t.startsWith('G1 ')?'Action layout':'Shell')+'</span><button>Copy</button></div><pre>'+esc(t)+'</pre></div>'
const table=(head,rows,num=false)=>'<div class="table"><table class="'+(num?'numeric':'')+'"><thead><tr>'+head.map(v=>'<th scope="col">'+v+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
const meta=(o,cl='meta')=>'<dl class="'+cl+'">'+Object.entries(o).filter(e=>e[1]).map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')+'</dl>'
const list=a=>'<ol>'+a.map(v=>'<li>'+v+'</li>').join('')+'</ol>'
function group(name){let g={name,children:[]};groups.push(g);return g.children}
function sub(g,name){let children=[];g.push({name,children});return children}
function add(g,id,title,body,label=title){let item={id,title,body,label,group:groups.at(-1).name};page[id]=item;order.push(id);g.push(item)}
const policy=id=>id==='psi0'?'Ψ₀':board.policies.find(x=>x.id===id).name
const idOf=t=>t.id.replaceAll('-','_'),st=t=>board.tasks.some(x=>x.id===idOf(t)),gen=t=>board.generalization.tasks.includes(idOf(t))
const find=id=>tasks.find(t=>idOf(t)===id),taskLink=id=>link(find(id).id,find(id).title)

const realIds=['basket_transport','chair_positioning','cabinet_closing','pedal_bin_disposal']
const cats={'foundational':'Foundational Interaction Tasks','long-horizon':'Long-Horizon Compositional Tasks','dexterous':'Dexterous Manipulation Tasks'}
const logos=['marslab','ntu','sharpa','eaic'].map((k,i)=>'<img src="'+pics[k]+'" alt="'+['MARS Lab','Nanyang Technological University','Sharpa','Singapore’s Embodied AI Centre'][i]+'">').join('')
const paths={
'Home':'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
'Usage':'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
'Common Issues':'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4.6 2.5c-1 .6-1.6.9-1.6 2.5m0 3h.01',
'Simulation Tasks':'m12 2 9 5v10l-9 5-9-5V7Zm-9 5 9 5 9-5m-9 5v10',
'Real Robot Tasks':'M12 3v4m-1-4h2M6 7h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM2 12v3m20-3v3M9 12v2m6-2v2',
'Community':'M13 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM2 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1m0-16a4 4 0 0 1 0 8m3 3q3 1 3 5',
'Leaderboard':'M4 20V10h4v10m2 0V4h4v16m2 0v-7h4v7M2 20h20'
}
const glyph=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
const main=group('Home')
add(main,'home','Humanoid World',()=>authors+
'<div class="notes"><span>* Equal contribution</span><span>† Corresponding authors</span></div><div class="affiliations"><span><sup>1</sup> MARS Lab, Nanyang Technological University</span> <span><sup>2</sup> University of Trento</span> <span><sup>3</sup> Sharpa</span> <span><sup>4</sup> Singapore’s Embodied AI Centre</span></div><div class="logos">'+logos+'</div>'+
'<div class="resources"><time datetime="2026-12-07">December 7, 2026</time>'+ext(paper,'arXiv')+ext(site,'Project page')+githubLink+hubLink+ext(leader,'Leaderboard')+'</div>'+
'<figure class="overview-film"><video controls playsinline preload="metadata" data-clip="promo" aria-label="Humanoid World overview film" poster="'+pics.film_poster+'"></video></figure>'+
'<section class="abstract" aria-label="Abstract">'+
p('Humanoid robots must coordinate locomotion, posture, and dexterous hand actions in everyday environments. Carrying a basket between tables or opening a refrigerator requires the robot to adapt to the room layout and the objects around it.')+
p('<strong>Humanoid World</strong> evaluates whole-body loco-manipulation and dexterous manipulation in simulation and on real robots. The '+link('assets','Kosmo Assets catalog')+' contains '+kosmo.rooms.length+' indoor environments and '+kosmo.items.length+' numbered 3D objects. Each environment includes a USD scene, Gaussian captures, and a mesh.')+
p('The '+link('simulation','simulation suite')+' includes '+tasks.length+' tasks for Unitree G1 and H2. The benchmark evaluates how well policies generalize to changes within a scene, transfer to new environments, and perform on a real robot.')+
p('Representative imitation-learning policies, vision-language-action models, and world action models struggle with long-horizon execution and dexterous manipulation and achieve limited success in unseen scenes. On the real Unitree G1, policies trained only in simulation can complete three foundational tasks. Pedal-Bin Disposal tests how fine-tuning on ten real demonstrations affects transfer to the robot.')+'</section>'+
h('Citation')+code(bib))
const usage=group('Usage')
const subhead=t=>'<h3>'+t+'</h3>'
const bullets=items=>'<ul>'+items.map(item=>'<li>'+item+'</li>').join('')+'</ul>'
const directory=(column,rows)=>'<div class="directory">'+table(['Page',column],rows.map(([id,summary])=>[link(id,page[id].label),summary]))+'</div>'
add(usage,'usage','Usage',()=>
p('For a first evaluation, use the pretrained Action Chunking Transformer (ACT) to close a cabinet door with a simulated Unitree G1. You need the simulator, the kitchen scene and the model checkpoint. You can skip training and the demonstration dataset.')+
p('A <strong>case</strong> specifies a starting state and random seeds. A <strong>trial</strong> is one attempt to solve that case. For example, the robot may start farther from the door in one case than in another. The standard score is the percentage of the 50 cases the robot completes successfully.')+
h('Recommended path')+list([
 'Follow steps 1–6 in '+link('install','Install & Download')+' to install the simulator and ACT, prepare the cabinet and download the checkpoint.',
 'Open '+link('evaluation','Quick Evaluation')+' to register the checkpoint and run the 50 standard cases. To shorten the run time, use '+link('parallel','Parallel Environments')+'.',
 'Check the '+link('evaluation/5','trial results')+' and calculate the success rate. See '+link('submission','Reporting Results')+' for an example.',
 'To test the same policy under different conditions, follow '+link('randomization','Generalization Evaluation')+'. Browse '+link('simulation','Simulation Tasks')+' for other goals or '+link('real','Real Robot Tasks')+' for hardware results.',
 'To train ACT or connect your own model, see '+link('policy','Policy Interface & Training')+'. Use '+link('config','Configurations')+' to change the scene, cameras or test cases.'
])+
h('Leaderboard')+
p('The '+ext(leader,'Humanoid World leaderboard')+' shows how six policies perform on the benchmark. See '+link('submission','Reporting Results')+' for the evaluation settings and trial counts to include with your results.')+
h('Pages')+directory('Purpose',[
 ['install','Install the simulator, download a scene, and check the runtime and model files.'],
 ['assets','Explore Kosmo environments, look up objects by name or ID, and download a room with its models.'],
 ['policy','Connect your policy to the simulator or train ACT on a new dataset.'],
 ['evaluation','Run the standard evaluation, check the results and test generalization.'],
 ['config','Change the scene, camera settings, or number of workers.'],
 ['submission','Report success rates and task progress for each evaluation setting.']
]),'Overview')

const datasetDownload='export A7_REPO=humanoid-benchmark/a7-cabinet-close-expert-v4\nexport DATASET="$PWD/datasets/a7-v4"\nexport BASELINE_PYTHON="$PWD/.venv_baselines/bin/python"\nA7_REV=$(.venv_sim/bin/python -c \'from huggingface_hub import HfApi; print(next(c.commit_id for c in HfApi().list_repo_commits("humanoid-benchmark/a7-cabinet-close-expert-v4", repo_type="dataset") if c.commit_id.startswith("d3ec8057")))\') &&\nhf download "$A7_REPO" --repo-type dataset --revision "$A7_REV" --local-dir "$DATASET" &&\nexport DATASET_ID="$A7_REPO@$A7_REV"'
function environments(){
 return subhead('Python environments')+
 p('The '+link('install/5','installer')+' sets up separate environments for the simulator and the G1 controller. You’ll '+link('install/6','install ACT')+' in its own environment. Use the interpreter shown in each command.')+
 table(['Environment','Directory','Dependencies'],[
 ['Simulator',mono('.venv_sim'),source('infra/newton/requirements_sim_env.txt','Simulator requirements')],
 ['G1 controller',mono('whole_body_controller/.venv_newton312'),source('install.sh','Controller setup')],
 ['ACT training and inference',mono('.venv_baselines'),source('evaluation/baselines/requirements.txt','ACT requirements')]
 ])+
 subhead('GPU and host memory')+
 p('The '+source('evaluation/README.md','evaluation guide')+' estimates the memory required by each simulation worker. Allow additional GPU memory for each policy server. For example, a GR00T server uses about 7 GB.')+
 table(['Workload','GPU memory','Host memory'],[['Pedal-Bin Disposal','~6 GB per worker','~12 GB per worker'],['Garment Collection','~10.5 GB per worker','~25 GB per worker']])
}
function downloadMap(){
 return subhead('Kosmo environments')+
 p('Browse '+kosmo.rooms.length+' environments and '+kosmo.items.length+' numbered models in '+assetLink()+'. The '+kFile('assets/index.csv','asset index')+' lists the objects in each room.')+
 refs(link('assets/1','All environments'),link('assets/2','Find an object'),link('assets/3','Download a scene'))+
 p('Fridge Opening and Cabinet Closing use the following five environments for cross-scene evaluation. Select a name to open the corresponding folder.')+kCross()+

 p('Run the '+link('assets/5','room builder')+' to prepare these environments for evaluation. Standard Cabinet Closing trials use the kitchen installed in step 3.')+
 subhead('Prepare the cabinet')
}
function downloadChoice(){
 return table(['Task','Files to download'],[
 [link('evaluation','Cabinet Closing'),kFolder('deliveries/g1','G1 runtime')+', '+kFolder('assets/bundles/user/eai_room_fridge_001','kitchen')+', '+kFolder('assets/articulated/project/lower_cabinets_left_3','cabinet')+', '+dataset('a3-fridge-open-expert-v4','initial state for the kitchen')+', and '+weights(pin('act'),'ACT checkpoint')+' (step 4,000, 320.9 MiB). The repository includes the reference state.'],
 [link('evaluation/11','Fridge Opening'),kFolder('deliveries/g1','G1 runtime')+', '+kFolder('assets/bundles/user/eai_room_fridge_001','kitchen')+', '+kFolder('assets/bundles/user/eai_panasonic_refrigerator_001','refrigerator')+', '+dataset('a3-fridge-open-expert-v4','initial states')+', and '+weights(pin('act','A3'),'ACT checkpoint')+'. Compile the test cases before running the evaluation.'],
 [link('assets/5','Cross-scene evaluation'),'Five rooms from '+kFolder('environments','Kosmo Assets')+'. The '+source('configs/scenes/eval_e_rooms_kosmo.json','room configuration')+' specifies the files and checksums.'],
 [link('policy/8','ACT training'),dataset('a7-cabinet-close-expert-v4','Cabinet Closing episodes')+' (revision '+mono('d3ec8057')+') and the '+link('install/6','ACT environment')+'.'],
 [link('basket-transport','Basket Transport'),kFolder('deliveries/a20-evaluation/v1','Basket and starting states')+', the '+kFolder('assets/bundles/user/eai_room_fridge_001','kitchen')+', and the ACT or FM-DiT checkpoint.'],
 [link('microwave-knob-turning','Microwave Knob Turning'),kRoomLink(kRoom(3))+' and the '+kFolder('assets/bundles/user/ikea_tillreda_microwave_001','microwave package')+'. See the '+link('microwave-knob-turning','evaluation instructions')+' for the required file format.'],
 [link('assets/6','H2 bottle opening and pouring'),kFolder('deliveries/h2_sharpa','Ceramic Studio and H2 models')+', plus the '+dataset('h2-eval-support','evaluation tools and policy inputs')+'.']
 ])
}
function trainingDownloads(){
 return p('Download the dataset for the task you want to train on. The G1 examples use ACT. The H2 examples use the head and chest cameras and Sharpa Wave hands.')+
 table(['Task','Dataset','Revision','Use'],[
 ['Fridge Opening',dataset('a3-fridge-open-expert-v4'),'fe89f5b3','Training and evaluation, including the initial state for both kitchen tasks'],
 ['Cabinet Closing',dataset('a7-cabinet-close-expert-v4'),'d3ec8057','Training only'],
 [link('microwave-knob-turning','Microwave Knob Turning'),dataset('a8-microwave-knob-trim-expert-v1'),'v1','120 trimmed episodes'],
 ['Bimanual Bottle Opening',dataset('a17-unscrew-bottle'),'f7105314','Training episodes for H2'],
 ['Bimanual Pouring',dataset('a18-pour-water'),'73fd5225','Training episodes for H2']
 ])+
 p('Download the dataset version specified in the '+protocol('act','A7','ACT training configuration for Cabinet Closing')+'. After the download, '+link('policy/9','check the dataset')+'.')+
 code(datasetDownload)+
 subhead('Directory layout')+pycode('datasets/a7-v4/\n  meta/info.json            # frame rate, schema and path templates\n  meta/episodes.jsonl       # episode indices and lengths\n  data/                     # per-episode Parquet files\n  videos/                   # ego_view and chest streams','Directory')+
 p('The file '+mono('meta/info.json')+' lists the paths to the episodes and videos. Save the dataset version with your training results. To evaluate H2 without training, use the '+link('assets/6','H2 evaluation package')+'.')
}

const rel=DATA.release
const gh="https://github.com/zuo-kuangji/Humanoid_benchmark",hf="https://huggingface.co/",org="humanoid-benchmark/"
const mono=s=>'<code>'+esc(s)+'</code>'
const source=(path,label=path)=>ext(gh+'/blob/main/'+path,label)
const githubLink=ext(gh,'GitHub')
const hubLink=ext(hf+org.slice(0,-1),'Hugging Face')
const dataset=(id,label=id)=>ext(hf+'datasets/'+org+id,label)
const assetRepo=org+'kosmo_assets'
const assetLink=(label='Kosmo Assets')=>ext(hf+'datasets/'+assetRepo+'/tree/main',label)
const modelNames={'act':'ACT','fm-dit':'FM-DiT','flash':'FLASH','groot':'GR00T N1.7','psi0':'Ψ₀','fastwam':'Fast-WAM','ode':'ODE-MLP'}
const repoLink=k=>ext(hf+org+k,modelNames[k])
const pin=(key,task='A7')=>rel.pins.find(x=>x.key===key&&x.task===task)
const weights=(r,label)=>ext(hf+org+r.key+'/tree/'+r.rev+'/'+r.path,label)
const protocol=(key,task,label)=>{const r=pin(key,task);return ext(hf+org+key+'/blob/'+r.rev+'/'+r.path+'/protocol.json',label)}
const refs=(...links)=>'<p class="evidence">'+links.join(' &nbsp;·&nbsp; ')+'</p>'
const pycode=(s,lang='Python')=>code(s).replace('<span>Shell</span>','<span>'+lang+'</span>')
const archiveCheck='hf download humanoid-benchmark/a3-fridge-open-expert-v4 sim/start/episode_000000/initial_scene.tar.gz --repo-type dataset --revision fe89f5b3f2bfbdd59a6101181b87c63eb597506d --dry-run'
const envSetup='uv venv .venv_baselines --python 3.12\nuv pip install --python .venv_baselines/bin/python -r evaluation/baselines/requirements.txt --extra-index-url https://download.pytorch.org/whl/cu128 --index-strategy unsafe-best-match\nexport BASELINE_PYTHON="$PWD/.venv_baselines/bin/python"\n"$BASELINE_PYTHON" -c "import torch, torchvision; print(torch.__version__, torchvision.__version__, torch.cuda.is_available())"'
const dirs='export MODELS="$PWD/cache/models"\nexport INPUTS="$PWD/cache/inputs"\nexport RESULTS="$PWD/runs"\nmkdir -p "$MODELS" "$INPUTS" "$RESULTS"'
const a7asset='.venv_sim/bin/python -m evaluation.task_suites.prepare --task A7 &&\n.venv_sim/bin/python -m evaluation.task_suites.a7.door_geometry'
const prepareA7='.venv_sim/bin/python -m evaluation.task_suites.prepare --task A7 --skip-assets --models "$MODELS" --family act'
const simpath='export PYTHONPATH="$PWD:$PWD/src:$PWD/evaluation:$PWD/whole_body_controller:$PWD/whole_body_controller/external_dependencies/unitree_sdk2_python"'
add(usage,'install','Install & Download',()=>
p('Complete steps 1–6 to evaluate '+link('cabinet-closing','Cabinet Closing')+' with ACT on a simulated Unitree G1. Step 7 is for training. The same simulator also supports '+link('fridge-opening','Fridge Opening')+'. For Unitree H2, see '+link('assets/6','H2 and Sharpa Wave')+'.')+
refs(githubLink,hubLink,assetLink())+
p('If the simulator is already installed, '+link('install/7','download the assets for your task')+' and '+link('install/10','choose a checkpoint')+'.')+h('1. System requirements')+
table(['Component','Requirements'],[
 ['Operating system','Linux x86-64'],
 ['GPU','NVIDIA GPU with a driver that supports CUDA 12.8'],
 ['Python','3.12'],
 ['Command-line tools','Bash, Git, and '+mono('uv')]
])+
p('Check that the command-line tools are installed and that '+mono('nvidia-smi')+' lists your GPU.')+
code('uname -sm\npython3 --version\ngit --version\nuv --version\nnvidia-smi')+
environments()+h('2. Clone the repository')+
p('Clone the benchmark from '+githubLink+'. Browse the '+kFolder('environments','Kosmo environments')+' and '+kFolder('assets','object models')+' on Hugging Face.')+
code('GIT_LFS_SKIP_SMUDGE=1 git clone https://github.com/zuo-kuangji/Humanoid_benchmark.git\ncd Humanoid_benchmark')+
p('Keep this terminal open in the repository root. The commands below use that directory as the starting point for all file paths. Install the Hugging Face CLI if '+mono('hf')+' is not already available.')+
code('uv tool install huggingface_hub\nhf --version')+
p('If a download requires access, sign in with '+mono('hf auth login')+' using an account that can read the model or dataset. The commands in the next steps fetch the files for Cabinet Closing.')+
table(['Resource','Contents'],[
 [kFolder('deliveries/g1','G1 runtime')+' and '+kFolder('assets/bundles/user','simulation assets'),'Robot models, controller archives, and task-specific files.'],
 [dataset('a3-fridge-open-expert-v4','Fridge Opening dataset'),'Both kitchen tasks use the initial scene archive from episode 0. The installer retrieves it without downloading the full training dataset.'],
 [weights(pin('act'),'ACT checkpoint'),'Pretrained policy for Cabinet Closing.'],
 [dataset('a7-cabinet-close-expert-v4','Cabinet Closing dataset'),'Training episodes for Cabinet Closing. Skip this download for evaluation.'],
 [assetLink(),'The '+kFolder('environments','25 environments')+', '+kFile('assets/index.csv','874 indexed objects')+', and '+kFolder('deliveries','runtime packages')+'.']
])+

h('3. Install and verify the simulator')+
p('Download the '+kFolder('assets/bundles/user/eai_room_fridge_001','kitchen files')+' from Kosmo Assets. The installer checks them against the '+source('assets/distribution.json','manifest')+' and downloads any missing dependencies. The simulator uses Newton 1.5.1 and MuJoCo 3.11.0. The installer builds the rendering adapter from '+ext('https://github.com/isaac-sim/IsaacLab/tree/43b1d3d36ce4f669e2682bf16c5aba2f307dd4d7','Isaac Lab 43b1d3d3')+'.')+
code(`hf download humanoid-benchmark/kosmo_assets --repo-type dataset \\
  --include 'assets/bundles/user/eai_room_fridge_001/*' 'assets/bundles/user/eai_room_001/*' \\
  --local-dir "$PWD/kosmo_assets"
bash install.sh --scene eai_room_fridge_001 --reuse-from "$PWD/kosmo_assets"`)+
p('Verify the scene files and both runtime environments, then run the scene diagnostics.')+
code('bash install.sh --scene eai_room_fridge_001 --check\nbash scripts/hb.sh doctor --scene eai_room_fridge_001')+
p('When '+mono('--check')+' succeeds, it prints '+mono('Selected scene assets and runtime environments are ready.')+' If a check fails, see '+link('installation-issues','Installation Issues')+'.')+
table(['Installer option','Behavior'],[
 [mono('--scene ID'),'Select a simulator configuration from '+source('assets/distribution.json','the installer manifest')+'. The default is '+mono('eai_room_fridge_001')+'.'],
 [mono('--all-scenes'),'Install all entries in the simulator manifest. For individual Kosmo environments, see '+link('assets/3','Download a scene')+'.'],
 [mono('--check'),'Verify the selected files and existing environments without downloading them.'],
 [mono('--reuse-from PATH'),'Set PATH to the root of an existing checkout to reuse files the installer has already verified.'],
 [mono('--offline'),'Use the files and environments already on disk. The installer stops if a required file is missing.']
])+
p('To resume an interrupted installation, rerun the original command with the same scene ID. The installer reuses verified files.')+
h('4. Install the ACT environment')+
p('Use '+mono('.venv_baselines')+' for both training and inference. The '+source('evaluation/baselines/requirements.txt','requirements file')+' specifies the CUDA 12.8 builds of PyTorch and torchvision. For the complete list of package versions used during training, see the '+source('evaluation/baselines/requirements.lock.txt','training environment lockfile')+'.')+
code(envSetup)+
p('The last command should print '+mono('2.9.0+cu128 0.24.0+cu128 True')+'. The first two values are the PyTorch and torchvision versions. '+mono('True')+' means PyTorch can access the GPU. Keep '+mono('BASELINE_PYTHON')+' set for '+link('evaluation/3','checkpoint registration')+'.')+
h('5. Download task assets')+p('For Cabinet Closing, keep the kitchen from step 3 and go directly to '+link('install/9','Prepare the cabinet')+'. The table also lists files for other tasks and cross-scene tests.')+downloadChoice()+downloadMap()+p('Create directories for checkpoints, evaluation inputs, and results. The examples in '+link('evaluation','Quick Evaluation')+' use these paths.')+code(dirs)+
p('Prepare the cabinet fixtures before generating the door variants. The '+source('evaluation/task_suites/prepare.py','preparation script')+' downloads missing files and checks them against the '+source('evaluation/task_suites/training_asset_hashes.json','asset checksums')+'. The '+source('evaluation/task_suites/a7/door_geometry.py','geometry script')+' uses the '+kFile('assets/articulated/project/lower_cabinets_left_3/b10_right_hinge_100deg.usda','100° right-hinged cabinet')+' as its reference.')+code(a7asset)+
p('Cabinet Closing starts from '+mono('evaluation/task_suites/reference/a7')+'. Both tasks load the kitchen layout from '+mono('sim/start/episode_000000/initial_scene.tar.gz')+' in the '+dataset('a3-fridge-open-expert-v4','Fridge Opening dataset')+'. Only Fridge Opening requires '+link('assets/4','compiled test cases')+'.')+
h('6. Download a checkpoint')+p('The '+weights(pin('act'),'ACT checkpoint for Cabinet Closing')+' is hosted on Hugging Face. Run this command after preparing the cabinet in step 5.')+code('export MODELS="$PWD/cache/models"\n'+prepareA7)+
p('The command skips the assets verified in step 5 and downloads the policy weights. Check for '+mono('model.pt')+', '+mono('config.json')+', and '+mono('protocol.json')+' in the following directory.')+pycode('$MODELS/act/'+pin('act').rev+'/'+pin('act').path,'Directory')+
p('You now have everything you need for Cabinet Closing. Continue to '+link('evaluation','Quick Evaluation')+' to run ACT. If you want to train a new policy, go to '+link('install/11','Download training data')+'.')+
table(['Model','Family','Fridge Opening','Cabinet Closing','Step','Cabinet Closing (MiB)'],rel.pins.filter(v=>v.task==='A7').map(v=>{const a=pin(v.key,'A3');return [repoLink(v.key),mono(v.key),weights(a,a.count+' files'),weights(v,v.count+' files'),Number(v.path.split('-').pop()).toLocaleString('en-US'),v.size.toLocaleString('en-US')]}))+
p('Repeat '+mono('--family')+' to download more than one model, for example '+mono('--family act --family groot')+'. Check the '+source('evaluation/task_suites/checkpoints_20261128.json','checkpoint manifest')+' for supported models. Download '+repoLink('fastwam')+' separately.')+
p('The '+protocol('fm-dit','A7','FM-DiT checkpoint for Cabinet Closing')+' was saved after 30,000 steps. The training schedule in '+cite(21,'Table 12')+' runs for 60,000 steps. Include the checkpoint step when reporting your results.')+
h('7. Download training data (optional)')+trainingDownloads()+
refs(link('policy/8','Training data'),link('evaluation','Quick Evaluation'),link('installation-issues','Installation Issues')))
const kosmo=DATA.kosmo
const kFolder=(path,label)=>ext(hf+'datasets/'+assetRepo+'/tree/main/'+path,esc(label))
const kFile=(path,label)=>ext(hf+'datasets/'+assetRepo+'/blob/main/'+path,esc(label))
const kRoom=n=>kosmo.rooms[Number(n)-1]
const kRoomLink=r=>kFolder('environments/'+r.folder,r.no+' · '+r.name)
const kCross=()=>table(['Environment','Directory'],kosmo.cross.map(folder=>{
 const r=kosmo.rooms.find(item=>item.folder===folder)
 return [kRoomLink(r),mono(r.folder)]
}))
function kosmoIndex(){
 const content=table(['Environment','Source ID','Assets','Asset IDs'],kosmo.rooms.map(r=>[
   kRoomLink(r),mono(r.source),String(r.count),r.first+'–'+r.last]))
 return '<div class="kosmo-index">'+content+'</div>'
}
function matchingAssets(room,query){
 const words=query.trim().toLowerCase().split(/\s+/)
 return kosmo.items.filter(([id,name,no,path])=>{
  if(room&&room!==no)return false
  const r=kRoom(no),key=[id,name,no,r.name,r.source,path].join(' ').toLowerCase()
  return words.every(x=>key.includes(x))
 })
}
function assetRows(items){
 return items.map(([id,name,no,path])=>'<tr><td>'+mono(id)+'</td><td>'+kFile(path,name)+'</td><td>'+kRoomLink(kRoom(no))+'</td></tr>').join('')
}
function modelIndex(){
 return '<div class="kosmo-browser"><div class="kosmo-controls"><input type="search" placeholder="Search by asset name or ID" aria-label="Search Kosmo assets" id="kosmo-query"><select id="kosmo-room" aria-label="Filter by environment"><option value="">All environments</option>'+kosmo.rooms.map(r=>'<option value="'+r.no+'">'+esc(r.no+' · '+r.name)+'</option>').join('')+'</select></div>'+
 '<div class="table"><table><thead><tr><th>ID</th><th>Asset (USDZ)</th><th>Environment</th></tr></thead><tbody id="kosmo-rows">'+assetRows(kosmo.items.slice(0,10))+'</tbody></table></div>'+
 '<div class="kosmo-pager"><span id="kosmo-count" role="status">1–10 of '+kosmo.items.length+' assets</span><button id="kosmo-prev" type="button" disabled>Previous</button><button id="kosmo-next" type="button">Next</button></div></div>'
}
function enableAssets(){
 const field=$('#kosmo-query'),room=$('#kosmo-room'),prev=$('#kosmo-prev'),next=$('#kosmo-next')
 let offset=0
 function update(start){
  const items=matchingAssets(room.value,field.value)
  offset=Math.max(0,start)
  const end=Math.min(offset+10,items.length)
  $('#kosmo-rows').innerHTML=items.length?assetRows(items.slice(offset,end)):'<tr><td colspan="3">No matching assets. Try a different name or environment.</td></tr>'
  $('#kosmo-count').textContent=items.length?(offset+1)+'–'+end+' of '+items.length+(items.length===1?' asset':' assets'):'0 assets'
  prev.disabled=!offset
  next.disabled=end>=items.length
 }
 field.oninput=room.onchange=()=>update(0)
 prev.onclick=()=>update(offset-10)
 next.onclick=()=>update(offset+10)
 const picker=$('#kosmo-download')
 picker.onchange=()=>{
  const r=kRoom(picker.value)
  $('#kosmo-example pre').textContent=roomCommand(r)
  $('#kosmo-location').textContent='kosmo_assets/environments/'+r.folder+'/scene.usdc'
 }
}
function roomCommand(r){
 return `from pathlib import Path
import csv
from huggingface_hub import hf_hub_download, snapshot_download

repo = "humanoid-benchmark/kosmo_assets"
folder = "${r.folder}"
root = Path("kosmo_assets")
index = hf_hub_download(repo, "assets/index.csv", repo_type="dataset", local_dir=root)
with open(index, encoding="utf-8-sig") as src:
    files = [row["file"] for row in csv.DictReader(src)
             if int(row["environment_number"]) == int(folder[:2])]
assert len(files) == ${r.count}
snapshot_download(repo, repo_type="dataset", local_dir=root,
                  allow_patterns=[f"environments/{folder}/*", *files])
scene = root / "environments" / folder / "scene.usdc"
assert scene.is_file() and all((root / name).is_file() for name in files)
print(scene, len(files), "assets")`
}
function assetManifest(){
 return p('Select an environment to generate a download script. Run it with '+mono('huggingface_hub')+' installed. The script downloads the room and only the numbered objects listed for that room in '+kFile('assets/index.csv','assets/index.csv')+'.')+
 '<label class="kosmo-select">Environment <select id="kosmo-download">'+kosmo.rooms.map(r=>'<option value="'+r.no+'"'+(r.no==='03'?' selected':'')+'>'+esc(r.no+' · '+r.name)+' ('+r.count+')</option>').join('')+'</select></label>'+
 '<div id="kosmo-example">'+pycode(roomCommand(kRoom(3)))+'</div>'+
 p('Open <code id="kosmo-location">kosmo_assets/environments/'+kRoom(3).folder+'/scene.usdc</code> in a USD viewer. Keep the '+mono('assets/')+' and '+mono('environments/')+' folders side by side so the stage can resolve its references.')+
 table(['File','Contents'],[
 ['scene.usdc','The assembled scene with physics and references to the numbered objects.'],
 ['background.usdz','The Gaussian background with the individual objects removed.'],
 ['gaussian.usdz','The original Gaussian capture of the full scene.'],
 ['mesh.usdz','The original mesh of the full scene.']])
}

function assetSteps(){
 return p('Fridge Opening and Cabinet Closing share the same '+source('configs/tasks/eai_kitchen_initial_scene.yaml','kitchen layout')+'. Each task has its own YAML file that sets the robot’s starting pose and specifies which objects to load.')+
 table(['Property','Fridge Opening','Cabinet Closing'],[
  ['Configuration',source('configs/tasks/a3.yaml','a3.yaml'),source('configs/tasks/a7.yaml','a7.yaml')],
  ['Task YAML field '+mono('scene_id'),mono('b4_fridge_open'),mono('b10_cabinet_close')],
  ['Initial state','Upper door closed','Right-hinged door open'],
  ['Input','Compiled case archives','Bundled reference state'],
  ['Success',link('fridge-opening','Handle contact, door angle above 50°, and no fall termination'),link('cabinet-closing','Final absolute door angle below 2°')]
 ])+
 p('For Cabinet Closing, '+link('install/9','set up the cabinet')+' before downloading the checkpoint. For Fridge Opening, the command below reads the initial state from the '+dataset('a3-fridge-open-expert-v4','Fridge Opening dataset')+' at revision '+mono('fe89f5b3')+', prepares the standard and generalization cases, and downloads the ACT checkpoint.')+
  code('export INPUTS="$PWD/cache/inputs"\nexport MODELS="$PWD/cache/models"\n.venv_sim/bin/python -m evaluation.task_suites.prepare --task A3 --inputs "$INPUTS/a3" --models "$MODELS" --family act')+
 p('Use '+mono('--inputs')+' to specify where to save the compiled cases. Pass the same directory to '+mono('--input')+' when you run the evaluation. If you change the scene configuration, compile the cases again in a new directory.')+
 h('Cross-scene assets')+p('To test Fridge Opening or Cabinet Closing in five unfamiliar rooms (category E), run the '+source('infra/assets/build_eval_kosmo_rooms.py','room builder')+' from the repository root. It downloads the five environments listed in the '+source('configs/scenes/eval_e_rooms_kosmo.json','scene configuration')+' from '+assetLink()+' at revision '+mono('dc5c9a37')+' and checks their file hashes.')+
 kCross()+
 code('export PYTHONPATH="$PWD:$PWD/src:$PWD/evaluation"\n.venv_sim/bin/python -B -m infra.assets.build_eval_kosmo_rooms')+
 refs(source('evaluation/task_suites/E_SCENE_TRANSFER.md','Room alignment and verification'),link('randomization','Generalization Evaluation'))+
 h('H2 and Sharpa Wave')+
 p('The '+kFolder('deliveries/h2_sharpa','H2 package')+' includes Ceramic Studio, robot models, and motions. The '+dataset('h2-eval-support','H2 evaluation package')+' provides the setup script, task inputs and action statistics. Follow the '+source('docs/a17_a18_evaluation.md','H2 setup instructions')+' for revision '+mono('a6476b8c')+' or later. After installing the simulator, run these commands from the repository root to set up FM-DiT and FLASH.')+
 code('export R="$PWD"\nexport S="$PWD/cache/h2-eval-support"\nexport O="$PWD/runs/h2-smoke"\nexport COMBOS=fmdit_a17,fmdit_a18,flash_a17,flash_a18\nhf download humanoid-benchmark/h2-eval-support --repo-type dataset --local-dir "$S" --include "repo/*" "tools/*" "deploy_examples/*" "hb_models_h2/a17_support/*" "hb_models_h2/imagewam_h2_pour/*" "hb_models_h2/stacks/baselines/*" "checkpoints/flash/*" "checkpoints/fm-dit/*"\ngit clone https://github.com/QinnyuLan/SONIC_unitree_h2 upstream/SONIC_unitree_h2\ngit -C upstream/SONIC_unitree_h2 checkout dc7656cd4d454ad878e23ff55f7335e3600dc213\n.venv_sim/bin/python "$S/tools/run_h2_eval.py" setup --repo "$R" --support "$S" --combos "$COMBOS"')+
 p('The setup script checks the environments and checkpoints, then registers the H2 policies. You can now '+link('evaluation/10','run a short H2 evaluation')+'.')
}
function adapterGuide(){
 return h('G1 policy inputs')+p('At each query, the G1 policy server passes the following dictionary to '+mono('get_action')+'. Image dimensions are given as height × width × channels. The adapter resizes and normalizes each image before passing it to the model.')+
 table(['Key','Shape and type','Description'],[
 ['images','2 × (480, 640, 3) uint8','RGB arrays under ego_view and chest, in that order.'],
 ['state','(44,) float32','Body joints [0:29] in radians, measured left hand [29:35], right hand [35:41] and projected gravity [41:44].'],
 ['past_actions','(40, 76) float32','For sonic_dfx6, 40 preceding rows ordered from oldest to newest. Row 39 corresponds to frame t − 1.'],
 ['history_valid','(40,) float32','A value of 1 marks a valid history row. At startup the reference row at frame −1 is valid.'],
 ['history_images','Two RGB arrays','Optional history input. The server uses the available rendered frame nearest t − 15.'],
 ['seed','Integer','The policy sampling seed is derived from the trial seed and the current frame.']
 ])+p('DFX6 hand openings range from 0 (closed) to 1 (open). The six channels represent the little, ring, middle and index fingers, followed by thumb bend and thumb rotation.')+
 subhead('Add a G1 policy')+p('For a supported model, '+link('evaluation/3','register the checkpoint')+' with its existing adapter. For a new model, start with the '+source('evaluation/policy/_template/model.py','G1 template')+'.')+
 code('cp -r evaluation/policy/_template evaluation/policy/MyPolicy')+
 p('Edit '+mono('evaluation/policy/MyPolicy/deploy.yml')+'. Set '+mono('python')+' to the interpreter for your model and add an entry named '+mono('a7')+' under '+mono('checkpoints')+'. The following example prints a configuration for the '+link('policy/10','ACT training run below')+'. For a different model, replace the interpreter and checkpoint with those from your training run.')+
 code(` .venv_sim/bin/python - <<'PY'
from pathlib import Path
import yaml
root = Path.cwd()
cfg = {
    "policy_name": "MyPolicy",
    "python": str(root / ".venv_baselines/bin/python"),
    "action_space": "sonic_dfx6",
    "checkpoints": {"a7": str(root / "runs/act-a7/checkpoints/final")},
    "default_checkpoint": "a7",
    "config": {}
}
print(yaml.safe_dump(cfg, sort_keys=False))
PY`.trim())+
 p('In '+mono('model.py')+', load the checkpoint from '+mono('cfg["checkpoint_path"]')+' in '+mono('Model.__init__(cfg)')+'. In '+mono('Model.get_action(obs)')+', convert the predictions back to the original action units and return 1 to 40 actions. Use this check to validate the array before returning it.')+
 pycode('import numpy as np\n\ndef validate_chunk(action):\n    a = np.asarray(action, dtype=np.float32)\n    if a.ndim != 2 or a.shape[1] != 76 or not 1 <= len(a) <= 40:\n        raise ValueError("Expected 1–40 G1 actions of width 76")\n    if not np.isfinite(a).all():\n        raise ValueError("Non-finite action")\n    if ((a[:, 64:] < 0) | (a[:, 64:] > 1)).any():\n        raise ValueError("Hand opening outside [0, 1]")\n    return a')+
 p('Install the adapter dependencies in the policy environment. The server starts Python in isolated mode, so it ignores '+mono('PYTHONPATH')+'. Set '+mono('POLICY=MyPolicy/a7')+', then '+link('evaluation/4','run the standard evaluation')+'.')+
 refs(source('evaluation/policy/_template/model.py','Model template'),source('evaluation/policy/_template/deploy.yml','Registry template'),source('evaluation/README.md','Inference interface'))+
 h('Model repositories')+table(['Policy','Hugging Face','Policy adapter'],Object.entries(rel.models).map(([k])=>[modelNames[k],ext(hf+org+k,org+k),({'act':'ACT','fm-dit':'FMDiT','flash':'FLASH','psi0':'PSI0','groot':'GR00T_N17','ode':'ODEMLP'})[k]||'Separate deployment']))+
 p('Use the lowercase family name when downloading weights and the adapter name when running a policy. For example, download with '+mono('--family act')+' and evaluate with '+mono('--policy ACT/a7_v4_trim3f_final')+'. See '+link('install/10','Download a checkpoint')+'.')
}
function configMap(){
 const configDir='evaluation/task_suites/'
 const suiteSource=(name,label)=>source(configDir+name,label)
 const file=(path,label=path)=>source(path,mono(label))
 const run=runBase+' --task A7 --policy "$POLICY"'
 return p('Each task configuration defines the scene, the robot’s starting pose, and the objects the robot interacts with. The examples below use '+link('fridge-opening','Fridge Opening')+' and '+link('cabinet-closing','Cabinet Closing')+'.')+
 p('After '+link('install','installation')+', run these commands from the repository root. If you haven’t run a task yet, start with '+link('evaluation','Quick Evaluation')+'. To change the robot’s starting pose, '+link('config/12','create a custom configuration')+'.')+
 h('Directory layout')+
 pycode('configs/\n  tasks/\n    eai_kitchen_initial_scene.yaml\n    a3.yaml\n    a7.yaml\n  scenes/eval_e_rooms_kosmo.json\nevaluation/\n  policy/ACT/deploy.yml\n  task_suites/\n    training_render_profiles.json\n    checkpoints_20261128.json\n    reference/a7/\n    prepare.py\n    run_suite.py\n  eval_queue.py','Repository')+
 table(['Setting','Source'],[
 ['Room and lighting',file('configs/tasks/eai_kitchen_initial_scene.yaml','eai_kitchen_initial_scene.yaml')],
 ['Task and object poses',file('configs/tasks/a3.yaml','a3.yaml')+' · '+file('configs/tasks/a7.yaml','a7.yaml')],
 ['Cross-scene layouts',file('configs/scenes/eval_e_rooms_kosmo.json','eval_e_rooms_kosmo.json')],
 ['Robot views and rendering',suiteSource('training_render_profiles.json',mono('training_render_profiles.json'))],
 ['Model files and policy keys',suiteSource('checkpoints_20261128.json',mono('checkpoints_20261128.json'))+' · '+file('evaluation/policy/ACT/deploy.yml','ACT/deploy.yml')],
 ['Case selection and scheduling',suiteSource('run_suite.py',mono('run_suite.py'))+' · '+file('evaluation/eval_queue.py','eval_queue.py')]
 ])+
 h('Top-level configuration')+
 p('The task file specifies which scene to load and where to place the robot and fixtures. The following excerpt shows the top-level fields in '+mono('a7.yaml')+'.')+
 pycode('schema_version: 2\nid: a7\ninstruction: Use the right hand to close the open cabinet door, then withdraw.\ninitial_scene: configs/tasks/eai_kitchen_initial_scene.yaml\nscene_id: b10_cabinet_close\nepisode: {budget_s: 30}\ninitial_state:\n  repository_path: evaluation/task_suites/reference/a7','YAML')+
 table(['Field','How the runner uses it'],[
 [mono('id'),'Matches the task passed to '+mono('--task')+', ignoring case. Keep the same ID when copying a task file.'],
 [mono('instruction'),'Describes the goal. The suite passes its registered task text to the server. Use '+mono('--task-text')+' for the exact label expected by a checkpoint.'],
 [mono('initial_scene'),'Resolves the shared YAML path from the repository root.'],
 [mono('scene_id'),'Names the task scene after applying the shared layout.'],
 [mono('initial_state'),'Selects the starting archive or reference directory for the task.'],
 [mono('layout'),'Defines the nominal base pose and any changes to fixtures. Each case then applies its offsets.'],
 [mono('downloads'),'Lists file patterns and the checkpoint manifest used by '+mono('prepare')+'. See '+link('install/7','Download task assets')+'.'],
 [mono('episode.budget_s'),'Records the task duration. Set the suite time limit with '+mono('--budget-s')+'.']
 ])+refs(suiteSource('task_config.py','YAML loader and scene composition'),suiteSource('prepare.py','Input preparation'))+
 h('Choose an evaluation suite')+
 p('Use the '+mono('--task')+' values below with '+suiteSource('run_suite.py','run_suite.py')+'. The suite determines which cases each policy runs.')+
 table(['Task','Command-line argument'],[
  ['bread-into-microwave','A1'],['cup-on-tray-placement','A2'],['fridge-opening','A3'],['cabinet-closing','A7'],['light-switching','A26'],['umbrella-stand-insertion','A30']
 ].map(([slug,key])=>{const t=tasks.find(t=>t.id===slug);return [link(slug,t.title),mono('--task '+key)]}))+
 p('For '+link('fridge-opening/5','Fridge Opening')+' and '+link('cabinet-closing/5','Cabinet Closing')+', select a suite with '+mono('--suite')+'. The runner assigns the same inference seed to a case each time you evaluate a policy.')+
 table(['Suite','Selection','Inference seeds'],[
 [mono('ordinary'),'Standard starting poses and object dimensions.','42–91'],
 [mono('generalization'),'Visual appearance, spatial layout, object geometry, robot initial state and cross-scene transfer.','92–391'],
 [mono('all'),'Standard cases followed by the generalization suite. This is the default.','42–391']
 ])+
 p('Use '+mono('--case-range 1:3')+' for a short Fridge Opening or Cabinet Closing run. The '+mono('smoke')+' suite applies to Cup-on-Tray Placement and Light Switching. The '+mono('--task-protocol')+' values are '+mono('unique350_v2')+' (default) or '+mono('e10_v1')+' for Cup-on-Tray Placement and '+mono('switchonly_v3')+' for Light Switching.')+
 table(['Option','Selection rule'],[
 [mono('--category'),'Select one category within '+mono('--suite generalization')+'. Use A for visual appearance, B for spatial layout, C for object geometry, D for the initial robot posture or E for cross-scene transfer.'],
 [mono('--shard I/N'),'Split the selected cases across N jobs. Job I takes every Nth case starting at zero-based index I.'],
 [mono('--case-range F:L'),'Select cases F through L from the resulting list, starting at 1 and including both endpoints.'],
 [mono('--policy'),'Specify a registered family and checkpoint. Repeat the option to compare policies on the same cases.'],
 [mono('--out'),'Write the run list and seeds to this directory. Use a fresh directory for each configuration.']
 ])+
 subhead('Select test cases')+
 p('This example previews a subset of the cross-scene tests for '+link('evaluation/3','Cabinet Closing with ACT')+'. The runner splits the cases into odd and even positions, then takes the first three odd positions. The '+mono('--prepare-only')+' flag writes the plan without starting a simulation.')+
 code('export RESULTS="$PWD/runs"\nexport POLICY=ACT/a7_v4_trim3f_final\n'+run+' --suite generalization --category E --shard 0/2 --case-range 1:3 --prepare-only --out "$RESULTS/a7-e-plan"\ncat "$RESULTS/a7-e-plan/runs.txt"')+
 p('The plan contains '+mono('E01_r01')+', '+mono('E01_r03')+', and '+mono('E01_r05')+'. Each case keeps its original inference seed (342, 344, and 346, respectively).')+
 refs(suiteSource('prepare_runs.py','Selection and seed rules'),link('randomization','Generalization Evaluation'),link('parallel','Parallel Environments'))+
 h('Simulation configuration')+
 table(['Parameter','Value and scope'],[
 [mono('--budget-s'),'The default is 30 seconds for Fridge Opening, Cabinet Closing, Parcel Carrying through a Doorway and Umbrella Stand Insertion. Bread into Microwave, Cup-on-Tray Placement, Shelf Box Retrieval and Light Switching use 60 seconds. Bread into Microwave, Fridge Opening and Cabinet Closing require whole seconds. Shelf Box Retrieval and Parcel Carrying through a Doorway have fixed time limits.'],
 [mono('--prepare-only'),'Generate '+mono('runs.txt')+' and '+mono('seeds.json')+' without launching the queue.'],
 [mono('--dry-run'),'Print the queue commands without starting workers. For Fridge Opening, supply the compiled cases.'],
 [mono('--input'),'Path to the compiled cases for Fridge Opening or the reference directory for Cabinet Closing. The cabinet configuration specifies a default directory.'],
 [mono('--task-config'),'Select a custom Fridge Opening or Cabinet Closing YAML file. Use the same path for preparation and execution.']
 ])+
 subhead('Worker and device settings')+
 p('Put the queue options after '+mono('--')+'. This command shows how the script would start one worker on the first available CUDA device.')+
 code(run+' --suite ordinary --case-range 1:3 --dry-run --out "$RESULTS/a7-preview" -- --workers 1 --device cuda:0 --stagger-s 8')+
 table(['Queue option','Default','Effect'],[
 [mono('--workers'),'2','Maximum concurrent rollout workers.'],
 [mono('--device'),'cuda:0','Inference device.'],
 [mono('--stagger-s'),'60','Seconds between worker starts.'],
 [mono('--min-free-gpu-mb'),'9000','Free GPU memory threshold for launch.'],
 [mono('--min-avail-ram-gb'),'32','Available host memory threshold.'],
 [mono('--min-free-disk-gb'),'1.5','Free disk space threshold.'],
 [mono('--wait-empty-mb'),'0','Startup threshold through run_suite. A direct eval_queue invocation defaults to 28000 MB.'],
 [mono('--server-timeout-s'),'900','Seconds allowed for the policy server to start.'],
 [mono('--early-stop'),'0','Consecutive valid failures before stopping a policy. Zero disables early stopping.']
 ])+refs(source('evaluation/eval_queue.py','Queue arguments'),suiteSource('run_suite.py','Suite defaults'))+
 h('Scene configuration')+
 p('Both tasks use the kitchen scene '+mono('eai_room_fridge_001')+'. The simulator reads '+mono('actual_initial_scene')+' from '+mono('source/execution.json')+' in the initial scene archive. This file defines the background, lighting, refrigerator, cabinets, and glass doors.')+
 table(['Setting','Fridge Opening','Cabinet Closing'],[
 ['Task YAML field scene_id',mono('b4_fridge_open'),mono('b10_cabinet_close')],
 ['Starting state','Episode 0 of the Fridge Opening v4 dataset','Reference directory under '+mono('evaluation/task_suites/reference/a7')],
 ['Position (m)','[−5.12, −2.75, 0.793]','[−5.12, −2.75, 0.7847]'],
 ['Roll, pitch, yaw (°)','[0, 0, 178.8]','[0, 0, 178.8]'],
 ['Fixture','Refrigerator with the upper door closed','Cabinet with an open right-hinged door'],
 ['Input preparation','Compile cases with '+mono('--inputs')+'. Pass the result to '+mono('--input')+'.','Use the reference state from the YAML.']
 ])+
 p('The loader reads '+mono('sim/start/episode_000000/initial_scene.tar.gz')+' from the '+dataset('a3-fridge-open-expert-v4','Fridge Opening dataset')+' and verifies its SHA-256 checksum against '+source('configs/tasks/eai_kitchen_initial_scene.yaml','the kitchen configuration')+'. If you have already downloaded the archive, set '+mono('HB_INITIAL_SCENE_ARCHIVE')+' to its absolute path.')+
 subhead('Robot and fixture poses')+
 p('Specify '+mono('position_m')+' in meters and '+mono('rotation_deg')+' in degrees. In standard Cabinet Closing trials, the robot starts within 0.10 m of the reference position along each horizontal axis and within 20° of the reference yaw. Each case sets the initial door angle between 80° and 100°.')+
 p('The loader matches '+mono('layout.fixed_objects')+' entries by name. Existing objects retain fields omitted from the override. A new object needs '+mono('asset_id')+', '+mono('position_m')+' and '+mono('rotation_deg')+'. Set '+mono('remove: true')+' to omit a named fixture. This Fridge Opening example moves the refrigerator 5 cm along the positive y-axis.')+
 pycode('  fixed_objects:\n    - name: refrigerator\n      position_m: [-6.4566, -2.3905, 0.0]','YAML')+
 p('Replace the empty '+mono('fixed_objects')+' list inside the Fridge Opening layout. In Cabinet Closing, preserve the cabinet adapter and hinge behavior when changing the base pose.')+
 refs(suiteSource('a3/a3_cases.py','Fridge Opening case definitions'),suiteSource('a7/cases.py','Cabinet Closing case definitions'),link('assets/5','Cross-scene assets'))+
 h('Robot configuration')+
 table(['Setting','Unitree G1','Unitree H2'],[
 ['Hands','Inspire · 6 channels per hand','Sharpa Wave · 22 joints per hand'],
 ['RGB views',mono('ego_view')+', '+mono('chest'),mono('head')+', '+mono('chest')],
 ['State','44 values · 29 body, 12 hand, 3 gravity','78 values · 31 body, 44 hand, 3 gravity'],
 ['Action','76 values · 64 SONIC motion features and 12 hand openings','75 joint targets in radians'],
 ['Training contract',mono('g1_sonic_cmd')+' or '+mono('g1_sonic_dfx6'),mono('h2_sharpa')]
 ])+
 p('In Cabinet Closing, the controller executes actions at 30 Hz. ACT predicts 16 actions at a time, but the controller requests a new prediction after at most 12 frames (0.4 seconds). If the policy returns fewer than 12 actions, the controller requests the next prediction as soon as it finishes executing them.')+
 refs(suiteSource('a7/policy_action.py','Action playback'),suiteSource('a7/policy_control.py','Policy queries'),link('policy/2','Action layout'),link('assets/6','H2 setup'))+
 h('Camera configuration')+
 p('Fridge Opening and Cabinet Closing use the following RGB settings from '+suiteSource('training_render_profiles.json','the training render profiles')+'. The camera keys also determine the order in which the policy receives the images.')+
 table(['Parameter','Head','Chest'],[
 ['View key',mono('ego_view'),mono('chest')],
 ['Resolution (W × H)','640 × 480','640 × 480'],
 ['Horizontal / vertical FOV','80.69° / 65°','80.69° / 65°'],
 ['Focal lengths (fx, fy)','376.725, 376.725 px','376.725, 376.725 px'],
 ['Principal point (cx, cy)','320, 240 px','320, 240 px'],
 ['Pitch / yaw adjustment','−10° / −3°','+5° / −3°'],
 ['Distortion model','None','None']
 ])+
 p('Each observation contains two '+mono('uint8')+' RGB arrays in H × W × C order, each with shape '+mono('(480, 640, 3)')+'. The ACT adapter resizes each view to 168 × 224 for the model. The head camera tilts an extra 5° in the Cabinet Closing camera-pitch test. Keep the base profile unchanged across cases.')+
 refs(suiteSource('training_render.py','Profile application'),link('policy/5','Observation fields'),link('policy/11','Model image sizes'))+
 h('Policy configuration')+
 p('For '+mono('ACT/a7_v4_trim3f_final')+', the server loads the '+mono('ACT')+' adapter and looks up '+mono('a7_v4_trim3f_final')+' under '+mono('checkpoints')+' in '+source('evaluation/policy/ACT/deploy.yml','ACT/deploy.yml')+'.')+
 table(['Registry field','Value'],[
 [mono('policy_name'),'Policy family, such as ACT.'],
 [mono('python'),'Absolute path to the inference interpreter. A checkpoint entry can supply its own interpreter.'],
 [mono('action_space'),mono('sonic_dfx6')+' for the G1 ACT adapter.'],
 [mono('checkpoints'),'Map each key to a weights directory or an entry with a path and interpreter.'],
 [mono('default_checkpoint'),'Key selected when a checkpoint name is omitted.'],
 [mono('config.execution_steps'),'ACT uses the whole prediction when this is null. The task runner also limits the number of rows executed.']
 ])+refs(link('policy/6','Register an adapter'),link('policy/8','Training data'),link('evaluation/3','Register a checkpoint'))+
 h('Create a custom configuration')+
 p('Copy the task file before editing it. This example shifts the robot’s starting position 5 cm along the x-axis, from −5.12 m to −5.07 m. The objects stay in place. The runner applies each case’s original offsets to the new starting position.')+
 subhead('Change the starting pose for Cabinet Closing')+
 code("export RESULTS=\"$PWD/runs\"\nexport POLICY=ACT/a7_v4_trim3f_final\n.venv_sim/bin/python - <<'PY'\nfrom pathlib import Path\nimport yaml\n\nsrc = Path('configs/tasks/a7.yaml')\ncfg = yaml.safe_load(src.read_text())\ncfg['layout']['robot_start']['position_m'][0] = -5.07\nwith src.with_name('a7-local.yaml').open('x') as out:\n    yaml.safe_dump(cfg, out, sort_keys=False)\nPY")+
 p('Preview the first three cases to verify the new starting pose before a full run. The script above creates '+mono('a7-local.yaml')+' once. For later edits, update that file and choose a fresh output directory.')+
 code(run+' --task-config configs/tasks/a7-local.yaml --suite ordinary --case-range 1:3 --prepare-only --out "$RESULTS/a7-layout-plan"')+
 code(".venv_sim/bin/python - <<'PY'\nimport json, os\nfrom pathlib import Path\nfrom evaluation.task_suites import task_config\n\nout = Path(os.environ['RESULTS']) / 'a7-layout-plan'\nplan = json.loads((out / 'seeds.json').read_text())\nlocal = Path('configs/tasks/a7-local.yaml')\nassert plan['task_config']['sha256'] == task_config.sha256('A7', local)\nassert len((out / 'runs.txt').read_text().splitlines()) == 3\nfor case in plan['cases']:\n    print(case['case_id'], case['inference_seed'])\nPY")+
 pycode('normal_001 42\nnormal_002 43\nnormal_003 44','Expected output')+
 p('To execute the plan, use the same task configuration and case range with the registered ACT checkpoint.')+
 code(run+' --task-config configs/tasks/a7-local.yaml --suite ordinary --case-range 1:3 --out "$RESULTS/a7-layout-run" -- --workers 1')+
 subhead('Recompile the cases for Fridge Opening')+
 p('Copy '+mono('configs/tasks/a3.yaml')+' to '+mono('configs/tasks/a3-local.yaml')+' and change the fixture pose under '+mono('layout')+'. Then '+link('evaluation/11','register the Fridge Opening checkpoint')+' and set '+mono('POLICY')+' to the name you registered.')+
 code('export INPUTS="$PWD/cache/inputs"\nexport RESULTS="$PWD/runs"\nexport CFG=configs/tasks/a3-local.yaml\nexport POLICY=ACT/a3_v4_trim3f_final\n.venv_sim/bin/python -m evaluation.task_suites.prepare --task A3 --task-config "$CFG" --inputs "$INPUTS/a3-local" --skip-assets\n'+runBase+' --task A3 --task-config "$CFG" --input "$INPUTS/a3-local" --suite ordinary --case-range 1:3 --policy "$POLICY" --out "$RESULTS/a3-layout-run" -- --workers 1')+
 p('This command reuses installed assets. The Fridge Opening runner checks the configuration hash against each compiled case. The hash covers '+mono('id')+', '+mono('scene_id')+', the resolved '+mono('initial_scene')+', '+mono('initial_state')+' and '+mono('layout')+'. If you change the layout, report the configuration hash, time limit, policy, and test cases with your results.')+
 refs(link('submission','Reporting Results'),link('evaluation-issues','Evaluation Issues'))
}

function genDetails(){
 return h('Run a category for Cabinet Closing or Fridge Opening')+
 table(['Command-line option','Paper column','Category'],['A','B','C','D','E'].map((v,i)=>[mono('--category '+v),['V','S','G','I','C'][i],variation[i]]))+
 p('After '+link('evaluation/3','registering the ACT checkpoint')+', run this command from the repository root to test visual appearance for '+link('cabinet-closing/5','Cabinet Closing')+'. The corresponding column in '+cite(9,'Table 4')+' is V.')+code(a7Run('generalization','a7-visual','--category A'))+
 p('For category E, '+link('assets/5','prepare the cross-scene environments')+' before starting the evaluation.')+
 kCross()+
 refs(source('evaluation/task_suites/E_SCENE_TRANSFER.md','Cross-scene mappings'),source('evaluation/task_suites/prepare_runs.py','Case selection and seed assignment'))
}
function parallelDetail(){
 return h('Split cases automatically with --shard')+
 p('Use '+mono('--shard INDEX/COUNT')+' to distribute cases evenly across jobs. INDEX identifies the job, starting at zero. COUNT is the total number of jobs. Run the following commands in separate shells with the same environment variables to split the 50 standard Cabinet Closing cases into two groups of 25.')+
 code(a7Run('ordinary','a7-shard-0','--shard 0/2')+'\n'+a7Run('ordinary','a7-shard-1','--shard 1/2'))+
 p('Shard 0 receives cases 1, 3, …, 49. Shard 1 receives cases 2, 4, …, 50. The runner applies category selection first, then sharding and finally the inclusive case range. Inference seeds remain tied to the full suite. A range of <code>1:3</code> on shard 0 therefore selects cases 1, 3 and 5.')+
 p('Check both plans for missing case IDs or incorrect seeds. If the machines use separate disks, copy both output directories into the same results folder before running this check.')+
 code('.venv_sim/bin/python - "$RESULTS/a7-shard-0" "$RESULTS/a7-shard-1" <<\'PY\'\nimport json, sys\nfrom pathlib import Path\nrows = [c for d in sys.argv[1:] for c in json.loads((Path(d) / "seeds.json").read_text())["cases"]]\nexpected = {f"normal_{i:03d}": 41 + i for i in range(1, 51)}\nassert len(rows) == 50\nassert {c["case_id"]: c["inference_seed"] for c in rows} == expected\nprint("50 unique cases, 50 expected inference seeds")\nPY')+
 p('Before pooling the results, '+link('evaluation/5','check each output directory')+' with an expected count of 25. Add the success counts and divide by 50.')+
 refs(source('evaluation/task_suites/prepare_runs.py','Sharding function'),source('evaluation/eval_queue.py','Worker queue'))
}
function issueDetail(id){
 if(id==='installation-issues')return h('Download and version errors')+
 table(['Problem','Solution'],[
 ['Repository not found','Use the clone URL on the '+githubLink+' page. Run '+mono('git remote -v')+' in an existing checkout to check the remote URL.'],
 ['Kitchen layout not found','Both kitchen tasks use the initial scene archive from the '+dataset('a3-fridge-open-expert-v4','Fridge Opening dataset')+'. Use the command below to check the file path and revision without downloading the archive.'],
 ['Controller package mismatch','The G1 controller runs in '+mono('whole_body_controller/.venv_newton312')+'. Compare the package named in the error with the '+source('install.sh','controller requirements')+'. Keep the simulator packages in '+mono('.venv_sim')+'. After correcting the controller environment, rerun '+link('install/5','the installation checks')+'.'],
 ['Cabinet geometry does not match','Check the file named in the error against the '+source('evaluation/task_suites/training_asset_hashes.json','Cabinet Closing checksums')+'. Save any edits separately and '+link('install/9','regenerate the variants')+' in a clean checkout.'],
 ['Isaac Lab revision mismatch','Run <code>git -C upstream/IsaacLab rev-parse HEAD</code>. The installer expects revision 43b1d3d3.']
 ])+code(archiveCheck)+refs(source('infra/assets/install_scene_assets.py','Scene file integrity'),source('infra/newton/install_sim_env.sh','Simulator package checks'))
 if(id==='training-issues')return h('Common training errors')+
 table(['Problem','Solution'],[
 ['Dataset revision missing','Ensure <code>DATASET_ID</code> contains the repository identifier and full commit separated by @. Use the same revision you passed to the download command.'],
 ['Missing hand commands','Check whether the first Parquet file '+link('policy/9','contains hand commands')+'. Both G1 formats have 76 action values. Choose the format that matches the columns in your dataset.'],
 ['Missing training dependency','Install the '+link('install/6','ACT requirements')+' with the Python interpreter used for training. The '+link('policy/10','ACT example')+' uses '+mono('--allow-no-inloop')+' to run without a separate action MSE evaluator.'],
 ['Uncommitted changes in '+mono('evaluation/'),'Registering a checkpoint can change '+mono('deploy.yml')+'. Review the changes below. Use a clean checkout for training to preserve the registered checkpoints.']
 ])+code('git status --short -- evaluation/\n"$BASELINE_PYTHON" -c "import torch; print(torch.__version__, torch.cuda.is_available())"')+refs(source('evaluation/baselines/train.py','Trainer validation'),source('evaluation/baselines/requirements.txt','ACT requirements'))
 return h('Common queue errors')+table(['Problem','Solution'],[
 ['runs.txt and seeds.json only','Confirm whether the command used --prepare-only. Check the configured policy name and the case list before launching a worker.'],
 ['Checkpoint verification failed','Check the model directory, version, and training step against the '+link('install/10','available checkpoints')+'. When you register a checkpoint, the script verifies the size and hash of each file.'],
 ['Missing case archive','Compile Fridge Opening inputs with the same YAML used for evaluation. For Cabinet Closing, inspect the reference path in a7.yaml.'],
 ['A .failed marker','Inspect logs and the corresponding .failed_dir if present. The queue skips completed or marked cases. Retry only the interrupted cases in a new output directory with their original seeds.'],
 ['Blank frames or an error stop','Check grey_frames and stop_reason. Investigate the renderer and repeat invalid attempts before calculating success.']
 ])+code('find "$RESULTS/a7-standard" -name policy_result.json -print\nfind "$RESULTS/a7-standard" -name "*.failed" -print')+refs(source('evaluation/eval_queue.py','Worker status handling'),link('evaluation/5','Result validation'))
}
const taskCodes={
 'shelf-box-retrieval':'A11',
 'parcel-carrying-through-doorway':'A12',
 'fridge-opening':'A3',
 'cabinet-closing':'A7',
 'trolley-pushing':'A10',
 'basket-transport':'A20',
 'table-wiping':'B8',
 'chair-positioning':'B5',
 'garment-collection':'B7',
 'drawer-closing':'A29',
 'cup-on-tray-placement':'A2',
 'bread-into-microwave':'A1',
 'microwave-knob-turning':'A8',
 'light-switching':'A26',
 'umbrella-stand-insertion':'A30',
 'garment-unhanging':'A4',
 'pedal-bin-opening':'A9',
 'pedal-bin-disposal':'B6',
 'cross-room-bottle-retrieval':'C6',
 'rice-ball-into-microwave':'B1',
 'bimanual-bottle-opening':'A17',
 'bimanual-pouring':'A18',
 'hammering':'A15',
 'bottle-capping':'A19'
}
const runnerCriteria={
 'microwave-knob-turning':'The dataset instruction specifies Max. For evaluation, <code>success.power_level</code> is set to 2 (Med, 90° ± 10°). The robot must finish upright with its right hand clear of the knob.',
 'table-wiping':'The robot picks up the cleaning block, wipes the stain away completely, then releases the block. It must stay upright and leave the other objects in place.',
 'garment-collection':'In the green-garment evaluation, at least 50% of the garment lies inside the hamper outline. Each of the hamper, stand and side table moves less than 0.1 cm.',
 'umbrella-stand-insertion':'The tip of the umbrella is below the rim and inside the stand. The umbrella is within 15° of vertical. The stand and robot remain upright. The average opening of the four right fingers, excluding the thumb, is at least 0.6 on a scale from 0 (closed) to 1 (open).',
 'chair-positioning':'The robot pushes the chair under the table, releases it and leaves it stationary on the floor. The ACT evaluation also checks that the robot used both hands, stayed upright and left the surrounding objects in place.',
 'rice-ball-into-microwave':'The center of the rice ball is inside the microwave and neither hand touches it. The door is within 2° of fully closed. The desk stays in place and the robot remains upright.'
}
const sceneSet=[['residential-interior','Residential Interior'],['open-plan-office','Open-plan Office'],['fresh-produce-market','Fresh Produce Market'],['industrial-equipment-room','Industrial Equipment Room'],['furniture-showroom','Sofa Showroom'],['public-laundry-room','Communal Laundry']]
function walkthrough(key,label,poster){
 return '<video controls muted playsinline loop preload="metadata" class="walkthrough" data-clip="'+key+'" aria-label="'+esc(label)+'" poster="'+pics[poster]+'"></video>'
}
function showcase(){
 return '<div class="scene-set">'+sceneSet.map(([key,title])=>'<figure>'+walkthrough(key,title+' walkthrough',key+'-poster')+'<figcaption>'+title+'</figcaption></figure>').join('')+'</div>'
}
add(usage,'assets','Scenes & Interactive Assets',()=>p('Browse '+kosmo.rooms.length+' indoor environments and '+kosmo.items.length+' numbered 3D models in '+assetLink()+'. Each environment has a USD scene, two Gaussian captures, and a mesh. Open a folder to inspect its files or '+link('assets/3','download a scene with its objects')+'.')+
refs(kFolder('environments','Environments'),kFolder('assets','Assets'),kFile('assets/index.csv','Asset index (CSV)'),kFolder('deliveries','Robot and task packages'))+
h('Environments')+showcase()+
p('Use the two-digit environment number to find a room in the Kosmo catalog. The source ID identifies the original capture. For example, environment 03 uses capture 079 and contains assets 074–099.')+kosmoIndex()+
h('Interactive assets')+
 '<figure class="asset-inventory"><img src="'+pics['asset-inventory']+'" alt="Furniture and large objects on the left, smaller tabletop objects on the right" tabindex="0"><figcaption>'+cite(15,'Figure 9')+' · Furniture and large objects (a) and tabletop objects (b).</figcaption></figure>'+
p('Search the '+kFile('assets/index.csv','asset index')+' by object name or ID, or filter by environment. Select an object to open its USDZ file on Hugging Face.')+modelIndex()+
p('In '+mono('scene.usdc')+', select an object under '+mono('/World/Objects')+' and set '+mono('bodyMode')+' to '+mono('static')+' for triangle-mesh collisions or '+mono('dynamic')+' for a convex rigid body. The scene uses meters, a Z-up coordinate system, and gravity of 9.81 m/s².')+
p('Convex hulls can close openings in containers. For tasks that require a moving hinge, use the '+kFolder('assets/articulated/project','articulated models')+' and the corresponding '+link('install/7','task configuration')+'.')+
 '<figure class="asset-motion">'+walkthrough('asset-overview','Examples of object interactions in simulation','asset-overview')+'<figcaption>Object interactions in simulation. Video from the '+ext(site,'Humanoid World project page')+'.</figcaption></figure>'+
p('For task-specific models and scene files, browse these directories under '+kFolder('assets','assets/')+'.')+
table(['Directory','Contents'],[
 [kFolder('assets/articulated','articulated/'),'Articulated models, including cabinet doors and their hinges.'],
 [kFolder('assets/bundles','bundles/'),'Room and appliance bundles for simulation tasks.'],
 [kFolder('assets/materials','materials/'),'Materials for rendering scene surfaces.'],
 [kFolder('assets/objects','objects/'),'Individual objects used in tasks.'],
 [kFolder('assets/scenes','scenes/'),'Scene files and task-specific changes to the base environments.']
])+
h('Download a scene')+assetManifest()+h('Fridge Opening and Cabinet Closing')+assetSteps()+

h('Troubleshooting')+list(['If a stage opens without its objects, compare the paths under '+mono('assets/')+' with '+kFile('assets/index.csv','the asset index')+'.','If a movable object stays fixed, check its '+mono('bodyMode')+' setting and collision geometry.','If a cross-scene trial fails to load, confirm that both '+mono('gaussian.usdz')+' and '+mono('scene.usdc')+' are present in the selected environment folder.'])+
p('If a file is missing, see '+link('installation-issues','Installation Issues')+'. If the scene loads but the cameras show a blank image, see '+link('evaluation-issues','Evaluation Issues')+'. If you ask for help in the '+link('community','community groups')+', include the scene ID, task and first error message.'))

add(usage,'policy','Policy Interface & Training',()=>p('A policy reads the head and chest camera images and the robot’s joint positions and orientation. It predicts a short sequence of actions. After executing part of that sequence, the controller asks the policy for a new prediction based on the latest observations.')+
p('To evaluate a pretrained model, follow '+link('evaluation','Quick Evaluation')+'. To train ACT on Cabinet Closing, start with '+link('policy/8','Training data')+'. To run your own model, review the '+link('policy/1','observation')+' and '+link('policy/2','action')+' formats, then '+link('policy/6','add a G1 policy')+'.')+
'<div class="pair robots">'+fig('g1','Unitree G1 · Inspire hands')+fig('h2','Unitree H2 · Sharpa Wave hands')+'</div>'+
h('Observations')+table(['Specification','Unitree G1','Unitree H2'],[['Hands','Inspire','Sharpa Wave'],['Cameras','Head and chest','Head and chest'],['Body joints','29','31'],['Hand joints','6 per hand','22 per hand'],['Projected gravity','3 components','3 components'],['State dimension','44','78']])+
p('The state vector contains joint positions and three numbers that describe the direction of gravity in the robot’s frame. These tell the policy how the robot is tilted. The G1 training inputs are <code>ego_view</code> and <code>chest</code>. H2 uses <code>head</code> and <code>chest</code>. See '+cite(5,'Table 2')+' for the two embodiments.')+
h('Actions')+p('In the G1 baseline, the first 64 values encode body motion for the SONIC controller. The next 12 control the hands, six per hand. For H2, the policy predicts absolute joint positions in radians for 31 body joints and 44 hand joints. In the layouts below, <em>T</em> is the number of actions per chunk. For example, 0:64 selects entries 0 through 63.')+
code('G1    [T, 76]    token 0:64    left 64:70    right 70:76\nH2    [T, 75]    body  0:31    hands 31:75')+
h('Policy integration')+p('For the G1 server, register the checkpoint and environment in <code>deploy.yml</code>. Implement <code>Model.get_action(obs)</code> in <code>model.py</code>. The H2 runner uses a separate adapter for absolute joint targets.')+
p('Pass one observation to the adapter before running a full trial. Check the camera keys, state order, action shape and units. For policies conditioned on past actions, specify how the history is initialized at the first frame.')+
h('Reference policies')+table(['Policy family','Models'],[['Traditional imitation-learning policies','ACT, FM-DiT, FLASH'],['Vision-language-action models','GR00T N1.7, Ψ₀'],['World action model','Fast-WAM']])+p('See '+link('policy/11','Training settings')+' for the input sizes, action chunks and optimization settings in '+cite(21,'Table 12')+'.')+adapterGuide()+trainingBody())
const actCommand='"$BASELINE_PYTHON" -I evaluation/baselines/train.py --policy act --contract "$CONTRACT" --dataset "$DATASET" --dataset-id "$DATASET_ID" --episodes 0:100 --steps 4000 --batch-size 512'
function trainingInputs(){
 return p('This example trains ACT on Cabinet Closing for 4,000 steps with a global batch size of 512. To run the pretrained policy, go to '+link('evaluation','Quick Evaluation')+'.')+
 h('Training data')+
 table(['Task','Dataset and revision','Reference'],[
 [link('fridge-opening','Fridge Opening'),dataset('a3-fridge-open-expert-v4')+'<br>'+mono('fe89f5b3'),protocol('act','A3','125 episodes · 35,073 frames')],
 [link('cabinet-closing','Cabinet Closing'),dataset('a7-cabinet-close-expert-v4')+'<br>'+mono('d3ec8057'),protocol('act','A7','100 episodes · 24,241 frames')],
 [link('bimanual-bottle-opening','Bimanual Bottle Opening'),dataset('a17-unscrew-bottle')+'<br>'+mono('f7105314'),source('docs/a17_a18_evaluation.md','H2 setup')],
 [link('bimanual-pouring','Bimanual Pouring'),dataset('a18-pour-water')+'<br>'+mono('73fd5225'),source('docs/a17_a18_evaluation.md','H2 setup')]
 ])+
 p('The '+cite(20,'paper')+' reports training on 100 demonstrations per task. The ACT files linked above record 125 episodes for Fridge Opening and 100 for Cabinet Closing. When comparing runs, report the dataset revision and episode range for each checkpoint.')+
 p('Follow '+link('install/4','the setup instructions')+' and '+link('install/6','install the ACT requirements')+'. The trainer checks for changes under '+mono('evaluation/')+'. Train before registering checkpoints or editing adapters in the same checkout.')+
 p('The example below downloads the training episodes. If you already '+link('install/11','downloaded the dataset')+' in this shell, keep '+mono('DATASET')+', '+mono('DATASET_ID')+', and '+mono('BASELINE_PYTHON')+' set and continue to '+link('policy/9','the data check')+'.')+
 code(datasetDownload)+
 p('Train ACT on episodes 0–99 of Cabinet Closing. The '+protocol('act','A7','pretrained ACT model')+' was trained on trimmed episodes with measured finger positions as action targets.')+
 table(['Training format','Camera views','State / action','Hand targets'],[
 [mono('g1_sonic_cmd'),'ego_view, chest','44 / 76','Commanded openings. Use for new G1 runs when the two command fields are present.'],
 [mono('g1_sonic_dfx6'),'ego_view, chest','44 / 76','Measured finger positions. The pretrained ACT models for both kitchen tasks use this format.'],
 [mono('h2_sharpa'),'head, chest','78 / 75','31 body and 44 hand joint targets in radians.']
 ])+
 p('Both G1 formats use measured finger positions in the state. They differ in the training target. For example, when the hand closes around an object, the fingers may stop before they reach the commanded position.')+
 subhead('Check the training data')+
 p('The trainer reads LeRobot v2.1 at 30 Hz. File names follow <code>data_path</code> and <code>video_path</code> in the dataset metadata. This check reads the first episode and verifies that both camera files and all required columns are present.')+
 code('"$BASELINE_PYTHON" - <<\'PY\'\nimport json, os\nfrom pathlib import Path\nimport pyarrow.parquet as pq\nroot = Path(os.environ["DATASET"])\ninfo = json.loads((root / "meta/info.json").read_text())\nassert info["codebase_version"] == "v2.1" and info["fps"] == 30\nrows = (root / "meta/episodes.jsonl").read_text().splitlines()\nassert set(range(100)) <= {json.loads(x)["episode_index"] for x in rows if x}\nidx = dict(episode_index=0, episode_chunk=0)\npath = root / info["data_path"].format(**idx)\ncols = set(pq.read_schema(path).names)\nrequired = {"observation.state", "observation.projected_gravity",\n            "action.motion_token", "observation.inspire_left_hand_state",\n            "observation.inspire_right_hand_state"}\nassert required <= cols, required - cols\nfor cam in ("ego_view", "chest"):\n    file = info["video_path"].format(video_key="observation.images." + cam, **idx)\n    assert (root / file).is_file(), file\ncmd = {"teleop.inspire_left_hand_cmd", "teleop.inspire_right_hand_cmd"}\nprint("Command targets available:", cmd <= cols)\nPY')+
 p('If the check prints '+mono('Command targets available: True')+', you can train on commanded finger positions by setting '+mono('CONTRACT=g1_sonic_cmd')+'. Keep the same target for the data check and the training run.')+
 code('export CONTRACT=g1_sonic_dfx6')+
 p('The next command validates the training inputs without updating the model. It uses '+mono('--allow-no-inloop')+' to skip periodic checks of the mean squared error (MSE) between predicted and recorded actions. You can evaluate the trained policy in the simulator with '+link('evaluation','Quick Evaluation')+'.')+
 refs(source('evaluation/baselines/data.py','Dataset format'),source('evaluation/baselines/train.py','Training script'))+
 code(actCommand+' --allow-no-inloop --preflight-only --out runs/act-a7-check')+
 p('Open '+mono('runs/act-a7-check/run.json')+' and check that the camera keys are '+mono('ego_view')+' and '+mono('chest')+', the state has 44 values, and each action has 76. This command checks the inputs without starting training.')+
 subhead('Train ACT')+
 p('Train ACT for 4,000 steps with a batch size of 512. The image encoder starts from ImageNet weights. The training script saves the run configuration and checkpoints in '+mono('runs/act-a7')+'.')+
 code(actCommand+' --allow-no-inloop --out runs/act-a7')+
 p('A completed run creates '+mono('checkpoints/final')+'. Keep the entire checkpoint directory together so the policy server can load the model and its normalization settings.')+

 table(['File in the output directory','Contents'],[
 [mono('run.json'),'Arguments, environment, input checks and training protocol.'],
 [mono('train_log.jsonl'),'Optimization metrics by training step.'],
 [mono('checkpoints/final'),'Link to the final saved step. Use the checkpoint directory, including its configuration, for deployment.']
 ])+
 p('To evaluate the new checkpoint, run the following command from the repository root. It prints the YAML entry for '+mono('a7_trained')+'. Paste it under the existing '+mono('checkpoints')+' key in '+source('evaluation/policy/ACT/deploy.yml','ACT/deploy.yml')+'.')+
 code(`.venv_sim/bin/python - <<'PY'
from pathlib import Path
from textwrap import indent
import yaml
root = Path.cwd()
checkpoint = root / "runs/act-a7/checkpoints/final"
assert (checkpoint / "model.pt").is_file(), checkpoint
entry = {"a7_trained": {
    "path": str(checkpoint),
    "python": str(root / ".venv_baselines/bin/python")
}}
print(indent(yaml.safe_dump(entry, sort_keys=False), "  "))
PY`)+
 p('Complete the '+link('evaluation/2','evaluation prerequisites')+', set '+mono('POLICY=ACT/a7_trained')+', and continue to '+link('evaluation/4','the standard evaluation')+'. Use a fresh output directory when comparing your policy with the pretrained model.')
}

function trainingBody(){return trainingInputs()+
h('Training settings')+p('All six policies in '+cite(21,'Table 12')+' use AdamW, a cosine learning-rate schedule and a global batch size of 512. Image size is given as height × width in pixels per camera. Chunk length is the number of actions per prediction.')+
table(['Policy','Image size','Chunk length','Warmup','Training steps','Denoising steps'],[['ACT','168 × 224','16','200 steps','4,000','—'],['FM-DiT','168 × 224','16','500 steps','60,000','10'],['FLASH','168 × 224','16','500 steps','12,000','1'],['GR00T N1.7','256 × 256','16','5%','4,000','4'],['Ψ₀','270 × 480','30','2.5%','4,000','10'],['Fast-WAM','224 × 224','16','5%','6,000','10']])+
p('The peak learning rate is 10⁻⁴. ACT and FM-DiT use 10⁻⁵ for the image encoder. FLASH uses 10⁻⁴ for both image encoders. Ψ₀ uses 10⁻⁴ for the action head and projector, 10⁻⁵ for the vision encoder and 10⁻⁶ for the language model.')+
p('Weight decay is 10⁻⁶ for ACT, FM-DiT, FLASH and Ψ₀, 10⁻⁵ for GR00T N1.7 and 10⁻² for Fast-WAM. See '+cite(20,'Appendix D')+' for model initialization and augmentation.')+
h('Evaluate the checkpoint')+p('A model can predict actions accurately on recorded images and still fail after a small mistake changes what the robot sees. In '+link('evaluation','closed-loop evaluation')+', each prediction uses the latest observations from the simulator. Compare policies on the same cases and report the fraction of successful trials. For input or optimizer errors, see '+link('training-issues','Training Issues')+'.')}
add(usage,'config','Configurations',configMap)
const runBase='.venv_sim/bin/python -m evaluation.task_suites.run_suite'
const a7Run=(suite,dir,opts='',workers=1)=>runBase+' --task A7 --suite '+suite+(opts?' '+opts:'')+' --policy "$POLICY" --out "$RESULTS/'+dir+'" -- --workers '+workers+' --stagger-s 8'
const summaryCheck=String.raw`import json, sys
from pathlib import Path
out = Path(sys.argv[1])
cases = json.loads((out / "seeds.json").read_text())["cases"]
rows = [x.split() for x in (out / "runs.txt").read_text().splitlines() if x]
count = int(sys.argv[2])
if len({p for p, _, _ in rows}) != 1:
    raise SystemExit("Select one policy")
if len(rows) != count or len(cases) != count or count < 1:
    raise SystemExit(f"Expected {count} cases and {count} planned runs")
expected = {c["case_id"]: c["scene_seed"] for c in cases}
if len(expected) != count or {n for p, _, n in rows} != {f"{rows[0][0]}/{k}" for k in expected}:
    raise SystemExit("Missing, duplicate, or unexpected case ID")
passed = 0
invalid = []
for policy, seed, name in rows:
    key = name.split("/")[-1]
    if int(seed) != expected[key]:
        raise SystemExit(f"Scene seed mismatch for {key}")
    f = out / name / "policy_result.json"
    try:
        r = json.loads(f.read_text()) if f.is_file() else {}
    except json.JSONDecodeError:
        r = {}
    if (not isinstance(r, dict) or (out / (name + ".failed")).exists()
        or type(r.get("success")) is not bool or r.get("invalid")
        or r.get("grey_frames") or str(r.get("stop_reason", "")).startswith("error")):
        invalid.append(name)
    else:
        passed += int(r["success"])
if invalid:
    raise SystemExit("Review incomplete or invalid cases: " + ", ".join(invalid))
print(f"{passed}/{len(rows)} successful trials ({passed / len(rows):.1%})")`
function register(family,task,python,extra=''){
 return 'POLICY=$(.venv_sim/bin/python -m evaluation.task_suites.register_checkpoint --task '+task+' --family '+family+' --model-root "$MODELS" --python "$'+python+'"'+extra+')\nprintf "%s\\n" "$POLICY"'
}
add(usage,'evaluation','Quick Evaluation',()=>p('Evaluate the pretrained ACT policy on Cabinet Closing with a simulated Unitree G1. A trial succeeds if the door ends less than 2° from fully closed.')+
h('Set up Cabinet Closing')+subhead('Prerequisites')+
p('Start from the repository root after '+link('install/9','preparing the cabinet')+' and '+link('install/10','downloading ACT')+'. Keep the same shell open and use a new output directory for each run.')+
code(dirs+'\nexport BASELINE_PYTHON="$PWD/.venv_baselines/bin/python"\n'+simpath+'\ntest -x "$BASELINE_PYTHON" && test -d evaluation/task_suites/reference/a7')+
subhead('Register the ACT checkpoint')+
p('A checkpoint contains the trained model weights and settings. Register it once so the policy server knows where to find it. This command verifies the files, adds an entry to '+source('evaluation/policy/ACT/deploy.yml','ACT/deploy.yml')+', and prints the policy ID. If you already registered a checkpoint, set '+mono('POLICY')+' to its ID and go to '+link('evaluation/4','Run the standard evaluation')+'.')+
code(register('act','A7','BASELINE_PYTHON'))+
p('For the pretrained ACT model, '+mono('POLICY')+' should be '+mono('ACT/a7_v4_trim3f_final')+'. Cabinet Closing reads its initial state from the task configuration, so you can omit '+mono('--input')+'.')+
h('Run the standard evaluation')+
p('Each case specifies the robot’s starting pose, the initial door angle and the random seeds. The simulator resets for each case. After five consecutive stable observations, ACT has up to 30 seconds of simulated time to close the door.')+
p('The command below runs all 50 cases in sequence. To reduce the elapsed time, choose '+link('parallel','a parallel run')+' instead. For a quick installation check, you can '+link('evaluation/6','try the first three cases')+' before starting the full run.')+
code(a7Run('ordinary','a7-standard'))+
p('The runner uses inference seeds 42–91. The '+source('evaluation/task_suites/a7/policy_control.py','evaluator')+' checks the final door angle. A trial succeeds if the door is less than 2° from fully closed. A door that closes and swings open again fails this check.')+
h('Check the results')+p('Open '+mono('$RESULTS/a7-standard')+' after the queue finishes. Each line in '+mono('runs.txt')+' names one trial directory. In the table below, '+mono('<name>')+' is the last field on that line.')+table(['File','Interpretation'],[
 [mono('runs.txt'),'One row per policy and case. The final field is the relative output directory.'],
 [mono('seeds.json'),'Check cases[].case_id, scene_seed and inference_seed against the selected suite.'],
 [mono('evaluation_protocol.json'),'Records the settings used for the run. This file is created when evaluation starts.'],
 [mono('<name>/policy_result.json'),'Per-trial success, stop reason and task-specific measurements. Cabinet Closing records terminal_door_deg.'],
 [mono('<name>.failed'),'The worker exited without a result. See '+link('evaluation-issues','Evaluation Issues')+' before retrying the case.']
 ])+
 p('Run this check from the repository root. It compares the planned cases with the saved results and prints the number of successes and the success rate. If any case is missing or invalid, it lists the affected cases instead.')+
 code('.venv_sim/bin/python - "$RESULTS/a7-standard" 50 <<\'PY\'\n'+summaryCheck+'\nPY')+
 p('For comparison, '+cite(9,'Table 3')+' reports '+mono('37/50 successful trials (74.0%)')+' for ACT. Count all valid trials, including failures. If a worker or renderer crashed, '+link('evaluation-issues/4','retry the interrupted case')+' with its original seed.')+
 p('For a different run, replace the directory and expected count on the first line of the check.')+
 table(['Run','Directory','Expected trials'],[
 ['Standard',mono('$RESULTS/a7-standard'),50],['Parallel, one machine',mono('$RESULTS/a7-parallel'),50],
 ['Optional setup check',mono('$RESULTS/a7-check'),3],['Generalization',mono('$RESULTS/a7-generalization'),300]
 ])+
 refs(source('evaluation/task_suites/run_suite.py','Suite runner'),source('evaluation/eval_queue.py','Queue output'),link('submission','Reporting Results'))+
 h('Optional setup check')+
 p('Use '+mono('1:3')+' to test the simulator, policy server and result files on the first three standard cases. A recorded task failure is a valid result.')+
 subhead('Preview and run the selected cases')+
 p('First, preview the plan without starting the simulator. Look for three entries in '+mono('runs.txt')+' and inference seeds 42, 43 and 44 in '+mono('seeds.json')+'.')+
 code(runBase+' --task A7 --suite ordinary --case-range 1:3 --policy "$POLICY" --prepare-only --out "$RESULTS/a7-plan"\nwc -l "$RESULTS/a7-plan/runs.txt"\ncat "$RESULTS/a7-plan/seeds.json"')+
 p('Run the cases and check that ACT returns actions and the evaluator saves each outcome.')+
 code(a7Run('ordinary','a7-check','--case-range 1:3'))+
 p('Use the '+link('evaluation/5','result check')+' with '+mono('$RESULTS/a7-check')+' and a count of 3. For a benchmark score, '+link('evaluation/4','run all 50 cases')+' in a separate directory.')+
 h('Generalization evaluation')+
 p('To test the same checkpoint under new conditions, '+link('assets/5','prepare the five cross-scene rooms')+' and run the generalization suite. Keep the standard results separate. The '+link('cabinet-closing/5','Cabinet Closing protocol')+' lists the changes in each category.')+
 code(a7Run('generalization','a7-generalization'))+
 p('The runner uses inference seeds 92–391. Use the '+link('evaluation/5','result check')+' with '+mono('$RESULTS/a7-generalization')+' and a count of 300. See '+link('randomization','Generalization Evaluation')+' for the per-category scores.')+
 h('Task progress for multi-stage tasks')+
 p('For '+link('cross-room-bottle-retrieval','Cross-Room Bottle Retrieval')+', count the stages completed in order before the first failure. Divide by seven and average across trials. A robot that lifts the bottle but fails to leave the bathroom completes three stages (42.9% progress). The trial still counts as a failure.')+
 h('Check the H2 setup')+p('Run this command in the same shell you used to '+link('assets/6','set up H2')+' so that '+mono('R')+', '+mono('S')+', '+mono('O')+', and '+mono('COMBOS')+' are still defined. For each bottle opening or pouring policy in '+mono('COMBOS')+', the script samples one case per test class to check that the policy loads and runs. Use the full suite for comparisons.')+
 code('.venv_sim/bin/python "$S/tools/run_h2_eval.py" run --repo "$R" --support "$S" --out "$O" --gpus 0 --mode smoke --combos "$COMBOS"')+
 h('Fridge Opening with ACT')+p('This example runs the first three cases to check the refrigerator setup. For all 50, omit '+mono('--case-range 1:3')+' and use a new output directory. First, '+link('assets/4','prepare the Fridge Opening test cases')+'. Pass the directory containing the compiled cases to '+mono('--input')+'. The robot must touch the handle and open the door past 50° without falling.')+
 code(register('act','A3','BASELINE_PYTHON')+'\n'+runBase+' --task A3 --suite ordinary --case-range 1:3 --input "$INPUTS/a3" --policy "$POLICY" --out "$RESULTS/a3-check" -- --workers 1')+
 h('Cabinet Closing with GR00T N1.7')+
 p('For the '+source('evaluation/task_suites/README.md','GR00T evaluation')+', follow the '+link('evaluation/2','Cabinet Closing prerequisites')+' and request access to '+ext('https://huggingface.co/nvidia/Cosmos-Reason2-2B','Cosmos Reason2-2B')+' on Hugging Face. Once access is granted, install '+ext('https://github.com/NVIDIA/Isaac-GR00T/tree/7aa0bca50f1097f8b17f5c274c98264b72a1419f#installation','Isaac GR00T')+' in its own environment.')+
 code(`export GROOT_RUNTIME="$PWD/upstream/Isaac-GR00T"
git clone https://github.com/NVIDIA/Isaac-GR00T.git "$GROOT_RUNTIME"
git -C "$GROOT_RUNTIME" checkout 7aa0bca50f1097f8b17f5c274c98264b72a1419f
(cd "$GROOT_RUNTIME" && uv sync --python 3.12)
export GROOT_PYTHON="$GROOT_RUNTIME/.venv/bin/python"
export HF_HUB_CACHE="$PWD/cache/hf-hub"
hf download nvidia/Cosmos-Reason2-2B --revision 9ce19a195e423419c349abfc86fd07178b230561 --cache-dir "$HF_HUB_CACHE"`)+
 p('Download the GR00T N1.7 checkpoint, register it with the policy server, and run the first three standard cases to check the setup. For all 50 cases, omit '+mono('--case-range 1:3')+' and use a new output directory.')+
 code(prepareA7.replace('--family act','--family groot')+'\n'+register('groot','A7','GROOT_PYTHON',' --runtime "$GROOT_RUNTIME" --hf-hub-cache "$HF_HUB_CACHE"')+'\nHF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 '+a7Run('ordinary','a7-groot-check','--case-range 1:3')))

add(usage,'submission','Reporting Results',()=>p('Report the task, policy and number of successes out of the total valid trials. Keep standard, generalization and real-robot results separate. Use the '+ext(leader,'Humanoid World leaderboard')+' to compare policies under the same conditions.')+
h('What to report')+list(['Task name, robot, scene and asset versions, time limit, and success criteria.','Policy and checkpoint versions, input normalization, camera order, and action space.','Evaluation setting, case IDs, random seeds, and any interrupted trials.','Number of successful trials and total trials. For tasks with multiple stages, list the stages in order.'])+
h('1. Check for missing or duplicate trials')+p('Match each case ID to one outcome, including failures. Rerun interrupted or invalid cases with their original seeds. For incomplete runs, report how many cases finished out of the planned total.')+h('2. Report results by evaluation setting')+p('For Cabinet Closing on Unitree G1, GR00T N1.7 succeeded in 42 of 50 standard trials (84%) and 1 of 50 cross-scene trials (2%). Report these rates separately, as in '+cite(9,'Tables 3 and 4')+'.')+h('Files to save')+p('Archive the checkpoint protocol, task configuration, selected cases and trial results together. For Cabinet Closing, include <code>runs.txt</code>, <code>seeds.json</code>, <code>evaluation_protocol.json</code> and one <code>policy_result.json</code> for every valid case. Record the Git commit and Hugging Face revisions. List the total number of trials, which trials succeeded, and why you excluded any trials.')+code('git rev-parse HEAD\nsha256sum configs/tasks/a7.yaml "$RESULTS/a7-standard/runs.txt" "$RESULTS/a7-standard/seeds.json"')+p('Before comparing your results with the '+ext(leader,'leaderboard')+', '+link('evaluation/5','check the output for each trial')+'. Discuss evaluation questions in the '+link('community','community groups')+'.')+h('Related documentation')+bullets([link('evaluation','Quick Evaluation'),link('results','Leaderboard'),link('community','Support and contact')]))

const issues=group('Common Issues')
add(issues,'issues','Common Issues',()=>p('Find solutions to common errors during installation, training, and evaluation.')+
directory('Topics',[
 ['installation-issues','Missing scene files, interactive assets and controller dependencies.'],
 ['training-issues','Missing data, incorrect action dimensions, and low success rates after training.'],
 ['evaluation-issues','Blank camera views, queue startup, policy sockets and pooled success rates.']
])+p('For setup instructions, start with '+link('install','Install & Download')+'. For help with a specific run, join a '+link('community','community group')+'.'),'Overview')
add(issues,'installation-issues','Installation Issues',()=>h('Missing scene files')+p('Fridge Opening and Cabinet Closing use the same kitchen. From the repository root, check which files or dependencies are missing. If the check lists missing files, rerun the '+link('install/5','kitchen installation')+' and repeat the check.')+code('bash install.sh --scene eai_room_fridge_001 --check')+
h('Missing interactive assets')+p('If the kitchen loads but the cabinet is missing, '+link('install/9','prepare the cabinet fixtures')+' and check that '+mono('configs/tasks/a7.yaml')+' points to the reference state. Use '+mono('eai_room_fridge_001')+' with the installer to load the kitchen. The task file uses '+mono('b10_cabinet_close')+' for the cabinet setup.')+
h('The controller fails to start')+p('First, '+link('install/5','verify that the scene loads')+'. Then check that your task uses the correct Python interpreter, SONIC executable, and controller models.'))
add(issues,'training-issues','Training Issues',()=>h('The dataset fails validation')+p('For the Cabinet Closing ACT example, check that the dataset contains a single task recorded at 30 Hz and includes episodes 0–99. Pass '+mono('--dataset-id')+' in '+mono('REPO@COMMIT')+' format.')+
h('Incorrect state or action dimensions')+p('The Cabinet Closing example uses 44 state values and 76 action values per step. The H2 bottle opening and pouring policies use 78 state values and 75 action values. Confirm the '+link('policy','camera keys and joint order')+' before changing the model. A checkpoint trained for a different action space requires the matching adapter.')+
h('Training stops before the first step')+p('The <code>--preflight-only</code> command writes <code>run.json</code> and exits. Run the '+link('policy/10','ACT training command')+' in a fresh output directory to start training. If the trainer reports uncommitted changes, run <code>git status --short</code> to identify the modified files.')+
h('Prediction error is low, but the policy rarely succeeds')+p('Check action normalization, camera order and the executed portion of each prediction. Compare several fixed initial states in '+link('evaluation','closed-loop evaluation')+'.'))
add(issues,'evaluation-issues','Evaluation Issues',()=>h('Check the scene')+p('Use the scene ID for the task you are testing. For Fridge Opening, run the following command from the repository root.')+code('bash scripts/hb.sh doctor --scene eai_room_fridge_001')+h('Blank or gray camera images')+p('Check the scene assets and renderer profile. Start one worker and verify both camera views. The first render can take longer while shaders compile. If a rendering error invalidates a trial, fix the scene before retrying it.')+
h('Evaluation workers do not start')+p('The <code>--prepare-only</code> option writes a case list without launching workers. If the full command fails, verify the registered policy identifier. For Fridge Opening, check the compiled cases supplied via <code>--input</code>. For Cabinet Closing, verify the configured reference state. Use a fresh output directory when changing the case range.')+
h('Retry an interrupted trial')+p('The '+source('evaluation/eval_queue.py','queue')+' skips cases that already have a result or a '+mono('.failed')+' marker. Keep the original files and retry the affected case in a new directory. For example, if the second standard Cabinet Closing trial stopped before writing a result, use the same checkpoint and run the following command.')+
code(a7Run('ordinary','a7-retry-002','--case-range 2:2'))+
p('The range 2:2 selects only case 2. Compare the case ID, scene seed and inference seed in both copies of '+mono('seeds.json')+'. Count the replacement once. When a valid result says '+mono('success: false')+', the robot attempted the task and failed. Keep that trial in the score.')+
h('The policy server cannot open its socket')+p('Use a shorter output path. Long directory names can exceed the path limit for Unix domain sockets.')+
h('Why the overall rate differs from the average of five scores')+p('Categories can contain different numbers of cases. Divide all successes across A–E by all valid generalization episodes. Exclude standard results. See '+link('randomization','Generalization Evaluation')+'.'))

for(const id of ['installation-issues','training-issues','evaluation-issues']){const original=page[id].body;page[id].body=()=>original()+issueDetail(id)}
const sim=group('Simulation Tasks')
const stageNames=['Open the door at least 30°','Touch the bottle','Lift it 3 cm and hold for 0.5 s','Carry it out of the bathroom','Pass the halfway point to the table','Set it upright on the table','Release the bottle']
const variation=['Visual Appearance','Spatial Layout','Object Geometry','Robot Initial State','Cross-Scene']
const pooled=x=>((2*x.V+x.S+x.G+x.I+x.C)/6).toFixed(1)
function scores(id){
 const rows=board.policies.map(v=>[policy(v.id),board.simulation.results[v.id][id],...gen(find(id))?[...Object.values(board.generalization.results[v.id][id]),pooled(board.generalization.results[v.id][id])]:[]])
 return numeric(['Policy','Standard',...gen(find(id))?['V','S','G','I','C','All']:[]],rows)
}
function numeric(head,rows){
 return table(head,rows.map(r=>r.map((v,i)=>i===0?v:+v===Math.max(...rows.map(t=>+t[i]))?'<strong class="highest">'+v+'%</strong>':v+'%')),true)
}
function taskFigures(){
 const shown=['fridge-opening','basket-transport','garment-collection','pedal-bin-disposal','bimanual-bottle-opening','bimanual-pouring'].map(id=>tasks.find(t=>t.id===id))
 return '<div class="task-plates">'+shown.map(t=>'<a href="'+wikiURL(t.id)+'"><img src="'+pics[t.id]+'" alt=""><span>'+t.title+'</span><small>Unitree '+t.robot+'</small></a>').join('')+'</div>'
}
function sceneLink(t){
 const room=taskRoom(t)
 return room?kFolder('environments/'+room.folder,room.name):kFolder('deliveries/h2_sharpa','Ceramic Studio')
}
const foundationalSkills=new Map()
for(const t of tasks.filter(t=>t.group==='foundational')){
 if(!foundationalSkills.has(t.skill))foundationalSkills.set(t.skill,[])
 foundationalSkills.get(t.skill).push(t)
}
function taskDirectory(group,label){
 const roster=(rows,showSkill)=>'<ul class="catalog-list roster">'+rows.map(t=>{
  const search=[t.title,t.goal,t.robot,t.skill,taskCatalogText(t),label].join(' ').toLowerCase()
  return '<li data-search="'+esc(search)+'"><span>'+link(t.id,t.title)+(showSkill?'<small>'+esc(t.skill)+'</small>':'')+'</span><span class="task-environment">'+sceneLink(t)+'</span></li>'
 }).join('')+'</ul>'
 const body=group==='foundational'?[...foundationalSkills].map(([skill,rows])=>
  '<div class="skill-group"><h4>'+esc(skill)+'</h4>'+roster(rows,false)+'</div>'
 ).join(''):roster(tasks.filter(t=>t.group===group),true)
 return '<section>'+subhead(label)+body+'</section>'
}

add(sim,'simulation','Simulation Tasks',()=>
p('The simulation suite includes '+tasks.length+' tasks in three categories. The G1-Inspire configuration pairs Unitree G1 with Inspire hands for foundational interaction and long-horizon compositional tasks. H2-Sharpa pairs Unitree H2 with Sharpa Wave hands for dexterous manipulation.')+
p('Select a task in the '+link('simulation/1','task index')+' to see its instruction, starting state and success criteria. Paired videos show the head camera on the left and the chest camera on the right. Select an environment to open its files in '+link('assets','Kosmo Assets')+'.')+
table(['Category','Tasks','Objective'],Object.entries(cats).map(([key,label],i)=>[
 link('simulation/'+(i+2),label),String(tasks.filter(t=>t.group===key).length),
 ['Complete a single goal, such as opening a refrigerator.','Combine several actions in sequence, such as retrieving a bottle from another room.','Coordinate both hands, use tools, or rotate an object in the hand.'][i]
]))+taskFigures()+
p('See '+link('randomization','Generalization Evaluation')+' for variations in the test conditions and '+link('parallel','Parallel Environments')+' to run trials concurrently.')+

h('Task index')+
p('Search by task name, skill, robot, or environment.')+
'<input class="filter" type="search" aria-label="Filter simulation tasks" placeholder="Search tasks"><p class="muted" id="total" aria-live="polite">'+tasks.length+' tasks</p>'+
Object.entries(cats).map(([key,label])=>taskDirectory(key,label)).join('')+
'<p id="no-tasks" hidden>No tasks match this filter. Try a task name or robot such as G1.</p>','Overview')

add(sim,'randomization','Generalization Evaluation',()=>p('Generalization tests measure how well a policy handles changes to the scene, objects or robot. In Cup-on-Tray Placement, for example, the cup can be smaller, the cameras can tilt down or the entire setup can move to a new room.')+
h('Standard evaluation')+p(standardIntro)+p('Score a timeout as a failure if the robot has not met the success criteria. If the simulator or renderer fails, rerun that case with its original seed.')+
h('Generalization categories')+p('Keep the checkpoint, instruction and success criteria fixed. For example, changing where the robot stands affects spatial layout. Changing its elbow angle while keeping its feet in place affects the initial robot state.')+
table(['Category','What changes','What stays fixed'],variation.map((v,i)=>['<strong>'+'ABCDE'[i]+'</strong> · '+v,[
 'Lighting, materials, background objects or camera settings','Starting positions and orientations of the robot or objects','Dimensions of the object or fixture','Joint angles at the start of the episode','The room surrounding the task'][i],[
 'Physical layout and contact geometry','Object models and dimensions','The intended interaction','Robot base position and heading','Task goal and success criteria'][i]]))+
h('Cup-on-Tray Placement')+p('The '+link('cup-on-tray-placement','standard setup')+' starts with an upright cup on the table. Category B samples new layouts. The other categories reuse the standard layouts.')+variationTable(suiteDetails['cup-on-tray-placement'])+
h('Pedal-Bin Disposal')+p('In the evaluation reported in '+cite(18,'Table 11')+', the robot retrieves a canister from a trolley, opens the bin with its foot and drops the canister inside. The figures show one example from each category.')+
'<div class="pair">'+fig('v_texture','Visual · floor texture')+fig('s_bin','Spatial · bin position')+fig('g_wider','Geometry · wider canister')+fig('i_arm','Initial state · raised arm')+'</div>'+fig('c_office','Cross-scene evaluation')+
h('Pooled success rate')+p('Report each category separately. For <strong>All</strong>, divide the total successes across A–E by the total valid episodes across A–E. This weights each episode equally even when the categories differ in size. Exclude standard evaluation results.')+h('Generalization results')+p('Select a task to compare policies across the five conditions in Table 4.')+list(board.generalization.tasks.map(taskLink))+p(cite(18,'Appendix B.6')+' describes the test conditions.')+genDetails())
add(sim,'parallel','Parallel Environments',()=>p('Parallel evaluation can shorten a run by distributing independent cases across workers. For Cabinet Closing, the workers share one list of 50 cases. Each case contributes once to the score.')+
p('On one machine, increase the worker count. Across machines, assign case ranges manually or use shards to split the list automatically. Use the same checkpoint and seeds on every machine.')+
h('Run on one machine')+p('After you '+link('evaluation/3','register the ACT checkpoint')+', run the following commands from the repository root. The option <code>--workers 2</code> starts two workers. Each takes the next available case when it finishes a trial.')+
code(simpath+'\nexport POLICY=ACT/a7_v4_trim3f_final\nexport RESULTS="$PWD/runs"\nmkdir -p "$RESULTS"\n'+a7Run('ordinary','a7-parallel','',2))+
p('Increase the worker count only if the GPU has enough memory for the additional simulations. To '+link('evaluation/5','check the results')+', use '+mono('$RESULTS/a7-parallel')+' and a count of 50.')+
h('Split cases by range')+p('On each machine, register the same checkpoint and run the environment setup commands above through the mkdir line. Run the first command below on one machine and the second on the other. Case numbers start at 1 and both endpoints are included.')+
code(a7Run('ordinary','a7-range-1','--case-range 1:25'))+code(a7Run('ordinary','a7-range-2','--case-range 26:50'))+
parallelDetail()+h('Check for missing trials')+list(['Keep a separate output directory for each job. For a two-machine run, verify 25 cases per job before combining the results.','Confirm that each case ID has exactly one valid outcome.','If a worker stops without a result, retry that case in a new directory with its original seed.','Include valid failures. Report a full-suite score only after every planned case has a result.'])+h('Related pages')+bullets([link('evaluation','Quick Evaluation'),link('config','Configurations'),link('evaluation-issues','Evaluation Issues')]))
function clip(t){
 const extra=projectClip(t)
 if(!t.cameras)return extra
 const pair=t.cameras
 const url=hf+'datasets/'+org+pair.repo+'/blob/main/'
 const icon='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3z"/></svg>'
 const label=name=>'<span>'+icon+name+' camera</span>'
 const episode=Number(pair.episode.match(/\d+/)[0])
 const cameraLink=(key,name)=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(url+pair[key])+'" aria-label="Watch '+name+' camera on Hugging Face"><span aria-hidden="true">▶</span></a>'
 return '<figure class="camera-pair"><div class="camera-labels">'+label('Head')+label('Chest')+'</div>'+
  '<div class="camera-preview" style="background-image:url('+pics['pair-'+t.id]+')">'+cameraLink('head','head')+cameraLink('chest','chest')+'</div>'+
  '<figcaption><span>Unitree '+t.robot+' · Episode '+episode+'</span><span>Select a view to watch on Hugging Face.</span></figcaption></figure>'+
  (extra?'<details class="extra-view"><summary>Additional view</summary>'+extra+'</details>':'')
}
const publicClips={"real-basket-transport": "media/real-basket-transport.mp4", "real-cabinet-closing": "media/real-cabinet-closing.mp4", "real-pedal-bin-disposal": "media/real-pedal-bin-disposal.mp4", "fridge-opening": "https://humanoidworld.github.io/assets/task-gallery/03_a3_fridge_open_ep000000.mp4", "cabinet-closing": "https://humanoidworld.github.io/assets/task-gallery/05_a7_cabinet_close_ep000001.mp4", "trolley-pushing": "https://humanoidworld.github.io/assets/task-gallery/07_a10_trolley_push_ep000009.mp4", "basket-transport": "https://humanoidworld.github.io/assets/task-gallery/09_a20_basket_transfer_ep000000.mp4", "garment-collection": "https://humanoidworld.github.io/assets/task-gallery/07_b7_clothes_to_hamper_ep000008.mp4", "pedal-bin-disposal": "https://humanoidworld.github.io/assets/task-gallery/05_b6_pedal_bin_ep000000.mp4", "cross-room-bottle-retrieval": "https://humanoidworld.github.io/assets/task-gallery/09_c6_crossroom_fetch_ep000000.mp4", "rice-ball-into-microwave": "https://humanoidworld.github.io/assets/task-gallery/01_b1_microwave_ep000000.mp4", "bimanual-bottle-opening": "https://humanoidworld.github.io/assets/task-gallery/05_a17_unscrew_bottle_ep000000.mp4", "bimanual-pouring": "https://humanoidworld.github.io/assets/task-gallery/08_a18_pour_water_ep000000.mp4", "light-bulb-installation": "https://humanoidworld.github.io/assets/task-gallery/01_a14_screw_bulb_ep000002.mp4", "promo": "https://humanoidworld.github.io/assets/video/promo.mp4", "asset-overview": "https://humanoidworld.github.io/assets/video/clips/asset-overview.mp4", "fresh-produce-market": "https://humanoidworld.github.io/assets/figs/scenes/fresh-produce-market.mp4", "furniture-showroom": "https://humanoidworld.github.io/assets/figs/scenes/furniture-showroom.mp4", "industrial-equipment-room": "https://humanoidworld.github.io/assets/figs/scenes/industrial-equipment-room.mp4", "open-plan-office": "https://humanoidworld.github.io/assets/figs/scenes/open-plan-office.mp4", "public-laundry-room": "https://humanoidworld.github.io/assets/figs/scenes/public-laundry-room.mp4", "residential-interior": "https://humanoidworld.github.io/assets/figs/scenes/residential-interior.mp4"}
function projectClip(t){
 const src=publicClips[t.id]
 if(!src)return pics[t.id]?fig(t.id,t.title+' in simulation.'):''
 return '<figure><video aria-label="'+t.title+' in simulation" controls muted playsinline preload="metadata" '+(pics[t.id]?'poster="'+pics[t.id]+'"':'')+' data-clip="'+t.id+'"></video><figcaption>'+t.title+' · Simulation · Unitree '+t.robot+'</figcaption></figure>'
}
const taskNotes={
 'drawer-closing':['The top drawer of the cabinet beside the worktop is open.','Approach the cabinet with open hands. Push the top drawer closed with the left hand in one motion, then withdraw the hand and stand upright.'],
 'microwave-knob-turning':['The microwave door is closed and the power knob is at Min.','Grasp the power knob with the right hand. Turn it to the target setting, release it and remain standing.'],
 'two-cup-serving':['A tray with two mugs rests on the bar island.','Lift the tray, carry it to the booth table and set it down with both mugs on it.'],
 'light-bulb-installation':['The bulb and socket are at different positions on the table.','Pick up the bulb with the left hand and carry it to the socket. Insert it with the left hand and use the right fingers to screw it in until it lights up.']
}
function scoring(t){
 if(!t.score&&!runnerCriteria[t.id]){
  const goal={'drawer-closing':'The top drawer is closed at the end of the trial.','two-cup-serving':'The tray reaches the booth table with both mugs on it.','light-bulb-installation':'The bulb is screwed into the socket and lights up.'}
  return p(goal[t.id]||t.goal)
 }
 const tests={
  'fridge-opening':['The robot contacts the handle, the door angle exceeds 50° during the trial and the trial does not terminate in a fall.','No handle contact is registered, the angle never exceeds 50°, or the trial terminates in a fall.'],
  'cabinet-closing':['The door ends less than 2° from fully closed.','The door ends 2° or more from fully closed, even if the robot closed it earlier.']
 }
 const test=tests[t.id]
 return test?table(['Outcome','Condition'],[['Success',test[0]],['Failure',test[1]]]):p(runnerCriteria[t.id]||t.score)
}
const taskRoom=t=>t.room?kRoom(t.room):null
const kosmoPackages={
 A3:['assets/bundles/user/eai_panasonic_refrigerator_001','Refrigerator'],
 A7:['assets/articulated/project/lower_cabinets_left_3','Cabinet'],
 A8:['assets/bundles/user/ikea_tillreda_microwave_001','Microwave'],
 A20:['deliveries/a20-evaluation/v1','Basket and starting states'],
 C6:['assets/bundles/user/kosmo_home_crossroom_001','Cross-room background'],
 A17:['deliveries/h2_sharpa','Ceramic Studio'],
 A18:['deliveries/h2_sharpa','Ceramic Studio']
}

function taskCatalogText(t){
 const room=taskRoom(t)
 return [room?.name||'Ceramic Studio',room?.folder,room?.source].filter(Boolean).join(' ')
}
function taskCatalog(t){
 const task=taskCodes[t.id],room=taskRoom(t),pkg=kosmoPackages[task]
 const refs=[]
 if(room)refs.push(kRoomLink(room))
 else refs.push(sceneLink(t))
 if(pkg&&room)refs.push(kFolder(...pkg))
 if(['A3','A7'].includes(task))refs.push(link('assets/5','Cross-scene environments'))
 return refs.join(' · ')||link('assets/2','Browse the asset index')
}
// Each row gives a parameter, the intervention, and a value or reference setting.
const cameraEffects=[
 ['Exposure','Brighten the camera image before passing it to the policy.','+1 EV (2× gain)'],
 ['Blur and noise','Apply Gaussian blur, then add Gaussian noise.','Blur σ = 2.5 px · noise σ = 18/255'],
 ['Camera pitch','Tilt both the head and chest cameras downward.','12° below the reference angle']
]
const tabletopVisual=(wall=false)=>[
 ['Lighting','Move the key light to the right of the robot and aim it downward. Dim the dome light.','35° down · warm RGB (1, 0.72, 0.45) · dome 0.15×'],
 ['Distractors','Add decorative objects without changing collisions.',wall?'Four props near the switch':'Four objects on the table'],
 wall?['Floor texture','Replace the floor material under the robot.','Checkerboard pattern']:['Table surface','Cover the tabletop with green linen.','Tile size 0.27 m · roughness 0.85'],
 ['Color balance','Reduce red and green relative to blue.','RGB gains (0.72, 0.92, 1.28)'],
 ...cameraEffects
]
const floorVisual=objects=>[
 ['Brightness','Darken the image by multiplying each channel by the same factor.','Gain 0.25, 0.30 or 0.35'],
 ['Distractors','Add objects outside the manipulation area.',objects],
 ['Floor texture','Change the floor finish beneath the robot.','Wood, tile or carpet'],
 ['Color balance','Shift the relative gains of the color channels.','Cool, warm or green tint'],
 ['Exposure','Increase exposure to wash out bright areas.','+2 EV'],
 ['Noise and blur','Degrade the camera images at the policy input resolution.','Noise σ = 10/255 · blur σ = 1 px at 224 px'],
 ['Camera pitch','Tilt the head and chest cameras up or down.','±12°']
]
const armStarts=[
 ['Shoulder pitch','Offset each arm from its starting angle.','−0.70 to +0.20 rad'],
 ['Shoulder roll','Move the arms outward, using opposite signs on the two sides.','Left 0 to +0.45 rad · right −0.45 to 0 rad'],
 ['Shoulder yaw','Rotate each upper arm about its yaw axis.','±0.35 rad'],
 ['Elbow','Change the initial bend of each elbow.','−0.60 to +0.40 rad'],
 ['Wrist','Offset roll, pitch and yaw independently.','±0.40 rad per axis']
]
const walkingStarts=(large=false)=>[
 ['Shoulder pitch','Raise either the left or the right arm.',large?'45°':'30°'],
 ['Elbow flexion','Bend both elbows together.',large?'45°':'30°'],
 ['Shoulder roll','Spread both arms away from the torso.',large?'35°':'20°'],
 ['Combined pose','Offset right shoulder pitch, left shoulder roll and right elbow together, in that order.',large?'−35°, +25°, −45°':'−20°, +15°, −30°']
]
const scaled=(name,method)=>[[name,method,'0.85× or 1.15× the original size']]
function roomLabels(ids){
 const groups=new Map()
 for(const n of ids){
  const {name,no}=kRoom(n)
  if(!groups.has(name))groups.set(name,[])
  groups.get(name).push(no)
 }
 return Array.from(groups,([name,nos])=>name+' ('+nos.join(', ')+')').join(' · ')
}
const transfer=(method,ids)=>[['Room',method,ids?roomLabels(ids):'Held-out room backgrounds']]
const deskTransfer=transfer('Move the robot, table and task objects together. Keep the camera mounts and the relative poses unchanged.')
const microwaveLayout=rice=>[
 ['Robot position','Move the starting point sideways or farther from the desk.',rice?'Sideways 25–40 cm · back 25–50 cm':'Sideways or back 25–40 cm'],
 ['Robot heading','Turn the robot left or right before it approaches the desk.','25–40° in either direction'],
 ['Microwave position','Slide the microwave across the desk.','Toward the food 5–10 cm · back 10–20 cm'],
 [rice?'Rice ball position':'Bread position','Shift the food independently on the desk.',rice?'Toward the microwave or back 8–15 cm · forward 6–9 cm':'Toward the microwave or back 8–15 cm · away 7–10 cm']
]
const doorStarts=[
 ['Shoulder pitch','Offset the right shoulder while keeping the elbow fixed.','±5°'],
 ['Elbow','Offset the right elbow while keeping the shoulder fixed.','±5°'],
 ['Combined pose','Change both right arm joints at the same time.','Shoulder pitch −3° · elbow +3°']
]
const kitchenRooms=transfer('Align the new room with the kitchen fixture. Keep the robot and fixture in their original positions.',[4,6,13,16,24])
const dimLight=['Lighting','Dim the scene and lower camera exposure.','Intensity 0.12× · 6500 K · −2 EV']
const coolLight=['Color temperature','Shift the scene toward blue at the original light intensity.','14,000 K']
const brightLight=['Exposure','Increase camera exposure under neutral lighting.','+2 EV · 6500 K']
const kitchenVisual=(fridge)=>[
 ['Reference','Keep the original lighting, material and camera pose.','Unmodified kitchen'],
 dimLight,coolLight,
 ['Distractors',fridge?'Place additional objects near the refrigerator.':'Open adjacent doors while leaving the target door in its starting pose.',fridge?'Kettle and food container':'Left and right neighbors'],
 ['Surface finish',fridge?'Replace the refrigerator material.':'Replace the cabinet door material.',fridge?'Brushed silver or dark gray metal':'Wood or gray'],
 brightLight,
 ['Sensor noise','Add Gaussian noise to each camera frame.','σ = 3/255'],
 ['Image blur','Apply a box filter to each frame.','Radius 1 px'],
 ['Camera pitch','Rotate the head camera relative to its mount.','+5°']
]
const woodVisual=chair=>[dimLight,
 ['Distractors',chair?'Place fixed objects around the chair.':'Place fixed objects along the edge of the destination table.',chair?'Basket, box, bottles, brick and cube':'Wooden cube and brick'],
 ['Floor texture','Change the floor finish while preserving friction and geometry.','Wood grain'],
 coolLight,brightLight]
const cartonTests=(parcel)=>[
 parcel?[
  ['Lighting','Dim the dome light and apply separate background gains.','Dome intensity 110 · RGB (0.55, 0.50, 0.45)'],
  ['Distractor','Place an additional box in the room.','Scale 1.12× · yaw 236°'],
  ['Floor texture','Apply a wood floor and adjust its texture repeat.','UV repeat (4.0, 4.3)'],
  ['Color balance','Shift the image toward blue.','RGB gains (0.72, 0.92, 1.28)'],
  ['Exposure','Brighten the camera image.','+2 EV'], ...cameraEffects.slice(1)
 ]:[
  ['Lighting','Change how the work area is lit.','Scene lighting preset'],
  ['Distractors','Add objects near the carton without changing the target.','Cluttered background'],
  ['Floor texture','Replace the visible floor surface.','Alternate floor material'],
  ['Color balance','Tint the camera views.','Channel gains'],
  ['Exposure','Brighten the images.','Overexposed highlights'],
  ['Noise and blur','Degrade image detail before inference.','Sensor noise and image blur'],
  ['Camera pitch','Tilt the cameras relative to the torso.','Alternate viewing angle']
 ],
 [['Starting layout',parcel?'Resample the approach to the doorway.':'Resample the approach to the shelf.','Held-out poses within the training range']],
 [['Carton size',parcel?'Carry a different carton through the same opening.':'Replace the carton on the shelf.',parcel?'0.90× or 1.10×':'Smaller or larger carton model']],
 parcel?[
  ['Shoulder','Offset pitch, roll and yaw on one side. Values are rounded in radians.','Left (−0.11, +0.36, −0.44) · right (−0.10, −0.36, +0.44)'],
  ['Elbow and wrist','Offset elbow angle, then wrist roll, pitch and yaw on the same side.','Left (−0.02, −0.29, −0.46, −0.09) rad · right (−0.02, +0.28, −0.46, +0.08) rad'],
  ['Starting pose','Add an extra shoulder roll offset before carrying.','Left +0.04 rad · right −0.04 rad']
 ]:[['Arm posture','Change the starting pose of one arm at a time.','Left arm or right arm']],
 transfer(parcel?'Recreate the route through an open doorway in a different room.':'Move the shelf and carton to a different room.',parcel?[2,5,7,8,10]:[5,7,8,9,10])
]
const baseShift=['Robot position','Shift the starting point along x or y.','15–25 cm in either direction']
const baseTurn=['Robot heading','Rotate the robot about its vertical axis.','20–30° left or right']
const suiteDetails={
 'cup-on-tray-placement':[
  tabletopVisual(),
  [['Cup pose','Resample the upright cup on the table. Keep the tray fixed.','x and y ±1.5 cm · yaw ±10°'],
   ['Robot pose','Resample the starting position and heading within the training range.','x and y ±2 cm · yaw ±4°']],
  [...scaled('Cup size','Scale the cup uniformly about the center of its base.'),
   ['Mass and inertia','Recompute the physical properties using the cup scale factor s.','Mass × s³ · inertia × s⁵']],
  armStarts,transfer('Move the robot, table, cup and tray together. Preserve their relative positions and orientations.',[2,7,9,10,12,13,16,17,21,24])
 ],
 'light-switching':[
  tabletopVisual(true),[['Robot pose','Resample the approach to the wall. Keep the switch fixed and off.','x and y ±5 cm · yaw ±5°']],
  scaled('Switch size','Resize the wall switch uniformly.'),armStarts,
  transfer('Mount the original switch on a new wall. Reuse the robot poses relative to the switch.',[1,2,3,4,6,7,8,9,10,12])
 ],
 'bread-into-microwave':[floorVisual('Props behind the bread'),microwaveLayout(false),scaled('Bread size','Resize the bread uniformly before grasping.'),walkingStarts(),transfer('Move the desk, bread and open microwave together. Keep the approach unchanged.',[2,11,12,14,20])],
 'rice-ball-into-microwave':[floorVisual('Props behind the rice ball'),microwaveLayout(true),[
  ['Rice ball height','Stretch the rice ball vertically.','1.5× height'],
  ['Rice ball footprint','Widen and deepen the rice ball together.','1.3× width and depth']],walkingStarts(),transfer('Recreate the desk setup in a new room. Keep the rice ball and microwave in the same relative positions.')],
 'shelf-box-retrieval':cartonTests(false),
 'parcel-carrying-through-doorway':cartonTests(true),
 'fridge-opening':[kitchenVisual(true),[baseShift,baseTurn,
  ['Refrigerator position','Slide the entire refrigerator along y.','5–10 cm in either direction'],
  ['Refrigerator yaw','Rotate the refrigerator about its vertical axis.','5–10° in either direction']],
  [['Width','Widen the refrigerator and update its collision geometry.','1.10× width'],['Height','Shorten the refrigerator while keeping its base on the floor.','0.90× height']],doorStarts,kitchenRooms],
 'cabinet-closing':[kitchenVisual(false),[baseShift,baseTurn,
  ['Cabinet position','Slide the cabinet along the positive y axis.','+5 to +10 cm'],
  ['Door angle','Open the target door farther or bring it closer to the frame before the robot moves.','10–20° above or below the starting angle']],
  [['Door width','Widen the right door and narrow the left door together.','Right 1.10× · left 0.90×'],['Door height','Shorten only the right door.','0.90× height']],doorStarts,kitchenRooms],
 'basket-transport':[woodVisual(false),
  [['Starting layout','Vary both starting positions before the grasp.','Basket offset up to 10 cm']],
  [['Basket size','Scale the basket uniformly.','0.60×, 0.80×, 0.90×, 1.10×, 1.20×, 1.30× or 1.40×']],
  [['Arm posture','Start the reach from a different arm configuration.','Arm joint presets'],['Finger posture','Vary the initial hand shape.','Finger joint presets']],
  transfer('Recreate the pickup and delivery tables in a different room. Keep the basket on the pickup table.')],
 'chair-positioning':[woodVisual(true),[
  ['Robot position','Move the robot relative to the table.','x and y ±50 cm'],
  ['Chair position','Shift the chair as the robot start changes.','x ±50 cm · y ±20 cm']],
  [['Chair size','Resize the chair and lower its seat.','Scale 0.90–1.04× · seat 4–11 cm lower']],
  [['Arm posture','Change the starting pose of both arms.','Finger angles fixed at their reference values']],
  transfer('Move the chair and table together while preserving the space between them.')],
 'trolley-pushing':[
  [['Lighting','Move the main light and change its brightness and color temperature.','Main light 1.8–3.5× · 2700–12,000 K'],
   ['Distractors','Add visible objects without adding collisions.','Outside the pushing lane'],
   ['Floor texture','Overlay a new texture along the route.','Material and texture repeat distance'],
   ['Color balance','Change RGB channel gains before inference.','Beyond the ±10% training range'],...cameraEffects],
  [['Starting layout','Shift the robot and trolley from their reference positions.','Up to 0.5 m each']],
  scaled('Trolley size','Scale the trolley about the center of the deck.'),
  [['Arm posture','Change the starting arm configuration before reaching for the trolley.','Preset arm joint angles']],
  transfer('Keep the pushing route and trolley placement fixed relative to the robot. Change the surrounding room.')],
 'garment-collection':[
  floorVisual('Furniture beside the walking path'),[
   ['Robot pose','Move the robot and rotate its starting heading.','1 m translation · ±45° yaw'],
   ['Stand and hamper','Translate the pair without changing their separation.','0.5 m along or away from the wall']],
  [['Garment size','Scale the garment about the hook.','0.5× or 1.5×']],walkingStarts(true),
  transfer('Place the stand and hamper in a new room. Keep their positions relative to the robot.')],
 'microwave-knob-turning':[
  floorVisual('Objects beside or behind the microwave'),[
   ['Robot position','Shift the starting point relative to the worktop.','Sideways 15–25 cm · back 15–30 cm'],
   baseTurn,['Microwave position','Slide the appliance across the worktop.','Sideways 7–10 cm · back 7–12 cm']],
  scaled('Microwave size','Resize the appliance uniformly, including the knob.'),walkingStarts(),
  transfer('Recreate the worktop and microwave in another room. Preserve the approach to the knob.',[16,2,4,24,18])],
 'umbrella-stand-insertion':[
  floorVisual('Totes or a parcel outside the walking path'),[
   ['Robot position','Shift the start of the approach.','25–40 cm'],
   ['Robot heading','Turn the robot left or right.','25–35°'],
   ['Stand position','Move the stand on the floor.','Forward 13–20 cm · sideways 12–20 cm']],
  [['Stand height','Raise the rim by making the stand taller.','1.20× height'],
   ['Opening diameter','Narrow the opening for insertion.','0.85× diameter']],walkingStarts(),
  transfer('Move the starting pose and umbrella stand together. Keep the umbrella in the right hand.',[19,24,2,21,5])],
 'pedal-bin-disposal':[
  floorVisual('Furniture beside the walking path'),[
   ['Robot pose','Shift the starting point and turn the robot.','1 m translation · ±30° yaw'],
   ['Bin position','Slide the bin along the wall.','±50 cm'],
   ['Canister position','Move the canister on the trolley along one axis.','x 20–22 cm · y 9–11 cm'],
   ['Trolley position','Shift the trolley along either x or y.','+26 cm or −18 cm']],
  [['Canister height','Stretch the canister vertically.','1.5× height'],
   ['Canister diameter','Widen the canister.','1.3× diameter']],walkingStarts(),
  transfer('Place the trolley and bin in a different room without changing the route between them.')],
 'light-bulb-installation':[tabletopVisual(),[
  ['Bulb position','Move the bulb on the work surface before the handover.','x −1 to +0.5 cm · y ±2 cm'],
  ['Socket position','Shift the socket independently of the bulb.','x ±3 cm · y −1 to 0 cm']],scaled('Bulb and socket size','Scale both parts together to preserve the fit.'),armStarts,deskTransfer],
 'bimanual-bottle-opening':[tabletopVisual(),[
  ['Bottle position','Move the capped bottle on the table.','x and y ±1.5 cm'],
  ['Robot pose','Move along the table edge and vary the starting heading.','x ±1 cm · yaw ±2°'],
  ['Reach distance','Keep the bottle within reach of the left hand.','44–50 cm forward · 19–25 cm left']],scaled('Bottle and cap size','Scale the bottle, cap and matching threads together.'),armStarts,deskTransfer],
 'bimanual-pouring':[tabletopVisual(),[
  ['Pitcher pose','Move the pitcher and turn it about its vertical axis.','x and y ±1.5 cm · yaw ±5°'],
  ['Glass position','Shift the glass while preserving clearance between the vessels.','x and y ±2 cm · centers at least 12.5 cm apart'],
  ['Robot pose','Move along the table edge and vary the starting heading.','x ±1 cm · yaw ±2°']],scaled('Pitcher size','Resize the pitcher about the center of its base. Keep the glass unchanged.'),armStarts,deskTransfer],
}
const standardNotes={
 'cup-on-tray-placement':'Start with the cup upright and the tray fixed. Reuse the standard layouts for A, C, D and E. For B, sample new cup and robot poses within the same bounds.',
 'microwave-knob-turning':'Close the microwave door and set the knob to Min before the policy starts.',
 'bread-into-microwave':'Reset the bread on the desk with the microwave door open.',
 'umbrella-stand-insertion':'Start with the umbrella already in the right hand.',
 'fridge-opening':'Close the refrigerator door. Vary the robot start by up to 10 cm along each axis and 20° in yaw.',
 'cabinet-closing':'Open the door to 80–100°. Vary the robot start by up to 10 cm along each axis and 20° in yaw.',
 'basket-transport':'Reset the basket on the pickup table. Allow up to 60 seconds for delivery.',
 'chair-positioning':'Start with the robot standing and reset the chair to the specified position for each layout.',
 'bimanual-bottle-opening':'Reset the bottle with its cap attached before the policy reaches for it.',
 'bimanual-pouring':'Refill the pitcher with 250 mL of water and reset the empty glass before the policy starts.',
}
const standardIntro='Reset the scene to the starting state for each case. Give every policy the same initial poses and random seeds. The policy observes the scene again after each action and continues until the task ends or time runs out.'
function variationTable(rows){
 const head=['Parameter','How it changes','Setting or range']
 const body=rows.map((items,i)=>'<tbody data-axis="'+'ABCDE'[i]+'"><tr class="axis"><th colspan="3" scope="rowgroup"><span>'+'ABCDE'[i]+'</span>'+variation[i]+'</th></tr>'+
  items.map(([param,method,setting])=>'<tr><th scope="row">'+esc(param)+'</th><td>'+esc(method)+'</td><td>'+esc(setting)+'</td></tr>').join('')+'</tbody>').join('')
 return '<div class="trial-breakdown"><div class="table"><table aria-label="Generalization parameters"><thead><tr>'+head.map(label=>'<th scope="col">'+label+'</th>').join('')+'</tr></thead>'+body+'</table></div></div>'
}
function trialProtocol(t){
 const details=suiteDetails[t.id]
 if(!details)return ''
 const baseline=standardNotes[t.id]||'Reset the scene before each trial and use the same starting poses and random seeds for every policy.'
 const text=h('Evaluation')+subhead('Standard evaluation')+p(baseline)
 return text+subhead('Generalization evaluation')+p('Offsets and scale factors are relative to the standard setup.')+variationTable(details)
}
function taskPage(t){
 const id=idOf(t),cross=t.id==='cross-room-bottle-retrieval',paired=realIds.includes(id)
 const description=t.initial||taskNotes[t.id]?.[0]
 const guide=t.steps.length?t.steps.join(' '):taskNotes[t.id][1]
 const usage=st(t)?link('results/1','Standard evaluation')+(gen(t)?' and '+link('randomization','generalization'):''):cross?'Task progress and success rate':''
 const sceneInfo=taskCatalog(t)
 const language='<div class="task-language"><strong>Language instruction</strong><p lang="en">'+esc(t.goal)+'</p></div>'
 let body=language+clip(t)+meta({'Initial state':description,'Platform':'Simulation','Category':cats[t.group],'Embodiment':t.robot==='G1'?'G1-Inspire':'H2-Sharpa','Skill family':t.skill,'Environment':sceneInfo,'Published results':usage})
 body+=h('Task steps')+(cross?list(t.steps):p(guide))+h('Success criteria')+scoring(t)
 body+=trialProtocol(t)
 if(cross)body+=h('Results')+p('A stage counts only after all earlier stages are complete. For example, lifting the bottle and then failing to leave the bathroom earns 3/7 task progress but no task success.')+p('Both policies completed all seven stages in 2 of 50 trials (4%). GR00T N1.7 touched the bottle in 36 trials, compared with 24 for Ψ₀. Both policies placed the bottle upright in three trials.')+
 table(['Stage','GR00T N1.7','Ψ₀'],stageNames.map((s,i)=>[(i+1)+'. '+s,[80,72,30,16,8,6,4][i]+'%',[62,48,26,12,8,6,4][i]+'%']).concat([['Mean task progress','31%','24%']]),true)+p('Each stage percentage is the fraction of 50 trials that completed that stage and all preceding stages. See '+cite(10,'Figure 6')+' and '+cite(17,'Table 10')+'.')
 if(st(t))body+=h('Results')+p('Bold values indicate the highest success rate in each column.'+(gen(t)?' The paper labels the five tests V (visual), S (spatial), G (geometry), I (initial state) and C (cross-scene). All is the pooled success rate across the five categories.':''))+scores(id)+p(cite(9,gen(t)?'Tables 3 and 4':'Table 3')+(paired?' &nbsp; · &nbsp; '+link('real-'+t.id,'Real G1 results'):'' ))
 return body
}
for(const [k,v] of Object.entries(cats)){
 const category=sub(sim,v)
 const addTasks=(parent,rows)=>rows.forEach(t=>add(parent,t.id,t.title,()=>taskPage(t)))
 if(k==='foundational'){
  for(const [skill,rows] of foundationalSkills)addTasks(sub(category,skill),rows)
 }else addTasks(category,tasks.filter(t=>t.group===k))
}
const real=group('Real Robot Tasks')
add(real,'real','Real Robot Tasks',()=>
p('The four transfer tasks use the same success criteria in simulation and on the real Unitree G1. Starting positions and orientations vary over comparable ranges in both settings.')+
p('Each task page shows the starting state, success criteria and results for each policy.')+
'<div class="pair">'+fig('s2r_cabinet_sim','Cabinet Closing · simulation')+fig('s2r_cabinet_real','Cabinet Closing · real G1')+'</div>'+
p('In zero-shot transfer, the robot runs a policy trained in simulation without any further training on real examples. For Basket Transport, Chair Positioning and Cabinet Closing, each policy was trained on 100 simulated demonstrations per task. Pedal-Bin Disposal also compares training on ten real demonstrations with fine-tuning a simulation checkpoint on those ten demonstrations.')+
p('Across the nine zero-shot policy–task pairs for the three foundational tasks, the mean success rate on hardware was 23.1 percentage points lower than in simulation. Policies that scored higher in simulation generally scored higher on the robot as well (Pearson correlation 0.910). See '+cite(22,'Table 13')+'.')+
h('Real robot tasks')+subhead('Unitree G1')+bullets(realIds.map(id=>link('real-'+find(id).id,find(id).title))),'Overview')
const g1=sub(real,'Unitree G1')
function realMedia(t,i){
 const still=fig('real'+i,'Figure 11. '+t.title+' on the real Unitree G1.')
 const key='real-'+t.id
 if(!pics[key])return still
 return '<figure class="real-demo"><video controls muted playsinline preload="metadata" aria-label="'+esc(t.title)+' on the real Unitree G1" poster="'+pics[key]+'" data-clip="'+key+'"></video>'+
 '<figcaption>Unitree G1 · '+esc(t.title)+'</figcaption></figure>'+
 '<details class="extra-view"><summary>View the task sequence from Figure 11</summary>'+still+'</details>'
}
realIds.forEach((id,i)=>{
 const t=find(id),few=i===3
 add(g1,'real-'+t.id,t.title,()=>realMedia(t,i)+
 meta({'Language instruction':t.realGoal,'Description':t.initial+' '+t.steps.join(' '),'Platform':'Real robot','Embodiment':'G1-Inspire','Transfer setting':few?'Zero-shot and few-shot transfer':'Zero-shot transfer','Simulation':taskLink(id)})+
 h('Success criteria')+p(few?'The robot picks up the chip canister, presses the pedal and drops the canister into the bin.':t.score)+
 p('For the zero-shot test, the real G1 runs the simulation checkpoint without further training. The policy receives images from D455 cameras on the head and chest every 0.4 seconds. The controller converts the predicted motion into body commands every 20 milliseconds. See '+cite(21,'Appendix F.1')+' for the deployment settings.')+h('Results')+p('Success rates are calculated over 50 trials per policy and setting. Bold marks the highest rate in each column.'+(few?' The columns describe how each policy was trained before deployment on G1. <strong>Sim only</strong> uses 100 simulated demonstrations, <strong>10 Real</strong> uses ten real demonstrations, and <strong>Sim+10 Real</strong> fine-tunes the simulation checkpoint on those same ten demonstrations.':''))+
 (i===0||i===2?'<div class="pair">'+fig('s2r_'+(i?'cabinet':'basket')+'_sim','Simulation')+fig('s2r_'+(i?'cabinet':'basket')+'_real','Real G1')+'</div>':'')+
 (few?numeric(['Policy','Sim only','10 Real','Sim+10 Real'],Object.entries(board.sim2real.few_shot.results).map(([k,v])=>[policy(k),v.zero_shot,v.real10,v.sim_real10])):numeric(['Policy','Simulation','Real G1'],Object.entries(board.sim2real.zero_shot.results).map(([k,v])=>[policy(k),v[id].sim,v[id].real])))+
 p(cite(22,'Real-world deployment, Table 13')+' &nbsp; · &nbsp; '+link('results/1','Simulation results')))
})

const comm=group('Community')
function communityGroup(key,title,group){
 const label='Humanoid World '+group+' on '+title
 return '<figure><figcaption>'+title+'</figcaption><button type="button" class="community-qr" aria-label="Enlarge QR code for '+label+'"><span class="qr-frame qr-'+key+'"><img src="'+pics['community-'+key]+'" alt="Scan to join the '+label+'"></span></button></figure>'
}
add(comm,'community','Community',()=>p('Scan a QR code to join the Humanoid World community.')+
 '<div class="community-groups">'+communityGroup('whatsapp','WhatsApp','community')+communityGroup('wechat','WeChat','group 1')+'</div>')
const rank=group('Leaderboard')
add(rank,'results','Leaderboard',()=>p('Compare the six policies on the standard and generalization tests in '+cite(9,'Tables 3 and 4')+'. See '+link('simulation','Simulation Tasks')+' for the task index and scoring criteria. Each cell shows the percentage of successful trials. Bold marks the highest rate for that task, including ties.')+
h('Standard evaluation in simulation')+p('Table 3 reports success rates over 50 trials per policy and task. The mean weights all ten tasks equally.')+matrix(false)+p('For a breakdown of success rates across the seven stages of '+link('cross-room-bottle-retrieval','Cross-Room Bottle Retrieval')+', see '+cite(17,'Table 10')+'.')+
h('Generalization evaluation in simulation')+p('Each cell shows the pooled success rate across the '+link('randomization','five generalization categories')+'. Select a task for the results by category.')+matrix(true)+
h('Real-robot evaluation')+p('The '+link('real','real-robot evaluation')+' covers four tasks on Unitree G1.')+p(ext(leader,'Humanoid World leaderboard'))+h('Simulation and real-world results')+p('Each policy ran 50 trials per setting. The first three tasks measure zero-shot transfer. Pedal-Bin Disposal also measures the effect of fine-tuning on ten real demonstrations.')+bullets(realIds.map(id=>link('real-'+find(id).id,find(id).title)))+refs(cite(22,'Table 13'),link('submission','Reporting Results')))
function matrix(general){
 const ids=general?board.generalization.tasks:board.tasks.map(t=>t.id)
 const rows=ids.map(k=>[taskLink(k),...board.policies.map(v=>general?pooled(board.generalization.results[v.id][k]):board.simulation.results[v.id][k])])
 if(!general)rows.push(['Mean',...board.policies.map((v,i)=>(rows.reduce((s,r)=>s+r[i+1],0)/rows.length).toFixed(1))])
 return table(['Task',...board.policies.map(v=>policy(v.id))],rows.map(r=>r.map((n,i)=>!i?n:+n===Math.max(...r.slice(1).map(Number))?'<strong class="highest">'+n+'%</strong>':n+'%')),true)
}
function branch(g,level=0){return g.map(v=>v.children?'<details '+(level?'':'open')+'><summary>'+(level?'':glyph(v.name))+'<span>'+v.name+'</span></summary><div>'+branch(v.children,level+1)+'</div></details>':link(v.id,v.label)).join('')}
function heading(a){
 if(a.id==='home')return '<div class="title"><h1 class="paper-heading"><img class="paper-wordmark" src="../assets/logos/humanoid-world.png" width="1398" height="194" alt="Humanoid World:"><span class="paper-subtitle">A Comprehensive Benchmark for Humanoid <span style="white-space:nowrap">Loco-Manipulation</span> from Simulation to the Real World</span></h1></div>'
 const par=groups.find(g=>g.name===a.group),intro=par.children[0]
 if(intro===a)return '<div class="title overview-title"><h1>'+a.title+'</h1></div>'
 const path=['<a href="'+wikiURL('home')+'" aria-label="Home">'+glyph('Home')+'</a>',link(intro.id,par.name)]
 function ancestors(node){
  if(node===a)return []
  for(const child of node.children||[]){
   const trail=ancestors(child)
   if(trail)return [esc(node.name),...trail]
  }
 }
 path.push(...(ancestors(par)||[]).slice(1))
 return '<div class="title"><div class="crumb">'+path.join('<i aria-hidden="true"></i>')+'</div><h1>'+a.title+'</h1></div>'
}
function pageMarkup(a){
 const idx=order.indexOf(a.id),before=page[order[idx-1]],after=page[order[idx+1]]
 return heading(a)+'<article>'+a.body()+'</article><footer>'+(before?'<a href="'+wikiURL(before.id)+'"><small>← Previous</small>'+before.label+'</a>':'')+(after?'<a class="next" href="'+wikiURL(after.id)+'"><small>Next →</small>'+after.label+'</a>':'')+'</footer>'
}
const sun='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>',moon='<svg viewBox="0 0 24 24"><path d="M20 14a9 9 0 0 1-10-11 9 9 0 1 0 10 11z"/></svg>'
function theme(v){document.documentElement.classList.toggle('dark',v);$('#theme').innerHTML=v?moon:sun;try{localStorage.setItem('hw-theme-v2',v?'dark':'light')}catch{}}
let dark=false;try{dark=localStorage.getItem('hw-theme-v2')==='dark'}catch{}
theme(dark);$('#theme').onclick=()=>theme(!document.documentElement.classList.contains('dark'))
function menu(v){$('#side').classList.toggle('open',v);$('#menu').setAttribute('aria-expanded',v);$('#shade').hidden=!v}
$('#menu').onclick=()=>menu(!$('#side').classList.contains('open'));$('#shade').onclick=()=>menu(false)
let active='',heads=[],anchors=[],walkObserver
function highlight(){
 let n=0
 heads.forEach((e,i)=>{if(e.getClientRects().length&&e.getBoundingClientRect().top<116)n=i})
 if(scrollY>0&&scrollY+innerHeight>=document.documentElement.scrollHeight-2)n=heads.findLastIndex(e=>e.getClientRects().length)
 for(const items of [anchors,all('.mobile-toc a')])items.forEach((a,i)=>{
  a.classList.toggle('here',n===i)
  if(n===i)a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 })
}
window.addEventListener('scroll',highlight,{passive:true})
const tableFit=new ResizeObserver(entries=>{
 for(const {target:box} of entries){
  if(!box.isConnected)continue
  const firstRow=box.querySelector('.numeric tbody tr:has(.measure)')
  if(firstRow){
   const widths=Array.from(firstRow.cells).slice(1).map(cell=>cell.clientWidth-20)
   box.style.setProperty('--bar-length',Math.max(12,Math.min(92,...widths))+'px')
  }
  const overflow=box.scrollWidth>box.clientWidth+2
  box.previousElementSibling.hidden=!overflow
  box.classList.toggle('overflow',overflow)
  if(overflow)box.tabIndex=0
  else box.removeAttribute('tabindex')
 }
})
function finishTables(){
 tableFit.disconnect()
 for(const box of all('article .table')){
   let hint=document.createElement('div')
   hint.className='pan-hint'
   hint.hidden=true
   hint.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12h20M7 7l-5 5 5 5m10-10 5 5-5 5"/></svg>Scroll for more columns'
   box.before(hint)
   tableFit.observe(box)
 }
}
function finishExamples(){
 for(const inline of all('article code')){
  const value=inline.textContent
  if(value.includes('/'))inline.innerHTML=esc(value).replaceAll('/','/<wbr>')
 }
 for(const block of all('.code')){
  const pre=block.querySelector('pre'),label=block.querySelector('.codebar span').textContent
  if(label==='BibTeX')continue
  block.classList.add(label==='Shell'?'shell':'layout')
  if(label==='Shell'){
   const text=pre.textContent
   const display=text.includes("<<'PY'")?text:text.split('\n').map(line=>line.length>58?line.replace(/ (?=--[\w-]+|evaluation\.task_suites\.)/g,' '+String.fromCharCode(92)+'\n  '):line).join('\n')
   pre.innerHTML=esc(display).replace(/^(bash|python|\.venv_sim\/bin\/python)/gm,'<span class="cmd">$1</span>').replace(/(--[\w-]+)/g,'<span class="flag">$1</span>')
  }
  pre.tabIndex=0
 }
}
function show(){
 const id=$('#content').dataset.page,section=location.hash.match(/^#heading-(\d+)$/)?.[1]
 const a=page[id]
 menu(false);$('#finder').close()
 if(active!==id){
 walkObserver?.disconnect()
 for(const film of all('article video'))film.pause()
 active=id;
 document.title=a.title+' | Humanoid World Wiki'
 $('.document').classList.toggle('home',id==='home')
 heads=all('main h1,article h2,article h3')
 $('aside').innerHTML=heads.length<2||id==='home'?'':'<strong>On this page</strong>'+heads.map((e,i)=>{e.id='heading-'+i;return link(id+(i?'/'+i:''),i?e.textContent:'Overview')}).join('')
 anchors=all('aside a')
 anchors.forEach((anchor,i)=>{if(heads[i].tagName==='H3')anchor.classList.add('nested')})
 if(id!=='home'&&heads.length>1){
   const toc=document.createElement('details')
   toc.className='mobile-toc'
   toc.innerHTML='<summary>On this page</summary><div>'+anchors.map(a=>a.outerHTML).join('')+'</div>'
   toc.onclick=e=>{if(e.target.closest('a'))toc.open=false}
   $('.title').append(toc)
 }
 for(const t of all('.table')){
   const control=t.querySelector('table')
   if(control.classList.contains('numeric')){
     for(const cell of control.querySelectorAll('td:has(strong)'))cell.classList.add('best')
   }
 }
 if(id==='assets')enableAssets()
 if(id==='simulation'){
   const input=$('.filter'),total=$('#total')
   const bar=document.createElement('div')
   bar.className='catalog-filter'
   input.before(bar)
   bar.append(input,total)
 }
 if(id==='policy')for(const fc of all('.robots figcaption')){
   const [robot,hand]=fc.textContent.split(' · ')
   fc.innerHTML='<strong>'+robot+'</strong><span>'+hand+'</span>'
 }
 if(id==='results')for(const tbl of all('article .numeric')){
   const final=tbl.rows[tbl.rows.length-1]
   if(final.cells[0].textContent==='Mean')final.classList.add('average')
 }
 finishTables()
 finishExamples()
 decorateWiki(id)

 all('#side a').forEach(m=>{if(m.getAttribute('href')===wikiURL(id)){m.setAttribute('aria-current','page');for(let n=m.parentElement;n;n=n.parentElement)if(n.tagName==='DETAILS')n.open=true
 if(m.getBoundingClientRect().bottom>innerHeight||m.getBoundingClientRect().top<65)$('#side').scrollTop+=m.getBoundingClientRect().top-innerHeight/2
 }else m.removeAttribute('aria-current')})
 const clips=all('video[data-clip]')
 const animate=!matchMedia('(prefers-reduced-motion: reduce)').matches
 if(id==='assets' && animate && 'IntersectionObserver' in window){
  walkObserver=new IntersectionObserver(entries=>{
   for(const entry of entries){
    const film=entry.target
    if(!film.isConnected)continue
    if(entry.intersectionRatio>=0.35){
     if(film.dataset.manual!=='paused')film.play().catch(()=>{})
    }else if(!film.paused&&!film.matches(':fullscreen')){
     film.dataset.autoPause='1'
     film.pause()
    }
   }
  },{threshold:[0,.35]})
 }
 for(const panel of all('details.extra-view'))panel.ontoggle=()=>{if(!panel.open)panel.querySelector('video')?.pause()}
 for(const v of all('article .camera-pair video, article .extra-view video'))v.addEventListener('play',()=>{
   for(const other of all('article video'))if(other!==v)other.pause()
 })
 for(const v of clips){
  if(id==='home')v.onerror=()=>{if(v.isConnected)v.outerHTML=p(ext(site+'#video','Watch the Humanoid World overview film on the project website'))}
  v.src=publicClips[v.dataset.clip]
  if(v.classList.contains('walkthrough')){
   v.muted=true
   v.addEventListener('pause',()=>{
    if(!v.dataset.autoPause)v.dataset.manual='paused'
    delete v.dataset.autoPause
   })
   v.addEventListener('play',()=>{delete v.dataset.manual})
   if(animate)walkObserver?.observe(v)
  }
 }
 if($('.filter'))$('.filter').oninput=e=>{
  let count=0
  const words=e.target.value.trim().toLowerCase().split(/\s+/)
  for(const s of all('article section')){
   let matches=0
   for(const row of s.querySelectorAll('li')){
    row.hidden=!words.every(word=>row.dataset.search.includes(word))
    if(!row.hidden)matches++
   }
   for(const family of s.querySelectorAll('.skill-group'))family.hidden=!family.querySelector('li:not([hidden])')
   s.hidden=!matches
   const i=heads.indexOf(s.querySelector('h3'))
   anchors[i].hidden=s.hidden
   const mobile=all('.mobile-toc a')[i]
   if(mobile)mobile.hidden=s.hidden
   count+=matches
  }
  $('#total').textContent=count+' task'+(count===1?'':'s')
  $('#no-tasks').hidden=count!==0
  highlight()
 }

 all('.code button').forEach(b=>b.onclick=async()=>{const el=b.parentElement.nextElementSibling;try{await navigator.clipboard.writeText(el.textContent);b.textContent='Copied'}catch{let r=document.createRange();r.selectNodeContents(el);window.getSelection().removeAllRanges();window.getSelection().addRange(r);b.textContent='Selected'}setTimeout(()=>b.textContent='Copy',2000)})
 if(id==='community')for(const button of all('.community-qr')){
  button.onclick=()=>{
   const zoom=$('#zoom')
   zoom.append(button.firstElementChild.cloneNode(true))
   zoom.showModal()
  }
 }
 all('figure>img').forEach(im=>{im.onclick=()=>{$('#zoom img').src=im.src;$('#zoom img').alt=im.alt;$('#zoom').showModal()};im.onkeydown=e=>{if(e.key==='Enter')im.click()}})
 }
 if(section&&heads[+section]){if(!heads[+section].getClientRects().length&&$('.filter')){$('.filter').value='';$('.filter').dispatchEvent(new Event('input'))}heads[+section].scrollIntoView();}else window.scrollTo(0,0)
 for(const h of heads)h.classList.toggle('jumped',!!section&&h===heads[+section])
 highlight()
}
$('#zoom').onclick=()=>$('#zoom').close()
$('#zoom').onclose=()=>$('#zoom .qr-frame')?.remove()
addEventListener('hashchange',show)
document.addEventListener('click',e=>{let a=e.target.closest('a');if(a?.classList.contains('skip')){e.preventDefault();$('#content').focus();window.scrollTo(0,0);return}if(a&&a.hash===location.hash&&a.getAttribute('href').startsWith('#')){e.preventDefault();show()}})
const finder=$('#finder'),search=$('#query')
function markWords(value,words){
 const text=String(value),lower=text.toLowerCase()
 let out='',i=0
 while(i<text.length){
  const term=words.find(w=>w&&lower.startsWith(w,i))
  if(term){out+='<mark>'+esc(text.slice(i,i+term.length))+'</mark>';i+=term.length}
  else out+=esc(text[i++])
 }
 return out
}
const excerpts=Object.create(null)
function searchNow(){
 let q=search.value.trim().toLowerCase(),words=q.split(/\s+/)
 let found=order.filter(id=>words.every(w=>textIndex[id].includes(w)))
 if(q)found.sort((a,b)=>Number(page[b].title.toLowerCase().includes(q))-Number(page[a].title.toLowerCase().includes(q)))
 $('#matches').innerHTML=found.map(id=>{
  const a=page[id],header=(a.group+' '+a.title).toLowerCase()
  const hit=words.find(w=>w&&!header.includes(w))
  let detail=''
  if(hit){
   const plain=excerpts[id]
   const offset=plain.toLowerCase().indexOf(hit)
   if(offset!==-1){
    const start=Math.max(0,offset-38),end=offset+hit.length+66
    detail='<span class="excerpt">'+(start?'…':'')+markWords(plain.slice(start,end),words)+(end<plain.length?'…':'')+'</span>'
   }
  }
  return link(id,'<small>'+markWords(a.group,words)+'</small>'+markWords(a.title,words)+detail)
 }).join('')||'<p>No matching pages.</p>'
 $('#matches').scrollTop=0
}
function openSearch(){
 if(!Object.keys(textIndex).length)for(let id of order){
  const a=page[id],content=document.createElement('template')
  content.innerHTML=a.body().replace(/<[^>]*>/g,' ')
  excerpts[id]=content.content.textContent.replace(/\s+/g,' ').trim()
  textIndex[id]=[a.group,a.title,a.label,excerpts[id],({'bimanual-pouring':'water pouring','rice-ball-into-microwave':'microwave loading','light-bulb-installation':'light bulb installation'})[id]||''].join(' ').toLowerCase()
 }
 search.value='';searchNow();finder.showModal();search.focus()
}
$('#search').onclick=openSearch;$('#dismiss').onclick=()=>finder.close()
finder.onclick=e=>{if(e.target===finder||e.target.closest('a'))finder.close()}
search.oninput=searchNow
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false);if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!finder.open)openSearch()}
 if(finder.open){if(e.key==='Enter'&&document.activeElement===search){e.preventDefault();$('#matches a')?.click()}if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();let a=all('#matches a'),idx=a.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1);if(idx<0)search.focus();else a[idx]?.focus()}}})
show()
