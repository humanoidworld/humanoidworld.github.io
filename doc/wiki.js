const DATA={"tasks":[{"id":"bread-into-microwave","title":"Bread into Microwave","skill":"Pick-and-Place","robot":"G1","group":"foundational","initial":"The bread rests on a table. The microwave door is open.","steps":["Pick up the bread and carry it to the microwave. Guide it through the opening, place it in the target area and release it."],"score":"Bread inside, left hand released, door kept open, props stationary and robot standing. Does not enforce release by both hands.","goal":"Pick up the bread from the desk and put it into the open microwave.","realGoal":null,"cameras":{"episode":"episode_000000.mp4"},"realScore":"The bread rests entirely within the target area inside the microwave.","key":"a1_bread_microwave","scene":"eai_room_fridge_001","budget":"60","dataset":"humanoid-benchmark/a1-bread-microwave","contract":"g1_sonic_cmd","config":"configs/tasks/a1_bread_microwave.yaml","counts":{"plain":50,"A":100,"B":50,"C":50,"D":50,"E":50}},{"id":"shelf-box-retrieval","title":"Shelf Box Retrieval","skill":"Pick-and-Place","robot":"G1","group":"foundational","initial":"The carton sits in the second cubby on the left. The target table is beneath the window.","steps":["Pull the carton out of the cubby, carry it to the window and place it upright on the tabletop. Release both hands."],"score":"Table support, projection coverage, release, foot checks and standing. Upright angle is recorded without a pass threshold.","goal":"Grasp the carton in the second left cubby, pull it out, and place it upright on the table beneath the window.","realGoal":null,"cameras":{"episode":"episode_000000.mp4"},"realScore":"The carton contacts only the allowed window tabletops, with at least 80% of its footprint supported on one of them. Both hands release it. Foot drift stays within 25 mm during the landing check and pelvis height stays at or above 0.68 m.","key":"a11","scene":"task_scan_040","budget":"60","dataset":"humanoid-benchmark/a11-cabinet-to-window-table","contract":"a11_grasp","config":"","counts":{"plain":10,"A":10,"B":10,"C":10,"D":10,"E":20}},{"id":"basket-transport","title":"Basket Transport","skill":"Pick-and-Place","robot":"G1","group":"foundational","initial":"The basket rests on a small round table near a long desk.","steps":["Grasp the handle with the right hand, lift the basket while walking and set it down on the desk. Release the handle and withdraw the hand diagonally upward."],"score":"Target table carries load, no competing support or right-hand load, props static at the required terminal sample.","goal":"Grasp the basket handle with the right hand from the v10 round table, walk while raising it, place and release it on the long desk, then withdraw the open right hand diagonally backward and upward without an additional downward arm return.","realGoal":"Carry the basket from the small table to the large table.","cameras":{"episode":"episode_000000.mp4"},"realScore":"The basket rests on the desk after release.","key":"a20_basket","scene":"eai_room_fridge_001","budget":"60","dataset":"humanoid-benchmark/a20-basket-transfer-pre-reach-trim-expert-v2","contract":"g1_sonic_dfx6","config":"configs/tasks/example_transfer_basket.yaml","counts":{"plain":50,"A":100,"B":50,"C":50,"D":50,"E":50}},{"id":"cup-on-tray-placement","title":"Cup-on-Tray Placement","skill":"Pick-and-Place","robot":"G1","group":"foundational","initial":"An empty cup with a wide base and a tray are on the same table.","steps":["Grasp the cup around its body, lift it and position it above the target area on the tray. Lower it upright and withdraw the hand."],"score":"Tray contact, position, tilt, stability, robot clear and related physical checks. Velocity is sampled at the end.","goal":"Pick up the upright empty tumbler and place it upright in the tray on the same table.","realGoal":null,"cameras":{"episode":"episode_000000.mp4"},"realScore":"The cup remains upright and stable in the target area after release.","key":"a2","scene":"eai_room_fridge_001","budget":"60","dataset":"humanoid-benchmark/a2-cup-to-tray","contract":"g1_sonic_cmd","config":"configs/tasks/a2_cup_to_tray.yaml","counts":{"plain":50,"A":100,"B":50,"C":50,"D":50,"E":50}},{"id":"umbrella-stand-insertion","title":"Umbrella Stand Insertion","skill":"Pick-and-Place","robot":"G1","group":"foundational","initial":"The robot starts with a closed umbrella in its right hand.","steps":["Walk around the shoe cabinet. Insert the umbrella tip first and release it once it is inside the stand."],"score":"Tip inside and below rim, tool and stand angles, standing, right finger opening as release proxy.","goal":"Walk around the shoe cabinet to the umbrella stand, put the umbrella into the stand tip first and let go.","realGoal":null,"cameras":{"episode":"episode_000000.mp4"},"realScore":"The umbrella stands upright in the stand.","key":"a30","scene":"hws_079","budget":"30","dataset":"humanoid-benchmark/a30-umbrella-stand","contract":"g1_sonic_cmd","config":"configs/tasks/a30.yaml","counts":{"plain":50,"A":100,"B":50,"C":50,"D":50,"E":50}},{"id":"cargo-loading","title":"Cargo Loading","skill":"Whole-Body Carrying","robot":"G1","group":"foundational","initial":"A carton rests on the floor beside a low platform trolley.","steps":["Press both open palms against opposite sides of the carton. Lift it onto the trolley deck, then withdraw both hands."],"score":"Box centred over platform with height, load, tilt, release, stationary trolley and standing conditions for five consecutive samples.","goal":"Clamp the floor carton between both open palms, lift it, and put it on the low platform trolley's deck.","realGoal":null,"cameras":{"episode":"episode_000000.mp4"},"realScore":"The carton rests stably on the trolley deck after release.","key":"a5_box_trolley","scene":"factory_equipment_room_001","budget":"75","dataset":"humanoid-benchmark/a5-box-to-trolley-expert-v2","contract":"g1_sonic_cmd","config":"configs/tasks/box_to_trolley_v2_factory.yaml","counts":{"plain":50,"A":100,"B":50,"C":50,"D":50,"E":50}},{"id":"trolley-pushing","title":"Trolley Pushing","skill":"Push and Pull","robot":"G1","group":"foundational","initial":"A purple platform trolley stands near a cardboard box.","steps":["Approach with open hands and grasp the handle with both hands. Push straight ahead until the platform is alongside the box. Stop, release the handle and withdraw both hands."],"score":"Alignment within 10 cm, lateral displacement within 15 cm, remaining physical checks except release. The runner uses 5 and 8 cm internally.","goal":"Walk naturally to the purple platform trolley with open hands, approach its handle slowly and directly, grasp with both hands, then push straight until the platform is alongside the cardboard box ahead and to the side, stop, open both hands and withdraw slightly from the handle.","realGoal":null,"cameras":{"episode":"episode_000000.mp4"},"realScore":"The trolley stops alongside the box. The evaluator checks alignment, lateral drift, hand contact, balance and disturbance to nearby objects.","key":"a10_trolley","scene":"eai_room_fridge_001","budget":"45","dataset":"humanoid-benchmark/a10-trolley-push-expert-v3","contract":"g1_sonic_dfx6","config":"configs/tasks/trolley_push.yaml","counts":{"plain":50,"A":100,"B":50,"C":50,"D":50,"E":50}},{"id":"chair-positioning","title":"Chair Positioning","skill":"Push and Pull","robot":"G1","group":"foundational","initial":"The chair is angled away from the table and extends beyond its edge.","steps":["Grasp the chair back with both hands. Step behind the chair to straighten it, then walk forward and push it under the table."],"score":"Sustained two-hand grip, forward push, insertion, support, upright pose, release and settling. Centring and yaw checks are disabled.","goal":"Establish and verify a stable two-hand grasp around the chair back, straighten it by stepping into position behind it, then walk forward to push it under the table.","realGoal":"Straighten the chair and push it under the table.","cameras":{"episode":"episode_000000.mp4"},"realScore":"The chair is under the table within the specified position and orientation tolerances.","key":"b5","scene":"eai_room_fridge_001","budget":"60","dataset":"humanoid-benchmark/b5-chair-push-standing-start-expert-v1","contract":"g1_sonic_dfx6","config":"configs/examples/b5_policy_evaluation/base_task.yaml","counts":{"plain":50,"A":100,"B":50,"C":50,"D":50,"E":50}},{"id":"fridge-opening","title":"Fridge Opening","skill":"Articulation","robot":"G1","group":"foundational","initial":"The robot starts near the refrigerator with empty hands. The upper door is closed.","steps":["Approach the refrigerator and align the right hand with the handle. Pull along the hinge arc, adjusting stance as the door opens. Release the handle and retract the hand."],"score":"Right handle contact and opening beyond 50 degrees. Does not establish withdrawal or that the door remains open.","goal":"Walk to the refrigerator, pull its upper door open with your right hand, release the handle and pull your hand back.","realGoal":null,"cameras":{"episode":"episode_000000.mp4"},"realScore":"The door reaches the configured opening angle, the robot has released the handle, and the door stays open.","key":"a3","scene":"eai_room_fridge_001","budget":"30","dataset":"humanoid-benchmark/a3-fridge-open-expert-v4","contract":"g1_sonic_cmd","config":"configs/tasks/a3.yaml","counts":{"plain":50,"A":100,"B":50,"C":50,"D":50,"E":50}},{"id":"cabinet-closing","title":"Cabinet Closing","skill":"Articulation","robot":"G1","group":"foundational","initial":"The cabinet door is open.","steps":["Approach the cabinet and position the right hand against the door. Push the door along its hinge arc until it closes, then retract the hand."],"score":"The policy branch uses final angle below two degrees. Right palm use and withdrawal are not required.","goal":"Use the right hand to close the open cabinet door, then withdraw.","realGoal":"Use the right hand to close the open cabinet door, then withdraw.","cameras":{"episode":"episode_000000.mp4"},"realScore":"The cabinet door is closed at the end of the trial.","key":"a7","scene":"eai_room_fridge_001","budget":"30","dataset":"humanoid-benchmark/a7-cabinet-close-expert-v4","contract":"g1_sonic_cmd","config":"configs/tasks/a7.yaml","counts":{"plain":50,"A":100,"B":50,"C":50,"D":50,"E":50}},{"id":"drawer-closing","title":"Drawer Closing","skill":"Articulation","robot":"G1","group":"foundational","initial":"The top drawer is open.","steps":["Approach the cabinet, push the top drawer closed and withdraw both hands."],"score":"Contact, closed gap held for 0.3 s, hands withdrawn, other drawers and cabinet stable, standing.","goal":"Walk to the cabinet beside the worktop and close its pulled-out top drawer. Approach with both hands open, raising the left hand on the way, stop square in front of the cabinet, lay the open hand on the drawer front and push it home in one motion, then take the hand away and stand. Keep the pushing hand visible in the head or torso camera.","realGoal":null,"cameras":{"episode":"episode_000000.mp4"},"realScore":"","key":"a29_drawer","scene":"eai_room_fridge_001","budget":"30","dataset":"humanoid-benchmark/a29-drawer-close-black-marble-30hz-v2","contract":"g1_sonic_cmd","config":"configs/tasks/a20_drawer_close.yaml","counts":{"plain":50,"A":100,"B":50,"C":50,"D":50,"E":50}},{"id":"microwave-knob-turning","title":"Microwave Knob Turning","skill":"Switch Operation","robot":"G1","group":"foundational","initial":"The microwave door is closed and the power knob starts at Min.","steps":["Approach the microwave and grasp the power knob with the right hand.","Turn it to Med and release it while standing."],"score":"The instruction and score both target Med. The first qualifying frame requires 90 ± 10 degrees, the right hand off the dial and the robot standing.","goal":"Turn the microwave's power knob to Med.","realGoal":null,"cameras":{"episode":"episode_000000.mp4"},"realScore":"","key":"a8","scene":"hws_079_a8","budget":"30","dataset":"humanoid-benchmark/a8-microwave-knob-trim-expert-v1","contract":"g1_sonic_cmd","config":"configs/tasks/a8.yaml","counts":{"plain":50,"A":100,"B":50,"C":50,"D":50,"E":50}},{"id":"black-garment-collection","title":"Black Garment Collection","skill":"Deformable Manipulation","robot":"G1","group":"foundational","initial":"A black garment hangs on the clothes stand. The laundry hamper is nearby.","steps":["Approach the stand and grasp the black garment with the right hand.","Lift it off the hanger, move it over the hamper and release it."],"score":"Black garment free, at least half of vertices inside the hamper outline and hands clear. B2 uses the displaced hamper.","goal":"Walk to the clothes stand, take the black garment off the hanger with the right hand and drop it into the laundry hamper.","realGoal":null,"cameras":{"episode":"episode_000000.mp4"},"realScore":"At least half the garment lies within the hamper outline. The stand, hamper and side table each move less than 0.1 cm.","key":"b7_black","scene":"eai_room_fridge_001","budget":"45","dataset":"humanoid-benchmark/b7-black-clothes-hamper","contract":"g1_sonic_dfx6","config":"","counts":{"plain":50,"A":100,"B":50,"C":50,"D":50,"E":50}},{"id":"table-wiping","title":"Table Wiping","skill":"Dexterous Manipulation","robot":"G1","group":"foundational","initial":"A flat cleaning block lies on a table with a marked stain.","steps":["Align the wrist with the block and stop before closing the hand. Wipe across the stain at a 45° angle in the overhead view. Return the block to the tabletop and release it."],"score":"Grasp, full stain removal, release after cleaning, other props static and robot standing. Contact time contributes to removal.","goal":"Approach the flat block with a naturally aligned wrist, stop before closing the hand, wipe sideways at a top-view 45-degree heading, then set the block on the tabletop and release it.","realGoal":null,"cameras":{"episode":"episode_000000.mp4"},"realScore":"The stain is fully removed, the tool is released after cleaning, all other props remain stationary and the robot stays upright.","key":"b8","scene":"eai_room_fridge_001","budget":"60","dataset":"humanoid-benchmark/b8-table-wipe-expert-v1","contract":"g1_sonic_dfx6","config":"configs/tasks/b8.yaml","counts":{"plain":50,"A":100,"B":50,"C":50,"D":50,"E":50}},{"id":"garment-unhanging","title":"Garment Unhanging","skill":"Deformable Manipulation","robot":"G1","group":"foundational","initial":"The garment hangs on a rack.","steps":["Grasp the garment, lift it clear of the hanger and maintain a stable grasp."],"score":"Garment held clear of rack and floor, rack upright, robot standing. Compare only runs using the same grip assistance.","goal":"Walk to the drying rack by the window and take the hanging garment down.","realGoal":null,"cameras":{"episode":"episode_000000.mp4"},"realScore":"The garment is detached from the hanger and remains in the robot’s grasp.","key":"a4","scene":"sharpa90_laundry_075","budget":"60","dataset":"humanoid-benchmark/a4-garment-off-rack-expert-v1","contract":"g1_sonic_cmd","config":"configs/tasks/a4.yaml","counts":{"plain":50,"A":100,"B":50,"C":50,"D":50,"E":50}},{"id":"garment-collection","title":"Green Garment Collection","skill":"Deformable Manipulation","robot":"G1","group":"foundational","initial":"The green garment hangs on the EKRAR stand beside a beige hamper and a side table.","steps":["Lift the green garment clear of the stand with the right hand. Move it over the hamper and release it without shifting the surrounding furniture."],"score":"Same geometric rule for the green garment. Recompute B2 after the coordinate correction.","goal":"Walk around the right side of the black side table to the clothes stand, take the green garment off the hanger with the right hand and drop it into the laundry hamper.","realGoal":null,"cameras":{"episode":"episode_000000.mp4"},"realScore":"At least half the garment lies within the hamper outline. The stand, hamper and side table each move less than 0.1 cm.","key":"b7_green","scene":"eai_room_fridge_001","budget":"45","dataset":"humanoid-benchmark/b7-green-clothes-hamper","contract":"g1_sonic_dfx6","config":"","counts":{"plain":50,"A":100,"B":50,"C":50,"D":50,"E":50}},{"id":"pedal-bin-opening","title":"Pedal-Bin Opening","skill":"Foot and Multi-Contact","robot":"G1","group":"foundational","initial":"The bin lid is closed. The robot starts with empty hands.","steps":["Approach the bin, align the left foot with the pedal and press down while maintaining balance."],"score":"Lid open at least 45 degrees for a second, left foot on pedal, pedal angle, standing and pelvis speed checks at verdict time.","goal":"Walk to the pedal bin and step on its pedal with the left foot to open the lid.","realGoal":null,"cameras":{"episode":"episode_000000.mp4"},"realScore":"The pedal is depressed and the lid reaches the target opening angle.","key":"a9","scene":"eai_room_fridge_001","budget":"60","dataset":"humanoid-benchmark/a9-pedal-open-expert-v1","contract":"g1_sonic_cmd","config":"configs/tasks/a9.yaml","counts":{"plain":50,"A":100,"B":50,"C":50,"D":50,"E":50}},{"id":"parcel-carrying-through-doorway","title":"Parcel Carrying through a Doorway","skill":"Traversal","robot":"G1","group":"foundational","initial":"The robot holds a parcel in front of an open doorway.","steps":["Carry the parcel into the bedroom. Keep the parcel steady and avoid the door and frame until both the robot and the parcel clear the doorway."],"score":"Passage, clearance, retention, impact and posture checks. The impact limit is 100 N. Incidental contact can pass.","goal":"Carry the parcel through the open door into the bedroom without touching the door or its frame.","realGoal":null,"cameras":{"episode":"episode_000000.mp4"},"realScore":"The robot and parcel clear the doorway within 30 seconds. The robot stays upright and maintains the carry posture. The parcel stays within 5 cm of its initial wrist-relative position. The sum of monitored contact forces must never exceed 100 N.","key":"a12","scene":"task_scan_081","budget":"30","dataset":"humanoid-benchmark/a12-parcel-through-bedroom-door","contract":"g1_sonic_cmd","config":"configs/tasks/a12.yaml","counts":{"plain":10,"A":10,"B":10,"C":10,"D":10,"E":50}},{"id":"rice-ball-into-microwave","title":"Rice Ball into Microwave","skill":"Pick-and-Place, Articulation","robot":"G1","group":"long-horizon","initial":"A rice ball rests on a table. The microwave door is open.","steps":["Pick up the rice ball with the left hand and place it in the microwave. Withdraw the hand and close the door."],"score":"Rice ball in oven, release and door outcome. Does not require the instructed left hand to perform the pickup.","goal":"Pick up the rice ball with the left hand, put it into the microwave, and close the microwave door.","realGoal":null,"cameras":{"episode":"episode_000000.mp4"},"realScore":"The rice ball rests stably inside the microwave with the door closed.","key":"b1","scene":"eai_room_fridge_001","budget":"60","dataset":"humanoid-benchmark/b1-riceball-microwave-expert-v2-30hz","contract":"g1_sonic_dfx6","config":"configs/tasks/b1.yaml","counts":{"plain":50,"A":100,"B":50,"C":50,"D":50,"E":50}},{"id":"pedal-bin-disposal","title":"Pedal-Bin Disposal","skill":"Pick-and-Place, Foot and Multi-Contact","robot":"G1","group":"long-horizon","initial":"A chip canister stands on a trolley. The bin lid is closed.","steps":["Lift the canister from the trolley and carry it to the bin. Hold the pedal down with the left foot, release the canister into the bin and remove the foot from the pedal."],"score":"Can centre within bin bounds below rim, both hands clear. Does not require lid closure.","goal":"Pick up the chip barrel from the cart, walk to the pedal bin, step on its pedal and drop it in.","realGoal":"Carry the chip canister from the trolley to the bin, press the pedal and drop the canister inside.","cameras":{"episode":"episode_000000.mp4"},"realScore":"The center of the canister is inside the bin below the rim, with neither hand in contact.","key":"b6","scene":"eai_room_fridge_001","budget":"60","dataset":"humanoid-benchmark/b6-pedal-bin","contract":"g1_sonic_dfx6","config":"configs/tasks/b6.yaml","counts":{"plain":50,"A":100,"B":50,"C":50,"D":50,"E":50}},{"id":"two-cup-serving","title":"Two-Cup Serving","skill":"Pick-and-Place, Whole-Body Carrying","robot":"G1","group":"long-horizon","initial":"The tray and two mugs are on the bar island.","steps":["Lift the tray with both mugs, carry it to the booth table and set it down."],"score":"Tray corners, height, inclination, cups inside and upright, settling, release and standing. Support is inferred geometrically.","goal":"Carry the tray with the two mugs from the bar island to the booth table.","realGoal":null,"cameras":{"episode":"episode_000000.mp4"},"realScore":"","key":"b17_tray","scene":"office_break_bar_001","budget":"70","dataset":"humanoid-benchmark/b17-tray-carry-bar-expert-v2","contract":"g1_sonic_cmd","config":"configs/tasks/tray_carry_bar.yaml","counts":{"plain":50,"A":100,"B":50,"C":50,"D":50,"E":50}},{"id":"cross-room-bottle-retrieval","title":"Cross-Room Bottle Retrieval","skill":"Articulation, Traversal, Pick-and-Place","robot":"G1","group":"long-horizon","initial":"A tea bottle stands on the bathroom vanity. The target is the dining table in the next room.","steps":["Open the bathroom door by at least 30°.","Touch the bottle with one hand.","Lift the bottle 3 cm and hold it for 0.5 s.","Carry the bottle out of the bathroom.","Carry the bottle past the halfway point to the dining table.","Place the bottle upright on the table.","Release the bottle."],"score":"Upright bottle on table footprint and hands clear. The separate task reward tracks additional conditions.","goal":"Open the bathroom door, take the tea bottle from the bathroom vanity and put it on the dining table.","realGoal":null,"cameras":{"episode":"episode_000000.mp4"},"realScore":"The bottle stands upright on the dining table after release. The bathroom door may remain open.","key":"c6","scene":"kosmo_home_crossroom_001","budget":"120","dataset":"humanoid-benchmark/c6-bathroom-door-fetch-expert-v1","contract":"g1_sonic_dfx6","config":"configs/tasks/c6.yaml","counts":{"plain":50,"A":100,"B":50,"C":50,"D":50}}],"board":{"policies":[{"id":"act","name":"ACT","html":"ACT","family":"IL"},{"id":"fm_dit","name":"FM-DiT","html":"FM-DiT","family":"IL"},{"id":"flash","name":"FLASH","html":"FLASH","family":"IL"},{"id":"gr00t","name":"GR00T N1.7","html":"GR00T N1.7","family":"VLA"},{"id":"psi0","name":"Psi0","html":"&Psi;<sub>0</sub>","family":"VLA"},{"id":"fast_wam","name":"Fast-WAM","html":"Fast-WAM","family":"WAM"}],"sim2real":{"robot":"G1","trials":50,"zero_shot":{"tasks":["basket_transport","chair_positioning","cabinet_closing"],"results":{"gr00t":{"basket_transport":{"sim":88,"real":60},"chair_positioning":{"sim":58,"real":30},"cabinet_closing":{"sim":84,"real":78}},"psi0":{"basket_transport":{"sim":86,"real":54},"chair_positioning":{"sim":38,"real":16},"cabinet_closing":{"sim":76,"real":70}},"act":{"basket_transport":{"sim":86,"real":50},"chair_positioning":{"sim":26,"real":0},"cabinet_closing":{"sim":74,"real":50}}}},"few_shot":{"task":"pedal_bin_disposal","settings":[{"id":"sim","name":"Sim","detail":"Simulation success of the simulation-trained checkpoint"},{"id":"zero_shot","name":"Zero-shot","detail":"Simulation-trained checkpoint on the real robot"},{"id":"real10","name":"10 real","detail":"Trained on 10 real demonstrations only"},{"id":"sim_real10","name":"Sim + 10 real","detail":"Simulation-trained checkpoint fine-tuned on 10 real demonstrations"}],"results":{"gr00t":{"sim":66,"zero_shot":0,"real10":0,"sim_real10":40},"psi0":{"sim":64,"zero_shot":0,"real10":0,"sim_real10":20},"act":{"sim":16,"zero_shot":0,"real10":0,"sim_real10":0}}},"metrics":{"pearson":0.91,"mmrv":0.004,"gap":23.1,"pairs":9}}},"bib":"@article{humanoidworld,\n  title={{Humanoid World}: A Comprehensive Benchmark for Humanoid Loco-Manipulation from Simulation to the Real World},\n  author={Kuangji Zuo and Jiaqi Bai and Zhuoyuan Yu and Wenqi Liang and Chuhao Zhou and Bofan Lyu and Hengyu Dai and Junpeng Zhang and Tong Li and Yiyan He and Zhiqin Zhang and Fengrui Huang and Wenrui Hu and Daoyuan Zhu and Yuhang Zhang and Yuman Gao and Jindou Jia and Jiahua Dong and Jianfei Yang},\n  journal={arXiv preprint arXiv:2612.11498},\n  year={2026}\n}","authors":"<p class=\"paper-authors\"><span><a href=\"https://kuangjizuo.com/\">Kuangji Zuo</a><sup>1,*</sup>,</span> <span><a href=\"https://b1ue-jay.github.io/homepage/\">Jiaqi Bai</a><sup>1,*</sup>,</span> <span><a href=\"https://zhuoyuanyu.com/\">Zhuoyuan Yu</a><sup>1,*</sup>,</span> <span><a href=\"https://mhug.disi.unitn.it/people/wenqi-liang/\">Wenqi Liang</a><sup>2</sup>,</span> <span><a href=\"https://chuhaozhou99.github.io/Chuhao-Zhou/\">Chuhao Zhou</a><sup>1</sup>,</span> <span><a href=\"https://blyu413.github.io/\">Bofan Lyu</a><sup>1</sup>,</span> <span>Hengyu Dai<sup>1</sup>,</span> <span>Junpeng Zhang<sup>1</sup>,</span> <span>Tong Li<sup>1</sup>,</span> <span>Yiyan He<sup>1</sup>,</span> <span>Zhiqin Zhang<sup>1</sup>,</span> <span>Fengrui Huang<sup>1</sup>,</span> <span>Wenrui Hu<sup>1</sup>,</span> <span>Daoyuan Zhu<sup>1</sup>,</span> <span><a href=\"https://yuhangzhang.com/\">Yuhang Zhang</a><sup>1</sup>,</span> <span><a href=\"https://si-lhouette.github.io/\">Yuman Gao</a><sup>3</sup>,</span> <span><a href=\"https://jiajindou.com/\">Jindou Jia</a><sup>1</sup>,</span> <span><a href=\"https://scholar.google.com/citations?user=xrXqa8AAAAAJ\">Jiahua Dong</a><sup>1,†</sup>,</span> <span><a href=\"https://marsyang.site/\">Jianfei Yang</a><sup>1,4,†</sup></span></p>\n"},pics={"marslab":"media/marslab.png","ntu":"media/ntu.svg","eaic":"media/eaic.png","sharpa":"media/sharpa.svg","humanoid-world":"media/humanoid-world.png","s2r_basket_sim":"media/s2r_basket_sim.jpg","s2r_basket_real":"media/s2r_basket_real.jpg","s2r_cabinet_sim":"media/s2r_cabinet_sim.jpg","s2r_cabinet_real":"media/s2r_cabinet_real.jpg","real0":"media/real0.jpg","real1":"media/real1.jpg","real2":"media/real2.jpg","real3":"media/real3.jpg","v_texture":"media/v_texture.jpg","s_bin":"media/s_bin.jpg","g_wider":"media/g_wider.jpg","i_arm":"media/i_arm.jpg","c_office":"media/c_office.jpg","fresh-produce-market-poster":"media/fresh-produce-market-poster.jpg","furniture-showroom-poster":"media/furniture-showroom-poster.jpg","industrial-equipment-room-poster":"media/industrial-equipment-room-poster.jpg","open-plan-office-poster":"media/open-plan-office-poster.jpg","public-laundry-room-poster":"media/public-laundry-room-poster.jpg","residential-interior-poster":"media/residential-interior-poster.jpg","asset-inventory":"media/asset-inventory.jpg","asset-overview":"media/asset-overview.jpg","g1":"media/g1.jpg","h2":"media/h2.jpg","film_poster":"media/film_poster.jpg","community-whatsapp":"media/community-whatsapp.jpg","community-wechat":"media/community-wechat.jpg","fridge-opening":"media/fridge-opening.jpg","pair-fridge-opening":"media/pair-fridge-opening.jpg","cabinet-closing":"media/cabinet-closing.jpg","pair-cabinet-closing":"media/pair-cabinet-closing.jpg","trolley-pushing":"media/trolley-pushing.jpg","pair-trolley-pushing":"media/pair-trolley-pushing.jpg","basket-transport":"media/basket-transport.jpg","pair-basket-transport":"media/pair-basket-transport.jpg","table-wiping":"media/table-wiping.jpg","pair-table-wiping":"media/pair-table-wiping.jpg","chair-positioning":"media/chair-positioning.jpg","pair-chair-positioning":"media/pair-chair-positioning.jpg","garment-collection":"media/garment-collection.jpg","pair-garment-collection":"media/pair-garment-collection.jpg","pair-drawer-closing":"media/pair-drawer-closing.jpg","pair-shelf-box-retrieval":"media/pair-shelf-box-retrieval.jpg","pair-cup-on-tray-placement":"media/pair-cup-on-tray-placement.jpg","pair-bread-into-microwave":"media/pair-bread-into-microwave.jpg","pair-cargo-loading":"media/pair-cargo-loading.jpg","pair-microwave-knob-turning":"media/pair-microwave-knob-turning.jpg","pair-umbrella-stand-insertion":"media/pair-umbrella-stand-insertion.jpg","pair-garment-unhanging":"media/pair-garment-unhanging.jpg","pair-pedal-bin-opening":"media/pair-pedal-bin-opening.jpg","pair-parcel-carrying-through-doorway":"media/pair-parcel-carrying-through-doorway.jpg","pedal-bin-disposal":"media/pedal-bin-disposal.jpg","pair-pedal-bin-disposal":"media/pair-pedal-bin-disposal.jpg","pair-cross-room-bottle-retrieval":"media/pair-cross-room-bottle-retrieval.jpg","pair-rice-ball-into-microwave":"media/pair-rice-ball-into-microwave.jpg","pair-two-cup-serving":"media/pair-two-cup-serving.jpg","real-basket-transport":"media/real-basket-transport.jpg","real-cabinet-closing":"media/real-cabinet-closing.jpg","real-pedal-bin-disposal":"media/real-pedal-bin-disposal.jpg","pair-black-garment-collection":"media/pair-black-garment-collection.jpg","g1-c6":"media/g1-c6.png","g1-b7-green":"media/g1-b7-green.png"}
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
 'umbrella-stand-insertion':()=>side('M39 36l4 27q17 8 34 0l4-27Z')+top('M39 36c0-9 42-9 42 0s-42 9-42 0Z')+mint('M58 42 48 16l10 3 7-4 5 5 9-4-13 26Z')+p('M64 17V9q0-10 9-5l1 4M58 19l4 21m8-20-6 20M49 46l1 13m21-12-1 13')+sea('M94 20v20m-6-6 6 6 6-6'),
 'pedal-bin-opening':()=>bin+sea('M33 43V23m-5 5 5-5 5 5m51 36h9V51'),
 'pedal-bin-disposal':()=>bin+face('M93 10v24c0 4 16 4 16 0V10Z')+mint('M93 10c0-4 16-4 16 0s-16 4-16 0ZM93 17q8 3 16 0v12q-8 3-16 0Z')+dash('M100 41Q98 54 88 42T72 31')+sea('M79 27l-8 4 7 4'),
 'parcel-carrying-through-doorway':()=>side('M44 58V14L81 5l6 4v47l-6 3V12L50 20v39Z')+move(25,30,carton,1.1)+sea('M71 37h32m-6-6 6 6-6 6'),
 'cross-room-bottle-retrieval':()=>move(44,10,bottle)+dash('M39 58C4 44 29 25 39 27m45-4q30 5 5 29')+sea('M82 20l-5 4 6 3M88 45v8h8'),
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
 const art=scenes[key==='black-garment-collection'?'garment-collection':key]||scenes.issues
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
 if(section==='generalization-parameters')return file(id)+'#'+section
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
const idOf=t=>t.id.replaceAll("-","_")
const find=id=>tasks.find(t=>idOf(t)===id),taskLink=id=>link(find(id).id,find(id).title)

