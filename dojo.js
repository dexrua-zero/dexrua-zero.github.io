const dojo = {
 "align_blocks": {
  "title": "Align the blocks",
  "instruction": "Use the set square to push the three blocks into a straight, aligned row, then reset the robot arm.",
  "runs": [
   {
    "id": "lr-align_blocks-1",
    "trial": 1,
    "steps": 395
   },
   {
    "id": "lr-align_blocks-2",
    "trial": 2,
    "steps": 395
   },
   {
    "id": "lr-align_blocks-3",
    "trial": 3,
    "steps": 395
   },
   {
    "id": "lr-align_blocks-4",
    "trial": 4,
    "steps": 395
   },
   {
    "id": "lr-align_blocks-5",
    "trial": 5,
    "steps": 395
   },
   {
    "id": "lr-align_blocks-6",
    "trial": 6,
    "steps": 395
   },
   {
    "id": "lr-align_blocks-7",
    "trial": 7,
    "steps": 395
   },
   {
    "id": "lr-align_blocks-8",
    "trial": 8,
    "steps": 395
   },
   {
    "id": "lr-align_blocks-9",
    "trial": 9,
    "steps": 395
   },
   {
    "id": "lr-align_blocks-10",
    "trial": 10,
    "steps": 395
   }
  ],
  "id": "lr-align_blocks-1",
  "source": "native_tune.py \u00b7 L259",
  "code": "def sweep_rule(C):\n    import doll_flow\n    labels=['cube0','cube1','cube2']\n    C.w.tracking=['target']+labels\n    C.w.flow_index=0\n    C.w.phase='align'\n    def check():\n        xyz=np.stack([C.pos(a) for a in labels])\n        xy=xyz[:,:2]-xyz[:,:2].mean(0)\n        axes=np.linalg.svd(xy,full_matrices=False)[2]\n        error=max(abs(xy@axes[1]))\n        angles=[]\n        for a in labels:\n            basis=R.from_quat(np.roll(C.pose(a)[1],-1)).as_matrix()\n            angles.append(np.degrees(np.arccos(np.clip(max(abs(axes[0]@basis[:2])),0,1))))\n        C.note('row_fit',error=error,angles=angles,xyz=xyz)"
 },
 "cover_blocks": {
  "title": "Cover and uncover blocks",
  "instruction": "Cover the blocks from left to right, remember their colors, then uncover them in the order: red, green, and blue.",
  "runs": [
   {
    "id": "lr-cover_blocks-1",
    "trial": 1,
    "steps": 2055
   },
   {
    "id": "lr-cover_blocks-2",
    "trial": 2,
    "steps": 2055
   },
   {
    "id": "lr-cover_blocks-3",
    "trial": 3,
    "steps": 2055
   },
   {
    "id": "lr-cover_blocks-4",
    "trial": 4,
    "steps": 2055
   },
   {
    "id": "lr-cover_blocks-5",
    "trial": 5,
    "steps": 2055
   },
   {
    "id": "lr-cover_blocks-6",
    "trial": 6,
    "steps": 2055
   },
   {
    "id": "lr-cover_blocks-7",
    "trial": 7,
    "steps": 2055
   },
   {
    "id": "lr-cover_blocks-8",
    "trial": 8,
    "steps": 2055
   },
   {
    "id": "lr-cover_blocks-9",
    "trial": 9,
    "steps": 2055
   },
   {
    "id": "lr-cover_blocks-10",
    "trial": 10,
    "steps": 2055
   }
  ],
  "id": "lr-cover_blocks-1",
  "source": "native_tune.py \u00b7 L972",
  "code": "def cover_sequence(C):\n    cups=sorted(('cup0','cup1','cup2'),key=lambda x:C.pos(x)[0])\n    colors=sorted(('red','green','blue'),key=lambda x:C.pos(x)[0])\n    origins={x:C.pos(x).copy() for x in cups}\n    matches=dict(zip(colors,cups))\n    def mouth_down(src):\n        axis=R.from_quat(np.roll(C.pose(src)[1],-1)).as_matrix()[2,2]\n        C.note('cup_axis',obj=src,down=-axis,position=C.pos(src))\n        return axis<-.985\n    def level(src,arm):\n        if mouth_down(src):return True\n        if not (C.root/'cup_level.json').exists():return False\n        anchor=C.pos(src).copy()\n        for j in range(12):\n            xyz,q=C.pose(src)\n            down=R.from_quat(np.roll(q,-1)).as_matrix()[:,2]"
 },
 "deposit_coin": {
  "title": "Deposit a coin",
  "instruction": "Pick up the coin from the holder and insert it precisely into the coin bank.",
  "runs": [
   {
    "id": "lr-deposit_coin-1",
    "trial": 1,
    "steps": 564
   },
   {
    "id": "lr-deposit_coin-2",
    "trial": 2,
    "steps": 564
   },
   {
    "id": "lr-deposit_coin-3",
    "trial": 3,
    "steps": 564
   },
   {
    "id": "lr-deposit_coin-4",
    "trial": 4,
    "steps": 564
   },
   {
    "id": "lr-deposit_coin-5",
    "trial": 5,
    "steps": 564
   },
   {
    "id": "lr-deposit_coin-6",
    "trial": 6,
    "steps": 564
   },
   {
    "id": "lr-deposit_coin-7",
    "trial": 7,
    "steps": 564
   },
   {
    "id": "lr-deposit_coin-8",
    "trial": 8,
    "steps": 564
   },
   {
    "id": "lr-deposit_coin-9",
    "trial": 9,
    "steps": 564
   },
   {
    "id": "lr-deposit_coin-10",
    "trial": 10,
    "steps": 564
   }
  ],
  "id": "lr-deposit_coin-1",
  "source": "native_tune.py \u00b7 L523",
  "code": "def deposit(C,src,dst,arm,robot,lib,c,scope,report,i):\n    import coin_route\n    C.w.flow_index=getattr(C.w,'flow_index',0)\n    slot=np.mean([compose.point(dst,'slot_opening',C.pos(dst)+[0.,0.,.11],k) for k in (0,1)],axis=0)\n    normal=R.from_quat(np.roll(C.pose(dst)[1],-1)).as_matrix()[:,0]\n    normal[2]=0.\n    normal/=np.linalg.norm(normal)\n    if not coin_route.carry(C,arm,src,slot,normal):return False\n    for clearance in (.05,.029,.013,.003):\n        for j in range(10):\n            x,q=C.pose(src)\n            axis=R.from_quat(np.roll(q,-1)).as_matrix()[:,2]\n            turn=R.align_vectors([normal if axis@normal>0 else -normal],[axis])[0].as_rotvec()\n            diff=slot+[0.,0.,clearance]-x\n            if np.linalg.norm(diff)<.0015 and np.linalg.norm(turn)<.045:break\n            if np.linalg.norm(diff)>.075:return False"
 },
 "fasten_screws": {
  "title": "Match nuts to bolts",
  "instruction": "Screw each nut onto the bolt of the same color.",
  "runs": [
   {
    "id": "lr-fasten_screws-1",
    "trial": 1,
    "steps": 1339
   },
   {
    "id": "lr-fasten_screws-2",
    "trial": 2,
    "steps": 1339
   },
   {
    "id": "lr-fasten_screws-3",
    "trial": 3,
    "steps": 1339
   },
   {
    "id": "lr-fasten_screws-4",
    "trial": 4,
    "steps": 1339
   },
   {
    "id": "lr-fasten_screws-5",
    "trial": 5,
    "steps": 1339
   },
   {
    "id": "lr-fasten_screws-6",
    "trial": 6,
    "steps": 1339
   },
   {
    "id": "lr-fasten_screws-7",
    "trial": 7,
    "steps": 1339
   },
   {
    "id": "lr-fasten_screws-8",
    "trial": 8,
    "steps": 1339
   },
   {
    "id": "lr-fasten_screws-9",
    "trial": 9,
    "steps": 1339
   },
   {
    "id": "lr-fasten_screws-10",
    "trial": 10,
    "steps": 1339
   }
  ],
  "id": "lr-fasten_screws-1",
  "source": "native_tune.py \u00b7 L585",
  "code": "def fasten(C,src,dst,arm,robot,lib,c,scope,report,i):\n    def limits(label):\n        name=C.layout.get_instance_name(0,label)\n        pts=np.asarray(C.layout.get_instance_bbox_vertices(name,0)).reshape(-1,3)\n        x,q=C.pose(label)\n        z=R.from_quat(np.roll(q,-1)).apply(pts)[:,2]+x[2]\n        return min(z),max(z)\n    goal=C.pos(dst).copy()\n    goal[2]=limits(dst)[1]+C.pos(src)[2]-limits(src)[0]\n    if src!='nut0' or arm.side=='left':C.w.route_yaw=0.\n    import doll_flow\n    C.w.flow_index=getattr(C.w,'flow_index',0)\n    high=goal.copy()\n    high[2]=max(C.pos(src)[2]-.023,goal[2]+.07)\n    import carry_clearance\n    upright=R.from_quat(np.roll(C.pose(src)[1],-1)).as_matrix()[2,2]"
 },
 "general_pickup": {
  "title": "Pick up the scissors",
  "instruction": "Pick up the mint green scissors by 10 cm.",
  "runs": [
   {
    "id": "lr-general_pickup-1",
    "trial": 1,
    "steps": 272
   },
   {
    "id": "lr-general_pickup-2",
    "trial": 2,
    "steps": 272
   },
   {
    "id": "lr-general_pickup-3",
    "trial": 3,
    "steps": 272
   },
   {
    "id": "lr-general_pickup-4",
    "trial": 4,
    "steps": 272
   },
   {
    "id": "lr-general_pickup-5",
    "trial": 5,
    "steps": 272
   },
   {
    "id": "lr-general_pickup-6",
    "trial": 6,
    "steps": 272
   },
   {
    "id": "lr-general_pickup-7",
    "trial": 7,
    "steps": 272
   },
   {
    "id": "lr-general_pickup-8",
    "trial": 8,
    "steps": 272
   },
   {
    "id": "lr-general_pickup-9",
    "trial": 9,
    "steps": 272
   },
   {
    "id": "lr-general_pickup-10",
    "trial": 10,
    "steps": 272
   }
  ],
  "id": "lr-general_pickup-1",
  "source": "compose.py \u00b7 L497",
  "code": "if t==\"general_pickup\":\n    return \"pickup_done\" if take(\"target\",None,\"05\",3) else \"pickup_failed\""
 },
 "insert_tubes": {
  "title": "Insert the tubes",
  "instruction": "Insert the three tubes into the rack one by one.",
  "runs": [
   {
    "id": "lr-insert_tubes-1",
    "trial": 1,
    "steps": 2037
   },
   {
    "id": "lr-insert_tubes-2",
    "trial": 2,
    "steps": 2037
   },
   {
    "id": "lr-insert_tubes-3",
    "trial": 3,
    "steps": 2037
   },
   {
    "id": "lr-insert_tubes-4",
    "trial": 4,
    "steps": 2037
   },
   {
    "id": "lr-insert_tubes-5",
    "trial": 5,
    "steps": 2037
   },
   {
    "id": "lr-insert_tubes-6",
    "trial": 6,
    "steps": 2037
   },
   {
    "id": "lr-insert_tubes-7",
    "trial": 7,
    "steps": 2037
   },
   {
    "id": "lr-insert_tubes-8",
    "trial": 8,
    "steps": 2037
   },
   {
    "id": "lr-insert_tubes-9",
    "trial": 9,
    "steps": 2037
   },
   {
    "id": "lr-insert_tubes-10",
    "trial": 10,
    "steps": 2037
   }
  ],
  "id": "lr-insert_tubes-1",
  "source": "compose.py \u00b7 L287",
  "code": "if task==\"insert_tubes\":\n    rack=Rot.from_quat(np.roll(C.pose(dst)[1],-1))\n    target+=rack.apply([(.062,-.062,0)[int(src[-1])],0,0])\n    high=target+[0.,0.,.181]\n    for j in range(20):\n        tube=C.pos(src)\n        axis=Rot.from_quat(np.roll(C.pose(src)[1],-1)).as_matrix()[:,1]\n        turn=Rot.align_vectors([[0.,0.,1.]],[axis])[0].as_rotvec()\n        angle=np.linalg.norm(turn)\n        C.note(\"tube_turn\",obj=src,angle_deg=np.degrees(angle),position=tube)\n        if angle<.095:break\n        if tube[2]<.855:return False\n        pose=arm.inspect().copy()\n        r=Rot.from_rotvec(turn*min(1.,(.115 if C.w.retry else .155)/angle)).as_matrix()\n        pose[:3,3]=tube+r@(pose[:3,3]-tube)+np.clip(high-tube,-.009,.009)\n        pose[:3,:3]=r@pose[:3,:3]"
 },
 "organize_table": {
  "title": "Organize the desk",
  "instruction": "Place the alarm clock on the drawer, put the figurine on the stand, place the mouse on the mouse pad, and push the keyboard into the frame.",
  "runs": [
   {
    "id": "lr-organize_table-1",
    "trial": 1,
    "steps": 5598
   },
   {
    "id": "lr-organize_table-2",
    "trial": 2,
    "steps": 5598
   },
   {
    "id": "lr-organize_table-3",
    "trial": 3,
    "steps": 5598
   },
   {
    "id": "lr-organize_table-4",
    "trial": 4,
    "steps": 5598
   },
   {
    "id": "lr-organize_table-5",
    "trial": 5,
    "steps": 5598
   },
   {
    "id": "lr-organize_table-6",
    "trial": 6,
    "steps": 5598
   },
   {
    "id": "lr-organize_table-7",
    "trial": 7,
    "steps": 5598
   },
   {
    "id": "lr-organize_table-8",
    "trial": 8,
    "steps": 5598
   },
   {
    "id": "lr-organize_table-9",
    "trial": 9,
    "steps": 5598
   },
   {
    "id": "lr-organize_table-10",
    "trial": 10,
    "steps": 5598
   }
  ],
  "id": "lr-organize_table-1",
  "source": "compose.py \u00b7 L593",
  "code": "elif t==\"organize_table\":pairs=[(\"mouse\",\"mousemat\"),(\"keyboard\",\"cube_cushion\"),(\"alarm\",\"frame\"),(\"garage\",\"drawer\")]"
 },
 "play_Xylophone": {
  "title": "Play the xylophone",
  "instruction": "Pick up the mallet and strike all xylophone keys from left to right.",
  "runs": [
   {
    "id": "lr-play_Xylophone-1",
    "trial": 1,
    "steps": 955
   },
   {
    "id": "lr-play_Xylophone-2",
    "trial": 2,
    "steps": 955
   },
   {
    "id": "lr-play_Xylophone-3",
    "trial": 3,
    "steps": 955
   },
   {
    "id": "lr-play_Xylophone-4",
    "trial": 4,
    "steps": 955
   },
   {
    "id": "lr-play_Xylophone-5",
    "trial": 5,
    "steps": 955
   },
   {
    "id": "lr-play_Xylophone-6",
    "trial": 6,
    "steps": 955
   },
   {
    "id": "lr-play_Xylophone-7",
    "trial": 7,
    "steps": 955
   },
   {
    "id": "lr-play_Xylophone-8",
    "trial": 8,
    "steps": 955
   },
   {
    "id": "lr-play_Xylophone-9",
    "trial": 9,
    "steps": 955
   },
   {
    "id": "lr-play_Xylophone-10",
    "trial": 10,
    "steps": 955
   }
  ],
  "id": "lr-play_Xylophone-1",
  "source": "native_tune.py \u00b7 L148",
  "code": "def play_keys(C,src,dst,arm,robot,lib,c,scope,report,i):\n    beat=lambda:compose.point(src,'beat',C.pos(src))\n    for j in range(getattr(C.w,'next_key',0),8):\n        ref=compose.point(dst,'hit_'+str(j),C.pos(dst))\n        for k,dz in enumerate((.079,.031,.079)):\n            for correction in range(4):\n                h=beat()\n                delta=ref+[0.,0.,dz]-h\n                if np.linalg.norm(delta)<.0035:break\n                wrist=arm.inspect().copy()\n                # Keep the head below the handle, rotating about the beat point.\n                v=h-C.pos(src)\n                axis=np.cross(v,[0.,0.,-1.])\n                tilt=np.clip((.036+v[2])*6.,0.,.085) if k==0 else 0.\n                r=R.from_rotvec(axis*tilt/max(1e-5,np.linalg.norm(axis))).as_matrix()\n                wrist[:3,3]=h+delta+r@(wrist[:3,3]-h)"
 },
 "play_stacking_toy": {
  "title": "Stack shapes on pegs",
  "instruction": "Place all stacking toy pieces onto the correct pegs.",
  "runs": [
   {
    "id": "lr-play_stacking_toy-1",
    "trial": 1,
    "steps": 3964
   },
   {
    "id": "lr-play_stacking_toy-2",
    "trial": 2,
    "steps": 3964
   },
   {
    "id": "lr-play_stacking_toy-3",
    "trial": 3,
    "steps": 3964
   },
   {
    "id": "lr-play_stacking_toy-4",
    "trial": 4,
    "steps": 3964
   },
   {
    "id": "lr-play_stacking_toy-5",
    "trial": 5,
    "steps": 3964
   },
   {
    "id": "lr-play_stacking_toy-6",
    "trial": 6,
    "steps": 3964
   },
   {
    "id": "lr-play_stacking_toy-7",
    "trial": 7,
    "steps": 3964
   },
   {
    "id": "lr-play_stacking_toy-8",
    "trial": 8,
    "steps": 3964
   },
   {
    "id": "lr-play_stacking_toy-9",
    "trial": 9,
    "steps": 3964
   },
   {
    "id": "lr-play_stacking_toy-10",
    "trial": 10,
    "steps": 3964
   }
  ],
  "id": "lr-play_stacking_toy-1",
  "source": "compose.py \u00b7 L162",
  "code": "if task==\"play_stacking_toy\":\n    j=int(src[-1])\n    pole=0 if j<4 else 1 if j<7 else 2 if j<9 else 3\n    hub=point(dst,\"pole/\"+str(pole),target+[(pole-1.5)*.065,0,0])\n    C.note(\"pole\",number=pole,xyz=hub)\n    if not travel(np.r_[hub[:2],.919]):return False\n    for dz in (.091,.075,.065):\n        if not travel(np.r_[hub[:2],.765+dz]):return False\n    return release()"
 },
 "plug_in_charger": {
  "title": "Plug in the charger",
  "instruction": "Plug the charger into the power strip.",
  "runs": [
   {
    "id": "lr-plug_in_charger-1",
    "trial": 1,
    "steps": 1597
   },
   {
    "id": "lr-plug_in_charger-2",
    "trial": 2,
    "steps": 1597
   },
   {
    "id": "lr-plug_in_charger-3",
    "trial": 3,
    "steps": 1597
   },
   {
    "id": "lr-plug_in_charger-4",
    "trial": 4,
    "steps": 1597
   },
   {
    "id": "lr-plug_in_charger-5",
    "trial": 5,
    "steps": 1597
   },
   {
    "id": "lr-plug_in_charger-6",
    "trial": 6,
    "steps": 1597
   },
   {
    "id": "lr-plug_in_charger-7",
    "trial": 7,
    "steps": 1597
   },
   {
    "id": "lr-plug_in_charger-8",
    "trial": 8,
    "steps": 1597
   },
   {
    "id": "lr-plug_in_charger-9",
    "trial": 9,
    "steps": 1597
   },
   {
    "id": "lr-plug_in_charger-10",
    "trial": 10,
    "steps": 1597
   }
  ],
  "id": "lr-plug_in_charger-1",
  "source": "precision_transfer.py \u00b7 L23",
  "code": "def plug(C,src,dst,arm,robot,lib,c,scope,report,i):\n    from native_tune import tracking,park_opposite\n    C.w.flow_index=getattr(C.w,'flow_index',0)\n    C.w.route_yaw=0.\n    park_opposite(C,arm)\n    if arm.side=='left':\n        # Present the body on a free patch for a deliberate right-hand regrasp.\n        C.note('buffer_entry',xyz=C.pos(src),quat=C.pose(src)[1])\n        for goal in [np.array([.048,-.300,.926]),np.array([.048,-.300,.792])]:\n            path=doll_flow.object_path(C,src,[goal],'free')\n            if not tracking(C,arm,src,goal,path):return False\n        robot.call('set_hand_configuration',configurations={'right':c['preclose_fingers']},seconds=.8)\n        C.p.invoke_skill(robot,lib,'release_retreat',retreat_m=.08)\n        for _ in range(8):C.w.action()\n        bx,br=pose(C,src)\n        C.note('handoff_buffer',obj=src,xyz=bx,rotation=br,yaw=float(np.arctan2(br[1,0],br[0,0])))"
 },
 "pour_balls_into_vase": {
  "title": "Pour balls into a vase",
  "instruction": "Pour all the balls from the cup into the vase.",
  "runs": [
   {
    "id": "lr-pour_balls_into_vase-1",
    "trial": 1,
    "steps": 2643
   },
   {
    "id": "lr-pour_balls_into_vase-2",
    "trial": 2,
    "steps": 2643
   },
   {
    "id": "lr-pour_balls_into_vase-3",
    "trial": 3,
    "steps": 2643
   },
   {
    "id": "lr-pour_balls_into_vase-4",
    "trial": 4,
    "steps": 2643
   },
   {
    "id": "lr-pour_balls_into_vase-5",
    "trial": 5,
    "steps": 2643
   },
   {
    "id": "lr-pour_balls_into_vase-6",
    "trial": 6,
    "steps": 2643
   },
   {
    "id": "lr-pour_balls_into_vase-7",
    "trial": 7,
    "steps": 2643
   },
   {
    "id": "lr-pour_balls_into_vase-8",
    "trial": 8,
    "steps": 2643
   },
   {
    "id": "lr-pour_balls_into_vase-9",
    "trial": 9,
    "steps": 2643
   },
   {
    "id": "lr-pour_balls_into_vase-10",
    "trial": 10,
    "steps": 2643
   }
  ],
  "id": "lr-pour_balls_into_vase-1",
  "source": "native_tune.py \u00b7 L778",
  "code": "def pour_at_lip(C,src,dst,arm,robot,lib,c,scope,report,i):\n    def lip():\n        x,q=C.pose(src)\n        return x+R.from_quat(np.roll(q,-1)).apply([0.,0.,.1584])\n    start=C.pos(src)\n    cup=C.pos(dst)\n    direction=cup-start\n    direction[2]=0.\n    direction/=np.linalg.norm(direction)\n    axis=np.cross([0.,0.,1.],direction)\n    pivot=cup+[0.,0.,C.size(dst)[2]/2+.066]\n    initial=arm.inspect().copy()\n    C.note('lip_plan',start=start,lip=lip(),pivot=pivot)\n    for j,theta in enumerate(np.linspace(0.,2.12,39)[1:]):\n        x,q=C.pose(src)\n        if x[2]<.847:return False"
 },
 "press_by_number": {
  "title": "Press buttons by number",
  "instruction": "The robot presses each red button as many times as its card shows, left first, tapping blue to confirm each count. After the second confirmation, it returns both arms to their starting positions.",
  "runs": [
   {
    "id": "lr-press_by_number-1",
    "trial": 1,
    "steps": 528
   },
   {
    "id": "lr-press_by_number-2",
    "trial": 2,
    "steps": 528
   },
   {
    "id": "lr-press_by_number-3",
    "trial": 3,
    "steps": 528
   },
   {
    "id": "lr-press_by_number-4",
    "trial": 4,
    "steps": 528
   },
   {
    "id": "lr-press_by_number-5",
    "trial": 5,
    "steps": 528
   },
   {
    "id": "lr-press_by_number-6",
    "trial": 6,
    "steps": 528
   },
   {
    "id": "lr-press_by_number-7",
    "trial": 7,
    "steps": 528
   },
   {
    "id": "lr-press_by_number-8",
    "trial": 8,
    "steps": 528
   },
   {
    "id": "lr-press_by_number-9",
    "trial": 9,
    "steps": 528
   },
   {
    "id": "lr-press_by_number-10",
    "trial": 10,
    "steps": 528
   }
  ],
  "id": "lr-press_by_number-1",
  "source": "compose.py \u00b7 L234",
  "code": "if t==\"press_by_number\":\n    for j in range(2):\n        M.press(\"button\"+str(j),int(C.items[\"num\"+str(j)][\"category_idx\"]))\n        M.press(\"button2\",1)\n    return \"press_sequence\""
 },
 "push_T": {
  "title": "Push the T-shaped block",
  "instruction": "Push the T-shaped block to align it precisely with the gray T-shaped pad.",
  "runs": [
   {
    "id": "lr-push_T-1",
    "trial": 1,
    "steps": 2089
   },
   {
    "id": "lr-push_T-2",
    "trial": 2,
    "steps": 2089
   },
   {
    "id": "lr-push_T-3",
    "trial": 3,
    "steps": 2089
   },
   {
    "id": "lr-push_T-4",
    "trial": 4,
    "steps": 2089
   },
   {
    "id": "lr-push_T-5",
    "trial": 5,
    "steps": 2089
   },
   {
    "id": "lr-push_T-6",
    "trial": 6,
    "steps": 2089
   },
   {
    "id": "lr-push_T-7",
    "trial": 7,
    "steps": 2089
   },
   {
    "id": "lr-push_T-8",
    "trial": 8,
    "steps": 2089
   },
   {
    "id": "lr-push_T-9",
    "trial": 9,
    "steps": 2089
   },
   {
    "id": "lr-push_T-10",
    "trial": 10,
    "steps": 2089
   }
  ],
  "id": "lr-push_T-1",
  "source": "native_tune.py \u00b7 L105",
  "code": "def push_angle(C):\n    import lr_spin_bridge94 as spin\n    return spin.compose(C,M,'t','target_t')"
 },
 "put_bottles_into_dustbin": {
  "title": "Put bottles in the bin",
  "instruction": "Pick up the bottles and throw them into the dustbin, using handover when needed.",
  "runs": [
   {
    "id": "lr-put_bottles_into_dustbin-1",
    "trial": 1,
    "steps": 8958
   },
   {
    "id": "lr-put_bottles_into_dustbin-2",
    "trial": 2,
    "steps": 8958
   },
   {
    "id": "lr-put_bottles_into_dustbin-3",
    "trial": 3,
    "steps": 8958
   },
   {
    "id": "lr-put_bottles_into_dustbin-4",
    "trial": 4,
    "steps": 8958
   },
   {
    "id": "lr-put_bottles_into_dustbin-5",
    "trial": 5,
    "steps": 8958
   },
   {
    "id": "lr-put_bottles_into_dustbin-6",
    "trial": 6,
    "steps": 8958
   },
   {
    "id": "lr-put_bottles_into_dustbin-7",
    "trial": 7,
    "steps": 8958
   },
   {
    "id": "lr-put_bottles_into_dustbin-8",
    "trial": 8,
    "steps": 8958
   },
   {
    "id": "lr-put_bottles_into_dustbin-9",
    "trial": 9,
    "steps": 8958
   },
   {
    "id": "lr-put_bottles_into_dustbin-10",
    "trial": 10,
    "steps": 8958
   }
  ],
  "id": "lr-put_bottles_into_dustbin-1",
  "source": "native_tune.py \u00b7 L520",
  "code": "def bin_recovery(env,src,dst):\n    lr_sweep_bridge192.transfer(env,M,src,dst)"
 },
 "sort_nesting_dolls_by_size": {
  "title": "Sort nesting dolls",
  "instruction": "Arrange the five nesting dolls in a row from left to right, from smallest to largest.",
  "runs": [
   {
    "id": "lr-sort_nesting_dolls_by_size-1",
    "trial": 1,
    "steps": 1974
   },
   {
    "id": "lr-sort_nesting_dolls_by_size-2",
    "trial": 2,
    "steps": 1974
   },
   {
    "id": "lr-sort_nesting_dolls_by_size-3",
    "trial": 3,
    "steps": 1974
   },
   {
    "id": "lr-sort_nesting_dolls_by_size-4",
    "trial": 4,
    "steps": 1974
   },
   {
    "id": "lr-sort_nesting_dolls_by_size-5",
    "trial": 5,
    "steps": 1974
   },
   {
    "id": "lr-sort_nesting_dolls_by_size-7",
    "trial": 7,
    "steps": 1974
   },
   {
    "id": "lr-sort_nesting_dolls_by_size-9",
    "trial": 9,
    "steps": 1974
   }
  ],
  "id": "lr-sort_nesting_dolls_by_size-1",
  "source": "native_tune.py \u00b7 L441",
  "code": "def row_transfer(C,take):\n    import doll_flow as df\n    import json\n    labels=sorted(['doll'+str(j) for j in range(5)],key=lambda s:C.size(s)[2])\n    C.w.dolls=C.w.tracking=labels\n    C.w.flow_index=0\n    radii=json.loads((C.root/'doll_radii.json').read_text())\n    width=np.array([2*radii[a] for a in labels])\n    x=np.cumsum(width)-width/2+.027*np.arange(5)\n    x-=.5*(x[0]+x[-1])\n    start=np.stack([C.pos(a) for a in labels])\n    if (start[1,0]-start[0,0]>radii[labels[0]]+radii[labels[1]]+.008\n            and abs(start[1,1]-start[0,1])<.022\n            and all(df.upright(C,a)>.97 for a in labels[:2])):\n        result=anchored_row(C,take,labels,start,radii)\n        if result is not None:return result"
 },
 "stack_blocks": {
  "title": "Stack the blocks",
  "instruction": "Stack the three blocks with different textures.",
  "runs": [
   {
    "id": "lr-stack_blocks-1",
    "trial": 1,
    "steps": 421
   },
   {
    "id": "lr-stack_blocks-2",
    "trial": 2,
    "steps": 421
   },
   {
    "id": "lr-stack_blocks-3",
    "trial": 3,
    "steps": 421
   },
   {
    "id": "lr-stack_blocks-4",
    "trial": 4,
    "steps": 421
   },
   {
    "id": "lr-stack_blocks-5",
    "trial": 5,
    "steps": 421
   },
   {
    "id": "lr-stack_blocks-6",
    "trial": 6,
    "steps": 421
   },
   {
    "id": "lr-stack_blocks-7",
    "trial": 7,
    "steps": 421
   },
   {
    "id": "lr-stack_blocks-8",
    "trial": 8,
    "steps": 421
   },
   {
    "id": "lr-stack_blocks-9",
    "trial": 9,
    "steps": 421
   },
   {
    "id": "lr-stack_blocks-10",
    "trial": 10,
    "steps": 421
   }
  ],
  "id": "lr-stack_blocks-1",
  "source": "compose.py \u00b7 L175",
  "code": "def stack():\n    t=C.task\n    if t==\"stack_bowls\":\n        labels=[\"bowl0\",\"bowl2\",\"bowl1\"]\n        key=\"04\"\n    else:\n        labels=[\"block_0\",\"block_1\",\"block_2\"]\n        key=\"03\"\n        if t==\"stack_blocks\":labels=sorted(labels,key=lambda a:sum(np.linalg.norm(C.pos(a)-C.pos(b)) for b in C.labels_copy))\n    dst=labels[0]\n    for src in labels[1:]:\n        if not take(src,dst,key):return \"placement_interrupted\"\n        C.note(\"settled\",obj=src,offset=C.pos(src)-C.pos(dst))\n        dst=src\n    return \"stack_sequence\""
 },
 "stack_blocks_by_language": {
  "title": "Stack blocks by color",
  "instruction": "stack the blocks from bottom to top in the order of blue, yellow, and orange, then reset the robot arm.",
  "runs": [
   {
    "id": "lr-stack_blocks_by_language-1",
    "trial": 1,
    "steps": 857
   },
   {
    "id": "lr-stack_blocks_by_language-2",
    "trial": 2,
    "steps": 857
   },
   {
    "id": "lr-stack_blocks_by_language-3",
    "trial": 3,
    "steps": 857
   },
   {
    "id": "lr-stack_blocks_by_language-4",
    "trial": 4,
    "steps": 857
   },
   {
    "id": "lr-stack_blocks_by_language-5",
    "trial": 5,
    "steps": 857
   },
   {
    "id": "lr-stack_blocks_by_language-6",
    "trial": 6,
    "steps": 857
   },
   {
    "id": "lr-stack_blocks_by_language-7",
    "trial": 7,
    "steps": 857
   },
   {
    "id": "lr-stack_blocks_by_language-8",
    "trial": 8,
    "steps": 857
   },
   {
    "id": "lr-stack_blocks_by_language-9",
    "trial": 9,
    "steps": 857
   },
   {
    "id": "lr-stack_blocks_by_language-10",
    "trial": 10,
    "steps": 857
   }
  ],
  "id": "lr-stack_blocks_by_language-1",
  "source": "compose.py \u00b7 L227",
  "code": "if t=='stack_blocks_by_language':\n    # Move the bottom cube along the table before stacking to avoid\n    # a long outstretched left-wrist descent near the other loose cube.\n    initial=C.pos(dst).copy()\n    xy=np.mean([C.pos(label)[:2] for label in labels],axis=0)\n    aim=np.r_[np.clip(xy[0],-.052,-.02),initial[1]-.007,initial[2]]\n    import lr_planar_bridge86 as slide\n    for stage in range(3):\n        here=C.pos(dst).copy()\n        diff=aim[:2]-here[:2]\n        gap=np.linalg.norm(diff)\n        if gap<.014:break\n        waypoint=here.copy()\n        waypoint[:2]+=diff*min(1.,.094/gap)\n        slide.push(C,dst,waypoint,side='right')\n        if np.linalg.norm(C.pos(dst)[:2]-here[:2])<.002:break"
 },
 "stack_bowls": {
  "title": "Stack the bowls",
  "instruction": "Stack the three bowls together.",
  "runs": [
   {
    "id": "lr-stack_bowls-1",
    "trial": 1,
    "steps": 752
   },
   {
    "id": "lr-stack_bowls-2",
    "trial": 2,
    "steps": 752
   },
   {
    "id": "lr-stack_bowls-3",
    "trial": 3,
    "steps": 752
   },
   {
    "id": "lr-stack_bowls-4",
    "trial": 4,
    "steps": 752
   },
   {
    "id": "lr-stack_bowls-5",
    "trial": 5,
    "steps": 752
   },
   {
    "id": "lr-stack_bowls-6",
    "trial": 6,
    "steps": 752
   },
   {
    "id": "lr-stack_bowls-7",
    "trial": 7,
    "steps": 752
   },
   {
    "id": "lr-stack_bowls-8",
    "trial": 8,
    "steps": 752
   },
   {
    "id": "lr-stack_bowls-9",
    "trial": 9,
    "steps": 752
   },
   {
    "id": "lr-stack_bowls-10",
    "trial": 10,
    "steps": 752
   }
  ],
  "id": "lr-stack_bowls-1",
  "source": "native_tune.py \u00b7 L336",
  "code": "def bowls(src,dst,arm,robot,lib,c,scope,report,i):\n    if arm.side=='left':\n        import doll_flow\n        C.w.flow_index=getattr(C.w,'flow_index',0)\n        target=C.pos(dst)+[0.,0.,.063]\n        path=doll_flow.object_path(C,src,[target],'free')\n        if not tracking(C,arm,src,target,path):\n            if np.linalg.norm(target-C.pos(src))>.023:return False\n        C.note('rim_arrival',obj=src,offset=C.pos(src)-C.pos(dst))\n        robot.call('set_hand_configuration',configurations={'right':c['preclose_fingers']},seconds=.8)\n        pose=arm.inspect().copy()\n        pose[2,3]+=.115\n        M.servo(arm,pose,23)\n        for _ in range(10):C.w.action()\n        diff=C.pos(src)-C.pos(dst)\n        C.note('release_check',obj=src,offset=diff)"
 },
 "swap_T": {
  "title": "Swap T-shaped blocks",
  "instruction": "Pick up the two T-shaped blocks, swap their positions, and place them back with the correct orientations.",
  "runs": [
   {
    "id": "lr-swap_T-1",
    "trial": 1,
    "steps": 4144
   },
   {
    "id": "lr-swap_T-2",
    "trial": 2,
    "steps": 4144
   },
   {
    "id": "lr-swap_T-3",
    "trial": 3,
    "steps": 4144
   },
   {
    "id": "lr-swap_T-4",
    "trial": 4,
    "steps": 4144
   },
   {
    "id": "lr-swap_T-5",
    "trial": 5,
    "steps": 4144
   },
   {
    "id": "lr-swap_T-6",
    "trial": 6,
    "steps": 4144
   },
   {
    "id": "lr-swap_T-7",
    "trial": 7,
    "steps": 4144
   },
   {
    "id": "lr-swap_T-8",
    "trial": 8,
    "steps": 4144
   },
   {
    "id": "lr-swap_T-9",
    "trial": 9,
    "steps": 4144
   },
   {
    "id": "lr-swap_T-10",
    "trial": 10,
    "steps": 4144
   }
  ],
  "id": "lr-swap_T-1",
  "source": "native_tune.py \u00b7 L141",
  "code": "def exchange_pose(C,src,dst,arm,robot,lib,c,scope,report,i):\n    goal=np.asarray(dst).copy()\n    desired=C.w.orientations[src] if abs(goal[0])>.025 else C.w.initial[src]\n    if src=='t1' or goal[0]>.025:\n        import doll_flow\n        C.w.flow_index=getattr(C.w,'flow_index',0)\n        start=C.pos(src).copy()\n        high=np.r_[goal[:2],max(.891,start[2]-.02)]\n        path=doll_flow.object_path(C,src,[high],'free')\n        for j in range(1,33):\n            u=(len(path)-1)*j/32\n            k=int(u)\n            ref=path[k]+(u-k)*(path[min(k+1,len(path)-1)]-path[k])\n            center,q=C.pose(src)\n            if center[2]<.826 or np.linalg.norm(center-ref)>.056:\n                C.note('pose_slip',obj=src,actual=center,reference=ref)"
 },
 "swap_blocks": {
  "title": "Swap the blocks",
  "instruction": "Swap the two blocks using the empty mat, pressing the button after each move.",
  "runs": [
   {
    "id": "lr-swap_blocks-1",
    "trial": 1,
    "steps": 1092
   },
   {
    "id": "lr-swap_blocks-2",
    "trial": 2,
    "steps": 1092
   },
   {
    "id": "lr-swap_blocks-3",
    "trial": 3,
    "steps": 1092
   },
   {
    "id": "lr-swap_blocks-4",
    "trial": 4,
    "steps": 1092
   },
   {
    "id": "lr-swap_blocks-5",
    "trial": 5,
    "steps": 1092
   },
   {
    "id": "lr-swap_blocks-6",
    "trial": 6,
    "steps": 1092
   },
   {
    "id": "lr-swap_blocks-7",
    "trial": 7,
    "steps": 1092
   },
   {
    "id": "lr-swap_blocks-8",
    "trial": 8,
    "steps": 1092
   },
   {
    "id": "lr-swap_blocks-9",
    "trial": 9,
    "steps": 1092
   },
   {
    "id": "lr-swap_blocks-10",
    "trial": 10,
    "steps": 1092
   }
  ],
  "id": "lr-swap_blocks-1",
  "source": "compose.py \u00b7 L530",
  "code": "if t==\"swap_blocks\":\n    sequence=[(\"target0\",\"mat1\"),(\"target1\",\"mat0\"),(\"target0\",\"mat2\")]\n    if C.w.retry:sequence=[(\"target1\",\"mat1\"),(\"target0\",\"mat2\"),(\"target1\",\"mat0\")]\n    for a,b in sequence:\n        if not take(a,b,\"01\",2):return \"swap_grip_failed\"\n        M.press(\"button0\",1,side=\"left\" if a==\"target0\" else \"right\")\n        C.note(\"after_button\",positions=[C.pos(\"target0\"),C.pos(\"target1\")])\n    return \"swap_sequence\""
 }
};
