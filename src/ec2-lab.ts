export type LabAction = 'launch' | 'monitor' | 'test' | 'allow' | 'stop' | 'resize' | 'grow' | 'start' | 'terminate' | 'disable-protection' | 'reset'

export function newLab() {
  return {
    state: 'Ready' as 'Ready' | 'Running' | 'Stopped' | 'Terminated',
    type: 't3.micro', volume: 8, open: false, protection: true, monitored: false,
    testedClosed: false, testedOpen: false, restarted: false, prevented: false,
    message: 'Launch a simulated instance to begin. This lab makes no AWS requests.'
  }
}

type Lab = ReturnType<typeof newLab>

export function availableActions(lab: Lab): LabAction[] {
  switch (lab.state) {
    case 'Ready': return ['launch', 'reset']
    case 'Running':
      if (lab.restarted) return lab.prevented && lab.protection ? ['disable-protection', 'reset'] : ['terminate', 'reset']
      return [
        ...(!lab.monitored ? ['monitor' as const] : []),
        ...(!lab.testedClosed || (lab.open && !lab.testedOpen) ? ['test' as const] : []),
        ...(lab.testedClosed && !lab.open ? ['allow' as const] : []),
        ...(lab.monitored && lab.testedOpen ? ['stop' as const] : []),
        'reset'
      ]
    case 'Stopped': return [
      ...(lab.type === 't3.micro' ? ['resize' as const] : []),
      ...(lab.volume === 8 ? ['grow' as const] : []),
      ...(lab.type === 't3.small' && lab.volume === 12 ? ['start' as const] : []),
      'reset'
    ]
    case 'Terminated': return ['reset']
  }
}

export function act(lab: Lab, action: LabAction): Lab {
  if (!availableActions(lab).includes(action)) return lab
  switch (action) {
    case 'launch': return { ...lab, state: 'Running', message: 'Launch and boot completed in the simulation. The web service is listening, with no inbound access yet.' }
    case 'monitor': return { ...lab, monitored: true, message: 'System and instance checks passed. The sample CPU metric is 4%. The simulated console screenshot shows a login prompt.' }
    case 'test': return lab.open
      ? { ...lab, testedOpen: true, message: 'HTTP 200. The demo page loaded from the approved client after the security group change.' }
      : { ...lab, testedClosed: true, message: 'Connection timed out. The web service is running, but the security group has no matching inbound rule.' }
    case 'allow': return { ...lab, open: true, message: 'The security group allows HTTP from the training client. Retest the connection.' }
    case 'stop': return { ...lab, state: 'Stopped', message: 'Compute stopped. The EBS root volume remains. Change instance size and grow the volume.' }
    case 'resize': return { ...lab, type: 't3.small', message: 'New instance type selected. Verify the size after restart.' }
    case 'grow': return { ...lab, volume: 12, message: 'The root volume now has 12 GiB. In a real deployment, check whether you must extend the file system to use the added capacity.' }
    case 'start': return { ...lab, state: 'Running', restarted: true, message: 'Instance restarted. Verify the new type and volume size in the lab panel, then test termination protection.' }
    case 'terminate': return lab.protection
      ? { ...lab, prevented: true, message: 'Termination blocked. Protection is enabled. Deliberately disable it before cleanup.' }
      : { ...lab, state: 'Terminated', volume: 0, message: 'Lab complete. The model deleted its root volume because Delete on Termination was enabled.' }
    case 'disable-protection': return { ...lab, protection: false, message: 'Protection is disabled. Terminate the simulated instance and check its final state.' }
    case 'reset': return newLab()
  }
}