const realIds=['basket_transport','chair_positioning','cabinet_closing','pedal_bin_disposal']
const cats={'foundational':'Foundational Interaction Tasks','long-horizon':'Long-Horizon Compositional Tasks'}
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
'<div class="affiliations"><span><sup>1</sup> MARS Lab, Nanyang Technological University</span> <span><sup>2</sup> University of Trento</span> <span><sup>3</sup> Sharpa</span> <span><sup>4</sup> Singapore’s Embodied AI Centre</span></div><div class="notes">* Equal contribution &nbsp; · &nbsp; † Corresponding authors</div><div class="logos">'+logos+'</div>'+
'<div class="resources"><time datetime="2026-12-07">December 7, 2026</time>'+ext(paper,'arXiv')+ext(site,'Project page')+githubLink+hubLink+ext(leader,'Leaderboard')+'</div>'+
'<figure class="overview-film"><video controls playsinline preload="metadata" data-clip="promo" aria-label="Humanoid World overview film" poster="'+pics.film_poster+'"></video></figure>'+
'<section class="abstract" aria-label="Abstract">'+
p('Humanoid robots must coordinate locomotion, posture, and dexterous hand actions in everyday environments. Carrying a basket between tables or opening a refrigerator requires the robot to adapt to the room layout and the objects around it.')+
p('<strong>Humanoid World</strong> evaluates whole-body loco-manipulation in simulation and on real robots. The '+link('simulation','G1 simulation suite')+' includes 22 tasks. Policies use head and chest images and proprioception to control a Unitree G1 with INSPIRE hands.')+
p('The benchmark tests how policies respond to changes in appearance, spatial layout, object geometry, robot posture and room. The '+link('real','real-robot experiments')+' examine transfer from simulation to hardware.')+'</section>'+h('Citation')+code(bib))
const usage=group('Usage')
const gh='https://github.com/zuo-kuangji/Humanoid_benchmark',hf='https://huggingface.co/',org='humanoid-benchmark/'
const githubLink=ext(gh+'/tree/release/g1','GitHub'),assetURL=hf+'datasets/'+org+'HumanoidWorld_assets'
const mono=s=>'<code>'+esc(s)+'</code>',ref=(file,label)=>ext(gh+'/blob/release/g1/'+file,label||mono(file))
const subhead=t=>'<h3>'+t+'</h3>',bullets=a=>'<ul>'+a.map(s=>'<li>'+s+'</li>').join('')+'</ul>'
const taskRef=t=>ref('evaluation/tasks/g1/'+t.key+'.yaml',mono(t.key))
const entry=t=>link(t.id,t.title),dataset=t=>ext(hf+'datasets/'+t.dataset,esc(t.dataset.split('/')[1]))
const smoke='bash scripts/g1.sh --task a12 --policy ACT/a12_step5000 --category plain --n 1 --results results/a12-smoke'
const complete='bash scripts/g1.sh --task a12 --policy ACT/a12_step5000 --results results/a12-full\nbash scripts/g1.sh --summary --results results/a12-full'
const verify='bash scripts/g1.sh --all --policy-map evaluation/g1-asset-smoke.json --check'
const docs=[['install','Install the simulator, controller and baseline environments on Linux.'],['assets','Find the scene and object files for a task.'],['policy','Train a policy or connect your own model to the evaluator.'],['config','Choose task files, checkpoints, cases and output directories.'],['evaluation','Run the parcel task and read the report.'],['submission','Compare policies using coverage and success rate.']]
const directory=rows=>table(['Page','Use it for'],rows.map(([id,text])=>[link(id,page[id].title),text]))
add(usage,'usage','Usage',()=>p('Run a closed-loop evaluation on Unitree G1. Newton simulates the scene, SONIC controls the robot and a separate policy process predicts actions from two camera views and the robot state.')+
h('Recommended path')+list(['Start with '+link('install','Install & Download')+'. Keep the code and asset checkouts in adjacent directories.','Run '+link('evaluation','Quick Evaluation')+' with the included parcel checkpoint. Check the report before trying a new policy.','Select a task in '+link('simulation','Simulation Tasks')+'. Its page lists the success rule, scene and training data.','Choose a checkpoint or train one in '+link('policy','Policy Interface & Training')+'. Use '+link('config','Configurations')+' to select the same cases for each policy.','Compare '+link('submission','complete results')+'. Use '+link('parallel','parallel workers')+' to reduce elapsed time.'])+h('Pages')+directory(docs),'Overview')
add(usage,'install','Install & Download',()=>p(githubLink+' · '+ext(assetURL,'HumanoidWorld_assets')+' · '+ref('TESTING.md','Host checklist'))+
h('1. System requirements')+table(['Component','Requirements'],[
['Host','Linux x86-64, glibc 2.35 or later, Bash, GCC and Python 3.10 or later for setup. The installer uses the bundled Python 3.12 runtime.'],
['GPU','NVIDIA RTX-class GPU with at least 24 GB of memory and a CUDA 13 compatible driver.'],
['Graphics','Vulkan, OpenGL and X11 libraries, including libXft and libXss.'],
['Storage','About 200 GB plus space for results. Use a short path without spaces on a filesystem that supports symlinks.'],
['Tools','Git, Git LFS and uv. Configure Git access to both GitHub and Hugging Face.']])+
h('2. Download the code and assets')+p('Run this block in an empty directory. The first checkout contains the G1 release. The second contains the exact asset snapshot specified in the '+ref('evaluation/assets/humanoidworld.lock.json','asset manifest')+'. The last command prints the code revision.')+code("GIT_LFS_SKIP_SMUDGE=1 git clone --single-branch --depth 1 --branch release/g1 \\\n  https://github.com/zuo-kuangji/Humanoid_benchmark.git hb_eval\nASSET_REF=b9a891e49e910f52398b768658b4127a07bec7f0\nGIT_LFS_SKIP_SMUDGE=1 git clone --single-branch --branch main --depth 1 \\\n  https://huggingface.co/datasets/humanoid-benchmark/HumanoidWorld_assets g1-assets\ngit -C g1-assets lfs install --local\nif [ \"$(git -C g1-assets rev-parse HEAD)\" != \"$ASSET_REF\" ]; then\n  GIT_LFS_SKIP_SMUDGE=1 git -C g1-assets fetch --depth 1 origin \"$ASSET_REF\"\nfi\nGIT_LFS_SKIP_SMUDGE=1 git -C g1-assets checkout --detach \"$ASSET_REF\"\ngit -C g1-assets lfs pull\ngit -C g1-assets rev-parse HEAD\ncd hb_eval\ngit rev-parse HEAD")+
p('Run the remaining commands from '+mono('hb_eval')+'. Keep '+mono('../g1-assets')+' available during installation. The installer restores 14 LFS files in the code checkout from this snapshot.')+
h('3. Install and verify the environments')+code("bash scripts/g1.sh --bundle ../g1-assets\nbash scripts/g1.sh --check-network\nbash scripts/g1.sh --all --policy-map evaluation/g1-asset-smoke.json --check")+
p('The installer verifies SHA-256 hashes for 4,505 files, builds the Isaac Lab adapter and prepares the three environments below. If installation stops, rerun the bundle command to resume. The first installation downloads Python packages, Isaac Lab sources and NVIDIA OVRTX. For a local wheel cache, see '+ref('evaluation/G1_PAIR.md','Offline installation')+'.')+
table(['Environment','Location','Pinned dependencies'],[
['Simulation',mono('.venv_sim'),ref('infra/newton/requirements_sim_env.txt','Newton 1.5.1, warp-lang 1.16.0, MuJoCo 3.11.0')],
['SONIC',mono('whole_body_controller/.venv_newton312'),ref('infra/newton/requirements_g1_controller.txt','Newton 1.5.1, warp-lang 1.17.0')],
['Baseline policies',mono('.venvs/baselines'),ref('evaluation/policy/envs/baselines.txt','PyTorch 2.9.0+cu128, torchvision 0.24.0+cu128')]])+
p('Each process uses its own Python environment. To check the existing installation without copying the assets again, run')+code('bash scripts/install_g1_pair.sh --check')+
h('4. Run the parcel task')+code(smoke)+p('Expect '+mono('coverage 1/1')+' in the terminal. See '+link('evaluation','Quick Evaluation')+' for the complete run and '+link('policy','Policy Interface & Training')+' for additional checkpoints.'))
add(usage,'assets','Scenes & Interactive Assets',()=>p('The '+ext(assetURL,'HumanoidWorld_assets')+' snapshot supplies scenes, interactive objects, controller files, fixed cases and three task-specific ACT checkpoints. '+link('install','Install the snapshot')+' once for all 22 tasks.')+
h('Scenes')+p('The task files specify '+new Set(tasks.map(t=>t.scene)).size+' starting scene IDs. Several tasks share a room but use different props and starting poses. Category E selects alternate rooms separately.')+
subhead('Scene walkthroughs')+p('Selected environments from the '+ext(site,'project gallery')+'.')+showcase()+
h('Interactive objects')+'<figure class="asset-motion">'+walkthrough('asset-overview','Object interactions','asset-overview')+'<figcaption>Object interactions in simulation</figcaption></figure>'+
table(['Directory','Contents'],[['assets/scenes','Scene files and rendering resources'],['assets/articulated','Articulated objects such as the microwave and pedal bin'],['assets/objects','Task props and object models'],['assets/bundles','Packaged objects and supporting files'],['cache','Task inputs, fixed cases and runtime files'],['datasets/a30-umbrella-stand','Umbrella task training data']].map(([dir,desc])=>[ext(assetURL+'/tree/b9a891e49e910f52398b768658b4127a07bec7f0/'+dir,mono(dir)),desc]))+
h('Verify the snapshot')+p('From the code checkout, compare the asset revision with the value in '+ref('evaluation/assets/humanoidworld.lock.json','the manifest')+'. The second command checks the configured inputs for all tasks.')+code('git -C ../g1-assets rev-parse HEAD\n'+verify)+p('For missing files, see '+link('installation-issues','Installation Issues')+'.'))
add(usage,'policy','Policy Interface & Training',()=>p('Use a pretrained policy, train a baseline or implement your own model. Each policy runs in a separate process and exchanges observations and action chunks with the evaluator.')+
h('Run a pretrained policy')+
p('Run the following command from the repository root to list the models and tasks in your checkout. See '+ref('evaluation/G1_MODELS.md','Model setup')+' for environment requirements.')+
code('.venv_sim/bin/python -B scripts/g1_model.py --list')+
p('For example, download the ACT checkpoint for Rice Ball into Microwave and check that it loads. Then run the full task.')+
code('.venv_sim/bin/python -B scripts/g1_model.py --model act --task b1 --fetch --probe\n.venv_sim/bin/python -B scripts/g1_model.py --model act --task b1 --run -- --results results/b1-full')+
h('Training data')+
p('The task configuration specifies which revision of the LeRobot dataset to use. See the '+ref('training/README.md','training guide')+' for preprocessing instructions.')+
table(['Task','Hugging Face dataset'],tasks.map(t=>[entry(t),dataset(t)]))+
subhead('Check the hand signals')+p('An idle hand may receive a constant command while its measured joints fluctuate slightly. Min–max normalization can amplify that noise. Inspect channels with a range below 0.02 and use the same normalization during training and inference.')+
code('PY=.venvs/baselines/bin/python\n$PY training/check_data.py datasets/a30-umbrella-stand')+
p('The '+mono('g1_sonic_cmd')+' contract uses commanded hand targets. '+mono('g1_sonic_dfx6')+' uses measured hand values from the same row. Shelf Box Retrieval uses '+mono('a11_grasp')+' with a right-hand grasp target.')+
subhead('Normalization by model')+
table(['Model','Default preprocessing'],[
 ['ACT, DP, FM-DiT and FLASH','Min–max scaling uses the observed range without clipping. Preprocess idle hand channels or pass '+mono('-- --norm v2')+' to the training command.'],
 ['ODE-MLP','Use the 1st and 99th percentiles, with fixed bounds of [0, 1] for G1 hand measurements and commands. Clip normalized states and training targets to [−5, 5].'],
 ['GR00T N1.7','Quantile normalization clips inputs and outputs to [−1, 1].'],
 ['Psi-Zero','Min–max scaling clips values to [−1, 1] and maps channels with a relative range below 0.0001 to zero.'],
 ['FastWAM','The default '+mono('--norm v2')+' holds hand and gravity channels constant when their range is below 0.02. Both normalization modes clip state inputs to [−5, 5].']
])+
p('Pass both original RGB views to FastWAM. The G1 adapter places the head image on the left and the chest image on the right, then resizes and center-crops the pair to the video size expected by the checkpoint. It clips hand commands to [0, 1] after denormalization.')+
h('Train ACT')+p('List the supported tasks and models, then train on Umbrella Stand Insertion. The optional '+mono('--norm v2')+' setting treats near-constant hand and gravity channels as constants.')+
code('PY=.venvs/baselines/bin/python\n$PY training/train.py --list\n$PY training/train.py --task a30 --model act --name first -- --norm v2')+
p('Small models write '+mono('train_log.jsonl')+', '+mono('logs/inloop-mse.jsonl')+' and '+mono('checkpoints/step-*')+' under the run directory. The last checkpoint is registered as '+mono('ACT/first')+'.')+
code('bash scripts/g1.sh --task a30 --policy ACT/first --category plain --n 1 --results results/a30-first')+
subhead('Train GR00T N1.7')+p('This example uses one node with eight GPUs. Preparation builds the model inputs before the distributed run. See '+ref('training/README.md','Training')+' for Psi-Zero, FastWAM and multi-node settings.')+
code('PY=.venvs/baselines/bin/python\n$PY training/install.py gr00t\n$PY training/train.py --task a30 --model gr00t --prepare\n$PY training/train.py --task a30 --model gr00t --name first')+
h('Policy observations')+table(['Field','Shape','Contents'],[
['images','2 × 480 × 640 × 3','RGB uint8 images keyed by ego_view and chest.'],['history_images','Same as images','Both cameras 15 frames earlier.'],['state','44 float32','29 body joints in radians, six measured values per hand and three projected gravity components.'],['past_actions','40 × 76 or 40 × 78','Executed actions, oldest first. The final row precedes the current frame.'],['history_valid','40 float32','A value of one marks an available action row.']])+
h('Actions')+p('For '+mono('sonic_dfx6')+', return an array of shape '+mono('(T, 76)')+' in physical units, with 1 to 40 rows. SONIC receives a motion token every 20 ms.')+
table(['Columns','Signal'],[['0–63','SONIC motion token'],['64–69','Left DFX6 target'],['70–75','Right DFX6 target']])+
h('Add a policy')+code('bash scripts/new_policy.sh MyPolicy --env baselines')+
p('Implement '+mono('Model.get_action(obs)')+' in '+mono('evaluation/policy/MyPolicy/model.py')+'. Load weights from '+mono('checkpoints/MyPolicy/demo/')+' and clear episode history in '+mono('reset()')+'. See '+ref('evaluation/README.md','The model interface')+' for the return dictionary and execution settings.')+
code('bash scripts/g1.sh --task b6 --policy MyPolicy/demo --category plain --n 1 --results results/my-policy'))

const hubLink=ext(assetURL,'Hugging Face')

add(usage,'config','Configurations',()=>p('Use '+mono('scripts/g1.sh')+' from the repository root. The '+ref('evaluation/run.py','evaluator')+' reads the task specification and resolves the selected policy before it starts a rollout.')+
h('Task specifications')+p('The YAML file for each task selects its scene, runner, training data, case groups and simulated time limit. A task configuration describes the physical setup. Some runners define the setup directly.')+
table(['Task','Specification','Task configuration'],tasks.map(t=>[entry(t),taskRef(t),t.config?ref(t.config):'Runner inputs']))+
h('Choose a policy')+p('Pass one '+mono('Family/checkpoint')+' with '+mono('--policy')+' or supply a JSON map keyed by exact task ID. The '+mono('reference_policy')+' field records a checkpoint name. The runner still requires an explicit selection, including for a dry run.')+
code('printf \'%s\\n\' \'{"a11":"ACT/a11_grasp","a12":"ACT/a12_step5000"}\' > pair.json\nbash scripts/g1.sh --task a11 --task a12 --policy-map pair.json --dry-run')+
h('Case selection')+table(['Option','Effect'],[
['--list','List tasks and their available categories.'],['--task ID / --all','Repeat --task to select multiple tasks, or choose the entire suite.'],['--category NAME','Choose plain or an available letter A–E. Repeat for multiple categories. Omit for every available category.'],['--n N','Run N cases per selected category for diagnostics.'],['--pick','Choose unique one-based positions within a category. Takes precedence over --n. Use --n for the seeded trolley plain cases.'],['--budget-s','Override simulated time for diagnostics only. Keep the fixed limits for trolley, basket, chair, shelf and parcel tasks.'],['--results DIR','Set the report directory. Use a separate directory when changing models or protocol.'],['--check','Check the configured inputs without downloading files.'],['--dry-run','Inspect the planned queue before starting the simulator.']])+
h('Scene and camera settings')+p('The '+mono('scene')+' field selects the initial environment. The runner reads the case list for each category. Use '+link('randomization','Generalization Evaluation')+' to test camera and layout changes with the published cases. The policy receives '+mono('ego_view')+' and '+mono('chest')+' images at each policy step.')+
h('Inputs and execution')+table(['Field','Role'],[['assets','Required runtime and scene bundles.'],['prepare','Optional commands to build task inputs.'],['runner','Execution backend and task-specific entry points.'],['categories','Expected cases in each evaluation split.'],['budget_s','Simulated time available to act.'],['train','Dataset revision, episodes, state and action contract, and training recipe.']])+
p('See '+ref('evaluation/tasks/README.md','Task specification format')+' and '+link('parallel','Parallel Environments')+'.'))
add(usage,'evaluation','Quick Evaluation',()=>p('Start with Parcel Carrying through a Doorway. The base snapshot includes the matching ACT checkpoint and the fixed cases. Run these commands from '+mono('hb_eval')+' after '+link('install','installation')+'.')+
h('1. Verify the inputs')+code('bash scripts/g1.sh --list\nbash scripts/g1.sh --check-network\n'+verify)+
h('2. Test one episode')+code(smoke)+p('This checks that the simulator, controller and policy can complete a rollout together. On first use, TensorRT may spend several minutes building engines. '+mono('coverage 1/1')+' means the episode completed. Read the outcome in '+mono('results/a12-smoke/diagnostic_summary.json')+'.')+
h('3. Score the full task')+code(complete)+p('Look for '+mono('selected_complete')+' and '+mono('coverage 100/100')+'. The run includes the plain cases and all five generalization categories. Read '+mono('overall.success_rate')+' in '+mono('results/a12-full/evaluation_summary.json')+'.')+
h('4. Check the full installation')+code('bash scripts/g1.sh --all --policy-map evaluation/g1-asset-smoke.json --category plain --n 1 --workers 1 --results results/g1-plain-smoke')+
p('Expect '+mono('diagnostic_complete')+', coverage 22/22 and zero infrastructure errors. The '+ref('evaluation/g1-asset-smoke.json','diagnostic map')+' uses task-specific ACT checkpoints for the cup, shelf and parcel tasks. The other 19 use '+mono('ACT/asset_probe')+' to test the interface with the parcel policy. Use these runs only to check the interface. If you have additional checkpoints, see the '+ref('evaluation/g1-smoke-policies.json','supplemental policy map')+'.')+
subhead('Check every category')+p('Omit '+mono('--category')+' to run one case from each available category for each task. Expect '+mono('coverage 131/131')+' and zero infrastructure errors. Save this diagnostic in a separate directory.')+
code('bash scripts/g1.sh --all --policy-map evaluation/g1-asset-smoke.json --n 1 --workers 1 --results results/g1-category-smoke')+
h('5. Evaluate all 22 tasks')+p('Supply your own policies for Bread into Microwave, Cargo Loading, Microwave Knob Turning and Umbrella Stand Insertion. For other tasks, use the '+link('policy','model listing command')+' to check compatibility.')+p('Build '+mono('my-g1-policies.json')+' with a compatible checkpoint for each task, following the '+link('config','policy map example')+'. Check the inputs before scoring all 7,120 cases. To preview the queue, run the first command again with '+mono('--dry-run')+' in place of '+mono('--check')+'.')+
code('bash scripts/g1.sh --all --policy-map my-g1-policies.json --check\nbash scripts/g1.sh --all --policy-map my-g1-policies.json --results results/g1-full')+p('See '+link('submission','Reporting Results')+' for coverage and success rates.'))
add(usage,'submission','Reporting Results',()=>p('Report the task selection, code and asset revisions, checkpoint names and case coverage with every success rate.')+
h('Read a report')+code('bash scripts/g1.sh --summary --results results/a12-full')+
table(['Field or file','Meaning'],[['evaluation_summary.json','Scores for the selected evaluation cases.'],['diagnostic_summary.json','Short runs selected with --n, --pick or a diagnostic budget.'],['overall.success_rate','Successful episodes divided by completed episodes, stored as a fraction. Undefined when no episode completes.'],['Coverage','Completed episodes divided by planned episodes.'],['selected_complete','Every case in the current selection has a result.']])+
h('Compare policies')+p('For example, 63 successes in 90 completed episodes give 70% success. If the selection has 100 cases, coverage is 90%. Resolve infrastructure errors and rerun the same command to complete the missing cases before comparing models.')+
p('Before reporting a score, verify that the process exited with code 0, '+mono('complete')+' is true, '+mono('errors')+' is empty and coverage is 100%. Infrastructure errors do not count as policy failures.')+
subhead('Why coverage can differ')+p('The automatic report counts only the cases you selected. The '+mono('--summary')+' command scans saved results against the full category. For example, one completed parcel diagnostic gives '+mono('coverage 1/1')+' in the report. The plain category has 10 cases, so '+mono('--summary')+' still lists nine as missing. For task-specific rules, see '+ref('evaluation/G1_CHECKERS.md','G1 success criteria')+'.'))
const issues=group('Common Issues')
add(issues,'issues','Common Issues',()=>directory([['installation-issues','Missing assets, environment checks or controller ports.'],['training-issues','Dataset normalization, GPU setup or interrupted training.'],['evaluation-issues','Policy selection, incomplete reports or slow startup.']]),'Overview')
add(issues,'installation-issues','Installation Issues',()=>h('Missing assets or LFS pointers')+p('From hb_eval, check that the sibling checkout matches the '+ref('evaluation/assets/humanoidworld.lock.json','asset manifest')+'. Restore the pinned revision in '+link('install','Install & Download')+' before retrying the transfer.')+code('git -C ../g1-assets rev-parse HEAD\ngit -C ../g1-assets lfs pull\nbash scripts/g1.sh --bundle ../g1-assets')+
p('The installer verifies file hashes and can resume after an interrupted copy.')+h('Controller or library errors')+code('bash scripts/install_g1_pair.sh --check\nbash scripts/g1.sh --check-network')+
p('The first command checks environment and controller libraries. The second checks local communication and port leases. For missing X11 or Vulkan libraries use the '+ref('TESTING.md','Linux host checklist')+'. For private network namespaces see '+ref('evaluation/G1_PAIR.md','Controller network')+'.'))
add(issues,'training-issues','Training Issues',()=>h('The robot falls despite low training loss')+p('Inspect nearly constant channels before normalizing. A small change in an idle finger can become a large input after min–max scaling.')+code('.venvs/baselines/bin/python training/check_data.py datasets/a30-umbrella-stand')+
p('Use the same normalization statistics at inference. For small models, see the '+link('policy','ACT training example')+' with '+mono('--norm v2')+'.')+h('A distributed job cannot find its inputs')+p('Share '+mono('runs/')+', '+mono('upstream/')+', '+mono('.venvs/')+' and '+mono('cache/training/')+' across the nodes. Run the preparation step before launching each rank. Use '+mono('--resume')+' to continue a large-model run from the newest full checkpoint. See '+ref('training/README.md','Training settings')+'.'))
add(issues,'evaluation-issues','Evaluation Issues',()=>h('The runner asks for a policy')+p('Select a compatible checkpoint explicitly. For the parcel task, verify the selection with')+code('bash scripts/g1.sh --task a12 --policy ACT/a12_step5000 --dry-run')+
h('The first rollout takes several minutes')+p('SONIC builds TensorRT engines on first use. Other workers wait until the planner is ready. If rendering times out, reduce the worker count and check available GPU memory.')+
h('Coverage is incomplete')+p('Inspect the worker and policy server logs. A completed failed grasp counts toward coverage. A server crash does not. After fixing the error, repeat the same selection in the same results directory to reuse completed episodes.')+
h('The saved run uses a different set of rollouts')+p('If you see '+mono('evaluation_protocol.json contains a different set of rollouts')+', compare the new selection with the saved run. To resume, repeat the original command with the same code, assets and weights. If any of these or the case selection changed, choose an empty '+mono('--results')+' directory.')+
h('The result is diagnostic')+p('Remove case limits and budget overrides. Replace '+mono('ACT/asset_probe')+' and '+mono('ACT/interface_check')+' with matching task checkpoints before reporting a benchmark score.'))


const sceneSet=[['residential-interior','Residential Interior'],['open-plan-office','Open-plan Office'],['fresh-produce-market','Fresh Produce Market'],['industrial-equipment-room','Industrial Equipment Room'],['furniture-showroom','Sofa Showroom'],['public-laundry-room','Communal Laundry']]
function walkthrough(key,label,poster){
 return '<video controls muted playsinline loop preload="metadata" class="walkthrough" data-clip="'+key+'" aria-label="'+esc(label)+'" poster="'+pics[poster]+'"></video>'
}
function showcase(){
 return '<div class="scene-set">'+sceneSet.map(([key,title])=>'<figure>'+walkthrough(key,title+' walkthrough',key+'-poster')+'<figcaption>'+title+'</figcaption></figure>').join('')+'</div>'
}
const sim=group('Simulation Tasks')
const variation=['Visual Appearance','Spatial Layout','Object Geometry','Robot Initial State','Cross-Scene']
function numeric(head,rows){
 return table(head,rows.map(r=>r.map((v,i)=>i===0?v:+v===Math.max(...rows.map(t=>+t[i]))?'<strong class="highest">'+v+'%</strong>':v+'%')),true)
}
function taskFigures(){
 const shown=['fridge-opening','basket-transport','garment-collection','pedal-bin-disposal','chair-positioning','table-wiping'].map(id=>tasks.find(t=>t.id===id))
 return '<div class="task-plates">'+shown.map(t=>'<a href="'+wikiURL(t.id)+'"><img src="'+pics[t.id]+'" alt=""><span>'+t.title+'</span><small>Unitree '+t.robot+'</small></a>').join('')+'</div>'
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
p('The G1 release includes 22 tasks with INSPIRE hands. Each task has a fixed set of evaluation cases, a language instruction and a success rule. Black and green garments have separate checkpoints and case lists.')+
taskFigures()+p('Select a task to see its two camera views, setup and scoring criteria. See '+link('randomization','Generalization Evaluation')+' for the case groups and '+link('parallel','Parallel Environments')+' for concurrent execution.')+
h('Task index')+'<input class="filter" type="search" aria-label="Filter simulation tasks" placeholder="Search by task, scene or skill"><p class="muted" id="total" aria-live="polite">22 tasks</p>'+
Object.entries(cats).map(([key,label])=>taskDirectory(key,label)).join('')+
'<p id="no-tasks" hidden>No tasks match this filter.</p>','Overview')
function taskCatalogText(t){return t.scene+' '+t.key}
function sceneLink(t){return link('assets',esc(t.scene))}
const parcelExamples=[
 ['A · Appearance',[
  ['light','Low light','Dim lighting makes the far doorframe harder to distinguish from the hallway walls.',['Chest','Head']],
  ['box','Distractor','An extra carton appears on the floor to the left. The robot carries the same parcel.',['Overhead','Head']],
  ['floor','Floor texture','Wood flooring replaces the original surface along the approach to the doorway.',['Overhead','Head']],
  ['color','Color balance','A cool color shift changes the appearance of the hallway and parcel.',['Chest']],
  ['exposure','Exposure','Increasing exposure by 2 EV washes out details around the doorway.',['Chest']],
  ['noise','Blur and noise','Blur softens the edges of the parcel and noise obscures fine details.',['Chest']],
  ['pitch','Camera pitch','Both cameras tilt down by 12°. The parcel fills more of the chest view.',['Chest','Head']]
 ]],
 ['B · Layout',[['layout','Starting pose','The robot starts at two different positions and headings in the same hallway.',['Chest','Head'],['Start 1','Start 2']]]],
 ['C · Geometry',[['size','Parcel size','Compare where the hands meet the underside of the parcel as its size changes.',['External','Head'],['Smaller parcel','Larger parcel']]]],
 ['D · Robot state',[['arms','Arm posture','One elbow moves outward while both hands continue to support the parcel. The robot faces the camera.',['Left arm','Right arm'],['Plain','Adjusted']]]],
 ['E · Room',['080','086','082','089','kosmo'].map((key,i)=>[key,['10_080','08_086','07_082','05_089','02_Kosmo'][i],'The robot carries the parcel through a doorway in a different room. The lower row shows the first frames received by the policy.',null])]
]
function parcelGallery(){
 const groups=parcelExamples.map(([name,items],i)=>'<button type="button" aria-pressed="'+(i===0)+'">'+name+'</button>').join('')
 const views=parcelExamples.map(([name,items],i)=>{
  const select=items.length>1?'<select aria-label="'+name+' example">'+items.map(([,title])=>'<option>'+title+'</option>').join('')+'</select>':''
  return '<div class="parcel-group"'+(i?' hidden':'')+'>'+select+items.map(([key,title,note,rows,columns=['Plain',title]],j)=>{
   const labels=rows?rows.flatMap(row=>columns.map(col=>row+' · '+col)):['Doorway','Starting position','Chest camera','Head camera']
   return '<div class="parcel-case"'+(j?' hidden':'')+'><p>'+note+'</p><div class="parcel-grid">'+labels.map((label,k)=>'<figure><img loading="lazy" tabindex="0" src="media/parcel/'+key+'-'+k+'.png" alt="'+title+' — '+label+'"><figcaption>'+label+'</figcaption></figure>').join('')+'</div></div>'
  }).join('')+'</div>'
 }).join('')
 return '<div class="parcel-gallery"><div role="group" aria-label="Generalization category">'+groups+'</div>'+views+'</div>'
}
function setupParcelGallery(){
 const gallery=document.querySelector('.parcel-gallery')
 if(!gallery)return
 const buttons=gallery.querySelectorAll('button'),groups=gallery.querySelectorAll('.parcel-group')
 buttons.forEach((button,i)=>button.onclick=()=>{
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  groups.forEach((g,j)=>g.hidden=i!==j)
 })
 groups.forEach(group=>{
  const select=group.querySelector('select')
  if(select){
   select.onchange=()=>group.querySelectorAll('.parcel-case').forEach((view,i)=>view.hidden=i!==select.selectedIndex)
   select.onchange()
  }
 })
}

add(sim,'randomization','Generalization Evaluation',()=>p('The full G1 evaluation covers 7,120 fixed cases across 22 tasks. Each case uses the success rule of its task. Use the same case IDs when comparing policies.')+
h('Test conditions')+table(['Category','Parameters','Example'],[
['plain','Training-time randomization','Start from the task’s standard scene and case list.'],
['A · Appearance','Lighting, exposure, camera pose and sensor effects','Tilt both cameras down by 12° or increase exposure by 2 EV.'],
['B · Layout','Robot, object and receptacle positions','Change the starting position and heading in the same hallway.'],
['C · Geometry','Object dimensions and scale','Resize the object while retaining its task role.'],
['D · Robot state','Initial joint positions','Change the starting arm posture before the first action.'],
['E · Room','Scanned environment','Replace the room around the task setup.']])+
h('Parameters by task')+p('Choose a task to see the actual variables and settings for each test. A range gives the sampling bounds. Named poses and room IDs refer to fixed cases. A row can describe one alternative within a category.')+
table(['Task','Layout change','Geometry change'],tasks.map(t=>{
 const rows=suiteDetails[t.id]
 return [link(t.id+'/generalization-parameters',t.title),rows[1].map(v=>esc(v[0])).join(' · '),rows[2].map(v=>esc(v[0])+' · '+esc(v[2])).join('<br>')]
}))+h('Generalization examples')+p('In '+link('parcel-carrying-through-doorway','Parcel Carrying through a Doorway')+', the robot must carry a parcel into the bedroom without hitting the doorframe. Select a category to compare the views.')+parcelGallery()+
h('Fixed case lists')+p('19 tasks have <strong>350 cases each</strong>, with 50 plain cases, 100 in A and 50 each in B–E.')+
p('Shelf Box Retrieval and Parcel Carrying through a Doorway each have 10 plain cases and 10 per category in A–D. Category E adds 20 cases for the shelf task (70 total) and 50 for the parcel task (100 total). Cross-Room Bottle Retrieval follows the standard split through D and has no E cases (300 total).')+
p('Run the following check without starting a policy. Expect 22 tasks, 131 task–category combinations and 7,120 cases. Use a new filename for each export.')+code('.venv_sim/bin/python -B scripts/g1_cases.py --json g1-cases.json')+
p('To run the parcel policy on spatial layout cases only, select category B.')+code('bash scripts/g1.sh --task a12 --policy ACT/a12_step5000 --category B --results results/parcel-layout'))
add(sim,'parallel','Parallel Environments',()=>p('Run independent episodes concurrently to reduce elapsed time. Each worker runs a separate simulator. Workers share a loaded policy server, and the queue assigns a DDS domain and two controller ports to each worker.')+
h('Run two workers')+p('On a host with two GPUs, use devices 0 and 1 for rollouts and GPU 0 for the policy server. The command below still evaluates the same 100 parcel cases.')+
code('bash scripts/g1.sh --check-network\nbash scripts/g1.sh --task a12 --policy ACT/a12_step5000 --gpus 0,1 --server-gpu 0 --workers 2 --results results/parcel-parallel')+
table(['Option','Purpose'],[['--workers 2','Allow two episodes to run at once.'],['--gpus 0,1','Select the GPUs available to the workers.'],['--server-gpu 0','Place policy inference on GPU 0.']])+
h('Check throughput')+p('Compare elapsed time for the same completed case set. The first run may include TensorRT engine compilation. Reduce concurrency if workers exceed GPU memory or rendering times out. Use '+mono('--workers 1')+' to isolate startup issues.')+p('See '+ref('evaluation/README.md','Parallel evaluation')+' for worker and reporting options.'))


function clip(t){
 const extra=projectClip(t)
 if(!t.cameras)return extra
 const pair=t.cameras
 const icon='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3z"/></svg>'
 const label=name=>'<span>'+icon+name+' camera</span>'
 const episode=Number(pair.episode.match(/\d+/)[0])
 return '<figure class="camera-pair"><div class="camera-labels">'+label('Head')+label('Chest')+'</div>'+
  '<video src="media/tasks/'+t.id+'.mp4" controls playsinline muted preload="none" poster="'+pics['pair-'+t.id]+'" aria-label="'+esc(t.title)+' — synchronized head and chest views"></video>'+
  '<figcaption><span>Unitree G1 · Episode '+episode+'</span><span>Head and chest views</span></figcaption></figure>'+
  (extra?'<details class="extra-view"><summary>Additional view</summary>'+extra+'</details>':'')
}
const publicClips={"real-basket-transport":"media/real-basket-transport.mp4","real-cabinet-closing":"media/real-cabinet-closing.mp4","real-pedal-bin-disposal":"media/real-pedal-bin-disposal.mp4","fridge-opening":"../assets/task-gallery/03_a3_fridge_open_ep000000.mp4","cabinet-closing":"../assets/task-gallery/05_a7_cabinet_close_ep000001.mp4","trolley-pushing":"../assets/task-gallery/07_a10_trolley_push_ep000009.mp4","basket-transport":"../assets/task-gallery/09_a20_basket_transfer_ep000000.mp4","garment-collection":"../assets/task-gallery/07_b7_clothes_to_hamper_ep000008.mp4","pedal-bin-disposal":"../assets/task-gallery/05_b6_pedal_bin_ep000000.mp4","cross-room-bottle-retrieval":"../assets/task-gallery/09_c6_crossroom_fetch_ep000000.mp4","rice-ball-into-microwave":"../assets/task-gallery/01_b1_microwave_ep000000.mp4","promo":"../assets/video/promo.mp4","asset-overview":"../assets/video/clips/asset-overview.mp4","fresh-produce-market":"../assets/figs/scenes/fresh-produce-market.mp4","furniture-showroom":"../assets/figs/scenes/furniture-showroom.mp4","industrial-equipment-room":"../assets/figs/scenes/industrial-equipment-room.mp4","open-plan-office":"../assets/figs/scenes/open-plan-office.mp4","public-laundry-room":"../assets/figs/scenes/public-laundry-room.mp4","residential-interior":"../assets/figs/scenes/residential-interior.mp4"}
function projectClip(t){
 const src=publicClips[t.id]
 if(!src)return pics[t.id]?fig(t.id,t.title+' in simulation.'):''
 return '<figure><video aria-label="'+t.title+' in simulation" controls muted playsinline preload="metadata" '+(pics[t.id]?'poster="'+pics[t.id]+'"':'')+' data-clip="'+t.id+'"></video><figcaption>'+t.title+' · Simulation · Unitree '+t.robot+'</figcaption></figure>'
}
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
 ['Camera pitch','Tilt the head and chest mounts together.','+12° or −12°']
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
const environments={
 2:'Multi-room residence',4:'085 · Residential interior',5:'089 · Residential interior',6:'081 · Furnished home',
 7:'082 · Furnished home',8:'086 · Furnished home',9:'087 · Residential interior',10:'080 · Residential interior',
 11:'002 · Industrial equipment room',12:'003 · Open-plan office',13:'008 · Office break area',14:'047 · Fresh produce market',
 15:'041 · Multi-level commercial space',16:'040 · Sofa showroom',17:'075 · Communal laundry',18:'067 · Restaurant dining room',
 19:'058 · Hotel guest room',20:'051 · Tiered screening room',21:'029 · Reception and service area',24:'044 · Hair salon',25:'024 · Building materials showroom and storage'
}
const transfer=(method,ids)=>[['Room',method,ids.map(i=>environments[i]||i).join(' / ')]]
const homeSet=[11,12,'079 · Residential interior',10,4]
const binSet=[4,6,10,11,13,15,16,21,24,25]
const rackSet=[10,11,12,25,20]
const trayRooms=['EAI kitchen',10,7,8,16]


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
const kitchenRooms=transfer('Keep the robot and target fixture fixed. Align a wall 3.5 cm behind the fixture and clear its working area.',[4,6,13,16,24])
const dimLight=['Lighting','Dim the scene and lower camera exposure.','Intensity 0.12× · 6500 K · −2 EV']
const coolLight=['Color temperature','Shift the scene toward blue at the original light intensity.','14,000 K']
const brightLight=['Exposure','Increase camera exposure under neutral lighting.','+2 EV · 6500 K']
const kitchenVisual=(fridge)=>[
 ['Reference','Keep the original lighting, material and camera pose.','Standard kitchen · no image effects'],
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
 ['Floor texture','Change the visible finish while keeping the physical surface fixed.','Wood grain · unchanged friction and geometry'],
 coolLight,brightLight]
const cartonTests=(parcel)=>[
 parcel?[
  ['Lighting','Dim the dome light and apply separate background gains.','Dome intensity 110 · RGB (0.55, 0.50, 0.45)'],
  ['Distractor','Place an additional box in the room.','Scale 1.12× · yaw 236°'],
  ['Floor texture','Apply a wood floor and adjust its texture repeat.','UV repeat (4.0, 4.3)'],
  ['Color balance','Shift the image toward blue.','RGB gains (0.72, 0.92, 1.28)'],
  ['Exposure','Brighten the camera image.','+2 EV'], ...cameraEffects.slice(1)
 ]:[
  ['Lighting','Dim the dome and apply a warm tint to the background.','Dome intensity 110 · RGB gains (0.55, 0.50, 0.45)'],
  ['Distractor','Add a spare carton on the floor at (0.70, −1.49) m.','Scale 1.95× · yaw 5°'],
  ['Floor texture','Cover the work area with a wood overlay.','4.86 × 5.30 m · repeat 1.48 m · roughness 0.63'],
  ['Color balance','Apply separate gains to the red, green and blue channels.','RGB (0.72, 0.92, 1.28)'],
  ...cameraEffects
 ],
 parcel?[
  ['Robot start','Draw a new approach within the original training bounds.','x and y ±30 cm · yaw ±20°']
 ]:[
  ['Robot start','Sample a new approach to the shelf within the training bounds.','x and y ±30 cm · yaw ±20°'],
  ['Carton position','Move the carton within the cubby without turning it.','x and y ±6 cm · yaw fixed']
 ],
 scaled('Carton size',parcel?'Scale the carried parcel while keeping the doorway fixed.':'Scale the shelf carton uniformly, including the collision asset.'),
 parcel?[
  ['Shoulder','Offset pitch, roll and yaw on one side.','Left (−0.11, +0.36, −0.44) rad · right (−0.10, −0.36, +0.44) rad'],
  ['Elbow and wrist','Offset elbow angle, then wrist roll, pitch and yaw on the same side.','Left (−0.02, −0.29, −0.46, −0.09) rad · right (−0.02, +0.28, −0.46, +0.08) rad'],
  ['Starting pose','Apply an additional roll offset to the selected shoulder before switching to the carry posture.','Left +0.04 rad or right −0.04 rad']
 ]:[['Arm posture','Restore the arm configuration and simulator state saved together for each case.','D-001 · left shoulder roll 0.41 rad. D-002 · right-arm start.']],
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
 'bread-into-microwave':[floorVisual('Props behind the bread'),microwaveLayout(false),scaled('Bread size','Resize the bread uniformly before grasping.'),walkingStarts(),transfer('Move the desk, bread and open microwave together. Keep the approach unchanged.',[2,11,12,14,20])],
 'rice-ball-into-microwave':[floorVisual('Props behind the rice ball'),microwaveLayout(true),[
  ['Rice ball height','Stretch the rice ball vertically.','1.5× height'],
  ['Rice ball footprint','Widen and deepen the rice ball together.','1.3× width and depth']],walkingStarts(),transfer('Move the desk, microwave and rice ball together.',[2,11,12,14,20])],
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
  [['Basket position','Move the basket around the table center at (−2.50, −4.25) m. Boundary cases place it on a single axis.','Interior ±4.5 cm per axis · boundary ±10 cm'],
   ['Robot position','Sample the base position independently of the basket.','x −2.47 to −2.23 m · y −3.62 to −3.38 m']],
  [['Basket size','Scale the basket uniformly.','0.60×, 0.80×, 0.90×, 1.10×, 1.20×, 1.30× or 1.40×']],
  [
 [
  "Shoulder pitch",
  "Raise or lower the arm before reaching.",
  "Left −0.77 to 0.00 rad / Right −0.74 to 0.08 rad"
 ],
 [
  "Shoulder roll",
  "Set the outward angle of the arm.",
  "Left 0.35 to 1.23 rad / Right −1.17 to −0.36 rad"
 ],
 [
  "Shoulder yaw",
  "Rotate the upper arm about its long axis.",
  "Left −0.58 to −0.28 rad / Right 0.25 to 0.55 rad"
 ],
 [
  "Elbow",
  "Set the elbow bend.",
  "Left 0.02 to 0.92 rad / Right 0.19 to 1.04 rad"
 ],
 [
  "Wrist roll",
  "Rotate the wrist about the forearm.",
  "Left −0.06 to 0.00 rad / Right −0.27 to −0.21 rad"
 ],
 [
  "Wrist pitch",
  "Tilt the hand up or down.",
  "Left −0.11 to −0.03 rad / Right 0.11 to 0.23 rad"
 ],
 [
  "Wrist yaw",
  "Turn the hand sideways.",
  "Left 0.01 to 0.05 rad / Right −0.16 to −0.09 rad"
 ],
 [
  "Hand opening",
  "Change the initial finger configuration on one hand at a time. The values follow the six controller channels.",
  "1 · 0.761 to 0.861 / 2 · 0.786 to 0.868 / 3 · 0.760 to 0.896 / 4 · 0.804 to 0.898 / 5 · 0.770 to 0.899 / 6 · fixed at 1.00"
 ]
],
  transfer('Recreate the pickup and delivery tables with the basket on the pickup table.',homeSet)],
 'chair-positioning':[woodVisual(true),[
  ['Robot position','Move the robot relative to the table.','x and y ±50 cm'],
  ['Chair position','Shift the chair as the robot start changes.','x ±50 cm · y ±20 cm']],
  [['Chair size','Resize the chair and lower its seat.','Scale 0.90–1.04× · seat 4–11 cm lower']],
  [
 [
  "Shoulder pitch",
  "Raise or lower the arm before reaching.",
  "Left −0.77 to 0.00 rad / Right −0.74 to 0.08 rad"
 ],
 [
  "Shoulder roll",
  "Set the outward angle of the arm.",
  "Left 0.35 to 1.23 rad / Right −1.17 to −0.36 rad"
 ],
 [
  "Shoulder yaw",
  "Rotate the upper arm about its long axis.",
  "Left −0.58 to −0.28 rad / Right 0.25 to 0.55 rad"
 ],
 [
  "Elbow",
  "Set the elbow bend.",
  "Left 0.02 to 0.92 rad / Right 0.19 to 1.04 rad"
 ],
 [
  "Wrist roll",
  "Rotate the wrist about the forearm.",
  "Left −0.06 to 0.00 rad / Right −0.27 to −0.21 rad"
 ],
 [
  "Wrist pitch",
  "Tilt the hand up or down.",
  "Left −0.11 to −0.03 rad / Right 0.11 to 0.23 rad"
 ],
 [
  "Wrist yaw",
  "Turn the hand sideways.",
  "Left 0.01 to 0.05 rad / Right −0.16 to −0.09 rad"
 ]
],
  transfer('Move the chair and table together and sample the robot start within the new room.',homeSet)],

 'garment-collection':[
  floorVisual('Furniture beside the walking path'),[
   ['Robot pose','Move backward, left, right or diagonally backward and turn the robot.','1 m translation · yaw +45° or −45°'],
   ['Stand and hamper','Translate the pair without changing their separation.','50 cm toward the bed or 50 cm away from the wall']],
  [['Garment size','Scale the garment about the hook.','0.5× or 1.5×']],walkingStarts(true),
  transfer('Replace the surrounding room and retain the stand, hamper and side table.',binSet)],
 'microwave-knob-turning':[
  floorVisual('Objects beside or behind the microwave'),[
   ['Robot position','Shift the starting point relative to the worktop.','Sideways 15–25 cm · back 15–30 cm'],
   baseTurn,['Microwave position','Slide the appliance across the worktop.','Sideways 7–10 cm · back 7–12 cm']],
  scaled('Microwave size','Resize the appliance uniformly, including the knob.'),walkingStarts(),
  transfer('Recreate the worktop and microwave in another room. Preserve the approach to the knob.',[16,2,4,24,18])],
 'umbrella-stand-insertion':[
  floorVisual('Totes or a parcel outside the walking path'),[
   ['Robot position','Move the robot to either side or backward into the entrance.','x ±25–40 cm or y +25–40 cm'],
   ['Robot heading','Turn the robot left or right.','25–35°'],
   ['Stand position','Move the stand forward or to the right, away from the cabinet.','−x 13–20 cm or −y 12–20 cm']],
  [['Stand height','Raise the rim by making the stand taller.','1.20× height · rim at 60 cm'],
   ['Opening diameter','Narrow the opening for insertion.','0.85× diameter']],walkingStarts(),
  transfer('Keep the umbrella in the right hand. Place the approach and stand on clear floor in each room.',[19,24,2,21,5])],
 'pedal-bin-disposal':[
  floorVisual('Furniture beside the walking path'),[
   ['Robot pose','Shift the starting point and turn the robot.','1 m translation · ±30° yaw'],
   ['Bin position','Slide the bin along the wall.','±50 cm'],
   ['Canister position','Move the canister on the trolley along one axis.','x +20 or +22 cm · y +9 or +11 cm'],
   ['Trolley position','Move along one axis at a time.','x or y +26 cm or −18 cm']],
  [['Canister height','Stretch the canister vertically.','1.5× height'],
   ['Canister diameter','Widen the canister.','1.3× diameter']],walkingStarts(),
  transfer('Replace the room around the trolley and bin while preserving the approach.',binSet)],
}
function variationTable(rows){
 const head=['Parameter','How it changes','Setting or range']
 const body=rows.map((items,i)=>'<tbody data-axis="'+'ABCDE'[i]+'"><tr class="axis"><th colspan="3" scope="rowgroup"><span>'+'ABCDE'[i]+'</span>'+variation[i]+'</th></tr>'+
  items.map(([param,method,setting])=>'<tr><th scope="row">'+esc(param)+'</th><td>'+esc(method)+'</td><td>'+esc(setting).replaceAll(' / ','<br>')+'</td></tr>').join('')+'</tbody>').join('')
 return '<div class="trial-breakdown"><div class="table"><table aria-label="Generalization parameters"><thead><tr>'+head.map(label=>'<th scope="col">'+label+'</th>').join('')+'</tr></thead>'+body+'</table></div></div>'
}

suiteDetails['black-garment-collection']=suiteDetails['garment-collection']
suiteDetails['cross-room-bottle-retrieval']=[floorVisual('Furniture along the route'),[
 ['Position','Move the start toward the living room or back into the corridor.','+x 20–40 cm or +y 15–30 cm'],
 ['Heading','Turn away from the nominal −110° heading.','±15–30°'],
 ['Bottle location','Slide the bottle away from the basin or deeper onto the counter.','5–12 cm along the counter or 4–7 cm deeper'],
 ['Door angle','Change the initial opening from 12°.','4–7° or 18–28°']],scaled('Bottle size','Scale the bottle uniformly while keeping its mass fixed.'),walkingStarts()]
suiteDetails['garment-unhanging']=[floorVisual('Objects near the laundry rack'),[
 ['Robot position','Shift forward, backward or right.','25–45 cm'],['Robot heading','Rotate from the nominal 165° heading.','±25–40°'],
 ['Rack position','Shift along the window wall or away from it.','20–35 cm'],['Rack orientation','Rotate the rack.','±40–60°']],scaled('Garment size','Scale the hanging garment.'),walkingStarts(),transfer('Place the rack and robot in each alternate room with the approach clear.',rackSet)]
suiteDetails['pedal-bin-opening']=[floorVisual('Objects around the bin'),[
 ['Robot position','Move forward, backward or left.','45–75 cm'],['Robot heading','Rotate from the nominal 180° heading.','±25–40°'],
 ['Bin position','Move along the wall or toward the robot.','25–45 cm']],scaled('Bin size','Scale the articulated pedal bin.'),walkingStarts(),transfer('Transfer the bin and robot together, preserving the approach to the pedal.',rackSet)]
const fixedSuite=(layout,geometry,method,rooms,trolley=false)=>[
 [['Lighting','Apply a fixed combination of global light intensity, dome gain and color temperature.','Global 0.45–1.60× · dome 0.15–0.60× · 2,700–12,000 K'],
  ...(trolley?[['Main light','Move and brighten the light above the route.','Gain 1.8–3.5×']]:[]),
  ['Distractors','Add display-only props in the free regions beside the task.','Large and small props, including bins, totes and furniture'],
  ['Floor texture','Overlay wood, tile, concrete, carpet, marble or rubber without changing collision geometry.','Natural repeat 1.0–2.5 m or half that distance'],
  ['Color balance','Apply a fixed RGB triplet to the camera image.','Examples (0.72, 0.92, 1.28) and (1.30, 1.00, 0.80)'],
  ...cameraEffects],
 layout,[geometry],[
  ['Symmetric poses','Start from the default pose or change both shoulder pitches or both elbows together.','Shoulder pitch −25° or +18° · elbow 45°'],
  ['Arm spread','Change both shoulder rolls in opposite directions.','Left/right out (+18°, −18°) or in (−10°, +10°)'],
  ['One arm raised','Raise either arm and bend the elbow on that side.','Shoulder pitch −25° · elbow 30°'],
  ['Asymmetric reach','Set the two shoulders independently. Bend the left elbow to 25°.','Pitch and roll · left (−18°, +12°) · right (+10°, −6°)'],
  ['Ready pose','Bend both elbows and bring the shoulders forward.','Pitch −12° · roll +8° left and −8° right · elbows 35°']
 ],transfer(method,rooms)]
suiteDetails['trolley-pushing']=fixedSuite([
 ['Robot position','Draw the start from a forward half disk facing the trolley.','Radius 50 cm · yaw ±3°'],
 ['Trolley position','Move the trolley and turn it around the vertical axis.','x and y ±50 cm · yaw ±2°']],
 ['Trolley size','Scale the trolley uniformly.','0.85× or 1.15×'],'Recreate the pushing lane in each room.',[11,13,21,20],true)
suiteDetails['cargo-loading']=fixedSuite([
 ['Carton and trolley','Shift each object across and along the route.','Across ±20 cm · along ±10 cm · yaw ±15°'],
 ['Robot','Move and rotate the start.','x and y ±20 cm · yaw ±15°']],
 ['Carton size','Scale the carton and its collision dimensions together.','0.90× or 1.10×'],'Move the robot, carton and trolley as a rigid group.',[21,16,24,20,10,4])
suiteDetails['drawer-closing']=fixedSuite([
 ['Robot approach','Vary the base position and heading relative to the cabinet.','x and y ±40 cm · yaw ±20°']],
 ['Drawer extension','Change the initial opening from 150 mm. The cabinet dimensions stay fixed.','100 mm or 220 mm'],'Place the cabinet against a wall in each alternate room.',[10,7,4,8,16])
suiteDetails['two-cup-serving']=fixedSuite([
 ['Tray','Move the tray and both mugs together, then apply individual mug offsets.','x and y ±6 cm · yaw ±25°'],
 ['Mug positions','Move and rotate each mug relative to its tray position.','x and y ±1 cm · yaw ±30°'],
 ['Robot approach','Change the base position and heading at the island.','x and y ±40 cm · yaw ±20°']],
 ['Tray size','Scale the tray, mug locations and dimensions used for scoring together.','0.90× or 1.10×'],'Position the source counter and destination table in each alternate room.',trayRooms)

suiteDetails['table-wiping']=[
 [...woodVisual(false).map(row=>row[0]==='Distractors'?['Distractors','Place a cube and brick on the table.','Cube (−2.39, −5.54) m · brick (−1.41, −5.54) m']:row)],
 [['Robot start','Offset the robot in the table plane.','x ±11.39 cm · y ±5.75 cm'],
 ['Tool','Move the cleaning block on the tabletop.','x ±19.48 cm · y ±11.28 cm'],
 ['Stain','Move the stain independently of the block.','x ±22.02 cm · y ±8.91 cm']],
 [['Block size','Scale the wiping tool uniformly.','0.5× to 2×']],
 [['Hand position','Sample each hand above the near edge of the table.','Lateral 14–32 cm · depth 7.5–18.5 cm · height 9–17.5 cm'],
 ['Hand orientation','Change the finger direction and palm roll.','Yaw ±22° · pitch 2–20° · roll magnitude 10–36°']],
 transfer('Transfer the table, block and stain to a new background.',homeSet)]


const suiteFiles={
 a2:'evaluation/a2/protocol.py',
 a3:'evaluation/task_suites/a3/generalization_20261123.json',
 a5_box_trolley:'evaluation/a5_box_trolley/gen_a5.py',
 a7:'evaluation/task_suites/a7/cases.py',
 a10_trolley:'evaluation/a10_dr/gen_a10_350.py',
 a11:'evaluation/task_suites/a11/cases.json',
 a12:'evaluation/task_suites/parcel/conditions.py',
 a20_basket:'configs/examples/basket_generalization_300_unique_scene_lock.json',
 a29_drawer:'evaluation/a29_drawer/gen_a29.py',
 b5:'configs/examples/b5_policy_evaluation/generalization_20261129.json',
 b8:'configs/examples/b8_generalization_plan.json',
 b17_tray:'evaluation/b17_tray/gen_b17.py'
}
function suiteReference(t){
 const file=suiteFiles[t.key]||'evaluation/runners/'+t.key.split('_')[0]+'_generalization.py'
 return ref(file,file.endsWith('.json')?'Case definitions':'Case generator')
}
function taskPage(t){
 const language='<div class="task-language"><strong>Language instruction</strong><p lang="en">'+esc(t.goal)+'</p></div>'
 const demo=clip(t)
 const details=suiteDetails[t.id]
 return language+demo+meta({'Initial state':esc(t.initial),'Embodiment':'Unitree G1 · INSPIRE','Scene':mono(t.scene),'Task specification':taskRef(t),'Training data':dataset(t)})+
 (t.steps.length?h('Task steps')+list(t.steps.map(esc)):'')+h('Success criteria')+p(esc(t.score))+
 (details?'<div id="generalization-parameters" style="scroll-margin-top:90px">'+h('Generalization parameters')+(['basket-transport','chair-positioning'].includes(t.id)?p('Category D uses fixed poses. The joint ranges below show the minimum and maximum angles across the saved poses, rounded to two decimal places. Each case restores a complete pose.'):'')+variationTable(details)+'</div>':'')+
 p(suiteReference(t)+' · '+link('randomization','Fixed case lists')+' · '+link('evaluation','Run an evaluation')+' · '+ref('evaluation/G1_CHECKERS.md','Scoring rules'))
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
 h('Success criteria')+p(few?'The robot picks up the chip canister, presses the pedal and drops the canister into the bin.':t.realScore)+
 p('For the zero-shot test, the real G1 runs the simulation checkpoint without further training. The policy receives images from D455 cameras on the head and chest every 0.4 seconds. The controller converts the predicted motion into body commands every 20 milliseconds. See '+cite(21,'Appendix F.1')+' for the deployment settings.')+h('Results')+p('Success rates are calculated over 50 trials per policy and setting. Bold marks the highest rate in each column.'+(few?' The columns describe how each policy was trained before deployment on G1. <strong>Sim only</strong> uses 100 simulated demonstrations, <strong>10 Real</strong> uses ten real demonstrations, and <strong>Sim+10 Real</strong> fine-tunes the simulation checkpoint on those same ten demonstrations.':''))+
 (i===0||i===2?'<div class="pair">'+fig('s2r_'+(i?'cabinet':'basket')+'_sim','Simulation')+fig('s2r_'+(i?'cabinet':'basket')+'_real','Real G1')+'</div>':'')+
 (few?numeric(['Policy','Sim only','10 Real','Sim+10 Real'],Object.entries(board.sim2real.few_shot.results).map(([k,v])=>[policy(k),v.zero_shot,v.real10,v.sim_real10])):numeric(['Policy','Simulation','Real G1'],Object.entries(board.sim2real.zero_shot.results).map(([k,v])=>[policy(k),v[id].sim,v[id].real])))+
 p(cite(22,'Real-world deployment, Table 13')+' &nbsp; · &nbsp; '+link('results','Simulation results')))
})

const comm=group('Community')
function communityGroup(key,title,group){
 const label='Humanoid World '+group+' on '+title
 return '<figure><figcaption>'+title+'</figcaption><button type="button" class="community-qr" aria-label="Enlarge QR code for '+label+'"><span class="qr-frame qr-'+key+'"><img src="'+pics['community-'+key]+'" alt="Scan to join the '+label+'"></span></button></figure>'
}
add(comm,'community','Community',()=>p('Scan either QR code to join the Humanoid World community on WhatsApp or WeChat.')+
 p('Need help setting up the simulator, training a policy, or running an evaluation? Tell us where you got stuck and what you’ve tried. We’re happy to help.')+
 p('What should humanoid benchmarks test next? We’d love to hear your ideas for new tasks, evaluation metrics, and ways to test generalization.')+
 p('If you’d like to use our scenes or interactive assets in your own research, feel free to reach out to us in either group.')+
 '<div class="community-groups">'+communityGroup('whatsapp','WhatsApp','community')+communityGroup('wechat','WeChat','group 1')+'</div>')
const rank=group('Leaderboard')
add(rank,'results','Leaderboard',()=>p('The '+ext(leader,'Humanoid World leaderboard')+' reports the experiments in the paper. For the G1 release, use the '+link('submission','evaluation report')+' to compare runs on the same case set.')+h('Simulation')+p(cite(9,'Tables 3 and 4')+' report standard and generalization results for the paper’s task selection. A full G1 evaluation covers 22 tasks and 7,120 cases.')+h('Real robots')+p('See '+link('real','Real Robot Tasks')+' for the four transfer experiments on Unitree G1.'))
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
  const table=box.querySelector('table[data-columns]')
  if(table){
   const minimum={2:470,3:610,4:690}[table.dataset.columns]
   table.classList.toggle('stacked',box.clientWidth<minimum)
  }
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
   const table=box.querySelector('table:not(.numeric)')
   if(table?.tHead && !box.closest('.trial-breakdown')){
     const labels=Array.from(table.tHead.rows[0].cells,cell=>cell.textContent.trim())
     table.dataset.columns=labels.length
     for(const row of table.tBodies[0].rows){
       for(const cell of row.cells) cell.dataset.label=labels[cell.cellIndex]
     }
   }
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
 setupParcelGallery()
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
  textIndex[id]=[a.group,a.title,a.label,excerpts[id],({'rice-ball-into-microwave':'microwave loading'})[id]||''].join(' ').toLowerCase()
 }
 search.value='';searchNow();finder.showModal();search.focus()
}
$('#search').onclick=openSearch;$('#dismiss').onclick=()=>finder.close()
finder.onclick=e=>{if(e.target===finder||e.target.closest('a'))finder.close()}
search.oninput=searchNow
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false);if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!finder.open)openSearch()}
 if(finder.open){if(e.key==='Enter'&&document.activeElement===search){e.preventDefault();$('#matches a')?.click()}if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();let a=all('#matches a'),idx=a.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1);if(idx<0)search.focus();else a[idx]?.focus()}}})
show()
